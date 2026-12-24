"use strict";(()=>{var C0=0,Yu=1,R0=2;var ju=1,P0=2,is=3,Ni=0,Cn=1,nn=2,Is=0,sr=1,ss=2,Zu=3,Ju=4,I0=5,rr=100,L0=101,D0=102,k0=103,U0=104,F0=200,N0=201,O0=202,B0=203,Rc=204,Pc=205,z0=206,V0=207,G0=208,H0=209,W0=210,X0=211,q0=212,Y0=213,j0=214,Kc=0,Qc=1,eh=2,Br=3,th=4,nh=5,ih=6,sh=7,$u=0,Z0=1,J0=2,Ls=0,$0=1,K0=2,Q0=3,em=4,tm=5,nm=6,im=7;var Ku=300,qr=301,Yr=302,rh=303,oh=304,il=306,Vo=1e3,ir=1001,Ic=1002,kn=1003,sm=1004;var sl=1005;var An=1006,ah=1007;var ur=1008;var rs=1009,Qu=1010,ed=1011,Zo=1012,lh=1013,dr=1014,os=1015,Jo=1016,ch=1017,hh=1018,$o=1020,td=35902,nd=35899,id=1021,sd=1022,Si=1023,Go=1026,Ko=1027,rd=1028,fh=1029,od=1030,uh=1031;var dh=1033,rl=33776,ol=33777,al=33778,ll=33779,ph=35840,mh=35841,gh=35842,xh=35843,bh=36196,vh=37492,yh=37496,_h=37808,Mh=37809,wh=37810,Sh=37811,Th=37812,Eh=37813,Ah=37814,Ch=37815,Rh=37816,Ph=37817,Ih=37818,Lh=37819,Dh=37820,kh=37821,Uh=36492,Fh=36494,Nh=36495,Oh=36283,Bh=36284,zh=36285,Vh=36286;var Ha=2300,Lc=2301,Cc=2302,Bu=2400,zu=2401,Vu=2402;var rm=3200,om=3201;var am=0,lm=1,Ds="",En="srgb",zr="srgb-linear",Wa="linear",Et="srgb";var Or=7680;var Gu=519,cm=512,hm=513,fm=514,ad=515,um=516,dm=517,pm=518,mm=519,Hu=35044;var ld="300 es",Fi=2e3,Xa=2001;var Rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],o0=1234567,Va=Math.PI/180,Ho=180/Math.PI;function Qo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function cd(n,e){return(n%e+e)%e}function ox(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function ax(n,e,t){return n!==e?(t-n)/(e-n):0}function Ga(n,e,t){return(1-t)*n+t*e}function lx(n,e,t,i){return Ga(n,e,1-Math.exp(-t*i))}function cx(n,e=1){return e-Math.abs(cd(n,e*2)-e)}function hx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function fx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ux(n,e){return n+Math.floor(Math.random()*(e-n+1))}function dx(n,e){return n+Math.random()*(e-n)}function px(n){return n*(.5-Math.random())}function mx(n){n!==void 0&&(o0=n);let e=o0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gx(n){return n*Va}function xx(n){return n*Ho}function bx(n){return(n&n-1)===0&&n!==0}function vx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _x(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function zn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var hd={DEG2RAD:Va,RAD2DEG:Ho,generateUUID:Qo,clamp:ct,euclideanModulo:cd,mapLinear:ox,inverseLerp:ax,lerp:Ga,damp:lx,pingpong:cx,smoothstep:hx,smootherstep:fx,randInt:ux,randFloat:dx,randFloatSpread:px,seededRandom:mx,degToRad:gx,radToDeg:xx,isPowerOfTwo:bx,ceilPowerOfTwo:vx,floorPowerOfTwo:yx,setQuaternionFromProperEuler:_x,normalize:zn,denormalize:Bo},Ze=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ps=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(d!==x||l!==u||c!==f||h!==m){let g=1-a,p=l*u+c*f+h*m+d*x,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let _=Math.sqrt(y),S=Math.atan2(_,p*b);g=Math.sin(g*S)/_,a=Math.sin(a*S)/_}let v=a*b;if(l=l*g+u*v,c=c*g+f*v,h=h*g+m*v,d=d*g+x*v,g===1-a){let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-a*f,e[t+2]=c*m+h*f+a*u-l*d,e[t+3]=h*m-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(a0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(a0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bu.copy(this).projectOnVector(e),this.sub(bu)}reflect(e){return this.sub(bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bu=new G,a0=new Ps,Qe=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],x=s[0],g=s[3],p=s[6],b=s[1],y=s[4],v=s[7],_=s[2],S=s[5],E=s[8];return r[0]=o*x+a*b+l*_,r[3]=o*g+a*y+l*S,r[6]=o*p+a*v+l*E,r[1]=c*x+h*b+d*_,r[4]=c*g+h*y+d*S,r[7]=c*p+h*v+d*E,r[2]=u*x+f*b+m*_,r[5]=u*g+f*y+m*S,r[8]=u*p+f*v+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=t*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vu.makeScale(e,t)),this}rotate(e){return this.premultiply(vu.makeRotation(-e)),this}translate(e,t){return this.premultiply(vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vu=new Qe;function fd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gm(){let n=qa("canvas");return n.style.display="block",n}var l0={};function Wo(n){n in l0||(l0[n]=!0,console.warn(n))}function xm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var c0=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),h0=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mx(){let n={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=zo(s.r),s.g=zo(s.g),s.b=zo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ds?Wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Wo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Wo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[zr]:{primaries:e,whitePoint:i,transfer:Wa,toXYZ:c0,fromXYZ:h0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:c0,fromXYZ:h0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),n}var gt=Mx();function Cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ao,Dc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ao===void 0&&(Ao=qa("canvas")),Ao.width=e.width,Ao.height=e.height;let s=Ao.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ao}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Cs(t[i]/255)*255):t[i]=Cs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wx=0,Xo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=Qo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yu(s[o].image)):r.push(yu(s[o]))}else r=yu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function yu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sx=0,_u=new G,Vn=class n extends Rs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ir,s=ir,r=An,o=ur,a=Si,l=rs,c=n.DEFAULT_ANISOTROPY,h=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=Qo(),this.name="",this.source=new Xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_u).x}get height(){return this.source.getSize(_u).y}get depth(){return this.source.getSize(_u).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vo:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case Ic:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vo:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case Ic:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Ku;Vn.DEFAULT_ANISOTROPY=1;var Dt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(f+1)/2,_=(p+1)/2,S=(h+u)/4,E=(d+x)/4,T=(m+g)/4;return y>v&&y>_?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=E/i):v>_?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=T/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=E/r,s=T/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(d-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kc=class extends Rs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Vn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends kc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ya=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uc=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var or=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lc.copy(i.boundingBox)),lc.applyMatrix4(e.matrixWorld),this.union(lc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Na),cc.subVectors(this.max,Na),Co.subVectors(e.a,Na),Ro.subVectors(e.b,Na),Po.subVectors(e.c,Na),Js.subVectors(Ro,Co),$s.subVectors(Po,Ro),kr.subVectors(Co,Po);let t=[0,-Js.z,Js.y,0,-$s.z,$s.y,0,-kr.z,kr.y,Js.z,0,-Js.x,$s.z,0,-$s.x,kr.z,0,-kr.x,-Js.y,Js.x,0,-$s.y,$s.x,0,-kr.y,kr.x,0];return!Mu(t,Co,Ro,Po,cc)||(t=[1,0,0,0,1,0,0,0,1],!Mu(t,Co,Ro,Po,cc))?!1:(hc.crossVectors(Js,$s),t=[hc.x,hc.y,hc.z],Mu(t,Co,Ro,Po,cc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ws),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ws=[new G,new G,new G,new G,new G,new G,new G,new G],Di=new G,lc=new or,Co=new G,Ro=new G,Po=new G,Js=new G,$s=new G,kr=new G,Na=new G,cc=new G,hc=new G,Ur=new G;function Mu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ur.fromArray(n,r);let a=s.x*Math.abs(Ur.x)+s.y*Math.abs(Ur.y)+s.z*Math.abs(Ur.z),l=e.dot(Ur),c=t.dot(Ur),h=i.dot(Ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Tx=new or,Oa=new G,wu=new G,Vr=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Tx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oa.subVectors(e,this.center);let t=Oa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Oa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oa.copy(e.center).add(wu)),this.expandByPoint(Oa.copy(e.center).sub(wu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ss=new G,Su=new G,fc=new G,Ks=new G,Tu=new G,uc=new G,Eu=new G,qo=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ss.copy(this.origin).addScaledVector(this.direction,t),Ss.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Su.copy(e).add(t).multiplyScalar(.5),fc.copy(t).sub(e).normalize(),Ks.copy(this.origin).sub(Su);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fc),a=Ks.dot(this.direction),l=-Ks.dot(fc),c=Ks.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Su).addScaledVector(fc,u),f}intersectSphere(e,t){Ss.subVectors(e.center,this.origin);let i=Ss.dot(this.direction),s=Ss.dot(Ss)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ss)!==null}intersectTriangle(e,t,i,s,r){Tu.subVectors(t,e),uc.subVectors(i,e),Eu.crossVectors(Tu,uc);let o=this.direction.dot(Eu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ks.subVectors(this.origin,e);let l=a*this.direction.dot(uc.crossVectors(Ks,uc));if(l<0)return null;let c=a*this.direction.dot(Tu.cross(Ks));if(c<0||l+c>o)return null;let h=-a*Ks.dot(Eu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class n{constructor(e,t,i,s,r,o,a,l,c,h,d,u,f,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,d,u,f,m,x,g)}set(e,t,i,s,r,o,a,l,c,h,d,u,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Io.setFromMatrixColumn(e,0).length(),r=1/Io.setFromMatrixColumn(e,1).length(),o=1/Io.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,m=a*h,x=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u+x*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u-x*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,m=a*h,x=a*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-u*d,t[8]=m*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=o*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ex,e,Ax)}lookAt(e,t,i){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Qs.crossVectors(i,oi),Qs.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Qs.crossVectors(i,oi)),Qs.normalize(),dc.crossVectors(oi,Qs),s[0]=Qs.x,s[4]=dc.x,s[8]=oi.x,s[1]=Qs.y,s[5]=dc.y,s[9]=oi.y,s[2]=Qs.z,s[6]=dc.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],b=i[3],y=i[7],v=i[11],_=i[15],S=s[0],E=s[4],T=s[8],M=s[12],w=s[1],A=s[5],P=s[9],I=s[13],F=s[2],k=s[6],O=s[10],L=s[14],N=s[3],z=s[7],te=s[11],me=s[15];return r[0]=o*S+a*w+l*F+c*N,r[4]=o*E+a*A+l*k+c*z,r[8]=o*T+a*P+l*O+c*te,r[12]=o*M+a*I+l*L+c*me,r[1]=h*S+d*w+u*F+f*N,r[5]=h*E+d*A+u*k+f*z,r[9]=h*T+d*P+u*O+f*te,r[13]=h*M+d*I+u*L+f*me,r[2]=m*S+x*w+g*F+p*N,r[6]=m*E+x*A+g*k+p*z,r[10]=m*T+x*P+g*O+p*te,r[14]=m*M+x*I+g*L+p*me,r[3]=b*S+y*w+v*F+_*N,r[7]=b*E+y*A+v*k+_*z,r[11]=b*T+y*P+v*O+_*te,r[15]=b*M+y*I+v*L+_*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*d-s*c*d-r*a*u+i*c*u+s*a*f-i*l*f)+x*(+t*l*f-t*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+g*(+t*c*d-t*a*f-r*o*d+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-t*l*d+t*a*u+s*o*d-i*o*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],b=d*g*c-x*u*c+x*l*f-a*g*f-d*l*p+a*u*p,y=m*u*c-h*g*c-m*l*f+o*g*f+h*l*p-o*u*p,v=h*x*c-m*d*c+m*a*f-o*x*f-h*a*p+o*d*p,_=m*d*l-h*x*l-m*a*u+o*x*u+h*a*g-o*d*g,S=t*b+i*y+s*v+r*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=b*E,e[1]=(x*u*r-d*g*r-x*s*f+i*g*f+d*s*p-i*u*p)*E,e[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*E,e[3]=(d*l*r-a*u*r-d*s*c+i*u*c+a*s*f-i*l*f)*E,e[4]=y*E,e[5]=(h*g*r-m*u*r+m*s*f-t*g*f-h*s*p+t*u*p)*E,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*E,e[7]=(o*u*r-h*l*r+h*s*c-t*u*c-o*s*f+t*l*f)*E,e[8]=v*E,e[9]=(m*d*r-h*x*r-m*i*f+t*x*f+h*i*p-t*d*p)*E,e[10]=(o*x*r-m*a*r+m*i*c-t*x*c-o*i*p+t*a*p)*E,e[11]=(h*a*r-o*d*r-h*i*c+t*d*c+o*i*f-t*a*f)*E,e[12]=_*E,e[13]=(h*x*s-m*d*s+m*i*u-t*x*u-h*i*g+t*d*g)*E,e[14]=(m*a*s-o*x*s-m*i*l+t*x*l+o*i*g-t*a*g)*E,e[15]=(o*d*s-h*a*s+h*i*l-t*d*l-o*i*u+t*a*u)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,x=o*h,g=o*d,p=a*d,b=l*c,y=l*h,v=l*d,_=i.x,S=i.y,E=i.z;return s[0]=(1-(x+p))*_,s[1]=(f+v)*_,s[2]=(m-y)*_,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(u+p))*S,s[6]=(g+b)*S,s[7]=0,s[8]=(m+y)*E,s[9]=(g-b)*E,s[10]=(1-(u+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Io.set(s[0],s[1],s[2]).length(),o=Io.set(s[4],s[5],s[6]).length(),a=Io.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ki.copy(this);let c=1/r,h=1/o,d=1/a;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=h,ki.elements[5]*=h,ki.elements[6]*=h,ki.elements[8]*=d,ki.elements[9]*=d,ki.elements[10]*=d,t.setFromRotationMatrix(ki),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Fi,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Fi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Xa)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Fi,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Fi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Xa)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Io=new G,ki=new Jt,Ex=new G(0,0,0),Ax=new G(1,1,1),Qs=new G,dc=new G,oi=new G,f0=new Jt,u0=new Ps,ns=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return f0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(f0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return u0.setFromEuler(this),this.setFromQuaternion(u0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ns.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cx=0,d0=new G,Lo=new Ps,Ts=new Jt,pc=new G,Ba=new G,Rx=new G,Px=new Ps,p0=new G(1,0,0),m0=new G(0,1,0),g0=new G(0,0,1),x0={type:"added"},Ix={type:"removed"},Do={type:"childadded",child:null},Au={type:"childremoved",child:null},li=class n extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=Qo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new ns,i=new Ps,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Qe}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lo.setFromAxisAngle(e,t),this.quaternion.multiply(Lo),this}rotateOnWorldAxis(e,t){return Lo.setFromAxisAngle(e,t),this.quaternion.premultiply(Lo),this}rotateX(e){return this.rotateOnAxis(p0,e)}rotateY(e){return this.rotateOnAxis(m0,e)}rotateZ(e){return this.rotateOnAxis(g0,e)}translateOnAxis(e,t){return d0.copy(e).applyQuaternion(this.quaternion),this.position.add(d0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(p0,e)}translateY(e){return this.translateOnAxis(m0,e)}translateZ(e){return this.translateOnAxis(g0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ts.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pc.copy(e):pc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ts.lookAt(Ba,pc,this.up):Ts.lookAt(pc,Ba,this.up),this.quaternion.setFromRotationMatrix(Ts),s&&(Ts.extractRotation(s.matrixWorld),Lo.setFromRotationMatrix(Ts),this.quaternion.premultiply(Lo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(x0),Do.child=e,this.dispatchEvent(Do),Do.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ix),Au.child=e,this.dispatchEvent(Au),Au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(x0),Do.child=e,this.dispatchEvent(Do),Do.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,Rx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,Px,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};li.DEFAULT_UP=new G(0,1,0);li.DEFAULT_MATRIX_AUTO_UPDATE=!0;li.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ui=new G,Es=new G,Cu=new G,As=new G,ko=new G,Uo=new G,b0=new G,Ru=new G,Pu=new G,Iu=new G,Lu=new Dt,Du=new Dt,ku=new Dt,nr=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ui.subVectors(e,t),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ui.subVectors(s,t),Es.subVectors(i,t),Cu.subVectors(e,t);let o=Ui.dot(Ui),a=Ui.dot(Es),l=Ui.dot(Cu),c=Es.dot(Es),h=Es.dot(Cu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,As)===null?!1:As.x>=0&&As.y>=0&&As.x+As.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,As)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,As.x),l.addScaledVector(o,As.y),l.addScaledVector(a,As.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Lu.setScalar(0),Du.setScalar(0),ku.setScalar(0),Lu.fromBufferAttribute(e,t),Du.fromBufferAttribute(e,i),ku.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Lu,r.x),o.addScaledVector(Du,r.y),o.addScaledVector(ku,r.z),o}static isFrontFacing(e,t,i,s){return Ui.subVectors(i,t),Es.subVectors(e,t),Ui.cross(Es).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Ui.cross(Es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ko.subVectors(s,i),Uo.subVectors(r,i),Ru.subVectors(e,i);let l=ko.dot(Ru),c=Uo.dot(Ru);if(l<=0&&c<=0)return t.copy(i);Pu.subVectors(e,s);let h=ko.dot(Pu),d=Uo.dot(Pu);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(ko,o);Iu.subVectors(e,r);let f=ko.dot(Iu),m=Uo.dot(Iu);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Uo,a);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return b0.subVectors(r,s),a=(d-h)/(d-h+(f-m)),t.copy(s).addScaledVector(b0,a);let p=1/(g+x+u);return o=x*p,a=u*p,t.copy(i).addScaledVector(ko,o).addScaledVector(Uo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},mc={h:0,s:0,l:0};function Uu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var rt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=gt.workingColorSpace){if(e=cd(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Uu(o,r,e+1/3),this.g=Uu(o,r,e),this.b=Uu(o,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=En){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let i=bm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}copyLinearToSRGB(e){return this.r=zo(e.r),this.g=zo(e.g),this.b=zo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return gt.workingToColorSpace(Ln.copy(this),e),Math.round(ct(Ln.r*255,0,255))*65536+Math.round(ct(Ln.g*255,0,255))*256+Math.round(ct(Ln.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Ln.copy(this),t);let i=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=En){gt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,i=Ln.g,s=Ln.b;return e!==En?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(er),this.setHSL(er.h+e,er.s+t,er.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(er),e.getHSL(mc);let i=Ga(er.h,mc.h,t),s=Ga(er.s,mc.s,t),r=Ga(er.l,mc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new rt;rt.NAMES=bm;var Lx=0,ar=class extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=Qo(),this.name="",this.type="Material",this.blending=sr,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Pc,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==sr&&(i.blending=this.blending),this.side!==Ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Rc&&(i.blendSrc=this.blendSrc),this.blendDst!==Pc&&(i.blendDst=this.blendDst),this.blendEquation!==rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Br&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gn=class extends ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=$u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var en=new G,gc=new Ze,Dx=0,Dn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hu,this.updateRanges=[],this.gpuType=os,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)gc.fromBufferAttribute(this,t),gc.applyMatrix3(e),this.setXY(t,gc.x,gc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Bo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bo(t,this.array)),t}setX(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bo(t,this.array)),t}setY(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bo(t,this.array)),t}setW(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),i=zn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),i=zn(i,this.array),s=zn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),i=zn(i,this.array),s=zn(s,this.array),r=zn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hu&&(e.usage=this.usage),e}};var ja=class extends Dn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Za=class extends Dn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Gt=class extends Dn{constructor(e,t,i){super(new Float32Array(e),t,i)}},kx=0,_i=new Jt,Fu=new li,Fo=new G,ai=new or,za=new or,bn=new G,ln=class n extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=Qo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fd(e)?Za:ja)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,i){return _i.makeTranslation(e,t,i),this.applyMatrix4(_i),this}scale(e,t,i){return _i.makeScale(e,t,i),this.applyMatrix4(_i),this}lookAt(e){return Fu.lookAt(e),Fu.updateMatrix(),this.applyMatrix4(Fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];za.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(ai.min,za.min),ai.expandByPoint(bn),bn.addVectors(ai.max,za.max),ai.expandByPoint(bn)):(ai.expandByPoint(za.min),ai.expandByPoint(za.max))}ai.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)bn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(bn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)bn.fromBufferAttribute(a,c),l&&(Fo.fromBufferAttribute(e,c),bn.add(Fo)),s=Math.max(s,i.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new G,l[T]=new G;let c=new G,h=new G,d=new G,u=new Ze,f=new Ze,m=new Ze,x=new G,g=new G;function p(T,M,w){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,M),d.fromBufferAttribute(i,w),u.fromBufferAttribute(r,T),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,w),h.sub(c),d.sub(c),f.sub(u),m.sub(u);let A=1/(f.x*m.y-m.x*f.y);isFinite(A)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(A),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(A),a[T].add(x),a[M].add(x),a[w].add(x),l[T].add(g),l[M].add(g),l[w].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,M=b.length;T<M;++T){let w=b[T],A=w.start,P=w.count;for(let I=A,F=A+P;I<F;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new G,v=new G,_=new G,S=new G;function E(T){_.fromBufferAttribute(s,T),S.copy(_);let M=a[T];y.copy(M),y.sub(_.multiplyScalar(_.dot(M))).normalize(),v.crossVectors(S,M);let A=v.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,A)}for(let T=0,M=b.length;T<M;++T){let w=b[T],A=w.start,P=w.count;for(let I=A,F=A+P;I<F;I+=3)E(e.getX(I+0)),E(e.getX(I+1)),E(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Dn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,d=new G;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new Dn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},v0=new Jt,Fr=new qo,xc=new Vr,y0=new G,bc=new G,vc=new G,yc=new G,Nu=new G,_c=new G,_0=new G,Mc=new G,tt=class extends li{constructor(e=new ln,t=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){_c.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Nu.fromBufferAttribute(d,e),o?_c.addScaledVector(Nu,h):_c.addScaledVector(Nu.sub(t),h))}t.add(_c)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(r),Fr.copy(e.ray).recast(e.near),!(xc.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(xc,y0)===null||Fr.origin.distanceToSquared(y0)>(e.far-e.near)**2))&&(v0.copy(r).invert(),Fr.copy(e.ray).applyMatrix4(v0),!(i.boundingBox!==null&&Fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,_=y;v<_;v+=3){let S=a.getX(v),E=a.getX(v+1),T=a.getX(v+2);s=wc(this,p,e,i,c,h,d,S,E,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=wc(this,o,e,i,c,h,d,b,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,_=y;v<_;v+=3){let S=v,E=v+1,T=v+2;s=wc(this,p,e,i,c,h,d,S,E,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=g,y=g+1,v=g+2;s=wc(this,o,e,i,c,h,d,b,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Ux(n,e,t,i,s,r,o,a){let l;if(e.side===Cn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ni,a),l===null)return null;Mc.copy(a),Mc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Mc);return c<t.near||c>t.far?null:{distance:c,point:Mc.clone(),object:n}}function wc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,bc),n.getVertexPosition(l,vc),n.getVertexPosition(c,yc);let h=Ux(n,e,t,i,bc,vc,yc,_0);if(h){let d=new G;nr.getBarycoord(_0,bc,vc,yc,d),s&&(h.uv=nr.getInterpolatedAttribute(s,a,l,c,d,new Ze)),r&&(h.uv1=nr.getInterpolatedAttribute(r,a,l,c,d,new Ze)),o&&(h.normal=nr.getInterpolatedAttribute(o,a,l,c,d,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new G,materialIndex:0};nr.getNormal(bc,vc,yc,u.normal),h.face=u,h.barycoord=d}return h}var wi=class n extends ln{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(d,2));function m(x,g,p,b,y,v,_,S,E,T,M){let w=v/E,A=_/T,P=v/2,I=_/2,F=S/2,k=E+1,O=T+1,L=0,N=0,z=new G;for(let te=0;te<O;te++){let me=te*A-I;for(let ue=0;ue<k;ue++){let Ke=ue*w-P;z[x]=Ke*b,z[g]=me*y,z[p]=F,c.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[p]=S>0?1:-1,h.push(z.x,z.y,z.z),d.push(ue/E),d.push(1-te/T),L+=1}}for(let te=0;te<T;te++)for(let me=0;me<E;me++){let ue=u+me+k*te,Ke=u+me+k*(te+1),nt=u+(me+1)+k*(te+1),Ve=u+(me+1)+k*te;l.push(ue,Ke,Ve),l.push(Ke,nt,Ve),N+=6}a.addGroup(f,N,M),f+=N,u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function jr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Un(n){let e={};for(let t=0;t<n.length;t++){let i=jr(n[t]);for(let s in i)e[s]=i[s]}return e}function Fx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ud(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var vm={clone:jr,merge:Un},Nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ox=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vt=class extends ar{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nx,this.fragmentShader=Ox,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jr(e.uniforms),this.uniformsGroups=Fx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ja=class extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},tr=new G,M0=new Ze,w0=new Ze,Kn=class extends Ja{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tr.x,tr.y).multiplyScalar(-e/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tr.x,tr.y).multiplyScalar(-e/tr.z)}getViewSize(e,t){return this.getViewBounds(e,M0,w0),t.subVectors(w0,M0)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Va*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},No=-90,Oo=1,Fc=class extends li{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kn(No,Oo,e,t);s.layers=this.layers,this.add(s);let r=new Kn(No,Oo,e,t);r.layers=this.layers,this.add(r);let o=new Kn(No,Oo,e,t);o.layers=this.layers,this.add(o);let a=new Kn(No,Oo,e,t);a.layers=this.layers,this.add(a);let l=new Kn(No,Oo,e,t);l.layers=this.layers,this.add(l);let c=new Kn(No,Oo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},$a=class extends Vn{constructor(e=[],t=qr,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nc=class extends Mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new $a(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wi(5,5,5),r=new vt({name:"CubemapFromEquirect",uniforms:jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Is});r.uniforms.tEquirect.value=t;let o=new tt(s,r),a=t.minFilter;return t.minFilter===ur&&(t.minFilter=An),new Fc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Zt=class extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bx={type:"move"},jo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Zt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Gr=class extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var lr=class extends Vn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=kn,h=kn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ou=new G,zx=new G,Vx=new Qe,Qn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ou.subVectors(i,t).cross(zx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ou),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Vx.getNormalMatrix(e),s=this.coplanarPoint(Ou).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Nr=new Vr,Gx=new Ze(.5,.5),Sc=new G,Ka=class{constructor(e=new Qn,t=new Qn,i=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],b=r[12],y=r[13],v=r[14],_=r[15];if(s[0].setComponents(c-o,f-h,p-m,_-b).normalize(),s[1].setComponents(c+o,f+h,p+m,_+b).normalize(),s[2].setComponents(c+a,f+d,p+x,_+y).normalize(),s[3].setComponents(c-a,f-d,p-x,_-y).normalize(),i)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,f-u,p-g,_-v).normalize();else if(s[4].setComponents(c-l,f-u,p-g,_-v).normalize(),t===Fi)s[5].setComponents(c+l,f+u,p+g,_+v).normalize();else if(t===Xa)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(e){Nr.center.set(0,0,0);let t=Gx.distanceTo(e.center);return Nr.radius=.7071067811865476+t,Nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Sc.x=s.normal.x>0?e.max.x:e.min.x,Sc.y=s.normal.y>0?e.max.y:e.min.y,Sc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Oc=class extends ar{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},S0=new Jt,Wu=new qo,Tc=new Vr,Ec=new G,Oi=class extends li{constructor(e=new ln,t=new Oc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tc.copy(i.boundingSphere),Tc.applyMatrix4(s),Tc.radius+=r,e.ray.intersectsSphere(Tc)===!1)return;S0.copy(s).invert(),Wu.copy(e.ray).applyMatrix4(S0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,x=f;m<x;m++){let g=c.getX(m);Ec.fromBufferAttribute(d,g),T0(Ec,g,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,x=f;m<x;m++)Ec.fromBufferAttribute(d,m),T0(Ec,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function T0(n,e,t,i,s,r,o){let a=Wu.distanceSqToPoint(n);if(a<t){let l=new G;Wu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Hr=class extends Vn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qa=class extends Vn{constructor(e,t,i=dr,s,r,o,a=kn,l=kn,c,h=Go,d=1){if(h!==Go&&h!==Ko)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},el=class extends Vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Wr=class n extends ln{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],g=i/2,p=0;b(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Gt(d,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(f,2));function b(){let v=new G,_=new G,S=0,E=(t-e)/i;for(let T=0;T<=r;T++){let M=[],w=T/r,A=w*(t-e)+e;for(let P=0;P<=s;P++){let I=P/s,F=I*l+a,k=Math.sin(F),O=Math.cos(F);_.x=A*k,_.y=-w*i+g,_.z=A*O,d.push(_.x,_.y,_.z),v.set(k,E,O).normalize(),u.push(v.x,v.y,v.z),f.push(I,1-w),M.push(m++)}x.push(M)}for(let T=0;T<s;T++)for(let M=0;M<r;M++){let w=x[M][T],A=x[M+1][T],P=x[M+1][T+1],I=x[M][T+1];(e>0||M!==0)&&(h.push(w,A,I),S+=3),(t>0||M!==r-1)&&(h.push(A,P,I),S+=3)}c.addGroup(p,S,0),p+=S}function y(v){let _=m,S=new Ze,E=new G,T=0,M=v===!0?e:t,w=v===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,g*w,0),u.push(0,w,0),f.push(.5,.5),m++;let A=m;for(let P=0;P<=s;P++){let F=P/s*l+a,k=Math.cos(F),O=Math.sin(F);E.x=M*O,E.y=g*w,E.z=M*k,d.push(E.x,E.y,E.z),u.push(0,w,0),S.x=k*.5+.5,S.y=O*.5*w+.5,f.push(S.x,S.y),m++}for(let P=0;P<s;P++){let I=_+P,F=A+P;v===!0?h.push(F,F+1,I):h.push(F+1,F,I),T+=3}c.addGroup(p,T,v===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bc=class n extends ln{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new G,v=new G,_=new G;for(let S=0;S<t.length;S+=3)f(t[S+0],y),f(t[S+1],v),f(t[S+2],_),l(y,v,_,b)}function l(b,y,v,_){let S=_+1,E=[];for(let T=0;T<=S;T++){E[T]=[];let M=b.clone().lerp(v,T/S),w=y.clone().lerp(v,T/S),A=S-T;for(let P=0;P<=A;P++)P===0&&T===S?E[T][P]=M:E[T][P]=M.clone().lerp(w,P/A)}for(let T=0;T<S;T++)for(let M=0;M<2*(S-T)-1;M++){let w=Math.floor(M/2);M%2===0?(u(E[T][w+1]),u(E[T+1][w]),u(E[T][w])):(u(E[T][w+1]),u(E[T+1][w+1]),u(E[T+1][w]))}}function c(b){let y=new G;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(b),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let b=new G;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let v=g(b)/2/Math.PI+.5,_=p(b)/Math.PI+.5;o.push(v,1-_)}m(),d()}function d(){for(let b=0;b<o.length;b+=6){let y=o[b+0],v=o[b+2],_=o[b+4],S=Math.max(y,v,_),E=Math.min(y,v,_);S>.9&&E<.1&&(y<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),_<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,y){let v=b*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function m(){let b=new G,y=new G,v=new G,_=new G,S=new Ze,E=new Ze,T=new Ze;for(let M=0,w=0;M<r.length;M+=9,w+=6){b.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),S.set(o[w+0],o[w+1]),E.set(o[w+2],o[w+3]),T.set(o[w+4],o[w+5]),_.copy(b).add(y).add(v).divideScalar(3);let A=g(_);x(S,w+0,b,A),x(E,w+2,y,A),x(T,w+4,v,A)}}function x(b,y,v,_){_<0&&b.x===1&&(o[y]=b.x-1),v.x===0&&v.z===0&&(o[y]=_/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var tl=class n extends Bc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},tn=class n extends ln{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let b=p*u-o;for(let y=0;y<c;y++){let v=y*d-r;m.push(v,-b,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let y=b+c*p,v=b+c*(p+1),_=b+1+c*(p+1),S=b+1+c*p;f.push(y,v,S),f.push(v,_,S)}this.setIndex(f),this.setAttribute("position",new Gt(m,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var zc=class extends ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vc=class extends ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ac(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Hx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gc=class extends Xr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zu:r=e,a=2*t-i;break;case Vu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zu:o=e,l=2*i-t;break;case Vu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,b=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let _=0;_!==a;++_)r[_]=p*o[h+_]+b*o[c+_]+y*o[l+_]+v*o[d+_];return r}},Hc=class extends Xr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Wc=class extends Xr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ci=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ac(t,this.TimeBufferType),this.values=Ac(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ac(e.times,Array),values:Ac(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ha:t=this.InterpolantFactoryMethodDiscrete;break;case Lc:t=this.InterpolantFactoryMethodLinear;break;case Cc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ha;case this.InterpolantFactoryMethodLinear:return Lc;case this.InterpolantFactoryMethodSmooth:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Hx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Cc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let x=t[d+m];if(x!==t[u+m]||x!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Lc;var cr=class extends ci{constructor(e,t,i){super(e,t,i)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Ha;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends ci{constructor(e,t,i,s){super(e,t,i,s)}};Xc.prototype.ValueTypeName="color";var qc=class extends ci{constructor(e,t,i,s){super(e,t,i,s)}};qc.prototype.ValueTypeName="number";var Yc=class extends Xr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ps.slerpFlat(r,0,o,c-a,o,c,l);return r}},nl=class extends ci{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Yc(this.times,this.values,this.getValueSize(),e)}};nl.prototype.ValueTypeName="quaternion";nl.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends ci{constructor(e,t,i){super(e,t,i)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Ha;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends ci{constructor(e,t,i,s){super(e,t,i,s)}};jc.prototype.ValueTypeName="vector";var Zc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ym=new Zc,Jc=class{constructor(e){this.manager=e!==void 0?e:ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends Ja{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var $c=class extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var dd="\\[\\]\\.:\\/",Wx=new RegExp("["+dd+"]","g"),pd="[^"+dd+"]",Xx="[^"+dd.replace("\\.","")+"]",qx=/((?:WC+[\/:])*)/.source.replace("WC",pd),Yx=/(WCOD+)?/.source.replace("WCOD",Xx),jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pd),Zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pd),Jx=new RegExp("^"+qx+Yx+jx+Zx+"$"),$x=["material","materials","bones","map"],Xu=class{constructor(e,t,i){let s=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wx,"")}static parseTrackName(e){let t=Jx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$x.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Xu;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pw=new Float32Array(1);var E0=new Jt,Bi=class{constructor(e,t,i=0,s=1/0){this.ray=new qo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return E0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(E0),this}intersectObject(e,t=!0,i=[]){return qu(e,this,i,t),i.sort(A0),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)qu(e[s],this,i,t);return i.sort(A0),i}};function A0(n,e){return n.distance-e.distance}function qu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)qu(r[o],e,t,!0)}}function md(n,e,t,i){let s=Kx(i);switch(t){case id:return n*e;case rd:return n*e/s.components*s.byteLength;case fh:return n*e/s.components*s.byteLength;case od:return n*e*2/s.components*s.byteLength;case uh:return n*e*2/s.components*s.byteLength;case sd:return n*e*3/s.components*s.byteLength;case Si:return n*e*4/s.components*s.byteLength;case dh:return n*e*4/s.components*s.byteLength;case rl:case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case al:case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mh:case xh:return Math.max(n,16)*Math.max(e,8)/4;case ph:case gh:return Math.max(n,8)*Math.max(e,8)/2;case bh:case vh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _h:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Th:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Lh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Dh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case kh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Uh:case Fh:case Nh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Oh:case Bh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case zh:case Vh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kx(n){switch(n){case rs:case Qu:return{byteLength:1,components:1};case Zo:case ed:case Jo:return{byteLength:2,components:1};case ch:case hh:return{byteLength:2,components:4};case dr:case lh:case os:return{byteLength:4,components:1};case td:case nd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Wm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function eb(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var tb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nb=`#ifdef USE_ALPHAHASH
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
#endif`,ib=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ob=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ab=`#ifdef USE_AOMAP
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
#endif`,lb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cb=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,hb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ub=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,db=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pb=`#ifdef USE_IRIDESCENCE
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
#endif`,mb=`#ifdef USE_BUMPMAP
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
#endif`,gb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_b=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Sb=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Tb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Eb=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ab=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ib="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Db=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,kb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ub=`#ifdef USE_ENVMAP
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
#endif`,Fb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ob=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gb=`#ifdef USE_GRADIENTMAP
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
}`,Hb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qb=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Yb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,jb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$b=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Qb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ev=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,av=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hv=`#if defined( USE_POINTS_UV )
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
#endif`,fv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gv=`#ifdef USE_MORPHTARGETS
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
#endif`,xv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wv=`#ifdef USE_NORMALMAP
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
#endif`,Sv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Av=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Ov=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Bv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vv=`#ifdef USE_SKINNING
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
#endif`,Gv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hv=`#ifdef USE_SKINNING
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
#endif`,Wv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jv=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zv=`#ifdef USE_TRANSMISSION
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
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ty=`uniform sampler2D t2D;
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`#include <common>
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
}`,ay=`#if DEPTH_PACKING == 3200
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
}`,ly=`#define DISTANCE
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
}`,cy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`uniform float scale;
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
}`,dy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#define LAMBERT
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
}`,xy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,by=`#define MATCAP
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
}`,vy=`#define MATCAP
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
}`,yy=`#define NORMAL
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
}`,_y=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,My=`#define PHONG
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
}`,wy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Sy=`#define STANDARD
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
}`,Ty=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Ey=`#define TOON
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
}`,Ay=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Cy=`uniform float size;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Py=`#include <common>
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
}`,Iy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ly=`uniform float rotation;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:tb,alphahash_pars_fragment:nb,alphamap_fragment:ib,alphamap_pars_fragment:sb,alphatest_fragment:rb,alphatest_pars_fragment:ob,aomap_fragment:ab,aomap_pars_fragment:lb,batching_pars_vertex:cb,batching_vertex:hb,begin_vertex:fb,beginnormal_vertex:ub,bsdfs:db,iridescence_fragment:pb,bumpmap_pars_fragment:mb,clipping_planes_fragment:gb,clipping_planes_pars_fragment:xb,clipping_planes_pars_vertex:bb,clipping_planes_vertex:vb,color_fragment:yb,color_pars_fragment:_b,color_pars_vertex:Mb,color_vertex:wb,common:Sb,cube_uv_reflection_fragment:Tb,defaultnormal_vertex:Eb,displacementmap_pars_vertex:Ab,displacementmap_vertex:Cb,emissivemap_fragment:Rb,emissivemap_pars_fragment:Pb,colorspace_fragment:Ib,colorspace_pars_fragment:Lb,envmap_fragment:Db,envmap_common_pars_fragment:kb,envmap_pars_fragment:Ub,envmap_pars_vertex:Fb,envmap_physical_pars_fragment:Yb,envmap_vertex:Nb,fog_vertex:Ob,fog_pars_vertex:Bb,fog_fragment:zb,fog_pars_fragment:Vb,gradientmap_pars_fragment:Gb,lightmap_pars_fragment:Hb,lights_lambert_fragment:Wb,lights_lambert_pars_fragment:Xb,lights_pars_begin:qb,lights_toon_fragment:jb,lights_toon_pars_fragment:Zb,lights_phong_fragment:Jb,lights_phong_pars_fragment:$b,lights_physical_fragment:Kb,lights_physical_pars_fragment:Qb,lights_fragment_begin:ev,lights_fragment_maps:tv,lights_fragment_end:nv,logdepthbuf_fragment:iv,logdepthbuf_pars_fragment:sv,logdepthbuf_pars_vertex:rv,logdepthbuf_vertex:ov,map_fragment:av,map_pars_fragment:lv,map_particle_fragment:cv,map_particle_pars_fragment:hv,metalnessmap_fragment:fv,metalnessmap_pars_fragment:uv,morphinstance_vertex:dv,morphcolor_vertex:pv,morphnormal_vertex:mv,morphtarget_pars_vertex:gv,morphtarget_vertex:xv,normal_fragment_begin:bv,normal_fragment_maps:vv,normal_pars_fragment:yv,normal_pars_vertex:_v,normal_vertex:Mv,normalmap_pars_fragment:wv,clearcoat_normal_fragment_begin:Sv,clearcoat_normal_fragment_maps:Tv,clearcoat_pars_fragment:Ev,iridescence_pars_fragment:Av,opaque_fragment:Cv,packing:Rv,premultiplied_alpha_fragment:Pv,project_vertex:Iv,dithering_fragment:Lv,dithering_pars_fragment:Dv,roughnessmap_fragment:kv,roughnessmap_pars_fragment:Uv,shadowmap_pars_fragment:Fv,shadowmap_pars_vertex:Nv,shadowmap_vertex:Ov,shadowmask_pars_fragment:Bv,skinbase_vertex:zv,skinning_pars_vertex:Vv,skinning_vertex:Gv,skinnormal_vertex:Hv,specularmap_fragment:Wv,specularmap_pars_fragment:Xv,tonemapping_fragment:qv,tonemapping_pars_fragment:Yv,transmission_fragment:jv,transmission_pars_fragment:Zv,uv_pars_fragment:Jv,uv_pars_vertex:$v,uv_vertex:Kv,worldpos_vertex:Qv,background_vert:ey,background_frag:ty,backgroundCube_vert:ny,backgroundCube_frag:iy,cube_vert:sy,cube_frag:ry,depth_vert:oy,depth_frag:ay,distanceRGBA_vert:ly,distanceRGBA_frag:cy,equirect_vert:hy,equirect_frag:fy,linedashed_vert:uy,linedashed_frag:dy,meshbasic_vert:py,meshbasic_frag:my,meshlambert_vert:gy,meshlambert_frag:xy,meshmatcap_vert:by,meshmatcap_frag:vy,meshnormal_vert:yy,meshnormal_frag:_y,meshphong_vert:My,meshphong_frag:wy,meshphysical_vert:Sy,meshphysical_frag:Ty,meshtoon_vert:Ey,meshtoon_frag:Ay,points_vert:Cy,points_frag:Ry,shadow_vert:Py,shadow_frag:Iy,sprite_vert:Ly,sprite_frag:Dy},Me={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},as={basic:{uniforms:Un([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Un([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new rt(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Un([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Un([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Un([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new rt(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Un([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Un([Me.points,Me.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Un([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Un([Me.common,Me.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Un([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Un([Me.sprite,Me.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:Un([Me.common,Me.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:Un([Me.lights,Me.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};as.physical={uniforms:Un([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Gh={r:0,b:0,g:0},Zr=new ns,ky=new Jt;function Uy(n,e,t,i,s,r,o){let a=new rt(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,_=m(y);_===null?p(a,l):_&&_.isColor&&(p(_,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===il)?(h===void 0&&(h=new tt(new wi(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:jr(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zr.copy(v.backgroundRotation),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ky.makeRotationFromEuler(Zr)),h.material.toneMapped=gt.getTransfer(_.colorSpace)!==Et,(d!==_||u!==_.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new tt(new tn(2,2),new vt({name:"BackgroundMaterial",uniforms:jr(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=gt.getTransfer(_.colorSpace)!==Et,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(Gh,ud(n)),i.buffers.color.setClear(Gh.r,Gh.g,Gh.b,v,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g,dispose:b}}function Fy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(w,A,P,I,F){let k=!1,O=d(I,P,A);r!==O&&(r=O,c(r.object)),k=f(w,I,P,F),k&&m(w,I,P,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(w,A,P,I),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function d(w,A,P){let I=P.wireframe===!0,F=i[w.id];F===void 0&&(F={},i[w.id]=F);let k=F[A.id];k===void 0&&(k={},F[A.id]=k);let O=k[I];return O===void 0&&(O=u(l()),k[I]=O),O}function u(w){let A=[],P=[],I=[];for(let F=0;F<t;F++)A[F]=0,P[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:I,object:w,attributes:{},index:null}}function f(w,A,P,I){let F=r.attributes,k=A.attributes,O=0,L=P.getAttributes();for(let N in L)if(L[N].location>=0){let te=F[N],me=k[N];if(me===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(me=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(me=w.instanceColor)),te===void 0||te.attribute!==me||me&&te.data!==me.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function m(w,A,P,I){let F={},k=A.attributes,O=0,L=P.getAttributes();for(let N in L)if(L[N].location>=0){let te=k[N];te===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(te=w.instanceColor));let me={};me.attribute=te,te&&te.data&&(me.data=te.data),F[N]=me,O++}r.attributes=F,r.attributesNum=O,r.index=I}function x(){let w=r.newAttributes;for(let A=0,P=w.length;A<P;A++)w[A]=0}function g(w){p(w,0)}function p(w,A){let P=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;P[w]=1,I[w]===0&&(n.enableVertexAttribArray(w),I[w]=1),F[w]!==A&&(n.vertexAttribDivisor(w,A),F[w]=A)}function b(){let w=r.newAttributes,A=r.enabledAttributes;for(let P=0,I=A.length;P<I;P++)A[P]!==w[P]&&(n.disableVertexAttribArray(P),A[P]=0)}function y(w,A,P,I,F,k,O){O===!0?n.vertexAttribIPointer(w,A,P,F,k):n.vertexAttribPointer(w,A,P,I,F,k)}function v(w,A,P,I){x();let F=I.attributes,k=P.getAttributes(),O=A.defaultAttributeValues;for(let L in k){let N=k[L];if(N.location>=0){let z=F[L];if(z===void 0&&(L==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),L==="instanceColor"&&w.instanceColor&&(z=w.instanceColor)),z!==void 0){let te=z.normalized,me=z.itemSize,ue=e.get(z);if(ue===void 0)continue;let Ke=ue.buffer,nt=ue.type,Ve=ue.bytesPerElement,j=nt===n.INT||nt===n.UNSIGNED_INT||z.gpuType===lh;if(z.isInterleavedBufferAttribute){let $=z.data,se=$.stride,ve=z.offset;if($.isInstancedInterleavedBuffer){for(let ge=0;ge<N.locationSize;ge++)p(N.location+ge,$.meshPerAttribute);w.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ge=0;ge<N.locationSize;ge++)g(N.location+ge);n.bindBuffer(n.ARRAY_BUFFER,Ke);for(let ge=0;ge<N.locationSize;ge++)y(N.location+ge,me/N.locationSize,nt,te,se*Ve,(ve+me/N.locationSize*ge)*Ve,j)}else{if(z.isInstancedBufferAttribute){for(let $=0;$<N.locationSize;$++)p(N.location+$,z.meshPerAttribute);w.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let $=0;$<N.locationSize;$++)g(N.location+$);n.bindBuffer(n.ARRAY_BUFFER,Ke);for(let $=0;$<N.locationSize;$++)y(N.location+$,me/N.locationSize,nt,te,me*Ve,me/N.locationSize*$*Ve,j)}}else if(O!==void 0){let te=O[L];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(N.location,te);break;case 3:n.vertexAttrib3fv(N.location,te);break;case 4:n.vertexAttrib4fv(N.location,te);break;default:n.vertexAttrib1fv(N.location,te)}}}}b()}function _(){T();for(let w in i){let A=i[w];for(let P in A){let I=A[P];for(let F in I)h(I[F].object),delete I[F];delete A[P]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;let A=i[w.id];for(let P in A){let I=A[P];for(let F in I)h(I[F].object),delete I[F];delete A[P]}delete i[w.id]}function E(w){for(let A in i){let P=i[A];if(P[w.id]===void 0)continue;let I=P[w.id];for(let F in I)h(I[F].object),delete I[F];delete P[w.id]}}function T(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:M,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Ny(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),t.update(h,i,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];t.update(f,i,1)}function l(c,h,d,u){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Oy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Si&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let T=E===Jo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==rs&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==os&&!T)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=m>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:_,maxSamples:S}}function By(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Qn,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,y=b*4,v=p.clippingState||null;l.value=v,v=h(m,u,y,f);for(let _=0;_!==y;++_)v[_]=t[_];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(d[y]).applyMatrix4(b,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function zy(n){let e=new WeakMap;function t(o,a){return a===rh?o.mapping=qr:a===oh&&(o.mapping=Yr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===rh||a===oh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Nc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ta=4,_m=[.125,.215,.35,.446,.526,.582],Kr=20,gd=new fr,Mm=new rt,xd=null,bd=0,vd=0,yd=!1,$r=(1+Math.sqrt(5))/2,ea=1/$r,wm=[new G(-$r,ea,0),new G($r,ea,0),new G(-ea,0,$r),new G(ea,0,$r),new G(0,$r,-ea),new G(0,$r,ea),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Vy=new G,Xh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Vy}=r;xd=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),vd=this._renderer.getActiveMipmapLevel(),yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Em(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xd,bd,vd),this._renderer.xr.enabled=yd,e.scissorTest=!1,Hh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qr||e.mapping===Yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xd=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),vd=this._renderer.getActiveMipmapLevel(),yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:Jo,format:Si,colorSpace:zr,depthBuffer:!1},s=Sm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sm(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gy(r)),this._blurMaterial=Hy(r,e,t)}return s}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,gd)}_sceneToCubeUV(e,t,i,s,r){let l=new Kn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Mm),d.toneMapping=Ls,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new Gn({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),g=new tt(new wi,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(Mm),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let _=this._cubeSize;Hh(s,v*_,y>2?_:0,_,_),d.setRenderTarget(s),p&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===qr||e.mapping===Yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Em()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Hh(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,gd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wm[(s-r-1)%wm.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new tt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Kr-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Kr;g>Kr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Kr}`);let p=[],b=0;for(let E=0;E<Kr;++E){let T=E/x,M=Math.exp(-T*T/2);p.push(M),E===0?b+=M:E<g&&(b+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/b;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-i;let v=this._sizeLods[s],_=3*v*(s>y-ta?s-y+ta:0),S=4*(this._cubeSize-v);Hh(t,_,S,3*v,2*v),l.setRenderTarget(t),l.render(d,gd)}};function Gy(n){let e=[],t=[],i=[],s=n,r=n-ta+1+_m.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-ta?l=_m[o-n+ta-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*f),y=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let S=0;S<f;S++){let E=S%3*2/3-1,T=S>2?0:-1,M=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];b.set(M,x*m*S),y.set(u,g*m*S);let w=[S,S,S,S,S,S];v.set(w,p*m*S)}let _=new ln;_.setAttribute("position",new Dn(b,x)),_.setAttribute("uv",new Dn(y,g)),_.setAttribute("faceIndex",new Dn(v,p)),e.push(_),s>ta&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Sm(n,e,t){let i=new Mi(n,e,t);return i.texture.mapping=il,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hh(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Hy(n,e,t){let i=new Float32Array(Kr),s=new G(0,1,0);return new vt({name:"SphericalGaussianBlur",defines:{n:Kr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Tm(){return new vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Em(){return new vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Pd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Wy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===rh||l===oh,h=l===qr||l===Yr;if(c||h){let d=e.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Xh(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Xh(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Xy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Wo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function qy(n,e,t,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)e.update(u[f],n.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,m=d.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let y=0,v=b.length;y<v;y+=3){let _=b[y+0],S=b[y+1],E=b[y+2];u.push(_,S,S,E,E,_)}}else if(m!==void 0){let b=m.array;x=m.version;for(let y=0,v=b.length/3-1;y<v;y+=3){let _=y+0,S=y+1,E=y+2;u.push(_,S,S,E,E,_)}}else return;let g=new(fd(u)?Za:ja)(u,1);g.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Yy(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),t.update(f,i,1)}function c(u,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,u*o,m),t.update(f,i,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function d(u,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*x[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function jy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Zy(n,e,t){let i=new WeakMap,s=new Dt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let M=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,_=1;v>e.maxTextureSize&&(_=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*_*4*d),E=new Ya(S,v,_,d);E.type=os,E.needsUpdate=!0;let T=y*4;for(let w=0;w<d;w++){let A=g[w],P=p[w],I=b[w],F=v*_*4*w;for(let k=0;k<A.count;k++){let O=k*T;f===!0&&(s.fromBufferAttribute(A,k),S[F+O+0]=s.x,S[F+O+1]=s.y,S[F+O+2]=s.z,S[F+O+3]=0),m===!0&&(s.fromBufferAttribute(P,k),S[F+O+4]=s.x,S[F+O+5]=s.y,S[F+O+6]=s.z,S[F+O+7]=0),x===!0&&(s.fromBufferAttribute(I,k),S[F+O+8]=s.x,S[F+O+9]=s.y,S[F+O+10]=s.z,S[F+O+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:E,size:new Ze(v,_)},i.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Jy(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Xm=new Vn,Am=new Qa(1,1),qm=new Ya,Ym=new Uc,jm=new $a,Cm=[],Rm=[],Pm=new Float32Array(16),Im=new Float32Array(9),Lm=new Float32Array(4);function ia(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Cm[s];if(r===void 0&&(r=new Float32Array(s),Cm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Yh(n,e){let t=Rm[e];t===void 0&&(t=new Int32Array(e),Rm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $y(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function t_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;Lm.set(i),n.uniformMatrix2fv(this.addr,!1,Lm),hn(t,i)}}function n_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;Im.set(i),n.uniformMatrix3fv(this.addr,!1,Im),hn(t,i)}}function i_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;Pm.set(i),n.uniformMatrix4fv(this.addr,!1,Pm),hn(t,i)}}function s_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function o_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function a_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function l_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function c_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function h_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function u_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Am.compareFunction=ad,r=Am):r=Xm,t.setTexture2D(e||r,s)}function d_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ym,s)}function p_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||jm,s)}function m_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||qm,s)}function g_(n){switch(n){case 5126:return $y;case 35664:return Ky;case 35665:return Qy;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return o_;case 35669:case 35673:return a_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function x_(n,e){n.uniform1fv(this.addr,e)}function b_(n,e){let t=ia(e,this.size,2);n.uniform2fv(this.addr,t)}function v_(n,e){let t=ia(e,this.size,3);n.uniform3fv(this.addr,t)}function y_(n,e){let t=ia(e,this.size,4);n.uniform4fv(this.addr,t)}function __(n,e){let t=ia(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function M_(n,e){let t=ia(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function w_(n,e){let t=ia(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function S_(n,e){n.uniform1iv(this.addr,e)}function T_(n,e){n.uniform2iv(this.addr,e)}function E_(n,e){n.uniform3iv(this.addr,e)}function A_(n,e){n.uniform4iv(this.addr,e)}function C_(n,e){n.uniform1uiv(this.addr,e)}function R_(n,e){n.uniform2uiv(this.addr,e)}function P_(n,e){n.uniform3uiv(this.addr,e)}function I_(n,e){n.uniform4uiv(this.addr,e)}function L_(n,e,t){let i=this.cache,s=e.length,r=Yh(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Xm,r[o])}function D_(n,e,t){let i=this.cache,s=e.length,r=Yh(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ym,r[o])}function k_(n,e,t){let i=this.cache,s=e.length,r=Yh(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||jm,r[o])}function U_(n,e,t){let i=this.cache,s=e.length,r=Yh(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||qm,r[o])}function F_(n){switch(n){case 5126:return x_;case 35664:return b_;case 35665:return v_;case 35666:return y_;case 35674:return __;case 35675:return M_;case 35676:return w_;case 5124:case 35670:return S_;case 35667:case 35671:return T_;case 35668:case 35672:return E_;case 35669:case 35673:return A_;case 5125:return C_;case 36294:return R_;case 36295:return P_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return U_}}var Md=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=g_(t.type)}},wd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F_(t.type)}},Sd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},_d=/(\w+)(\])?(\[|\.)?/g;function Dm(n,e){n.seq.push(e),n.map[e.id]=e}function N_(n,e,t){let i=n.name,s=i.length;for(_d.lastIndex=0;;){let r=_d.exec(i),o=_d.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Dm(t,c===void 0?new Md(a,n,e):new wd(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Sd(a),Dm(t,d)),t=d}}}var na=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);N_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function km(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var O_=37297,B_=0;function z_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Um=new Qe;function V_(n){gt._getMatrix(Um,gt.workingColorSpace,n);let e=`mat3( ${Um.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case Wa:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Fm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+z_(n.getShaderSource(e),a)}else return r}function G_(n,e){let t=V_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function H_(n,e){let t;switch(e){case $0:t="Linear";break;case K0:t="Reinhard";break;case Q0:t="Cineon";break;case em:t="ACESFilmic";break;case nm:t="AgX";break;case im:t="Neutral";break;case tm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wh=new G;function W_(){gt.getLuminanceCoefficients(Wh);let n=Wh.x.toFixed(4),e=Wh.y.toFixed(4),t=Wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cl).join(`
`)}function q_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Y_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function cl(n){return n!==""}function Nm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Om(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var j_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Td(n){return n.replace(j_,J_)}var Z_=new Map;function J_(n,e){let t=it[e];if(t===void 0){let i=Z_.get(e);if(i!==void 0)t=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Td(t)}var $_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bm(n){return n.replace($_,K_)}function K_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Q_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ju?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===P0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===is&&(e="SHADOWMAP_TYPE_VSM"),e}function e3(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qr:case Yr:e="ENVMAP_TYPE_CUBE";break;case il:e="ENVMAP_TYPE_CUBE_UV";break}return e}function t3(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Yr&&(e="ENVMAP_MODE_REFRACTION"),e}function n3(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $u:e="ENVMAP_BLENDING_MULTIPLY";break;case Z0:e="ENVMAP_BLENDING_MIX";break;case J0:e="ENVMAP_BLENDING_ADD";break}return e}function i3(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function s3(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Q_(t),c=e3(t),h=t3(t),d=n3(t),u=i3(t),f=X_(t),m=q_(r),x=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(cl).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(cl).join(`
`),p.length>0&&(p+=`
`)):(g=[zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cl).join(`
`),p=[zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ls?"#define TONE_MAPPING":"",t.toneMapping!==Ls?it.tonemapping_pars_fragment:"",t.toneMapping!==Ls?H_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,G_("linearToOutputTexel",t.outputColorSpace),W_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cl).join(`
`)),o=Td(o),o=Nm(o,t),o=Om(o,t),a=Td(a),a=Nm(a,t),a=Om(a,t),o=Bm(o),a=Bm(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=b+g+o,v=b+p+a,_=km(s,s.VERTEX_SHADER,y),S=km(s,s.FRAGMENT_SHADER,v);s.attachShader(x,_),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(A){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(_)||"",F=s.getShaderInfoLog(S)||"",k=P.trim(),O=I.trim(),L=F.trim(),N=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,_,S);else{let te=Fm(s,_,"vertex"),me=Fm(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+te+`
`+me)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||L==="")&&(z=!1);z&&(A.diagnostics={runnable:N,programLog:k,vertexShader:{log:O,prefix:g},fragmentShader:{log:L,prefix:p}})}s.deleteShader(_),s.deleteShader(S),T=new na(s,x),M=Y_(s,x)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,O_)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=B_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=S,this}var r3=0,Ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ad(e),t.set(e,i)),i}},Ad=class{constructor(e){this.id=r3++,this.code=e,this.usedTimes=0}};function o3(n,e,t,i,s,r,o){let a=new Yo,l=new Ed,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,w,A,P,I){let F=P.fog,k=I.geometry,O=M.isMeshStandardMaterial?P.environment:null,L=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),N=L&&L.mapping===il?L.image.height:null,z=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let te=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,me=te!==void 0?te.length:0,ue=0;k.morphAttributes.position!==void 0&&(ue=1),k.morphAttributes.normal!==void 0&&(ue=2),k.morphAttributes.color!==void 0&&(ue=3);let Ke,nt,Ve,j;if(z){let wt=as[z];Ke=wt.vertexShader,nt=wt.fragmentShader}else Ke=M.vertexShader,nt=M.fragmentShader,l.update(M),Ve=l.getVertexShaderID(M),j=l.getFragmentShaderID(M);let $=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),ve=I.isInstancedMesh===!0,ge=I.isBatchedMesh===!0,Je=!!M.map,pt=!!M.matcap,U=!!L,_t=!!M.aoMap,Q=!!M.lightMap,oe=!!M.bumpMap,he=!!M.normalMap,je=!!M.displacementMap,Ee=!!M.emissiveMap,Ge=!!M.metalnessMap,jt=!!M.roughnessMap,mt=M.anisotropy>0,D=M.clearcoat>0,C=M.dispersion>0,X=M.iridescence>0,Z=M.sheen>0,ie=M.transmission>0,K=mt&&!!M.anisotropyMap,Fe=D&&!!M.clearcoatMap,pe=D&&!!M.clearcoatNormalMap,Ae=D&&!!M.clearcoatRoughnessMap,Ce=X&&!!M.iridescenceMap,ae=X&&!!M.iridescenceThicknessMap,ye=Z&&!!M.sheenColorMap,xe=Z&&!!M.sheenRoughnessMap,Se=!!M.specularMap,we=!!M.specularColorMap,et=!!M.specularIntensityMap,B=ie&&!!M.transmissionMap,fe=ie&&!!M.thicknessMap,be=!!M.gradientMap,Ie=!!M.alphaMap,le=M.alphaTest>0,ne=!!M.alphaHash,Ue=!!M.extensions,$e=Ls;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&($e=n.toneMapping);let Lt={shaderID:z,shaderType:M.type,shaderName:M.name,vertexShader:Ke,fragmentShader:nt,defines:M.defines,customVertexShaderID:Ve,customFragmentShaderID:j,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ge,batchingColor:ge&&I._colorsTexture!==null,instancing:ve,instancingColor:ve&&I.instanceColor!==null,instancingMorph:ve&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:zr,alphaToCoverage:!!M.alphaToCoverage,map:Je,matcap:pt,envMap:U,envMapMode:U&&L.mapping,envMapCubeUVHeight:N,aoMap:_t,lightMap:Q,bumpMap:oe,normalMap:he,displacementMap:u&&je,emissiveMap:Ee,normalMapObjectSpace:he&&M.normalMapType===lm,normalMapTangentSpace:he&&M.normalMapType===am,metalnessMap:Ge,roughnessMap:jt,anisotropy:mt,anisotropyMap:K,clearcoat:D,clearcoatMap:Fe,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ae,dispersion:C,iridescence:X,iridescenceMap:Ce,iridescenceThicknessMap:ae,sheen:Z,sheenColorMap:ye,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:we,specularIntensityMap:et,transmission:ie,transmissionMap:B,thicknessMap:fe,gradientMap:be,opaque:M.transparent===!1&&M.blending===sr&&M.alphaToCoverage===!1,alphaMap:Ie,alphaTest:le,alphaHash:ne,combine:M.combine,mapUv:Je&&x(M.map.channel),aoMapUv:_t&&x(M.aoMap.channel),lightMapUv:Q&&x(M.lightMap.channel),bumpMapUv:oe&&x(M.bumpMap.channel),normalMapUv:he&&x(M.normalMap.channel),displacementMapUv:je&&x(M.displacementMap.channel),emissiveMapUv:Ee&&x(M.emissiveMap.channel),metalnessMapUv:Ge&&x(M.metalnessMap.channel),roughnessMapUv:jt&&x(M.roughnessMap.channel),anisotropyMapUv:K&&x(M.anisotropyMap.channel),clearcoatMapUv:Fe&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:pe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:xe&&x(M.sheenRoughnessMap.channel),specularMapUv:Se&&x(M.specularMap.channel),specularColorMapUv:we&&x(M.specularColorMap.channel),specularIntensityMapUv:et&&x(M.specularIntensityMap.channel),transmissionMapUv:B&&x(M.transmissionMap.channel),thicknessMapUv:fe&&x(M.thicknessMap.channel),alphaMapUv:Ie&&x(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(he||mt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(Je||Ie),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:se,skinning:I.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ue,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:Je&&M.map.isVideoTexture===!0&&gt.getTransfer(M.map.colorSpace)===Et,decodeVideoTextureEmissive:Ee&&M.emissiveMap.isVideoTexture===!0&&gt.getTransfer(M.emissiveMap.colorSpace)===Et,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===nn,flipSided:M.side===Cn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ue&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&M.extensions.multiDraw===!0||ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Lt.vertexUv1s=c.has(1),Lt.vertexUv2s=c.has(2),Lt.vertexUv3s=c.has(3),c.clear(),Lt}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)w.push(A),w.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(b(w,M),y(w,M),w.push(n.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function b(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function y(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let w=m[M.type],A;if(w){let P=as[w];A=vm.clone(P.uniforms)}else A=M.uniforms;return A}function _(M,w){let A;for(let P=0,I=h.length;P<I;P++){let F=h[P];if(F.cacheKey===w){A=F,++A.usedTimes;break}}return A===void 0&&(A=new s3(n,w,M,r),h.push(A)),A}function S(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:_,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:T}}function a3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function l3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Vm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Gm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,u,f,m,x,g){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},n[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),e++,p}function a(d,u,f,m,x,g){let p=o(d,u,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,u,f,m,x,g){let p=o(d,u,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||l3),i.length>1&&i.sort(u||Vm),s.length>1&&s.sort(u||Vm)}function h(){for(let d=e,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function c3(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Gm,n.set(i,[o])):s>=r.length?(o=new Gm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function h3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new rt};break;case"SpotLight":t={position:new G,direction:new G,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function f3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var u3=0;function d3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function p3(n){let e=new h3,t=f3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let s=new G,r=new Jt,o=new Jt;function a(c){let h=0,d=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,b=0,y=0,v=0,_=0,S=0,E=0;c.sort(d3);for(let M=0,w=c.length;M<w;M++){let A=c[M],P=A.color,I=A.intensity,F=A.distance,k=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=P.r*I,d+=P.g*I,u+=P.b*I;else if(A.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(A.sh.coefficients[O],I);E++}else if(A.isDirectionalLight){let O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let L=A.shadow,N=t.get(A);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,i.directionalShadow[f]=N,i.directionalShadowMap[f]=k,i.directionalShadowMatrix[f]=A.shadow.matrix,b++}i.directional[f]=O,f++}else if(A.isSpotLight){let O=e.get(A);O.position.setFromMatrixPosition(A.matrixWorld),O.color.copy(P).multiplyScalar(I),O.distance=F,O.coneCos=Math.cos(A.angle),O.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),O.decay=A.decay,i.spot[x]=O;let L=A.shadow;if(A.map&&(i.spotLightMap[_]=A.map,_++,L.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[x]=L.matrix,A.castShadow){let N=t.get(A);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=k,v++}x++}else if(A.isRectAreaLight){let O=e.get(A);O.color.copy(P).multiplyScalar(I),O.halfWidth.set(A.width*.5,0,0),O.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=O,g++}else if(A.isPointLight){let O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),O.distance=A.distance,O.decay=A.decay,A.castShadow){let L=A.shadow,N=t.get(A);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,N.shadowCameraNear=L.camera.near,N.shadowCameraFar=L.camera.far,i.pointShadow[m]=N,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=A.shadow.matrix,y++}i.point[m]=O,m++}else if(A.isHemisphereLight){let O=e.get(A);O.skyColor.copy(A.color).multiplyScalar(I),O.groundColor.copy(A.groundColor).multiplyScalar(I),i.hemi[p]=O,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let T=i.hash;(T.directionalLength!==f||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==b||T.numPointShadows!==y||T.numSpotShadows!==v||T.numSpotMaps!==_||T.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+_-S,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,T.directionalLength=f,T.pointLength=m,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=b,T.numPointShadows=y,T.numSpotShadows=v,T.numSpotMaps=_,T.numLightProbes=E,i.version=u3++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let y=c[p];if(y.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(y.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Hm(n){let e=new p3(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function m3(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Hm(n),e.set(s,[a])):r>=o.length?(a=new Hm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var g3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function b3(n,e,t){let i=new Ka,s=new Ze,r=new Ze,o=new Dt,a=new zc({depthPacking:om}),l=new Vc,c={},h=t.maxTextureSize,d={[Ni]:Cn,[Cn]:Ni,[nn]:nn},u=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:g3,fragmentShader:x3}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new ln;m.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ju;let p=this.type;this.render=function(S,E,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=n.getRenderTarget(),w=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Is),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=p!==is&&this.type===is,F=p===is&&this.type!==is;for(let k=0,O=S.length;k<O;k++){let L=S[k],N=L.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let z=N.getFrameExtents();if(s.multiply(z),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,N.mapSize.y=r.y)),N.map===null||I===!0||F===!0){let me=this.type!==is?{minFilter:kn,magFilter:kn}:{};N.map!==null&&N.map.dispose(),N.map=new Mi(s.x,s.y,me),N.map.texture.name=L.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let te=N.getViewportCount();for(let me=0;me<te;me++){let ue=N.getViewport(me);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),P.viewport(o),N.updateMatrices(L,me),i=N.getFrustum(),v(E,T,N.camera,L,this.type)}N.isPointLightShadow!==!0&&this.type===is&&b(N,T),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,w,A)};function b(S,E){let T=e.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Mi(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,T,u,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,T,f,x,null)}function y(S,E,T,M){let w=null,A=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)w=A;else if(w=T.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let P=w.uuid,I=E.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let k=F[I];k===void 0&&(k=w.clone(),F[I]=k,E.addEventListener("dispose",_)),w=k}if(w.visible=E.visible,w.wireframe=E.wireframe,M===is?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:d[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let P=n.properties.get(w);P.light=T}return w}function v(S,E,T,M,w){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===is)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let I=e.update(S),F=S.material;if(Array.isArray(F)){let k=I.groups;for(let O=0,L=k.length;O<L;O++){let N=k[O],z=F[N.materialIndex];if(z&&z.visible){let te=y(S,z,M,w);S.onBeforeShadow(n,S,E,T,I,te,N),n.renderBufferDirect(T,null,I,te,S,N),S.onAfterShadow(n,S,E,T,I,te,N)}}}else if(F.visible){let k=y(S,F,M,w);S.onBeforeShadow(n,S,E,T,I,k,null),n.renderBufferDirect(T,null,I,k,S,null),S.onAfterShadow(n,S,E,T,I,k,null)}}let P=S.children;for(let I=0,F=P.length;I<F;I++)v(P[I],E,T,M,w)}function _(S){S.target.removeEventListener("dispose",_);for(let T in c){let M=c[T],w=S.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var v3={[Kc]:Qc,[eh]:ih,[th]:sh,[Br]:nh,[Qc]:Kc,[ih]:eh,[sh]:th,[nh]:Br};function y3(n,e){function t(){let B=!1,fe=new Dt,be=null,Ie=new Dt(0,0,0,0);return{setMask:function(le){be!==le&&!B&&(n.colorMask(le,le,le,le),be=le)},setLocked:function(le){B=le},setClear:function(le,ne,Ue,$e,Lt){Lt===!0&&(le*=$e,ne*=$e,Ue*=$e),fe.set(le,ne,Ue,$e),Ie.equals(fe)===!1&&(n.clearColor(le,ne,Ue,$e),Ie.copy(fe))},reset:function(){B=!1,be=null,Ie.set(-1,0,0,0)}}}function i(){let B=!1,fe=!1,be=null,Ie=null,le=null;return{setReversed:function(ne){if(fe!==ne){let Ue=e.get("EXT_clip_control");ne?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),fe=ne;let $e=le;le=null,this.setClear($e)}},getReversed:function(){return fe},setTest:function(ne){ne?$(n.DEPTH_TEST):se(n.DEPTH_TEST)},setMask:function(ne){be!==ne&&!B&&(n.depthMask(ne),be=ne)},setFunc:function(ne){if(fe&&(ne=v3[ne]),Ie!==ne){switch(ne){case Kc:n.depthFunc(n.NEVER);break;case Qc:n.depthFunc(n.ALWAYS);break;case eh:n.depthFunc(n.LESS);break;case Br:n.depthFunc(n.LEQUAL);break;case th:n.depthFunc(n.EQUAL);break;case nh:n.depthFunc(n.GEQUAL);break;case ih:n.depthFunc(n.GREATER);break;case sh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ie=ne}},setLocked:function(ne){B=ne},setClear:function(ne){le!==ne&&(fe&&(ne=1-ne),n.clearDepth(ne),le=ne)},reset:function(){B=!1,be=null,Ie=null,le=null,fe=!1}}}function s(){let B=!1,fe=null,be=null,Ie=null,le=null,ne=null,Ue=null,$e=null,Lt=null;return{setTest:function(wt){B||(wt?$(n.STENCIL_TEST):se(n.STENCIL_TEST))},setMask:function(wt){fe!==wt&&!B&&(n.stencilMask(wt),fe=wt)},setFunc:function(wt,Ms,ts){(be!==wt||Ie!==Ms||le!==ts)&&(n.stencilFunc(wt,Ms,ts),be=wt,Ie=Ms,le=ts)},setOp:function(wt,Ms,ts){(ne!==wt||Ue!==Ms||$e!==ts)&&(n.stencilOp(wt,Ms,ts),ne=wt,Ue=Ms,$e=ts)},setLocked:function(wt){B=wt},setClear:function(wt){Lt!==wt&&(n.clearStencil(wt),Lt=wt)},reset:function(){B=!1,fe=null,be=null,Ie=null,le=null,ne=null,Ue=null,$e=null,Lt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,y=null,v=null,_=null,S=null,E=new rt(0,0,0),T=0,M=!1,w=null,A=null,P=null,I=null,F=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,L=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=L>=1):N.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=L>=2);let z=null,te={},me=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),Ke=new Dt().fromArray(me),nt=new Dt().fromArray(ue);function Ve(B,fe,be,Ie){let le=new Uint8Array(4),ne=n.createTexture();n.bindTexture(B,ne),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<be;Ue++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Ie,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(fe+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return ne}let j={};j[n.TEXTURE_2D]=Ve(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=Ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=Ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=Ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(Br),oe(!1),he(Yu),$(n.CULL_FACE),_t(Is);function $(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function se(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function ve(B,fe){return d[B]!==fe?(n.bindFramebuffer(B,fe),d[B]=fe,B===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=fe),B===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function ge(B,fe){let be=f,Ie=!1;if(B){be=u.get(fe),be===void 0&&(be=[],u.set(fe,be));let le=B.textures;if(be.length!==le.length||be[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,Ue=le.length;ne<Ue;ne++)be[ne]=n.COLOR_ATTACHMENT0+ne;be.length=le.length,Ie=!0}}else be[0]!==n.BACK&&(be[0]=n.BACK,Ie=!0);Ie&&n.drawBuffers(be)}function Je(B){return m!==B?(n.useProgram(B),m=B,!0):!1}let pt={[rr]:n.FUNC_ADD,[L0]:n.FUNC_SUBTRACT,[D0]:n.FUNC_REVERSE_SUBTRACT};pt[k0]=n.MIN,pt[U0]=n.MAX;let U={[F0]:n.ZERO,[N0]:n.ONE,[O0]:n.SRC_COLOR,[Rc]:n.SRC_ALPHA,[W0]:n.SRC_ALPHA_SATURATE,[G0]:n.DST_COLOR,[z0]:n.DST_ALPHA,[B0]:n.ONE_MINUS_SRC_COLOR,[Pc]:n.ONE_MINUS_SRC_ALPHA,[H0]:n.ONE_MINUS_DST_COLOR,[V0]:n.ONE_MINUS_DST_ALPHA,[X0]:n.CONSTANT_COLOR,[q0]:n.ONE_MINUS_CONSTANT_COLOR,[Y0]:n.CONSTANT_ALPHA,[j0]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(B,fe,be,Ie,le,ne,Ue,$e,Lt,wt){if(B===Is){x===!0&&(se(n.BLEND),x=!1);return}if(x===!1&&($(n.BLEND),x=!0),B!==I0){if(B!==g||wt!==M){if((p!==rr||v!==rr)&&(n.blendEquation(n.FUNC_ADD),p=rr,v=rr),wt)switch(B){case sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ss:n.blendFunc(n.ONE,n.ONE);break;case Zu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ju:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ju:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}b=null,y=null,_=null,S=null,E.set(0,0,0),T=0,g=B,M=wt}return}le=le||fe,ne=ne||be,Ue=Ue||Ie,(fe!==p||le!==v)&&(n.blendEquationSeparate(pt[fe],pt[le]),p=fe,v=le),(be!==b||Ie!==y||ne!==_||Ue!==S)&&(n.blendFuncSeparate(U[be],U[Ie],U[ne],U[Ue]),b=be,y=Ie,_=ne,S=Ue),($e.equals(E)===!1||Lt!==T)&&(n.blendColor($e.r,$e.g,$e.b,Lt),E.copy($e),T=Lt),g=B,M=!1}function Q(B,fe){B.side===nn?se(n.CULL_FACE):$(n.CULL_FACE);let be=B.side===Cn;fe&&(be=!be),oe(be),B.blending===sr&&B.transparent===!1?_t(Is):_t(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ie=B.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ee(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):se(n.SAMPLE_ALPHA_TO_COVERAGE)}function oe(B){w!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),w=B)}function he(B){B!==C0?($(n.CULL_FACE),B!==A&&(B===Yu?n.cullFace(n.BACK):B===R0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):se(n.CULL_FACE),A=B}function je(B){B!==P&&(O&&n.lineWidth(B),P=B)}function Ee(B,fe,be){B?($(n.POLYGON_OFFSET_FILL),(I!==fe||F!==be)&&(n.polygonOffset(fe,be),I=fe,F=be)):se(n.POLYGON_OFFSET_FILL)}function Ge(B){B?$(n.SCISSOR_TEST):se(n.SCISSOR_TEST)}function jt(B){B===void 0&&(B=n.TEXTURE0+k-1),z!==B&&(n.activeTexture(B),z=B)}function mt(B,fe,be){be===void 0&&(z===null?be=n.TEXTURE0+k-1:be=z);let Ie=te[be];Ie===void 0&&(Ie={type:void 0,texture:void 0},te[be]=Ie),(Ie.type!==B||Ie.texture!==fe)&&(z!==be&&(n.activeTexture(be),z=be),n.bindTexture(B,fe||j[B]),Ie.type=B,Ie.texture=fe)}function D(){let B=te[z];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pe(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ce(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(B){Ke.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Ke.copy(B))}function xe(B){nt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),nt.copy(B))}function Se(B,fe){let be=c.get(fe);be===void 0&&(be=new WeakMap,c.set(fe,be));let Ie=be.get(B);Ie===void 0&&(Ie=n.getUniformBlockIndex(fe,B.name),be.set(B,Ie))}function we(B,fe){let Ie=c.get(fe).get(B);l.get(fe)!==Ie&&(n.uniformBlockBinding(fe,Ie,B.__bindingPointIndex),l.set(fe,Ie))}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,te={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,y=null,v=null,_=null,S=null,E=new rt(0,0,0),T=0,M=!1,w=null,A=null,P=null,I=null,F=null,Ke.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:se,bindFramebuffer:ve,drawBuffers:ge,useProgram:Je,setBlending:_t,setMaterial:Q,setFlipSided:oe,setCullFace:he,setLineWidth:je,setPolygonOffset:Ee,setScissorTest:Ge,activeTexture:jt,bindTexture:mt,unbindTexture:D,compressedTexImage2D:C,compressedTexImage3D:X,texImage2D:Ce,texImage3D:ae,updateUBOMapping:Se,uniformBlockBinding:we,texStorage2D:pe,texStorage3D:Ae,texSubImage2D:Z,texSubImage3D:ie,compressedTexSubImage2D:K,compressedTexSubImage3D:Fe,scissor:ye,viewport:xe,reset:et}}function _3(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,C){return f?new OffscreenCanvas(D,C):qa("canvas")}function x(D,C,X){let Z=1,ie=mt(D);if((ie.width>X||ie.height>X)&&(Z=X/Math.max(ie.width,ie.height)),Z<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let K=Math.floor(Z*ie.width),Fe=Math.floor(Z*ie.height);d===void 0&&(d=m(K,Fe));let pe=C?m(K,Fe):d;return pe.width=K,pe.height=Fe,pe.getContext("2d").drawImage(D,0,0,K,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+K+"x"+Fe+")."),pe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(D,C,X,Z,ie=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let K=C;if(C===n.RED&&(X===n.FLOAT&&(K=n.R32F),X===n.HALF_FLOAT&&(K=n.R16F),X===n.UNSIGNED_BYTE&&(K=n.R8)),C===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.R8UI),X===n.UNSIGNED_SHORT&&(K=n.R16UI),X===n.UNSIGNED_INT&&(K=n.R32UI),X===n.BYTE&&(K=n.R8I),X===n.SHORT&&(K=n.R16I),X===n.INT&&(K=n.R32I)),C===n.RG&&(X===n.FLOAT&&(K=n.RG32F),X===n.HALF_FLOAT&&(K=n.RG16F),X===n.UNSIGNED_BYTE&&(K=n.RG8)),C===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RG8UI),X===n.UNSIGNED_SHORT&&(K=n.RG16UI),X===n.UNSIGNED_INT&&(K=n.RG32UI),X===n.BYTE&&(K=n.RG8I),X===n.SHORT&&(K=n.RG16I),X===n.INT&&(K=n.RG32I)),C===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGB8UI),X===n.UNSIGNED_SHORT&&(K=n.RGB16UI),X===n.UNSIGNED_INT&&(K=n.RGB32UI),X===n.BYTE&&(K=n.RGB8I),X===n.SHORT&&(K=n.RGB16I),X===n.INT&&(K=n.RGB32I)),C===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),X===n.UNSIGNED_INT&&(K=n.RGBA32UI),X===n.BYTE&&(K=n.RGBA8I),X===n.SHORT&&(K=n.RGBA16I),X===n.INT&&(K=n.RGBA32I)),C===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),C===n.RGBA){let Fe=ie?Wa:gt.getTransfer(Z);X===n.FLOAT&&(K=n.RGBA32F),X===n.HALF_FLOAT&&(K=n.RGBA16F),X===n.UNSIGNED_BYTE&&(K=Fe===Et?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(D,C){let X;return D?C===null||C===dr||C===$o?X=n.DEPTH24_STENCIL8:C===os?X=n.DEPTH32F_STENCIL8:C===Zo&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===dr||C===$o?X=n.DEPTH_COMPONENT24:C===os?X=n.DEPTH_COMPONENT32F:C===Zo&&(X=n.DEPTH_COMPONENT16),X}function _(D,C){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==kn&&D.minFilter!==An?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function S(D){let C=D.target;C.removeEventListener("dispose",S),T(C),C.isVideoTexture&&h.delete(C)}function E(D){let C=D.target;C.removeEventListener("dispose",E),w(C)}function T(D){let C=i.get(D);if(C.__webglInit===void 0)return;let X=D.source,Z=u.get(X);if(Z){let ie=Z[C.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&M(D),Object.keys(Z).length===0&&u.delete(X)}i.remove(D)}function M(D){let C=i.get(D);n.deleteTexture(C.__webglTexture);let X=D.source,Z=u.get(X);delete Z[C.__cacheKey],o.memory.textures--}function w(D){let C=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(C.__webglFramebuffer[Z]))for(let ie=0;ie<C.__webglFramebuffer[Z].length;ie++)n.deleteFramebuffer(C.__webglFramebuffer[Z][ie]);else n.deleteFramebuffer(C.__webglFramebuffer[Z]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[Z])}else{if(Array.isArray(C.__webglFramebuffer))for(let Z=0;Z<C.__webglFramebuffer.length;Z++)n.deleteFramebuffer(C.__webglFramebuffer[Z]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Z=0;Z<C.__webglColorRenderbuffer.length;Z++)C.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[Z]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let X=D.textures;for(let Z=0,ie=X.length;Z<ie;Z++){let K=i.get(X[Z]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(X[Z])}i.remove(D)}let A=0;function P(){A=0}function I(){let D=A;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),A+=1,D}function F(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function k(D,C){let X=i.get(D);if(D.isVideoTexture&&Ge(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){let Z=D.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(X,D,C);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+C)}function O(D,C){let X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){j(X,D,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+C)}function L(D,C){let X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){j(X,D,C);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+C)}function N(D,C){let X=i.get(D);if(D.version>0&&X.__version!==D.version){$(X,D,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+C)}let z={[Vo]:n.REPEAT,[ir]:n.CLAMP_TO_EDGE,[Ic]:n.MIRRORED_REPEAT},te={[kn]:n.NEAREST,[sm]:n.NEAREST_MIPMAP_NEAREST,[sl]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[ah]:n.LINEAR_MIPMAP_NEAREST,[ur]:n.LINEAR_MIPMAP_LINEAR},me={[cm]:n.NEVER,[mm]:n.ALWAYS,[hm]:n.LESS,[ad]:n.LEQUAL,[fm]:n.EQUAL,[pm]:n.GEQUAL,[um]:n.GREATER,[dm]:n.NOTEQUAL};function ue(D,C){if(C.type===os&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===An||C.magFilter===ah||C.magFilter===sl||C.magFilter===ur||C.minFilter===An||C.minFilter===ah||C.minFilter===sl||C.minFilter===ur)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,z[C.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,z[C.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,z[C.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,te[C.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,te[C.minFilter]),C.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,me[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===kn||C.minFilter!==sl&&C.minFilter!==ur||C.type===os&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Ke(D,C){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",S));let Z=C.source,ie=u.get(Z);ie===void 0&&(ie={},u.set(Z,ie));let K=F(C);if(K!==D.__cacheKey){ie[K]===void 0&&(ie[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ie[K].usedTimes++;let Fe=ie[D.__cacheKey];Fe!==void 0&&(ie[D.__cacheKey].usedTimes--,Fe.usedTimes===0&&M(C)),D.__cacheKey=K,D.__webglTexture=ie[K].texture}return X}function nt(D,C,X){return Math.floor(Math.floor(D/X)/C)}function Ve(D,C,X,Z){let K=D.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,X,Z,C.data);else{K.sort((ae,ye)=>ae.start-ye.start);let Fe=0;for(let ae=1;ae<K.length;ae++){let ye=K[Fe],xe=K[ae],Se=ye.start+ye.count,we=nt(xe.start,C.width,4),et=nt(ye.start,C.width,4);xe.start<=Se+1&&we===et&&nt(xe.start+xe.count-1,C.width,4)===we?ye.count=Math.max(ye.count,xe.start+xe.count-ye.start):(++Fe,K[Fe]=xe)}K.length=Fe+1;let pe=n.getParameter(n.UNPACK_ROW_LENGTH),Ae=n.getParameter(n.UNPACK_SKIP_PIXELS),Ce=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let ae=0,ye=K.length;ae<ye;ae++){let xe=K[ae],Se=Math.floor(xe.start/4),we=Math.ceil(xe.count/4),et=Se%C.width,B=Math.floor(Se/C.width),fe=we,be=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,et),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,et,B,fe,be,X,Z,C.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function j(D,C,X){let Z=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Z=n.TEXTURE_3D);let ie=Ke(D,C),K=C.source;t.bindTexture(Z,D.__webglTexture,n.TEXTURE0+X);let Fe=i.get(K);if(K.version!==Fe.__version||ie===!0){t.activeTexture(n.TEXTURE0+X);let pe=gt.getPrimaries(gt.workingColorSpace),Ae=C.colorSpace===Ds?null:gt.getPrimaries(C.colorSpace),Ce=C.colorSpace===Ds||pe===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ae=x(C.image,!1,s.maxTextureSize);ae=jt(C,ae);let ye=r.convert(C.format,C.colorSpace),xe=r.convert(C.type),Se=y(C.internalFormat,ye,xe,C.colorSpace,C.isVideoTexture);ue(Z,C);let we,et=C.mipmaps,B=C.isVideoTexture!==!0,fe=Fe.__version===void 0||ie===!0,be=K.dataReady,Ie=_(C,ae);if(C.isDepthTexture)Se=v(C.format===Ko,C.type),fe&&(B?t.texStorage2D(n.TEXTURE_2D,1,Se,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Se,ae.width,ae.height,0,ye,xe,null));else if(C.isDataTexture)if(et.length>0){B&&fe&&t.texStorage2D(n.TEXTURE_2D,Ie,Se,et[0].width,et[0].height);for(let le=0,ne=et.length;le<ne;le++)we=et[le],B?be&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,we.width,we.height,ye,xe,we.data):t.texImage2D(n.TEXTURE_2D,le,Se,we.width,we.height,0,ye,xe,we.data);C.generateMipmaps=!1}else B?(fe&&t.texStorage2D(n.TEXTURE_2D,Ie,Se,ae.width,ae.height),be&&Ve(C,ae,ye,xe)):t.texImage2D(n.TEXTURE_2D,0,Se,ae.width,ae.height,0,ye,xe,ae.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){B&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,Se,et[0].width,et[0].height,ae.depth);for(let le=0,ne=et.length;le<ne;le++)if(we=et[le],C.format!==Si)if(ye!==null)if(B){if(be)if(C.layerUpdates.size>0){let Ue=md(we.width,we.height,C.format,C.type);for(let $e of C.layerUpdates){let Lt=we.data.subarray($e*Ue/we.data.BYTES_PER_ELEMENT,($e+1)*Ue/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,$e,we.width,we.height,1,ye,Lt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,we.width,we.height,ae.depth,ye,we.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Se,we.width,we.height,ae.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,we.width,we.height,ae.depth,ye,xe,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Se,we.width,we.height,ae.depth,0,ye,xe,we.data)}else{B&&fe&&t.texStorage2D(n.TEXTURE_2D,Ie,Se,et[0].width,et[0].height);for(let le=0,ne=et.length;le<ne;le++)we=et[le],C.format!==Si?ye!==null?B?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,we.width,we.height,ye,we.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Se,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?be&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,we.width,we.height,ye,xe,we.data):t.texImage2D(n.TEXTURE_2D,le,Se,we.width,we.height,0,ye,xe,we.data)}else if(C.isDataArrayTexture)if(B){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,Se,ae.width,ae.height,ae.depth),be)if(C.layerUpdates.size>0){let le=md(ae.width,ae.height,C.format,C.type);for(let ne of C.layerUpdates){let Ue=ae.data.subarray(ne*le/ae.data.BYTES_PER_ELEMENT,(ne+1)*le/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,ae.width,ae.height,1,ye,xe,Ue)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ye,xe,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Se,ae.width,ae.height,ae.depth,0,ye,xe,ae.data);else if(C.isData3DTexture)B?(fe&&t.texStorage3D(n.TEXTURE_3D,Ie,Se,ae.width,ae.height,ae.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ye,xe,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Se,ae.width,ae.height,ae.depth,0,ye,xe,ae.data);else if(C.isFramebufferTexture){if(fe)if(B)t.texStorage2D(n.TEXTURE_2D,Ie,Se,ae.width,ae.height);else{let le=ae.width,ne=ae.height;for(let Ue=0;Ue<Ie;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,Se,le,ne,0,ye,xe,null),le>>=1,ne>>=1}}else if(et.length>0){if(B&&fe){let le=mt(et[0]);t.texStorage2D(n.TEXTURE_2D,Ie,Se,le.width,le.height)}for(let le=0,ne=et.length;le<ne;le++)we=et[le],B?be&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ye,xe,we):t.texImage2D(n.TEXTURE_2D,le,Se,ye,xe,we);C.generateMipmaps=!1}else if(B){if(fe){let le=mt(ae);t.texStorage2D(n.TEXTURE_2D,Ie,Se,le.width,le.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,xe,ae)}else t.texImage2D(n.TEXTURE_2D,0,Se,ye,xe,ae);g(C)&&p(Z),Fe.__version=K.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function $(D,C,X){if(C.image.length!==6)return;let Z=Ke(D,C),ie=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+X);let K=i.get(ie);if(ie.version!==K.__version||Z===!0){t.activeTexture(n.TEXTURE0+X);let Fe=gt.getPrimaries(gt.workingColorSpace),pe=C.colorSpace===Ds?null:gt.getPrimaries(C.colorSpace),Ae=C.colorSpace===Ds||Fe===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Ce=C.isCompressedTexture||C.image[0].isCompressedTexture,ae=C.image[0]&&C.image[0].isDataTexture,ye=[];for(let ne=0;ne<6;ne++)!Ce&&!ae?ye[ne]=x(C.image[ne],!0,s.maxCubemapSize):ye[ne]=ae?C.image[ne].image:C.image[ne],ye[ne]=jt(C,ye[ne]);let xe=ye[0],Se=r.convert(C.format,C.colorSpace),we=r.convert(C.type),et=y(C.internalFormat,Se,we,C.colorSpace),B=C.isVideoTexture!==!0,fe=K.__version===void 0||Z===!0,be=ie.dataReady,Ie=_(C,xe);ue(n.TEXTURE_CUBE_MAP,C);let le;if(Ce){B&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,et,xe.width,xe.height);for(let ne=0;ne<6;ne++){le=ye[ne].mipmaps;for(let Ue=0;Ue<le.length;Ue++){let $e=le[Ue];C.format!==Si?Se!==null?B?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ue,0,0,$e.width,$e.height,Se,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ue,et,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ue,0,0,$e.width,$e.height,Se,we,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ue,et,$e.width,$e.height,0,Se,we,$e.data)}}}else{if(le=C.mipmaps,B&&fe){le.length>0&&Ie++;let ne=mt(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,et,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ae){B?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ye[ne].width,ye[ne].height,Se,we,ye[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,et,ye[ne].width,ye[ne].height,0,Se,we,ye[ne].data);for(let Ue=0;Ue<le.length;Ue++){let Lt=le[Ue].image[ne].image;B?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ue+1,0,0,Lt.width,Lt.height,Se,we,Lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ue+1,et,Lt.width,Lt.height,0,Se,we,Lt.data)}}else{B?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Se,we,ye[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,et,Se,we,ye[ne]);for(let Ue=0;Ue<le.length;Ue++){let $e=le[Ue];B?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ue+1,0,0,Se,we,$e.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ue+1,et,Se,we,$e.image[ne])}}}g(C)&&p(n.TEXTURE_CUBE_MAP),K.__version=ie.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function se(D,C,X,Z,ie,K){let Fe=r.convert(X.format,X.colorSpace),pe=r.convert(X.type),Ae=y(X.internalFormat,Fe,pe,X.colorSpace),Ce=i.get(C),ae=i.get(X);if(ae.__renderTarget=C,!Ce.__hasExternalTextures){let ye=Math.max(1,C.width>>K),xe=Math.max(1,C.height>>K);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,K,Ae,ye,xe,C.depth,0,Fe,pe,null):t.texImage2D(ie,K,Ae,ye,xe,0,Fe,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),Ee(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,ie,ae.__webglTexture,0,je(C)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,ie,ae.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(D,C,X){if(n.bindRenderbuffer(n.RENDERBUFFER,D),C.depthBuffer){let Z=C.depthTexture,ie=Z&&Z.isDepthTexture?Z.type:null,K=v(C.stencilBuffer,ie),Fe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=je(C);Ee(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,K,C.width,C.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,K,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,K,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,D)}else{let Z=C.textures;for(let ie=0;ie<Z.length;ie++){let K=Z[ie],Fe=r.convert(K.format,K.colorSpace),pe=r.convert(K.type),Ae=y(K.internalFormat,Fe,pe,K.colorSpace),Ce=je(C);X&&Ee(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,Ae,C.width,C.height):Ee(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,Ae,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(C.depthTexture);Z.__renderTarget=C,(!Z.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),k(C.depthTexture,0);let ie=Z.__webglTexture,K=je(C);if(C.depthTexture.format===Go)Ee(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(C.depthTexture.format===Ko)Ee(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Je(D){let C=i.get(D),X=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let Z=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Z){let ie=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Z.removeEventListener("dispose",ie)};Z.addEventListener("dispose",ie),C.__depthDisposeCallback=ie}C.__boundDepthTexture=Z}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let Z=D.texture.mipmaps;Z&&Z.length>0?ge(C.__webglFramebuffer[0],D):ge(C.__webglFramebuffer,D)}else if(X){C.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[Z]),C.__webglDepthbuffer[Z]===void 0)C.__webglDepthbuffer[Z]=n.createRenderbuffer(),ve(C.__webglDepthbuffer[Z],D,!1);else{let ie=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,K)}}else{let Z=D.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),ve(C.__webglDepthbuffer,D,!1);else{let ie=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(D,C,X){let Z=i.get(D);C!==void 0&&se(Z.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Je(D)}function U(D){let C=D.texture,X=i.get(D),Z=i.get(C);D.addEventListener("dispose",E);let ie=D.textures,K=D.isWebGLCubeRenderTarget===!0,Fe=ie.length>1;if(Fe||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=C.version,o.memory.textures++),K){X.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer[pe]=[];for(let Ae=0;Ae<C.mipmaps.length;Ae++)X.__webglFramebuffer[pe][Ae]=n.createFramebuffer()}else X.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer=[];for(let pe=0;pe<C.mipmaps.length;pe++)X.__webglFramebuffer[pe]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Fe)for(let pe=0,Ae=ie.length;pe<Ae;pe++){let Ce=i.get(ie[pe]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Ee(D)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let pe=0;pe<ie.length;pe++){let Ae=ie[pe];X.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[pe]);let Ce=r.convert(Ae.format,Ae.colorSpace),ae=r.convert(Ae.type),ye=y(Ae.internalFormat,Ce,ae,Ae.colorSpace,D.isXRRenderTarget===!0),xe=je(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,ye,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,X.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(X.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),ue(n.TEXTURE_CUBE_MAP,C);for(let pe=0;pe<6;pe++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ae=0;Ae<C.mipmaps.length;Ae++)se(X.__webglFramebuffer[pe][Ae],D,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ae);else se(X.__webglFramebuffer[pe],D,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(C)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let pe=0,Ae=ie.length;pe<Ae;pe++){let Ce=ie[pe],ae=i.get(Ce),ye=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ye=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,ae.__webglTexture),ue(ye,Ce),se(X.__webglFramebuffer,D,Ce,n.COLOR_ATTACHMENT0+pe,ye,0),g(Ce)&&p(ye)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pe=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,Z.__webglTexture),ue(pe,C),C.mipmaps&&C.mipmaps.length>0)for(let Ae=0;Ae<C.mipmaps.length;Ae++)se(X.__webglFramebuffer[Ae],D,C,n.COLOR_ATTACHMENT0,pe,Ae);else se(X.__webglFramebuffer,D,C,n.COLOR_ATTACHMENT0,pe,0);g(C)&&p(pe),t.unbindTexture()}D.depthBuffer&&Je(D)}function _t(D){let C=D.textures;for(let X=0,Z=C.length;X<Z;X++){let ie=C[X];if(g(ie)){let K=b(D),Fe=i.get(ie).__webglTexture;t.bindTexture(K,Fe),p(K),t.unbindTexture()}}}let Q=[],oe=[];function he(D){if(D.samples>0){if(Ee(D)===!1){let C=D.textures,X=D.width,Z=D.height,ie=n.COLOR_BUFFER_BIT,K=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=i.get(D),pe=C.length>1;if(pe)for(let Ce=0;Ce<C.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);let Ae=D.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ce=0;Ce<C.length;Ce++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ce]);let ae=i.get(C[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,X,Z,0,0,X,Z,ie,n.NEAREST),l===!0&&(Q.length=0,oe.length=0,Q.push(n.COLOR_ATTACHMENT0+Ce),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Q.push(K),oe.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,oe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Ce=0;Ce<C.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ce]);let ae=i.get(C[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let C=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function je(D){return Math.min(s.maxSamples,D.samples)}function Ee(D){let C=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ge(D){let C=o.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function jt(D,C){let X=D.colorSpace,Z=D.format,ie=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==zr&&X!==Ds&&(gt.getTransfer(X)===Et?(Z!==Si||ie!==rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),C}function mt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=P,this.setTexture2D=k,this.setTexture2DArray=O,this.setTexture3D=L,this.setTextureCube=N,this.rebindTextures=pt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Ee}function M3(n,e){function t(i,s=Ds){let r,o=gt.getTransfer(s);if(i===rs)return n.UNSIGNED_BYTE;if(i===ch)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===td)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qu)return n.BYTE;if(i===ed)return n.SHORT;if(i===Zo)return n.UNSIGNED_SHORT;if(i===lh)return n.INT;if(i===dr)return n.UNSIGNED_INT;if(i===os)return n.FLOAT;if(i===Jo)return n.HALF_FLOAT;if(i===id)return n.ALPHA;if(i===sd)return n.RGB;if(i===Si)return n.RGBA;if(i===Go)return n.DEPTH_COMPONENT;if(i===Ko)return n.DEPTH_STENCIL;if(i===rd)return n.RED;if(i===fh)return n.RED_INTEGER;if(i===od)return n.RG;if(i===uh)return n.RG_INTEGER;if(i===dh)return n.RGBA_INTEGER;if(i===rl||i===ol||i===al||i===ll)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===rl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===rl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===al)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ll)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ph||i===mh||i===gh||i===xh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ph)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bh||i===vh||i===yh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bh||i===vh)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_h||i===Mh||i===wh||i===Sh||i===Th||i===Eh||i===Ah||i===Ch||i===Rh||i===Ph||i===Ih||i===Lh||i===Dh||i===kh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_h)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Th)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Eh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ah)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ch)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ph)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ih)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uh||i===Fh||i===Nh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Uh)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Oh||i===Bh||i===zh||i===Vh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Oh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$o?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var w3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S3=`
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

}`,Cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new el(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new vt({vertexShader:w3,fragmentShader:S3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rd=class extends Rs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Cd,p={},b=t.getContextAttributes(),y=null,v=null,_=[],S=[],E=new Ze,T=null,M=new Kn;M.viewport=new Dt;let w=new Kn;w.viewport=new Dt;let A=[M,w],P=new $c,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let $=_[j];return $===void 0&&($=new jo,_[j]=$),$.getTargetRaySpace()},this.getControllerGrip=function(j){let $=_[j];return $===void 0&&($=new jo,_[j]=$),$.getGripSpace()},this.getHand=function(j){let $=_[j];return $===void 0&&($=new jo,_[j]=$),$.getHandSpace()};function k(j){let $=S.indexOf(j.inputSource);if($===-1)return;let se=_[$];se!==void 0&&(se.update(j.inputSource,j.frame,c||o),se.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",L);for(let j=0;j<_.length;j++){let $=S[j];$!==null&&(S[j]=null,_[j].disconnect($))}I=null,F=null,g.reset();for(let j in p)delete p[j];e.setRenderTarget(y),f=null,u=null,d=null,s=null,v=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",L),b.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ve=null,ge=null;b.depth&&(ge=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=b.stencil?Ko:Go,ve=b.stencil?$o:dr);let Je={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Je),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Mi(u.textureWidth,u.textureHeight,{format:Si,type:rs,depthTexture:new Qa(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let se={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Mi(f.framebufferWidth,f.framebufferHeight,{format:Si,type:rs,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ve.setContext(s),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function L(j){for(let $=0;$<j.removed.length;$++){let se=j.removed[$],ve=S.indexOf(se);ve>=0&&(S[ve]=null,_[ve].disconnect(se))}for(let $=0;$<j.added.length;$++){let se=j.added[$],ve=S.indexOf(se);if(ve===-1){for(let Je=0;Je<_.length;Je++)if(Je>=S.length){S.push(se),ve=Je;break}else if(S[Je]===null){S[Je]=se,ve=Je;break}if(ve===-1)break}let ge=_[ve];ge&&ge.connect(se)}}let N=new G,z=new G;function te(j,$,se){N.setFromMatrixPosition($.matrixWorld),z.setFromMatrixPosition(se.matrixWorld);let ve=N.distanceTo(z),ge=$.projectionMatrix.elements,Je=se.projectionMatrix.elements,pt=ge[14]/(ge[10]-1),U=ge[14]/(ge[10]+1),_t=(ge[9]+1)/ge[5],Q=(ge[9]-1)/ge[5],oe=(ge[8]-1)/ge[0],he=(Je[8]+1)/Je[0],je=pt*oe,Ee=pt*he,Ge=ve/(-oe+he),jt=Ge*-oe;if($.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(jt),j.translateZ(Ge),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ge[10]===-1)j.projectionMatrix.copy($.projectionMatrix),j.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let mt=pt+Ge,D=U+Ge,C=je-jt,X=Ee+(ve-jt),Z=_t*U/D*mt,ie=Q*U/D*mt;j.projectionMatrix.makePerspective(C,X,Z,ie,mt,D),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function me(j,$){$===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices($.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let $=j.near,se=j.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(se=g.depthFar)),P.near=w.near=M.near=$,P.far=w.far=M.far=se,(I!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),I=P.near,F=P.far),P.layers.mask=j.layers.mask|6,M.layers.mask=P.layers.mask&3,w.layers.mask=P.layers.mask&5;let ve=j.parent,ge=P.cameras;me(P,ve);for(let Je=0;Je<ge.length;Je++)me(ge[Je],ve);ge.length===2?te(P,M,w):P.projectionMatrix.copy(M.projectionMatrix),ue(j,P,ve)};function ue(j,$,se){se===null?j.matrix.copy($.matrixWorld):(j.matrix.copy(se.matrixWorld),j.matrix.invert(),j.matrix.multiply($.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy($.projectionMatrix),j.projectionMatrixInverse.copy($.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ho*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(j){return p[j]};let Ke=null;function nt(j,$){if(h=$.getViewerPose(c||o),m=$,h!==null){let se=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ve=!1;se.length!==P.cameras.length&&(P.cameras.length=0,ve=!0);for(let U=0;U<se.length;U++){let _t=se[U],Q=null;if(f!==null)Q=f.getViewport(_t);else{let he=d.getViewSubImage(u,_t);Q=he.viewport,U===0&&(e.setRenderTargetTextures(v,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(v))}let oe=A[U];oe===void 0&&(oe=new Kn,oe.layers.enable(U),oe.viewport=new Dt,A[U]=oe),oe.matrix.fromArray(_t.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(_t.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Q.x,Q.y,Q.width,Q.height),U===0&&(P.matrix.copy(oe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ve===!0&&P.cameras.push(oe)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let U=d.getDepthInformation(se[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let U=0;U<se.length;U++){let _t=se[U].camera;if(_t){let Q=p[_t];Q||(Q=new el,p[_t]=Q);let oe=d.getCameraImage(_t);Q.sourceTexture=oe}}}}for(let se=0;se<_.length;se++){let ve=S[se],ge=_[se];ve!==null&&ge!==void 0&&ge.update(ve,$,c||o)}Ke&&Ke(j,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),m=null}let Ve=new Wm;Ve.setAnimationLoop(nt),this.setAnimationLoop=function(j){Ke=j},this.dispose=function(){}}},Jr=new ns,T3=new Jt;function E3(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,ud(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),y=b.envMap,v=b.envMapRotation;y&&(g.envMap.value=y,Jr.copy(v),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),g.envMapRotation.value.setFromMatrix4(T3.makeRotationFromEuler(Jr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function A3(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){let v=y.program;i.uniformBlockBinding(b,v)}function c(b,y){let v=s[b.id];v===void 0&&(m(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",g));let _=y.program;i.updateUBOMapping(b,_);let S=e.render.frame;r[b.id]!==S&&(u(b),r[b.id]=S)}function h(b){let y=d();b.__bindingPointIndex=y;let v=n.createBuffer(),_=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,_,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let y=s[b.id],v=b.uniforms,_=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,E=v.length;S<E;S++){let T=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,w=T.length;M<w;M++){let A=T[M];if(f(A,S,M,_)===!0){let P=A.__offset,I=Array.isArray(A.value)?A.value:[A.value],F=0;for(let k=0;k<I.length;k++){let O=I[k],L=x(O);typeof O=="number"||typeof O=="boolean"?(A.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,P+F,A.__data)):O.isMatrix3?(A.__data[0]=O.elements[0],A.__data[1]=O.elements[1],A.__data[2]=O.elements[2],A.__data[3]=0,A.__data[4]=O.elements[3],A.__data[5]=O.elements[4],A.__data[6]=O.elements[5],A.__data[7]=0,A.__data[8]=O.elements[6],A.__data[9]=O.elements[7],A.__data[10]=O.elements[8],A.__data[11]=0):(O.toArray(A.__data,F),F+=L.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,y,v,_){let S=b.value,E=y+"_"+v;if(_[E]===void 0)return typeof S=="number"||typeof S=="boolean"?_[E]=S:_[E]=S.clone(),!0;{let T=_[E];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return _[E]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function m(b){let y=b.uniforms,v=0,_=16;for(let E=0,T=y.length;E<T;E++){let M=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,A=M.length;w<A;w++){let P=M[w],I=Array.isArray(P.value)?P.value:[P.value];for(let F=0,k=I.length;F<k;F++){let O=I[F],L=x(O),N=v%_,z=N%L.boundary,te=N+z;v+=z,te!==0&&_-te<L.storage&&(v+=_-te),P.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=L.storage}}}let S=v%_;return S>0&&(v+=_-S),b.__size=v,b.__cache={},this}function x(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function g(b){let y=b.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var qh=class{constructor(e={}){let{canvas:t=gm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,_=!1;this._outputColorSpace=En;let S=0,E=0,T=null,M=-1,w=null,A=new Dt,P=new Dt,I=null,F=new rt(0),k=0,O=t.width,L=t.height,N=1,z=null,te=null,me=new Dt(0,0,O,L),ue=new Dt(0,0,O,L),Ke=!1,nt=new Ka,Ve=!1,j=!1,$=new Jt,se=new G,ve=new Dt,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function pt(){return T===null?N:1}let U=i;function _t(R,V){return t.getContext(R,V)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",le,!1),U===null){let V="webgl2";if(U=_t(V,R),U===null)throw _t(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Q,oe,he,je,Ee,Ge,jt,mt,D,C,X,Z,ie,K,Fe,pe,Ae,Ce,ae,ye,xe,Se,we,et;function B(){Q=new Xy(U),Q.init(),Se=new M3(U,Q),oe=new Oy(U,Q,e,Se),he=new y3(U,Q),oe.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),je=new jy(U),Ee=new a3,Ge=new _3(U,Q,he,Ee,oe,Se,je),jt=new zy(v),mt=new Wy(v),D=new eb(U),we=new Fy(U,D),C=new qy(U,D,je,we),X=new Jy(U,C,D,je),ae=new Zy(U,oe,Ge),pe=new By(Ee),Z=new o3(v,jt,mt,Q,oe,we,pe),ie=new E3(v,Ee),K=new c3,Fe=new m3(Q),Ce=new Uy(v,jt,mt,he,X,f,l),Ae=new b3(v,X,oe),et=new A3(U,je,oe,he),ye=new Ny(U,Q,je),xe=new Yy(U,Q,je),je.programs=Z.programs,v.capabilities=oe,v.extensions=Q,v.properties=Ee,v.renderLists=K,v.shadowMap=Ae,v.state=he,v.info=je}B();let fe=new Rd(v,U);this.xr=fe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=Q.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Q.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(O,L,!1))},this.getSize=function(R){return R.set(O,L)},this.setSize=function(R,V,q=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,L=V,t.width=Math.floor(R*N),t.height=Math.floor(V*N),q===!0&&(t.style.width=R+"px",t.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(O*N,L*N).floor()},this.setDrawingBufferSize=function(R,V,q){O=R,L=V,N=q,t.width=Math.floor(R*q),t.height=Math.floor(V*q),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(me)},this.setViewport=function(R,V,q,Y){R.isVector4?me.set(R.x,R.y,R.z,R.w):me.set(R,V,q,Y),he.viewport(A.copy(me).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(ue)},this.setScissor=function(R,V,q,Y){R.isVector4?ue.set(R.x,R.y,R.z,R.w):ue.set(R,V,q,Y),he.scissor(P.copy(ue).multiplyScalar(N).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(R){he.setScissorTest(Ke=R)},this.setOpaqueSort=function(R){z=R},this.setTransparentSort=function(R){te=R},this.getClearColor=function(R){return R.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,q=!0){let Y=0;if(R){let H=!1;if(T!==null){let ce=T.texture.format;H=ce===dh||ce===uh||ce===fh}if(H){let ce=T.texture.type,Te=ce===rs||ce===dr||ce===Zo||ce===$o||ce===ch||ce===hh,ke=Ce.getClearColor(),Pe=Ce.getClearAlpha(),We=ke.r,Ye=ke.g,Oe=ke.b;Te?(m[0]=We,m[1]=Ye,m[2]=Oe,m[3]=Pe,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=We,x[1]=Ye,x[2]=Oe,x[3]=Pe,U.clearBufferiv(U.COLOR,0,x))}else Y|=U.COLOR_BUFFER_BIT}V&&(Y|=U.DEPTH_BUFFER_BIT),q&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ce.dispose(),K.dispose(),Fe.dispose(),Ee.dispose(),jt.dispose(),mt.dispose(),X.dispose(),we.dispose(),et.dispose(),Z.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",ts),fe.removeEventListener("sessionend",e0),Lr.stop()};function be(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let R=je.autoReset,V=Ae.enabled,q=Ae.autoUpdate,Y=Ae.needsUpdate,H=Ae.type;B(),je.autoReset=R,Ae.enabled=V,Ae.autoUpdate=q,Ae.needsUpdate=Y,Ae.type=H}function le(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ne(R){let V=R.target;V.removeEventListener("dispose",ne),Ue(V)}function Ue(R){$e(R),Ee.remove(R)}function $e(R){let V=Ee.get(R).programs;V!==void 0&&(V.forEach(function(q){Z.releaseProgram(q)}),R.isShaderMaterial&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,q,Y,H,ce){V===null&&(V=ge);let Te=H.isMesh&&H.matrixWorld.determinant()<0,ke=ex(R,V,q,Y,H);he.setMaterial(Y,Te);let Pe=q.index,We=1;if(Y.wireframe===!0){if(Pe=C.getWireframeAttribute(q),Pe===void 0)return;We=2}let Ye=q.drawRange,Oe=q.attributes.position,lt=Ye.start*We,Ct=(Ye.start+Ye.count)*We;ce!==null&&(lt=Math.max(lt,ce.start*We),Ct=Math.min(Ct,(ce.start+ce.count)*We)),Pe!==null?(lt=Math.max(lt,0),Ct=Math.min(Ct,Pe.count)):Oe!=null&&(lt=Math.max(lt,0),Ct=Math.min(Ct,Oe.count));let Wt=Ct-lt;if(Wt<0||Wt===1/0)return;we.setup(H,Y,ke,q,Pe);let kt,Pt=ye;if(Pe!==null&&(kt=D.get(Pe),Pt=xe,Pt.setIndex(kt)),H.isMesh)Y.wireframe===!0?(he.setLineWidth(Y.wireframeLinewidth*pt()),Pt.setMode(U.LINES)):Pt.setMode(U.TRIANGLES);else if(H.isLine){let ze=Y.linewidth;ze===void 0&&(ze=1),he.setLineWidth(ze*pt()),H.isLineSegments?Pt.setMode(U.LINES):H.isLineLoop?Pt.setMode(U.LINE_LOOP):Pt.setMode(U.LINE_STRIP)}else H.isPoints?Pt.setMode(U.POINTS):H.isSprite&&Pt.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Wo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Pt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ze=H._multiDrawStarts,zt=H._multiDrawCounts,bt=H._multiDrawCount,si=Pe?D.get(Pe).bytesPerElement:1,Eo=Ee.get(Y).currentProgram.getUniforms();for(let ri=0;ri<bt;ri++)Eo.setValue(U,"_gl_DrawID",ri),Pt.render(ze[ri]/si,zt[ri])}else if(H.isInstancedMesh)Pt.renderInstances(lt,Wt,H.count);else if(q.isInstancedBufferGeometry){let ze=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,zt=Math.min(q.instanceCount,ze);Pt.renderInstances(lt,Wt,zt)}else Pt.render(lt,Wt)};function Lt(R,V,q){R.transparent===!0&&R.side===nn&&R.forceSinglePass===!1?(R.side=Cn,R.needsUpdate=!0,ac(R,V,q),R.side=Ni,R.needsUpdate=!0,ac(R,V,q),R.side=nn):ac(R,V,q)}this.compile=function(R,V,q=null){q===null&&(q=R),p=Fe.get(q),p.init(V),y.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),R!==q&&R.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let Y=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ce=H.material;if(ce)if(Array.isArray(ce))for(let Te=0;Te<ce.length;Te++){let ke=ce[Te];Lt(ke,q,H),Y.add(ke)}else Lt(ce,q,H),Y.add(ce)}),p=y.pop(),Y},this.compileAsync=function(R,V,q=null){let Y=this.compile(R,V,q);return new Promise(H=>{function ce(){if(Y.forEach(function(Te){Ee.get(Te).currentProgram.isReady()&&Y.delete(Te)}),Y.size===0){H(R);return}setTimeout(ce,10)}Q.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let wt=null;function Ms(R){wt&&wt(R)}function ts(){Lr.stop()}function e0(){Lr.start()}let Lr=new Wm;Lr.setAnimationLoop(Ms),typeof self<"u"&&Lr.setContext(self),this.setAnimationLoop=function(R){wt=R,fe.setAnimationLoop(R),R===null?Lr.stop():Lr.start()},fe.addEventListener("sessionstart",ts),fe.addEventListener("sessionend",e0),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(V),V=fe.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,V,T),p=Fe.get(R,y.length),p.init(V),y.push(p),$.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),nt.setFromProjectionMatrix($,Fi,V.reversedDepth),j=this.localClippingEnabled,Ve=pe.init(this.clippingPlanes,j),g=K.get(R,b.length),g.init(),b.push(g),fe.enabled===!0&&fe.isPresenting===!0){let ce=v.xr.getDepthSensingMesh();ce!==null&&gu(ce,V,-1/0,v.sortObjects)}gu(R,V,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(z,te),Je=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Je&&Ce.addToRenderList(g,R),this.info.render.frame++,Ve===!0&&pe.beginShadows();let q=p.state.shadowsArray;Ae.render(q,R,V),Ve===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,H=g.transmissive;if(p.setupLights(),V.isArrayCamera){let ce=V.cameras;if(H.length>0)for(let Te=0,ke=ce.length;Te<ke;Te++){let Pe=ce[Te];n0(Y,H,R,Pe)}Je&&Ce.render(R);for(let Te=0,ke=ce.length;Te<ke;Te++){let Pe=ce[Te];t0(g,R,Pe,Pe.viewport)}}else H.length>0&&n0(Y,H,R,V),Je&&Ce.render(R),t0(g,R,V);T!==null&&E===0&&(Ge.updateMultisampleRenderTarget(T),Ge.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(v,R,V),we.resetDefaultState(),M=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],Ve===!0&&pe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function gu(R,V,q,Y){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||nt.intersectsSprite(R)){Y&&ve.setFromMatrixPosition(R.matrixWorld).applyMatrix4($);let Te=X.update(R),ke=R.material;ke.visible&&g.push(R,Te,ke,q,ve.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||nt.intersectsObject(R))){let Te=X.update(R),ke=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ve.copy(R.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ve.copy(Te.boundingSphere.center)),ve.applyMatrix4(R.matrixWorld).applyMatrix4($)),Array.isArray(ke)){let Pe=Te.groups;for(let We=0,Ye=Pe.length;We<Ye;We++){let Oe=Pe[We],lt=ke[Oe.materialIndex];lt&&lt.visible&&g.push(R,Te,lt,q,ve.z,Oe)}}else ke.visible&&g.push(R,Te,ke,q,ve.z,null)}}let ce=R.children;for(let Te=0,ke=ce.length;Te<ke;Te++)gu(ce[Te],V,q,Y)}function t0(R,V,q,Y){let H=R.opaque,ce=R.transmissive,Te=R.transparent;p.setupLightsView(q),Ve===!0&&pe.setGlobalState(v.clippingPlanes,q),Y&&he.viewport(A.copy(Y)),H.length>0&&oc(H,V,q),ce.length>0&&oc(ce,V,q),Te.length>0&&oc(Te,V,q),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function n0(R,V,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Mi(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Jo:rs,minFilter:ur,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let ce=p.state.transmissionRenderTarget[Y.id],Te=Y.viewport||A;ce.setSize(Te.z*v.transmissionResolutionScale,Te.w*v.transmissionResolutionScale);let ke=v.getRenderTarget(),Pe=v.getActiveCubeFace(),We=v.getActiveMipmapLevel();v.setRenderTarget(ce),v.getClearColor(F),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),Je&&Ce.render(q);let Ye=v.toneMapping;v.toneMapping=Ls;let Oe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Ve===!0&&pe.setGlobalState(v.clippingPlanes,Y),oc(R,q,Y),Ge.updateMultisampleRenderTarget(ce),Ge.updateRenderTargetMipmap(ce),Q.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Ct=0,Wt=V.length;Ct<Wt;Ct++){let kt=V[Ct],Pt=kt.object,ze=kt.geometry,zt=kt.material,bt=kt.group;if(zt.side===nn&&Pt.layers.test(Y.layers)){let si=zt.side;zt.side=Cn,zt.needsUpdate=!0,i0(Pt,q,Y,ze,zt,bt),zt.side=si,zt.needsUpdate=!0,lt=!0}}lt===!0&&(Ge.updateMultisampleRenderTarget(ce),Ge.updateRenderTargetMipmap(ce))}v.setRenderTarget(ke,Pe,We),v.setClearColor(F,k),Oe!==void 0&&(Y.viewport=Oe),v.toneMapping=Ye}function oc(R,V,q){let Y=V.isScene===!0?V.overrideMaterial:null;for(let H=0,ce=R.length;H<ce;H++){let Te=R[H],ke=Te.object,Pe=Te.geometry,We=Te.group,Ye=Te.material;Ye.allowOverride===!0&&Y!==null&&(Ye=Y),ke.layers.test(q.layers)&&i0(ke,V,q,Pe,Ye,We)}}function i0(R,V,q,Y,H,ce){R.onBeforeRender(v,V,q,Y,H,ce),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(v,V,q,Y,R,ce),H.transparent===!0&&H.side===nn&&H.forceSinglePass===!1?(H.side=Cn,H.needsUpdate=!0,v.renderBufferDirect(q,V,Y,H,R,ce),H.side=Ni,H.needsUpdate=!0,v.renderBufferDirect(q,V,Y,H,R,ce),H.side=nn):v.renderBufferDirect(q,V,Y,H,R,ce),R.onAfterRender(v,V,q,Y,H,ce)}function ac(R,V,q){V.isScene!==!0&&(V=ge);let Y=Ee.get(R),H=p.state.lights,ce=p.state.shadowsArray,Te=H.state.version,ke=Z.getParameters(R,H.state,ce,V,q),Pe=Z.getProgramCacheKey(ke),We=Y.programs;Y.environment=R.isMeshStandardMaterial?V.environment:null,Y.fog=V.fog,Y.envMap=(R.isMeshStandardMaterial?mt:jt).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,We===void 0&&(R.addEventListener("dispose",ne),We=new Map,Y.programs=We);let Ye=We.get(Pe);if(Ye!==void 0){if(Y.currentProgram===Ye&&Y.lightsStateVersion===Te)return r0(R,ke),Ye}else ke.uniforms=Z.getUniforms(R),R.onBeforeCompile(ke,v),Ye=Z.acquireProgram(ke,Pe),We.set(Pe,Ye),Y.uniforms=ke.uniforms;let Oe=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Oe.clippingPlanes=pe.uniform),r0(R,ke),Y.needsLights=nx(R),Y.lightsStateVersion=Te,Y.needsLights&&(Oe.ambientLightColor.value=H.state.ambient,Oe.lightProbe.value=H.state.probe,Oe.directionalLights.value=H.state.directional,Oe.directionalLightShadows.value=H.state.directionalShadow,Oe.spotLights.value=H.state.spot,Oe.spotLightShadows.value=H.state.spotShadow,Oe.rectAreaLights.value=H.state.rectArea,Oe.ltc_1.value=H.state.rectAreaLTC1,Oe.ltc_2.value=H.state.rectAreaLTC2,Oe.pointLights.value=H.state.point,Oe.pointLightShadows.value=H.state.pointShadow,Oe.hemisphereLights.value=H.state.hemi,Oe.directionalShadowMap.value=H.state.directionalShadowMap,Oe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Oe.spotShadowMap.value=H.state.spotShadowMap,Oe.spotLightMatrix.value=H.state.spotLightMatrix,Oe.spotLightMap.value=H.state.spotLightMap,Oe.pointShadowMap.value=H.state.pointShadowMap,Oe.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=Ye,Y.uniformsList=null,Ye}function s0(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=na.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function r0(R,V){let q=Ee.get(R);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function ex(R,V,q,Y,H){V.isScene!==!0&&(V=ge),Ge.resetTextureUnits();let ce=V.fog,Te=Y.isMeshStandardMaterial?V.environment:null,ke=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:zr,Pe=(Y.isMeshStandardMaterial?mt:jt).get(Y.envMap||Te),We=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ye=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Oe=!!q.morphAttributes.position,lt=!!q.morphAttributes.normal,Ct=!!q.morphAttributes.color,Wt=Ls;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Wt=v.toneMapping);let kt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Pt=kt!==void 0?kt.length:0,ze=Ee.get(Y),zt=p.state.lights;if(Ve===!0&&(j===!0||R!==w)){let Bn=R===w&&Y.id===M;pe.setState(Y,R,Bn)}let bt=!1;Y.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==zt.state.version||ze.outputColorSpace!==ke||H.isBatchedMesh&&ze.batching===!1||!H.isBatchedMesh&&ze.batching===!0||H.isBatchedMesh&&ze.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ze.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ze.instancing===!1||!H.isInstancedMesh&&ze.instancing===!0||H.isSkinnedMesh&&ze.skinning===!1||!H.isSkinnedMesh&&ze.skinning===!0||H.isInstancedMesh&&ze.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ze.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ze.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ze.instancingMorph===!1&&H.morphTexture!==null||ze.envMap!==Pe||Y.fog===!0&&ze.fog!==ce||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==pe.numPlanes||ze.numIntersection!==pe.numIntersection)||ze.vertexAlphas!==We||ze.vertexTangents!==Ye||ze.morphTargets!==Oe||ze.morphNormals!==lt||ze.morphColors!==Ct||ze.toneMapping!==Wt||ze.morphTargetsCount!==Pt)&&(bt=!0):(bt=!0,ze.__version=Y.version);let si=ze.currentProgram;bt===!0&&(si=ac(Y,V,H));let Eo=!1,ri=!1,Fa=!1,Vt=si.getUniforms(),vi=ze.uniforms;if(he.useProgram(si.program)&&(Eo=!0,ri=!0,Fa=!0),Y.id!==M&&(M=Y.id,ri=!0),Eo||w!==R){he.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Vt.setValue(U,"projectionMatrix",R.projectionMatrix),Vt.setValue(U,"viewMatrix",R.matrixWorldInverse);let $n=Vt.map.cameraPosition;$n!==void 0&&$n.setValue(U,se.setFromMatrixPosition(R.matrixWorld)),oe.logarithmicDepthBuffer&&Vt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Vt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,ri=!0,Fa=!0)}if(H.isSkinnedMesh){Vt.setOptional(U,H,"bindMatrix"),Vt.setOptional(U,H,"bindMatrixInverse");let Bn=H.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Vt.setValue(U,"boneTexture",Bn.boneTexture,Ge))}H.isBatchedMesh&&(Vt.setOptional(U,H,"batchingTexture"),Vt.setValue(U,"batchingTexture",H._matricesTexture,Ge),Vt.setOptional(U,H,"batchingIdTexture"),Vt.setValue(U,"batchingIdTexture",H._indirectTexture,Ge),Vt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&Vt.setValue(U,"batchingColorTexture",H._colorsTexture,Ge));let yi=q.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&ae.update(H,q,si),(ri||ze.receiveShadow!==H.receiveShadow)&&(ze.receiveShadow=H.receiveShadow,Vt.setValue(U,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(vi.envMap.value=Pe,vi.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&V.environment!==null&&(vi.envMapIntensity.value=V.environmentIntensity),ri&&(Vt.setValue(U,"toneMappingExposure",v.toneMappingExposure),ze.needsLights&&tx(vi,Fa),ce&&Y.fog===!0&&ie.refreshFogUniforms(vi,ce),ie.refreshMaterialUniforms(vi,Y,N,L,p.state.transmissionRenderTarget[R.id]),na.upload(U,s0(ze),vi,Ge)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(na.upload(U,s0(ze),vi,Ge),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Vt.setValue(U,"center",H.center),Vt.setValue(U,"modelViewMatrix",H.modelViewMatrix),Vt.setValue(U,"normalMatrix",H.normalMatrix),Vt.setValue(U,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Bn=Y.uniformsGroups;for(let $n=0,xu=Bn.length;$n<xu;$n++){let Dr=Bn[$n];et.update(Dr,si),et.bind(Dr,si)}}return si}function tx(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function nx(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,V,q){let Y=Ee.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ee.get(R.texture).__webglTexture=V,Ee.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let q=Ee.get(R);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0};let ix=U.createFramebuffer();this.setRenderTarget=function(R,V=0,q=0){T=R,S=V,E=q;let Y=!0,H=null,ce=!1,Te=!1;if(R){let Pe=Ee.get(R);if(Pe.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(Pe.__webglFramebuffer===void 0)Ge.setupRenderTarget(R);else if(Pe.__hasExternalTextures)Ge.rebindTextures(R,Ee.get(R.texture).__webglTexture,Ee.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Oe=R.depthTexture;if(Pe.__boundDepthTexture!==Oe){if(Oe!==null&&Ee.has(Oe)&&(R.width!==Oe.image.width||R.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(R)}}let We=R.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Te=!0);let Ye=Ee.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ye[V])?H=Ye[V][q]:H=Ye[V],ce=!0):R.samples>0&&Ge.useMultisampledRTT(R)===!1?H=Ee.get(R).__webglMultisampledFramebuffer:Array.isArray(Ye)?H=Ye[q]:H=Ye,A.copy(R.viewport),P.copy(R.scissor),I=R.scissorTest}else A.copy(me).multiplyScalar(N).floor(),P.copy(ue).multiplyScalar(N).floor(),I=Ke;if(q!==0&&(H=ix),he.bindFramebuffer(U.FRAMEBUFFER,H)&&Y&&he.drawBuffers(R,H),he.viewport(A),he.scissor(P),he.setScissorTest(I),ce){let Pe=Ee.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pe.__webglTexture,q)}else if(Te){let Pe=V;for(let We=0;We<R.textures.length;We++){let Ye=Ee.get(R.textures[We]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+We,Ye.__webglTexture,q,Pe)}}else if(R!==null&&q!==0){let Pe=Ee.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pe.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(R,V,q,Y,H,ce,Te,ke=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(Pe=Pe[Te]),Pe){he.bindFramebuffer(U.FRAMEBUFFER,Pe);try{let We=R.textures[ke],Ye=We.format,Oe=We.type;if(!oe.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Y&&q>=0&&q<=R.height-H&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ke),U.readPixels(V,q,Y,H,Se.convert(Ye),Se.convert(Oe),ce))}finally{let We=T!==null?Ee.get(T).__webglFramebuffer:null;he.bindFramebuffer(U.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(R,V,q,Y,H,ce,Te,ke=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(Pe=Pe[Te]),Pe)if(V>=0&&V<=R.width-Y&&q>=0&&q<=R.height-H){he.bindFramebuffer(U.FRAMEBUFFER,Pe);let We=R.textures[ke],Ye=We.format,Oe=We.type;if(!oe.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,lt),U.bufferData(U.PIXEL_PACK_BUFFER,ce.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ke),U.readPixels(V,q,Y,H,Se.convert(Ye),Se.convert(Oe),0);let Ct=T!==null?Ee.get(T).__webglFramebuffer:null;he.bindFramebuffer(U.FRAMEBUFFER,Ct);let Wt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await xm(U,Wt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,lt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ce),U.deleteBuffer(lt),U.deleteSync(Wt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,q=0){let Y=Math.pow(2,-q),H=Math.floor(R.image.width*Y),ce=Math.floor(R.image.height*Y),Te=V!==null?V.x:0,ke=V!==null?V.y:0;Ge.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Te,ke,H,ce),he.unbindTexture()};let sx=U.createFramebuffer(),rx=U.createFramebuffer();this.copyTextureToTexture=function(R,V,q=null,Y=null,H=0,ce=null){ce===null&&(H!==0?(Wo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=H,H=0):ce=0);let Te,ke,Pe,We,Ye,Oe,lt,Ct,Wt,kt=R.isCompressedTexture?R.mipmaps[ce]:R.image;if(q!==null)Te=q.max.x-q.min.x,ke=q.max.y-q.min.y,Pe=q.isBox3?q.max.z-q.min.z:1,We=q.min.x,Ye=q.min.y,Oe=q.isBox3?q.min.z:0;else{let yi=Math.pow(2,-H);Te=Math.floor(kt.width*yi),ke=Math.floor(kt.height*yi),R.isDataArrayTexture?Pe=kt.depth:R.isData3DTexture?Pe=Math.floor(kt.depth*yi):Pe=1,We=0,Ye=0,Oe=0}Y!==null?(lt=Y.x,Ct=Y.y,Wt=Y.z):(lt=0,Ct=0,Wt=0);let Pt=Se.convert(V.format),ze=Se.convert(V.type),zt;V.isData3DTexture?(Ge.setTexture3D(V,0),zt=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ge.setTexture2DArray(V,0),zt=U.TEXTURE_2D_ARRAY):(Ge.setTexture2D(V,0),zt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);let bt=U.getParameter(U.UNPACK_ROW_LENGTH),si=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Eo=U.getParameter(U.UNPACK_SKIP_PIXELS),ri=U.getParameter(U.UNPACK_SKIP_ROWS),Fa=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,kt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,kt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,We),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ye),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Oe);let Vt=R.isDataArrayTexture||R.isData3DTexture,vi=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let yi=Ee.get(R),Bn=Ee.get(V),$n=Ee.get(yi.__renderTarget),xu=Ee.get(Bn.__renderTarget);he.bindFramebuffer(U.READ_FRAMEBUFFER,$n.__webglFramebuffer),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,xu.__webglFramebuffer);for(let Dr=0;Dr<Pe;Dr++)Vt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.get(R).__webglTexture,H,Oe+Dr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.get(V).__webglTexture,ce,Wt+Dr)),U.blitFramebuffer(We,Ye,Te,ke,lt,Ct,Te,ke,U.DEPTH_BUFFER_BIT,U.NEAREST);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||Ee.has(R)){let yi=Ee.get(R),Bn=Ee.get(V);he.bindFramebuffer(U.READ_FRAMEBUFFER,sx),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,rx);for(let $n=0;$n<Pe;$n++)Vt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yi.__webglTexture,H,Oe+$n):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yi.__webglTexture,H),vi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bn.__webglTexture,ce,Wt+$n):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Bn.__webglTexture,ce),H!==0?U.blitFramebuffer(We,Ye,Te,ke,lt,Ct,Te,ke,U.COLOR_BUFFER_BIT,U.NEAREST):vi?U.copyTexSubImage3D(zt,ce,lt,Ct,Wt+$n,We,Ye,Te,ke):U.copyTexSubImage2D(zt,ce,lt,Ct,We,Ye,Te,ke);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else vi?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(zt,ce,lt,Ct,Wt,Te,ke,Pe,Pt,ze,kt.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(zt,ce,lt,Ct,Wt,Te,ke,Pe,Pt,kt.data):U.texSubImage3D(zt,ce,lt,Ct,Wt,Te,ke,Pe,Pt,ze,kt):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ce,lt,Ct,Te,ke,Pt,ze,kt.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ce,lt,Ct,kt.width,kt.height,Pt,kt.data):U.texSubImage2D(U.TEXTURE_2D,ce,lt,Ct,Te,ke,Pt,ze,kt);U.pixelStorei(U.UNPACK_ROW_LENGTH,bt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,si),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Eo),U.pixelStorei(U.UNPACK_SKIP_ROWS,ri),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Fa),ce===0&&V.generateMipmaps&&U.generateMipmap(zt),he.unbindTexture()},this.initRenderTarget=function(R){Ee.get(R).__webglFramebuffer===void 0&&Ge.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ge.setTextureCube(R,0):R.isData3DTexture?Ge.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ge.setTexture2DArray(R,0):Ge.setTexture2D(R,0),he.unbindTexture()},this.resetState=function(){S=0,E=0,T=null,he.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};function Zm(n,e,t){let i=document.querySelector("main"),s=document.createElement("section");s.id="feedBar",s.innerHTML="<button>\u2039 \u8FD4\u56DE\u5C55\u9986</button><span></span><b></b>",i.append(s);let r=s.querySelector("span"),o=s.querySelector("b"),a=null,l={...t.goal},c=()=>e.layout.schools.get(a).school;function h(){if(a===null)return;let x=c().tank,g=n.clientWidth/n.clientHeight,p=Math.max((x.w+.9)/(.89*g),(x.h+1.35)*1.3+x.d*.24);t.aimAt((x.h+1.42)/2),Object.assign(t.goal,{x:x.x,z:x.z,pitch:.25,yaw:e.layout.groups.get(a).rotation.y+.05,zoom:Math.max(13.1,22/g)/p})}function d(){a=null,i.classList.remove("feeding"),e.focus(null),Object.assign(t.goal,l)}s.querySelector("button").onclick=d,window.addEventListener("keydown",x=>{a!==null&&(x.stopImmediatePropagation(),x.key==="Escape"&&d())},!0);function u(x){l={...t.goal},a=x,e.isolate(x),i.classList.add("feeding"),h(),m()}function f(x){let g=e.panes.find(y=>y.userData.index===a),p=new Bi;p.setFromCamera(x,t.camera);let b=p.intersectObject(g,!1)[0];b&&c().sprinkle(g.worldToLocal(b.point).x+.5)}function m(){if(a===null)return;let x=c(),g=x.report(),p=x.time-x.water.last<2&&g.message?g.message:x.fish.length?g.full===x.fish.length?"\u5403\u9971\u5566 \xB7 \u4F11\u606F\u7247\u523B":g.chasing?"\u6B63\u5728\u8FFD\u98DF  \xD7 "+g.chasing:"\u8F7B\u70B9\u6C34\u9762 \xB7 \u6492\u9C7C\u98DF":"\u7A7A\u7F38 \xB7 \u8BF7\u5148\u5B89\u7F6E\u751F\u7269",b="\u5DF2\u5403 "+g.eaten+" \u7C92\u3000\u9971\u8179 "+g.full+"/"+x.fish.length;r.textContent!==p&&(r.textContent=p),o.textContent!==b&&(o.textContent=b)}return{open:u,tap:f,fit:h,update:m,get active(){return a!==null},report(){if(a===null)return null;let x=c().tank,g=new G(x.x,.72+x.h-.025,x.z).applyMatrix4(e.layout.groups.get(a).matrixWorld).project(t.camera).toArray();return{index:a,water:g,...c().report()}}}}var $m=new Map;function sn(n,e){$m.set(n,e)}var Jm;function Km(){return Jm??=Promise.all([...$m].map(async([n,e])=>{n.src="../assets/"+e,await n.decode()})).then(()=>{}).catch(n=>{throw Jm=void 0,n})}function ht(n,e,t,i,s,r,o,a,l,c,h,d){return{name:n,alt:e,zones:t,speed:i,lane:s,weight:r,points:o,rate:a,coast:l,lift:c,colors:h.split(" ").map(u=>"#"+u),habit:d}}var ls=[ht("\u9E92\u9E9F\u9C7C","\u9752\u74F7",[1],22,485,7,315,9.8,.66,.54,"143874 17bfb0 ff9c26 ffed92","\u6247\u52A8\u80F8\u9CCD\u8D34\u7901\u524D\u884C\uFF0C\u505C\u4E0B\u6765\u5544\u98DF\u5C0F\u866B\u3002"),ht("\u90A6\u76D6\u5929\u7AFA\u9CB7","\u9ED1\u91D1",[1,2],30,360,10,230,6.3,.51,.39,"172444 a3c4db 222749 fffff5","\u5728\u679D\u72B6\u73CA\u745A\u95F4\u7FA4\u6E38\uFF0C\u5E38\u5F20\u5F00\u957F\u9CCD\u60AC\u505C\u3002"),ht("\u7687\u5E1D\u795E\u4ED9","\u84DD\u7130",[1],39,335,4,360,6.7,.28,.62,"1b237e 236bc5 ffd845 fff7bb","\u5728\u7901\u58C1\u5916\u6CBF\u5DE1\u6E38\uFF0C\u8F6C\u5F2F\u65F6\u4FA7\u8EAB\u9732\u51FA\u91D1\u7EB9\u3002"),ht("\u957F\u543B\u8776\u9C7C","\u674F\u96EA",[0,1],28,436,11,205,7.7,.43,.78,"af5814 ffbd21 182448 fffbc7","\u7EC6\u957F\u7684\u543B\u7528\u6765\u63A2\u53D6\u7901\u7F1D\u91CC\u7684\u98DF\u7269\u3002"),ht("\u6708\u4EAE\u9686\u5934\u9C7C","\u6843\u91D1",[2],61,307,12,250,10.5,.57,.96,"00607d 24dbb2 f8418d c6ff75","\u5728\u6D77\u8349\u95F4\u5FEB\u901F\u7A7F\u68AD\uFF0C\u6362\u5411\u65F6\u6708\u7259\u5C3E\u53D1\u529B\u3002"),ht("\u9EC4\u7BB1\u9C80","\u8393\u51BB",[0],19,432,12,240,14.2,.38,.56,"bb6617 ffd034 562b43 fff5a4","\u9760\u7EC6\u5C0F\u7684\u9CCD\u5212\u6C34\uFF0C\u8F6C\u5F2F\u65F6\u8EAB\u4F53\u4ECD\u5F88\u7A33\u5B9A\u3002"),ht("\u6781\u5149\u9F99\u9CA4","\u7EEF\u4E91",[2],33,290,2,400,4.6,.34,1.1,"422584 8172ee 63fff1 fff5cb","\u5E7B\u60F3\u751F\u7269\uFF0C\u957F\u5C3E\u968F\u8EAB\u4F53\u8D77\u4F0F\u62D6\u51FA\u4E24\u9053\u6D41\u5149\u3002"),ht("\u84DD\u67AA\u9C7C","\u91D1\u950B",[0],83,186,3,360,8.3,.79,.23,"0b3270 1487cf 48ccfe e7ffff","\u6CBF\u5F00\u9614\u6C34\u9762\u75BE\u9A70\uFF0C\u51FA\u529B\u540E\u6536\u9CCD\u6ED1\u884C\u3002"),ht("\u7FFB\u8F66\u9C7C","\u871C\u6708",[0],18,244,4,350,2.8,.32,.44,"284568 789db5 45647a e1f7ff","\u80CC\u9CCD\u548C\u81C0\u9CCD\u534F\u540C\u5212\u6C34\uFF0C\u5E38\u5728\u4E0A\u5C42\u7F13\u7F13\u6F02\u6E38\u3002"),ht("\u8C79\u7EB9\u9CA8","\u767D\u6C99",[0,2],43,484,4,365,4.3,.25,.42,"514059 c99865 3e3046 ffe8b8","\u6CBF\u6C99\u5730\u5DE1\u6E38\uFF0C\u6210\u5BF9\u80CC\u9CCD\u968F\u8EAF\u5E72\u5E73\u7A33\u6446\u52A8\u3002"),ht("\u7687\u5E26\u9C7C","\u971C\u7EA2",[2],25,412,2,400,3.8,.15,1.32,"465995 b5dceb ff474f fdfbef","\u7EA2\u8272\u9CCD\u51A0\u968F\u6D41\u98D8\u52A8\uFF0C\u80CC\u9CCD\u4F20\u9012\u8FDE\u7EED\u6CE2\u7EB9\u3002"),ht("\u96EA\u82B1\u6D77\u9CDD","\u7FE0\u7389",[1],31,510,7,285,5.6,.67,.69,"161935 484672 ffc426 fffff1","\u8EAB\u4F53\u4ECE\u5934\u81F3\u5C3E\u5448\u6CE2\u6D6A\u5F62\uFF0C\u5728\u77F3\u7F1D\u95F4\u6F5C\u884C\u3002"),ht("\u8760\u9CBC","\u767D\u591C",[0],36,314,3,390,2.6,.44,1.03,"071f4b 255993 64bcdc e4ffff","\u5BBD\u5927\u7684\u80F8\u9CCD\u50CF\u53CC\u7FFC\u4E00\u6837\u8D77\u4F0F\uFF0C\u8FCE\u6D41\u6EE4\u98DF\u3002"),ht("\u661F\u6CB3\u9B5F","\u665A\u971E",[2],27,477,2,395,3.4,.21,.47,"341453 6935a7 e071e6 99ffff","\u5E7B\u60F3\u751F\u7269\uFF0C\u76D8\u7F18\u6CDB\u8D77\u7EC6\u6CE2\uFF0C\u957F\u5C3E\u62D6\u7740\u661F\u6591\u3002"),ht("\u864E\u5C3E\u6D77\u9A6C","\u73CA\u745A",[0,2],12,416,9,255,13.1,.36,.94,"a44628 f5a235 853c37 ffeda1","\u5377\u5C3E\u6500\u9644\u6D77\u8349\uFF0C\u80CC\u9CCD\u6025\u632F\uFF0C\u76F4\u7ACB\u7740\u5347\u964D\u3002"),ht("\u53F6\u6D77\u9F99","\u67AB\u7EA2",[2],14,367,4,355,5.3,.58,1.06,"35613e 8dbd42 edaf40 f8faae","\u53F6\u72B6\u9644\u80A2\u968F\u6C34\u6D41\u6446\u52A8\uFF0C\u85CF\u8EAB\u5728\u85FB\u4E1B\u4E2D\u3002"),ht("\u6591\u7EB9\u4E4C\u8D3C","\u58A8\u84DD",[2],34,395,8,270,6.1,.49,.76,"6f315f bf738b 783e64 ffe4b9","\u88D9\u8FB9\u9CCD\u6380\u8D77\u7EC6\u6D6A\uFF0C\u89E6\u8155\u5728\u8EAB\u4F53\u4E0B\u65B9\u8212\u5C55\u3002"),ht("\u84DD\u73AF\u7AE0\u9C7C","\u91D1\u73AF",[1],17,497,4,355,4.9,.71,.48,"8d351e ff9038 1662ff a7fafa","\u516B\u6761\u8155\u8DB3\u4F9D\u6B21\u8737\u66F2\uFF0C\u53D7\u60CA\u65F6\u84DD\u73AF\u66F4\u52A0\u9192\u76EE\u3002"),ht("\u8424\u706B\u9C7F","\u6D41\u8424",[2],49,255,6,325,7.6,.82,1.19,"2f257a 8653be 36daff d6ffff","\u5916\u5957\u819C\u6536\u7F29\u540E\u55B7\u5C04\u524D\u8FDB\uFF0C\u8155\u5C16\u6CDB\u7740\u51B7\u5149\u3002"),ht("\u9E66\u9E49\u87BA","\u58A8\u7389",[1],13,417,3,375,2.4,.57,.67,"943327 f9d7a5 c25a36 fffae4","\u4F9D\u9760\u58F3\u5185\u6C14\u5BA4\u8C03\u8282\u6D6E\u529B\uFF0C\u89E6\u987B\u8F7B\u8F7B\u63A2\u52A8\u3002"),ht("\u7EFF\u6D77\u9F9F","\u73B3\u91D1",[0,2],26,266,5,335,2.9,.62,1.23,"14464d 56ac68 c6ab46 fbf8b8","\u524D\u9CCD\u5212\u51FA\u5927\u5F27\u7EBF\uFF0C\u63A5\u7740\u8212\u5C55\u8EAB\u4F53\u957F\u8DDD\u79BB\u6ED1\u884C\u3002"),ht("\u661F\u4E91\u6C34\u6BCD","\u6D41\u971E",[2],11,318,3,390,2.25,.46,1.22,"6230ad 9f66ff ff84dc b6ffff","\u5E7B\u60F3\u751F\u7269\uFF0C\u4F1E\u7F18\u9010\u6B21\u95EA\u4EAE\uFF0C\u957F\u89E6\u987B\u62D6\u51FA\u661F\u5149\u3002"),ht("\u6D77\u6708\u6C34\u6BCD","\u6843\u96FE",[0,1],9,316,10,210,3.05,.38,.8,"256aa3 65d8ff e2baff e4ffff","\u900F\u660E\u4F1E\u4F53\u4E00\u6536\u4E00\u653E\uFF0C\u56DB\u679A\u82B1\u74E3\u82E5\u9690\u82E5\u73B0\u3002"),ht("\u86CB\u9EC4\u6C34\u6BCD","\u871C\u67DA",[0],13,264,7,285,3.7,.48,.65,"ae7731 ffc935 9c60cf fff8c1","\u91D1\u8272\u4F1E\u9876\u5FAE\u5FAE\u51F8\u8D77\uFF0C\u77ED\u8155\u50CF\u82B1\u7403\u822C\u6447\u66F3\u3002"),ht("\u767D\u80CC\u6E05\u6D01\u867E","\u8584\u8377",[1],24,504,12,190,11.8,.71,.63,"ae2a33 f64e36 ffad43 ffffe8","\u4E24\u6839\u957F\u89E6\u987B\u63A2\u5411\u524D\u65B9\uFF0C\u8179\u90E8\u5F2F\u66F2\u540E\u5F39\u9000\u3002"),ht("\u96C0\u5C3E\u87B3\u8782\u867E","\u8D64\u8679",[1,2],28,512,6,315,9.6,.83,.55,"064457 12b595 ed4463 ffe064","\u590D\u773C\u72EC\u7ACB\u8F6C\u52A8\uFF0C\u63A0\u8DB3\u7A81\u7136\u5F39\u51FA\u53C8\u6536\u56DE\u3002"),ht("\u9526\u7EE3\u9F99\u867E","\u51B0\u84DD",[1],17,552,5,350,6.5,.48,.32,"293264 337a8b ff6935 fff0a9","\u62AB\u7740\u6591\u9A73\u7532\u58F3\uFF0C\u6CBF\u5CA9\u9762\u7F13\u6B65\u641C\u7D22\u98DF\u7269\u3002"),ht("\u62DB\u6F6E\u87F9","\u4E39\u971E",[0],24,551,12,200,9.1,.81,.22,"8d3424 eb6835 ffb529 fff4c5","\u6A2A\u5411\u5C0F\u8DD1\uFF0C\u505C\u6B65\u65F6\u4F1A\u4E3E\u8D77\u4E00\u53EA\u5DE8\u5927\u7684\u87AF\u3002"),ht("\u84DD\u82B1\u87F9","\u77F3\u69B4",[0,2],32,520,9,245,8.6,.63,.3,"194977 298ccb 35daca ffe492","\u6241\u5E73\u7684\u540E\u8DB3\u5982\u5C0F\u6868\uFF0C\u4EA4\u66FF\u5212\u52A8\u8D34\u5E95\u6A2A\u884C\u3002"),ht("\u5BC4\u5C45\u87F9","\u7D2B\u6676",[1],13,551,10,225,7.4,.6,.18,"873536 ef5846 c68959 fff09c","\u80CC\u7740\u87BA\u58F3\u8D70\u8D70\u505C\u505C\uFF0C\u773C\u67C4\u4F1A\u7F29\u8FDB\u58F3\u53E3\u3002"),ht("\u65E5\u8F6E\u6247\u8D1D","\u73AB\u7470",[0],10,550,11,200,3.6,.82,.27,"ac4140 ff9162 ffc04a fff2cd","\u6247\u5F62\u53CC\u58F3\u5FEB\u901F\u95ED\u5408\uFF0C\u55B7\u6C34\u5411\u524D\u77ED\u8DF3\u3002"),ht("\u7817\u78F2","\u9752\u7130",[1],0,550,4,370,1.56,.1,0,"265087 12b9c2 4831af fff5d0","\u56FA\u5B9A\u5728\u7901\u5E8A\u4E0A\uFF0C\u6CE2\u6D6A\u72B6\u5916\u5957\u819C\u7F13\u7F13\u8212\u5F20\u3002"),ht("\u73CD\u73E0\u8D1D","\u9ED1\u73CD\u73E0",[2],0,550,7,310,1.32,.21,0,"43385f 926aba f4abc5 fff7ec","\u5728\u6D77\u5E95\u5F00\u5408\u8D1D\u58F3\uFF0C\u73E0\u5149\u4ECE\u5185\u58C1\u95F4\u900F\u51FA\u3002"),ht("\u7EA2\u6D77\u661F","\u975B\u661F",[0,1],5,551,12,180,2.2,.29,.1,"a52b3f ee5045 ff9a36 fff0aa","\u4F9D\u9760\u7BA1\u8DB3\u7F13\u6162\u722C\u884C\uFF0C\u4E94\u6761\u8155\u5C16\u8F6E\u6D41\u62AC\u8D77\u3002"),ht("\u84DD\u9F99\u6D77\u86DE\u8753","\u70C8\u9633",[0],12,175,5,345,4.1,.39,.83,"18226d 3586ee 42ccff f2fdff","\u6F02\u6D6E\u5728\u6C34\u9762\u4E0B\u65B9\uFF0C\u6307\u72B6\u7A81\u8D77\u968F\u6CE2\u5C55\u5F00\u3002"),ht("\u6D77\u5154","\u6A31\u96EA",[2],7,550,7,280,2.7,.46,.15,"625581 ede2d0 352c53 ffffff","\u89E6\u89D2\u8F7B\u8F7B\u8BD5\u63A2\uFF0C\u8179\u8DB3\u7528\u8FDE\u7EED\u7684\u5C0F\u6CE2\u7F13\u884C\u3002")],Ht=n=>n===29||n>=38&&n!==46,cs=n=>n===43||n===44;var fn=["\u9633\u5149\u6D45\u6EE9","\u5F69\u8679\u73CA\u745A\u7901","\u6D77\u8349\u68EE\u6797"],ft=[{name:"\u5C0F\u4E11\u9C7C",alt:"\u96EA\u7ED2",zones:[0,1],speed:36,lane:392,habit:"\u559C\u6B22\u5728\u73CA\u745A\u9644\u8FD1\u7ED3\u4F34\uFF0C\u77ED\u8DDD\u79BB\u6765\u56DE\u7A7F\u68AD\u3002"},{name:"\u84DD\u5012\u540A",alt:"\u6781\u5149",zones:[0,1],speed:49,lane:295,habit:"\u5E38\u5728\u4E2D\u5C42\u5DE1\u6E38\uFF0C\u9047\u5230\u540C\u4F34\u4F1A\u8C03\u6574\u65B9\u5411\u8DDF\u968F\u3002"},{name:"\u9EC4\u91D1\u8776\u9C7C",alt:"\u6708\u767D",zones:[0,1],speed:32,lane:421,habit:"\u5BBD\u80CC\u9CCD\u968F\u6C34\u6D41\u8F7B\u6446\uFF0C\u559C\u6B22\u7F13\u6162\u5DE1\u89C6\u7901\u77F3\u3002"},{name:"\u7D2B\u62DF\u96C0\u9CB7",alt:"\u843D\u65E5",zones:[1,2],speed:56,lane:468,habit:"\u504F\u7231\u4F4E\u5904\u7684\u5CA9\u7F1D\uFF0C\u53D7\u60CA\u65F6\u4F1A\u7A81\u7136\u52A0\u901F\u3002"},{name:"\u98DE\u9C7C",alt:"\u661F\u6CB3",zones:[0],speed:44,lane:162,habit:"\u8D34\u8FD1\u6C34\u9762\u84C4\u529B\uFF0C\u5C55\u5F00\u80F8\u9CCD\u8DC3\u51FA\u6C34\u9762\u6ED1\u7FD4\u3002"},{name:"\u7EA2\u6D77\u91D1\u9C7C",alt:"\u6843\u971C",zones:[0,2],speed:46,lane:340,habit:"\u4E60\u60EF\u5728\u6C34\u6D41\u4E2D\u4E0A\u4E0B\u6446\u52A8\uFF0C\u5E38\u4E0E\u540C\u4F34\u540C\u884C\u3002"},{name:"\u65D7\u9570\u9C7C",alt:"\u91D1\u7F15",zones:[1],speed:31,lane:330,habit:"\u80CC\u9CCD\u62D6\u7740\u957F\u957F\u7684\u98D8\u5E26\uFF0C\u5E38\u5728\u7901\u9876\u7ED3\u4F34\u7ED5\u884C\u3002"},{name:"\u6591\u70B9\u9C80",alt:"\u871C\u7CD6",zones:[0,2],speed:23,lane:454,habit:"\u9760\u5C0F\u9CCD\u5FEB\u901F\u5212\u6C34\uFF0C\u5E38\u5728\u6C99\u5E8A\u4E0A\u65B9\u60AC\u505C\u3002"},{name:"\u72EE\u5B50\u9C7C",alt:"\u51B0\u7130",zones:[1],speed:24,lane:480,habit:"\u80CC\u523A\u5448\u6247\u5F62\u5C55\u5F00\uFF0C\u6CBF\u73CA\u745A\u8FB9\u7F18\u6162\u6162\u6ED1\u884C\u3002"},{name:"\u7EFF\u9E66\u5634\u9C7C",alt:"\u7FE1\u7FE0",zones:[1,2],speed:40,lane:406,habit:"\u504F\u7231\u7901\u77F3\u4E0B\u5C42\uFF0C\u6E38\u52A8\u65F6\u4F1A\u4E0D\u65F6\u4F4E\u5934\u63A2\u770B\u3002"},{name:"\u94F6\u68AD\u9C7C",alt:"\u5E7D\u84DD",zones:[2],speed:73,lane:230,habit:"\u4F53\u5F62\u7EC6\u957F\uFF0C\u5E38\u5728\u8349\u4E1B\u4E0A\u65B9\u6CBF\u76F4\u7EBF\u5FEB\u901F\u63A0\u8FC7\u3002"},{name:"\u706B\u7130\u4ED9\u9C7C",alt:"\u7409\u7483",zones:[2],speed:43,lane:352,habit:"\u559C\u6B22\u5728\u6C34\u8349\u95F4\u7A7F\u884C\uFF0C\u6E38\u52A8\u65F6\u9891\u7E41\u53D8\u6362\u9AD8\u5EA6\u3002"},...ls],Xe=ft.length,Ne=n=>n%Xe,pr=["\u539F\u751F\u8272","\u5F02\u8272","\u95EA\u8000\u8272","\u5E7B\u5F69\u8272"],un=["#89efce","#b9adff","#ffda72","#ff9ddd"],Xt=n=>Math.floor(n/Xe),yn=n=>pr[Xt(n)],ot=[...ft.map(n=>n.name),...ft.map(n=>n.alt+"\xB7"+n.name),...ft.map(n=>"\u95EA\u8000\xB7"+n.name),...ft.map(n=>"\u5E7B\u5F69\xB7"+n.name)];function Id(n){return ft.filter((e,t)=>pr.some((i,s)=>n[t+s*Xe])).length}var Qm=n=>[240,30,135,680,3200][n]??0;var e1=(n,e)=>n?e?10:35:2.5;var t1=(n=1)=>Math.floor(n/5),n1=n=>Math.floor(Math.sqrt(Math.max(0,n-6)/4)),i1=n=>Math.max(0,Math.floor((n-2)/2)),s1=n=>Math.round(Math.sqrt(4+4*Math.max(0,n-2))-2),Ld=n=>Math.floor(Math.min(100,n)/20),r1=(n,e)=>1+.006*n+.025*e,Dd=3;function o1(n){return{fee:[80,200,400,600].filter(e=>n>=e).length,popularity:Math.min(18,Math.floor(Math.sqrt(n)*.8))}}var hl=[0,30,50,75,120,180],sa=[12,32,65,20,55,105,16,45,90];var lT=8*3600;var jh=()=>({active:[0,0,0],levels:[[1,1,0],[1,1,0],[1,1,0]],zone:0}),a1=["\u9C7C\u7AFF","\u9C7C\u7EBF","\u9C7C\u9975"],Zh=[["\u91D1\u7AF9\u7AFF","\u6F6E\u6C50\u8F6F\u7AFF","\u8D64\u7130\u5FEB\u7AFF"],["\u94F6\u4E1D\u7EBF","\u78A7\u6CE2\u5F39\u529B\u7EBF","\u7D2B\u6676\u7F16\u7EC7\u7EBF"],["\u9C9C\u867E\u9975","\u8424\u5149\u85FB\u9975","\u73CD\u73E0\u8D1D\u9975"]],Qr=[["#ffcc5a","#44f8d9","#ff6654"],["#eafffc","#55ffe6","#f8a1ff"],["#ff894f","#70ffad","#ffb6f5"]],Jh=Qm;function l1(n,e,t){let i=Math.max(1,t)-1;return[[7*i,20+10*i,15+6*i],[8*i,10+5*i,5+2*i],[10*i,25+10*i,5+3*i]][n][e]}function kd(n,e,t){let i=l1(n,e,t);return i?[["\u6536\u7EBF\u901F\u5EA6 +"+i+"%","\u63D0\u7AFF\u7A97\u53E3 +"+i+"%","\u6536\u7EBF\u901F\u5EA6 +"+i+"%"],["\u8FC7\u8F7D\u5BB9\u5FCD +"+i+"%","\u5378\u529B\u901F\u5EA6 +"+i+"%","\u53D7\u529B\u51CF\u514D "+i+"%"],["\u7B49\u9C7C\u65F6\u95F4 \u2212"+i+"%","\u7A00\u6709\u7269\u79CD\u6743\u91CD +"+i+"%","\u7A00\u6709\u82B1\u8272\u6982\u7387 "+(12+i)+"%"]][n][e]:["\u6807\u51C6\u6536\u7EBF\u901F\u5EA6","\u6807\u51C6\u8FC7\u8F7D\u5BB9\u5FCD","\u6807\u51C6\u7B49\u9C7C\u65F6\u95F4"][n]}function fl(n){let[e,t,i]=n.active,[s,r,o]=n.active.map((a,l)=>l1(l,a,n.levels[l][a])/100);return{rod:e,line:t,bait:i,speed:e===1?1:1+s,window:e===1?1+s:1,limit:t===0?1+r:1,relief:t===1?1+r:1,load:t===2?1-r:1,wait:i===0?1-o:1,rare:i===1?1+o:1,colour:.12+(i===2?o:0)}}var Fn=n=>Math.min(1,Math.max(0,n));function at(n){return n=Fn(n),n*n*(3-2*n)}var{sin:$h,exp:ul}=Math,Rn=(n,e)=>ul(-((n/e)**2)),dl=class n{zone=0;gear=fl(jh());reset(){let{gear:e,zone:t}=this;Object.assign(this,new n,{gear:e,zone:t}),this.previous=void 0}previous;phase="ready";age=0;owner=null;tension=0;progress=0;strain=0;run=0;flex=0;velocity=0;reel=0;slack=0;swim=0;reason="";released=-1;penalty=0;delay=0;get holding(){return this.owner!==null}get peck(){return this.phase==="nibble"?Rn(this.age-.95,.115)+.8*Rn(this.age-1.59,.14):0}get pull(){return this.phase==="fight"?at(this.age/.16):0}change(e){this.phase=e,this.age=0}fail(e){this.previous=Object.assign(new n,this),this.reason=e,this.owner=null,this.change("lost")}press(e){if(!this.holding)switch(this.phase){case"ready":case"lost":if(this.phase!=="ready"&&this.age<.85)return;this.reset(),this.previous=void 0,this.delay=(.85+Math.random()*1.5)*this.gear.wait,this.change("cast");break;case"nibble":case"wait":this.fail("\u63D0\u65E9\u4E86\uFF0C\u7B49\u6D6E\u6F02\u6C89\u4E0B\u53BB");break;case"bite":this.penalty=Math.max(0,this.age-.48)*65,this.previous=Object.assign(new n,this),this.change("fight"),this.owner=e;break;case"fight":this.owner=e;break}}release(e){this.owner===e&&(this.owner=null)}tick(e){this.age+=e;let t=this.age,i=0;switch(this.phase){case"release":t>.95&&this.reset();break;case"cast":i=-.34*Rn(t-.24,.13)+.55*Rn(t-.49,.1)-.12*Rn(t-.73,.1),t>1.68&&this.change("wait");break;case"wait":t>this.delay&&this.change("nibble");break;case"nibble":i=.15*this.peck,t>2.22&&this.change("bite");break;case"bite":i=.36*at(t/.25),t>1.68*this.gear.window&&this.fail("\u6162\u4E86\u4E00\u6B65\uFF0C\u9C7C\u8DD1\u4E86");break;case"fight":{let s=(t+.07*$h(t*2.4))%2.38;this.run=Rn(s-1.24,.42)*(.92+.08*$h(t*4));let r=(this.holding?.54:.12)+this.run*(this.holding?.85:.51)+.18*Rn(t-.19,.12);this.tension+=(r*this.gear.load-this.tension)*(1-ul(-e*6*(this.holding?1:this.gear.relief))),this.penalty+=e*(Math.max(0,this.tension-.9)*190+Math.max(0,this.slack-1)*24),this.strain=Math.max(0,this.strain+e*(this.tension>.95?1:-2)),this.slack=Math.max(0,this.slack+e*(this.holding?-3:1)),this.holding&&(this.reel+=e*(14-8*this.run)*this.gear.speed),this.progress=Fn(this.progress+e*(this.holding?(.255-.19*this.run)*this.gear.speed:-.075*this.run)),i=this.tension+.12*Rn(t-.21,.085)+.065*$h(t*18)*this.run,this.strain>.34*this.gear.limit?this.fail("\u9C7C\u7EBF\u65AD\u4E86\uFF0C\u51B2\u523A\u65F6\u677E\u624B"):this.slack>3.6?this.fail("\u9C7C\u7EBF\u592A\u677E\uFF0C\u9C7C\u8131\u94A9\u4E86"):this.progress>=1&&(this.previous=void 0,this.change("landed"),this.owner=null);break}case"landed":i=.29+.07*$h(t*7)*ul(-t);break}(this.phase==="landed"||this.phase==="lost")&&(this.run*=ul(-e*4),this.tension*=ul(-e*5)),this.swim+=e*(1+this.run*2+(this.phase==="fight"?1:0)),this.velocity+=e*(390*(i-this.flex)-24*this.velocity),this.flex+=this.velocity*e}};var{sin:Kh,cos:C3}=Math;function c1(n,e,t){let i=t.age,s=t.phase==="cast",r=s?at(i/.31)*(1-at((i-.31)/.31)):0,o=t.pull*(.65+.35*Rn(i-.21,.13)),a=r*1.2+o*.63+(t.phase==="ready"?.22:0)+(t.phase==="landed"?.41+.3*at(i/.55):t.phase==="release"?.71-.49*at(i/.48):0)+(t.phase==="cast"?.22*(1-at(i/.25)):0)+(t.phase==="lost"?.22*at(i/.5)+(t.previous?.phase==="fight"?.41:0)*(1-at(i/.29)):0),l=s?Rn(i-.64,.21):0,c=Kh(n*2.23)*.48+1.26*Kh(n*1.48+.4),h=40,d=-52+c-a*12+l*5+t.flex*3,u=-.17*a+.09*l-.06*t.flex,f=-.86-a*.77+l*.34-e*.55+c*.011,m=.61+[1.29,1.44,1.1][t.gear.rod]*t.flex+.024*Kh(n*2.5)-r*.26,x=[[h,d]];for(let b=0;b<32;b++){let y=(b+.5)/32,v=f+m*(.27*y+.73*y**1.55);x.push([x[b][0]+4.58*C3(v),x[b][1]+4.58*Kh(v)])}let[g,p]=x[32];return{ax:h,ay:d,angle:f,lean:u,points:x,x:g,y:p+2,rod:t.gear.rod,reel:t.reel}}var{sin:Hn,cos:Ud,PI:R3}=Math,rn=(n,e,t)=>n+(e-n)*t;function Fd(n,e,t){let i={...n},s=c1(e,n.roll,t),r=n.x+Ud(n.roll)*s.x-Hn(n.roll)*s.y,o=n.y+Hn(n.roll)*s.x+Ud(n.roll)*s.y,a=t.phase,l=t.age,c=n.floatY,h=a==="ready"||a==="cast"&&l<1.05,d=t.peck*8,u=0,f=-.18,m=0;if(a==="nibble"&&(u=at(l/.4),m=135*(1-at(l/.96))+19*Rn(l-1.3,.19)+14*Rn(l-1.92,.18)+5*(1-t.peck)),a==="bite"||a==="fight"||a==="landed"){let p=a==="bite"?at(l/.23):a==="fight"?at(((t.previous?.age??0)+l)/.23):1;d=31*p+3*Hn(e*8)*p,u=1,f+=p*(.35+.17*Hn(e*9)),n.floatX+=p*8,n.baitX+=p*14,n.baitY+=p*14}if(n.floatY+=d,n.baitY+=d*.46,n.baitX+=d*.12,n.angle+=d*.014,a==="fight"||a==="landed"){let p=a==="landed"?1:t.pull,b=at(t.progress),y=a==="landed"?Math.exp(-l*3):1;n.baitX=rn(n.baitX,251+(1-b)*(49+43*t.run+32*Hn(3*e))+y*4*Hn(e*14),p),n.baitY=rn(n.baitY,284+(1-b)*(117+47*t.run+17*Hn(e*4))+y*(4+3*t.run)*Ud(e*12),p),f=rn(f,-1.24+(.65*Hn(e*4.4)+(.17+.19*t.run)*Hn(e*18))*y+.13*Hn(e*3),p),a==="landed"&&(n.baitY-=68*at(l/.53),n.baitX+=6*Hn(l*4)*at(l/.5),f-=.23*at(l/.4));let v=a==="landed"?0:1-Fn(t.tension*1.8);n.floatX=rn(n.floatX,rn(r,n.baitX,.44)+v*5,p),n.floatY=rn(n.floatY,rn(o,n.baitY,.44)+v*11,p),n.angle=rn(n.angle,Math.atan2(r-n.baitX,n.baitY-o),p)}let x=r+6*Hn(e*2),g=o+39;if(a==="cast"||a==="ready"||a==="lost"||a==="release"){let p=a==="cast"?Fn((l-.46)/.59):a==="lost"?1-at(l/.65):0,b=a==="cast"?Hn(R3*p):0,y=a==="cast"?at((l-.99)/.69):p,v=at(p/.19)*(1-p);n.floatX=rn(x,n.floatX,p)+b*16-18*v,n.floatY=rn(g,n.floatY,p)-b*90+6*Rn((a==="cast"?l:0)-1.1,.06),n.angle+=b*1.15,n.baitX=rn(n.floatX+4*Hn(e*2-.45)-b*28,n.baitX,y),n.baitY=rn(n.floatY+32-b*19,n.baitY,y)}if(a==="lost"&&t.previous&&l<.66){let p=Fd({...i},e,t.previous),b=at(l/.65);for(let y of["floatX","floatY","baitX","baitY","angle"])n[y]=rn(p.p[y],n[y],b);return u=p.fish*(1-b),f=rn(p.pitch,.69,b),m=p.offset,{p:n,rod:s,x:r,y:o,water:c,air:h,fish:u,pitch:f,offset:m,fishX:p.p.baitX+92*b,fishY:p.p.baitY+63*b}}if(a==="release"){let p=at(l/.44),b=at((l-.32)/.63);u=1-b,f=-1.47+2*p;let y=251+6*Hn((t.progress+l)*4)+b*126,v=216+p*99+65*b,_=at(l/.51);return n.baitX=rn(y,n.baitX,_),n.baitY=rn(v,n.baitY,_),n.floatX=rn(rn(r,y,.44),n.floatX,_),n.floatY=rn(rn(o,v,.44),n.floatY,_),{p:n,rod:s,x:r,y:o,water:c,air:!0,fish:u,pitch:f,offset:m,fishX:y,fishY:v}}return{p:n,rod:s,x:r,y:o,water:c,air:h,fish:u,pitch:f,offset:m,fishX:n.baitX,fishY:n.baitY}}var{sin:hs,cos:Nd,atan2:P3}=Math,h1=270;function ks(n,e){return h1+4.8*hs(.021*n-e*1.34)+2.6*hs(.039*n+e*1.91+.7)+1.18*Nd(.094*n-e*2.73)+.54*hs(.183*n+e*4.1)}function I3(n){let e=133+4.4*hs(n*.65)+1.5*hs(n*1.63),t=h=>ks(e+h,n-.19),i=.18*(t(-68)+t(68))+.22*(t(-34)+t(34))+.2*t(0)-.7,s=P3(t(58)-t(-58)+.37*(t(38)-t(-38)),152),r=316+5*hs(n*.89+1)+2.4*Nd(n*1.76),o=ks(r,n-.045),a=.16*Nd(n*2.3)+.1*hs(n*1.72),l=r+5*hs(n*1.37-.9)+3*hs(n*.74),c=407+2.9*hs(n*1.42-.65)+.26*(o-h1);return{x:e,y:i,roll:s,floatX:r,floatY:o,angle:a,baitX:l,baitY:c}}var Qh=class{duel=new dl;tick(e){this.time+=e,this.duel.tick(e)}open=!1;fromBook=!1;time=0;hud=!0;enter(e=!1){this.duel=new dl,this.open=!0,this.fromBook=e,this.time=0,this.hud=!0}get pose(){return Fd(I3(this.time),this.time,this.duel)}get report(){return this.open?{location:fn[this.duel.zone],hud:this.hud,pose:this.pose.p,phase:this.duel.phase,age:this.duel.age,tension:this.duel.tension,progress:this.duel.progress,holding:this.duel.holding,reason:this.duel.reason,tip:[this.pose.x,this.pose.y],flex:this.duel.flex}:null}};var ef=class{constructor(e){this.g=e;e.save.kit??=jh()}g;screen=null;tab=0;selected=0;message="";get kit(){return this.g.save.kit}get available(){let e=this.g.fishing.duel;return e.phase==="ready"||e.phase==="lost"&&e.age>.85}get report(){return{screen:this.screen,tab:this.tab,selected:this.selected,message:this.message,...fl(this.kit)}}choose(e){let t=this.g;this.kit.zone=t.zone=e,t.fishing.duel.zone=e,t.fishing.duel.gear=fl(this.kit)}open(e){this.tab=e,this.selected=this.kit.active[e],this.message=""}down(e,t){if(!this.screen)return this.available?t>=630&&t<704&&(e<110||e>296)?(this.screen=e<110?"sea":"gear",this.open(0),!0):t<=55&&e>125&&e<280?(this.screen="sea",!0):!1:!1;if(t<90||t>626&&this.screen==="sea")return this.screen=null,!0;let i=this.kit,s=this.g;if(this.screen==="sea"){let r=Math.floor((t-105)/173);return e>20&&e<385&&fn[r]&&t-105-r*173<160&&(this.choose(r),s.fishing.duel.reset(),s.persist(),s.ping(515),this.screen=null),!0}if(t>102&&t<154&&e>24&&e<381)return this.open(Math.floor((e-24)/119)),!0;if(t>=165&&t<465&&e>30&&e<375)return this.selected=Math.floor((t-165)/100),this.message="",!0;if(t>=598&&t<=667&&e>29&&e<377){let r=this.tab,o=this.selected,a=i.levels[r][o];if(e<166)a?(i.active[r]=o,this.message="\u88C5\u5907\u5DF2\u751F\u6548"):this.message="\u8BF7\u5148\u89E3\u9501\u8FD9\u6B3E\u88C5\u5907";else if(e>177&&a<5){let l=Jh(a);if(s.save.coins<l)return this.message="\u8FD8\u5DEE "+(l-s.save.coins)+" \u91D1\u5E01 \xB7 \u53EF\u901A\u8FC7\u552E\u7968\u83B7\u5F97",!0;s.save.coins-=l,i.levels[r][o]++,i.active[r]=o,this.message=a?"\u5347\u7EA7\u6210\u529F \xB7 \u5DF2\u88C5\u5907":"\u89E3\u9501\u6210\u529F \xB7 \u5DF2\u88C5\u5907"}else return!0;this.choose(s.zone),s.persist(),s.ping(650)}return!0}};var tf=class{constructor(e){this.g=e}g;sprays=[];wake=[];phase;age=-1;run=0;held=!1;trail=0;seed=0;lastCard=-1;clear(){this.sprays=[],this.wake=[],this.phase=void 0,this.age=this.lastCard=-1,this.run=this.trail=0,this.held=!1}tick(e){let t=this.g,i=t.fishing.duel,s=t.landing,r=i.phase!==this.phase,o=r?-1:this.age,a=u=>o<u&&i.age>=u,l=u=>t.sound.play(u),c,h=()=>c??=t.fishing.pose,d=(u,f=h().p.floatX)=>{this.sprays.push({x:f,y:h().water,size:u,age:0,seed:++this.seed})};for(let u of this.sprays)u.age+=e;for(let u of this.wake)u.age+=e;for(;this.sprays[0]?.age>1.15;)this.sprays.shift();for(;this.wake[0]?.age>.65;)this.wake.shift();switch(i.phase){case"cast":a(0)&&l("load"),a(.316)&&l("cast"),a(1.05)&&(d(1),l("splash"));break;case"nibble":(a(.89)||a(1.53))&&(d(.32),l("tap"));break;case"bite":r&&(d(.78),l("bite"));break;case"fight":{if(r&&l("strike"),a(.095)&&d(.92),i.run>.47&&this.run<=.47&&(l("surge"),i.progress>.57&&d(.68,h().fishX)),this.held&&!i.holding&&i.tension>.35&&l("slip"),this.trail-=e,this.trail<=0){this.trail=.052-.029*i.run;let u=h(),f=u.pitch+.17*Math.sin(i.swim*6);this.wake.push({x:u.fishX-61*Math.cos(f),y:u.fishY-61*Math.sin(f),angle:f,power:i.run,age:0})}break}case"lost":r&&l(i.reason.includes("\u65AD")?"snap":"miss");break;case"release":a(.226)&&(d(1.15,h().fishX),l("release"));break;case"landed":{a(.117)&&i.age<.4&&(d(1.28,h().fishX),l("land"));let u=f=>this.lastCard<f&&s.age>=f;s.age-this.lastCard<.12&&(u(.62)&&l("shell"),u(s.flip)&&l("turn"),s.rare&&u(s.flip+.55)&&l("foil"),u(s.done-.16)&&l("seal"));break}}this.lastCard=i.phase==="landed"?s.age:-1,this.run=i.run,this.phase=i.phase,this.age=i.age,this.held=i.holding}};function pl(n,e,t,i={}){let s=n.individuals??=[],r=s.length+1;return s.push({uid:r,kind:e,source:t,score:i.prize?.score??0,at:t==="\u65E7\u6863\u8FC1\u5165"||t==="\u5F00\u9986\u8D60\u9001"?void 0:Date.now(),...i}),r}function nf(n){let e=new Map;return n.exhibits.forEach((t,i)=>t.uids?.forEach(s=>e.set(s,i))),e}var L3=[[30,24,14,0,4,19,0,9,0,0,0,0],[14,18,16,19,0,0,9,0,5,19,0,0],[0,0,0,25,0,23,0,13,0,24,10,5]],ra=[180,220,285,235,400,245,360,350,400,290,365,400,...ls.map(n=>n.points)],Od=L3.map((n,e)=>ft.flatMap((t,i)=>t.zones.includes(e)?[[i,n[i]??ls[i-12].weight,ra[i]]]:[]));function f1(n,e,t){let i=Od[n],s=([,o,a])=>o*(a>=350?e:1),r=t()*i.reduce((o,a)=>o+s(a),0);return i.find(o=>(r-=s(o))<0)??i[0]}var mr=["\u666E\u901A","\u4F18\u826F","\u7A00\u6709","\u53F2\u8BD7","\u4F20\u8BF4"],zi=n=>[550,640,760,900].filter(e=>n>=e).length;function u1(n,e=Math.random){let t=n.zone??0,[i,,s]=f1(t,n.gear?.rare??1,e),r=e()/(n.gear?.colour??.12),o=r<.05?3:r<.25?2:r<1?1:0,a=[65,165,215,250][o],l=90+Math.floor(e()*111),c=Math.max(0,150-Math.round(n.penalty));return{zone:t,id:i+o*Xe,species:s,colour:a,form:l,skill:c,score:s+a+l+c}}var Bd=n=>ot.map((e,t)=>n.stock[t]||+!!n.best?.[t]);var{sin:oa,cos:zd,max:d1}=Math,p1=ls.map((n,e)=>({rate:n.rate,flex:e===10||e===11?1.65:e===5||e===8?.32:.83,sweep:.7+n.lift*.38,finRate:n.rate*(e<12?1.28:1.72),fan:1,turn:5+n.speed*.084,coast:n.coast,cycle:1.1+n.rate*.2,lift:n.lift}));function m1(n,e,t,i,s){let r=n.clock,o=n.beat,a=ls[e-12],l=s?563:325,c=d1(0,zd(o))**3;if(Ht(e)){let h=l-n.bed*11;if(cs(e))return{dx:0,dy:(h-n.y)*5};let d=.07+.93*(.5+.5*oa(r*a.rate*.34))**2,u=e===42?d1(0,oa(o))**3*19:e===40?c*8:e===29?c*14:0;t=n.feeding?Math.max(-44,Math.min(44,t)):n.dir*a.speed*(e===42?c*4:e===45||e===47?d+.42:d*1.6),i=(h-u-n.y)*6}else n.feeding||(s||(i+=(147+(a.lane-150)*.38-n.y)*.41),e>=33&&e<=35?(t=t*.55+7*oa(.65*r),i=i*.36+10-54*c+(s?a.lane-n.y:223-n.y)*.48):e===36||e===37?(t*=.48+2.2*c,i+=oa(o*.5)*19):e===26||e===27?(t*=.74,i+=18*zd(1.9*r)):e===24||e===32?(t*=.76+.62*c,i+=17*oa(o-.45)):e===30||e===28?(t*=.55+2*c,i-=22*c):e===22||e===23?i+=17*oa(o):e===15||e===12?i+=22*zd(r*2.3):e===46&&(i+=(s?182-n.y:164-n.y)*1.4,t*=.66));return{dx:t,dy:i}}var{sin:g1,cos:zT,abs:ml,exp:D3,hypot:k3}=Math;function Ti(n,e,t,i,s,r,o,a,l){return{rate:n,flex:e,sweep:t,finRate:i,fan:s,turn:r,coast:o,cycle:a,lift:l}}var U3=[Ti(8.7,.96,1,9.1,1,10,.43,3.4,1),Ti(6.9,.73,1.22,5.8,.76,8,.39,2.1,.69),Ti(5.4,.57,.74,8.7,1.35,7.6,.22,2.3,.87),Ti(11,1.14,1.03,10,.86,12,.68,3.9,.8),Ti(9.6,.79,1.23,4.5,.55,10,.53,2,.43),Ti(9.1,1.12,1.15,8.1,1,11,.47,3,1.13),Ti(5.1,.65,.81,6.2,1.1,6.6,.27,1.55,.81),Ti(5,.34,.56,17.3,1.4,9,.29,2.6,.76),Ti(3.8,.71,.73,3.3,1.24,5.8,.48,1.27,.54),Ti(5.7,.64,.79,7.5,1.65,7.4,.41,2.2,.84),Ti(8.2,.45,1.35,4.1,.48,10,.81,1.64,.27),Ti(8.5,.78,.94,10.6,1.13,10.4,.39,3.6,1.04),...p1],gr=n=>U3[Ne(n)];function sf(n){let e=gr(n.k),t=.5+.5*g1(n.clock*e.cycle);return 1-e.coast*(1-t*t)}function x1(n,e){let t=gr(n.k),i=k3(n.vx,n.vy),s=(h,d,u)=>h+(d-h)*(1-D3(-e*u)),r=t.turn*(n.feeding?1.32:1)/Math.sqrt(n.size),o=n.trapped?n.dir:Math.tanh(n.vx/(n.feeding?15:Ne(n.k)>=12?1.95:10));n.face=s(n.face,o,r),n.trunk=s(n.trunk,n.face,r*1.42),n.tailFace=s(n.tailFace,n.trunk,r*1.13),n.tipFace=s(n.tipFace,n.tailFace,r*1.28),n.turn=n.face-n.tailFace;let a=n.dir*n.vx<0&&!n.trapped&&!n.air;n.coil=s(n.coil,a?1:Math.min(1,ml(n.turn)),r*(a?1.2:.76)),n.wing=s(n.wing,n.air?1:0,15),n.effort=s(n.effort,Math.min(1,i/100+ml(n.turn)*.65+n.fear),9);let l=(1-sf(n))*(1-Math.max(n.effort**2,n.pulse));n.beat+=e*(t.rate*(.69+n.effort*.97)*(1-.73*l)+n.pulse*19)*(1-.84*n.wing)/n.size,n.finBeat+=e*(t.finRate*(1.12-.25*n.effort+.36*ml(n.turn))+n.pulse*13)*(1-.86*n.wing)/Math.sqrt(n.size);let c=Math.atan2(n.vy,ml(n.vx)+(n.air?1:23))*n.face;n.pitch=s(n.pitch,c,n.air?25:9),n.tailPitch=s(n.tailPitch,n.pitch,n.air?15:7)}function hi(n,e,t,i,s=!1){let r=gr(n.k),o=e*(s?1.48:1);n.clock=e+i,n.beat=o*r.rate+i,n.finBeat=o*r.finRate+i*1.4,n.face=n.trunk=n.tailFace=n.tipFace=t,n.turn=0,n.tailPitch=n.pitch}function b1(n){let e=gr(n.k),t=n.beat,s=(.48+n.effort*.97+n.pulse*2.1)*(1-(1-sf(n))*(1-n.effort**2))*(1-.88*n.wing),r=Math.min(1,.73*n.coil+.67*ml(n.turn)),o=Math.tanh((n.pitch-n.tailPitch)*3)*n.trunk,a=(6.3*r+2.35*o)*(.39+.61*e.flex);function l(c){let h=Math.max(0,(6-c)/19);return h*h*(a+1.86*e.flex*s*g1(t-2.25*h))}return{offset:l,push:s,bend:r,g:e}}var Nn=(n,e,t)=>Math.min(t,Math.max(e,n)),{sin:gl,cos:xl,abs:v1,random:rf,hypot:F3}=Math,It=class{constructor(e,t,i,s){this.k=e;this.x=t;this.y=i;this.dir=s;this.trunk=this.tipFace=this.tailFace=this.face=s,this.vx=cs(Ne(e))?0:s*32}k;x;y;dir;density=1;bed=Math.random();feeding;chomp=0;vx=0;vy=0;face=1;beat=rf()*6;clock=rf()*8;fear=0;air=!1;next=2.2;launch=!1;recovery=0;pitch=0;tailFace=1;wing=0;effort=0;caughtTime=0;pulse=0;turn=0;coil=0;trunk=1;tipFace=1;tailPitch=0;finBeat=this.beat*1.3;pose(e){x1(this,e)}capture(){this.trapped=!0,this.launch=!1,this.caughtTime=0,this.dir=this.face>=0?1:-1}trapped=!1;size=.84+rf()*.3;update(e,t,i,s){if(this.clock+=e,this.fear=Math.max(0,this.fear-e*1.4),this.trapped){this.caughtTime+=e;let p=this.caughtTime;this.pulse=Math.min(1,p*18)*Math.exp(-p*1.35)*(.35+.65*Math.pow(xl(p*10/this.size),2)),this.vx*=Math.exp(-e*7),this.vy*=Math.exp(-e*7),this.pose(e);return}if(this.recovery=Math.max(0,this.recovery-e),this.air){this.vy+=386*e,this.y+=this.vy*e,this.x+=this.vx*e,this.y>=106&&(this.air=!1,this.recovery=.72,s(this.x,106)),this.pose(e);return}let r=Ne(this.k),o=ft[r],a=r===4&&i,l=i?106:135,c=i?594:330;a&&(this.next-=e),this.x<58+Math.max(0,-this.vx)*.16&&(this.dir=1),this.x>347-Math.max(0,this.vx)*.16&&(this.dir=-1),a&&this.next<0&&!this.fear&&v1(this.vx)>20&&this.dir*this.vx>0&&(this.dir===1?this.x>101&&this.x<199:this.x<304&&this.x>206)&&(this.launch=!0);let h=this.clock,d=gr(this.k),u=!i&&t.length>5;this.density+=(Math.max(.67,1-.052*Math.max(0,t.length-5))-this.density)*(1-Math.exp(-4*e))*(i?0:1);let f=sf(this)-1+d.coast*.625,m=this.dir*(o.speed*(1+f*.86)+5*xl(h*.78)),x=d.lift*(25*gl(h*d.cycle*.64)+16*xl(h*.8));for(let p of t){if(p===this||p.trapped||p.air)continue;let b=this.x-p.x,y=this.y-p.y,v=F3(b,y*(u?1.55:1))||1;u&&v<75?(m+=b/v*(75-v)*1.85,x+=y/v*(75-v)*3.1):v<51?(m+=b/v*(51-v)*2,x+=y/v*(51-v)*2):!u&&v<130&&Ne(p.k)===r&&(x+=p.vy*.2-y*.25,m-=b*.18)}i&&(x+=(o.lane-this.y)*.58),r===7&&(m*=.65+.32*gl(h*2),x*=.7),r===10&&(x*=.56),r===11&&(x+=25*gl(h*2.9)),r===9&&(x+=20*gl(h*1.6)),a&&(x=(163-this.y)*1.8+x*.35),this.launch?(m=125*this.dir,x=-183):(this.y<l+44&&(x+=(l+44-this.y)*3),this.y>c-38&&(x-=(this.y-c+38)*3)),this.feeding&&(m=this.feeding.x,x=this.feeding.y,v1(m)>8&&(this.dir=Math.sign(m))),r>=12&&({dx:m,dy:x}=m1(this,r,m,x,i));let g=1-Math.exp(-e*(this.feeding||this.launch?7:this.recovery>.5?6:this.fear?3:4));this.vx+=(m-this.vx)*g,this.vy+=(x-this.vy)*g,this.x=Nn(this.x+this.vx*e,26,379),this.y=Nn(this.y+this.vy*e,l,c),this.launch&&this.y<=106&&(this.launch=!1,this.air=!0,this.next=6+rf()*4,s(this.x,106)),this.pose(e)}flee(e,t){this.launch=!1;let i=Math.atan2(this.y-t,this.x-e);this.dir=xl(i)>0?1:-1,this.vx=xl(i)*182,this.vy=gl(i)*150,this.fear=1}};var of=class{constructor(e){this.g=e}g;age=0;page=0;swapPage=0;tank=-1;screen="card";fish;first=!1;record=!1;get prize(){return this.g.save.pending}get rare(){return(this.prize?.id??0)>=Xe}get special(){return this.rare||(this.prize?.species??0)>=350}get flip(){return this.special?1.68:1.25}get done(){return this.flip+(this.rare?1.58:1.12)}get ready(){return this.age>=this.done}start(e){let t=this.g.save;this.age=0,this.page=0,this.swapPage=0,this.tank=-1,this.screen="card",this.fish=new It(e.id,0,0,1),this.fish.size=1,this.first=!t.stock[e.id]&&!t.best?.[e.id],this.record=e.score>(t.best?.[e.id]?.score??0),t.pending||this.g.journal.record("catch",[e.id]),t.pending=e,t.best??=ot.map(()=>null),this.record&&(t.best[e.id]=e),this.g.persist()}resume(){this.prize&&(this.g.goFishing(this.prize.zone??0),this.g.fishing.duel.change("landed"),this.g.fishing.duel.age=1,this.g.fishing.duel.progress=1,this.start(this.prize))}tick(e){let t=this.g.fishing.duel;t.phase==="landed"&&(this.prize||this.start(u1(t)),this.age+=e)}get report(){let e=this.prize;return e?{screen:this.screen,age:this.age,ready:this.ready,page:this.screen==="swap"?this.swapPage:this.page,tank:this.tank,...this.age>=this.flip?{...e,name:ot[e.id],rank:mr[zi(e.score)],first:this.first,record:this.record}:{}}:null}back(){this.screen==="swap"?this.screen="tanks":this.screen="card"}down(e,t,i){let s=this.prize;if(!s)return;if(!this.ready){this.age>.72&&(this.age=this.done);return}let r=this.g;if(this.screen==="card"){t>=597&&t<=663&&(e>=29&&e<=148&&(this.screen="confirm"),e>=157&&e<=376&&(this.screen="tanks"));return}if(t>=606&&t<=672&&e>=35&&e<=151){this.back();return}if(this.screen==="confirm"){t>=606&&t<=672&&e>=166&&e<=370&&(delete r.save.pending,this.fish=void 0,r.persist(),r.fishing.duel.released=s.id,r.fishing.duel.change("release"),r.fishing.hud=!0);return}if(this.screen==="swap"&&t>=540&&t<=592){this.swapPage=Math.max(0,Math.min(Math.floor((r.exhibits.list[this.tank].residents.length-1)/5),this.swapPage+(e<146?-1:e>258?1:0)));return}if(this.screen==="tanks"){if(t>=606&&t<=672&&e>=166&&e<=370)return this.keep(-1,-1,i);if(t>=540&&t<=592){this.page=Math.min(Math.floor((r.hall.tanks.length-1)/5),Math.max(0,this.page+(e<146?-1:e>258?1:0)));return}}let o=Math.floor((t-193)/67);if(o<0||o>=5||e<36||e>369||t-193-67*o>58)return;if(this.screen==="swap"){let l=this.swapPage*5+o;l<r.exhibits.list[this.tank].residents.length&&this.keep(this.tank,l,i);return}let a=this.page*5+o;r.hall.tanks[a]&&(this.swapPage=0,this.tank=a,r.exhibits.list[a].residents.length>=r.hall.capacity(a)?this.screen="swap":this.keep(a,-1,i))}keep(e,t,i){let s=this.g,r=this.prize;r&&(e>=0&&!s.exhibits.receive(e,r.id,t,r.score,r)||(e<0&&(pl(s.save,r.id,"\u9493\u83B7",{prize:r}),s.exhibits.storeScore(r.id,r.score)),s.save.stock[r.id]++,delete s.save.pending,this.fish=void 0,s.persist(),s.fishing.open=!1,s.ping(784),e>=0?i(e):s.note(ot[r.id]+" \u5DF2\u8FDB\u5165\u6682\u517B\u7BB1")))}};var Vd=n=>ra[Ne(n)]>=350,bl=n=>Vd(n)||Xt(n)>=2,af=.2,_1=ra.map(n=>n>=350?1:n>=280?3:6),N3=_1.reduce((n,e)=>n+e,0);function Gd(n){let e=n.reduce((t,i)=>t+Xt(i),0);return[880-30*e,90+20*e,24+8*e,6+2*e]}function y1(n,e){let t=n.findIndex(i=>(e-=i)<0);return t<0?n.length-1:t}function M1(n,e=Math.random){let t=e(),i=t<af?Ne(n[t<af/2?0:1]):y1(_1,(t-af)*N3/(1-af)),s=y1(Gd(n),e()*1e3),r=n.some(a=>Ne(a)===i),o=n.some(a=>Xt(a)===s);return{id:i+s*Xe,origin:(r?"\u4EB2\u7F18\u7269\u79CD":"\u968F\u673A\u7269\u79CD")+" \xB7 "+(o?"\u540C\u6E90\u82B1\u8272":"\u65B0\u82B1\u8272")}}var vl=n=>20+4*n+1.55,w1=["\u914D\u5BF9","\u4EA7\u5375","\u5B75\u5316","\u7834\u58F3","\u6210\u957F","\u6210\u5E74"];function fs(n){return[4,10,20,32,68].filter(e=>n>=e).length}function St(n){let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)}var lf=class{constructor(e){this.g=e;let t=e.save;t.hatched??=0,this.ids=this.brood?.parentUids?.slice()??this.visible.slice(0,2).map(i=>i.uid),this.brood&&this.advance(0)}g;open=!1;page=0;slot=0;ids=[];replay=-1;get brood(){return this.g.save.brood}get visible(){let e=this.g.save.individuals??[],t=Math.max(0,e.length-this.page*6);return e.slice(Math.max(0,t-6),t).reverse()}get pages(){return Math.max(1,Math.ceil((this.g.save.individuals?.length??0)/6))}get pair(){return this.brood?.parents??this.ids.map(e=>this.g.save.individuals.find(t=>t.uid===e).kind)}get valid(){return this.ids.length===2&&this.ids[0]!==this.ids[1]&&this.ids.every(e=>this.g.save.individuals?.some(t=>t.uid===e))}get time(){return this.replay>=0?this.replay:this.brood?.shown??0}get ready(){return this.brood?.elapsed===68&&this.time===68&&this.replay<0}get report(){let e=this.time;return{pair:this.pair,ids:this.brood?this.brood.parentUids:this.ids,slot:this.slot,page:this.page,valid:this.valid,time:e,elapsed:this.brood?.elapsed,replay:this.replay,ready:this.ready,children:this.brood?.children.map((t,i)=>e>=vl(i)?t.id:null)}}pick(e){if(!(this.brood||!this.g.save.individuals?.some(t=>t.uid===e))){if(this.ids[1-this.slot]===e){this.ids.reverse(),this.slot=1-this.slot;return}this.ids[this.slot]=e,this.slot=1-this.slot,this.g.ping(460)}}start(){if(this.brood||!this.valid)return;let e=this.pair;this.g.until=0,this.g.save.brood={parents:e,parentUids:this.ids.slice(),children:Array.from({length:3},()=>M1(e)),started:Date.now(),elapsed:0,shown:0},this.g.persist(),this.g.ping(490)}advance(e){let t=this.brood;if(!t||t.elapsed>=68&&t.shown===68&&this.replay<0)return;let i=this.time,s=fs(t.elapsed);t.elapsed=Math.min(68,Math.max((Date.now()-t.started)/1e3,t.elapsed+e));let r=t.shown??Math.min(t.elapsed,20);t.elapsed<=20||r>=32?t.shown=t.elapsed:t.shown=Math.min(t.elapsed,Math.max(20,r)+(this.open?Math.min(e,Math.max(0,t.elapsed-20)):0)),this.replay>=0&&(this.replay+=e*(i<20?2.5:i<32?1:4),this.replay>=68&&(this.replay=-1)),t.shown>=32&&(t.shown=t.elapsed);let o=this.time;this.open&&e>0&&(fs(i)!==fs(o)&&this.g.ping(280+fs(o)*70),i<32&&o>=20&&t.children.forEach((a,l)=>{(bl(a.id)?[523,659,784,1047,1319]:[440,660]).forEach((h,d)=>{let u=vl(l)+d*.135;i<u&&o>=u&&this.g.ping(h)})})),(s!==fs(t.elapsed)||fs(i)!==fs(o))&&this.g.persist()}close(){this.open=!1,this.replay=-1,this.g.until=0,this.brood&&this.g.persist()}collect(){let e=this.brood;if(!(!e||!this.ready)){for(let t of e.children)this.g.save.stock[t.id]++,pl(this.g.save,t.id,"\u7E41\u80B2",{parents:e.parents,parentUids:e.parentUids,origin:t.origin});this.g.save.hatched+=e.children.length,this.g.journal.record("breed",e.children.map(t=>t.id)),this.g.save.brood=void 0,this.g.exhibits.page=Math.floor(e.children[0].id/6),this.page=this.slot=0,this.close(),this.g.persist(),this.g.ping(680),this.g.note("3 \u53EA\u65B0\u4F19\u4F34\u5DF2\u5165\u6682\u517B\u7BB1\uFF0C\u56FE\u9274\u5DF2\u66F4\u65B0")}}down(e,t){if(e<0||e>1100)return;if(t>=28&&t<92&&e<160)return this.close();let i=this.brood;if(i){if(t<603||t>678)return;if(this.replay>=0){e>=735&&(this.replay=-1);return}this.ready?e>=735?this.collect():e>=488&&e<715&&(this.replay=0):e>=735&&(this.time>=20&&this.time<32&&i.elapsed>=32?(i.shown=i.elapsed,this.g.persist()):this.close());return}if(e<536){t>=152&&t<410&&(this.slot=e<268?0:1),t>=575&&t<=651&&e>=22&&e<=510&&this.start();return}if(t>=172&&t<568){let s=Math.floor((t-172)/132)*2+(e>=815?1:0),r=this.visible[s];r&&this.pick(r.uid)}else t>=583&&t<=650&&(e<699&&(this.page=Math.max(0,this.page-1)),e>=932&&(this.page=Math.min(this.pages-1,this.page+1)))}};var xt={width:1280,rotated:!1};function S1(n,e){let t=n.getBoundingClientRect(),i=(e.clientX-t.left)/t.width,s=(e.clientY-t.top)/t.height;return xt.rotated?{x:s*xt.width,y:(1-i)*720}:{x:i*xt.width,y:s*720}}var cf=class{open=!1;filter=0;page=0;row=0;items=[];slots=new Map;model=new It(0,0,0,1);get selected(){return this.items[this.page*6+this.row]}get pages(){return Math.max(1,Math.ceil(this.items.length/6))}show(e,t=0){this.open=!0,this.filter=t,this.slots=nf(e.save),this.items=(e.save.individuals??[]).filter(i=>t===0||(t===1?Ne(i.kind)===e.atlas.index:this.slots.has(i.uid)===(t===2))).reverse(),this.select(0,0)}select(e,t){this.page=e,this.row=t,this.selected&&(this.model=new It(this.selected.kind,0,0,1),this.model.size=1)}down(e,t,i){let s=t-xt.width/2+540;if(!(s<0||s>1080)){if(i>=38&&i<103&&s<170){this.open=!1;return}if(s<526){s>=24&&s<=510&&i>588&&i<657&&this.selected&&(e.atlas.morph=Xt(this.selected.kind),e.atlas.select(Ne(this.selected.kind)),this.open=!1);return}if(i>=118&&i<176){let r=Math.floor((s-536)/129);r>=0&&r<4&&(r!==1||e.atlas.index!==Xe)&&this.show(e,r)}else if(i>=188&&i<596){let r=Math.floor((i-188)/68);this.items[this.page*6+r]&&this.select(this.page,r)}else i>=599&&i<658&&(s<683&&this.page>0&&this.select(this.page-1,0),s>910&&this.page+1<this.pages&&this.select(this.page+1,0))}}};var de="#101e40",J="#fff6ce",Le="#ffb942";function W(n,e,t,i,s,r){n.fillStyle=r,n.fillRect(e,t,i,s)}function re(n,e,t,i,s,r,o=2){W(n,e+o,t,i-2*o,s,r),W(n,e,t+o,o,s-2*o,r),W(n,e+i-o,t+o,o,s-2*o,r)}function T1(n,e){n.beginPath();for(let t=0;t<e.length;t+=2)n.lineTo(e[t],e[t+1])}function st(n,e,t,i=0){T1(n,t),n.closePath(),n.fillStyle=e,n.fill(),i&&(n.strokeStyle=de,n.lineWidth=i,n.lineJoin="round",n.stroke())}function De(n,e,t,...i){T1(n,i),n.strokeStyle=e,n.lineWidth=t,n.lineJoin="round",n.stroke()}function Re(n,e,t,i,s){n.fillStyle=s;for(let r=-Math.floor(i);r<=i;r++){let o=Math.round(Math.sqrt(i*i-r*r));n.fillRect(e-o,t+r,o*2+1,1)}}function qe(n,e,t,i,s){let r=n.createRadialGradient(e,t,0,e,t,i);r.addColorStop(0,s),r.addColorStop(1,s.slice(0,7)+"00"),n.fillStyle=r,n.fillRect(e-i,t-i,2*i,2*i)}function ee(n,e,t,i,s,r){n.fillStyle=r,n.textBaseline="middle",n.textAlign="center",n.font="bold "+s+'px "Microsoft YaHei",sans-serif',n.fillText(e,t,i)}var{sin:Ai,cos:hf,abs:aa,round:Ci,PI:ff}=Math,xr=152,la=170,ca=xr/2,ha=157;function A1(){let n=document.createElement("canvas");return n.width=xr,n.height=la,n.getContext("2d")}function Wd(n){return()=>(n=n*16807%2147483647)/2147483647}function Ei(n,e,t){n.fillStyle=e,n.beginPath();for(let i=0;i<t.length;i+=2)n.lineTo(t[i],t[i+1]);n.closePath(),n.fill()}function us(n,e,t,i,s,r){n.fillStyle=r,n.fillRect(Ci(e),Ci(t),i,s)}function eo(n,e,t,i,s,r,o){let a=Wd(o+342),l=r?["#492e54","#793951","#a45959","#cc795a","#e89a61","#ffcb80","#fff2bd"]:["#0a234b","#143663","#205083","#326ba0","#4a95b4","#77cbd3","#c3f8df"];if(n.save(),n.translate(e,t),r)for(let c=0;c<s;c++){let h=c/s,d=i*Math.sqrt(1-(2*h-1)**2),u=-d+.18*i*h;for(let f=0;f<=2*d;f++){let m=f/(d*2||1),x=h-.22*m+.07*Ai(m*4+o)+.025*Ai(f*.52),g=x<.02?0:x<.14?1:x<.35?2:x<.54?3:x<.72?4:5,p=Ai(x*32+m*3)>.92&&m<.76&&h>.25;us(n,u+f,-c,1,1,l[f<1||f>d*2-1?0:Math.min(6,g+(p||a()>.984?1:0))])}}else{n.scale(i/30,s/48);let c=a()*9-5,h=a()*9-5;Ei(n,l[0],[-31,-6,-26,-31,-13,-46,6+c,-48,23,-36,31,-12,25,0,-22,1]),Ei(n,l[1],[-28,-6,-24,-31,7,-45,22,-35,29,-13,22,-3,-18,-2]),Ei(n,l[2],[3,-40,21,-34,18,-20,25,-10,8,-6,-2,-17]),Ei(n,l[3],[-28,-7,-24,-30,-13,-44,6+c,-44,10,-33,-1,-19,-6,-20,-13,-6]),Ei(n,l[4],[-24,-29,-13,-44,6+c,-46,17,-36,4,-33,-7,-25,-11,-13,-20,-12]),Ei(n,l[5],[-24,-30,-12,-45,6+c,-46,14,-39,-1,-39,-13,-34]),Ei(n,l[6],[-19,-36,-11,-45,5+c,-46,-8,-42]),Ei(n,l[1],[h,-40,-7,-30,-3,-27,-13,-16,-6,-27,-9,-30]),Ei(n,l[0],[23,-29,15,-22,19,-14,10,-8,17,-15,12,-23]),Ei(n,l[4],[12,-22,16,-15,9,-10,13,-16]);for(let d=0;d<47;d++){let u=a()*36-19,f=-a()*23-9;us(n,u,f,1+~~(a()*3),1,a()>.6?"#b2fcff64":"#00174669")}if(i>14)for(let d=0;d<36;d++){let u=a()*25-18,f=-41+aa(u+6)*.47+a()*3;us(n,u,f,3,3,"#0b5e71"),us(n,u,f-1,2,2,d%3?"#3bc58e":"#a2e984")}}n.restore()}function O3(n,e){let t=Wd(e?783:351),i=e?["#27184e","#562479","#922db7","#ca50ed","#f293ff","#ffdbfd","#fff8cf"]:["#521840","#922245","#d82d46","#ff5552","#ff9160","#ffcd88","#fff6c9"],s=n.createImageData(xr,la),r=new Uint32Array(s.data.buffer),o=new Float32Array(xr*la),a=i.map(h=>4278190080|parseInt(h.slice(5)+h.slice(3,5)+h.slice(1,3),16));function l(h,d,u,f,m=!1){let x=Math.ceil(u+1);for(let g=-x;g<=x;g++)for(let p=-x;p<=x;p++){let b=Ci(h)+ca+p,y=Ci(d)+ha+g;if(b<0||b>=xr||y<0||y>=la)continue;let v=b+y*xr,_=b-ca-h,S=y-ha-d,E=_*_+S*S;if(E>(u+.86)**2)continue;let T=Math.sqrt(Math.max(0,u*u-E)),M=3+f*12+T+(m?1:0);if(o[v]>M)continue;o[v]=M;let w=(T*.73-_*.55-S*.66)/u,A=w<-.1?0:w<.31?1:w<.65?2:w<.92?3:4,P=T===0?0:m?S<-.48?6:S<.8?5:4:Math.min(5,A+(f===0?-1:f-1));r[v]=a[Math.max(0,P)]}}function c(h,d,u,f,m,x){let g=(t()-.5)*.88,p=t()>.5?1:-1,b=h,y=d,v=Math.ceil(u);for(let _=0;_<v;_++){let S=_/v,E=Math.max(-1.33,Math.min(1.33,f+g*S+.16*Ai(S*5+m)));h+=Ai(E),d-=hf(E);let T=(e?1.14:1.51)*(1.51+m*.99-.55*S);l(h,d,T,x),m>0&&_%9===5&&l(h-T*.51,d-1,1.1,x,!0),_===Ci(v*.53)&&(b=h,y=d)}if(m===0){l(h,d,e?1.94:2.54,x,!0);return}c(b,y,u*(.62+t()*.28),f*.55+p*(.55+t()*.6),m-1,x),c(h,d,u*(.67+t()*.22),f*.81+g*.7-p*.23,m-1,x),m===1&&t()>.34&&c(h,d,u*.62,f*.36-p*.72,0,x)}for(let h=-2;h<=2;h++)c(h*3,-2,(e?29:32)-aa(h)*3.2,h*(e?.54:.43),e?4:3,0);for(let h=-2;h<=2;h++)c(h*4,-2,23-aa(h)*2,h*.55+(t()-.5)*.22,3,1);for(let h=-1;h<=1;h++)c(h*6,0,16,h*.94,2,2);n.putImageData(s,0,0),eo(n,-12,3,16,10,!1,311),eo(n,9,4,18,8,!1,485);for(let h=0;h<5;h++){let d=[-22,-16,-11,12,17][h]*(e?-1:1),u=-[9,17,11,8,13][h],f=d*.24;n.save(),n.translate(d,0),Ei(n,e?"#672c98":"#b24431",[-3,1,f-4,u,f+4,u,3,1]),Ei(n,e?"#c557e3":"#ff8937",[-2,0,f-3,u,f+1,u,1,0]),us(n,f-4,u,8,3,e?"#ffa5ff":"#ffdb78"),us(n,f-2,u,5,2,e?"#632280":"#963127"),us(n,f-3,u,2,1,"#fff0aa"),n.restore()}eo(n,-3,5,12,6,!1,371)}var E1=new Map;function B3(n){let e=E1.get(n);if(e)return e;let t=A1();t.translate(ca,ha),(n===0||n===3)&&O3(t,n===3),(n===2||n===5)&&(eo(t,9,1,32,n===2?53:35,n===5,862),eo(t,-22,3,22,n===2?31:23,n===5,772),eo(t,32,4,18,n===2?19:16,n===5,223),eo(t,-5,5,11,10,n===5,517));let i=Wd(456+n);for(let s=0;s<15;s++){let r=(i()-.5)*(n%3===2?91:53),o=1+Ci(i()*6),a=1+Ci(i()*4);us(t,r-a,o,2*a,2,"#10345891"),us(t,r-a+1,o-1,a*2-1,2,s%3?"#376f88":"#ae8066"),us(t,r-a+1,o-1,a,1,s%3?"#84d9cd":"#ffdda2")}return E1.set(n,t.canvas),t.canvas}var _l=A1(),yl=_l.canvas.width=xr*2,C1=_l.canvas.height=la*2,R1=_l.createImageData(yl,C1),Hd=new Uint32Array(R1.data.buffer),z3=[["062b4b","064558","04615d","008463","00ac6d","37cd73","7de764","bbfa71","efffae"],["092455","083a68","065b7e","007d91","009f9a","0bc4aa","38e7ba","8dffcc","dbfff4"]].map(n=>n.map(e=>4278190080|parseInt(e.slice(4)+e.slice(2,4)+e.slice(0,2),16)));function V3(n,e,t){Hd.fill(0);let i=n===4,s=z3[i?1:0],r=e*1.46+t,o=i?9:15;for(let a=0;a<o;a++){let l=a%2?1:-1,c=a>>1,h=Ai(a*37.15),d=l*(.5+.5*h),u=Ci((i?143:139)-c*(i?14:10)-aa(d)*16+9*hf(a*7)),f=l*(8+c*(i?6:4)+h*7),m=a<4?0:a<9?1:2,x=a*2.9;for(let g=0;g<2*u;g++){let p=g/(2*u),b=2*ha-g,y=Ai(r-1.72*p+a*.13)+.34*Ai(e*2.26+t*.56-3*p+x),v=Ci(2*(ca+l*(c*1.6+1)+f*p**1.74+p*(u*.103*y+(i?4:7)*Ai(g*.0435+x+r*.47)))),_=hf(g*.042+x+.69*y),S=i?2:Math.max(1,Ci((4.6+6.3*aa(_))*Ai(ff*(.07+.93*p))**.64)),E=m+Math.floor(p*1.95);if(i&&g>8&&(g+a*7)%17===0){let T=(g+a*7)%34===0?1:-1,M=(24+7*hf(g*.03+x))*Math.min(1,(1-p)*6);for(let w=0;w<=M;w++){let A=w/M,P=v+T*w;if(P<0||P>=yl)continue;let I=b-Ci(w*(.93+.21*y+.23*T*_)-4*Ai(ff*A)),F=Ci(5.4*Ai(A*ff)**.71);for(let k=-F;k<=F;k++){if(I+k<0||I+k>=C1)continue;let O=k===-F?5:k===0?4:k===F?0:k<0?3:2;Hd[(I+k)*yl+P]=s[E+O]}}}for(let T=-S;T<=S;T++){if(v+T<0||v+T>=yl)continue;let M=T/S,w=i?T===-2?4:T===0?3:1:T===S?0:T===-S?4:aa(M+.27*_)<.1?5:M<-.56?4:M<0?3:M<.58?2:1;Hd[b*yl+v+T]=s[E+w]}}}return _l.putImageData(R1,0,0),_l.canvas}function Ft(n,e,t,i,s,r,o=0){n.save(),n.translate(t,i),n.scale(s,s),n.imageSmoothingEnabled=!1;let a=e%3===2?47:34;for(let l=0;l<3;l++)n.fillStyle=["#083f701e","#09336134","#0a274969"][l],n.beginPath(),n.ellipse(8-l*3,3,a*(1.37-l*.33),9-l*2,0,0,2*ff),n.fill();e%3===1&&n.drawImage(V3(e,r,o),-ca,-ha,xr,la),n.drawImage(B3(e),-ca,-ha),n.restore()}var{sin:_n,cos:I1,abs:ds,floor:ps,round:$t,sqrt:Xd,max:P1}=Math;function fa(n,e,t,i){let s=n.createLinearGradient(0,e,0,e+t);i.forEach((r,o)=>s.addColorStop(o/(i.length-1),r)),n.fillStyle=s,n.fillRect(-n.canvas.width,e,3*n.canvas.width,t)}function uf(n){return()=>(n=n*16807%2147483647)/2147483647}function G3(n,e){let t=uf(653);fa(n,0,181,["#5238ae","#b768d3","#ff8d9c","#ffcf87","#ffeaa6"]);for(let i=0;i<52+e/4;i++){let s=ps(t()*(452+e*2))-24-e,r=ps(53+t()*105),o=ps(t()*56)+10;W(n,s,r,o,1,t()>.5?"#ffead59e":"#e36fa695")}for(let i=0;i<270;i++){let r=i-132,o=$t(197-Xd(18769-r*r));["#ff515b","#ffad41","#fff988","#6effb5","#60ddff","#9786ff","#f1a4ff"].forEach((a,l)=>{n.globalAlpha=.79*Math.min(1,(245-i)/42+.01),!(i>245)&&W(n,i,o+l*3,1,3,a)})}n.globalAlpha=1;for(let i=0;i<39+e/5;i++){let s=$t(t()*(460+e*2))-36-e,r=$t(t()*39)+110,o=$t(6+t()*18);if(!(ds(s-246)<42)){for(let a=0;a<5;a++){let l=s+a*9,c=$t(o*(.4+t()*.62));for(let h=0;h<c;h+=2){let d=ps(Xd(c*c-h*h));W(n,l-d,r-h,2*d+1,2,h>c-4?"#fff2bf":h>c*.6?"#ffcb9e":h>c*.25?"#fc97a1":"#dc7ca7")}}W(n,s-o,r+2,o*2+49,2,"#ffba9a")}}qe(n,246,137,72,"#fff697de"),Re(n,246,137,23,"#fff4ad"),Re(n,246,136,21,"#fffbd5");for(let i=0;i<4;i++)W(n,209+i*5,145+i*4,63,1,"#ffaf72bb");for(let i=-e;i<405+e;i+=2){let s=P1(1,10+9*_n(i*.047)+3*I1(i*.173)+2*t()-P1(0,28-ds(i-246)));W(n,i,181-ps(s),2,s,"#d97696")}for(let i=-100;i<115;i++){let s=$t(126+ds(i-30)*.49+3*_n(i*.14)+t()*2),r=ds(i-56)<22?$t(33*Xd(1-((i-56)/22)**2)):0;for(let o=s;o<181-r;o++){let a=_n(o*.74+i*.15)+_n(i*.18+o*.06)+t()*.55;W(n,i,o,1,1,o<s+2?"#ffc385":o<s+6?"#bf587d":a>1.65?"#985179":a>.5?"#763969":"#4b3268")}}for(let i=323;i<416;i++){let s=$t(150+ds(i-367)*.67+_n(i*.46)*3+t()*3);s>180||(W(n,i,s,1,181-s,"#5c3569"),W(n,i,s,1,5,"#b65272"),W(n,i,s,1,2,"#ffb668"))}for(let i=0;i<15;i++){let s=338+ps(t()*64);Re(n,s,$t(149+ds(s-367)*.67),ps(2+t()*6),"#7d376b")}st(n,"#ffe9b6",[352,156,357,111,367,111,372,156],2);for(let i=0;i<3;i++){let s=356-i*1.4;W(n,s,116+14*i,12+i*2.8,7,"#eb4a52"),W(n,s+9+i*2.8,116+14*i,3,14,"#73305a96"),W(n,359,124+14*i,3,4,"#412552")}W(n,351,109,22,4,"#402553"),W(n,355,98,14,11,"#4a2955"),W(n,357,99,10,9,"#fffab4"),st(n,"#b73751",[351,98,361,89,372,98],1.5),W(n,361,85,1,7,"#4e3057");for(let i=0;i<3;i++)W(n,352+i*7,108,1,4,"#f8dcc4"),W(n,373+i*6,141,4,1,"#ffbb57");for(let i=0;i<18;i++){let s=$t(341+t()*64),r=$t(145+ds(s-366)*.7);for(let o=0;o<3;o++){let a=2+t()*4;Re(n,s+o*2,r-o,a,["#452658","#90386e","#da5773"][o]),W(n,s+o*2-1,r-o-a,3,1,"#ffb469")}}qe(n,362,104,18,"#ffe17fa9"),W(n,372,140,19,16,"#ffce91"),st(n,"#e54952",[369,141,380,132,394,141],2),W(n,377,146,5,10,"#73345d")}function H3(n,e){let t=uf(719);fa(n,0,181,["#0c153d","#1f3470","#156791","#48aaa5","#9fedc2"]);for(let i=-e;i<405+e;i++){let s=74+19*_n(i*.021)+9*_n(i*.045)+3*I1(i*.1),r=44+12*_n(i*.05)+t()*12;for(let o=0;o<r;o+=2)n.globalAlpha=(1-o/r)**2*(.26+.18*_n(i*.034)),W(n,i,$t(s-o),1,2,o<5?"#5bffd7":"#46e7cd")}n.globalAlpha=1;for(let i=0;i<141+e/2;i++){let s=ps(t()*(405+e*2))-e,r=ps(t()*131);W(n,s,r,1,1,"#ddffff"),i%13===0&&(W(n,s-2,r,5,1,J),W(n,s,r-2,1,5,J))}qe(n,246,97,65,"#b6fffdb0"),Re(n,246,97,20,"#bcf9ee"),Re(n,246,96,18,"#fcffde");for(let i=0;i<9;i++)Re(n,246+$t(t()*21)-10,97+$t(t()*20)-10,1+i%3,"#dff5da");for(let i=0;i<3;i++)for(let s=-e;s<405+e;s+=2){let r=$t(11+Math.min(283,ds(s-212))*(.31-i*.055)+19*_n(s*.035+i*4)+6*_n(s*.11)+t()*3-i*8);r<=0||(W(n,s,181-r,2,r,["#40769a","#235878","#143e59"][i]),!i&&r>68&&W(n,s,181-r,2,(r-64)*(.21+t()*.56),"#bddcf1"))}for(let i=0;i<3;i++)for(let s=-e;s<405+e;s+=3){let r=Math.min(170,ds(s-214)-68);if(r<0)continue;let o=$t(180-r*(.29-.11*i)+_n(s*.06)*4),a=$t((10+t()*29)*(r/130+.12)),l=["#19516a","#0a374e","#082a40"][i];W(n,s,o,4,182-o,l);for(let c=0;c<a;c+=2){let h=$t((c+2)*.16+_n(c)*1.5);W(n,s-h,o-a+c,2*h+1,3,l),t()>.52&&W(n,s+h,o-a+c,2,1,"#359689")}}for(let i=0;i<6;i++){let s=312+i*16,r=169+$t(3*_n(i));W(n,s,r,13,9,"#1c2b4a"),st(n,"#213952",[s-2,r,s+6,r-7,s+15,r]),W(n,s+2,r+2,3,4,"#ffd475"),W(n,s+8,r+2,2,3,"#ff9d40"),qe(n,s+5,r+4,12,"#ffcb614f")}}var qd=[];function ua(n,e=405){let t=(e-405)/2,i=n+(e===405?0:3);if(qd[i]?.width!==e){let s=document.createElement("canvas");s.width=e,s.height=268;let r=s.getContext("2d");r.translate(t,0),n===1?G3(r,t):H3(r,t),fa(r,181,87,n===1?["#ef7999","#b25292","#844694","#533f9c","#207dc7"]:["#226886","#13355a","#124565","#08616e"]),qd[i]=s}return qd[i]}function df(n,e,t){let i=t===2;if(i){for(let s=0;s<40;s++){let r=314+s%6*16+_n(e*1.5+s)*2,o=182+s%7*2;W(n,r,o,3,1,"#ffda757a")}for(let s=0;s<46;s++){let r=s*127%405,o=s*73%128;n.globalAlpha=.5+.5*_n(s+e*2),W(n,r-1,o,3,1,J),W(n,r,o-1,1,3,J)}n.globalAlpha=1}else n.save(),n.translate(362,104),n.scale(.38+.62*ds(_n(e*.52)),1),st(n,"#fff9c22c",[0,0,-171,-14,-175,9]),n.restore();for(let s=0;s<116;s++){let r=$t(246+_n(s*2.2+e*.55)*(6+s*.33)),o=182+ps((s*11.31+e*3)%83);W(n,r,o,$t(1+s*.1),1,i?"#c5fedea8":"#ffb953dc"),s%3===0&&W(n,r+3,o,5,1,J)}}var{sin:an,cos:TE,abs:L1,round:Mn,floor:W3}=Math,Yd=[];function jd(n,e=405){if(Yd[n]?.width===e)return Yd[n];let t=document.createElement("canvas");t.width=e,t.height=458;let i=t.getContext("2d"),s=uf(5384),r=n===2;fa(i,0,458,r?["#2ee0b1","#118386","#095869","#063f51","#092e40","#085a65"]:["#ff989e","#9b69c3","#504399","#272869","#352066","#4f4688"]),qe(i,259,0,244,r?"#7fffd278":"#ffdcbd7a");for(let o=0;o<3;o++)for(let a=0;a<e;a+=2){let l=L1(a-e*.53)/(e*.51),c=Mn(99+125*l+20*an(a*.043+4*o)+6*an(a*.17)+s()*12-31*o);if(W(i,a,458-c,2,c,(r?"#002c3f":"#1c1154")+["40","62","a4"][o]),r&&s()<.15){let h=Mn(38+s()*175);for(let d=0;d<h;d+=3){let u=Mn(2+1.2*an(d*.19));W(i,Mn(a+8*an(d*.044+a)),458-c-d,u,4,"#0534405a")}}}for(let o=334;o<458;o++){let a=o-334,l=e/2+20*an(a*.072),c=12+.87*a+9*an(o*.18)+s()*8;W(i,l-c,o,2*c,1,r?"#217577":"#86639d");for(let h=0;h<c*.48;h++){let d=s()*2-1;W(i,l+c*d,o,1+s()*6,1,L1(d)>.77?"#17193a66":s()<.5?"#fff0ce55":"#7cdfea4a")}}for(let o of[0,e]){let a=o?-1:1;for(let l=0;l<8;l++){let c=o+a*(l*12+W3(s()*24)),h=228+31*l+Mn(s()*26)+13*an(l*2+o);if(Ft(i,l%3===0?2:5,c,h,1+s()*.55,0),r)for(let d=0;d<26;d++){let u=c+s()*77-36,f=h-15+s()*14;Re(i,u,f,1+s()*3,s()>.6?"#3d9e68":"#186266")}else{for(let d=0;d<9;d++){let u=Mn(c+s()*80-40),f=Mn(h-s()*47),m=Mn(12+s()*23),x=[["#782651","#ed533e","#ffb258","#fff49b"],["#731263","#dd399b","#ff84a6","#ffe5b7"],["#36246a","#884cd3","#d595ff","#fbd8ff"]][(d+l)%3];for(let g=-m;g<=m;g++){let p=Mn(6*(1-(g/m)**2)+s()*2);W(i,u+g,f-p,1,p*2+5,x[0]),W(i,u+g,f-p,1,p+4,x[1]),W(i,u+g,f-p,1,p,x[2]),W(i,u+g,f+p-3,1,2,x[3]),s()>.57&&W(i,u+g,f-p,1,1,x[3])}}Ft(i,l%2?3:0,c+a*9,h-12,(l%3===0?.84:.34)+s()*.29,0)}}}if(r){let o=i.getImageData(0,0,e,458),a=o.data;for(let l=0;l<a.length;l+=4){let c=a[l],h=a[l+1],d=a[l+2];c>h&&c>d&&(a[l]=c*.16,a[l+1]=c*.45,a[l+2]=h*.42+35)}i.putImageData(o,0,0);for(let l=0;l<18;l++){let c=(l%2?e:0)+(l%2?-1:1)*(16+s()*96),h=Mn(341+s()*114);Ft(i,l%2?1:4,c,h,.45+s()*.44,0,l)}}else{fa(i,0,458,["#a9497400","#5a397304","#561f6023","#38174537"]);for(let o=0;o<10;o++)Ft(i,o%3?1:4,o%2?381-s()*57:s()*78,356+o*14,.68+s()*.5,0,o)}return Yd[n]=t}var D1=new Map;function X3(n,e,t,i){let s=e+":"+t+":"+i,r=D1.get(s);if(r)return r;let o=document.createElement("canvas");o.width=45,o.height=38;let a=o.getContext("2d");for(let l=0;l<t;l++){let c=l/t,h=Mn(5*an(c*Math.PI)**.82),d=Mn(7+c*20+i*c*c+3*an(c*5)*c),u=36-l;W(a,d-h,u,h*2+1,2,n[0]),W(a,d-h+1,u,2*h,1,n[1]),W(a,d,u,h,1,n[2]),W(a,d+h,u,1,1,n[3])}return D1.set(s,o),o}function q3(n,e,t,i,s,r){let o=r*1.85+s*.94,a=c=>Mn(e+an(o-c*6)*(2+c*10)+c*14*an(o*.61)),l=[["#093c42","#087765","#36b886","#83dea1"],["#063f50","#006359","#1e9b70","#bada6a"],["#073d49","#006e74","#26b5a6","#86e7ae"]][r%3];for(let c=0;c<i;c+=3){let h=a(c/i);if(W(n,h-1,t-c,4,5,l[0]),W(n,h,t-c,2,4,l[2]),c%15)continue;let d=c%30?1:-1,u=26+8*an(c+r),f=an(o-c*.03);n.save(),n.translate(h,t-c),n.scale(d,1),n.drawImage(X3(l,r%3,Mn(u/3)*3,Mn(8*f*d)),-7,-36),n.restore(),c%36===0&&(Re(n,h+3,t-c,2,"#a6b546"),Re(n,h+2,t-c-1,1,"#ffe78a"))}}function Y3(n,e,t){let i=67+t*57+15*an(.51*e+t),s=367+t*49+18*an(.92*e+t);n.save(),n.translate(i,s),n.scale(.72-t*.09,.72-t*.09);let r=an(e*2.9+t);qe(n,0,0,40,"#ffb2ff70");for(let o=-3;o<=3;o++)for(let a=0;a<37;a+=2)W(n,Mn(o*3+an(e*2-a*.16+o)*a*.14),a,1.6,2.4,"#ffe4f5aa");for(let o=-12;o<=2;o++){let a=Mn((15+r*2)*Math.sqrt(1-(o/13)**2));W(n,-a,o,a*2,1,o<-8?"#ffe6f6":"#ff9ad6c9");for(let l=-2;l<=2;l++)W(n,Mn(l*a*.4),o,1,1,"#ffcdf6")}for(let o=-3;o<=3;o++)Re(n,o*4,2,2,"#fff1e0");n.restore()}function pf(n,e,t,i=405){if(n.drawImage(jd(e,i),0,262,i,458),e===2){for(let s=0;s<12;s++){let r=s<6?s*15:i-(s-6)*14;q3(n,r,582+s%6*25,220+35*an(s*7)-s%6*20,t,s)}for(let s=0;s<49;s++){let r=s*61%i+7*an(t+s),o=645-(s*37+t*6)%346;n.globalAlpha=.55+.43*an(t*2+s),qe(n,r,o,9,"#8effbf87"),Re(n,r,o,1,"#c8ffae")}n.globalAlpha=1}else for(let s=0;s<3;s++)n.save(),n.translate((i-405)*(s+.5)/3,0),Y3(n,t,s),n.restore()}var{sin:Vi,cos:U1,abs:j3}=Math,mf=["#ff648f","#ffbc58","#fbff97","#42ffd0","#52cdff","#8971ff","#ee74ff"],Z3=["#ffbc47","#62deff","#ff9269","#7df3ce"];function F1(){let n=document.createElement("canvas");return n.width=192,n.height=160,n.getContext("2d")}var br,Ri;function k1(n,e,t,i,s){i<.38||(qe(n,e,t,i*2.7,s+"74"),n.fillStyle=s,n.fillRect(e-.38,t-i,.76,2*i),n.fillRect(e-i*.78,t-.38,i*1.56,.76),n.fillStyle="#ffffed",n.fillRect(e-.57,t-.57,1.14,1.14))}function J3(n,e,t,i,s){let r=e*.86+t*.48,o=Vi(r)*7;Ri??=F1(),Ri.save(),Ri.translate(96,80),Ri.scale(2,2);let a=9+5*Vi(r*.83),l=i?Ri.createLinearGradient(-75+o,-27-a,75+o,2*a+9):Ri.createLinearGradient(-25+o,-9,25+o,a);if(i){let u=e*.23%1;for(let f=-21;f<=21;f++){let m=(1+f/7+u)/3;m>=0&&m<=1&&l.addColorStop(m,mf[(f+21)%7])}}else{let u=Z3[t%4];["#563998",u,"#fff6c5",u,"#8562bf","#feebaf",u].forEach((f,m)=>l.addColorStop(m/6,f))}Ri.fillStyle=l,Ri.fillRect(-48,-40,96,80),Ri.globalCompositeOperation="luminosity",Ri.drawImage(n.canvas,-48,-40,96,80),Ri.restore(),n.globalCompositeOperation="source-atop",n.globalAlpha=i?.91:.82,n.drawImage(Ri.canvas,-48,-40,96,80),n.globalAlpha=1;let c=Vi(r*1.48)*29+s*4,h=n.createLinearGradient(c-9,-4,c+9,4),d=[[0,"#ffe3a300"],[.27,"#fff4c42e"],[.42,"#fff4c483"],[.48,"#ffffefce"],[.53,"#fffff580"],[.66,"#a4faff00"],[.76,"#b6fcff7e"],[.82,"#adfaff00"],[1,"#ffffff00"]];for(let[u,f]of d)h.addColorStop(u,f);n.fillStyle=h,n.globalAlpha=i?.56:.86,n.fillRect(-48,-40,96,80);for(let u=0;u<(i?3:1);u++){n.fillStyle=i?["#95ffff","#fff8e2","#ffb9f5"][u]:"#fff4c0";for(let f=-29;f<29;f++){n.globalAlpha=.14+.28*(.5+.5*U1(f*.32-r*4+u));let m=-5+u*5+Vi(f*.19-r*2+u*.75)*2+s*f*.08;n.fillRect(f,m,1,.78)}}n.globalAlpha=1}function N1(n,e,t,i,s,r){let o=e.k,a=Ne(o),l=Xt(o)===3,c=e.clock,h=e.size*s;if(h<=0)return;br??=F1(),br.clearRect(0,0,192,160),br.save(),br.setTransform(2,0,0,2,96,80);let d=e.size;try{e.k=a,e.size=1,r(br,e,0,0,1)}finally{e.k=o,e.size=d}if(J3(br,c,a,l,e.turn),br.restore(),n.save(),n.translate(t,i),n.scale(h,h),n.imageSmoothingEnabled=!1,h>1&&qe(n,0,0,29,l?"#87aaff54":"#ffe69938"),l&&h>1){let u=Ht(a),f=a>=33&&a<=35;for(let m=0;m<13;m++){let x=(c*.68+m*.383)%1,g=m*17.41,p=u||f?Vi(g)*15+3*Vi(x*4):-(13+x*23)*e.trunk,b=u?-x*19:f?7+x*15:Vi(g)*4+3*Vi(x*5-e.beat*.52)-x*4,y=Vi(x*Math.PI);n.fillStyle=mf[m%7]+"bf",n.fillRect(p,b,y*1.3,y*1.3),m%4===0&&k1(n,p,b,y*1.6,mf[m%7])}}n.drawImage(br.canvas,-48,-40,96,80);for(let u=0;u<(h>1?7:2);u++){let f=c*(1.9+u*.09)+u*13.71+a,m=Math.max(0,Vi(f))**5,x=Vi(u*3.84+a)*(10+9*j3(e.trunk));k1(n,x,U1(u*4.53+a)*10-2*m,m*(u%2?2.7:1.85),l?mf[u%7]:"#ffed9b")}n.restore()}var{sin:LE,cos:DE,PI:$3}=Math,K3=["065375 61efdd fff4c9 e9ffff","25152e fcbc31 64351c ffffaa","331b77 3181f6 56ffff ffffff","ad4258 ffb279 fffff3 fff1b0","9b265c f469a1 ffd063 fff8de","783979 ff74a8 79e7fd ffeabe","92254e fa674e ffe3af fffff5","8b361e fda733 ffe263 fffacb","723275 ec88ae ffe4ba fffbe7","855565 f6d8b5 a65c6e ffffff","b5395e ff8594 ffe9bf ffffea","004c6e 01c18c f4b443 c4fff1","5669a0 b3daff 89fff8 ffffff","8f1452 ff536c fdbf57 fffcd4","9b2043 ff6261 b1306c ffc8ae","871526 ef472f ffad3b fff296","172563 4b93e7 203667 a3fff5","682eb0 982da8 ffd837 fffda2","342ba4 664bee 81ffda fffade","0c1e40 3e6286 152348 77f6dc","9d4527 df9155 856739 fff3ac","982768 db4e97 ff9e65 ffe0be","81388e ff9fda f95376 fffffd","a7571d ff9731 c2ed58 fffdd5","077083 29e5c5 f1ff92 fffff0","a73832 ff625b 42e3ec ffff75","1c3379 5fa6ff 72ffff eaffff","7e2d61 fc4289 ffc61a fff09b","8b2443 e5416a ff924e ffe691","4a2e82 9b76ff 3a78c6 f7d8ff","92225a f4447e ff89c3 ffe0c6","115275 39fbd7 334dea e4fff4","1b183e 384e71 67d8c6 aedafa","381687 7658ff 46bdff f8f5ff","852734 ff7138 ffcb41 ffffaa","9b496f ffb3cd 812759 fffffe"].map(n=>n.split(" ").map(e=>"#"+e)),Pi="#081a3a",Gi="#fffef0";function O1(n,e,t,i){let[s,r,o,a]=i?K3[t-12]:ls[t-12].colors,l=e.beat,c=e.finBeat,h=e.clock;function d(v,_){n.fillStyle=v,n.fill(),_&&(n.lineWidth=_,n.strokeStyle=Pi,n.stroke())}function u(v,_,S,E,T,M=0,w=0){n.beginPath(),n.ellipse(v,_,Math.abs(S),Math.abs(E),M,0,2*$3),d(T,w)}function f(v){n.beginPath();for(let _=0;_<v.length;_+=2)n.lineTo(v[_],v[_+1])}function m(v,_,S=.85){f(_),n.closePath(),d(v,S)}function x(v,_,...S){f(S),n.strokeStyle=v,n.lineWidth=_,n.stroke()}function g(v,_,S,E){u(v,_,S,S,E)}function p(v,_,S=r,E=a,T=s){let M=n.createLinearGradient(0,v,0,_);return M.addColorStop(0,E),M.addColorStop(.38,S),M.addColorStop(1,T),M}function b(v,_,S=2){g(v,_,S+.6,Pi),g(v,_,S,a),g(v+.16*S,_,.78*S,Pi),g(v-.16*S,_-.35*S,.29*S,Gi)}function y(v,_,S,E,T,M=o,w=0){let A=Math.hypot(S,E)||1,P=-E/A*T,I=S/A*T;m(M+"dc",[v,_,v+.46*S+P*.6,_+.46*E+I*.6,v+S+P,_+E+I,v+S*1.14+w,_+E*1.14,v+S-P,_+E-I,v+.4*S-P*.6,_+.4*E-I*.6],.68);for(let F=-2;F<=2;F++)x(F===2?a:s+"a0",.48,v,_,v+S+P*F/2,_+E+I*F/2)}return{c:n,f:e,id:t,d:s,b:r,a:o,h:a,w:l,l:c,t:h,oval:u,poly:m,line:x,dot:g,grad:p,eye:b,fin:y}}var{sin:dn,cos:vr,abs:gf,PI:Q3}=Math,eM=[[17,13,8,11,2],[13,12,10,10,6],[16,13,12,9,1],[14,12,11,7,0],[19,15,6,11,6],[15,11,10,6,-1],[17,13,8,12,4],[22,18,5,12,8],[12,9,13,3,0],[23,16,6,11,5]];function B1(n){let{id:e,f:t,c:i,d:s,b:r,a:o,h:a,w:l,l:c,oval:h,poly:d,line:u,dot:f,grad:m,eye:x,fin:g}=n,[p,b,y,v,_]=eM[e-12],S=dn(l-2.7),E=t.turn*4,T=2.2*S+E+t.coil*3,M=T+dn(l-3.6)*3+t.turn*3,w=e===18?18:e===19?11:9,A=-b-w*(1-.5*gf(t.turn))+2*S*S,P=L=>Math.pow(Math.max(0,-L/b),2)*T;if(e!==20){let L=[-b+3,T-2];for(let N=-8;N<=8;N++){let z=N/8;L.push(A+_*(1-gf(z))+(e===21?z*4:0)+.85*dn(z*3+l),M+v*z*(1+.1*vr(l)))}L.push(-b+3,T+2),d(m(M-v,M+v,e===14?r:o),L);for(let N=2;N<36;N+=4)u(N%8===2?a:s,.58,-b,T,L[N],L[N+1]);if(e===12||e===16)for(let N=-2;N<3;N++)f(A+3,M+N*3,1.1,r)}if(e===20){for(let L of[-1,1])g(-5,L*7,-4+dn(c)*4,L*15,4,o);for(let L=-3;L<=3;L++)h(-10+gf(L),L*2.5,2.3,2.1,o,0,.65)}else if(e===21||e===19)d(m(-16,-2),[-10,-3,-4,-9,-4,e===21?-15:-11,6,-4,13,-3]),d(r,[-15,T,-15,-7+T,-8,T]),e===19&&d(r,[8,-3,36,-3.4,15,.3]);else if(e===17)g(-7,-6,-3+dn(c),-6,2,a),g(-8,6,-3+vr(c),5,2,a);else{let L=e===13?13:e===12?9:5,N=[-b,T-1,-b-2+dn(c),-y-.5,-6,-y-L*.54,1,-y-L,6,-y*.73,9,-y*.42];e===13&&N.splice(4,2,-8,-y-3,-15+3*dn(c*.6),-y-L,0,-y-4),d(m(-y-L,-2,e===14?r:o),N);for(let z=-9;z<=2;z+=2)u(a,.6,z,-y*.54,z-2,-y-L*.55-z*.22);g(-4,y*.59,-8,y*.5,3,e===14?r:o)}if(e===18||e===13)for(let L of[-1,1]){let N=[];for(let z=0;z<=20;z++)N.push(4-z*1.62,y*.72+L*z*.45+2.6*dn(l-z*.25));u(o,1.8,...N),u(a,.68,...N)}let I=[];for(let L=0;L<48;L++){let N=L*Q3/24,z=(p+b)/2*vr(N)+(p-b)/2,te=e===17||e===14,me=e===21||e===19,ue=dn(N),Ke=Math.sign(ue)*gf(ue)**(te?.48:.95)*y*(.86+.22*Math.tanh((z+5)/6))*(me?.85:1);I.push(z,Ke+P(z))}d(m(-y,y),I,1.2),i.save(),i.clip();for(let L=-4;L<=4;L++)for(let N=-6;N<=6;N++)(N+L)%2===0&&u(Gi+"47",.54,N*2.3,L*2,N*2.3-.8,L*2+.7,N*2.3,L*2+1.5);switch(e){case 12:for(let L=-2;L<=2;L++){let N=[];for(let z=-15;z<13;z++)N.push(z,L*4+2*dn(z*.51+L));u(s,3.6,...N),u(o,1.9,...N)}for(let L of[-6,2,11])f(L,-3,2.3,s),f(L,-3,1.3,a);break;case 13:for(let L of[-9,1,9]){u(o,4,L-3,-13,L+1,10);for(let N=-2;N<=2;N++)f(L+N*.55-1,N*3,.76,a)}break;case 14:for(let L=-5;L<=5;L++)u(o,1.43,-17,L*2.45+3,-6,L*2.45+1,4,L*2.35-1,12,L*2.3-2);u(a,7,6,-11,11,5),u(s,5,6,-11,11,5);break;case 15:d(o,[0,-14,15,-13,18,2,8,0],0),u(a,2,3,-12,11,3),f(-7,5,2.6,Pi),f(-7,5,1.4,a);break;case 16:for(let L=-3;L<=3;L++)u(o,1,-20,2*L,7,L*1.6,12,L*.5,20,2*L);h(-10,0,3,5,a);break;case 17:for(let L=-2;L<=2;L++)for(let N=-2;N<=2;N++)f(L*5+N%2*2.3,N*4,1.14,o);break;case 18:for(let L=0;L<7;L++)h(-11+L*3.5,3*dn(L*4),2+vr(L),3.1,L%2?a:o,L);break;case 19:case 21:d(a,[-20,0,23,.5,25,9,-22,8],0);for(let L=-4;L<=4;L++)e===21?(f(L*4,-2.5,1.22,o),f(L*4-1,0,.68,o)):u(o,.81,L*4,-6,L*4-1,-1);break;case 20:for(let L=0;L<38;L++)f(10*vr(L*4)*dn(L),10*dn(L*3),.38+L%3*.34,a+"9e")}u(Gi+"8c",1,-12,-y*.55,0,-y*.78,10,-y*.59),i.restore(),e===15&&d(r,[10,-2,22,2,22,4,10,3]);let F=p-(e===20?3:5);e!==17&&u(s,.83,F-3,-y*.5,F-4,0,F-2,y*.54);let k=dn(c)*2;if(g(F-3,1,-6-.25*y+k,3.7+vr(c)*2,e===21?1.7:3.3,e===13||e===17?a:r),e===21)for(let L=0;L<4;L++)u(s,.6,10+L,-2,9+L,1);x(F,-y*.26,e===21||e===19?1.55:2.1);let O=e===15?22:p;u(Pi,.82,O-2,1,O,1.5+t.chomp),e===18&&u(o,.65,O,2,O+3,5,O-3,7+2*vr(c))}function Zd(n){let{id:e,f:t,d:i,b:s,a:r,h:o,w:a,l,poly:c,line:h,eye:d,dot:u,grad:f}=n,m=e===22,x=_=>dn(a-_*.18)*(1+_*.155)+t.turn*_*.11,g=[],p=[],b=[],y=[];for(let _=0;_<=42;_++){let S=19-_*1.17,E=x(_),T=(m?3.6:5.2)*(1-_/51);g.push(S,E-T),p.unshift(S,E+T),b.push(S,E-T-(m?2:1)-.6*dn(_*.6-a)),y.push(S,E-T*.2)}c(r,[...b,...p],.6),c(s,[...g,...p],.86),h(i,1.45,...y),h(o,.6,...g);for(let _=3;_<42;_++){let S=19-_*1.17,E=x(_),T=1-_/51;if(m)h(o,.66,S,E+T*2,S-.7,E-T*2),_%5===0&&u(S,E,.77,i);else{let M=1.3*dn(_*1.7)*T;u(S,E+M,2*T,_%3?o:r),u(S+.5,E-M+2*T,T,i),u(S+.6,E-3*T,T,o)}}let v=x(0);if(n.oval(17,v,7,5,f(-5,6),0,.9),m)for(let _=0;_<3;_++)h(r,1.2,15+_*2,v-4,11+_*3,-13,-4+_*3,-13+dn(l+_)*2);else for(let _=0;_<6;_++)u(12+_,v-3+vr(_),.65,o);c(Pi,[18,v+1,24,v,24,v+2+dn(l)],0),d(19,v-1.6,1.65)}var{sin:dt,cos:Wn,PI:yr,abs:z1}=Math;function Jd(n){let{id:e,b:t,a:i,d:s,h:r,w:o,line:a,eye:l,dot:c,poly:h,grad:d,oval:u}=n,f=e===24,m=[];for(let x=0;x<25;x++)m.push(-6-x,2+3*dt(o-x*.19));a(s,1.8,...m),a(r,.52,...m);for(let x of[-1,1]){let g=[13,0];for(let p=0;p<=18;p++){let b=p/18,y=b*2*yr,v=f?1-z1(b*2-1):dt(yr*b),_=13-25*b-v*(f?10:3),S=x*v*((f?13:12)+5*dt(o-v*1.6+y*.2));g.push(_,S)}h(d(-15,15,t,f?t:i,s),g);for(let p=1;p<9;p++){let b=10-p*2.2;c(b-4,x*(5+3*dt(p*.37)),p%2?.7:1.2,r),a(i+"85",.62,b,x*2,b-3,x*(5+3*dt(p*.35)))}}u(1,0,14,5.4,d(-6,6),0,.6);for(let x of[-1,1]){if(f){a(t,2.7,12,x*2,18,x*4,18,x*2),a(r,.74,12,x*2,18,x*4),a(i,1,-9,x*3,-1,x*2,4,x*3);for(let g=0;g<7;g++)c(-7+g*1.3,x*(4+dt(g)),.52,r)}else for(let g=0;g<7;g++)c(-10+3*g,x*2.3,1+dt(o+g)*.43,i);l(10,x*3.3,1.3)}}function $d(n){let{id:e,d:t,b:i,a:s,h:r,w:o,l:a,t:l,fin:c,line:h,dot:d,oval:u,grad:f,eye:m}=n,x=e===27,g=[];for(let p=0;p<38;p++){let b=p*.21+.8,y=x?-5-p*.55+4*dt(b*.6+l):-3+(8-p*.18)*Wn(b+2.8),v=x?8+p*.19+dt(b*.7+l)*4:12+(8-p*.18)*dt(b+2.8);g.push(y,v),x&&p%8===0&&c(y,v,-6,5*dt(p)+dt(o),2.4,i)}h(t,3.1,...g),h(i,1.8,...g);for(let p=0;p<g.length;p+=6)d(g[p],g[p+1],.74,r);h(t,5,2,-12,-4,-7,-3,3,g[0],g[1]),h(i,3,2,-12,-4,-7,-3,3,g[0],g[1]),c(-4,-2,-6+dt(a)*2,1,4,x?i:r),u(-1,2,5.3,8.7,f(-6,10),-.3,.85);for(let p=-4;p<=4;p++)h(r,.65,-3,p*1.6+1,1,p*1.6+1,3,p*1.6),d(-4,p*1.9,1,s),x&&p%2===0&&c(-3,p*2,-7+Wn(p),-4+dt(l+p)*3,2.5,i);for(let p=0;p<4;p++)c(1+p,-13,-5+p,-4-p%2*3,1.2,x?i:s);u(3,-11,6,5,f(-16,-5),0,1),h(t,4,6,-10,15,-7),h(i,2.3,6,-10,15,-7),d(15,-7,1.3,s),m(5,-12,2.1)}function Kd(n,e,t,i){let{b:s,a:r,d:o,h:a,grad:l,line:c,oval:h}=n;h(e,t,i,i,l(t-i,t+i),0,1);let d=[];for(let u=0;u<=64;u++){let f=u*yr/16,m=i*(.06+u*u/4300);d.push(e+m*Wn(f),t+m*dt(f)),u>36&&u%2===0&&c(u%4?o:r,1.6,e+m*Wn(f),t+m*dt(f),e+i*Wn(f+.19),t+i*dt(f+.19))}c(o,1.65,...d),c(a,.76,...d),c(a,1.3,e-i*.7,t-i*.53,e-i*.4,t-i*.78,e,t-i*.84)}function Ml(n){let{id:e,b:t,d:i,a:s,h:r,w:o,l:a,oval:l,grad:c,line:h,eye:d,dot:u,poly:f,fin:m}=n,x=e===29,g=e===31,p=e===30,b=1+.08*dt(o);if(g)Kd(n,-4,-3,13);else if(x){l(-2,-5,10*b,10/b,c(-16,5),0,1);for(let v=0;v<7;v++)u(-3+6*Wn(v*2.4),-6+5*dt(v*2.4),1.95,s),u(-3+6*Wn(v*2.4),-6+5*dt(v*2.4),.95,i)}else{if(p)for(let v of[-1,1])m(8,0,5,v*(7+2*dt(a)),5,t);else for(let v of[-1,1])for(let _=0;_<24;_++)l(-8+_,v*(6+dt(o-_*.48)*1.5)*dt(yr*_/24),2.5,3,_%3?s:r,.3);f(c(-8,8),[-9,-5,0,-8*b,11,-6*b,21,0,11,6*b,0,8*b,-9,5]);for(let v=0;v<7;v++)h(v%2?s:r,1,-4+v*2.7,-4,-2+v*2.7,0,-4+v*2.7,3)}for(let v=0;v<(g?12:8);v++){let _=[];for(let S=0;S<=14;S++){let E=S/14,T=a*.62+v*2.38-S*.34,M=x?(v-3.5)*(1.4+4*E)+E*4*dt(T):g?7+12*E+3*E*Wn(T):-8-E*(13+(p&&v%4===0?10:0)),w=x?2+E*(12+4*Wn(T)):(v-3.5)*(g?.91:1.1)+dt(T)*E*3+(g?4:0);_.push(M,w)}if(h(i,g?1.15:x?3.4:2.1,..._),h(v%2?r:t,g?.62:x?2.2:1.2,..._),x||p)for(let S=8;S<=28;S+=8)u(_[S],_[S+1],x?1.15:.85,s)}let y=x?4:g?8:-6;l(y,0,6,5.3,c(-6,6),0,.75),d(y+1,-1,2.6),!g&&!x&&h(Pi,1,y-1,-1,y+3,-1)}function V1(n){let{d:e,b:t,a:i,h:s,w:r,fin:o,oval:a,line:l,dot:c,grad:h,eye:d}=n;for(let u of[-1,1]){o(-8,0,-9,u*(9+dt(r+.7)*2),3,t);let f=dt(r)*8;o(7,u*4,f-3,u*(12+3*Wn(r)),3.9,t);for(let m=1;m<4;m++)c(7+(f-3)*m/4,u*(4+(12+3*Wn(r))*m/4),1.15,s)}a(15,0,6.4,4.7,h(-5,5),0,.92);for(let u=0;u<5;u++)c(12+Wn(3*u)*2,dt(3*u)*3,1,e);d(17,-1.6,1.5),l(Pi,.72,18,1,21,1),a(-1,0,14,9.5,h(-10,10,i,s,e),0,1);for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){let m=-1+f*(u?6:7),x=5.4*u;a(m,x,3.7,u?2.2:3.3,u?t:e,.22*u*f,.67),l(s,.65,m-2,x,m-1,x-1,m+1,x-1)}}function xf(n){let{id:e,w:t,l:i,t:s,d:r,b:o,a,h:l,oval:c,poly:h,dot:d,line:u,grad:f}=n,m=e===35,x=e===34,g=(1+dt(t))*.5,p=(x?16:14)-g*(m?2.5:4),b=-2-4*g,y=m?6:10+3*g;for(let _=-5;_<=5;_++){let S=[],E=(m?10:x?14:24)*(1-.08*z1(_)+.13*Wn(_*4));for(let T=0;T<=16;T++){let M=T/16,w=_*p*.155+M*(2.5*dt(s*2.6-T*.32+_)+dt(i*.5-T)*.7),A=b+M*E;S.push(w,A),T%3===1&&_%2===0&&d(w,A,m?2.15:1.1,m?a:o+"aa")}u(_%2?l+"ac":a+"cc",m?2.2:x?1.05:.86,...S),x||d(S[32],S[33],m?1.5:1,l)}m&&c(0,b-4,7.2,7.3,f(-16,-6,o,l,r));let v=[];for(let _=-20;_<=20;_++){let S=yr*_/40;v.push(dt(S)*p,b-y*Wn(S))}for(let _=20;_>=-20;_--)v.push(_*p/20,b+1.4*dt(_*.87+i*.31));h(f(b-y,b,m?l+"cb":o+"b0",l+"d9",r+"96"),v,.68);for(let _=-4;_<=4;_++){let S=_*p/4.5;u(l+"8a",.64,S*.3,b-y*.85,S*.93,b-y*.5,S,b),d(S,b+dt(i*.31+_)*.76,m?1.5:1,_%2?l:a)}if(x)for(let _=0;_<4;_++)c(3.6*Wn(_*yr/2),b-5+2.3*dt(_*yr/2),2.6,1.5,a+"b8",_*yr/2);c(-p*.33,b-y*.75,3.8,1.2,Gi+"aa",-.29)}var{sin:At,cos:Hi,PI:Qd,abs:tM,max:ep}=Math;function bf(n){let{id:e,d:t,b:i,a:s,h:r,l:o,w:a,fin:l,line:c,dot:h,oval:d,eye:u,grad:f}=n,m=e===37,x=e===38,g=At(a)*(.8+n.f.effort);for(let p of[-1,1]){let b=[];for(let y=0;y<=14;y++)b.push(11+y*(x?1.85:1.2),-4-y*(p<0?x?1.65:1.1:.52)+y*y*.038+y*.16*At(o*.34-y*.13+p));c(x?s:r,x?1.12:.7,...b)}if(x)for(let p=0;p<4;p++){let b=5-p*4;c(t,2.5,b,1,b-3,5,b-10+At(o+p)*2,10+p*.9),c(s,1,b,1,b-3,5,b-10+At(o+p)*2,10+p*.9)}for(let p=0;p<6;p++){let b=8-p*3,y=At(o-p*1.4);c(t,1.7,b,1,b+3+y,7,b+1+y*3,12-2*Hi(o-p*1.4)),c(p%2?s:r,.85,b,1,b+3+y,7,b+1+y*3,12-2*Hi(o-p*1.4))}for(let p=7;p>=0;p--){let b=3-2.8*p,y=-4+.19*p*p+g*p*p*.071;if(p===7)for(let v=-1;v<=1;v++)l(b,y,-6+v*v*2,v*5+g,2.1,v?i:s);d(b,y,3.4,5.8-.4*p,f(y-5,y+5,p%2&&m?s:i),p*.095,.8),c(x?s:r,1,b-1,y-3,b,y+1,b-1,y+2)}d(6,-2,9,6,f(-9,5),.2,.9);for(let p=0;p<8;p++)h(p*1.7,-3+At(4*p)*1.8,.82,x?s:r);for(let p of[-1,1]){let b=12+p*2+At(a+p),y=-7+p;c(t,2.5,10,-3,b,y),u(b,y,m?2.4:1.6);let v=m?ep(0,Hi(a*.43))**9*8:0;c(t,2.5,9,1,13,6,18+v,4+p*2+At(o*.52)),c(s,1.23,9,1,13,6,18+v,4+p*2+At(o*.52)),m&&d(17+v,3+p*2,3.6,2,s,-.65,.88)}if(x)for(let p=0;p<5;p++)n.poly(s,[p*2,-5,p*2-2,-10+Hi(p),p*2+2,-6],.45);!m&&!x&&c(r,1.8,-14,-1,-6,-6,5,-7,14,-4)}function vf(n){let{id:e,d:t,b:i,a:s,h:r,t:o,l:a,w:l,oval:c,dot:h,eye:d,poly:u,line:f,grad:m}=n,x=e===41,g=e===40;x&&Kd(n,-4,-5,12);let p=x?5:0;for(let y of[-1,1])for(let v=0;v<4;v++){let _=l*1.2+v*2.5+y,S=y*(22-v*3.7)+2*At(_),E=13-3*ep(0,Hi(_)),T=[p+5*y,3,p+y*(16-v*2),1+v*1.4,p+S,E];f(Pi,2.55,...T),f(v%2?s:i,1.48,...T),h(T[2],T[3],1,r),g&&!v&&c(S,E-2,3.8,1.7,i,y*At(l),.72)}let b=x?7:g?15:11;u(m(-8,9),[p-b,0,p-b*.67,-6,p+b*.67,-6,p+b,0,p+b*.54,8,p-b*.54,8],1);for(let y=-3;y<=3;y++)h(p+y*b*.23,1.5*Hi(y*3),1.14,y%2?r:s);for(let y of[-1,1]){let v=y===-1&&e===39,_=p+y*(v?17:x?10:18),S=v?-9+5*At(o*2):-2+2*At(l*.6+y);f(t,4,p+y*5,4,_,5,_,S),f(i,2,p+y*5,4,_,5,_,S);let E=v?7:4;c(_,S,E,E*.85,m(S-E,S+E,v?s:i),y*.4,.9),f(v?s:i,2.6,_+y*E*.6,S,_+y*E*.68,S-E,_,S-E*1.4),f(r,1.75,_-y*E*.4,S,_-y*E*.5,S-E*(1+.3*At(a*.5)));let T=p+y*4,M=-7.4+(x?At(l)*2:0);f(i,2.8,T,-3,T,M),d(T,M,1.8)}f(t,.85,p-2,4,p,5,p+2,4)}function yf(n){let{id:e,d:t,b:i,a:s,h:r,l:o,w:a,t:l,poly:c,dot:h,oval:d,line:u,grad:f}=n,m=e===43,x=e===44,g=(m?3+At(a):x?5+3*At(a):3+3*At(a+.45))-n.f.chomp*3,p=m?19:15,b=_=>Math.sqrt(ep(0,1-_*_))*(m?1+Hi(5*Qd*_)*.22:1);d(0,7,p,6,f(1,14),0,1);let y=[-7,9,-p,3];for(let _=-24;_<=24;_++){let S=_/24;y.push(S*p,3-(9+g)*b(S)+.5*Hi(_*1.57))}y.push(p,3,7,9),c(f(-16,9,x?t:i,r,t),y);for(let _=-10;_<=10;_++){let S=_*.095;u(_%2?t:r,.84,S*4,8,S*p,3-(8+g)*b(S))}if(x){d(0,1,13,7,f(-7,9,r,Gi,s),0,.75);let _=5+At(l)*.35;h(0,1,_+.6,t),h(0,1,_,f(-4,6,r,Gi,i)),h(-2,-1,1.45,Gi),h(1,-2.5,.65,Gi),u(r,.76,1,4,3,3,4,1)}if(m)for(let _=-2;_<=2;_++){let S=_*6;d(S,-1+Hi(_*o*.05),4,3.6+g*.55,i,_*.21,.72);for(let E=-1;E<=1;E++)h(S+1.7*E,-3+At(l+_+E),.9,E?s:r)}let v=[];for(let _=-16;_<=16;_++){let S=_/16,E=3+(g-2)*b(S);v.push(S*p,E)}c(f(1,14,m?r:i,r,t),[...v,9,12,0,14,-9,12]),u(r,1.3,...v);for(let _=-6;_<=6;_++)u(s,1,_*1.15,12-tM(_)*.3,_*2.23,5+b(_/7)*(g-2))}function G1(n){let{b:e,a:t,h:i,w:s,d:r,poly:o,grad:a,line:l,dot:c}=n;for(let h=0;h<5;h++){let d=h*Qd*.4-Qd*.5+At(s*.28)*.14,u=Hi(d),f=At(d)*.72,m=At(s-h*2)*2,x=u*20-f*m,g=f*20+u*m;o(a(-14,15),[-f*7,u*6,u*12-f*3,f*12+u*3,x,g,u*12+f*3,f*12-u*3,f*7,-u*6]),l(t,2,0,0,x*.86,g*.86);for(let p=2;p<=5;p++)c(x*p/6,g*p/6,1,i)}c(0,0,5,e),c(0,0,2.9,t),c(0,0,1,r)}function tp(n){let{id:e,d:t,b:i,a:s,h:r,t:o,w:a,line:l,dot:c,oval:h,eye:d,grad:u,fin:f}=n;if(e===46){for(let m=0;m<3;m++)for(let x of[-1,1])for(let g=0;g<6;g++){let p=9-m*8,b=g*2.6-8+At(a-g*.3+m)*2,y=x*(16-m*3-g*.85);f(p,0,b,y,1.2,g%2?i:s),c(p+b,.93*y,1,t)}for(let m=0;m<=30;m++)c(14-m,2*At(a-m*.2),4-m*.12,m%2?r:i);d(12,-1,1.3)}else{for(let m=0;m<8;m++)h(-10,0,1.6,7,r,m*.5+At(a)*.25,.62);h(0,3,16,8,u(-6,12,i,r,t),0,.92);for(let m=0;m<17;m++)c(11*At(7*m),2+4*Hi(m*4),.62,s);for(let m=-6;m<=6;m++)h(m*2,9+At(a-m*.87),2.25,1.5,r);for(let m of[-1,1]){let x=9+4*m;l(r,3,x,0,x+m*2,-10),h(x+m*2,-10,2.4,5,s,m*.32+At(o+m)*.22,.6),c(x,-10,.8,r)}d(12,1,1.2)}}var nM=[...Array.from({length:10},()=>B1),Zd,Zd,Jd,Jd,$d,$d,Ml,Ml,Ml,Ml,V1,xf,xf,xf,bf,bf,bf,vf,vf,vf,yf,yf,yf,G1,tp,tp],np;function H1(n,e,t,i,s,r,o){if(!np){let y=document.createElement("canvas");y.width=176,y.height=128,np=y.getContext("2d")}let a=np;a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,176,128),a.setTransform(2,0,0,2,88,64),a.lineJoin="round",a.lineCap="round";let l=e.trunk,c=t===24||t===25||t===32,h=c||t===29||t>=33&&t<=35||t>=39&&t<=45,d=l<0?-1:1,u=t===26||t===27,f=Math.abs(l),m=t===28||t===30?-1:1,x=t===19||t===21||t===22||t===23?.83:t===33||u?.91:1,g=o*e.size*x,p=e.pulse*.32*Math.sin(e.beat)+(t===43||t===44?0:.035*Math.sin(e.finBeat*.41));a.save(),a.scale(h?1:d*m*(.21+.79*f),1),h||(a.globalAlpha=Math.min(1,.08+f*4.4));let b=O1(a,e,t,i);if(nM[t-12](b),a.restore(),!h&&f<.48){a.save(),a.globalAlpha=Math.min(1,(.48-f)*3);let y=t===24||t===25?3.7:t===20?11:t===22?4.8:6,v=u?-9:0;b.oval(0,v,5.7,y,b.grad(v-y,v+y),0,.9);for(let _ of[-1,1])b.eye(4*_,v-1.4,1.28);b.line(b.d,1,-1.6,v+1,1.6,v+1),a.restore()}if(i)for(let y=0;y<4;y++){let v=Math.max(0,Math.sin(e.clock*3+y*4));if(v>.25){let _=14*Math.sin(y*5),S=8*Math.cos(y*2);b.line("#fffacb",.72,_-v*2,S,_+v*2,S),b.line("#fffacb",.72,_,S-v*2,_,S+v*2)}}n.save(),n.translate(s,r),n.rotate((c?Math.acos(Math.max(-1,Math.min(1,l))):0)+p+(Ht(t)?0:e.pitch*(h||u?.23:.9))),n.imageSmoothingEnabled=!1,n.drawImage(a.canvas,-44*g,-32*g,88*g,64*g),n.restore()}var{sin:da,cos:wl,abs:He}=Math,to=[["#cc351c","#ff791b","#ffcb64","#ff7224",10,1],["#1141b4","#1765ef","#42dcff","#ffdc27",11,1.06],["#fb9912","#ffe32a","#fff6a0","#ffb91a",13,.94],["#6b2bc9","#aa44ec","#ffabf4","#ffac20",7.6,1.04],["#0d779c","#5ce4ef","#f2ffff","#41b6e7",6,1.21],["#cf2350","#ff545d","#ffd481","#ff994b",8,.96],["#344576","#fff8d9","#fae3ad","#ffcf39",13,.91],["#996237","#f4c26c","#fff7c7","#f59038",12,.81],["#841934","#e96540","#ffb95f","#ff6034",11,1.06],["#0a8098","#18c7a4","#96f2ca","#7870ee",10,1.13],["#304e77","#8dc8e4","#edfbff","#3b8cbc",5,1.45],["#b01844","#fa5032","#ffaf38","#294894",12,.94]],Sl=[["#3870be","#9ce1ff","#ffffff","#ff9140"],["#5940da","#09dec4","#ffbcfb","#ff70ce"],["#7978aa","#fff5e6","#aaddff","#98f9ff"],["#c12e83","#ff9329","#ffec87","#c44580"],["#342176","#835cff","#e9f2ff","#34deed"],["#c6488e","#ff97be","#fff1f9","#ffe093"],["#a54808","#ffc637","#fff1c1","#ff7622"],["#b95102","#ff9731","#ffdc7a","#ffe542"],["#3d50af","#75d5ff","#ddf8ff","#b992ff"],["#07587b","#0ba88d","#f4eb77","#e3fa58"],["#412a93","#4675dd","#6cf9ee","#ab64fc"],["#6531b5","#148bdc","#96fff1","#ed70e4"]],Xn="#0c173a",_f=[-14,-11,-7,-2,3,7,11,14,16,18],iM=[[.23,.39,.7,.93,1,.96,.82,.6,.41,.15],[.16,.36,.73,.94,1,.96,.78,.56,.31,.1],[.21,.53,.82,1,.97,.8,.53,.26,.14,.09],[.29,.47,.72,.91,1,.99,.8,.6,.4,.1],[.23,.38,.53,.75,.93,1,.94,.67,.46,.14],[.21,.37,.66,.95,1,.9,.72,.53,.28,.09],[.17,.47,.74,1,.96,.77,.51,.29,.16,.08],[.14,.28,.68,.94,1,.97,.83,.61,.41,.19],[.22,.5,.73,.91,1,.9,.69,.58,.36,.15],[.24,.43,.7,.91,1,.98,.88,.68,.41,.12],[.24,.48,.7,.87,1,.93,.71,.41,.28,.13],[.19,.51,.82,.96,1,.94,.77,.55,.33,.1]];function sM(n){return parseInt(n.slice(1),16)}function pn(n,e,t){let i=1-t;return i*(n>>16)+t*(e>>16)<<16|i*(n>>8&255)+t*(e>>8&255)<<8|(i*(n&255)+t*(e&255)|0)}var Wi=3,W1=new Map;function ip(n,e=!1){let t=e?~n:n,i=W1.get(t);if(i)return i;let s=Ne(n),r=n>=Xe,o=to[s][4],[a,l,c,h]=(r?Sl[s]:to[s]).slice(0,4).map(M=>sM(String(M))),d=document.createElement("canvas"),u=d.width=36*Wi,f=d.height=30*Wi,m=d.getContext("2d"),x=m.createImageData(u,f),g=x.data,p=r?16776689:16775654,b=r?2496839:792892,y=pn(b,a,.42),v=iM[s],_=r?16774087:12778239;function S(M,w,A){let P=A<-.72?a:A<-.39?pn(a,l,.56):A<-.19?pn(a,l,.83):A>.54?c:A>.35?pn(l,c,.66):A>.17?pn(l,c,.28):l;if(e){let F=He(M-2);return s===0&&F>10?p:s===6&&F<3?b:s===7&&A<-.48&&He(F-5)<1.6?y:s===8&&He(F-3+w*.24)<1.1?p:s===2&&F>9?b:P}let I=M+.024*w*w;switch(s){case 0:{let F=Math.min(He(M+11-.1*w)-1.1,He(I+1)-1.55-Math.max(0,1-He(w)/3)*1.6,He(M-7.1-.13*w-.018*w*w)-1.35);if(F<1.04)return F<0?A>.38?12443125:p:r?3232133:b;if(r&&M<6&&He(A)<.2)return 15728383;if(r&&M>9)return A>.48?c:h;break}case 1:if(r&&He(w-3.1+da(M*.38)*1.6)<.51)return 16774578;if(M<-9&&He(w)<(-M-8)*.68)return h;if((M+2)**2/32+(w+2.6)**2/4.4>1&&((w+3+.02*(M-1)**2)**2/21+(M-2)**2/109<1||M<1&&He(w+1+.18*M)<1.6))return b;if(r&&He(w-3+wl(M*.46)*1.4)<.8)return c;break;case 2:{let F=Math.hypot(M+6,w+5);if(F<3.65)return F<2.36?b:F<2.98?p:r?h:16287760;if(He(M-11.4-w*.27)<2.6)return He(M-11.4-w*.27)<1.65?b:p;if(M<7&&He((M+.55*He(w-1)+24)%3.6-1.8)<.48)return r?a:16030234;break}case 3:if(He(w+1.5+.024*M*M)<.35&&M>0)return r?16769685:7727871;if(M<-3+1.3*da(w*.6)+.23*w)return A<-.4?pn(h,a,.33):A>.4?pn(h,p,.43):h;if(He(w+2.7+.02*(M-6)**2)<.78&&M>2)return b;if(r&&A<-.24&&M<10)return 15286140;break;case 4:if(w>1&&w<2&&M<10)return r?10660863:10158079;if(He(w+.4+.009*M*M)<.65)return p;if(w<0&&w>-2.1-.009*M*M)return b;if(r&&w<0&&wl(M*2.1+w*1.2)>.85)return c;break;case 5:if(M<6&&He(w+.026*M*M)<.38&&wl(2*M)>.06)return 16774320;if(He(w-2+.53*(M-6))<.8&&M>2)return r?15357083:12265575;if(M<7&&He(w+2+.022*M*M)<.72)return r?p:16759626;if(r&&A<-.52)return 15361690;break;case 6:if(P=r?P:p,He(M+6-.34*w)<2.17&&r)return 12407335;if(He(M-8-.32*w)<1.72&&r)return 12079386;if(!r&&M<-6&&A<-.58)return h;if(He(M+6-.34*w)<3.2||He(M-8-.32*w)<2.7)return r?8663341:b;if(M<-7&&w>1)return h;if(r&&He(M-.32*w)<1)return p;break;case 7:{if(A>.08+.09*wl(M*.64))return c;let F=Math.hypot((M+24+Math.floor((w+15)/4)%2*2.6)%5.2-2.6,(w+15)%4-2);if(F<1.5)return F>1.22?16768640:r?F<.84?p:a:F<.85?b:y;break}case 8:{let F=(M+24-w*.39+da(w*.65+M*.3)*.62)%5.2;return F<.85||F>4.7?p:F>2.35&&F<2.81?c:F<1.56||F>3.72?a:P}case 9:{if(M>15)return w<.6?p:9952220;if(M>8&&He(w-3+.19*M)<.41)return 16762473;if(M>7){if(He(w-2.2*da((M-7)*.7))<.72||He(w+5-.39*(M-9))<.6)return h}else{let F=(w+16)%4-2,k=(M+28+Math.floor((w+16)/4)%2*2.1)%4.2;if(He(k-1-.42*F*F)<.68)return a;if(He(k-2-.42*F*F)<.57)return r?c:7339990}break}case 10:if(M<10&&He(w-.63)<.38)return 16056319;if(M<9&&He(w+.7+.004*M*M)<.72)return b;if(w<0&&M<8&&(M+26-w*.45)%3.3<1.22)return y;if(M>10&&He(w-.7)<.36)return b;break;case 11:if(M<9&&A<.47&&He((M+23-w*.16)%4.75-2.37)<1.05-.74*A&&w<3+2*da(M*1.3))return r?4268921:b;if(M<-7&&He(w)>3.7&&wl(M*2.5+w)>.25)return r?16766975:7724287;if(M<-8&&He(w)>2)return h;if(He(M-1)<7&&He(A)<.38)return r?4781803:16749351}return P}function E(M,w,A){let P=4*(w*u+M);g[P]=A>>16,g[P+1]=A>>8&255,g[P+2]=A&255,g[P+3]=255}let T=new Uint8Array(u*f);for(let M=0;M<u;M++){let w=(M+.5)/Wi-16;if(w<-14||w>18)continue;let A=_f.findIndex(z=>z>=w),P=(w-_f[A-1])/(_f[A]-_f[A-1]),I=v[A-1],F=v[A],k=(F-(v[A-2]??I))*.5,O=((v[A+1]??F)-I)*.5,L=o*(e?Math.sqrt(1-((w-2)/16)**2):I+(F-I)*P*P*(3-2*P)+P*(1-P)*(k*(1-P)-O*P)),N=e?0:(s===7?.25:s===10?.48:s===6||s===2?1.58:1)*Math.max(0,(w-9)/9);for(let z=0;z<f;z++){let te=(z+.5)/Wi-15,me=(te-N)/L;if(He(me)>1)continue;let ue=S(w,te,me),Ke=e?He(w-2)/16:Math.abs(w-3)/19,nt=me*.73+Ke*.32;if(nt>.35&&(ue=pn(ue,2564182,nt>.74?.4:nt>.56?.24:.115)),me>.89&&(ue=pn(ue,7786239,.39)),me<-.79&&(ue=pn(ue,8511487,me<-.92?.61:.26)),!e&&He(me)<.74&&w<6&&s!==7&&s!==9){let j=te+.016*(w-1)**2,$=Math.floor((j+30)/2),se=(j+30)%2-1,ge=(w+30+1.24*($%2))%2.48-.78*se*se,Je=da($*7+Math.floor((w+30+1.24*($%2))/2.48)*4.3);ge>.13&&ge<.49?ue=pn(ue,y,.135):ge>.54&&ge<1.16&&se<.15&&se>-.65&&(ue=pn(ue,_,Je>.78?.41:Je>0?.19:.085))}if(!e&&w>5&&w<12&&He(te)<o*.56){let j=w-6.1-.08*(te+.65)**2;He(j)<.32?ue=pn(ue,y,.6):j>.32&&j<.96&&(ue=pn(ue,p,.52)),(w-10)**2/5+(te-1.6)**2/1.4<1&&s!==10&&(ue=pn(ue,r?16756703:16746616,.37)),He(w-10+.48*te)<1.82&&He(te-1)<.3&&(ue=pn(ue,p,.65))}let Ve=me+.64+.003*(w-2)**2;He(Ve)<.12&&w>-8&&w<12&&me<-.26&&(ue=pn(ue,_,He(Ve)<.058?.37:.14)),me<-.84&&w>-3&&w<10&&(ue=pn(ue,16777215,.39)),!e&&r&&w<6&&He(me)<.68&&(M*17+z*37)%197===0&&(ue=16775340),E(M,z,ue),T[z*u+M]=1}}for(let M=2;M<f-2;M++)for(let w=2;w<u-2;w++){let A=M*u+w;T[A]||(T[A+1]||T[A-1]||T[A+u]||T[A-u]?E(w,M,pn(b,a,M<f/2?.52:.29)):(T[A+2]||T[A-2]||T[A+u*2]||T[A-u*2]||T[A+1+u]||T[A+1-u]||T[A-1+u]||T[A-1-u])&&E(w,M,b))}return m.putImageData(x,0,0),W1.set(t,d),d}var X1=[[[10,5,6,11,3,12,-1,11,-3,10,-6,12,-9,12,-12,10,-13,5],[4,7,-5,11,-9,10,-12,7,-12,3]],[[11,6,7,10,2,12,-5,13,-10,12,-13,8,-14,4],[9,5,4,10,-4,12,-10,11,-13,8,-13,3]],[[9,6,4,13,0,16,-5,18,-9,17,-12,14,-13,9,-13,4],[7,6,0,13,-6,15,-11,13,-13,8,-13,4]],[[10,4,5,8,-1,9,-6,10,-12,10,-10,7,-13,4],[4,4,-3,9,-11,10,-10,6,-12,3]],[[-3,3,-7,7,-10,9,-14,9,-12,6,-13,2],[-5,2,-10,6,-14,7,-12,4,-12,1]],[[9,4,6,9,4,10,2,14,1,16,0,11,-3,9,-8,10,-12,9,-12,4],[4,4,-2,9,-9,12,-12,13,-10,8,-12,3]],[[9,5,3,12,-2,16,-6,18,-10,16,-13,11,-14,4],[6,6,0,14,-6,16,-10,14,-12,10,-12,4]],[[-5,5,-8,11,-11,13,-14,12,-12,8,-11,3],[-6,4,-9,8,-12,9,-11,3]],[[12,3,11,10,7,11,4,14,0,13,-5,15,-11,13,-14,10,-13,4],[7,4,1,11,-6,15,-11,16,-14,12,-12,4]],[[11,4,8,9,4,12,-3,13,-9,13,-13,12,-12,7,-14,3],[6,4,0,10,-7,11,-13,10,-12,3]],[[-4,2,-7,6,-11,7,-14,7,-11,2],[-4,2,-10,7,-14,7,-12,3]],[[11,4,8,11,4,14,-2,15,-7,15,-11,14,-13,11,-14,6,-13,3],[8,5,3,12,-3,14,-8,14,-12,12,-13,7,-13,3]]],q1=new Map;function j1(n){let e=q1.get(n);if(e)return e;let t=Ne(n),i=n>=Xe,[s,r,o,a]=i?Sl[t]:to[t],l=[0,1,2,6,9,11].includes(t),c=[0,1,2,9].includes(t)?r:a,h=t===11||t===9||t===1?i?"#ffbdf6":"#57efff":t===0?"#ffedcf":o,d=document.createElement("canvas");d.width=102,d.height=126;let u=d.getContext("2d");u.translate(51,63),u.scale(3,3);function f(m,x){u.save(),u.scale(1,x);let g=new Path2D;g.moveTo(m[0],m[1]);for(let y=2;y<m.length;y+=2)g.lineTo(m[y],m[y+1]);g.lineTo(m[m.length-2]+1.55,.55),g.lineTo(m[0]-.45,.55),g.closePath();let p=Math.max(...m.filter((y,v)=>v%2)),b=u.createLinearGradient(-2,p*.38,-2,p);b.addColorStop(0,Xn),b.addColorStop(.38,s),b.addColorStop(.81,c),b.addColorStop(1,h),u.fillStyle=b,u.fill(g),u.lineJoin="round",u.strokeStyle=Xn,u.lineWidth=1.34,u.stroke(g),u.clip(g);for(let y=-15;y<=11;y+=1.62)u.beginPath(),u.moveTo(y+6,2),u.quadraticCurveTo(y+1,p*.8,y,p+1),u.lineWidth=.38,u.strokeStyle=o+"b8",u.stroke(),u.translate(.48,0),u.strokeStyle=Xn+"55",u.stroke(),u.translate(-.48,0);if(t===11||t===9||t===8||t===2){u.fillStyle=h;for(let y=0;y<7;y++)u.fillRect(-12+y*2,p-2.4-(y-4)**2*.175,.74,.74)}l&&(u.lineWidth=2.15,u.strokeStyle=t===9?a:Xn,u.stroke(g)),u.strokeStyle=h,u.lineWidth=l?.84:1.16,u.stroke(g),x>0&&(u.fillStyle="#15165142",u.fillRect(-17,0,34,20)),u.restore()}return f(X1[t][0],-1),f(X1[t][1],1),t===10&&f([6,3,2,8,-2,10,0,7,-2,3],-1),q1.set(n,d),d}var Y1=new Map;function Z1(n){let e=Y1.get(n);if(e)return e;let t=Ne(n),s=n>=Xe?"#59ffef":["#ffb02c","#ffce6f","#ffb031","#63e9ff","#9affff","#ffb344","#ffc72b","#47ecff","#ffab38","#ff7750","#ffde79","#57cbff"][t],r=document.createElement("canvas");r.width=r.height=20;let o=r.getContext("2d");for(let a=0;a<20;a++)for(let l=0;l<20;l++){let c=l-9.5,h=a-9.5,d=Math.hypot(c,h);if(d>9.7)continue;let u=Math.hypot(c-.75,h+.4),f=d>8.58?Xn:d>7.64?h<0?"#713854":"#fff3ce":h<-3?"#584266":h>4?"#ffeb99":s;u<6.05&&(f=h>3?"#193970":"#04122f"),u<6.2&&h>3.8&&c<1&&(f="#377db1"),Math.hypot(c+2.25,h+3.25)<2.75&&(f="#ffffff"),Math.hypot(c-3.4,h-2.6)<1.26&&(f="#92faff"),o.fillStyle=f,o.fillRect(l,a,1,1)}return Y1.set(n,r),r}var{sin:Kt,cos:Tl,abs:no}=Math;function wn(n,e,t,i,s){if(e.k>=Xe*2)return N1(n,e,t,i,s,J1);J1(n,e,t,i,s)}function J1(n,e,t,i,s){let r=Ne(e.k),o=e.k>=Xe;if(r>=12)return H1(n,e,r,o,t,i,s);let[a,l,c,h]=o?Sl[r]:to[r],[,,,,d,u]=to[r],{g:f,offset:m,bend:x,push:g}=b1(e),p=e.trunk,b=no(p),y=p<0?-1:1,v=e.beat,_=Kt(v)*e.pulse,S=e.finBeat,E=Kt(S*.5),T=.5+.5*b,M=Q=>m(Q)*b,w=s*e.size>.66;n.save(),n.translate(t+_*2,i+s*e.size*(E*.31*f.lift+Kt(v)*.18*g)+_*3),n.rotate(e.pitch+.024*Kt(v-.8)*g*f.flex+.59*_),n.scale(s*e.size*u,s*e.size),n.imageSmoothingEnabled=!1,n.lineJoin="round";let A=n.globalAlpha;function P(Q,oe,he=0){n.beginPath();for(let je=0;je<oe.length;je+=2)n.lineTo(oe[je],oe[je+1]);n.closePath(),n.fillStyle=Q,n.fill(),he&&(n.lineWidth=he,n.strokeStyle=Xn,n.stroke())}function I(Q,oe,he,je,Ee,Ge=.55){n.strokeStyle=Q,n.lineWidth=Ge,n.beginPath(),n.moveTo(oe,he),n.lineTo(je,Ee),n.stroke()}let F=2*p-15*y*T,k=b*F+(1-b)*(-9*e.tailFace),O=M(-13),L=(e.tailFace+e.tipFace)*.5,N=Nn(no(L)*1.65,0,1),z=g*f.sweep*N;n.save(),n.globalAlpha=A*Nn(no(L)*4-.68,0,1);let te=Kt(v-3.6),me=k-6*e.tailFace-6*e.tipFace+L*1.55*z*te*te,ue=O*.94+3.05*z*te+3.1*x*N,Ke=[-1,2,1,3,5,5.5,2,-1,-1,2,6,0][r],nt=[6,7,6,6,6,8,6,4,8,7,7,6][r]*(.16+.84*N**2)*(.93+.12*x+.07*Tl(v-3.22)),Ve=Q=>me+L*(Ke*(1-no(Q))*(.55+.45*N)+(Ke<1?3*Q*Q:0)+Q*(ue-O)*.33),j=Q=>ue+nt*Q+.66*z*(Kt(v-3.6-no(Q)*.84)-te),$=k-3.4*L,se=O+1.43*z*Kt(v-2.91)+1.8*x*N,ve=[k+p*1.4,O-1.82,$,se-2.24];for(let Q=-4;Q<=4;Q++)ve.push(Ve(Q/4),j(Q/4));ve.push($,se+2.24,k+p*1.4,O+1.82);let ge=n.createLinearGradient(k,O,me,ue);if(ge.addColorStop(0,a),ge.addColorStop(.31,h),ge.addColorStop(.72,h+"ec"),ge.addColorStop(1,c+"e6"),P(ge,ve,.95),n.save(),n.clip(),w)for(let Q=-4;Q<4;Q++){let oe=Q/4,he=oe+.25,je=.8*L;I(c+"d9",Ve(oe)+je,j(oe),Ve(he)+je,j(he),.63),(r===8||r===7||r===2||r===11||o)&&(n.fillStyle=o?"#fffad1":r===11?"#73f8ff":Xn+"bc",n.fillRect(k+(Ve(oe)-k)*.68-.4,O+(j(oe)-O)*.68-.4,.86,.86))}if(w){for(let Q=-3;Q<=3;Q++){let oe=Q/4;n.beginPath(),n.moveTo(k,O+oe),n.quadraticCurveTo($,se+oe*1.9,Ve(oe),j(oe)),n.lineWidth=.64,n.strokeStyle=Q%2?"#fffbc68f":"#24185066",n.stroke()}if([0,1,8,9].includes(r))for(let Q=-4;Q<4;Q++){let oe=Q/4,he=oe+.25;I(r===9?c:Xn,Ve(oe)+L*1.35,j(oe)*.91+ue*.09,Ve(he)+L*1.35,j(he)*.91+ue*.09,.82)}}n.restore(),n.restore(),n.save(),n.scale(y*Math.max(b,.075),1);let Je=(r===7?1.3:.42)*Kt(S-1.2);if(n.transform(1,-M(-11)/14,.045*Kt(v-1.45)*b,1+.047*Je+.05*x,0,M(-4)),n.drawImage(j1(e.k),-17,-21,34,42),r===6){let Q=2.5*Kt(S*.73-1.6)+1.4*Kt(v-2.8)+x*3,oe=n.createLinearGradient(0,-13,0,-26);oe.addColorStop(0,h),oe.addColorStop(.46,c),oe.addColorStop(1,"#fffef3"),n.beginPath(),n.moveTo(-.6,-d+1),n.bezierCurveTo(-4,-22,-6,-27,-15,-26+Q*.6),n.quadraticCurveTo(-21,-25+Q,-24,-27+Q),n.bezierCurveTo(-19,-22+Q,-14,-25+Q,-10,-21),n.quadraticCurveTo(-8,-19,-8,-10),n.closePath(),n.lineWidth=1.15,n.strokeStyle=Xn,n.stroke(),n.fillStyle=oe,n.fill(),n.beginPath(),n.moveTo(-5,-14),n.quadraticCurveTo(-6,-24,-14,-25+Q*.72),n.lineWidth=.78,n.strokeStyle=h,n.stroke(),I("#ffffffdc",-3,-16,-6,-21,.57)}if(r===8)for(let Q=-3;Q<=3;Q++){let oe=Q*5.5-3+Kt(S-.4*Q)*1.6,he=-22+no(Q)*2+Kt(v*.4+Q);P(h,[Q*3-2,-6,oe,he,Q*3+2,-7],1),I(c,Q*3,-8,oe,he,.8);for(let je of[.44,.69,.85]){let Ee=Q*3+(oe-Q*3)*je,Ge=-7+(he+7)*je;I(je===.69?a:c,Ee-.74,Ge,Ee+.74,Ge,.88)}I(Xn,(Q*3+oe)*.5-1,(he-7)*.5,(Q*3+oe)*.5+1,(he-7)*.5,1.2)}n.restore();let pt=Nn((b-.07)*2.55,0,1);if(n.save(),n.translate(2*p,0),n.scale(y*T,1),pt<1&&(n.globalAlpha=A*(1-pt**12),n.drawImage(ip(e.k,!0),-18,-15,36,30)),pt>0){n.globalAlpha=A*pt;let Q=ip(e.k);if(!w)n.drawImage(Q,-18,-15,36,30);else{let oe=s*e.size>1.45?2:4;for(let he=0;he<24*Wi;he+=oe){let je=he/Wi-16;n.drawImage(Q,he,0,oe+1,Q.height,je,M(je+.5*oe/Wi)-15,(oe+1)/Wi,30)}n.drawImage(Q,24*Wi,0,12*Wi,Q.height,8,-15,12,30)}}n.restore();let U=p+.34*(e.face-p),_t=.57+e.chomp*(1.4+Kt(v*2));P(Xn,[16*U-1.65,1.5,16*U+1.65,1.53-.1*b,16*U+1,1.6+_t,16*U-1,1.5+_t]),e.chomp>.25&&I("#ff9877",16*U-.8,1.7+_t*.6,16*U+.8,1.7+_t*.6);for(let Q of[-1,1]){let oe=Nn(1+Math.min(0,Q*U)*3.3+.28,0,1);if(!oe)continue;n.globalAlpha=A;let he=Q*U<0?Q*(5+no(U)*9):(r===2||r===6?5:6)*U+Q*5,je=-d*.29;n.save(),n.translate(he,je);let Ee=r===10?1.81:r===7?3.15:2.57;n.scale(oe*Ee/2.5,(.65+.35*oe)*Ee/2.5),n.drawImage(Z1(e.k),-2.86,-2.86,5.72,5.72),n.restore();let Ge=e.wing,jt=[.89,1,.82,.79,1.75,.86,.9,.7,1.74,.98,.7,.95][r],mt=5*p+Q*(1-b)*5,D=S+.55*Q*(1-b)+.41*Q*e.turn,C=Kt(D+.22*Kt(D)),X=f.fan*(1-.36*e.effort+.46*x)*(1-Ge),Z=-(8+Ge*8+1.45*X*Tl(D))*p*jt+Q*(1-b)*(8+2*C)*oe,ie=1.56+C*X*1.72+Ge*8+M(-4)*.47,K=jt*(4.1+X*Tl(D-.43)+Ge*2+1.16*x),Fe=[0,1,5,7,8,9].includes(r)?h:l,pe=r===4||r===10,Ae=xe=>mt+Z*(pe?1-.66*xe:1-.35*xe*xe+.07*Kt(xe*3)),Ce=xe=>ie+K*(pe?xe*.62:xe)+X*.94*(Kt(D-xe*1.28)-Kt(D)),ae=[mt,.6,mt+Z*.72,ie-.47];for(let xe=0;xe<=5;xe++)ae.push(Ae(xe/5),Ce(xe/5));ae.push(mt+Z*.34,Ce(1)-.55,mt,2.85),n.globalAlpha=A*oe*.88;let ye=n.createLinearGradient(mt,0,mt+Z,ie+K*.68);if(ye.addColorStop(0,a),ye.addColorStop(.37,Fe),ye.addColorStop(.81,(r===4?h:Fe)+"c0"),ye.addColorStop(1,c+"da"),P(ye,ae,.62),w)for(let xe=0;xe<5;xe++){let Se=xe/5;I(r===0?Xn:c+"ef",Ae(Se),Ce(Se),Ae(Se+.2),Ce(Se+.2),r===0?.65:.38)}if(w){for(let xe=0;xe<4;xe++){let Se=.1+.25*xe;I(xe%2?"#ffffff97":"#15254e66",mt,1+xe*.34,Ae(Se),Ce(Se),r===8?.76:.33)}I("#fffccebe",mt,.67,mt+Z*.72,ie-.39,.57)}if(r===8)for(let xe=0;xe<5;xe++){let Se=xe*.25;I(xe%2?c:h,mt,1+xe*.42,Ae(Se)+Z*(.1+.09*Tl(xe)),Ce(Se)+xe*.91,1.14),I(Xn,Ae(Se)-Z*.18,Ce(Se)*.9,Ae(Se)-Z*.13,Ce(Se)*.94,.94)}}if(n.globalAlpha=A,o&&w)for(let Q=0;Q<3;Q++){let oe=.12+1.07*(.5+.5*Kt(e.clock*3+Q*2))**3,he=Tl(e.clock*.66+Q*2.1)*21,je=Kt(e.clock*.66+Q*2.1)*17;n.fillStyle="#fffdba",n.fillRect(he-.45,je-oe,.9,2*oe),n.fillRect(he-oe,je-.45,2*oe,.9)}n.restore()}var{sin:io,cos:rM,PI:sp}=Math,rp=new Image;sn(rp,"panorama.png");var Mf=["#bde6f1","#56ffcd","#59cfff","#e2a1ff","#ffcd54"],oM=["#154566","#075259","#103f87","#48247a","#52294a"],ms="#ffcc65",$1="#092346";function di(n,e,t,i,s){e=Math.round(e),t=Math.round(t),i=Math.round(i),!(i<1)&&(W(n,e-1,t-i,2,2*i,s),W(n,e-i*.7,t-1,i*1.4,2,s),i>4&&W(n,e-2,t-2,4,4,J))}function so(n,e,t,i,s){st(n,s,[e,t-i,e+i,t,e,t+i,e-i,t],1.5),st(n,"#ffffff97",[e-i+1,t,e,t-i+1,e,t]),st(n,"#0e194556",[e,t,e+i-1,t,e,t+i-1]),W(n,e-1,t-2,2,2,J)}function ro(n,e,t,i,s,r,o){for(let[a,l]of[de,"#ac6939",J,r,de,o].entries()){let c=[0,2,4,5,7,9][a];re(n,e+c,t+c,i-2*c,s-2*c,l,Math.max(2,11-c))}for(let a of[-1,1])for(let l of[-1,1])n.save(),n.translate(a===1?e:e+i,l===1?t:t+s),n.scale(a,l),De(n,ms,2,5,37,15,27,15,15,27,15,37,5),so(n,14,14,7,r),W(n,5,35,3,15,J),W(n,35,5,15,3,J),n.restore()}function K1(n,e){ro(n,52,100,301,452,ms,"#0e4163"),n.save(),n.translate(202,322);for(let t=-8;t<=8;t++)for(let i=-5;i<=5;i++){let s=i*24+t%2*12,r=t*24;Math.abs(s)>128||(De(n,"#1b5770",1,s-11,r,s,r-10,s+11,r,s,r+10,s-11,r),Re(n,s,r,1,"#25849a"))}for(let t of[110,103,87,82])n.beginPath(),n.arc(0,0,t,0,sp*2),n.strokeStyle=t%2?ms:"#63d4ce",n.lineWidth=2,n.stroke();for(let t=0;t<32;t++){let i=t*sp/16+e*.39;so(n,95*rM(i),95*io(i),t%4===0?8:3,t%4===0?ms:"#53e2ed")}qe(n,0,0,88,"#3fe7eeab");for(let t=-5;t<=5;t++)n.save(),n.translate(0,36),n.rotate(t*.2),re(n,-10,-94+Math.abs(t)*4,20,93-Math.abs(t)*4,"#9d5a36",6),re(n,-8,-93+Math.abs(t)*4,16,91-Math.abs(t)*4,ms,5),W(n,-6,-86+Math.abs(t)*4,4,53,J),n.restore();Re(n,0,4,24,$1),Re(n,0,4,21,"#51bcd1"),Re(n,0,0,17,"#ccfff5"),Re(n,-6,-6,6,"white"),di(n,12,-11,8,J);for(let t of[-1,1]){so(n,0,149*t,12,ms);for(let i of[-1,1])De(n,ms,2,i*16,149*t,i*72,149*t)}n.restore()}function Us(n,e,t,i,s,r,o){e.k=t,e.pitch=.045*io(i*1.87),e.effort=.38,hi(e,i,1,2),wn(n,e,s,r,o)}function wf(n,e,t,i,s,r,o){let a=zi(e.score),l=Mf[a],c=e.id>=Xe,h=Ne(e.id),d=ft[h],u=c?at((s-.33)/.38):1;if(ro(n,52,100,301,452,l,oM[a]),a>=2){n.save(),n.beginPath(),n.rect(62,110,281,432),n.clip();let g=n.createLinearGradient(64,540,340,114);g.addColorStop(0,"#080f37cc"),g.addColorStop(.36,l+"33"),g.addColorStop(.59,"#050d37aa"),g.addColorStop(1,l+"4f"),n.fillStyle=g,n.fillRect(62,110,281,432);for(let b=0;b<13;b++){let y=62+b*23;st(n,b%2?"#ffffff0b":"#0008321c",[y,110,y+23,110,y+11,151]),st(n,b%2?"#ffffff0b":"#0008321c",[y,350,y+23,350,y+11,396])}let p=i*88%580-90;for(let b of[0,15,24])st(n,b?"#fff6c129":"#fff6c143",[p+b,110,p+b+7,110,p+b-95,542,p+b-102,542]);n.restore();for(let b of[-1,1]){n.save(),n.translate(202,372),n.scale(b,1);for(let v=0;v<4;v++){let _=91+10*v;De(n,l,1.4,_,-4,_+4,0,_,4)}so(n,135,0,5,l);for(let v of[-152,-118,-82])so(n,144,v,4,l);let y=(i*.25+(b===1?.5:0))%1;di(n,145,-251+405*y,7,J),n.restore()}}re(n,65,152,275,197,de,4),n.save(),n.beginPath(),n.rect(68,155,269,191),n.clip(),e.zone?n.drawImage(jd(e.zone),0,0,405,389,68,155,269,191):rp.naturalWidth&&n.drawImage(rp,68,155,269,191),W(n,68,155,269,191,"#00194345"),qe(n,202,247,144,l+"87");for(let g=0;g<9;g++){let p=36+43*g+14*io(g+i*.64);st(n,"#ddfff523",[p,155,p+7,155,p-22,346,p-48,346])}for(let g of[-1,1]){let p=202+g*122;Ft(n,1,p,357,.88,i),Ft(n,e.zone===2?4:0,p-g*15,354,.64,i),Ft(n,2,p-g*36,360,.7,i)}for(let g=0;g<23;g++){let p=73+g*87%254+4*io(g+i),b=350-(g*31+i*18)%202;n.beginPath(),n.arc(p,b,1+g%3,0,2*sp),n.strokeStyle="#cafaff9a",n.lineWidth=1,n.stroke()}let f=g=>Us(n,t,g,i,212+7*io(i*1.4),245+6*io(i*2),h>=12?3.53:h===6?3.08:h===8?3.2:h===10?3.35:h===4?3.58:4.05);if(u<1&&f(h),u>0&&(n.save(),n.beginPath(),n.rect(68,155,269*u,191),n.clip(),f(e.id),n.restore()),c&&u>0&&u<1){let g=68+u*269;qe(n,g,241,99,"#fff2a4e6"),W(n,g,155,3,191,J)}if(c||e.species>=350)for(let g=0;g<14;g++)di(n,85+g*71%232,172+g*41%148,3+4*io(i*4+g*14),c?ms:J);n.restore();for(let g=0;g<a+1;g++)so(n,202+20*(g-a/2),155,7,l);ee(n,mr[a],202,129,20,l);for(let g of[-1,1])De(n,l,1.5,202+g*36,128,202+g*91,128),so(n,202+g*98,128,5,ms);e.species>=350&&(re(n,76,165,70,22,$1),ee(n,"\u7A00\u6709\u7269\u79CD",111,177,13,ms)),c&&u>.55&&(re(n,247,165,82,22,"#632166"),ee(n,yn(e.id),288,177,14,"#fff1ac"));let m=c&&u>.55?ot[e.id]:d.name;ee(n,m,202,372,23,J),re(n,71,395,263,118,"#061d40",5);let x=Math.round(at((s-(c?.58:.12))/.84)*e.score);ee(n,"\u8BC4\u5206",117,424,15,"#b2dbec"),ee(n,String(x),199,423,36,l),ee(n,"/ 1000",279,426,16,J),W(n,84,448,237,5,"#274262"),W(n,84,448,237*x/1e3,5,l),[e.species,e.colour,e.form,e.skill].forEach((g,p)=>{let b=113+60*p;ee(n,["\u7269\u79CD","\u82B1\u8272","\u54C1\u76F8","\u9493\u6280"][p],b,471,13,"#a5d1e7"),ee(n,String(g),b,494,17,J)}),ee(n,o?"\u56FE\u9274\u65B0\u6536\u5F55":r?"\u5237\u65B0\u6700\u9AD8\u5206":"\u56FE\u9274\u5DF2\u6536\u5F55",202,527,14,J);for(let g of[-1,1])di(n,202+g*69,527,6,l)}var pi=[{at:1,name:"\u6D77\u98CE\u5927\u5385",title:"\u6D77\u8FB9\u5C0F\u9C7C\u9986",tank:"\u6D77\u84DD\u7F38",light:"#63edff",dark:"#11658e"},{at:5,name:"\u73CA\u745A\u82B1\u56ED",title:"\u4EBA\u6C14\u6C34\u65CF\u9986",tank:"\u7EEF\u73CA\u745A\u7F38",light:"#ffad92",dark:"#a54360"},{at:10,name:"\u7FE1\u7FE0\u85FB\u6797",title:"\u6D77\u6D0B\u63A2\u7D22\u9986",tank:"\u7FE1\u7FE0\u7F38",light:"#80ffd2",dark:"#127765"},{at:15,name:"\u6708\u5149\u6C34\u6BCD\u5385",title:"\u73CD\u7A00\u9C7C\u7C7B\u9986",tank:"\u6708\u6676\u7F38",light:"#dabaff",dark:"#6141aa"},{at:20,name:"\u6DF1\u6D77\u9057\u8FF9",title:"\u6D77\u6D0B\u535A\u7269\u9986",tank:"\u6C89\u91D1\u7F38",light:"#ffd26b",dark:"#98612e"},{at:30,name:"\u6781\u5149\u9CB8\u6E7E",title:"\u68A6\u5E7B\u6D77\u6D0B\u4E16\u754C",tank:"\u6781\u5149\u7F38",light:"#99ffff",dark:"#3856c4"}],Sf=n=>n.wing??0;var Xi=n=>pi.filter(e=>e.at<=n).length,op=t1;var PA=ot.map((n,e)=>new It(e,0,0,1));var{sin:ap,cos:aM}=Math;function El(n){let e=n*.255-.46;return{x:202-79*ap(e),phase:e,depth:aM(e),lift:ap(n*.64)*5+ap(e*2)*5}}var{abs:cp,sin:ma,cos:Ef,hypot:Al,exp:lp,random:pa,min:Cl,max:Tf}=Math,lM=()=>({target:null,bites:0,rest:0,pause:0,dir:1});function Rl(n,e,t){let i=n*(.35+e*.055)+e*2.55-t*.054,s=t*8.9,r=405*(.5+.36*ma(i))+Ef(s)*22,o=[.32,.68,.55][e]*720+ma(i*2+e)*52.56+ma(s)*36+ma(n*2+s)*2;e===2&&(o+=Nn((140-cp(r-El(n).x))/86,0,1)*51);let a=Math.tanh(Ef(i)*5);return{x:r,y:o,face:a,pitch:.22*Ef(i*2+e)*a}}var Af=class{constructor(e=!1){this.main=e}main;food=[];effects=[];scouts=[];states=new WeakMap;eaten=0;cooldown=0;last=-10;message="";state(e){let t=this.states.get(e);return t||(t=lM(),this.states.set(e,t)),t}sprinkle(e,t,i){if(this.cooldown>0)return!1;this.cooldown=.38,this.last=t,this.message="";let s=this.main?12:Math.min(10,2+i.length*2);if(!this.main&&!i.length)return this.message="\u7A7A\u7F38 \xB7 \u5148\u653E\u5165\u5C0F\u9C7C",!1;if(!this.main&&i.every(o=>this.state(o).rest>0))return this.message="\u5C0F\u9C7C\u5403\u9971\u5566\uFF0C\u4F11\u606F\u4E00\u4F1A\u513F",!1;if(this.food.length>=s*2)return this.message="\u7B49\u5C0F\u9C7C\u5403\u5B8C\u518D\u6492\u5427",!1;if(this.main){let o=[];for(let a=0;a<3;a++)for(let l=0;l<(a===1?19:14);l++){if(this.scouts.some(d=>d.id===a&&d.j===l))continue;let c=Rl(t,a,l),h=Rl(t+.01,a,l);o.push({...c,id:a,j:l,vx:(h.x-c.x)*100,vy:(h.y-c.y)*100,returning:0})}o.sort((a,l)=>Al(a.x-e,a.y-80)-Al(l.x-e,l.y-80));for(let a of this.scouts){let l=Cl(1,a.returning/4),c=l*l*(3-2*l),h=Rl(t,a.id,a.j);for(let d of["x","y","face","pitch"])a[d]+=(h[d]-a[d])*c;a.returning=0}this.scouts.push(...o.slice(0,Tf(0,16-this.scouts.length)))}let r=Nn(e,this.main?16:54,this.main?389:351);this.effects.push({x:r,y:82,kind:"surface",age:0});for(let o=0;o<s;o++){let a=(o+pa())/s-.5;this.food.push({x:r+a*41,y:77,vx:a*162+(r<70?70:r>335?-70:0),speed:24+pa()*18,age:-pa()*.25,seed:pa()*6.28})}return!0}bite(e,t,i,s){this.food.splice(this.food.indexOf(t),1),this.eaten++,e.target=null,e.bites++,e.pause=.58+pa()*.35,e.dir=i<70?1:i>335?-1:i>t.x?1:-1,this.effects.push({x:t.x,y:t.y,kind:"bite",fish:s,age:0}),e.bites>=2&&(e.rest=16+pa()*6,e.bites=0,this.effects.push({x:t.x,y:t.y,kind:"full",age:0}))}steer(e,t,i,s){let r=this.state(e),o=!this.main;r.rest=Tf(0,r.rest-i),r.pause=Tf(0,r.pause-i);let a=S=>o?28.35+.86*S.x:S.x,l=S=>o?122.4+(S.y-135)*1.735:S.y,c=a(e),h=l(e);if(r.pause>.52)return{x:e.vx*.32,y:e.vy*.22};if(r.pause>0)return{x:r.dir*(o?64:85),y:o?49:90};if(r.rest>0||!this.food.length){r.target=null;return}if(!r.target||!this.food.includes(r.target)){r.target=null;let S=1/0;for(let E of this.food){if(o&&Ht(Ne(e.k))&&(E.y<364||cs(Ne(e.k))&&cp(c-E.x)*s>42)||E.age<.15||E.y>(o?472:545))continue;let T=Al((c-E.x)*s,h-E.y);for(let M of t)this.states.get(M)?.target===E&&(T+=o?42:15);T<S&&(r.target=E,S=T)}}let d=r.target;if(!d)return;if(d.y>(o?480:550)){r.target=null;return}let u=(d.x-c)*s,f=d.y-h,m=Al(u,f)||.001,x=o?Cl(1.48,s*1.04)*28*e.size*e.density:7,g=o?10:5,p=u*e.face;if(m<x+g&&(o&&Ht(Ne(e.k))||p>=-3||m<g)&&f<x*.8+g)return this.bite(r,d,c,e),{x:r.dir*20,y:16};let b=o?129+ft[Ne(e.k)].speed:151,y=Cl(b,45+m*1.5),v=u/m*y,_=f/m*y+d.speed*.67;for(let S of t){if(S===e)continue;let E=(c-a(S))*s,T=h-l(S),M=Al(E,T)||1,w=o?51:16;if(M<w){let A=(w-M)*Cl(1,m/64)*(o?2.6:4);v+=E/M*A,_+=T/M*A}}return{x:v/s/(o?.86:1),y:_/(o?1.735:1)}}step(e,t,i,s){this.cooldown=Tf(0,this.cooldown-e);for(let r of this.food)r.age+=e,!(r.age<0)&&(r.vx*=lp(-e*2.1),r.x=Nn(r.x+e*(r.vx+7*ma(r.age*2+r.seed)+3*Ef(t)),this.main?12:52,this.main?393:353),r.y+=e*(r.speed*(1-lp(-r.age*3))+5*ma(r.seed+r.age*3)));if(this.food.length&&(this.food=this.food.filter(r=>r.y<565&&r.age<17)),this.effects.length&&(this.effects=this.effects.filter(r=>(r.age+=e)<1.05)),!this.main){for(let r of i){let o=this.states.get(r);r.feeding=o||this.food.length?this.steer(r,i,e,s):void 0,r.chomp=o&&o.pause>0?Cl(1,o.pause*2):0}return}for(let r of this.scouts){let o=this.steer(r,this.scouts,e,s),a=Rl(t,r.id,r.j);r.returning=o?0:r.returning+e;let l=1-lp(-e*(o?6:3));r.vx+=((o?.x??Nn((a.x-r.x)*2,-170,170))-r.vx)*l,r.vy+=((o?.y??Nn((a.y-r.y)*2,-180,180))-r.vy)*l,r.x=Nn(r.x+e*r.vx,6,399),r.y=Nn(r.y+e*r.vy,72,630),r.face+=(Math.tanh(r.vx/15)-r.face)*l,r.pitch+=(Math.atan2(r.vy,cp(r.vx)*s+20)*r.face-r.pitch)*l}this.scouts.length&&(this.scouts=this.scouts.filter(r=>r.returning<4||this.state(r).rest>0))}report(e){let t=this.main?this.scouts:e;return{pellets:this.food.length,eaten:this.eaten,chasing:t.filter(i=>this.states.get(i)?.target).length,full:t.filter(i=>(this.states.get(i)?.rest??0)>0).length}}};var hp=[3,5,10,15,20,25,30];function qi(n=1){let e=0;for(;e<hp.length&&n>=hp[e];)e++;return e}var Q1=n1;var Pl=["\u7EA2\u73CA\u745A","\u6C34\u8349","\u7901\u77F3","\u7D2B\u73CA\u745A","\u6D77\u85FB","\u5375\u77F3"];var{sin:Fs,cos:Il,PI:cM}=Math,hM=new Image,fM=new Image,uM=new Image;sn(hM,"sand.png");sn(fM,"ocean.png");sn(uM,"panorama.png");function Ll(n,e,t,i){n.save(),n.globalCompositeOperation="screen";let s=n.createLinearGradient(0,0,0,i*.88);s.addColorStop(0,"#adfff8"),s.addColorStop(.35,"#62eef593"),s.addColorStop(1,"#3b95f900");for(let r=0;r<19;r++){let o=(r*.081-.29)*t+Fs(e*.41+r*.7)*t*.027,a=i*(-.13+.056*Fs(e*.44+r*.25))-(o-t*.5)*.18,l=2+t*(.006+.026*(1+Il(r*3.75+e*.34)));for(let c=0;c<2;c++){let h=c?l*.35:l;n.globalAlpha=(c?.083:.052)*(1+.7*Fs(r*9+e*.67)),n.fillStyle=s,n.beginPath(),n.moveTo(o-h,0),n.lineTo(o+h,0),n.lineTo(o-a+h*2.2,i*.88),n.lineTo(o-a-h*2.2,i*.88),n.closePath(),n.fill()}}n.restore()}function Dl(n,e,t,i,s){n.save(),n.globalCompositeOperation="screen";let r=Math.max(t/13,i*.086),o=i*(1-s),a=Math.ceil(t/r)+2;function l(h,d){let u=h*3.26+d*6.74,f=d*.73+h*1.6,m=(d+.18*Fs(e*.97+u)+.14*Il(f-e*.59))/7;return[(h-.5+d%2*.5+.24*Fs(e*.74+f)+.13*Il(u-e*1.23))*r,i*s+o*(.44*m+.56*m*m)]}let c=Array.from({length:a},(h,d)=>l(d,0));for(let h=1;h<=8;h++){let d=Array.from({length:a},(u,f)=>l(f,h));for(let u=1;u<a-1;u++){let[f,m]=d[u];for(let x of[0,1]){let[g,p]=c[u+x-1+h%2],b=.5+.5*Fs(e*1.32+u*7.2+h*4.68+x*2.76);n.beginPath(),n.moveTo(f,m),n.quadraticCurveTo((f+g)*.5+r*.16*Fs(h*3+e+u),(m+p)*.5+o*.023*Il(u*4-e+x),g,p),n.strokeStyle="#8affff",n.lineWidth=3.3,n.globalAlpha=.016+.061*b,n.stroke(),n.strokeStyle="#fffad7",n.lineWidth=.57+b*.87,n.globalAlpha=.05+.24*b**3,n.stroke()}}c=d}n.restore()}function kl(n,e,t,i){n.save(),n.globalCompositeOperation="screen";for(let s=0;s<110;s++){let r=s%7/7,o=i-(s*59+e*(3+r*10))%i,a=s*127.3%t+Fs(e*.61+s+o*.013)*(5+r*8);if(n.globalAlpha=(.27+.21*Il(e*1.5+s))*(.62+r),s%9===0){let l=1.15+2.3*(.5+.5*Fs(s*6.7));n.beginPath(),n.arc(a,o,l,0,2*cM),n.strokeStyle="#87ffff",n.lineWidth=.65,n.stroke(),n.fillStyle="#ffffff",n.fillRect(a-l*.65,o-l*.76,1.22,1.12)}else n.fillStyle="#b7faff",n.fillRect(a,o,.72+r,.72+r)}n.restore()}var x6=ot.map((n,e)=>new It(e,0,0,1));var{sin:mi,cos:Ul,atan2:pM,hypot:mM,max:ao,min:lo,PI:gM}=Math,On=380,co=170,Cf=document.createElement("canvas");Cf.width=On;Cf.height=co;var eg=Cf.getContext("2d"),tg=eg.createImageData(On,co),ei=new Uint32Array(tg.data.buffer),up=new Float32Array(On*co),yt=(n,e,t)=>4278190080|lo(255,t)<<16|lo(255,e)<<8|lo(255,n),oo=[[-132,.1,.1],[-131,6,21],[-128,12,31],[-120,18,37],[-102,24,39],[-78,28,37],[-53,31,33],[-28,31,29],[0,27,24],[36,20,16],[67,13,10],[98,7,6],[112,5,4],[120,6,3]],ng=new Uint32Array(256*80);for(let n=0;n<80;n++)for(let e=0;e<256;e++){let t=e-132,i=n-40,s=oo.findIndex(([x])=>x>=t),r=oo[ao(0,s-1)]??oo[0],o=oo[s]??oo[oo.length-1],a=r[1]+(o[1]-r[1])*(t-r[0])/(o[0]-r[0]||1),l=i/a+.032*mi(e*.12)+.012*Ul(e*.51),c=l>.34?l>.75?yt(149,203,223):yt(213,238,242):l>.22?yt(113,185,212):l>.09?yt(39,131,177):l<-.52?yt(14,61,112):l<-.17?yt(17,78,134):yt(21,98,148),h=Math.floor((i+40)/8),d=Math.floor((e+h%2*6)/12),u=(e+h%2*6)%12-5.5+1.3*mi(3*h+d),f=(i+40)%8-4+mi(d*8+h);l<.24&&((e+Math.round(i*.13)+100)%24<=1&&(c=yt(43,128,170)),Math.abs((i+40)%16-8)<.7&&(c=yt(48,124,166)),Math.abs(l+.17)<.035&&t>-86&&(c=yt(65,158,194)),u*u+f*f<6.9&&(c=yt(71,158,189)),u*u+f*f<3.2+1.95*mi(h*8+d)&&(c=f<.3?yt(218,252,248):yt(155,222,237))),t<-114&&Math.abs(i-6+(t+132)*.17)<1.4&&(c=yt(154,211,226)),t<-114&&Math.abs(i-4+(t+132)*.17)<1.7&&(c=yt(10,32,65)),t<-128&&i>1&&i<6&&(c=yt(19,35,65));for(let x=0;x<5;x++)i>-6&&i<11&&Math.abs(t+80-x*4-.023*i*i)<1&&(c=yt(13,59,110));i>-8&&i<10&&t>=-80&&t<=-61&&Math.abs((t+80-.023*i*i)%4-1.35)<.54&&(c=yt(98,187,210));let m=mM(t+111,i+2);m<4.5&&(c=m>3.42?yt(102,214,225):m<2&&i<-2?yt(252,255,255):yt(6,20,44)),ng[n*256+e]=c}function fp(n,e,t,i=!1){let s=e.x-n.x,r=e.y-n.y,o=t.x-n.x,a=t.y-n.y,l=s*a-r*o;if(Math.abs(l)<.001)return;let c=ao(0,Math.floor(lo(n.x,e.x,t.x))),h=lo(On-1,Math.ceil(ao(n.x,e.x,t.x))),d=ao(0,Math.floor(lo(n.y,e.y,t.y))),u=lo(co-1,Math.ceil(ao(n.y,e.y,t.y)));for(let f=d;f<=u;f++)for(let m=c;m<=h;m++){let x=((m-n.x)*a-(f-n.y)*o)/l,g=((f-n.y)*s-(m-n.x)*r)/l,p=1-x-g;if(x<-1e-4||g<-1e-4||p<-1e-4)continue;let b=p*n.z+x*e.z+g*t.z,y=f*On+m;if(b<=up[y])continue;up[y]=b;let v=Math.round(p*n.s+x*e.s+g*t.s)+132,_=Math.round(p*n.h+x*e.h+g*t.h)+40,S=i?yt(24,101,156):ng[_*256+v];if(i){let T=Math.abs(p*n.d+x*e.d+g*t.d),M=T>3?T:_+86,w=Math.floor(M/7),A=(v+w%2*4)%9-4,P=M%7-3;S=yt(18,76,133),(v+w*2)%13===0&&(S=yt(32,103,154)),A*A+P*P<3.1&&(S=yt(72,157,189)),A*A+P*P<1.48&&(S=yt(151,221,231)),(T>82||_<-10||v>281)&&(S=yt(69,158,201))}if(!i&&_<39){let T=p*n.d+x*e.d+g*t.d;if(v<10&&_<37||_<25&&Math.abs(T)<20){let M=Math.round(T/8),w=T-M*8,A=(v+64+M%2*5)%11-5;S=A*A+w*w<3.4?yt(189,226,238):yt(17,83,141)}}let E=p*n.l+x*e.l+g*t.l;ei[y]=yt((S&255)*E,(S>>8&255)*E,(S>>16&255)*E)}}function dp(n,e,t){let i=El(e),s=i.phase;up.fill(-999),ei.fill(0);let r=[],o=0,a=0;for(let f=-132;f<=165;f++){let m=s-f*.003,x=pM(-.59*mi(m),Ul(m))+.07*mi(e*2.25-f*.024)+.43*(ao(0,f+45)/210)**2*mi(e*2.25-f*.029),g=Ul(x),p=mi(x);r.push({x:o,z:a,dx:g,dz:p}),o+=g,a+=p}let l=r[132];function c(f,m,x,g){let p=r[f+132],b=p.z-l.z+p.dx*x;return{x:On/2+p.x-l.x-p.dz*x,y:co/2+m+b*.115+f*.038*mi(e*.65)+2*mi(e*1.6-f*.015),z:b,d:x,s:f,h:m,l:g}}let h=[];for(let[f,m,x]of oo){let g=[];for(let p=0;p<=32;p++){let b=p*gM/16,y=Ul(b),v=mi(b),_=.17*ao(0,mi(f*.12+y*6+e*.95)+Ul(f*.07-v*5-e*1.35)-.8);g.push(c(f,-m*y,x*v,.9+.31*y+.13*Math.abs(v)+_)),p&&h.length&&(fp(h[p-1],h[p],g[p]),fp(h[p-1],g[p],g[p-1]))}h=g}function d(f){let m=f.map(([x,g,p,b])=>c(x,g,p,b));for(let x=1;x<m.length-1;x++)fp(m[0],m[x],m[x+1],!0)}d([[-19,-21,0,1.3],[6,-52,0,1.5],[12,-55,0,1.4],[18,-35,0,.9],[35,-14,0,.7]]),d([[54,-11,0,1],[70,-26,0,1.45],[81,-8,0,.8]]);for(let f of[-1,1]){let m=mi(e*1.55+f*.38)*6;d([[-64,7,f*26,1.17],[-51,13,f*49,1.2],[-7,33+m,f*89,.98],[3,40+m,f*88,.75],[-22,21,f*38,.62],[-34,7,f*19,.72]]),d([[24,10,f*11,1],[54,25,f*28,.92],[59,24,f*27,.72],[48,9,f*8,.8]])}d([[109,0,0,1],[127,-19,0,1.25],[155,-48,0,1.4],[150,-30,0,1.2],[132,0,0,.86]]),d([[109,0,0,1],[132,0,0,.86],[152,35,0,.72],[137,28,0,.9],[119,11,0,1.08]]);for(let f=On;f<ei.length-On;f++)ei[f]&&(!ei[f-1]||!ei[f+1]||!ei[f-On]||!ei[f+On])&&(ei[f]=yt(6,53,99));for(let f=2*On;f<ei.length-On;f++)ei[f]&&ei[f-On]&&!ei[f-2*On]&&(ei[f]=yt(108,216,237));eg.putImageData(tg,0,0);let u=(t?1:.81)*(1+.09*i.depth);n.save(),n.imageSmoothingEnabled=!1,n.drawImage(Cf,i.x-On*u/2,(t?344:115)+i.lift*(t?2:1)-co*u/2,On*u,co*u),n.restore()}var{sin:E6,cos:A6,PI:C6}=Math,xM=new Image,bM=new Image;sn(bM,"panorama.png");sn(xM,"ocean.png");function Rf(n,e,t,i){Ll(n,e,t,i),Dl(n,e,t,i,.855),kl(n,e,t,i)}var ig=new Image;sn(ig,"panorama.png");var pp=ft.map((n,e)=>{let t=new It(e,0,0,1);return t.size=1,t}),vM=Array.from({length:12},()=>{let n=document.createElement("canvas");n.width=172,n.height=100;let e=n.getContext("2d");return e.scale(2,2),{canvas:n,ctx:e,kind:-1,frame:-1}}),Os="#071f42",Nl="#fff0c6",ho="#ffce62",Fl="#73f4e4";function Bt(n,e,t,i,s=14,r=Nl){n.fillStyle=r,n.textAlign="center",n.textBaseline="middle",n.font="bold "+s+'px "Microsoft YaHei",sans-serif',n.fillText(e,t,i)}function Ns(n,e,t,i,s,r,o=Os){n.fillStyle=r,n.strokeStyle=o,n.lineWidth=2,n.beginPath(),n.roundRect(e,t,i,s,6),n.fill(),n.stroke(),n.fillStyle="#ffffff22",n.fillRect(e+4,t+2,i-8,2)}var Pf=class{constructor(e){this.g=e;this.model.size=1}g;page="closed";card=!1;shelf=0;index=0;archive=new cf;morph=0;get rare(){return this.morph>0}model=new It(0,172,236,1);select(e){this.index=e,e<Xe&&(this.shelf=Math.floor(e/12)),e===Xe&&(this.morph=0),this.model=new It(e+this.morph*Xe,172,236,1),this.model.size=1,Ht(e)&&(this.model.y=320)}step(e){this.page==="book"&&this.index!==Xe&&this.model.update(e,[this.model],!1,()=>{})}close(){if(this.archive.open){this.archive.open=!1;return}if(this.card){this.card=!1;return}this.page="closed"}down(e,t){if(this.card){this.card=!1;return}if(this.page==="book"&&this.index!==Xe&&e>205&&t>=97&&t<144&&this.g.save.best?.[this.model.k]){this.card=!0;return}if(t<65&&e<92){this.close();return}if(this.page==="map"){let r=Math.floor((t-132)/165);r>=0&&r<3&&e>20&&e<385&&t-132-r*165<146&&this.g.goFishing(r);return}if(t<65&&e>303){this.select(this.index===Xe?this.shelf*12:Xe);return}if(t>=284&&t<333&&this.index!==Xe){this.morph=Math.max(0,Math.min(3,Math.floor((e-12)/96))),this.select(this.index);return}if(t>=384&&t<=432&&this.index!==Xe){let r=ft[this.index].zones;for(let o=0;o<r.length;o++)Math.abs(e-162-o*143)<69&&this.g.goFishing(r[o]);return}let i=Math.floor((e-12)/96),s=Math.floor((t-459)/78);s>=0&&s<3&&i>=0&&i<4&&this.select(this.shelf*12+s*4+i)}render(e){let t=this.g,i=Bd(t.save),s=t.time;if(e.save(),e.fillStyle=Os,e.fillRect(0,0,405,720),Ns(e,12,14,73,38,Nl),Bt(e,"\u2039 \u5C55\u5385",48,33,15,Os),this.page==="map"){Bt(e,"\u9009\u62E9\u6D77\u57DF",203,35,21),Bt(e,"\u6BCF\u7247\u6D77\u57DF\u90FD\u6709\u4E13\u5C5E\u7269\u79CD\u548C\u7A00\u6709\u82B1\u8272",202,91,14,Fl),fn.forEach((c,h)=>{let d=132+165*h;Ns(e,18,d,369,145,["#15547d","#553963","#105c62"][h],"#eac689"),Bt(e,c,101,d+28,18),Bt(e,"\u51FA\u53D1  \u203A",339,d+28,16,ho);let u=ft.map((f,m)=>f.zones.includes(h)?m:-1).filter(f=>f>=0).slice(0,6);u.forEach((f,m)=>{let x=pp[f];x.k=f,hi(x,s,1,m),wn(e,x,22+(m+.5)*361/u.length,d+77,.82),Bt(e,ft[f].name,22+(m+.5)*361/u.length,d+115,u.length>6?10:11)})}),Bt(e,"\u8D77\u9C7C\u540E\u81EA\u52A8\u6536\u5F55\uFF0C\u653E\u751F\u4E5F\u4F1A\u4FDD\u7559\u7EAA\u5F55",202,662,14),e.restore();return}let r=this.index===Xe,o=ft[this.index],a=this.model.k;if(this.card&&t.save.best?.[a]){Bt(e,"\u6700\u9AD8\u5206\u6536\u85CF\u5361",202,56,22,ho),wf(e,t.save.best[a],pp[this.index],s,4,!1,!1),Bt(e,"\u8F7B\u89E6\u8FD4\u56DE\u56FE\u9274",202,619,16,Fl),e.restore();return}if(Bt(e,"\u6D77\u6D0B\u56FE\u9274",202,33,21),Ns(e,313,14,80,38,ho),Bt(e,r?"\u7269\u79CD":"\u9CB8\u9CA8",353,33,15,Os),Bt(e,"\u7269\u79CD  "+Id(i)+" / "+Xe+"     \xB7     \u82B1\u8272  "+i.filter(Boolean).length+" / "+ot.length,202,75,14,Fl),e.save(),e.beginPath(),e.roundRect(13,97,379,180,9),e.clip(),e.drawImage(ig,12,96,381,182),e.translate(0,96),Rf(e,s,405,180),r)e.translate(202,92),e.scale(.82,.82),e.translate(-202,-344),dp(e,s,!0);else{let c=this.model,h=Ht(this.index);h&&(e.fillStyle="#07184466",e.beginPath(),e.ellipse(202+(c.x-202)*.47,167,52,5,0,0,Math.PI*2),e.fill()),wn(e,c,202+(c.x-202)*.47,h?132+(c.y-320)*.67:93+(c.y-232)*.11,this.index>=12?2.84:this.index===6?2.45:this.index===8?2.75:this.index===10?2.86:3.22)}e.restore(),Ns(e,23,105,r?88:100,24,"#082644cf"),Bt(e,r?"\u9547\u9986\u751F\u7269":i[a]?t.save.stock[a]?"\u5728\u9986 \xD7 "+t.save.stock[a]:"\u5DF2\u6536\u5F55 \xB7 \u653E\u751F":"\u672A\u6536\u5F55 \xB7 \u9884\u89C8",r?67:73,117,12,r||i[a]?ho:Nl);let l=t.save.best?.[a];!r&&l&&(Ns(e,215,105,166,24,"#082644e6"),Bt(e,mr[zi(l.score)]+" \xB7 \u6700\u9AD8 "+l.score+" \u5206 \u203A",298,117,13,ho)),r?Bt(e,"\u6211\u7684\u6C34\u65CF\u4E16\u754C  \xB7  \u4E3B\u7F38\u5E38\u9A7B",202,308,15,ho):pr.forEach((c,h)=>{let d=h===this.morph,u=13+h*96,f=un[h],m=i[this.index+h*Xe];Ns(e,u,289,91,39,d?f:"#183e61",d?"#fff1bc":"#38698a"),Bt(e,(m?"\u2713 ":"")+c,u+45,309,15,d?Os:f)}),Ns(e,12,339,381,105,Nl,"#d9a049"),Bt(e,r?"\u9CB8\u9CA8":this.morph===1?o.alt+"\xB7"+o.name:o.name,106,359,this.morph===1?16:19,Os),Bt(e,r?"\u89C2\u8D4F\u9650\u5B9A":"No. "+String(this.index+1).padStart(2,"0"),333,359,13,"#725233"),Bt(e,r?"\u7F13\u6162\u5DE1\u6E38\uFF0C\u8F6C\u5411\u65F6\u5C3E\u9CCD\u8DDF\u7740\u8EAB\u4F53\u6446\u52A8\u3002":o.habit,202,382,14,Os),Bt(e,"\u51FA\u6CA1\u6D77\u57DF",56,414,13,Os),r?Bt(e,"\u6211\u7684\u6C34\u65CF\u4E16\u754C\u4E3B\u7F38 \xB7 \u4E0D\u53EF\u6355\u6349",238,414,14,Os):o.zones.forEach((c,h)=>{Ns(e,96+h*143,397,132,35,"#134867"),Bt(e,fn[c]+"  \u203A",162+h*143,415,14,Fl)}),ft.slice(12*this.shelf,12*this.shelf+12).forEach((c,h)=>{let d=h+this.shelf*12,u=14+d%4*96,f=460+Math.floor(h/4)*78,m=pr.some((v,_)=>i[d+_*Xe]),x=d===this.index;Ns(e,u,f,89,71,x?"#205878":"#112e50",x?ho:"#305573");let g=pp[d],p=vM[h],b=d+this.morph*Xe,y=Math.floor(s*15+h%4/4);(p.kind!==b||p.frame!==y)&&(p.frame=y,p.kind=b,g.k=b,hi(g,s,1,d),p.ctx.clearRect(0,0,86,50),wn(p.ctx,g,43,25,d>=12?.87:.94)),e.drawImage(p.canvas,u+2,f+2,86,50),Bt(e,c.name,u+45,f+57,13,m?Nl:"#a4c2dc"),un.forEach((v,_)=>{e.fillStyle=i[d+_*Xe]?v:"#385777",e.fillRect(u+58+_*7,f+6,5,5)})}),Bt(e,"\u53F3\u4E0A\u56DB\u8272\u70B9\u4EAE\u4EE3\u8868\u5DF2\u6536\u5F55   \xB7   \u70B9\u6D77\u57DF\u524D\u5F80\u9493\u9C7C",202,704,12,Fl),e.restore()}};var sg="#103757",If="#89ebdf",ga="#97bcd3",mp=n=>"#"+String(n).padStart(4,"0");function yM(n){let e=new Date(n);return[e.getFullYear(),e.getMonth()+1,e.getDate()].map(t=>String(t).padStart(2,"0")).join(".")}function rg(n,e,t){let i=e.atlas.archive,s=e.time,r=i.selected,o=m=>i.slots.has(m)?"\u5C55\u7F38 "+(i.slots.get(m)+1):"\u6682\u517B\u7BB1";n.save(),n.translate(xt.width/2-540,0);function a(m,x,g,p,b,y){re(n,m,x,g,p,y,7),re(n,m+2,x+2,g-4,p-4,b,5)}function l(m,x,g,p,b=!1){a(m,x,g,48,b?Le:sg,b?"#fff0b2":"#427697"),ee(n,p,m+g/2,x+24,19,b?de:J)}if(a(0,26,1080,650,"#061e3b",Le),l(23,48,132,"\u2039 \u56FE\u9274"),ee(n,"\u4E2A\u4F53\u6863\u6848",540,72,30,J),ee(n,"\u9986\u85CF  "+(e.save.individuals?.length??0)+"  \u53EA",966,72,20,If),["\u5168\u90E8","\u672C\u7269\u79CD","\u5728\u5C55","\u6682\u517B"].forEach((m,x)=>{x===1&&e.atlas.index===Xe||l(536+x*129,123,122,m,x===i.filter)}),i.items.slice(i.page*6,i.page*6+6).forEach((m,x)=>{let g=188+x*68,p=x===i.row,b=un[Xt(m.kind)];a(536,g,510,60,p?"#205471":"#102f4d",p?Le:"#214969"),W(n,546,g+12,4,36,b),ee(n,mp(m.uid),590,g+30,17,ga),ee(n,ft[Ne(m.kind)].name,714,g+20,18,J),ee(n,yn(m.kind),714,g+42,15,b),ee(n,m.score?m.score+" \u5206":"\u672A\u8BC4\u7EA7",857,g+30,18,m.score?Le:ga),ee(n,o(m.uid),978,g+30,18,If)}),l(536,604,144,"\u2039 \u4E0A\u4E00\u9875"),l(902,604,144,"\u4E0B\u4E00\u9875 \u203A"),ee(n,i.page+1+" / "+i.pages+"   \xB7   "+i.items.length+" \u53EA",791,628,18,J),!r){ee(n,"\u6682\u65E0\u7B26\u5408\u6761\u4EF6\u7684\u4E2A\u4F53",791,365,21,ga),ee(n,"\u9493\u83B7\u540E\u9009\u62E9\u5E26\u56DE\uFF0C\u6216\u9886\u53D6\u7E41\u80B2\u5E7C\u4F53",266,361,21,J),ee(n,"\u653E\u751F\u53EA\u4FDD\u7559\u56FE\u9274\u548C\u6700\u9AD8\u5206\u8BB0\u5F55",266,402,18,If),n.restore();return}let c=r.kind,h=un[Xt(c)],d=Ne(c),u=r.prize;a(24,122,486,463,sg,h),n.save(),n.beginPath(),n.rect(30,128,474,222),n.clip(),n.drawImage(t,30,128,474,222),n.translate(30,128),Rf(n,s,474,222),hi(i.model,s,1,r.uid*.8);let f=Ht(d);wn(n,i.model,237+(f?0:15*Math.sin(s)),f?152:118+4*Math.sin(s*1.7),d===6?2.95:3.5),n.restore(),re(n,41,139,105,34,"#062040df",4),ee(n,mp(r.uid),93,156,20,J),re(n,386,139,100,34,"#062040df",4),ee(n,yn(c),436,156,19,h),ee(n,ot[c],267,379,25,h),ee(n,o(r.uid)+"    \xB7    "+(r.score?mr[zi(r.score)]+"   "+r.score+" / 1000":"\u672A\u8BC4\u7EA7"),267,416,20,J),W(n,50,442,434,2,"#35607c"),ee(n,r.source+(u?.zone!=null?" \xB7 "+fn[u.zone]:""),155,471,18,If),ee(n,r.at?yM(r.at):r.source==="\u5F00\u9986\u8D60\u9001"?"\u5F00\u9986\u9996\u65E5":"\u65E5\u671F\u672A\u77E5",392,471,18,ga),u?["\u7269\u79CD","\u82B1\u8272","\u54C1\u76F8","\u9493\u6280"].forEach((m,x)=>{ee(n,m,105+x*108,512,16,ga),ee(n,String([u.species,u.colour,u.form,u.skill][x]),105+x*108,547,22,J)}):r.parents?(ee(n,r.parentUids?r.parents.map((m,x)=>mp(r.parentUids[x])+" "+ft[Ne(m)].name).join(" \xD7 "):"\u4EB2\u672C\u82B1\u8272   "+r.parents.map(yn).join(" \xD7 "),267,517,18,J),ee(n,r.origin??"",267,551,17,h)):ee(n,r.source==="\u5F00\u9986\u8D60\u9001"?"\u5F00\u9986\u4F19\u4F34   \xB7   \u4E0D\u8BA1\u5165\u56FE\u9274\u8FDB\u5EA6":"\u65E9\u671F\u8BB0\u5F55\u672A\u4FDD\u5B58\u6765\u6E90\u548C\u8BC4\u5206\u660E\u7EC6",267,530,18,ga),l(24,604,486,"\u67E5\u770B\u8BE5\u82B1\u8272\u56FE\u9274  \u203A",!0),n.restore()}var _r="#85f4e3",Ol="#a7ccdf",Yi="#071d3b";function gs(n,e,t,i,s,r="#4985a0",o="#0e3456"){re(n,e,t+4,i,s,"#041329",8),re(n,e,t,i,s,r,8),re(n,e+3,t+3,i-6,s-6,o,6),W(n,e+10,t+4,i-20,2,"#ffffff26")}function Bs(n,e,t,i,s,r,o=!1){gs(n,e,t,i,s,o?"#fff3ad":"#4b91ad",o?Le:"#134368"),ee(n,r,e+i/2,t+s/2,o?23:20,o?de:J)}var _M=Array.from({length:9},()=>new It(0,0,0,1));function xa(n,e,t,i,s,r,o,a=1){let l=_M[e];l.k=t,l.size=1,l.pitch=.045*Math.cos(r*1.4+e),l.effort=.52,hi(l,r,a,e*2,o<1),wn(n,l,i,s,o*(Ne(t)===6?.79:1))}var gp=n=>"#"+String(n).padStart(4,"0");var{cos:ba,sin:qn,PI:xp}=Math,ag=2*xp;function Yn(n,e,t,i,s){i<.5||(qe(n,e,t,i*2.3,s+"58"),W(n,e-i*.7,t-1,1.4*i,2,s),W(n,e-1,t-i,2,2*i,s),W(n,e-2,t-2,4,4,"#fffdea"))}function MM(){let n=document.createElement("canvas");n.width=52,n.height=60;let e=n.getContext("2d");for(let t=-29;t<30;t++)for(let i=-25;i<26;i++){let s=i/(24+t*.126),r=t/28,o=Math.hypot(s,r);if(o>1)continue;let a=Math.hypot(s+.21,r+.34)+.023*(i+t&1),l=o>.953?"#102449":o>.899?"#fff4b9":o>.824?r<-.24?"#a6fff5":"#43a7ce":o>.745?"#235589":o>.68?"#78eada":a<.4?"#fffbd3":a<.63?"#ffe17c":a<.83?"#ffa761":a<1?"#d85b75":"#724997";W(e,i+26,t+30,1,1,l)}for(let t of[-1,1])for(let i=0;i<5;i++){let s=26+t*(12+i*2),r=30+Math.floor(13*ba(i*1.9));W(e,s,r,2,2,"#fff9c7")}return n}var og;function bp(n,e,t,i,s){let r=St(1-i/1.55),o=.5+.5*qn(t*4);qe(n,0,0,95+r*40,s+"75"),n.save(),n.translate(r*4*qn(t*42),-r*15),n.rotate(.045*qn(t*2)+r*.088*qn(t*31));let a=(.68+.32*St(e/5))*(1+.024*o+.16*r);if(n.scale(a,a),n.imageSmoothingEnabled=!1,og??=MM(),n.drawImage(og,-78,-90,156,180),e>2){n.save(),n.globalAlpha*=St((e-2)/3)*.74,n.rotate(.3*qn(t*2.5));for(let l=0;l<19;l++){let c=l*.24+qn(t*3)*.1,h=19+l*.27,d=4+l*.47;W(n,Math.round(ba(c)*h-d/2),Math.round(qn(c)*h-d/2),d,d,"#923465")}W(n,-9,-31,13,14,"#492552"),W(n,-6,-29,5,5,"#ffebae"),n.restore()}if(W(n,-38,-47,15,9,"#ffffff"),W(n,-44,-38,9,14,"#ffffe2"),Yn(n,-31,-46,10+o*5,"#fffddd"),r>0){let c=[-27,-69,-12,-48,-21,-35,6,-21,-6,0,17,14,5,33,20,51,15,77].slice(0,4+Math.floor(r*7)*2);De(n,"#653256",7,...c),De(n,"#fffeb8",3,...c),r>.48&&De(n,"#ffffcf",3,6,-21,24,-28,33,-17,56,-22),qe(n,0,0,104,"#fff3b9"+Math.round(205*r).toString(16).padStart(2,"0"))}n.restore()}function lg(n,e,t,i,s){let r=s?36:16;n.save();let o=1-St(e/1.7);if(e<.85)for(let a of[-1,1]){let l=1-(1-e/.85)**3;n.save(),n.globalAlpha*=1-St(e/.85),n.translate(102*a*l,-15-15*qn(l*xp)+96*e*e),n.scale(a*(1-l*.51),1-l*.51),n.rotate(l*1.34),st(n,"#fff1bb",[-12,-81,15,-81,40,-66,60,-37,69,3,64,38,45,65,21,81,12,81,1,53,14,32,-6,8,14,-16,-8,-35,4,-52],3),st(n,"#57c3ce",[2,-73,17,-73,39,-57,54,-32,61,5,53,37,38,58,20,69,12,54,24,30,5,8,25,-15,1,-34,14,-51]),st(n,"#246997",[23,-57,45,-26,51,9,41,40,26,53,31,30,17,8,34,-16]),W(n,39,-19,7,16,"#fff6cc"),n.restore()}if(e<1.7){n.globalAlpha*=o;for(let a=0;a<r;a++){let l=a*2.4,c=15+(1-(1-Math.min(1,e/1.6))**3)*(63+a*73%98);n.save(),n.translate(ba(l)*c,qn(l)*c+e*e*50),n.rotate(l+e*(a%7-3));let h=a%3+1;n.scale(h,h),st(n,a%2?"#fff1b4":"#6ee8ec",[-3,-4,1,-2,4,-4,3,2,-1,4,-3,1]),W(n,-2,1,4,1,"#ed9169"),n.restore()}n.strokeStyle=i,n.lineWidth=3,n.beginPath(),n.arc(0,0,18+145*St(e/.84),0,ag),n.stroke(),qe(n,0,0,165,"#fff8cb"+Math.round(255*(1-St(e/.57))).toString(16).padStart(2,"0"))}if(n.restore(),s)for(let a=0;a<19;a++){let l=t*.33+a*2.4,c=87+a%4*16;Yn(n,ba(l)*c,qn(l)*c*.83,3+6*qn(a*3.8+t*3),a%3?i:"#fffcdb")}}function cg(n,e,t,i){n.save(),n.rotate(e*.16);for(let s=0;s<18;s++)n.rotate(ag/18),n.globalAlpha=.07*i*(1.5+qn(e*2+s)),st(n,t,[0,0,185,-5-s%4*5,185,12+s%5*4]);n.restore()}function hg(n,e,t,i){n.save(),n.globalAlpha*=i;for(let s of[-1,1]){n.save(),n.scale(s,1);for(let r of[-1,1]){n.save(),n.scale(1,r),De(n,"#ffd07a",3,95,194,135,194,135,184,149,184,149,169,160,169,160,136);for(let o=0;o<4;o++)W(n,151-o*6,189-o*6,5,5,"#fff2b5");Yn(n,155,189,7+3*qn(e*3+s+r),t),n.restore()}for(let r=0;r<7;r++){let o=(r-3)*23,a=2+2*(1+qn(r+e*4));st(n,r%2?t:"#fff3ab",[161-a,o,161,o-a*1.7,161+a,o,161,o+a*1.7])}n.restore()}n.restore()}function fg(n,e,t,i){n.save(),n.globalAlpha*=i;for(let s=0;s<48;s++){let r=s*xp/24+e*.36,o=111*ba(r),a=95*qn(r);s%6===0?Yn(n,o,a,6+3*ba(e*3+s),t):W(n,o,a,3,3,s%2?"#fff1bc":t)}n.restore()}function ug(n,e,t){let i=e.nursery,s=e.time,r=nf(e.save);gs(n,0,109,533,562,"#69b8bd",Yi),gs(n,549,109,551,562,"#69b8bd",Yi),ee(n,"\u4EB2\u672C\u914D\u5BF9",266,139,23,J);let o=i.pair;for(let l=0;l<2;l++){let c=21+l*253,h=o[l],d=l===i.slot;gs(n,c,169,237,231,d?Le:"#386785",d?"#18496a":"#123350"),h!=null&&(n.drawImage(t,c+6,175,225,144),re(n,c+10,180,92,29,Yi,4),ee(n,(l?"B  ":"A  ")+gp(i.ids[l]),c+56,195,16,d?Le:J),xa(n,l,h,c+118,255+6*Math.sin(s*1.9+l),s,2.48,l?-1:1),ee(n,ft[Ne(h)].name,c+118,343,22,J),ee(n,yn(h),c+118,376,18,un[Xt(h)]))}re(n,243,237,48,46,Yi,6),ee(n,"\u2665",267,261,28+Math.sin(s*3)*2,"#ff8e9d"),ee(n,"\u6BCF\u679A\u5375\u72EC\u7ACB\u62BD\u53D6   \xB7   48 \u79CD\u751F\u7269\u5747\u6709\u673A\u4F1A",266,438,20,J),Gd(o).forEach((l,c)=>{let h=84+121*c;re(n,h-55,468,110,69,"#103351",4),ee(n,pr[c],h,488,17,un[c]),ee(n,l/10+"%",h,516,20,J)}),ee(n,"\u4EB2\u672C\u4FDD\u7559   \xB7   20% \u62BD\u53D6\u4EB2\u672C\u7269\u79CD\uFF0C80% \u62BD\u53D6\u5168\u56FE\u9274",266,560,17,Ol),Bs(n,22,582,489,63,"\u5F00\u59CB\u7E41\u80B2   \xB7   3 \u679A\u5375   \xB7   68 \u79D2",!0),ee(n,"\u9009\u62E9\u4EB2\u672C "+(i.slot?"B":"A")+"    \xB7    \u70B9\u51FB\u5DE6\u4FA7\u5361\u7247\u5207\u6362",823,141,21,_r),i.visible.forEach((l,c)=>{let h=565+c%2*261,d=172+Math.floor(c/2)*132,u=l.kind,f=i.ids.indexOf(l.uid),m=f>=0;gs(n,h,d,253,121,m?Le:"#2d6382",m?"#1b506b":"#103556"),m&&(re(n,h+8,d+8,30,27,Le,4),ee(n,f?"B":"A",h+23,d+22,18,de)),xa(n,2+c,u,h+55,d+65,s,1.34),ee(n,gp(l.uid),h+172,d+21,16,Ol),ee(n,ft[Ne(u)].name,h+172,d+49,20,J),ee(n,yn(u),h+172,d+76,16,un[Xt(u)]),ee(n,r.has(l.uid)?"\u5C55\u7F38 "+(r.get(l.uid)+1):"\u6682\u517B\u7BB1",h+172,d+100,15,_r)}),Bs(n,567,588,131,56,"\u2039 \u4E0A\u4E00\u9875"),Bs(n,935,588,145,56,"\u4E0B\u4E00\u9875 \u203A"),ee(n,i.page+1+" / "+i.pages,819,616,20,J),Yn(n,177,138,8,Le),Yn(n,355,138,8,Le)}var{sin:jn,cos:vp,PI:yp}=Math;function dg(n,e,t,i,s,r,o){n.drawImage(e,t,i,s,r),W(n,t,i,s,r,"#041c4377");for(let a=0;a<23;a++){let l=t+10+a*61%(s-20)+4*jn(o+a),c=i+r-6-(a*113+o*19)%(r-12);W(n,l,c,2+a%3,2+a%3,"#acffff88")}}function wM(n,e,t){let i=e.nursery.brood,s=e.time,r=e.nursery.time;gs(n,0,129,1100,428,_r,Yi),n.save(),n.beginPath(),n.rect(7,136,1086,414),n.clip(),dg(n,t,7,136,1086,414,s);for(let o=0;o<2;o++){let a=o?-1:1,l=St(r/4),c=St((r-7)/3),h=550-a*(330-l*205+c*615+15*jn(s*1.7+o));xa(n,o,i.parents[o],h,287+jn(s*1.6+o)*15-70*c,s,3.26,a*Math.tanh((.22-c)*9))}for(let o=0;o<8;o++){let a=(r*.38+o*.33)%1;n.globalAlpha=jn(a*yp)*(1-St((r-6)/3)),ee(n,"\u2665",550+44*jn(o*5+a),310-a*146,13+o%4*4,"#ff9ab0")}n.globalAlpha=1;for(let o=0;o<3;o++){let a=r-4-o*1.32;if(a<=0)continue;let l=St(a/2.5),c=St((r-8.75)/1.25);n.save(),n.translate(550+(256+114*c)*(o-1)*l,314+139*l-24*jn(l*yp)+jn(s*2+o)*5*(1-c)-145*c);let h=(.81+.19*c)*St(a/.6);n.scale(h,h),bp(n,a,s+o,10,_r),n.restore()}n.restore()}function SM(n,e,t,i){let s=e.nursery,r=s.brood,o=r.children[i].id,a=e.time,l=s.time,c=l-vl(i),h=Xt(o),d=bl(o),u=c>=-1.55&&c<2.45,f=St((c+1.55)/1.55),m=c<-1.55?_r:h===3?un[3]:d?"#ffdb79":un[h],x=180+i*370;n.save(),n.translate(x,343);let g=1+.035*f*(1-St((c-1.4)/1));n.scale(g,g),u&&d&&(n.save(),n.globalAlpha=f*(1-St((c-1.6)/.85)),qe(n,0,0,280,m+"85"),n.restore()),gs(n,-167,-201,334,402,m,Yi),gs(n,-158,-192,316,384,m+"80","#0b2947"),n.save(),n.beginPath(),n.rect(-152,-186,304,290),n.clip(),dg(n,t,-152,-186,304,290,a+i),W(n,-152,-186,304,290,d&&c>=-1.55?"#2f105167":"#02173748"),n.translate(0,-35);let p=f*(1-St((c-1.4)/1));if((u||c>=0&&d)&&cg(n,a+i,m,p*(d?1.8:1.1)+(d?f*.52:0)),d&&fg(n,a,m,f),c<0){for(let v=0;v<14;v++){let _=a+f*2.6+v*2.4,S=(97+24*jn(v*3+a))*(1-f*.42);Yn(n,vp(_)*S,jn(_)*S*.88,2+4*jn(a*3+v)+f*4,m)}bp(n,l-4-i*1.32,a+i,-c,m)}else{let v=St((l-32)/36),_=Ht(Ne(o)),S=a*.67+2*i,E=(1.38+v*1.88+2.08*(1-St((c-1.22)/1.25)))*St(c/.48),T=_?1:1+St((c-2)/1.7)*(Math.tanh(5*vp(S))-1);qe(n,0,0,138,m+(d?"80":"45")),xa(n,i,o,_?0:jn(S)*32*St((c-1)/2),_?54*St((c-1)/2):jn(a*1.8+i)*10-13*jn(yp*St(c/1.18)),a,E,T),lg(n,c,a,m,d)}n.restore(),d&&hg(n,a,m,f);let b=c<0?"\u79D8\u5375  0"+(i+1):Vd(o)?h>=2?"\u53CC\u91CD\u73CD\u7A00":"\u7A00\u6709\u7269\u79CD":h>=2?"\u73CD\u7A00\u82B1\u8272":h===1?"\u5F02\u8272\u65B0\u751F":"\u65B0\u751F\u4F19\u4F34";if(re(n,-104,-179,208,36,d&&c>=0?m:Yi,6),ee(n,b,0,-160,20,d&&c>=0?de:J),Yn(n,-123,-160,9,m),Yn(n,123,-160,9,m),c>=0&&!e.save.stock[o]&&!e.save.best?.[o]&&!r.children.slice(0,i).some(v=>v.id===o)&&(re(n,-142,64,82,31,Yi,4),ee(n,"\u65B0\u53D1\u73B0",-101,80,17,Le)),ee(n,c<0?u?"\u5373\u5C06\u7834\u58F3":"\u672A\u77E5\u751F\u7269":ft[Ne(o)].name,0,131,25,J),ee(n,c<0?"\u2726   \u2726   \u2726":yn(o)+"   \xB7   "+(l>=68?"\u6210\u5E74":l<32?"\u521D\u751F":"\u6210\u957F\u4E2D"),0,168,19,m),u&&c>=0){let v=1-St(c/.7);v>0&&(n.globalAlpha=v*.85,qe(n,0,-30,220,"#fffedb"),n.globalAlpha=1);for(let _=0;_<(d?18:6);_++){let S=_*2.4+a*.45;Yn(n,vp(S)*164,jn(S)*194,4+jn(_+a*5)*5,m)}}n.restore()}function pg(n,e,t){let i=e.nursery,s=i.brood,r=i.time,o=i.replay>=0,a=r>=20&&r<32,l=Math.floor((r-20)/4);if(r<10)wM(n,e,t);else{let u=Math.floor((r-20)/4),f=a&&bl(s.children[u].id),m=r-20-u*4;for(let x of[0,1,2])SM(n,e,t,x),f&&x!==u&&(n.save(),n.globalAlpha=.45*St(m)*(1-St(m-3)),re(n,12+x*370,138,336,415,Yi,9),n.restore())}if(r>=9.68&&r<10.42){n.save(),n.globalAlpha=.8*(1-St(Math.abs(r-10)/.34));for(let u=0;u<3;u++)qe(n,180+u*370,308,227,"#c3fff9");n.restore()}let c=o?"\u6210\u957F\u56DE\u653E":a?"\u7B2C "+(l+1)+" \u679A\u79D8\u5375":w1[fs(r)],h=i.ready?"\u5DF2\u957F\u6210   \xB7   \u9886\u53D6\u540E\u6536\u5F55\u56FE\u9274":a?"\u7834\u58F3\u63ED\u6653":r<10?"\u4EB2\u672C\u4E0D\u4F1A\u6D88\u8017":r<20?"\u6B63\u5728\u5B55\u80B2\u65B0\u751F\u547D":"\u5E7C\u4F53\u6B63\u5728\u957F\u5927";ee(n,c+"    /    "+h,550,101,21,J);let d=(o?r:s.elapsed)/68;re(n,5,573,1090,12,"#215175",3),d>.005&&re(n,5,573,1090*d,12,_r,3),Yn(n,5+d*1090,579,10,J),ee(n,s.parents.map(u=>ft[Ne(u)].name).join("   \xD7   "),228,626,21,J),ee(n,o?"\u56DE\u653E\u4E0D\u6539\u53D8\u7ED3\u679C":s.elapsed>=68?"\u672C\u7A9D\u5DF2\u957F\u6210":"\u8DDD\u6210\u5E74 "+Math.ceil(68-s.elapsed)+" \u79D2   \xB7   \u79BB\u5F00\u540E\u7EE7\u7EED\u6210\u957F",228,660,17,Ol),i.ready&&Bs(n,490,611,219,60,"\u6210\u957F\u56DE\u653E"),Bs(n,739,611,356,60,o?"\u7ED3\u675F\u56DE\u653E":i.ready?"\u5168\u90E8\u9886\u53D6   \xB7   \u6682\u517B\u7BB1":a&&s.elapsed>=32?"\u8DF3\u8FC7\u63ED\u6653":"\u540E\u53F0\u6210\u957F",i.ready)}function mg(n,e,t){n.save(),W(n,0,0,xt.width,720,"#03153785"),n.translate(xt.width/2-550,0),Bs(n,3,30,150,54,"\u2039 \u5C55\u5385");let i=e.nursery.brood;ee(n,i?"\u7E41\u80B2\u76F2\u76D2":"\u7E41\u80B2\u5BA4",550,53,34,J);for(let s of[-1,1])W(n,550+s*142-36,52,72,2,"#ffdf9577"),Yn(n,550+s*96,53,10,Le);ee(n,"\u7B2C  "+(Math.floor(e.save.hatched/3)+1)+"  \u7A9D",1008,56,22,J),i?pg(n,e,t):ug(n,e,t),n.restore()}var Df=document.createElement("canvas");Df.width=810;Df.height=1440;var _p=Df.getContext("2d");_p.scale(2,2);var Lf=new Image;sn(Lf,"panorama.png");function gg(n){let e=xt.width/2;if(n.atlas.card||n.atlas.page==="map")return[{x:e-202.5,y:0,start:0,end:720,k:1}];let t=452,i=1.36;return[{x:e-12-405*i,y:(720-t*i)/2,start:0,end:t,k:i},{x:e+12,y:(720-(720-t)*i)/2+25,start:t,end:720,k:i}]}function xg(n,e,t){if(!n.atlas.card&&n.atlas.page==="book"&&t>=582&&t<655&&e>=xt.width/2+12&&e<=xt.width/2+563){n.atlas.archive.show(n);return}let i=gg(n);if(i.length===2){let s=i[1],r=Math.floor((e-s.x)/138);if(t>=s.y-74&&t<s.y-8&&r>=0&&r<4)return{x:0,y:0,shelf:r}}for(let s of i){let r=(e-s.x)/s.k,o=(t-s.y)/s.k+s.start;if(r>=0&&r<405&&o>=s.start&&o<s.end)return{x:r,y:o}}}function bg(n,e){let t=xt.width;if(n.drawImage(Lf,0,0,t,720),W(n,0,0,t,720,"#001d3e9d"),e.nursery.open)return mg(n,e,Lf);if(e.atlas.archive.open)return rg(n,e,Lf);_p.clearRect(0,0,405,720),e.atlas.render(_p);let i=gg(e);for(let s of i){let r=405*s.k,o=(s.end-s.start)*s.k;re(n,s.x-5,s.y-5,r+10,o+10,Le,6),n.drawImage(Df,0,s.start*2,810,(s.end-s.start)*2,s.x,s.y,r,o)}if(i.length===2){let s=i[1];re(n,s.x,589,548,60,Le,6),re(n,s.x+3,592,542,54,"#103b57",4),ee(n,"\u4E2A\u4F53\u6863\u6848    \xB7    "+(e.save.individuals?.length??0)+" \u53EA     \u203A",s.x+274,619,23,J),["\u73CA\u745A\u90BB\u5C45","\u5947\u9CCD\u5F02\u5F69","\u6D6E\u6E38\u5947\u9047","\u867E\u87F9\u8D1D\u7C7B"].forEach((r,o)=>{let a=e.atlas.shelf===o,l=s.x+138*o,c=s.y-72;re(n,l,c,133,56,a?Le:"#44768a",5),a||re(n,l+2,c+2,129,52,"#092b48",4),ee(n,r,l+66,c+28,21,a?"#081c39":J)})}}var TM=(n,e)=>n.items.filter(t=>t.kind===e).length;function Bl(n){return n.owned??={floors:Array.from(new Set([0,n.base,...Object.values(n.tiles)])),counts:sa.map((e,t)=>TM(n,t))}}var EM={o:"#0a1e43",b:"#2a69b8",a:"#30cbe1",w:"#fff8d9",y:"#ffda59",g:"#bf6b28",r:"#f75c47",t:"#128c92",p:"#fc98ac"},AM={whale:["    a  a     ","     aa      ","  oooooo  o o"," obaaaabo oba","oaaawaaaboab ","oaaaaaaoaaab ","oaaaaaooaabb ","obwaaaaabbbo "," owwbbbbwwo  ","  owwwwwoo   ","   ooooo     "],ticket:["          oo ","        ooyo ","      ooywryo","    ooyywyryo","  ooyrywyyyyo"," oyyryywyyo  ","oyyyyryyo    ","oywyyroo     "," oyyoo       ","  oo         "],coin:["   ooooo   ","  oyywyyo  "," oywwwgyyo ","oyygggggyyo","oygyywygygo","owgywwygygo","oygyyyyyygo","oyygggggygo"," ogyyyyygo ","  ogggggo  ","   ooooo   "],build:[" ooooooooooo ","oyyyyyyyyyyyo"," ooooooooooo "," oawaaaaabbo "," oawaaabbabo "," oaaaabbbabo "," oaaatabbabo "," oatataatabo "," otatytytato "," ogyyyyyyygo ","ooooooooooooo","obbbbbbbbbbbo"," ooooooooooo "],net:["    oooo     ","  ooaaaaoo   "," oawawawabo  ","oawawawawabo ","oaawawawabbo ","oawawawawabo "," oawawawabo  ","  oobbbboo   ","    ooooogo  ","         oyo ","          oyo","           oo"],boat:["      oo     ","     oro     ","     owyo    ","    owworo   ","   owwwowro  ","  owwwwowwro "," owwwwwooooo ","oooooooyooooo"," orrrrrrrrro ","  ogyyyyygo  ","   ooooooo   "," aaabaaabaaa ","   aaaaaaa   "],egg:["     ooo     ","    owwwo    ","   owwwwwo   ","  owwwppwwo  ","  owwprrpwo  "," owwwppppwwo "," owppwwwwwwo "," oprrpwwppwo "," owppwwprrpo ","  owwwpppwo  ","   oogggoo   ","     ooo     "],book:[" ooooo ooooo ","orrrrroaaaaao","orwwwwoawwwao","orwwwwowwwwao","orwrrwowbbwao","orwwwwowwwwao","orwrrwowbbwao","orwwwwowwwwao","orrrrroaaaaao"," ooooooooooo ","      o      "]};function vg(n,e,t,i,s){let r=AM[e];n.save(),n.translate(t-r[0].length*s/2,i-r.length*s/2);for(let o=0;o<r.length;o++)for(let a=0;a<r[o].length;a++){let l=EM[r[o][a]];l&&(n.fillStyle=l,n.fillRect(a*s,o*s,s+.08,s+.08))}n.restore()}var fo=29,qt=(n,e)=>n+e*fo,uo=n=>n>=3&&n<6;var va=["\u672C\u5385\u77F3\u7EB9","\u67DA\u6728","\u767D\u8D1D","\u78A7\u7389","\u661F\u7802","\u82B1\u7816"],po=["\u68D5\u6988","\u7EE3\u7403","\u8568\u4E1B","\u957F\u6905","\u8F6F\u5EA7","\u82B1\u56ED\u6905","\u94DC\u706F","\u6C34\u6BCD\u706F","\u6676\u706F"];function Zn(n,e,t,i,s,r,o=!1,a){re(n,e,t+3,i,s,"#05132b",6),re(n,e,t,i,s,o?"#a65725":"#041938",5),re(n,e+2,t+2,i-4,s-5,o?"#fff4a6":"#4992a6",4),re(n,e+4,t+4,i-8,s-10,o?Le:"#133958",3),W(n,e+8,t+4,i-16,2,"#ffffff4a"),a&&vg(n,a,e+25,t+s/2,1.9),ee(n,r,e+i/2+(a?13:0),t+s/2,Math.min(21,(i-(a?44:15))/Math.max(1,r.length*.9)),o?de:J)}var ya="#6bffe6",Mr="#164c74",Vl="#092444",IM=ft.map((n,e)=>new It(e,0,0,1)),zl=new Image;sn(zl,"reef.png");function _a(n,e,t,i,s,r,o=Mr,a=16){re(n,e,t,i,s,de,5),re(n,e+2,t+2,i-4,s-6,o,4),W(n,e+6,t+3,i-12,2,"#ffffff70"),ee(n,r,e+i/2,t+s/2-1,a,o===Mr||o===Vl?J:de)}function LM(n,e,t,i,s){let r=Qr[e][t];if(n.save(),n.translate(i,s),qe(n,0,0,32,r+"4a"),e===0){De(n,de,6,-22,20,-6,2,8,-10,21,-16),De(n,r,3,-22,20,-6,2,8,-10,21,-16),De(n,"#cd6044",5,-22,20,-15,12);for(let o=0;o<3;o++)Re(n,7*o+7,-7-o*3,1.6,J);Re(n,-5,11,7,de),Re(n,-5,11,5,Le),Re(n,-5,11,3,Mr),De(n,J,1,22,-14,22,10),re(n,19,9,7,10,"#f55838"),W(n,19,12,7,3,J)}else if(e===1){n.rotate(.25);for(let o=-1;o<=1;o+=2)re(n,-20,o*15-4,40,9,de),re(n,-18,o*15-2,36,5,Le);W(n,-13,-12,26,25,de);for(let o=-10;o<=11;o+=3)W(n,-12,o,24,2.3,r),W(n,-8,o,5,1.5,"#ffffffa8");De(n,r,1.5,9,5,22,9,22,16,28,18)}else{De(n,J,2,4,-22,4,13,0,19,-9,19,-14,13,-14,7,-10,10);for(let o=0;o<7;o++){let a=Math.cos(o*1.28)*6,l=-13+o*3.5;Re(n,a,l,6,de),Re(n,a,l,5,r),Re(n,a-2,l-2,1.5,J)}}n.restore()}function DM(n,e){ee(n,"\u9009\u62E9\u6D77\u57DF",202,62,22,J);for(let t=0;t<3;t++){let i=105+173*t,s=t===e.zone;re(n,25,i,355,160,s?Le:de,6),re(n,28,i+3,349,154,Vl,4),t?n.drawImage(ua(t),0,44,405,180,31,i+6,343,88):zl.naturalWidth&&n.drawImage(zl,0,0,zl.width,zl.height*.15,31,i+6,343,88),re(n,37,i+12,123,33,"#061c43db",4),ee(n,fn[t],98,i+29,18,J),re(n,284,i+51,82,34,s?Le:ya,3),ee(n,s?"\u5F53\u524D\u6D77\u57DF":"\u524D\u5F80 \u203A",325,i+69,15,de);let r=Od[t].map(l=>l[0]),o=r.filter(l=>ft[l].zones.length===1);ee(n,"\u4E13\u5C5E  "+o.slice(0,3).map(l=>ft[l].name).join(" \xB7 ")+" \u7B49 "+o.length+" \u79CD",202,i+108,14,Le);let a=r.filter((l,c)=>c%3===0).slice(0,7);a.forEach((l,c)=>Us(n,IM[l],l,e.time+c,36+(c+.5)*337/a.length,i+136,.73))}ee(n,"\u9009\u62E9\u4E00\u7247\u6D77\u57DF\uFF0C\u7ACB\u5373\u542F\u822A",202,648,14,ya)}function kM(n,e){let t=e.outfit,i=t.kit,s=t.tab,r=t.selected,o=i.levels[s][r];ee(n,"\u9493\u5177\u7BB1",202,66,22,J),Re(n,290,66,9,"#ab602a"),Re(n,290,65,8,Le),W(n,289,60,3,9,J),ee(n,""+e.save.coins,331,66,15,Le),a1.forEach((a,l)=>_a(n,25+l*119,104,116,48,a,l===s?Le:Mr));for(let a=0;a<3;a++){let l=165+a*100,c=i.levels[s][a],h=i.active[s]===a;re(n,30,l,345,92,a===r?ya:de,5),re(n,32,l+2,341,88,a===r?"#17577a":"#11385c",4),re(n,40,l+10,70,70,Vl,5),LM(n,s,a,75,l+46),ee(n,Zh[s][a],172,l+26,17,J),ee(n,c?"Lv."+c:"\u672A\u89E3\u9501",265,l+26,14,Le),h&&ee(n,"\u5DF2\u88C5\u5907",331,l+26,14,ya),ee(n,kd(s,a,c),226,l+60,15,"#ccf7ff")}re(n,30,477,345,100,Vl,5),ee(n,o===5?"\u5DF2\u8FBE\u6EE1\u7EA7":o?"\u5347\u7EA7\u81F3 Lv."+(o+1)+" \u540E\u81EA\u52A8\u88C5\u5907":"\u89E3\u9501\u540E\u81EA\u52A8\u88C5\u5907",202,498,15,J),ee(n,kd(s,r,Math.min(o+1,5)),202,527,16,ya),ee(n,t.message||["\u629B\u7AFF\u524D\u53EF\u66F4\u6362","\u7EBF\u7EF7\u7D27\u65F6\u4ECD\u9700\u677E\u624B","\u9C7C\u9975\u53EF\u91CD\u590D\u4F7F\u7528"][s],202,555,13,Le),_a(n,30,602,136,57,o?i.active[s]===r?"\u5DF2\u88C5\u5907":"\u88C5\u5907":"\u672A\u89E3\u9501",o&&i.active[s]!==r?ya:Mr),_a(n,177,602,198,57,o===5?"\u5DF2\u6EE1\u7EA7":(o?"\u5347\u7EA7":"\u89E3\u9501")+" \xB7 "+Jh(o)+" \u91D1\u5E01",o===5?Mr:Le)}function yg(n,e){let t=e.outfit;if(t.available){if(!t.screen){_a(n,14,637,91,54,"\u6D77\u57DF",Mr,17),_a(n,300,637,91,54,"\u88C5\u5907",Mr,17);return}W(n,0,0,405,720,"#030f28bb"),ro(n,10,22,385,665,Le,"#103458"),_a(n,30,46,79,40,"\u2039 \u8FD4\u56DE",Vl,14),t.screen==="sea"?DM(n,e):kM(n,e)}}var kf=document.createElement("canvas");kf.width=810;kf.height=1440;var Mp=kf.getContext("2d");Mp.scale(2,2);function _g(n){let e=xt.width/2;return n?[{x:e-548,y:60,u:17,v:33,w:371,h:432,k:1.37},{x:e+22,y:302,u:21,v:468,w:364,h:202,k:1.4}]:[0,1,2].map(t=>({x:e-559+378*t,y:238,u:24,v:104+173*t,w:357,h:164,k:1.02}))}function Mg(n,e){let t=e.outfit,i=t.screen==="gear",s=xt.width/2;W(n,0,0,s*2,720,"#031a37ba"),Mp.clearRect(0,0,405,720),yg(Mp,e),i?ee(n,Zh[t.tab][t.selected],s+275,227,32,Le):(Zn(n,34,34,142,60,"\u2039 \u8FD4\u56DE"),ee(n,"\u9009\u62E9\u6D77\u57DF",s,146,39,J),ee(n,"\u9009\u62E9\u4E00\u7247\u6D77\u57DF\uFF0C\u7ACB\u5373\u542F\u822A",s,488,24,J));for(let r of _g(i))re(n,r.x-5,r.y-5,r.w*r.k+10,r.h*r.k+10,Le,6),n.drawImage(kf,r.u*2,r.v*2,r.w*2,r.h*2,r.x,r.y,r.k*r.w,r.k*r.h)}function wp(n,e,t){if(n.outfit.screen==="sea"&&e<195&&t<110){n.outfit.screen=null;return}for(let i of _g(n.outfit.screen==="gear")){let s=(e-i.x)/i.k,r=(t-i.y)/i.k;if(s>=0&&s<=i.w&&r>=0&&r<=i.h){n.outfit.down(i.u+s,i.v+r);return}}}var Yt={standard:{name:"\u6807\u51C6\u73BB\u7483\u7F38",cols:3,rows:2,capacity:[3,5,8,12,16],price:90,factor:1},long:{name:"\u957F\u6761\u751F\u6001\u7F38",cols:7,rows:3,capacity:[6,10,15,22,30],price:430,factor:1.65},cylinder:{name:"\u5706\u67F1\u6C34\u6BCD\u7F38",cols:5,rows:5,capacity:[5,8,11,15,20],price:360,factor:1.4},panorama:{name:"\u5DE8\u578B\u5168\u666F\u7F38",cols:11,rows:4,capacity:[12,19,30,44,60],price:1680,factor:2.9}},Gl=Object.keys(Yt),Hl=["\u6728\u8D28\u5C0F\u9C7C\u7F38","\u7CBE\u81F4\u73BB\u7483\u7F38","\u9AD8\u7EA7\u751F\u6001\u7F38","\u8C6A\u534E\u5C55\u793A\u7F38","\u68A6\u5E7B\u6C34\u6676\u7F38"],mo=["\u661F\u4E91\u7D2B","\u51B0\u5DDD\u84DD","\u7425\u73C0\u91D1"];function Sn(n,e=1){return Math.max(Yt[n.spec].capacity[n.level-1],n.level+2+qi(e))}function Uf(n){return Math.round([60,320,840,1820][n.level-1]*Yt[n.spec].factor)}function wg(n,e=!1){let t=!n.fleet;t&&(n.fleet={version:1,revision:0,stock:[],active:n.tanks.map((r,o)=>({id:n.tankIds[o],spec:e?o?"cylinder":"long":"standard",level:r.level,light:0})),upgradeXP:n.tanks.reduce((r,o)=>r+(o.level-1)*12,0)});let i=n.fleet;if(i.version!==1||!Number.isSafeInteger(i.revision)||i.revision<0||!Number.isSafeInteger(i.upgradeXP)||i.upgradeXP<0||!Array.isArray(i.active)||!Array.isArray(i.stock)||i.active.length!==n.tanks.length)throw Error("\u5C55\u7F38\u8D44\u4EA7\u7248\u672C\u6216\u6570\u91CF\u5F02\u5E38");let s=new Set;for(let[r,o]of[...i.active,...i.stock].entries()){if(!o||typeof o.id!="string"||!/^T\d+$/.test(o.id)||s.has(o.id)||!Gl.includes(o.spec)||!Number.isInteger(o.turn??0)||(o.turn??0)<0||(o.turn??0)>3||!Number.isInteger(o.level)||o.level<1||o.level>(t?3:5)||!Number.isInteger(o.light)||!mo[o.light])throw Error("\u5C55\u7F38\u7F16\u53F7\u3001\u89C4\u683C\u6216\u7B49\u7EA7\u5F02\u5E38");if(r<n.tanks.length&&(o.id!==n.tankIds[r]||o.level!==n.tanks[r].level))throw Error("\u5C55\u7F38\u8D44\u4EA7\u4E0E\u5C55\u4F4D\u4E0D\u5339\u914D");s.add(o.id)}}var Ma=(n,e=191)=>Number.isInteger(n)&&n>=0&&n<=e;function Nf(n){return!!n&&Ma(n.id)&&Ma(n.zone??0,2)&&Ma(n.score,1e3)&&[n.skill,n.colour,n.species,n.form].every(e=>Ma(e,1e3))}function Wl(n){return!!n&&Array.isArray(n.parents)&&n.parents.length===2&&n.parents.every(e=>Ma(e))&&Array.isArray(n.children)&&n.children.length===3&&n.children.every(e=>e&&Ma(e.id)&&typeof e.origin=="string")&&Number.isFinite(n.started)&&n.started>0&&Number.isFinite(n.elapsed)&&n.elapsed>=0&&n.elapsed<=68&&Number.isFinite(n.shown??0)&&(n.shown??0)>=0&&(n.shown??0)<=68}function Sg(n,e){let t=n.individuals.reduce((i,s)=>Math.max(i,s.uid),0)+1;if(n.stock[e.kind]>=1e6)throw Error("\u8BE5\u82B1\u8272\u5E93\u5B58\u5DF2\u6EE1");if(t>1e9)throw Error("\u4E2A\u4F53\u7F16\u53F7\u5DF2\u7528\u5C3D");return n.individuals.push({...e,uid:t,at:Date.now()}),n.stock[e.kind]++,t}function Tg(n,e,t){let i=n.pending;if(!Nf(i))throw Error("\u6CA1\u6709\u53EF\u5B89\u7F6E\u7684\u9493\u83B7");let s=n.exhibits[e],r=n.fleet.active[e],o=-1;if(e!==-1){if(!r||!s)throw Error("\u5C55\u7F38\u4E0D\u5B58\u5728");if(s.residents.length>=Sn(r,n.rank)){if(o=s.uids.indexOf(t??-1),o<0)throw Error("\u8BF7\u9009\u62E9\u4E00\u53EA\u539F\u4F4F\u5C45\u6C11\u79FB\u5165\u6682\u517B\u7BB1")}else{if(t!==void 0)throw Error("\u5C55\u7F38\u5DF2\u6539\u53D8");o=s.residents.length}}let a=Sg(n,{kind:i.id,score:i.score,source:"\u9493\u83B7",prize:{...i}});return s&&(s.uids[o]=a,s.residents[o]=i.id,s.scores[o]=i.score,n.fleet.revision++),delete n.pending,a}function Eg(n){let e=n.brood;if(!Wl(e)||e.elapsed!==68||e.shown!==68)throw Error("\u5C1A\u672A\u5B8C\u6210\u5B75\u5316");let t=e.children.map(i=>Sg(n,{kind:i.id,score:0,source:"\u7E41\u80B2",parents:e.parents.slice(),parentUids:e.parentUids?.slice(),origin:i.origin}));return n.hatched=(n.hatched??0)+t.length,delete n.brood,t}function Ag(n){let e=Array(192).fill(0);for(let t of n.individuals)e[t.kind]++;return e.map((t,i)=>Math.max(t,n.stock[i]))}var Ff=class{constructor(e){this.store=e;if(e.readOnly||e.error)throw Error(e.error||"\u8BF7\u5148\u6062\u590D\u5B58\u6863");this.base=e.record,this.save=structuredClone(this.base.save),this.revision=this.save.fleet.revision}store;base;save;revision;commit(){let e=this.base;if(e!==this.store.record||this.revision!==e.save.fleet.revision)throw Error("\u9986\u85CF\u5DF2\u6539\u53D8\uFF0C\u8BF7\u8FD4\u56DE\u5C55\u5385");let t={...e,save:structuredClone(this.save)};if(!this.store.write(t))throw Error(this.store.error||"\u4FDD\u5B58\u5931\u8D25");delete e.save.brood,delete e.save.pending,Object.assign(e.save,t.save),this.revision=e.save.fleet.revision,this.store.record=e}};var Of=class extends Ff{legacy=this;time=0;until=0;zone=0;fishing=new Qh;outfit=new ef(this.legacy);landing=new of(this.legacy);effects=new tf(this.legacy);pages;atlas;nursery;sound={play:()=>{}};ping(){}journal={record:()=>{}};exhibits={page:0};message="";finished=!1;destination=-1;collected=[];opening=!0;constructor(e,t){super(e);let i=this,s=this.pages=Object.create(this),r=Ag(this.save);if(Object.defineProperty(s,"nursery",{get(){return i.nursery??{open:!1}}}),Object.defineProperty(s,"save",{get(){return{...i.save,stock:r}}}),s.goFishing=o=>i.goFishing(o),this.atlas=new Pf(s),t==="fish")if(this.save.pending){if(!Nf(this.save.pending))throw Error("\u5F85\u63ED\u6653\u5361\u7247\u4E0D\u5B8C\u6574\uFF0C\u5DF2\u4FDD\u7559\u8FDB\u5EA6");this.landing.resume()}else this.goFishing();else if(t==="book")this.atlas.page="book";else{if(this.save.brood&&!Wl(this.save.brood))throw Error("\u7E41\u80B2\u8BB0\u5F55\u4E0D\u5B8C\u6574\uFF0C\u5DF2\u4FDD\u7559\u8FDB\u5EA6");let o=this.nursery=new lf(this.legacy);o.open=!0,o.collect=()=>{if(!o.ready)return;let a=Eg(this.save);this.commit(),this.collected=a,this.message="3 \u53EA\u65B0\u4F19\u4F34\u5DF2\u8FDB\u5165\u6682\u517B\u7BB1 \xB7 \u9009\u62E9\u5C55\u7F38\u63A5\u56DE",this.finished=!0}}this.opening=!1}persist(){this.opening||this.commit()}goFishing(e=this.outfit.kit.zone){if(this.save.pending&&!this.opening){if(!Nf(this.save.pending))throw Error("\u5F85\u63ED\u6653\u5361\u7247\u4E0D\u5B8C\u6574");this.fishing.enter(!0),this.atlas.page="closed",this.outfit.choose(this.save.pending.zone??0),this.fishing.duel.change("landed"),this.fishing.duel.progress=1,this.landing.start(this.save.pending);return}this.effects.clear(),this.fishing.enter(this.atlas.page==="book"),this.atlas.page="closed",this.atlas.archive.open=!1,this.outfit.screen=null;let t=this.outfit.kit.zone!==e;this.outfit.choose(e),t&&this.persist()}back(){let e=this.fishing;if(e.open){if(this.landing.prize){if(this.landing.screen!=="card"){this.landing.back();return}this.finished=!0;return}if(this.outfit.screen){this.outfit.screen=null;return}if(!e.hud){e.hud=!0;return}if(e.open=!1,e.fromBook){this.atlas.page="book";return}}else this.nursery?this.nursery.close():this.atlas.page!=="closed"&&this.atlas.close();this.closeIfDone()}closeIfDone(){!this.fishing.open&&this.atlas.page==="closed"&&!this.nursery?.open&&(this.finished=!0)}tick(e){if(this.time+=e,this.fishing.open)for(let t=e;t>1e-8;t-=1/120){let i=Math.min(t,.008333333333333333);this.fishing.tick(i);let s=this.landing.prize;this.landing.tick(i),!s&&this.landing.first&&this.save.pending&&this.pages.save.stock[this.save.pending.id]&&(this.landing.first=!1),this.effects.tick(i)}else this.nursery?this.nursery.advance(e):this.atlas.step(Math.min(.05,e))}settle(e,t){if(!this.landing.ready||this.finished)return;let i=this.save.pending;Tg(this.save,e,t),this.commit(),this.message=ot[i.id]+(e<0?" \u5DF2\u9001\u5165\u6682\u517B\u7BB1":" \u5DF2\u5165\u4F4F "+this.save.tankIds[e]),this.destination=e,this.finished=!0}target(e){let t=this.save.exhibits[e],i=this.save.fleet.active[e];t.residents.length>=Sn(i,this.save.rank)?(this.landing.tank=e,this.landing.screen="swap"):this.settle(e)}tap(e,t,i){let s=xt.width,r=this.fishing;if(r.open)if(this.landing.prize){if(["tanks","swap"].includes(this.landing.screen))return;this.landing.down(e-(s-405)/2,t,()=>{})}else r.hud?this.outfit.screen?wp(this.legacy,e,t):t<88?e<175?this.back():e>s-140?r.hud=!1:Math.abs(e-s/2)<130&&this.outfit.down(200,30):this.outfit.available&&t>596&&e<353?this.outfit.down(e<185?50:350,651):(t>530||["fight","bite"].includes(r.duel.phase))&&r.duel.press(i):r.hud=!0;else if(this.nursery)this.nursery.down(e-s/2+550,t);else if(this.atlas.archive.open)this.atlas.archive.down(this.legacy,e,t);else{let o=xg(this.legacy,e,t);o?.shelf!==void 0?this.atlas.select(o.shelf*12):o&&this.atlas.down(o.x,o.y)}this.closeIfDone()}report(){let e=this.atlas;return{width:xt.width,height:720,mode:this.fishing.open?"fish":this.nursery?"breed":"book",fishing:this.fishing.report,gear:this.outfit.report,card:this.landing.report,brood:this.nursery?.report,atlas:{id:e.index,color:e.morph,archive:e.archive.open,card:e.card,shelf:e.shelf}}}};function Cg(n,e,t){let i=e.save,s=i.pending,r=e.landing,o=r.screen==="swap",a=r.tank;n.replaceChildren();function l(u,f=""){let m=document.createElement("div");return m.textContent=u,m.className=f,n.append(m),m}l(ot[s.id]+" \xB7 "+s.score+" \u5206","catchName").style.color=un[Xt(s.id)],l(o?"\u8BF7\u9009\u62E9\u79FB\u56DE\u6682\u517B\u7BB1\u7684\u5C45\u6C11":"\u9009\u62E9\u5165\u4F4F\u5C55\u7F38","pickTitle");let c=l("","destinations"),h=(u,f,m)=>{let x=document.createElement("button");return x.textContent=f,x.onclick=()=>t(m),u.append(x),x};o?i.exhibits[a].uids.forEach((u,f)=>{let m=i.exhibits[a].residents[f],x=h(c,"#"+u+"\u3000"+ot[m]+"\u3000"+i.exhibits[a].scores[f]+" \u5206",()=>e.settle(a,u));x.style.borderLeftColor=un[Xt(m)]}):(i.fleet.active.forEach((u,f)=>{let m=i.exhibits[f].residents.length,x=Sn(u,i.rank);h(c,pi[i.tanks[f].wing??0].name+" \xB7 "+u.id+"\u3000"+Yt[u.spec].name+"\u3000"+m+"/"+x+(m>=x?"\u3000\u6362\u9C7C":"\u3000\u5165\u4F4F"),()=>e.target(f))}),i.tanks.length||(c.innerText="\u5F53\u524D\u8FD8\u6CA1\u6709\u5C55\u7F38\uFF0C\u53EF\u4EE5\u5148\u9001\u53BB\u6682\u517B\u7BB1\u3002"));let d=l("","boatActions");h(d,"\u8FD4\u56DE",()=>r.back()),o||h(d,"\u5148\u6682\u517B",()=>e.settle(-1))}var{sin:_e,cos:Be,PI:ji,pow:nR,sqrt:iR,abs:UM,max:sR,min:rR}=Math,ut=ji*2,ti=(n,e,t)=>n+(e-n)*t;function Sp(n,e,t){return[16,8,0].reduce((i,s)=>i+(Math.round(ti(n>>s&255,e>>s&255,t))<<s),0)}function Zi(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Xl(n,e,t){return[ti(n[0],e[0],t),ti(n[1],e[1],t),ti(n[2],e[2],t)]}var zs=class{p=[];rgb=[];attr=[];indices=[];grid(e,t,i){let s=this.p.length/3;for(let r=0;r<=t;r++)for(let o=0;o<=e;o++){let[a,l,c=0,h=0]=i(o/e,r/t);if(this.p.push(...a),this.rgb.push((l>>16)/255,(l>>8&255)/255,(l&255)/255),this.attr.push(c,h),o&&r){let d=s+r*(e+1)+o;this.indices.push(d-e-2,d-e-1,d,d-e-2,d,d-1)}}}oval(e,t,i,s=12,r=0,o=0){this.grid(s,Math.ceil(s*.55),(a,l)=>{let c=(l-.5)*ji;return[[e[0]+t[0]*Be(c)*Be(a*ut),e[1]+t[1]*_e(c),e[2]+t[2]*Be(c)*_e(a*ut)],i,r,o]})}tube(e,t,i,s,r,o=r,a=7,l=0){let c=new G(...t).sub(new G(...e)).normalize(),h=new G(0,0,1);UM(c.z)>.9&&h.set(0,1,0),h.cross(c).normalize();let d=h.clone().cross(c);this.grid(a,1,(u,f)=>{let m=Xl(e,t,f),x=h.clone().multiplyScalar(Be(u*ut)).addScaledVector(d,_e(u*ut)).multiplyScalar(ti(i,s,f));return[[m[0]+x.x,m[1]+x.y,m[2]+x.z],f?o:r,l]})}finish(){let e=new ln;for(let[t,i,s]of[["position",this.p,3],["tint",this.rgb,3],["detail",this.attr,2]])e.setAttribute(t,new Gt(i,s));return e.setIndex(this.indices),e.computeVertexNormals(),e}};var Vs=1054769,FM=16774858;function Tp(n,e,t,i=0){n.grid((e.length-1)*3,30,(s,r)=>{let o=s*(e.length-1),a=Math.min(e.length-2,Math.floor(o)),l=e[a],c=e[a+1],h=o-a;return[[ti(l[0],c[0],h),ti(l[1],c[1],h)+ti(l[2],c[2],h)*_e(r*ut),ti(l[3],c[3],h)*Be(r*ut)],i,t]})}function Ii(n,e,t,i,s,r,o=0,a=0){n.grid((i.length-1)*6,9,(l,c)=>{let h=Xl(e,t,l),d=l*(i.length-1),u=Math.min(i.length-2,Math.floor(d)),f=Xl(i[u],i[u+1],d-u),m=Xl(h,f,c);return m[2]+=.012*_e(c*ji)*Be(l*ut*6),[m,c>.91?r:Sp(s,r,.12+.18*Be(l*ut*9)*c+.17*c),a,o*c]})}function Ep(n,e,t,i,s,r){for(let o of[-1,1]){for(let[a,l]of[1,.88,.63].entries())n.oval([e,t,o*(i+a*s*.13)],[s*l,s*l,s*.48],[Vs,r,331809][a],14,6);n.oval([e+s*.21,t+s*.28,o*(i+s*.75)],[s*.22,s*.22,s*.09],16777215,8,6)}}function Rg(n){let e=new zs,t=n===2,i=t?16742422:2644205;Tp(e,[[.81,-.063,.022,.026],[.731,.015,.146,.094],[.57,.057,.255,.161],[.36,.041,.351,.217],[.04,.012,.407,.233],[-.24,.013,.389,.205],[-.45,.007,.287,.137],[-.68,0,.116,.065],[-.79,0,.091,.032]],n),Ii(e,[-.68,.08,0],[-.68,-.08,0],t?[[-.98,.256,0],[-1.12,.214,0],[-1.166,.08,0],[-1.166,-.12,0],[-1.08,-.24,0],[-.96,-.245,0]]:[[-1.19,.317,0],[-1.056,.13,0],[-1.017,0,0],[-1.066,-.14,0],[-1.205,-.31,0]],t?i:16768035,Vs),Ii(e,[.46,.21,0],[-.65,.07,0],[[.34,.398,0],[.2,.505,0],[-.09,.53,0],[-.24,t?.4:.51,0],[-.4,.456,0],[-.53,.37,0],[-.66,.11,0]],i,Vs),Ii(e,[-.03,-.28,0],[-.65,-.075,0],[[-.16,-.39,0],[-.4,-.412,0],[-.548,-.36,0],[-.63,-.08,0]],i,Vs);for(let s of[-1,1])Ii(e,[.25,.007,s*.216],[.19,-.14,s*.203],[[.048,-.011,s*.395],[-.112,-.09,s*.456],[-.153,-.197,s*.45],[-.074,-.277,s*.408],[.07,-.247,s*.326]],t?16750867:16768582,Vs,1),Ii(e,[.29,-.245,s*.094],[.13,-.25,s*.105],[[.178,-.421,s*.173],[.043,-.473,s*.185],[-.012,-.318,s*.112]],i,Vs,.42),e.tube([.819,-.062,0],[.744,-.096,s*.079],.012,.008,Vs),e.tube([.744,-.096,s*.079],[.678,-.085,s*.129],.009,.005,Vs),e.oval([.783,-.088,0],[.033,.022,.063],t?16356422:2386900,12);return Ep(e,.538,.099,.166,.103,t?16758571:13692415),e.finish()}function NM(){let n=new zs;Tp(n,[[.846,-.044,.042,.196],[.826,-.012,.088,.242],[.738,-.005,.142,.302],[.54,0,.183,.303],[.282,.01,.195,.256],[.04,.014,.18,.211],[-.255,.018,.147,.154],[-.57,.015,.091,.085],[-.841,.012,.046,.037],[-.936,0,.027,.019]],1),n.oval([.843,-.047,0],[.015,.023,.199],465201,28),n.oval([.84,-.073,0],[.016,.009,.182],13754847,20);for(let e of[-1,1])Ii(n,[.29,-.038,e*.18],[-.056,-.109,e*.101],[[.175,-.153,e*.402],[-.12,-.296,e*.642],[-.197,-.319,e*.66],[-.119,-.182,e*.421],[-.14,-.097,e*.122]],2642289,12313304,.22,8),Ii(n,[-.4,-.046,e*.088],[-.56,-.037,e*.065],[[-.61,-.127,e*.203],[-.646,-.103,e*.162],[-.579,-.054,e*.091]],2642289,9746115);return Ep(n,.736,.001,.299,.021,11917258),Ii(n,[.12,.149,0],[-.28,.104,0],[[-.045,.285,0],[-.206,.388,0],[-.254,.387,0],[-.193,.24,0],[-.309,.115,0]],2376802,8636116,0,8),Ii(n,[-.489,.078,0],[-.69,.048,0],[[-.661,.173,0],[-.658,.096,0],[-.721,.05,0]],2376802,7050141),Ii(n,[-.85,.041,0],[-.849,-.034,0],[[-1.164,.462,0],[-1.177,.38,0],[-1.048,.08,0],[-1.033,-.009,0],[-1.155,-.286,0],[-1.147,-.326,0]],2442084,10207959,0,8),n.finish()}function OM(){let n=new zs;for(let e of[-1,1])n.grid(26,30,(t,i)=>{let s=i*1.37,r=.51-.21*i-.51*i*i,o=-.606+.38*i+.013*i*i;return[[ti(r,o,t),.092*_e(t*ji)*(1-i)+.032*i,s*e],0,4]}),n.oval([.49,.01,e*.235],[.109,.066,.085],2380153),Ii(n,[.39,0,e*.26],[.46,-.054,e*.113],[[.68,.04,e*.28],[.779,.021,e*.302],[.692,-.042,e*.161]],12379881,2177890);Ep(n,.525,.036,.305,.028,FM),Tp(n,[[.534,-.01,.025,.17],[.423,-.004,.08,.268],[.09,.001,.135,.356],[-.32,.012,.105,.261],[-.59,0,.029,.057]],4),n.oval([.529,-.021,0],[.018,.025,.148],Vs);for(let e=0;e<16;e++)n.tube([-.57-.065*e,0,0],[-.635-.065*e,0,0],.02-e*.001,.019-e*.001,1586513);return Ii(n,[-.283,.073,0],[-.51,.04,0],[[-.47,.22,0],[-.447,.079,0],[-.53,.032,0]],2310756,9887207),n.finish()}function BM(){let n=new zs;n.grid(64,18,(e,t)=>{let i=e*ut,s=t*ji*.56,r=.664*_e(s)*(1+.024*Be(i*16));return[[r*Be(i),.24+.63*Be(s)+.03*_e(i*16)*t,r*_e(i)],0,5]});for(let e=0;e<19;e++){let t=e*2.4,i=e<5?.16:.54,s=e<5?1.12:.97+.55*(_e(e*3.8)*.5+.5);n.grid(5,25,(r,o)=>{let a=t+.25*_e(o*8+e),l=(e<5?.064+.023*Be(o*43+e):.018)*(1.05-o*.88);return[[i*Be(a)+l*Be(r*ut)+.072*_e(o*11+e),.21-o*s,i*_e(a)+l*_e(r*ut)],Sp(e<5?16756187:10877695,9657321,o),0,o]})}return n.finish()}var wa=[null,NM(),Rg(2),Rg(3),OM(),BM()];function zM(){let e=new Uint8Array(262144),t=Zi(427),i=Array.from({length:64},()=>[t()*.8+.1,t()*.8+.1]);for(let r=0;r<256*256;r++){let o=r%256/256,a=Math.floor(r/256)/256,l=8*o+.28*_e(ut*a*2+_e(o*ut*3))+.08*Be(a*ut*7),c=8*a+.24*Be(o*ut*2)+.18*_e(ut*(o*4+a*3)),h=99,d=99;for(let u=Math.floor(c)-1;u<=Math.floor(c)+1;u++)for(let f=Math.floor(l)-1;f<=Math.floor(l)+1;f++){let m=i[(u+16)%8*8+(f+16)%8],x=(f+m[0]-l)**2+(u+m[1]-c)**2;x<h?(d=h,h=x):x<d&&(d=x)}e[r*4]=255*Math.exp(-16*(d-h)),e[r*4+1]=128+55*_e(ji*6*o+Be(a*ut*4))+53*Be(ut*(o*4+a*2)),e[r*4+2]=128+70*_e(ji*8*a+_e(o*ut*5))+42*_e(ut*(a*8+o*7)),e[r*4+3]=t()*255}let s=new lr(e,256,256);return s.wrapS=s.wrapT=Vo,s.minFilter=s.magFilter=An,s.needsUpdate=!0,s}var gi={clock:{value:0},waves:{value:zM()},aspect:{value:1.78},sun:{value:1},shadows:{value:Array.from({length:5},()=>new Dt)}},VM=`
uniform float clock,aspect,sun;
uniform sampler2D waves;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec3 deep(vec3 p){
 float h=clamp(.46+p.y*.084,0.,1.);
 return mix(vec3(.024,.14,.29),vec3(.04,.69,.81),h*h*.7+.3*h);
}
float ripple(vec2 p){
 vec2 u=p*.148;
 vec3 a=texture2D(waves,u+vec2(.016,.018)*clock).rgb;
 vec3 b=texture2D(waves,u.yx*1.17+.075*a.gb-vec2(.012,.02)*clock).rgb;
 return a.r*.38+b.r*.52+1.15*a.r*b.r;
}
`;var Sa=VM;function Bf(n=0,e=!1){return new vt({uniforms:{...gi,kind:{value:n},visibility:{value:1},beat:{value:0},turn:{value:0},tankDepth:{value:0},tankCenter:{value:0}},side:nn,transparent:e,depthWrite:!e,vertexShader:`
 uniform float kind,clock,beat,turn,tankDepth,tankCenter;
 attribute vec3 tint;attribute vec2 detail;
 varying vec3 P,N,L,C; varying vec2 A;
 void main(){
 vec3 p=position;float x=p.x;float z=p.z;
 float flex=detail.y;
 if(kind==0.){
 if(flex==.72){p.x+=cos(clock*.31)*1.9;p.y+=sin(clock*.43+p.z*.31)*.51;}
 p.x+=flex*(.62*sin(clock*1.22+p.z*.84+p.y*1.5)+.38*sin(.74*clock+p.x));
 p.z+=flex*.26*cos(p.y+clock);
 }else if(kind==4.){
 float w=abs(z);
 p.y+=pow(w,1.72)*.53*sin(beat-w*2.16+x*.87);
 p.z*=1.-.105*w*pow(cos(beat-w*2.16+x*.87),2.);
 p.y+=.07*x*sin(beat*1.7+x*4.);
 p.z+=.12*min(0.,x)*sin(x*3.+beat);
 }else if(kind==5.){
 float a=.5+.5*sin(beat+min(0.,p.y)*2.);
 p.xz*=1.+(.5-a)*.32*(1.-smoothstep(.36,.9,p.y));
 p.y+=.16*a*max(0.,p.y);
 p.x+=flex*.145*sin(clock*2.+p.y*4.+z*3.)+flex*.11;
 p.z+=flex*.093*cos(clock*1.75+p.y*4.+x*3.);
 }else{
 float tail=max(.0,.43-x),phase=beat+3.6*x;
 float amp=kind==1.?.124:.157;
 float yaw=(turn*.77+amp*1.58*sin(phase))*tail;
 p.x+=tail*(1.-cos(yaw));
 p.z+=tail*tail*(amp*sin(phase)+turn*.34);
 p.z+=sign(z)*flex*.115*sin(beat*1.68+x*2.);p.x+=flex*.086*cos(beat*1.68+x*2.);
 p.y+=flex*.08*cos(beat*1.62+x*2.);
 p.y-=smoothstep(.61,.84,x)*(1.-smoothstep(-.09,-.015,p.y))*.012*(1.+sin(beat*.71));p.y+=.009*sin(beat*1.5+x*3.)*tail;
 }

 // Curve the trailing spine along the end glass during tight U turns.
 if(tankDepth>0. && kind==1.){
 float lateral=abs(normalize(modelMatrix[0].xyz).z);
 float bend=smoothstep(.47,1.,lateral)*max(0.,-p.x-.26);
 p.x+=.61*bend*bend;
 p.z-=.72*bend*bend;
 }
 P=(modelMatrix*vec4(p,1.)).xyz;
 if(tankDepth>0.){
 float dz=P.z-modelMatrix[3].z;
 float limit=tankDepth-abs(modelMatrix[3].z-tankCenter);
 if(kind==1. && abs(dz)>limit*.8)P.z=modelMatrix[3].z+sign(dz)*limit*(.8+.19*tanh((abs(dz)/limit-.8)*5.));
 }
 N=mat3(modelMatrix)*normal;
 L=position;C=tint;A=detail;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,fragmentShader:Sa+`
 uniform float tankDepth;uniform vec4 shadows[5];uniform float kind,visibility;
 varying vec3 P,N,L,C;varying vec2 A;
 float lineAt(float d,float sz){return 1.-smoothstep(sz-.006,sz+.006,abs(d));}
 void main(){
 vec3 V=normalize(cameraPosition-P);
 vec3 n=normalize(N);if(dot(n,V)<0.)n=-n;
 float fres=pow(1.-abs(dot(n,V)),3.);
 vec3 c=C;float tag=A.x;
 vec3 l=floor(L*96.)/96.;
 float x=l.x,y=l.y;
 float alpha=1.;
 if(tag>.5&&tag<1.5){
 float belly=1.-smoothstep(-.11,-.072,y+.026*sin(3.*x));
 c=mix(mix(vec3(.07,.19,.31),vec3(.185,.43,.53),.58+1.7*y),vec3(.77,.88,.84),belly);
 vec2 uv=vec2(x,y+abs(l.z)*.23)*vec2(15.,22.);
 vec2 cell=floor(uv);vec2 frac=fract(uv)-.5;
 float spot=1.-smoothstep(.115,.216,length(frac+.41*vec2(hash(cell)-.5,hash(cell+1.)-.5)));
 spot*=.64+.44*hash(cell+2.);float bars=lineAt(fract(x*6.+.07*sin(y*17.)+.5)-.5,.06);
 float ridge=lineAt(fract(y*17.+sin(x*3.)*.26)-.5,.09);
 c+=vec3(.67,.68,.55)*(1.-belly)*max(.0,.19*ridge+.19*bars+spot*.93);
 if(x>.223&&x<.48&&y<.027&&y>-.109&&abs(l.z)>.14)c*=1.-.62*lineAt(fract((x-y*.1+y*y*3.)*20.)-.5,.13);
 if(abs(y+.025)<.01&&x<.23&&x>-.79)c*=1.22;
 }
 if(tag>7.5&&tag<8.5){
 vec2 uv=vec2(x*19.,(y+l.z*.59)*20.);
 float dotS=length(fract(uv)-.5+.33*(hash(floor(uv))-.5));
 c+=.32*(1.-smoothstep(.12,.2,dotS));
 }
 if(tag>1.5&&tag<2.5){
 float band=min(min(abs(x-.34-y*.28)-.078,abs(x+.155+cos(y*7.)*.085)-.084),abs(x+.66-y*.14)-.06);
 c=band<0.?vec3(.99,.966,.845):band<.043?vec3(.09,.052,.108):mix(vec3(.96,.22,.028),vec3(1.,.68,.09),.5+y);
 }
 if(tag>2.5&&tag<3.5){
 c=mix(vec3(.14,.18,.82),vec3(.05,.65,1.),.56-y*.73);
 float sweep=abs(y-.21+.13*x*x+.09*x)-.086;
 if((sweep<0.&&x<.52)||(x<.19&&length(vec2((x+.29)*.6,y+.008))<.31&&length(vec2((x+.245)*.78,y-.012))>.131)||x<-.61)c=vec3(.033,.063,.17);
 if(x<-.55-abs(y)*.95)c=vec3(1.,.85,.09);
 }
 if(tag>3.5&&tag<4.5){
 float s=abs(l.z);
 c=mix(vec3(.055,.119,.23),vec3(.165,.31,.43),abs(y)*4.);
 if(y<-.026)c=vec3(.66,.85,.89);
 else if(abs(s-.27-x*.52)<.075&&x>-.15)c=vec3(.75,.92,.96);
 if(s>.34)c+=vec3(.12,.21,.26)*smoothstep(.35,1.37,s)+.12*step(.94,hash(floor(l.xz*21.)));
 if(s>1.24)c+=vec3(.28,.56,.61)*smoothstep(1.24,1.38,s);
 }
 if(tag>4.5&&tag<5.5){
 float angle=atan(L.z,L.x);
 float vein=pow(abs(cos(angle*8.+.37*sin(y*8.))),16.);
 float edge=1.-smoothstep(.0,.07,abs(L.y-.12-.026*sin(angle*16.)));
 c=mix(vec3(.46,.29,.89),vec3(.99,.59,.91),smoothstep(.12,.76,L.y));
 c+=vec3(.48,.81,.99)*(vein*.67+fres*.72+edge*.84);
 alpha=min(1.,.49+fres*.55+vein*.33+edge*.34);
 }
 if(tag>1.5&&tag<3.5){
 vec2 scales=l.xy*vec2(19.,25.);
 scales.x+=.5*mod(floor(scales.y),2.);
 float ring=lineAt(length(fract(scales)-vec2(.69,.52))-.42,.076);
 c+=vec3(.085,.105,.127)*ring*smoothstep(-.28,.34,y);
 float arc=abs(length(vec2(x-.546,(y-.04)*.93))-.264);
 if(x>.24&&x<.45&&y<.081)c*=.99-.26*lineAt(arc,.009);
 if(x<-.48&&tag<2.5)c+=vec3(.02,.065,.025);
 }
 float ca=ripple(P.xz+P.y*vec2(.4,.84));
 float diff=max(0.,dot(n,normalize(vec3(-.37,.88,.31))));
 float ramp=floor(diff*6.)/6.;
 float level=clamp((P.y+5.)*.105,0.,1.);
 vec3 col=c*(vec3(.63,.69,.85)+vec3(.53,.47,.33)*ramp);
 col+=vec3(.53,.95,.87)*(ca*.47*diff+fres*(kind>0.?.26:.09))*sun;
 col+=vec3(.48,.72,.81)*pow(max(0.,dot(reflect(-V,n),normalize(vec3(-.28,.91,.31)))),34.)*.55;
 if(tag>5.5&&tag<6.5)col=c;
 if(kind==5.)col=mix(col,c+.06,.76);
 if(tag>6.5&&tag<7.5){
 float sand=texture2D(waves,P.xz*.07).g;
 float stripe=sin(P.z*13.+sin(P.x*2.9+P.z*2.)*1.2);
 col=(vec3(.62,.84,.82)+vec3(.22,.09,.01)*sand)*(.92+.068*stripe+.065*hash(floor(P.xz*24.)))+ca*.38;
 for(int i=0;i<5;i++){
 vec4 sh=shadows[i];vec2 delta=P.xz-sh.xy;
 mat2 rot=mat2(cos(sh.w),sin(sh.w),-sin(sh.w),cos(sh.w));
 vec2 q=rot*delta/vec2(sh.z+.38,sh.z*.32+.32);
 col*=1.-.34*exp(-dot(q,q)*1.67);
 }
 col*=.54+.45*smoothstep(0.,4.,6.-abs(P.x+1.4*sin(P.z*.6)));
 }
 if(kind==0.&&tag<6.)col*=mix(vec3(.68,.84,.95),vec3(1.07,1.05,1.04),.41+level);
 float fog=1.-exp(-max(0.,-P.z+.48)*.113);
 if(kind==0.)fog=max(fog,.93*(1.-smoothstep(-16.,-6.,P.z)));if(tankDepth==0.)col=mix(col,deep(P),fog);
 if(kind>0.&&kind!=5.)col*=.82+.18*smoothstep(.0,.32,abs(dot(n,V)));
 col*=mix(vec3(.37,.51,.85),vec3(1.),sun);
 if(kind==5.)col+=vec3(.24,.32,.31)*(1.-sun);
 gl_FragColor=vec4(col,alpha*visibility);
 }`})}var{sin:wr,cos:Pg,abs:GM}=Math,zf=document.createElement("canvas");zf.width=405;zf.height=86;var Dg=zf.getContext("2d"),kg=Dg.createImageData(405,86),HM=new Uint32Array(kg.data.buffer),Ig=new Float32Array(405),Ap=new Float32Array(405),Lg=new Float32Array(405);function Vf(n,e,t=274){for(let i=0;i<405;i++)Ig[i]=wr(i*.092+e*.91)+.61*wr(i*.19-e*.74),Ap[i]=Pg(i*.048-e*1.6)*.83+wr(i*.22+e*1.75)*.4,Lg[i]=wr(i*.029+e*.73)*.72+wr(i*.056-e*1.34);for(let i=0;i<86;i++){let s=i/86,r=17*Math.sqrt(i+4),o=wr(r*.91+e*1.21),a=Pg(r*1.51-e*1.72),l=wr(r*.27-e),c=wr(r*.71+e*.44);for(let h=0;h<405;h++){let d=Ig[h]*o+Ap[h]*a+Lg[h]*l+c,u=GM(h-t)<(12+s*43)*(1+Ap[h]*.38);HM[h+i*405]=u&&d>1.45?3403350015:d>2.62?2986344178:d>1.56?1728050552:d>.74?872148596:d<-2.6?1939101444:d<-1.28?1235770115:d<-.75?682322178:0}}Dg.putImageData(kg,0,0),n.drawImage(zf,0,181)}function Gf(n,e){let t=e.phase,i=t==="fight",s=i&&!e.holding&&e.tension>.46,r=e.tension>.76&&i&&e.holding,o={release:"\u9C7C\u513F\u56DE\u5230\u6D77\u91CC\u4E86",ready:"\u770B\u51C6\u6D6E\u6F02\u6C89\u4E0B\u53BB\u7684\u77AC\u95F4",cast:"\u9C7C\u9975\u5165\u6C34\u540E\uFF0C\u7559\u610F\u6D6E\u6F02",wait:"\u7B49\u6D6E\u6F02\u6C89\u4E0B\u53BB\u518D\u63D0\u7AFF",nibble:"\u9C7C\u513F\u5728\u8BD5\u63A2 \xB7 \u518D\u7B49\u7B49",bite:"\u6D6E\u6F02\u6C89\u4E86\uFF01\u6309\u4F4F\u63D0\u7AFF",fight:s?"\u4FDD\u6301\u677E\u624B\uFF0C\u7B49\u5F20\u529B\u4E0B\u964D":r?"\u9C7C\u5728\u51B2\u523A\uFF01\u677E\u624B\u5378\u529B":e.slack>1.5?"\u9C7C\u7EBF\u677E\u4E86\uFF01\u5FEB\u6536\u7EBF":"\u6309\u4F4F\u6536\u7EBF \xB7 \u7EA2\u533A\u677E\u624B",landed:"\u6210\u529F\u9493\u8D77\uFF01",lost:e.reason},a={release:"\u653E\u751F\u4E2D",ready:"\u629B  \u7AFF",cast:"\u629B\u7AFF\u4E2D",wait:"\u7B49  \u5F85",nibble:"\u8BD5\u9975\u4E2D",bite:"\u63D0  \u7AFF",fight:s?"\u5378\u529B\u4E2D":r?"\u677E  \u624B":e.holding?"\u6536\u7EBF\u4E2D":"\u6309\u4F4F\u6536\u7EBF",landed:"\u63ED\u6653\u4E2D",lost:"\u518D\u629B\u4E00\u7AFF"},l=!s&&!["release","cast","wait","nibble"].includes(t),c=r?"#ff785a":t==="bite"?"#fff496":l?Le:"#305273";if(i){re(n,80,535,245,56,de,5),re(n,82,537,241,52,"#104268",4);for(let d=0;d<2;d++){let u=553+d*22;ee(n,d?"\u5F20\u529B":"\u6536\u7EBF",111,u,12,J),re(n,136,u-6,176,12,de),d&&(W(n,138,u-4,116,8,"#306583"),W(n,254,u-4,54,8,"#963c44"));let f=172*(d?Fn(e.tension/1.14):e.progress);W(n,138,u-4,f,8,d?r?"#ff5639":Le:"#31e4bc"),W(n,138,u-4,f,2,"#ffffff70"),W(n,137+f,u-6,3,12,J)}}re(n,87,598,231,29,"#0b2146eb",4),ee(n,o[t],202,613,14,r?"#ffae82":J);let h=636+(i&&e.holding?3:0);re(n,118,636,169,57,de,6),re(n,121,h,163,52,"#9b4a31",5),re(n,121,h,163,47,c,5),W(n,126,h+2,153,3,l?"#fff3bb":"#6597ad"),ee(n,a[t],202,h+25,20,l?de:J)}function Cp(n,e=1){let t=n?.items??[],i=10+5*qi(e),s=(b,y)=>n?.tiles[qt(b,y)]??n?.base??0,r=0,o=new Set,a=[];for(let b=0;b<i;b++)for(let y=0;y<fo;y++){let v=s(y,b);v&&(r++,o.add(v),y%5===2&&b%4===2&&a.push({col:y,row:b,weight:1}))}if(r&&!a.length){let b=Number(Object.keys(n.tiles).find(y=>n.tiles[+y]>0));Number.isFinite(b)&&a.push({col:b%fo,row:Math.floor(b/fo),weight:1})}let l=r?Math.min(16,Math.ceil(12*r/(fo*i))+Math.min(4,(o.size-1)*2)):0,c=b=>{let y=t.filter(v=>Math.floor(v.kind/3)===b);return Math.min(18,new Set(y.map(v=>v.kind)).size*4+Math.min(6,y.length*2))},h=c(0),d=c(1),u=c(2),f=t.filter(b=>b.kind>=6),m=t.filter(b=>b.kind<3),x=0;for(let b of t){if(uo(b.kind))continue;let y=(b.kind<3?f:m).some(v=>(b.col-v.col)**2+(b.row-v.row)**2<=16);y&&b.kind<3&&x++,a.push({col:b.col,row:b.row,weight:3+(y?5:0)+(s(b.col,b.row)?1:0)})}let g=Math.min(30,Math.min(x,f.length)*8+(d&&u&&h?6:0));return{score:l+h+d+u+g,flooring:l,greenery:h,comfort:d,lighting:u,harmony:g,spots:a}}function Rp(n){let e=Array.from({length:Xi(n.rank??1)},(i,s)=>Cp(n.rooms?.[s],n.rank)),t=e.reduce((i,s)=>i+s.score,0);return{rooms:e,points:t,...o1(t)}}function Hf(n,e=0){let t=ra[Ne(n)]>=350?12:0,i=n>=Xe?16:0,s=e>=640?6+Math.floor((e-640)/20):0;return{species:t,colour:i,grade:s,points:t+i+s}}function Ug(n){let e=new Set,t=(n.exhibits??[]).map(i=>{let s=0,r=i.residents.map((a,l)=>{e.add(Ne(a));let c=i.scores?.[l]??0,h=Hf(a,c);return s+=h.points,{id:a,score:c,slot:l,...h}}),o=r.filter(a=>a.points>0).sort((a,l)=>l.points-a.points||l.score-a.score)[0];return{power:s,star:o,fish:r}});return{tanks:t,appeal:t.reduce((i,s)=>i+s.power,0),stockBonus:Q1(t.reduce((i,s)=>i+s.fish.length,0)),diversity:i1(e.size)}}var Ta=class{constructor(e){this.save=e;this.display=Ug(e),this.decor=Rp(e),e.decorBuzz=Math.min(Dd,e.decorBuzz??0),e.scenePhotos??=0,e.rests??=0,e.decorIncome??=0,e.press??=0,e.premium??=0,e.starPhotos??=0}save;display;decor;decorFade=0;fade=0;refreshDecor(){this.decor=Rp(this.save),this.decor.points||(this.save.decorBuzz=0,this.decorFade=0)}get decorHeat(){return this.save.decorBuzz??0}get decorExtra(){return this.decor.fee+this.premium-Ld(this.display.appeal+this.buzz)}snapScene(){this.save.scenePhotos++,this.save.decorBuzz=Math.min(Dd,this.decorHeat+1)}refresh(){this.display=Ug(this.save),this.display.appeal||(this.save.press=0,this.fade=0)}power(e){return this.display.tanks[e]?.power??0}get buzz(){return this.save.press??0}get value(){return Math.min(100,this.display.appeal+this.buzz+this.decor.popularity+this.decorHeat)}get premium(){return Ld(this.value)}get bonus(){return op(this.save.rank)}get base(){let e=this.save.tanks.reduce((t,i,s)=>t+(this.save.exhibits?.[s]?.residents.length?i.level:0),0);return 3+s1(e)+this.display.diversity+this.display.stockBonus+this.bonus}get price(){return this.base+this.premium+this.decor.fee}get flow(){return r1(this.value,qi(this.save.rank))}tick(e){this.decorHeat>0&&(this.decorFade+=e)>=10&&(this.decorFade=0,this.save.decorBuzz=this.decorHeat-1),this.buzz>0&&(this.fade+=e)>=8&&(this.fade=0,this.save.press=this.buzz-1)}photo(e){this.power(e)&&(this.save.starPhotos++,this.save.press=Math.min(15,this.buzz+2))}get report(){return{popularity:this.value,photoBuzz:this.buzz,decor:{fee:this.decor.fee,extra:this.decorExtra,popularity:this.decor.popularity,heat:this.decorHeat,ratings:this.decor.rooms.map(e=>e.score)},basePrice:this.base,premium:this.premium,flow:this.flow,...this.display}}};var{sin:Ea,cos:Pp,PI:Fg,round:Wf}=Math;function Ng(n,e,t,i){if(!(e<-1.04||e>1.42)){if(n.save(),e<0){let s=at((e+1.04)/1.04);n.globalAlpha=at(s*4);for(let r=0;r<18;r++){let o=(1-s)*(177+31*Ea(r*7)),a=r*2.4+s*3;for(let l=3;l>=0;l--){let c=Wf(202+(o+l*4)*Pp(a-l*.039)),h=Wf(326+(o+l*4)*Ea(a-l*.039));l?W(n,c,h,2,2,"#ffe39997"):di(n,c,h,4+r%4,r%2?J:t)}}qe(n,202,326,102,"#fff3a464")}else for(let s of i?[0,.55]:[0]){let r=Fn((e-s)/.84);if(r<=0||r>=1)continue;n.globalAlpha=Ea(Fg*r)*.92;let o=s?"#ffe085":t;for(let a=0;a<16;a++){let l=a*Fg/8+r*.24,c=32+300*(1-(1-r)**3),h=Wf(202+Pp(l)*c),d=Wf(281+Ea(l)*c);De(n,o,1.6,h,d,h-34*Pp(l)*(1-r),d-34*Ea(l)*(1-r)),di(n,h,d,8*(1-r)+2,J)}}n.restore()}}function Og(n,e,t){if(e<.38)return;n.save();let i=at((e-.38)/.55);n.globalAlpha=i;for(let s of[-1,1]){n.save(),n.translate(202+s*58,82),n.scale(s,1);for(let r=0;r<5;r++){let o=r*17*i,a=-Math.round(r*r*.64);De(n,t,1.6,o,a,o+12,a-3),r>0&&(De(n,J,2,o+4,a-1,o,a-5),De(n,t,2,o+5,a,o+3,a+5))}di(n,91*i,-15,6+Ea(e*5)*2,J),n.restore()}n.restore()}var{cos:Bg,sin:go,PI:zg}=Math,Gs="#ffcc66",xs="#6affe0";function Xf(n,e,t,i,s,r){re(n,e,t,i,54,de,6),re(n,e+2,t+2,i-4,49,r,5),W(n,e+8,t+4,i-16,2,"#ffffff91"),W(n,e+7,t+45,i-14,5,"#05143338"),ee(n,s,e+i/2,t+26,17,r===Gs||r===xs?de:J)}function WM(n,e){let t=e.landing,i=t.prize,s=e.time,r=t.screen==="confirm",o=t.screen==="swap";if(ro(n,23,66,359,524,Mf[zi(i.score)],"#10345a"),ee(n,r?"\u653E\u56DE"+fn[e.zone]+"\uFF1F":o?"\u9009\u62E9\u4E00\u5C3E\u79FB\u56DE\u6682\u517B\u7BB1":"\u9009\u62E9\u5165\u4F4F\u7684\u9C7C\u7F38",202,109,22,J),ee(n,ot[i.id]+"  \xB7  "+i.score+" \u5206",202,146,16,Gs),r)qe(n,202,290,140,"#47ebff80"),Us(n,t.fish,i.id,s,212,289+6*go(s*2),4),ee(n,"\u653E\u751F\u540E\u65E0\u6CD5\u518D\u5E26\u56DE\u8FD9\u6761\u9C7C",202,425,17,J),ee(n,"\u56FE\u9274\u548C\u6700\u9AD8\u5206\u4ECD\u4F1A\u4FDD\u7559",202,461,15,xs);else{ee(n,o?"\u7B2C "+(t.tank+1)+" \u7F38\u5DF2\u6EE1 \xB7 \u539F\u4F4F\u9C7C\u4F1A\u4FDD\u7559":"\u6EE1\u7F38\u53EF\u6362\u9C7C \xB7 \u4E5F\u53EF\u4EE5\u5148\u6682\u517B",202,173,13,xs);for(let c=0;c<5;c++){let h=o?t.tank:t.page*5+c,d=193+c*67,u=e.hall.tanks[h];if(!u)break;let f=e.exhibits.list[h].residents,m=e.hall.capacity(h),x=f.length>=m,g=t.swapPage*5+c;if(o&&f[g]===void 0)break;if(re(n,40,d,325,58,de,4),re(n,42,d+2,321,54,"#17527a",3),o){Us(n,t.fish,f[g],s+c,82,d+29,1.07);let p=e.hall.rep.display.tanks[h].fish[g],b=Hf(i.id,i.score).points-p.points;ee(n,ot[f[g]]+(p.score?" "+p.score+"\u5206":""),195,d+18,14,J),ee(n,"\u672C\u7F38\u4EBA\u6C14 "+(b>=0?"+":"")+b,195,d+40,12,b<0?"#ffb696":xs),ee(n,"\u6362\u5165 \u203A",322,d+29,14,Gs)}else ee(n,pi[Sf(u)].name+" "+(h+1),84,d+19,11,J),ee(n,"Lv."+u.level+"  "+f.length+"/"+m,82,d+40,13,xs),f.forEach((p,b)=>Us(n,t.fish,p,s+b,201+(b-(f.length-1)/2)*Math.min(44,151/f.length),d+29,f.length>3?Math.min(.59,3.25/f.length):.79)),ee(n,x?"\u6362\u9C7C \u203A":"\u5165\u4F4F \u203A",328,d+29,15,x?Gs:xs)}let a=Math.ceil((o?e.exhibits.list[t.tank].residents.length:e.hall.tanks.length)/5);if((o?e.exhibits.list[t.tank].residents.length:e.hall.tanks.length-t.page*5)<=3){let c=a>1&&!o?472:500;qe(n,202,c,75,"#28cde852");for(let h of[-1,1])Ft(n,1,202+h*135,c+56,.85,s),Ft(n,0,202+h*118,c+62,.61,s),Ft(n,2,202+h*95,c+62,.79,s);Us(n,t.fish,i.id,s,208+go(s)*8,c+go(s*2)*4,2.6)}a>1&&(ee(n,"\u2039 \u4E0A\u9875",100,553,15,J),ee(n,(o?t.swapPage:t.page)+1+" / "+a,202,553,15,xs),ee(n,"\u4E0B\u9875 \u203A",303,553,15,J))}Xf(n,36,610,110,"\u2039 \u8FD4\u56DE","#24547a"),o||Xf(n,166,610,203,r?"\u786E\u8BA4\u653E\u751F":"\u5148\u653E\u5165\u6682\u517B\u7BB1",r?"#ad4b56":xs)}function Vg(n,e){let t=e.landing,i=t.prize,s=e.time,r=t.age,o=r-t.flip,a=at((r-.48)/.5);if(a<=0)return;if(n.save(),n.globalAlpha=a,W(n,0,0,405,720,"#04132de8"),t.screen!=="card"){WM(n,e),n.restore();return}let l=o<0?xs:Mf[zi(i.score)];n.translate(202,302),qe(n,0,0,368,l+"6c");for(let f=0;f<24;f++)n.rotate(zg/12),n.save(),n.rotate(s*.09),st(n,f%2?"#ffffed0e":l+"14",[0,0,-13,-460,38,-460]),n.restore();n.translate(-202,-302);let c=t.rare?.59:0,h=at((o+.32)/.64),d=(.26+.74*a)*(1+.055*Rn(o-.28,.17));n.save(),n.translate(202+49*(1-a),326-94*(1-a)+2*go(s*2)),n.rotate((1-a)*.36),n.scale(Math.max(.015,Math.abs(Bg(zg*h)))*d,d),n.translate(-202,-326),o<0?K1(n,s):wf(n,i,t.fish,s,o,t.record,t.first),n.restore(),t.special&&Ng(n,o,l,t.rare);for(let f of t.rare?[0,c]:[0]){let m=o-f;if(m<0)continue;let x=at(m/1.35);n.save(),n.globalAlpha=.76*(1-x),qe(n,202,266,340,(f?"#ffdb9b":"#d5fffe")+"ce");for(let g=0;g<(t.special?72:32);g++){let p=g*2.4,b=(1-(1-x)**4)*(210+g*53%210);di(n,202+b*Bg(p),266+b*go(p)+66*x*x,4+g%7,[Gs,J,l,xs][g%4])}n.restore()}for(let f=0;f<42;f++)di(n,f%2?16+f*31%32:357+f*31%32,705-(f*37+s*24)%702,3+3*go(s*3+f),f%2?Gs:l);let u=o<0?fn[e.zone]+" \xB7 \u79D8\u85CF":t.rare&&o>.55?i.species>=350?"\u73CD\u7A00\u53CC\u95EA":yn(i.id)+"\u73B0\u8EAB":i.species>=350?"\u7A00\u6709\u7269\u79CD\u73B0\u8EAB":fn[e.zone];ee(n,u,202,57,24,J);for(let f of[-1,1])di(n,202+f*120,56,9+2*go(s*5),Gs);if(t.special&&Og(n,o-(t.rare?.55:0),l),t.ready){let f=Hf(i.id,i.score).points;f&&(re(n,115,562,175,29,de,4),ee(n,"\u5C55\u51FA\u4EBA\u6C14  +"+f,202,577,15,Gs)),Xf(n,29,602,119,"\u653E  \u751F","#224e74"),Xf(n,157,602,219,"\u5E26\u56DE\u6C34\u65CF\u9986  \u203A",Gs),ee(n,"\u653E\u751F\u4E5F\u4F1A\u4FDD\u7559\u56FE\u9274\u4E0E\u6700\u9AD8\u5206",202,681,13,"#b0dae4")}else ee(n,"\u8F7B\u89E6\u8DF3\u8FC7",202,636,14,J);n.restore()}var{cos:Gg,sin:ql,tanh:XM}=Math,qM=[[1,5,24,0],[6,8,14,2],[10,11,30,3]].map(n=>n.map(e=>new It(e,0,0,1))),Yl=document.createElement("canvas");Yl.width=172;Yl.height=116;var xi=Yl.getContext("2d"),Aa=xi.createLinearGradient(0,22,0,94);Aa.addColorStop(0,"#137899");Aa.addColorStop(.22,"#064470");Aa.addColorStop(.62,"#052754");Aa.addColorStop(1,"#266e9d");function Hg(n,e,t){for(let[i,s]of qM[t].entries()){let r=.235+.038*i,o=e*r+i*1.7-.36,a=c=>XM(5*Gg(o-r*c));s.size=1,s.effort=.44,s.pitch=.116*Gg(2*o+1)*a(0),hi(s,e,a(0),i*3),s.trunk=a(.1),s.tailFace=a(.22),s.tipFace=a(.34),s.turn=s.face-s.tailFace,xi.clearRect(0,0,172,116),wn(xi,s,86,58,2.2),xi.globalCompositeOperation="source-in",xi.fillStyle=Aa,xi.fillRect(0,0,172,116),xi.globalCompositeOperation="source-over";let l=[1.36,1.1,1.02,.89][i]/2.2;n.save(),n.globalAlpha=.68-.085*i+.08*ql(o),n.translate(201+153*ql(o),388+i*56+15*ql(o*2+1)),n.drawImage(Yl,-86*l,-58*l,172*l,116*l),n.restore()}}var YM=new It(1,0,0,1);function Wg(n,e,t){let i=YM;i.k=t.released>=0?t.released:1,i.size=1,i.pitch=0,i.effort=.5+.5*t.run,i.coil=t.phase==="fight"?t.run*(.52+.45*ql(t.swim*7)):0,hi(i,t.swim,1,1),i.tailPitch=(.45+.6*t.run)*ql(t.swim*5),xi.clearRect(0,0,172,116),wn(xi,i,86,58,2.2),t.released<0&&(xi.globalCompositeOperation="source-in",xi.fillStyle=Aa,xi.fillRect(0,0,172,116),xi.globalCompositeOperation="source-over"),n.save(),n.globalAlpha=e.fish*.93,n.translate(e.fishX-e.offset,e.fishY+e.offset*.22),n.rotate(e.pitch),n.drawImage(Yl,-81,-35,106,71),n.restore()}var{sin:Pn,cos:jl,PI:jM,abs:Xg,round:xo}=Math,Zl=new Image,Ip=new Image;sn(Zl,"reef.png");sn(Ip,"ocean.png");var qf=document.createElement("canvas");qf.width=810;qf.height=1440;var qg=!1;function ZM(){let n=qf.getContext("2d");n.scale(2,2),n.imageSmoothingEnabled=!1,n.drawImage(Zl,0,0,Zl.width,Zl.height*.12,0,65,405,116),n.globalCompositeOperation="destination-in";let e=n.createLinearGradient(0,64,0,104);e.addColorStop(0,"#fff0"),e.addColorStop(1,"#fff"),n.fillStyle=e,n.fillRect(0,0,405,190),n.globalCompositeOperation="destination-over";let t=n.createLinearGradient(0,0,0,179);t.addColorStop(0,"#0960cd"),t.addColorStop(.52,"#1b9ffa"),t.addColorStop(1,"#9defff"),n.fillStyle=t,n.fillRect(0,0,405,190),n.globalCompositeOperation="source-over",qe(n,274,91,70,"#fffebeab"),qe(n,274,91,36,"#fffac9ce"),Re(n,274,91,17,"#fff6b1"),Re(n,274,90,15,"#ffffea");let i=n.createLinearGradient(0,180,0,278);i.addColorStop(0,"#0363b2"),i.addColorStop(.22,"#099ed1"),i.addColorStop(.65,"#05c4cb"),i.addColorStop(1,"#16dee0"),n.fillStyle=i,n.fillRect(0,180,405,100),W(n,0,180,405,1.5,"#e0ffff"),n.drawImage(Ip,0,262,405,458);let s=n.createLinearGradient(0,263,0,640);s.addColorStop(0,"#00e2dc77"),s.addColorStop(.37,"#00c4cc32"),s.addColorStop(.87,"#06327912"),s.addColorStop(1,"#092a5900"),n.fillStyle=s,n.fillRect(0,262,405,415),qg=!0}function JM(n,e,t,i,s){let r=Pn(s*4.3)*3.2+3;n.save(),n.translate(e,t),n.scale(i,i);for(let o of[-1,1])De(n,"#3971a7",2,0,1,o*4,-r*.71,o*10,-r),De(n,"#fffcec",1.7,0,0,o*4,-r*.71-1,o*10,-r-1);n.restore()}function Yg(n,e,t){if(!qg&&Zl.naturalWidth&&Ip.naturalWidth&&ZM(),t?(n.drawImage(ua(t),0,0),pf(n,t,e)):n.drawImage(qf,0,0,405,720),t!==2)for(let i=0;i<5;i++){let s=470-(e*(7+i%3)+i*28+209*(i>2?1:0)+12)%520;JM(n,s,95+Pn(i*11)*13+9*Pn(e*.67+i),.51+.25*jl(i*7.5),e+i)}n.save(),n.globalAlpha=t===2?.33:t===1?.53:1,Vf(n,e,t?246:274);for(let i=0;i<315;i++){let s=i*47.51%101/101,r=(i*143.82+e*(2+s*12))%449-28,o=181+s*s*91+Pn(e*1.62+i*.93)*s*2.6,a=(2+s*12)*(.7+.3*jl(e*2.1+i)),l=Xg(r-(t?246:274))<9+s*56&&Pn(e*2.8+i)>.13;W(n,xo(r),xo(o),xo(a),s>.58?1.6:1,l?"#fffdd9":i%4?"#baffff88":"#006ba897")}n.restore(),t&&df(n,e,t);for(let i=0;i<16;i++){let s=(t?247:277)+Pn(i*9.11)*(i*2+4),r=183+i*5.15+Pn(e*1.81+i),o=Math.max(0,Pn(e*2.3+i*8))**4*3;o>.3&&(W(n,s-o*1.6,r,o*3.2,1.3,J),W(n,s,r-o,1.2,o*2,J))}}function $M(n,e,t,i,s,r,o){n.save(),n.translate(e,t),n.rotate(.07*Pn(s*.83)*i),n.scale(i,1),n.scale(r,r);let a=Pn(s*5.4),l=-31+2*a*a;st(n,o,[-17,0,-22,a-2,l,2*a-8,-28,2*a,l,2*a+8,-22,a+2,-17,2,-8,7,-4,9,-4,6,6,7,14,4,19,1,18,-1,12,-5,5,-7,0,-7,-8,-12,-6,-7,-14,-5]),n.restore()}function jg(n,e,t,i=405){n.save(),n.translate(0,268),Ll(n,e,i,452),Dl(n,e,i,452,.818),kl(n,e,i,452),n.restore();for(let s=0;s<3;s++)for(let r=0;r<7;r++){let o=e*.32+s*2.3+r*.087;$M(n,i/2+(i/2+20)*Pn(o),343+85*s+12*Pn(r*8.9)+18*jl(o*1.7),Math.tanh(6*jl(o)),e+r,.26+.08*jl(r*2),"#074a8557")}n.save(),n.translate((i-405)/2,0),Hg(n,e,t),n.restore(),t||(Ft(n,1,12,618,.75,e,1.4),Ft(n,4,i-18,619,.85,e,2.3),Ft(n,3,18,641,.55,e),Ft(n,0,i-20,644,.6,e));for(let s=0;s<16;s++){let r=(s%2?i-67:61)+11*Pn(s*17)+3.3*Pn(e*1.5+s),o=622-(e*(11+s%5)+s*64)%300,a=.8+s%4*.68;n.strokeStyle="#a9ffffa6",n.lineWidth=.65,n.beginPath(),n.arc(r,o,a,0,jM*2),n.stroke(),W(n,r-a*.65,o-a*.85,1.1,1.1,"#f3ffff")}}function Zg(n,e,t){for(let i=0;i<405;i+=2){let s=xo(ks(i,e)),r=Xg(i-t.x),o=r>52&&r<95,a=Pn(i*.122-e*2)+Pn(i*.253+e*1.57)+Pn(i*1.1),l=xo(Math.max(.2,1.15+a*.9+(o?1.6:0)));W(n,i,s-l,2,l+2,"#eaffff"),W(n,i,s+1,2,1.7,"#72faff"),a>.05&&W(n,i,s+4+xo(a*1.7),2,1.5,"#cfffff9e"),o&&a>1&&W(n,i,s-xo(a*3.3),2,2,"#ffffff")}}var Jg=new Image;sn(Jg,"panorama.png");var Jl=document.createElement("canvas");Jl.width=810;Jl.height=1440;var $g=Jl.getContext("2d");$g.scale(2,2);function Kg(n,e,t){let i=xt.width;t||Yg($g,e,t);let s=(i-405)/2;if(t){n.drawImage(ua(t,i),0,0,i,273),n.save(),n.translate(s,0),df(n,e,t),n.restore();for(let r=0;r<i;r+=405)n.save(),n.translate(r,0),n.globalAlpha=.46,Vf(n,e,s+246-r),n.restore();for(let r=0;r<840;r++){let o=r*17.33%97/97;W(n,(r*77.51+e*(3+8*o))%i,183+82*o*o,3+9*o,1,t===1?"#ffe28955":"#93fdfd55")}}else{n.drawImage(Jl,0,0,810,560,s,0,405,280);for(let r of[-1,1]){n.save(),n.translate(r<0?s:s+405,0),n.scale(r,1);for(let o=0;o<2;o++){let a=r<0?0:584;n.save(),n.translate(o*s/2,0),r>0==(o===0)&&(n.translate(s/2,0),n.scale(-1,1)),n.drawImage(Jl,a,0,226,560,0,0,s/2+.5,280),n.restore()}n.restore()}}n.save(),n.beginPath(),n.moveTo(0,720);for(let r=0;r<=i+4;r+=3)n.lineTo(r,ks(r-s,e));n.lineTo(i,720),n.closePath(),n.clip(),t?pf(n,t,e,i):n.drawImage(Jg,0,260,i,460),jg(n,e,t,i);for(let r=0;r<12;r++){let o=44+r*119;Ft(n,t===2?4:r%5,o,689+Math.sin(r*7)*46,.57+.27*Math.cos(r*3),e,r)}n.restore();for(let r=0;r<i;r+=2){if(r>=s&&r<s+405)continue;let o=Math.round(ks(r-s,e));W(n,r,o-1,2,3,"#d6fcff"),Math.sin(r*.12-e)>0&&W(n,r,o+2,2,2,"#8ffaff")}}function Qg(n,e){let t=xt.width,i=e.fishing;if(e.outfit.screen&&!e.landing.prize)return Mg(n,e);if(e.landing.prize){n.save(),W(n,0,0,t,720,"#04132d88"),n.translate((t-405)/2,0),Vg(n,e),n.restore();return}i.hud&&(Zn(n,23,20,144,58,"\u2039 \u8FD4\u822A"),Zn(n,t/2-123,18,246,60,fn[e.zone]),Zn(n,t-252,20,116,58,e.save.quiet?"\u5F00\u58F0\u97F3":"\u9759\u97F3"),Zn(n,t-124,20,104,58,"\u9690\u85CF"),e.outfit.available&&(Zn(n,26,613,149,76,"\u6D77\u57DF"),Zn(n,192,613,149,76,"\u88C5\u5907")),n.save(),n.translate(t-237,692),n.scale(1.4,1.4),n.translate(-202,-693),Gf(n,i.duel),n.restore())}var{sin:Ca,cos:Lp,PI:t2,round:e2}=Math;function KM(n,e,t,i,s){for(let r=0;r<5;r++){let o=r*1.256+s*.37;n.beginPath(),n.ellipse(e,t,i,i*.194,0,o,o+.72+.39*Ca(r*5+s*7)),n.stroke()}}function QM(n,e,t){let{x:i,y:s,size:r,age:o,seed:a}=e;n.save(),n.lineWidth=1.25;for(let c=0;c<3;c++){let h=Fn((o-c*.105)/.86);h&&(n.globalAlpha=(1-h)**1.35,n.strokeStyle=c===1?t:"#fffdeb",KM(n,i,s,4+r*(1-(1-h)**2)*67,h+c))}n.globalAlpha=1;let l=Fn(o/(.25*r+.075));if(l<1)for(let c=-5;c<=5;c++){let h=c/5,d=(9+22*l)*r,u=(13+11*Math.cos(a+4*c)**2)*Ca(l*t2)*r,f=i+h*d,m=s+Lp(c*1.27)*3;st(n,t,[f-6*r,m,f+h*u*.51,m-u,f+6*r,m+1]),De(n,"#ffffff",1.7,f-4*r,m-2,f+h*u*.51,m-u,f+4*r,m-2)}for(let c=0;c<26*r;c++){let h=.24+.31*(.5+.5*Ca(c*12.12+a)),d=o/(h*(.64+.36*r));if(d>1)continue;let u=c%2?1:-1,f=u*(7+(10+37*Lp(c*2.87)**2)*d)*r,m=131*h*h*r,x=e2(i+f),g=e2(s-4*m*d*(1-d)+3*Ca(c));n.globalAlpha=Fn((1-d)*5),d<.32&&De(n,t,1.3,x,g,x-u*2,g+4*r),Re(n,x,g,1+c%3*.55*r,t),W(n,x-1,g-1,1.6,1.6,"#fff")}n.restore()}function n2(n,e,t){let i=["#89ffff","#ffe5cc","#86ffde"][t];for(let s of e.sprays)QM(n,s,i);n.save();for(let s of e.wake){let r=s.age/.65,o=s.power,a=s.x-24*r*Lp(s.angle)+6*Ca(s.x+5*r),l=s.y-r*38;n.globalAlpha=(1-r)*(.32+.56*o);let c=1+1.2*Ca(s.x)**2+r;if(n.beginPath(),n.arc(a,l,c,0,t2*2),n.lineWidth=.87,n.strokeStyle=i,n.stroke(),W(n,a-c*.73,l-c*.72,1.3,1.3,J),s.age<.19&&o>.22){n.save(),n.translate(s.x,s.y),n.rotate(s.angle),n.globalAlpha=o*(1-s.age/.19)*.64;for(let h of[-1,1])n.beginPath(),n.moveTo(5,h*4),n.quadraticCurveTo(-12,h*(10+r*32),-24-16*r,h*(5+r*34)),n.stroke();n.restore()}}n.restore()}var{sin:i2,cos:RP,PI:s2}=Math,$l="#863831",Yf="#e27b32",ew="#df4131",tw="#114774";function nw(n,e,t){Re(n,e,t,13,de);for(let i=0;i<8;i++)n.beginPath(),n.arc(e,t,8.8,s2*(i-.5)/4,s2*(i+.5)/4+.02),n.strokeStyle=i%2?J:"#fc4935",n.lineWidth=5.6,n.stroke();Re(n,e,t,5,de),Re(n,e,t,3,$l),W(n,e-9,t-6,2,4,"#ffbfa3"),W(n,e-5,t-10,3,2,"white")}function iw(){let n=document.createElement("canvas");n.width=440,n.height=250;let e=n.getContext("2d");e.scale(2,2),e.translate(110,115);let t=(i,s,r,o,a)=>W(e,i,s,r,o,a);t(-17,-57,4,32,de),t(-16,-54,2,27,Yf),Re(e,-15,-56,2,Le),st(e,$l,[-91,-32,67,-33,95,-39,77,-13,-76,-10],2),De(e,Le,2,-88,-31,66,-32,91,-37);for(let i=0;i<14;i++)t(-82+i*12,-29,2,12,"#4e2932");re(e,-73,-104,5,83,de),t(-72,-101,2,76,Yf),t(-72,-98,1,71,J),Re(e,-71,-104,3,de),Re(e,-71,-105,2,Le);for(let i=0;i<3;i++)t(-74,-58+i*3,7,2,J);De(e,de,2,-68,-89,-62,-74,-54,-64,-43,-58,-28,-54,-15,-54),De(e,J,.85,-68,-90,-62,-75,-54,-65,-43,-59,-28,-55,-15,-55);for(let i=0;i<4;i++){let s=-61+i*10,r=[-72,-62,-57,-54][i];st(e,[J,"#ff6641","#ffd34a","#35e1cd"][i],[s,r,s+7,r+3,s+3,r+10],.8)}t(-86,-71,19,4,de),t(-86,-70,16,1,Yf),t(-83,-67,2,7,de),re(e,-89,-61,14,19,de),t(-87,-58,10,12,Yf),t(-86,-57,7,9,"#ffe266"),t(-84,-57,3,8,J),t(-89,-46,14,2,$l),t(-87,-63,10,2,Le),re(e,-60,-42,34,23,de),t(-58,-39,30,17,"#147395"),t(-56,-38,25,11,"#32ced1"),t(-58,-41,31,5,J),t(-59,-37,33,2,"#9ebcc6"),t(-47,-36,7,6,de),t(-45,-35,3,4,Le),re(e,-7,-41,33,21,de),t(-6,-39,30,16,$l),t(-5,-39,29,3,"#ffca66"),st(e,de,[-97,-32,-69,-27,-28,-25,24,-25,65,-28,100,-39,97,-29,87,-13,74,0,58,8,-62,8,-78,3,-89,-12],2.6),st(e,"#933628",[-94,-29,-69,-24,24,-21,69,-26,96,-35,84,-13,66,3,-67,5,-80,-3]),st(e,"#f16a34",[-92,-25,-46,-19,20,-19,65,-23,93,-31,82,-15,59,-9,-78,-8]),st(e,J,[-88,-19,-50,-15,25,-15,65,-19,91,-26,87,-20,66,-14,23,-10,-48,-10,-85,-14]),st(e,tw,[-84,-11,-45,-7,24,-7,65,-12,86,-18,77,-6,64,4,-68,5,-78,0]),De(e,"#3988a0",2,-80,-8,-49,-5,33,-5,71,-11),De(e,de,5,-97,-32,-63,-26,-12,-24,37,-25,68,-29,99,-39),De(e,"#ffb53d",3,-97,-33,-63,-27,-12,-25,37,-26,68,-30,99,-40),De(e,"#fff4ae",1,-97,-34,-63,-28,-12,-26,37,-27,68,-31,99,-41);for(let i=0;i<13;i++){let s=-78+i*12;t(s,-21-s*s*68e-5,2,2,$l),t(s,-21.4-s*s*68e-5,1.4,1.3,Le)}for(let i of[-1,1]){let s=i*65;De(e,"#3e2a36",2,s-6,-28,s-3,-15,s+4,-12,s+10,-18,s+11,-30),De(e,"#ffdf93",1.55,s-6,-29,s-3,-16,s+4,-13,s+10,-19,s+11,-31),t(s-8,-31,5,5,de),t(s+9,-34,5,5,de)}nw(e,-38,-18);for(let i of[21,29,37])De(e,de,2,i,-14,i+3,-10);return t(50,-25,2,11,J),t(46,-21,10,2,J),t(49,-23,4,6,Le),n}var sw=iw();function r2(n,e){n.drawImage(sw,-110,-115,220,125),qe(n,-82,-52,16,"#ffc65864");for(let t=0;t<30;t++){let i=t/30,s=-99+i*2.7*i2(e*4.1-i*6)+i*1.6*i2(e*2.7-i*3),r=17*(1-i);W(n,-74-t,Math.round(s),1.3,Math.ceil(r)+1,"#832a36"),W(n,-74-t,Math.round(s),1.3,Math.ceil(r),t>7&&t<11?J:ew),W(n,-74-t,Math.round(s),1.3,1.5,"#ffae52")}}var{sin:Hs,cos:Sr}=Math,jf="#ffd096",Dp="#d67a54",Ra="#482738",Zf="#8a4131";function o2(n,e,t,i){let s=(v,_,S,E,T)=>W(n,v,_,S,E,T),r=Hs(e*2.23)*.78,{ax:o,ay:a,lean:l,angle:c}=i,h=v=>i.points[Math.round(v*32)];n.save(),n.lineCap="round",De(n,de,15,12,-40,33,-40,43,-28),De(n,"#2a4978",11,12,-40,33,-40,43,-28),De(n,"#6288ae",3,16,-44,34,-44,40,-37),De(n,J,5,35,-32,43,-38),re(n,39,-34,18,9,de),s(42,-32,12,4,"#df5436"),s(43,-29,12,2,J);for(let v=0;v<2;v++)for(let _=0;_<33;_++){let S=_/33,E=4-_+l*24,T=-64+S*(v?8:1)+S*(3.8*Hs(e*4.6-6*S+v)+1.7*Sr(e*2.8-S*4))+r;s(E,Math.round(T),1.3,6-S*2,"#852235"),s(E,Math.round(T),1.3,4-S*2,_===27?J:v?"#da3139":"#ff6042")}n.save(),n.translate(0,r),n.translate(12,-38),n.rotate(l-t*.38),n.translate(-12,38),st(n,"#17627d",[-4,-39,-2,-54,4,-65,20,-66,29,-55,26,-38,9,-35],2.4),st(n,"#26bcb0",[1,-43,1,-54,7,-63,20,-64,24,-48,21,-42]),De(n,"#8dffe2",2,1,-53,6,-61,11,-62),st(n,"#ef672e",[1,-41,4,-59,12,-63,19,-54,19,-39,9,-37],1.7),De(n,Le,4,6,-55,8,-41),s(1,-48,16,4,de),s(4,-47,7,2,"#b8d2cf"),re(n,-4,-45,31,7,de),s(-2,-44,27,3,"#27647b"),n.save(),n.translate(12,-77+.4*Hs(e*1.59)),n.rotate(.078+.047*Sr(e*1.72)-t*.34),re(n,-17,-12,34,27,de,5),re(n,-19,-7,37,17,de,3),re(n,-16,-10,32,23,Ra,4),re(n,-6,-6,24,20,de,4),re(n,-5,-5,21.5,17.5,jf,3),s(-3,10,16,2.5,Dp),s(13,7,3,2,"#ffb16b"),re(n,-7,0,8,9,de),re(n,-6,1,7,7,jf),s(-5,3,3,3,Dp),s(-14,3,7,9,Ra),s(-17,1,5,7,Zf),s(-9,8,4,5,Zf),s(-7,-7,10,7,Ra),s(-3,-5,5,10,Ra),s(1,-6,5,6,Zf),s(6,-7,4,6,Ra),s(10,-7,5,5,Zf),s(-15,-3,4,3,"#c96838"),s(-10,-4,3,2,Le);let d=(e+.3)%3.89,u=1+5*Math.min(1,Math.abs(d-2.14)/.09);re(n,8,6-u,4,u,de,.5),u>4&&(s(8.4,6.4-u,1.6,1.8,"white"),s(10,4,1.5,1.3,"#427589")),s(4,6,4.5,2.1,"#ff8463"),s(5,6,1,1,J),s(13,8,2,1.4,Ra),re(n,-18,-24,32,18,de,5),re(n,-16,-22,28,16,"#e69536",4),re(n,-14,-23,23,12,Le,3),s(-10,-23,15,2,"#ffec94"),s(-14,-20,4,2,J);for(let v=0;v<3;v++)for(let _=0;_<5;_++)s(-12+_*5+v%2,-19+v*2,2,1,"#c9752e");s(-17,-14,30,6,"#b62b30"),s(-16,-14,24,3,"#ff5a36"),re(n,-25,-10,51,8,de,3),re(n,-24,-10,48,6,"#cb722e",2),s(-22,-10,44,4,Le),s(-18,-10,36,1.5,"#fff6ae");for(let v=0;v<10;v++)s(-20+4*v,-7,2,1,"#ee8c2e");Re(n,-10,-12,3.8,de),Re(n,-10,-12,2.6,"#37ced5"),s(-11,-14,2,2,J),n.restore(),re(n,-2,-66,26,8,de),s(0,-65,22,5,"#d73830"),s(1,-65,19,2,"#ff8250"),n.restore(),De(n,de,9,23,-57+r,31,-50,45,a-5),De(n,"#24a999",6,23,-57+r,31,-50,45,a-5),Re(n,45,a-5,4,jf),De(n,de,6,o-17*Sr(c),a-17*Hs(c),o+6*Sr(c),a+6*Hs(c)),De(n,"#be622a",3.6,o-17*Sr(c),a-17*Hs(c),o+6*Sr(c),a+6*Hs(c));for(let v=0;v<2;v++)for(let _=0;_<32;_++){let S=_/32,[E,T]=h(S),[M,w]=h((_+1)/32);De(n,v?_%6===1?["#c95129","#2374ae","#ffecac"][i.rod]:Qr[0][i.rod]:de,(v?.55:1.85)+(1-S)*2,E,T,M,w)}for(let v of[.14,.4,.65,.86,1]){let[_,S]=h(v);Re(n,_,S+1.7,1.48,de),s(_-.25,S+1.35,1,1,J)}Re(n,44,a+7,6.3,de),Re(n,44,a+7,4.6,"#7fadd0"),Re(n,44,a+7,3,rw),Re(n,44,a+7,1.6,Le),De(n,de,1.6,44,a+7,44+6*Sr(i.reel),a+7+6*Hs(i.reel)),Re(n,44+6*Sr(i.reel),a+7+6*Hs(i.reel),1.6,de);let f=-56+r,m=o-15,x=a-f,g=Math.hypot(m,x),p=Math.sqrt(Math.max(0,225-g*g/4)),b=15+m*.5-x/g*p,y=f+x*.5+m/g*p;De(n,de,12,15,f,b,y,o,a),De(n,"#158d9b",8.8,15,f,b,y,o,a),De(n,"#59e2c3",4,14,f-1,b,y-2,o,a-2),De(n,J,3.5,32,a+1,35,a+7),Re(n,o,a,4.6,de),Re(n,o,a,3.6,jf),s(o-2,a-3,5,1.5,J),s(o,a+1,3,1,Dp),n.restore()}var rw="#27527e";function a2(n,e,t,i){let{sin:s,cos:r}=Math,{x:o,y:a,p:l,water:c}=t,{floatX:h,floatY:d,baitX:u,baitY:f}=l,m=i.phase==="landed"?.94:Fn(i.tension*1.55+i.peck*.4),x=(1-m)*(t.air?3:10+4*s(e*1.7)),g=i.phase==="fight"?s(e*39)*i.run*1.7:0;n.save();function p(b,y,v,_,S){n.beginPath(),n.moveTo(b,y);let E=Math.max(1,Math.hypot(v-b,_-y)),T=(_-y)/E,M=(b-v)/E,w=i.phase==="fight"?Math.min(2.6,Math.abs(i.velocity)*.27+i.run*1.2):0;for(let A=1;A<=20;A++){let P=A/20,I=2*P*(1-P),F=w*s(P*Math.PI)*s(P*10-e*34);n.lineTo(b+(v-b)*P+S*I+T*F,y+(_-y)*P+x*I+M*F)}if(n.strokeStyle="#073960aa",n.lineWidth=1.75,n.stroke(),n.strokeStyle=i.phase==="fight"&&i.tension>.95?"#ffdb96":Qr[1][i.gear.line],n.lineWidth=.82+.32*m,n.stroke(),i.phase==="fight"&&i.holding){let A=1-i.reel*.14%1,P=I=>[b+(v-b)*I+S*2*I*(1-I)+T*w*s(I*Math.PI)*s(I*10-e*34),y+(_-y)*I+x*2*I*(1-I)+M*w*s(I*Math.PI)*s(I*10-e*34)];De(n,i.tension>.76?"#ffb671":"#ffffff",1.6,...P(A),...P(Math.max(0,A-.079)))}}if(p(o,a,h,d,x+g),p(h,d,u,f,x*.52-g),!t.air&&i.phase!=="lost"&&i.phase!=="landed"&&(i.phase!=="fight"||i.age<.4)){for(let b=0;b<3;b++){let y=(e*.75+b/3)%1;n.strokeStyle="#e4ffff",n.globalAlpha=(1-y)*.93,n.lineWidth=1.1,n.beginPath(),n.ellipse(h,c+1,5+y*20,1+y*4,0,0,Math.PI*2),n.stroke()}n.globalAlpha=1}if(n.save(),n.translate(h,d),n.rotate(l.angle),W(n,-1,-16,2,27,de),Re(n,0,-16,2.2,"#ff4521"),re(n,-4.5,-10,10,16,de),re(n,-3.5,-9,8,13,"#f63c2b"),W(n,-3.5,-3,8,4,J),W(n,-2.5,-8,2,3,"#ffcc63"),W(n,-2,2,5,3,"#f78431"),n.restore(),i.phase==="bite"){qe(n,h,c-37,28,"#ffcf5499");let b=c-41+3*s(e*16);re(n,h-5,b-13,11,22,de),re(n,h-3,b-11,7,17,Le),Re(n,h,b+12,4,de),Re(n,h,b+12,2,J)}if(i.phase==="fight"&&i.tension>.7){let b=Fn((i.tension-.7)*4);qe(n,o,a,10+10*b,"#ffb24f8c");for(let y=-1;y<2;y++){let v=(e*5+y*.33)%1;De(n,"#ffdea3",1.25,o+7+v*6,a+y*6,o+11+v*8,a+y*9)}}if(t.fish&&Wg(n,t,i),i.phase==="fight"||i.phase==="landed"||i.phase==="release"&&i.age<.25){n.restore();return}if(n.translate(u,f),n.rotate(s(e*1.85)*.16),qe(n,0,1,18,"#ffdc6f70"),Re(n,0,-8,2,de),Re(n,0,-8,1,"#a1defa"),De(n,J,1.45,0,-6,0,7,-2,10,-5,10,-7,7,-7,4),i.gear.bait){let b=Qr[2][i.gear.bait];qe(n,0,0,21,b+"99");for(let y=0;y<3;y++)Re(n,(y-1)*3,y%2?-3:1,3.5,b),Re(n,(y-1)*3-1,y%2?-4:0,1,J)}else for(let b=0;b<8;b++){let y=1+3*s(b*.84+e*1.5),v=b*1.4-5;Re(n,y,v,2,"#b83c42"),Re(n,y,v-.4,1.4,b%2?"#ff8c50":Le)}n.restore()}var Ql=document.createElement("canvas");Ql.width=600;Ql.height=494;var Kl=Ql.getContext("2d");function l2(n,e,t){let i=e.pose,s=i.p,r=e.time;n.save(),n.imageSmoothingEnabled=!1,Kg(n,r,e.duel.zone),n.translate((xt.width-405)/2,0),Kl.setTransform(2,0,0,2,220,462),Kl.clearRect(-110,-231,300,247),Kl.imageSmoothingEnabled=!1,r2(Kl,r),o2(Kl,r,s.roll,i.rod),n.beginPath(),n.moveTo(0,0),n.lineTo(405,0);for(let o=405;o>=0;o-=3)n.lineTo(o,ks(o,r));n.closePath(),n.save(),n.clip(),n.fillStyle=["#18d9d5","#4487bf","#168585"][e.duel.zone],n.fillRect(0,265,405,20);for(let o=0;o<3;o++)n.beginPath(),n.ellipse(s.x-6,s.y-2,99-o*5,12-o*2,s.roll,0,Math.PI*2),n.fillStyle="#03568b44",n.fill();n.translate(s.x,s.y),n.rotate(s.roll),n.drawImage(Ql,-110,-231,300,247),n.restore(),n.save(),n.translate(s.x,s.y),n.rotate(s.roll);for(let o=0;o<17;o++){n.globalAlpha=.28*(1-o/17);let a=4*Math.sin(o*2.3+r*3)+o*.45*Math.cos(o*4+r*2);n.drawImage(Ql,0,447-o*6,410,5,-110+a,o*1.72+3,205,1.8)}if(n.restore(),Zg(n,r,s),n2(n,t,e.duel.zone),a2(n,r,i,e.duel),e.duel.phase==="landed"){n.restore();return}n.restore()}var{sin:Ji,cos:ec}=Math;function c2(n){let e=new Gr,t=new fr(-9,9,5,-5,.1,80);t.position.z=24;let i=Array.from({length:3},(r,o)=>Array.from({length:o===2?8:10},(a,l)=>{let c=o===0?l<6?2:3:o===1?l<6?3:5:l<4?5:3,h=Bf(c,!0),d=new tt(wa[c],h);return h.depthWrite=!0,h.uniforms.sun={value:o===2?.78:.98},h.uniforms.visibility.value=.84,e.add(d),d}));n.setClearColor(0,0);function s(r,o){let a=o.fishing.time,l=xt.width,c=o.zone,h=l/144;t.left=-h,t.right=h,t.updateProjectionMatrix(),gi.clock.value=a;for(let[d,u]of i.entries())u.forEach((f,m)=>{if(f.visible=c===d,!f.visible)return;let x=f.material.uniforms.kind.value===5,g=m>=(d===2?4:6),p=g?1:-1,b=g?m-(d===2?4:6):m,y=a*(x?.24:.46)+b*.082+d*2+p*1.5,v=h*.152,_=Ji(y)*v,S=p*(h*.54+_+(b%3-1)*.79+.36*Math.floor(b/3)),E=-1.38-.3*(b%3)-.63*Math.floor(b/3)-.46*Number(g)+.23*Ji(y*2)+.091*ec(m*1.26+a*1.9)+.052*Ji(y*3+m),T=.85+.45*Ji(m*5)+.18*ec(y);f.position.set(S,E,-1.5-T*2.1+ec(y)*.45),f.scale.setScalar((x?.345:.314)*(.83+T*.24)),f.rotation.y=x?y:Math.atan2(.45*Ji(y),p*v*ec(y)),f.rotation.z=x?.14*ec(a+m):.12*Ji(y*1.6),f.material.uniforms.beat.value=a*(x?2.1:5.8)+m*2+.42*Ji(a*2+m),f.material.uniforms.turn.value=x?0:-.38*p*Ji(y)**6});n.render(e,t),r.drawImage(n.domElement,0,0,l,720);for(let d=0;d<55;d++){let u=(d*23+a*(7+d%8))%300/300,f=(d%2?l*.77:l*.06)+l*.17*(.5+.5*Ji(d*37))+Ji(u*12+d)*8,m=620-u*285;r.fillStyle="rgba(187,249,255,"+.52*Ji(Math.PI*u)+")",r.fillRect(Math.floor(f),Math.floor(m),d%4===0?3:2,2)}}return(r,o)=>{let a=xt.width,l=o.fishing;r.save(),r.imageSmoothingEnabled=!1,r.fillStyle="#07243d",r.fillRect(0,0,a,720),l.open?(l2(r,l,o.effects),s(r,o),o.landing.prize||o.outfit.screen?["tanks","swap"].includes(o.landing.screen)?(r.fillStyle="#031732a8",r.fillRect(0,0,a,720)):Qg(r,o.legacy):l.hud&&(Zn(r,23,20,144,58,"\u2039 \u8FD4\u822A"),Zn(r,a/2-123,18,246,60,fn[o.zone]),Zn(r,a-124,20,104,58,"\u9690\u85CF"),o.outfit.available&&(Zn(r,26,613,149,76,"\u6D77\u57DF"),Zn(r,192,613,149,76,"\u88C5\u5907")),r.translate(a-237,692),r.scale(1.4,1.4),r.translate(-202,-693),Gf(r,l.duel))):bg(r,o.pages),r.restore()}}function h2(n,e,t,i){let s=document.querySelector("main"),r=document.createElement("canvas"),o=r.getContext("2d"),a=document.createElement("div"),l=document.createElement("div"),c=document.createElement("div");r.id="voyage",a.id="mooring",l.id="notice",c.id="journeys",a.hidden=l.hidden=!0,s.append(r,a,l,c);let h,d=!1,u="",f=0,m;function x(M){l.hidden=!1,l.textContent=M,f=4.8}function g(){let M=e.record.save,w=M.brood;S.textContent=M.pending?"\u63ED\u6653\u9493\u83B7":"\u51FA\u6D77\u9493\u9C7C",E.textContent=Wl(w)?Math.max((Date.now()-w.started)/1e3,w.elapsed)>=68?"\u7E41\u80B2 \xB7 \u7834\u58F3":"\u7E41\u80B2\u4E2D":"\u7E41\u80B2"}function p(){let M=s.clientWidth,w=s.clientHeight,A=xt.width=Math.max(1160,Math.min(1640,Math.round(M*720/w))),P=Math.min(M/A,w/720),I=Math.min(1.75,Math.max(1,devicePixelRatio*P));xt.rotated=innerWidth<innerHeight,r.style.width=A*P+"px",r.style.height=720*P+"px",r.width=Math.round(A*I),r.height=Math.round(720*I),o.setTransform(r.width/A,0,0,r.height/720,0,0)}function b(M=""){let w=h?.destination??-1,A=h?.collected??[],P=M||h?.message;if(h=void 0,d=!1,u="",a.hidden=!0,a.replaceChildren(),s.classList.remove("away","boarding"),!M&&w>=0){let I=e.record.save,F=I.tanks[w].wing??0;if(F!==I.wing){if(e.switchWing(F)){location.reload();return}x(e.error)}else t.rebuild(w,!1),i.tank(w)}else!M&&A.length&&i.library(A);P&&x(P),g()}function y(M){if(h)try{if(M(h),h.finished){b();return}let w=h.landing.screen;w!==u&&(u=w,a.hidden=w!=="tanks"&&w!=="swap",a.hidden||Cg(a,h,y))}catch(w){b(w.message)}}async function v(M){if(!(h||d||s.classList.contains("design")||s.classList.contains("feeding"))){i.close(),d=!0,l.hidden=!0,s.classList.add("boarding");try{await Km(),m??=c2(n),h=new Of(e,M),p(),s.classList.remove("boarding"),s.classList.add("away"),d=!1,y(w=>m(o,w))}catch(w){b("\u65E0\u6CD5\u5F00\u542F \xB7 "+w.message)}}}function _(M,w){let A=document.createElement("button");return A.innerText=M,A.onclick=()=>v(w),A.id=w,c.append(A),A}let S=_("\u51FA\u6D77\u9493\u9C7C","fish");_("\u56FE\u9274","book");let E=_("\u7E41\u80B2","breed");g(),r.onpointerdown=M=>{M.preventDefault(),r.setPointerCapture(M.pointerId);let{x:w,y:A}=S1(r,M);y(P=>P.tap(w,A,M.pointerId))},r.onpointerup=r.onpointercancel=M=>h?.fishing.duel.release(M.pointerId),document.addEventListener("visibilitychange",()=>{document.hidden&&h&&(h.fishing.duel.owner=null)}),r.oncontextmenu=M=>M.preventDefault(),window.addEventListener("blur",()=>{h&&(h.fishing.duel.owner=null)}),window.addEventListener("keydown",M=>{!h||document.activeElement?.closest("#mooring")&&M.code==="Space"||(M.stopImmediatePropagation(),!M.repeat&&(M.key==="Escape"&&y(w=>w.back()),M.code==="Space"&&h.fishing.open&&!h.outfit.screen&&!h.landing.prize&&(M.preventDefault(),h.fishing.duel.press(-1))))},!0),window.addEventListener("keyup",M=>{M.code==="Space"&&h?.fishing.duel.release(-1)});let T=0;return{fit:p,open:v,say:x,get active(){return!!h||d},step(M){return f>0&&(f-=M)<=0&&(l.hidden=!0),(T+=M)>1&&(T=0,g()),h&&y(w=>{w.tick(M),m(o,w)}),!!h||d},report:()=>h?.report()??(d?{mode:"loading"}:null)}}function f2(n){let[e,t]=n.save.fleet.active;return n.sample&&e?.spec==="long"&&t?.spec==="cylinder"}function u2(n,e){let[t,i]=n.poses,s=n.room={items:[],base:0,tiles:{}},r=(o,a,l,c=0)=>s.items.push({kind:o,col:a,row:l,turn:c});if(e){Object.assign(t,{col:6,row:8,turn:1}),Object.assign(i,{col:22,row:7,turn:3});for(let o=0;o<10;o++)for(let a=11;a<=17;a++)s.tiles[qt(a,o)]=a===11||a===17||o===0||o===9?5:2;for(let o of[-1,1]){let a=14+4*o;r(3,a,5,o<0?1:3),r(7,a,2),r(6,a,8),r(1,14+o*5,8),r(0,14+o*5,2),r(0,14+o*12,5)}}else{Object.assign(t,{col:5,row:5,turn:0}),Object.assign(i,{col:23,row:5,turn:0});for(let o=0;o<10;o++)for(let a=0;a<29;a++){let l=Math.hypot(a-14,o-5);l>=3.6&&l<5.8&&(s.tiles[qt(a,o)]=l>=5.15?3:2),(a<9||a>19)&&(o===7||o===8)&&(s.tiles[qt(a,o)]=o===7?2:3)}for(let o of[-1,1])r(4,14+o*3,7),r(7,14+o*5,7),r(1,14+o*6,7),r(0,14+o*5,2),r(6,14+o*4,2),r(0,14+o*12,7)}}var d2=[[0,1],[1,0],[0,-1],[-1,0]];function Tr(n=0){if(!Number.isInteger(n)||!d2[n])throw Error("\u671D\u5411\u65E0\u6548");return d2[n]}function bo(n){let[e,t]=Tr(n.turn);return(uo(n.kind)?[-1,0,1]:[0]).map(i=>({col:n.col+i*t,row:n.row-i*e}))}function Jf(n,e){let t=new Set;for(let i of n){if(!Number.isInteger(i.kind)||i.kind<0||i.kind>8)throw Error("\u5BB6\u5177\u7C7B\u578B\u65E0\u6548");for(let{col:s,row:r}of bo(i)){if(!Number.isInteger(s)||!Number.isInteger(r)||s<0||s>28||r<0||r>e)throw Error("\u5BB6\u5177\u8D8A\u754C\uFF0C\u8BF7\u5411\u5185\u79FB\u52A8");let o=qt(s,r);if(t.has(o))throw Error("\u5BB6\u5177\u91CD\u53E0\uFF0C\u8BF7\u6362\u4E2A\u4F4D\u7F6E");t.add(o)}}return t}function p2(n,e){let[t,i]=Tr(n.turn),s=n.col+t,r=n.row+i;if(s<0||s>28||r<0||r>e)throw Error("\u5EA7\u4F4D\u524D\u65B9\u9700\u7559\u51FA\u901A\u9053");return{cell:qt(s,r),angle:(n.turn??0)*Math.PI/2}}var Tn=n=>(n-14)*.73,Qt=n=>-1.92+n*.74;function mn(n){let{cols:e,rows:t}=Yt[n.spec];return(n.turn??0)%2?{cols:t,rows:e}:{cols:e,rows:t}}var Ws=n=>(n.turn??0)*Math.PI/2;function Er(n,e,t){let{cols:i,rows:s}=Yt[e.spec],r=e.spec==="cylinder";return{index:t,x:Tn(n.col+(mn(e).cols%2?0:.5)),z:Qt(n.row-(mn(e).rows-1)/2),w:i*.73-.25,d:r?i*.73-.25:s*.74-.25,h:1.43+.26*e.level+.24*(s-2)+(r?.5:0),focus:r?5:2,asset:e}}function Pa(n,e){let{cols:t,rows:i}=mn(e),s=Math.floor((t-1)/2);return{left:n.col-s,right:n.col-s+t-1,top:n.row-i+1,bottom:n.row}}function Ia(n,e){let{left:t,right:i,top:s,bottom:r}=Pa(n,e),[o,a]=Tr(e.turn),l=(Yt[e.spec].cols-1)/2,c=l>=3?2:1,h=[];for(let d=-Math.floor(l/c)*c;d<=l;d+=c){let u=o?o>0?i+1:t-1:n.col+d*a,f=a?a>0?r+1:s-1:(s+r)/2-d*o;h.push({col:u,row:f,angle:Math.PI+Ws(e)+d*.142})}return h}function $f(n,e,t,i,s,r){let{left:o,right:a,top:l,bottom:c}=Pa(n,e);if(!Number.isInteger(n.row)||!Number.isInteger(n.col)||o<0||a>28||n.col<1||n.col>27||l<1||c>t-2||c<3)throw Error(e.id+" \u8D8A\u754C\uFF0C\u8BF7\u7ED9\u4E3B\u7F38\u548C\u51FA\u5165\u53E3\u7559\u51FA\u901A\u9053");for(let h=l;h<=c;h++)for(let d=o;d<=a;d++){let u=h*29+d,f=i*2e3+u;if(s.has(f))throw Error(e.id+" \u4E0E\u5176\u4ED6\u5C55\u7F38\u91CD\u53E0");if(r.has(u))throw Error(e.id+" \u4E0E\u5BB6\u5177\u91CD\u53E0");s.add(f)}}var Ar=n=>({x:Tn(n%29),z:Qt(Math.floor(n/29))});function bi(n,e){let t=n.wing??0,i=10+(e?0:5*qi(n.rank)),s=Qt(i),r=s-5.48+.95,o=n.rooms?.[t]?.items??[],a=Jf(o,i),l=n.tanks.flatMap((p,b)=>(p.wing??0)===t?[Er(p,n.fleet.active[b],b)]:[]),c=[12,14,16].map(p=>({cell:qt(p,0),index:-1,angle:Math.PI})),h=[],d=new Set,u=new Set;for(let p of l){let b=n.tanks[p.index];$f(b,p.asset,i,0,d,a);for(let{col:y,row:v,angle:_}of Ia(b,p.asset)){if(y<0||y>28||v<0||v>i)throw Error("\u89C2\u8D4F\u70B9\u8D8A\u754C\uFF0C\u8BF7\u9884\u7559\u901A\u9053");let S=qt(y,v);if(u.has(S))throw Error("\u89C2\u8D4F\u70B9\u91CD\u53E0\uFF0C\u8BF7\u9519\u5F00\u5C55\u7F38");u.add(S),n.exhibits[p.index].residents.length&&c.push({cell:S,index:p.index,angle:_})}}for(let p of d)a.add(p);for(let p of[-1,1]){let b=14+p*9;h.push({cell:qt(b,i),index:-2,angle:Math.PI,seat:{x:Tn(b),z:s+1.08}})}for(let p of o)uo(p.kind)&&h.push({...p2(p,i),index:-2,seat:{x:Tn(p.col),z:Qt(p.row)}});let f=qt(12,i),m=qt(18,i);if(a.has(f)||a.has(m))throw Error("\u8BF7\u52FF\u5835\u4F4F\u5165\u53E3\u6216\u51FA\u53E3\u901A\u9053");function x(p,b,y){if(a.has(p)||a.has(b))return null;let v=new Int32Array(29*(i+1)).fill(-1),_=[p];v[p]=p;for(let S of _){if(S===b){let E=[];for(let T=b;T!==p;T=v[T])E.push(T);return E.reverse()}for(let E of[S-29,S+29,S-1,S+1])v[E]!==-1||E!==b&&y?.has(E)||a.has(E)||Math.abs(S%29-E%29)>1||(v[E]=S,_.push(E))}return null}if([m,...u,...c.map(p=>p.cell),...h.map(p=>p.cell)].filter(p=>!x(f,p)).length)throw Error("\u5C55\u5385 "+(t+1)+" \u901A\u9053\u88AB\u963B\u65AD\uFF0C\u8BF7\u907F\u5F00\u89C2\u8D4F\u70B9\u4E0E\u5EA7\u4F4D");return{tanks:l,seats:h,stops:c,items:o,front:s,extra:r,entrance:f,exit:m,route:x,blocked:a,last:i}}function ow({save:n}){let e=structuredClone(n.rooms?.[n.wing]??{base:0,tiles:{},items:[]});delete e.owned;let t=n.tanks.flatMap((i,s)=>{if((i.wing??0)!==n.wing)return[];let r=n.fleet.active[s];return[{i:s,id:r.id,col:i.col,row:i.row,turn:r.turn??0,decor:structuredClone(n.exhibits[s].decor)}]});return{room:e,poses:t}}function m2(n,e){let t=e.save.fleet.active[n.i],i=mn({...t,turn:n.turn});n.turn=(n.turn+1)%4;let s=mn({...t,turn:n.turn}),r=bi(e.save,e.sample).last;n.row=Math.max(Math.max(3,s.rows),Math.min(r-2,n.row-Math.floor((i.rows-1)/2)+Math.floor((s.rows-1)/2)));let o=Math.floor((s.cols-1)/2);n.col=Math.min(29-s.cols+o,Math.max(1,o,n.col))}function tc(n,e){let t=n.save,i=t.wing,s=e.room,r=structuredClone(t.rooms?.[i]??{base:0,tiles:{},items:[]}),o=Bl(r),a=[],l=0;for(let c of new Set([s.base,...Object.values(s.tiles)])){if(!Number.isInteger(c)||!va[c])throw Error("\u5730\u677F\u6B3E\u5F0F\u65E0\u6548");o.floors.includes(c)||(o.floors.push(c),a.push(va[c]+"\u5730\u677F"),l+=hl[c])}return po.forEach((c,h)=>{let d=s.items.filter(f=>f.kind===h).length,u=Math.max(r.items.filter(f=>f.kind===h).length,o.counts[h]??0);d>u&&(l+=(d-u)*sa[h],a.push(c+" \xD7"+(d-u))),o.counts[h]=Math.max(d,u)}),{cost:l,owned:o,list:a,score:Cp(s,t.rank).score}}function Kf(n,e){let t=n.save,i=t.wing,{room:s,poses:r}=e,o=t.tanks.slice(),a=t.fleet.active.slice(),l=t.exhibits.slice(),c=new Set;for(let u of r){if(!Number.isInteger(u.i)||!a[u.i]||a[u.i].id!==u.id||c.has(u.i)||(o[u.i].wing??0)!==i)throw Error("\u65B9\u6848\u4E0E\u5F53\u524D\u5C55\u7F38\u4E0D\u540C\uFF0C\u8BF7\u91CD\u65B0\u8BBE\u8BA1");if(c.add(u.i),Tr(u.turn),!Array.isArray(u.decor)||u.decor.length>500||u.decor.some(f=>!Number.isInteger(f.kind)||f.kind<0||f.kind>5||!(f.size>0&&f.size<=3&&f.x>=0&&f.x<=1&&f.y>=0&&f.y<=1)||![f.size,f.x,f.y].every(Number.isFinite)))throw Error("\u7F38\u5185\u9020\u666F\u65E0\u6548");o[u.i]={...o[u.i],col:u.col,row:u.row},a[u.i]={...a[u.i],turn:u.turn},l[u.i]={...l[u.i],decor:u.decor}}if(c.size!==o.filter(u=>(u.wing??0)===i).length)throw Error("\u65B9\u6848\u7F3A\u5C11\u5C55\u7F38");let h={...t,tanks:o,exhibits:l,fleet:{...t.fleet,active:a},rooms:{...t.rooms,[i]:s}},d=bi(h,n.sample);for(let u of Object.keys(s.tiles))if(!Number.isInteger(+u)||+u<0||+u>=29*(d.last+1))throw Error("\u5730\u677F\u8D8A\u754C");return{save:h,floor:d}}function aw(n,e){let t=new Set;for(let i of n.people){if(i.cell<0||i.phase==="out")continue;let s=i.target,r=(s?.seat?e.seats:e.stops).filter(l=>l.index===s?.index&&!t.has(l.cell)),o=r.find(l=>l.cell===s?.cell)??r[0]??null;o&&t.add(o.cell),i.target=o;let a=!e.route(e.entrance,i.cell);!a&&s?.cell===o?.cell&&s?.seat?.x===o?.seat?.x&&s?.seat?.z===o?.seat?.z&&!i.path.some(l=>e.blocked.has(l))||(a&&(i.cell=e.entrance),Object.assign(i,Ar(i.cell)),i.path=e.route(i.cell,o?.cell??e.exit),i.age=0,i.phase=o?"walk":"leave")}}var Qf=class{constructor(e){this.base=e;this.start=ow(e),this.current=this.start,this.last=bi(e.save,e.sample).last,this.revision=e.save.fleet.revision}base;start;revision;last;history=[];future=[];current;get changed(){return JSON.stringify(this.start)!==JSON.stringify(this.current)}get affected(){return this.current.poses.filter((e,t)=>JSON.stringify(e)!==JSON.stringify(this.start.poses[t])).map(e=>e.id)}apply(e){JSON.stringify(e)!==JSON.stringify(this.current)&&(Kf(this.base,e),tc(this.base,e),this.history.push(this.current),this.history.length>60&&this.history.shift(),this.current=e,this.future=[])}edit(e){let t=structuredClone(this.current);e(t),this.apply(t)}undo(){this.history.length&&(this.future.push(this.current),this.current=this.history.pop())}redo(){this.future.length&&(this.history.push(this.current),this.current=this.future.pop())}get slots(){return this.base.save.plans?.[this.base.save.wing]??[]}saveSlot(e,t){this.guard(e);let i=structuredClone(this.base),s=i.save,r=(s.plans??={})[i.save.wing]??=[];r[t]=structuredClone(this.current),this.write(e,i)}load(e){let t=this.slots[e];if(!t)throw Error("\u6682\u65E0\u65B9\u6848");this.apply(structuredClone(t))}guard(e){if(e.readOnly)throw Error("\u8BF7\u5148\u6062\u590D 3D \u8FDB\u5EA6");if(e.record!==this.base||this.base.save.fleet.revision!==this.revision)throw Error("\u5E03\u5C40\u5DF2\u6539\u53D8\uFF0C\u8BF7\u91CD\u65B0\u8FDB\u5165")}write(e,t){if(!e.write(t))throw Error(e.error||"\u4FDD\u5B58\u5931\u8D25");Object.assign(this.base.save,t.save),Object.assign(this.base.shift,t.shift),e.record=this.base}commit(e){this.guard(e);let t=structuredClone(this.current),{cost:i,owned:s}=tc(this.base,t);if(i>this.base.save.coins)throw Error("\u8FD8\u5DEE "+(i-this.base.save.coins)+" \u91D1");let{save:r,floor:o}=Kf(this.base,t);t.room.owned=s,r.coins-=i,r.fleet.revision++;let a={...this.base,save:r,shift:structuredClone(this.base.shift)};aw(a.shift,o),this.write(e,a)}};function kp(n,e){return{col:Math.min(n.col,e.col),row:Math.min(n.row,e.row),w:Math.abs(n.col-e.col)+1,h:Math.abs(n.row-e.row)+1}}function g2(n,e,t){let{col:i,row:s,w:r,h:o}=kp(e,t),a=n.items.filter(c=>bo(c).every(h=>h.col>=i&&h.row>=s&&h.col<i+r&&h.row<s+o)).map(c=>({...c,col:c.col-i,row:c.row-s})),l=Array.from({length:r*o},(c,h)=>n.tiles[qt(i+h%r,s+Math.floor(h/r))]??n.base);return(c,h,d)=>{if(h.col<0||h.row<0||h.col+r>29||h.row+o>d+1)throw Error("\u590D\u5236\u533A\u57DF\u8D8A\u754C");l.forEach((u,f)=>c.tiles[qt(h.col+f%r,h.row+Math.floor(f/r))]=u),c.items.push(...a.map(u=>({...u,col:u.col+h.col,row:u.row+h.row})))}}var lw=n=>Math.min(1,Math.max(0,n));function x2(n,e){let t=Math.min(.95,e.size*.49,n.d*.68),i=Math.max(.26,t*.56);return{h:t,w:n.w-2*i,depth:n.d-2*i}}function Cr(n,e){let{h:t,w:i,depth:s}=x2(n,e),r=e.x-.5;return{x:n.x+r*i,z:n.z+Math.max(-.45,Math.min(.45,(e.y-.71)*2.6))*s*(n.focus===5?Math.sqrt(Math.max(0,1-4*r*r)):1),h:t}}function b2(n,e,t,i){let{w:s,depth:r}=x2(n,e),o=(t-n.x)/s,a=(i-n.z)/r;if(n.focus===5){let l=Math.max(1,Math.hypot(o*2,a/.45));o/=l,a/=l*Math.max(.001,Math.sqrt(1-4*o*o))}e.x=lw(o+.5),e.y=.71+Math.max(-.45,Math.min(.45,a))/2.6}function v2(n,e,t){for(let i of t){let{x:s,z:r,h:o}=Cr(e,i),a=i.kind,l=(c,h,d)=>[s+o*c,.856+o*h,r+o*d];n.oval(l(0,0,0),[.45*o,.025,.32*o],2516615,8,2);for(let c=0;c<8;c++){let h=.044+Math.abs(_e(c*23))*.041;n.oval(l(.36*Be(c*2.4),.047,.26*_e(c*2.4)),[h*o,.043*o,h*o],c%2?9092290:13492404,6,2)}if(a%3===2){for(let c=0;c<4;c++){let h=(c?.18:.36)*o;n.oval(l(c?.275*Be(c*2):0,c?.12:.21,c?.22*_e(c*2):0),[h,a===2?h*.99:h*.54,h*.79],(a===2?[4417936,3560562,5869474,6392728]:[13472374,16102018,16768940,12026472])[c],a===2?6:9,2)}continue}for(let c=-3;c<=3;c++){let h=c*2.38,d=1-.11*Math.abs(c),u=c*.12;if(a%3===0){let f=a===0?15547484:10376685,m=a===0?16750968:16753914,x=l(u*.8,d*.62,.14*_e(h)),g=l(u,d,.18*_e(h));n.tube(l(.09*u,0,0),x,.069*o,.042*o,f,f,5,2),n.tube(x,g,.047*o,.031*o,f,m,5,2),n.oval(g,[.051*o,.06*o,.05*o],16768942,5,2);let p=l(u*1.13+.09*Be(h),d*.82,.26*_e(h));n.tube(x,p,.039*o,.024*o,f,m,5,2),n.oval(p,[.035*o,.049*o,.035*o],m,5,2);let b=l(u*.73+.115*Be(h),d*.61,-.19*_e(h));n.tube(l(u*.42,d*.34,.07*_e(h)),b,.036*o,.019*o,f,m,5,2),n.oval(b,[.029*o,.046*o,.029*o],16768668,5,2)}else n.grid(2,10,(f,m)=>{let x=(f-.5)*_e(m*Math.PI)*(a===1?.22:.125);return[l(u*m+x+.075*_e(m*7+h),d*m,.26*_e(h)*m+x*Be(h)),m>.73?a===1?11464568:6487260:f===.5?7788142:a===1?2141555:301465,2,m*m*.078]})}}}var eu=n=>({col:Math.round(n.x/.73+14),row:Math.round((n.z+1.92)/.74)});function y2(n,e,t,i,s,r,o,a){let l=new Zt;n.add(l);let c=new tn,h=[9240563,16768616,16731736,3669697].map(v=>new Gn({color:v,depthWrite:!1,depthTest:!1,transparent:!0,opacity:.91,side:nn}));function d(v,_,S,E,T,M=.06){let w=new tt(c,h[T]);w.rotation.x=-Math.PI/2,w.position.set(v,M,_),w.scale.set(S,E,1),w.layers.set(1),w.renderOrder=25,l.add(w)}function u(v,_,S,E,T,M=.06){let w=Math.min(.085,S*.09);for(let A of[-1,1])d(v+A*S/2,_,w,E+w,T,M),d(v,_+A*E/2,S+w,w,T,M)}function f(v){return Er({...i.save.tanks[v.i],col:v.col,row:v.row},{...i.save.fleet.active[v.i],turn:v.turn},v.i)}function m(v,_){let S=f(v),E=Ws(S.asset),T=_.x-S.x,M=_.z-S.z;return{x:S.x+T*Math.cos(E)-M*Math.sin(E),z:S.z+M*Math.cos(E)+T*Math.sin(E)}}function x(v,_,S){let E=f(v),T=Ws(E.asset),M=_-E.x,w=S-E.z;return{x:E.x+M*Math.cos(T)+w*Math.sin(T),z:E.z+w*Math.cos(T)-M*Math.sin(T)}}function g(v,_,S,E,T=!1,M,w=!1){l.clear();let A=!E;o(v.room,A&&S<0,v.poses.map(f)),e.visible=S<0,a(v.room.items);for(let[I,F]of s.layout.groups)F.visible=S<0||I===S;let P=T?2:3;for(let I of v.poses){let F=f(I);if(s.layout.arrange(I.i,F.x,F.z,I.turn),s.layout.plant(I.i,I.decor),s.layout.solo(I.i,I.i===S&&w&&!E?-2:-1),!!A){if(I.i===S)I.decor.forEach((k,O)=>{let L=Cr(F,k),N=x(I,L.x,L.z);_?.type==="reef"&&_.i===O?u(N.x,N.z,L.h*.89,L.h*.89,P,.88):d(N.x,N.z,.056,.056,0,.88)});else if(S<0){let k={...i.save.tanks[I.i],...I},O=F.asset,{left:L,right:N,top:z,bottom:te}=Pa(k,O),me=_?.type==="tank"&&_.i===I.i;me&&u(F.x,F.z,(N-L+1)*.73,(te-z+1)*.74,P);for(let ue of Ia(k,O))d(Tn(ue.col),Qt(ue.row),.25,.25,me?1:0)}}}if(A&&S<0){v.room.items.forEach((I,F)=>{if(_?.type==="item"&&_.i===F)for(let O of bo(I))u(Tn(O.col),Qt(O.row),.68,.68,P);if(I.kind>=3&&I.kind<=5){let[O,L]=Tr(I.turn);d(Tn(I.col+O),Qt(I.row+L),.32,.32,1)}}),M&&u(Tn(M.col+(M.w-1)/2),Qt(M.row+(M.h-1)/2),M.w*.73,M.h*.74,1);for(let I of[12,18])u(Tn(I),Qt(i.floor.last),.6,.62,1)}}function p(v,_=!1,S=!1){let E=t.clientWidth/t.clientHeight,T=Math.max(13.1,22/E),M=v&&f(v),w=M?Ws(M.asset):0,A=M?Math.max((M.w+.8)/(.64*E),_?(M.h+1.6)*1.26:(M.d+.84)*1.39):S?10:Math.max(24/(.675*E),_?15+i.floor.extra*.73:((i.floor.last+1)*.74+1.36)/.71),P=M?.x??0,I=M?.z??(S?Qt(i.floor.last-1):_?i.floor.extra/2:Qt(i.floor.last/2)),F=w+(_?M?.08:.18:0);r.aimAt(M?_?(M.h+1)/2:.86:_?1.9:0),Object.assign(r.goal,{zoom:T/A,pitch:_?M?.31:.61:1.54,yaw:F,x:P+A*E*.148*Math.cos(F),z:I-A*E*.148*Math.sin(F)})}function b(v,_,S){let E=new Bi;return E.setFromCamera(new Ze(2*v/t.clientWidth-1,1-2*_/t.clientHeight),r.camera),E.ray.intersectPlane(new Qn(new G(0,1,0),S?-.86:0),new G)}function y(v,_=0){let S=new G(v.x,_,v.z).project(r.camera);return[Math.round((1+S.x)*t.clientWidth/2),Math.round((1-S.y)*t.clientHeight/2)]}return{render:g,frame:p,display:f,local:m,at:x,locate:b,inspectPoint:y,clear(){l.clear()}}}var tu=class{constructor(e,t){this.project=e;this.view=t}project;view;tool="select";choice=0;reef=-1;selected;draft;notice="";error="";area;paste;start;prev;origin;before;get plan(){return this.draft??this.project.current}get target(){return this.plan.poses.find(e=>e.i===this.reef)}get item(){return this.selected?.type==="item"?this.plan.room.items[this.selected.i]:void 0}get tank(){return this.selected?.type==="tank"?this.plan.poses.find(e=>e.i===this.selected.i):void 0}get piece(){return this.selected?.type==="reef"?this.target?.decor[this.selected.i]:void 0}select(e="select",t=0){this.tool=e,this.choice=t,this.selected=void 0,this.notice=this.error=""}hit(e){let t=this.target;if(t){let o=this.view.local(t,e),a=this.view.display(t),l=1/0,c=-1;return t.decor.forEach((h,d)=>{let u=Cr(a,h),f=Math.hypot(o.x-u.x,o.z-u.z);f<Math.max(.15,u.h*.55)&&f<l&&(l=f,c=d)}),c>=0?{type:"reef",i:c}:void 0}let{col:i,row:s}=eu(e),r=this.plan.room.items.findIndex(o=>bo(o).some(a=>a.col===i&&a.row===s));if(r>=0)return{type:"item",i:r};for(let o of this.plan.poses){let a=this.view.display(o),l=Pa({...this.project.base.save.tanks[o.i],...o},a.asset);if(i>=l.left&&i<=l.right&&s>=l.top&&s<=l.bottom)return{type:"tank",i:o.i}}}down(e){this.notice=this.error="",this.origin=e,this.start=eu(e),this.before=this.selected,this.draft=structuredClone(this.project.current);let{room:t}=this.draft;this.tool==="select"&&(this.selected=this.hit(e)),this.tool==="add"&&(t.items.push({...this.start,kind:this.choice}),this.selected={type:"item",i:t.items.length-1}),this.tool==="plant"&&this.target&&(this.target.decor.push({x:.5,y:.71,size:1.36,kind:this.choice}),this.selected={type:"reef",i:this.target.decor.length-1}),this.move(e)}move(e){let t=this.draft,i=this.start;if(!t||!i)return;let s=eu(e),{col:r,row:o}=s;if(!(this.reef<0&&r===this.prev?.col&&o===this.prev.row)){this.error="";try{if(this.tool==="copy")this.area=kp(i,s);else if(this.tool==="paste")t.room=structuredClone(this.project.current.room),this.paste(t.room,s,this.project.last);else if(this.tool==="floor"){let a=this.prev??i,l=Math.max(1,Math.abs(a.col-r),Math.abs(a.row-o));for(let c=0;c<=l;c++){let h=Math.round(a.col+(r-a.col)*c/l),d=Math.round(a.row+(o-a.row)*c/l);h>=0&&h<=28&&d>=0&&d<=this.project.last&&(t.room.tiles[qt(h,d)]=this.choice)}}else if(this.piece&&this.target){let a=this.view.display(this.target),l=this.view.local(this.target,e);if(this.tool==="select"){let c=this.project.current.poses.find(u=>u.i===this.reef).decor[this.selected.i],h=this.view.local(this.target,this.origin),d=Cr(a,c);if(Math.hypot(l.x-h.x,l.z-h.z)<.012)return;l.x+=d.x-h.x,l.z+=d.z-h.z}if(Math.abs(l.x-a.x)>a.w/2+.04||Math.abs(l.z-a.z)>a.d/2+.04||a.focus===5&&Math.hypot(l.x-a.x,l.z-a.z)>a.w/2+.04)throw Error("\u8BF7\u653E\u5728\u7F38\u5185\u7684\u5E95\u7802\u4E0A");b2(a,this.piece,l.x,l.z)}else if(this.tank||this.item){let a=this.tank??this.item,l=this.tank?this.project.current.poses.find(c=>c.i===this.selected.i):this.project.current.room.items[this.selected.i];a.col=(l?.col??i.col)+r-i.col,a.row=(l?.row??i.row)+o-i.row}if(this.tool==="copy"&&(Math.min(i.col,r)<0||Math.min(i.row,o)<0||Math.max(i.col,r)>28||Math.max(i.row,o)>this.project.last))throw Error("\u6846\u9009\u8303\u56F4\u8D85\u51FA\u5C55\u5385");this.reef<0&&this.tool!=="floor"&&this.tool!=="copy"&&Kf(this.project.base,t)}catch(a){this.error=a.message}this.prev=s}}up(){if(this.draft){if(this.error){this.cancel();return}try{this.tool==="copy"?(this.paste=g2(this.draft.room,this.start,this.prev),this.select("paste"),this.notice="\u70B9\u9009\u8981\u7C98\u8D34\u7684\u5DE6\u4E0A\u89D2 \xB7 \u4EC5\u590D\u5236\u5730\u677F\u4E0E\u5B8C\u6574\u5BB6\u5177"):(this.project.apply(this.draft),(this.tool==="add"||this.tool==="plant"||this.tool==="paste")&&(this.tool="select"))}catch(e){this.error=e.message,this.selected=this.before}this.clear()}}clear(){this.area=this.start=this.prev=this.draft=void 0}cancel(){this.draft&&(this.selected=this.before),this.clear()}turn(){let e=this.selected;e&&this.project.edit(t=>{if(e.type==="tank"&&m2(t.poses.find(i=>i.i===e.i),this.project.base),e.type==="item"){let i=t.room.items[e.i];i.turn=((i.turn??0)+1)%4}})}remove(){let e=this.selected;e&&(this.project.edit(t=>{e.type==="item"&&t.room.items.splice(e.i,1),e.type==="reef"&&t.poses.find(i=>i.i===this.reef).decor.splice(e.i,1)}),this.select())}scale(e){let t=this.selected;t?.type==="reef"&&this.project.edit(i=>{let s=i.poses.find(r=>r.i===this.reef).decor[t.i];s.size=Math.min(1.94,Math.max(.52,s.size+e))})}};var _2=(n,e)=>({x:(n.x+e.x)/2,y:(n.y+e.y)/2}),Up=(n,e)=>Math.max(.01,Math.hypot(n.x-e.x,n.y-e.y));function M2(n,e,t,i){let s=new Map,r=!1,o=h=>innerWidth<innerHeight?{x:h.clientY,y:innerWidth-h.clientX}:{x:h.clientX,y:h.clientY},a=h=>t.locate(h.x,h.y,i.reef());function l(h,d,u){let f=a(h);e.goal.zoom=Math.max(.27,Math.min(13,e.goal.zoom*u)),e.update(10);let m=a(d);e.goal.x=Math.max(-15,Math.min(26,e.goal.x+f.x-m.x)),e.goal.z=Math.max(-15,Math.min(42,e.goal.z+f.z-m.z)),e.update(10)}function c(h){if(!i.active()||i.inspect())return;h.stopImmediatePropagation();let d=h.pointerId,u=o(h),f=s.get(d);if(h.type==="pointerdown"){n.setPointerCapture(d),s.set(d,u),r&&(r=!1,i.cancel()),s.size===1&&!i.pan()&&h.button===0&&(r=!0,e.update(10),i.down(a(u)));return}if(f)if(h.type==="pointermove"){let m=[...s].find(([x])=>x!==d)?.[1];m?l(_2(m,f),_2(m,u),Up(u,m)/Up(f,m)):r?i.move(a(u)):l(f,u,1),s.set(d,u)}else s.delete(d),r&&(r=!1,h.type==="pointercancel"||u.x>n.clientWidth*.71||u.y<0||u.y>n.clientHeight?i.cancel():(Up(f,u)>1&&i.move(a(u)),i.up()))}for(let h of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(h,c,!0);return n.addEventListener("wheel",h=>{!i.active()||i.inspect()||(h.stopImmediatePropagation(),h.preventDefault(),r||l(o(h),o(h),Math.exp(-h.deltaY*.0015)))},{capture:!0,passive:!1}),{reset(){s.clear(),r=!1},zoom(h){let d={x:n.clientWidth*.35,y:n.clientHeight*.5};l(d,d,h)}}}var w2=`
main.design>:is(header,nav,aside,.tools,#gain,footer,#panel){display:none}
#designer{display:none}
.design #designer{display:block;position:absolute;inset:0;pointer-events:none;z-index:7;font-size:clamp(12px,2.2vmin,18px);--ink:#09213b;--jade:#88f2d9;--brass:#ffdc85;--pane:#082540fa}
#designer>*{background:var(--pane);border:2px solid #6ac6c3;border-radius:.74em;box-shadow:0 .25em #001728ac,inset 0 0 0 2px #112e50;position:absolute;pointer-events:auto}
#designer button{color:#effdff;background:#184967;padding:.57em .78em;border-radius:.4em;box-shadow:inset 0 -3px #081f3666;border:1px solid #33718b;min-height:2.56em}
#designer button:hover{filter:brightness(1.16)}
#designer button[disabled]{opacity:.47;cursor:default}
#designer button.on{background:#157470;border-color:var(--jade);color:#fff7d0}
#designer button.gold{color:#19324a;background:#ffce72;border-color:#ffe9a5;box-shadow:inset 0 -3px #cf8746}
#designer button.undo{color:var(--brass)}
#designer #desk{top:max(2%,env(safe-area-inset-top));bottom:max(2%,env(safe-area-inset-bottom));right:max(1.2%,env(safe-area-inset-right));width:28%;display:flex;flex-direction:column;overflow:hidden}
#designer #rack{overflow-y:auto;scrollbar-width:thin;scrollbar-color:#42b9b0 #0a2843;touch-action:pan-y;flex:1;padding:.75em;overscroll-behavior:contain}
#designer .band{padding:.76em .84em;background:#12405b;display:flex;align-items:center;justify-content:space-between;gap:.25em}
#designer .band strong{color:#ffdf92;font-size:1.12em}
#designer .band span{color:#8cf7de}
#designer .row{display:flex;gap:.38em;margin-bottom:.48em;align-items:stretch}
#designer .row button,#designer .bill button{flex:1;padding-inline:.46em}
#designer .tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.42em;margin-bottom:.64em}
#designer .tiles button{display:flex;align-items:center;flex-direction:column;gap:.18em;padding:.42em 0;font-size:.96em}
#designer .tiles svg{height:2.65em;width:3.35em;image-rendering:pixelated}
#designer small{font-size:.86em;color:#abdfed}
#designer .note{color:#bde2ea;line-height:1.62;margin:.52em 0;white-space:pre-wrap;overflow-wrap:anywhere}
#designer .note.brass{color:var(--brass)}
#designer .note.jade{color:var(--jade)}
#designer .note.warn,#designer .warn{color:#ffb28e}
#designer #rail,#designer #hint{left:max(1.4%,env(safe-area-inset-left));padding:.36em;display:flex;gap:.38em;align-items:center}
#designer #rail{top:max(2.7%,env(safe-area-inset-top))}
#designer #hint{bottom:max(2.7%,env(safe-area-inset-bottom));max-width:67%;padding:.7em 1em;color:#a4ffeb}
#designer .bill{padding:.65em .78em;background:#10354f;border-top:1px solid #427786}
#designer #billText{margin-bottom:.55em;display:flex;color:#ffdc85;justify-content:space-between}
#designer .bill .row{margin:0}
#designer .line{height:1px;background:#2b5672;margin:.67em 0}
#designer #rail .cut{width:2px;height:1.5em;background:#27617a}
@media(max-aspect-ratio: 3/2) and (orientation:landscape),(max-height:500px),(max-width:500px){
#designer #rack{padding:.48em}
#designer .band,#designer .bill{padding:.48em}
#designer .tiles svg{height:2em}
#designer button{padding:.47em .52em}
#designer .row{gap:.22em}
#designer .note{line-height:1.4}
#designer #rail{gap:.26em}
}
#build{color:#82ffe1}
@media(max-aspect-ratio:1.65) and (orientation:landscape),(max-height:450px),(max-width:460px){main:not(.design) nav{left:55%}.tools button{margin-right:.15em;padding-inline:.54em}}
`,cw=["#51bc8d","#fc9ec4","#7ecc58","#efaa61","#55ddec","#fae6b3","#ffca59","#e5aaff","#78f4ff"];function Fp(n){let e=cw[n]??"#76e9c8",t="",i=(a,l,c,h,d)=>t+='<rect x="'+a+'" y="'+l+'" width="'+c+'" height="'+h+'" fill="'+d+'"/>',s="#fff2be",r="#0c2f4a",o="#ffb958";if(n>=20){let a=["#89bcca","#d99559","#fff5dc","#51c6a8","#eabe79","#597cdc"][n-20];i(2,2,20,16,a),i(2,18,20,2,r);for(let l=0;l<4;l++)i(2,2+l*4,20,1,"#ffffff5a"),i(5+l%2*9,3+l*4,1,3,"#10365971")}else if(n>=10){let a=["#ff7179","#52eb94","#708ba8","#c58aff","#45eee0","#ebba8d"][n-10];if(i(3,17,18,3,r),n===12||n===15)i(4,11,16,6,a),i(8,7,9,4,a),i(8,7,8,2,s),i(15,13,7,5,"#b6d5dc");else for(let l=0;l<5;l++){let c=l*4+3,h=6+Math.abs(l-2)*2;i(c,h,3,18-h,a),i(c,h,3,2,s),i(c-2,h+4,2,2,a)}}else if(n<3){i(6,13,12,7,s),i(4,12,16,3,o);for(let a=0;a<5;a++){let l=2+Math.abs(a-2)*(n===2?3:2);i(3+a*4,l,3,12-l,"#259a78"),i(1+a*4,l,6,4,e),i(2+a*4,l,3,1,s)}}else if(n<6){for(let a of[4,9,14])i(2,a,20,4,e);for(let a of[4,18])i(a,3,2,18,o),i(a-2,12,6,2,s)}else if(i(11,9,3,10,o),i(7,18,11,2,s),i(6,4,13,8,e),i(8,2,9,12,e),i(9,5,4,5,s),n===7)for(let a of[6,10,16])i(a,11,2,5,e);return'<svg viewBox="0 0 24 22" shape-rendering="crispEdges">'+t+"</svg>"}function S2(n,e,t,i,s){let r=document.createElement("style");r.textContent=w2,document.head.append(r);let o=document.querySelector("main"),a=document.createElement("div");a.id="designer",o.append(a),a.innerHTML='<div id="rail"></div><div id="desk"><div class="band"><strong></strong><span></span></div><div id="rack"></div><div class="bill"><div id="billText"></div><div id="due" class="row"></div></div></div><div id="hint"></div>';let l=L=>document.getElementById(L),c=l("rack"),h=l("rail"),d=l("hint"),u=l("due"),f,m,x={...i.goal},g=0,p=!1,b="",y=!1,v=M2(document.querySelector("canvas"),i,t,{active:()=>!!m,inspect:()=>p,reef:()=>f.reef>=0,pan:()=>!!b||f.tool==="pan",down(L){f.down(L),_()},move(L){f.move(L),_()},up(){f.up(),f.tool==="select"&&f.reef<0&&f.selected&&(g=0),O()},cancel(){f.cancel(),O()}});function _(){t.render(f.plan,f.selected,f.reef,p,!!f.error,f.area,y),d.className=f.error?"warn":"",d.innerText=f.error||f.notice||(p?"\u62D6\u52A8\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u9884\u89C8\u65F6\u9501\u5B9A\u7269\u4EF6":f.tool==="pan"?"\u62D6\u52A8\u5E73\u79FB \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u70B9\u300C\u7F16\u8F91\u300D\u7EE7\u7EED\u5E03\u7F6E":f.tool==="floor"?"\u6309\u4F4F\u62D6\u52A8\u8FDE\u7EED\u94FA\u8BBE \xB7 \u6BCF\u6B21\u843D\u7B14\u7B97\u4E00\u6B65":f.tool==="add"?"\u8F7B\u70B9\u6216\u62D6\u52A8\u653E\u7F6E"+po[f.choice]+" \xB7 \u677E\u624B\u843D\u4F4D":f.tool==="plant"?"\u8F7B\u70B9\u5E95\u7802\u79CD\u4E0B"+Pl[f.choice]+" \xB7 \u62D6\u52A8\u8C03\u6574\u4F4D\u7F6E":f.tool==="copy"?"\u62D6\u52A8\u6846\u9009\u5730\u677F\u4E0E\u5BB6\u5177 \xB7 \u677E\u624B\u590D\u5236":f.tool==="paste"?"\u70B9\u9009\u7C98\u8D34\u4F4D\u7F6E\u7684\u5DE6\u4E0A\u89D2":f.reef>=0?"\u62D6\u52A8\u9020\u666F \xB7 \u4EAE\u70B9\u6807\u8BB0\u6839\u90E8 \xB7 \u53CC\u6307\u7F29\u653E":"\u62D6\u52A8\u5C55\u7F38\u6216\u5BB6\u5177 \xB7 \u91D1\u8272\u6807\u8BB0\u4E3A\u901A\u9053\u4E0E\u5EA7\u4F4D\u524D\u65B9")}function S(L=!1){t.frame(f.target,p,L)}function E(L){f.reef=L,f.select(),g=0,b="",p=!1,L>=0&&(f.notice="\u9009\u62E9\u53F3\u4FA7\u9020\u666F\uFF0C\u518D\u70B9\u7F38\u5185\u5E95\u7802 \xB7 \u53EF\u62D6\u52A8\u5DF2\u6709\u9020\u666F"),S()}function T(L=-1){m||(s(),x={...i.goal},m=new Qf(n.record),f=new tu(m,t),o.classList.remove("hide"),o.classList.add("design"),y=!1,E(L),O())}function M(L=!1){m&&(L&&m.commit(n),L&&e.rebuild(null,!1),t.render(L?m.current:m.start,void 0,-1,!0),t.clear(),i.aimAt(1.93),Object.assign(i.goal,x),m=void 0,v.reset(),o.classList.remove("design"))}function w(L){if(!(!m||f.draft)){f.notice=f.error="";try{L()}catch(N){f.error=N.message}m&&O()}}function A(L,N,z,te="",me=!1){let ue=document.createElement("button");return ue.innerText=N,ue.className=te,ue.disabled=me,ue.onclick=()=>w(z),L.append(ue),ue}function P(L="row",N=c){let z=document.createElement("div");return z.className=L,N.append(z),z}function I(L,N=""){P("note "+N).innerText=L}function F(L=!1){L?f.project.redo():f.project.undo(),f.select(),b=""}function k(){if(b){b="";return}f.project.changed?b="discard":M()}function O(){let L=f.project,N=f.plan,z=L.base.save,{cost:te,score:me,list:ue}=tc(L.base,N),Ke=z.coins-te,nt=N.room;c.replaceChildren(),u.replaceChildren(),h.replaceChildren(),a.querySelector("strong").textContent=f.target?f.target.id+" \xB7 \u7F38\u5185\u9020\u666F":"\u81EA\u7531\u5EFA\u9020",a.querySelector(".band span").textContent=f.target?f.target.decor.length+" \u4EF6":"\u7F8E\u89C2 "+me+" / 100",l("billText").textContent="\u82B1\u8D39 "+te+" \u91D1\u3000 \u4F59 "+Ke+" \u91D1",l("billText").className=Ke<0?"warn":"";let Ve=(j,$,se=!1)=>A(h,j,$,se?"on":"");if(b||(A(h,"\u64A4\u9500",()=>F(),"undo",!L.history.length),A(h,"\u91CD\u505A",()=>F(!0),"undo",!L.future.length),P("cut",h)),p||(Ve(f.tool==="pan"?"\u7F16\u8F91":"\u5E73\u79FB",()=>f.select(f.tool==="pan"?"select":"pan"),f.tool==="pan"),Ve("\uFF0D",()=>v.zoom(.8)),Ve("\uFF0B",()=>v.zoom(1.25)),Ve("\u5168\u89C8",()=>S()),f.reef<0?Ve("\u5165\u53E3",()=>S(!0)):Ve(y?"\u663E\u793A\u9C7C\u7FA4":"\u9690\u85CF\u9C7C\u7FA4",()=>y=!y,y)),Ve(p?"\u8FD4\u56DE\u7F16\u8F91":"\u9884\u89C8",()=>{p=!p,S()},p),p&&Ve("\u663C\u591C",()=>l("sun").click()),b)b==="discard"?(I("\u653E\u5F03\u672C\u6B21\u4FEE\u6539\uFF1F","brass"),I("\u5C55\u5385\u5C06\u6062\u590D\u8FDB\u5165\u5EFA\u9020\u524D\u7684\u5E03\u5C40\uFF0C\u4E0D\u6263\u91D1\u5E01\u3002\u4E3B\u52A8\u5B58\u4E0B\u7684\u65B9\u6848\u4ECD\u7136\u4FDD\u7559\u3002"),A(u,"\u7EE7\u7EED\u7F16\u8F91",()=>b=""),A(u,"\u653E\u5F03\u4FEE\u6539",()=>M(),"gold")):(I("\u6838\u5BF9\u5EFA\u9020\u6E05\u5355","brass"),I("\u53D7\u5F71\u54CD\u5C55\u7F38\u3000"+(L.affected.join("\u3001")||"\u65E0")),I("\u65B0\u589E\u8D2D\u7F6E\u3000"+(ue.join("\u3001")||"\u65E0")),I("\u5165\u573A\u548C\u89C2\u8D4F\u901A\u9053\u5DF2\u8FDE\u901A \xB7 \u6536\u56DE\u5BB6\u5177\u5B58\u5165\u672C\u5385\u5E93\u5B58","jade"),I("\u4F59\u989D\u3000"+z.coins+" \u2192 "+Ke+" \u91D1"),Ke<0&&I("\u8FD8\u5DEE "+-Ke+" \u91D1\uFF0C\u8BF7\u8C03\u6574\u5E03\u7F6E","warn"),A(u,"\u8FD4\u56DE",()=>b=""),A(u,"\u786E\u8BA4\u5EFA\u9020",()=>M(!0),"gold",Ke<0));else{if(p)I("\u81EA\u7531\u89C2\u8D4F","brass"),I("\u62D6\u52A8\u573A\u666F\u5207\u6362\u89C2\u8D4F\u89D2\u5EA6\uFF0C\u7F29\u653E\u67E5\u770B\u7EC6\u8282\u3002\u672C\u6B21\u5E03\u7F6E\u5C1A\u672A\u7ED3\u7B97\u3002"),P("line"),I("\u672C\u6B21\u5E03\u7F6E","brass"),I("\u5C55\u7F38\u6539\u52A8\u3000"+(L.affected.join("\u3001")||"\u65E0")),I("\u5C55\u5385\u5BB6\u5177\u3000"+N.room.items.length+" \u4EF6"),I("\u65B0\u589E\u8D2D\u7F6E\u3000"+(ue.join("\u3001")||"\u65E0"),"jade"),A(P(),"\u8FD4\u56DE\u4FEF\u89C6\u7F16\u8F91",()=>{p=!1,S()});else if(f.target){let j=P();if(A(j,"\u8FD4\u56DE\u5C55\u5385",()=>E(-1)),A(j,"\u9009\u62E9 / \u79FB\u52A8",()=>f.select(),f.tool==="select"?"on":""),f.piece){I(Pl[f.piece.kind]+"   \xB7   "+Math.round(f.piece.size*100)+"%","brass");let se=P();A(se,"\u7F29\u5C0F",()=>f.scale(-.18)),A(se,"\u653E\u5927",()=>f.scale(.18)),A(se,"\u6536\u56DE",()=>f.remove())}let $=P("tiles");Pl.forEach((se,ve)=>A($,se,()=>f.select("plant",ve),f.tool==="plant"&&f.choice===ve?"on":"").insertAdjacentHTML("afterbegin",Fp(ve+10))),I("\u9020\u666F\u514D\u8D39 \xB7 \u968F\u5C55\u7F38\u4E00\u8D77\u79FB\u52A8\u3001\u65CB\u8F6C\u548C\u6362\u7F38","jade"),A(P(),"\u6E05\u7A7A\u9020\u666F",()=>{L.edit(se=>se.poses.find(ve=>ve.i===f.reef).decor=[]),f.select()},"",!f.target.decor.length)}else{let j=P("tiles");if(["\u9009\u62E9","\u5730\u677F","\u7EFF\u690D","\u5EA7\u6905","\u706F\u5149","\u65B9\u6848"].forEach(($,se)=>A(j,$,()=>{g=se,f.select(),c.scrollTop=0},se===g?"on":"")),g===0){let $=f.tank,se=f.item;if($||se){let ve=$?t.display($).asset:void 0;I((ve?$.id+" \xB7 "+Yt[ve.spec].name:po[se.kind])+"\u3000"+($?.turn??se?.turn??0)*90+"\xB0","brass");let ge=P();A(ge,"\u65CB\u8F6C 90\xB0",()=>f.turn(),"on"),se&&A(ge,"\u6536\u56DE",()=>f.remove()),$&&A(ge,"\u7F38\u5185\u9020\u666F",()=>E($.i),"gold"),ve&&I("\u5360\u5730 "+mn(ve).cols+" \xD7 "+mn(ve).rows+" \u683C \xB7 \u62D6\u52A8\u91CD\u65B0\u6446\u653E")}else I("\u70B9\u9009\u5C55\u7F38\u6216\u5BB6\u5177\uFF0C\u62D6\u52A8\u79FB\u52A8\u4F4D\u7F6E\u3002\u65CB\u8F6C\u65F6\u540C\u6B65\u8C03\u6574\u89C2\u8D4F\u70B9\u548C\u5EA7\u4F4D\u671D\u5411\u3002","jade");for(let ve of N.poses){let ge=t.display(ve).asset;A(P(),ge.id+"   "+Yt[ge.spec].name+"   Lv."+ge.level,()=>{f.select(),f.selected={type:"tank",i:ve.i}},$===ve?"on":"")}}else if(g<5){let $=Bl(structuredClone(z.rooms?.[z.wing]??{base:0,tiles:{},items:[]})),se=P("tiles"),ve=g===1;(ve?va:po.slice((g-2)*3,(g-1)*3)).forEach((ge,Je)=>{let pt=ve?Je:(g-2)*3+Je,U=($.counts[pt]??0)-nt.items.filter(he=>he.kind===pt).length,_t=ve?$.floors.includes(pt)||nt.base===pt||Object.values(nt.tiles).includes(pt)?"\u5DF2\u9009":hl[pt]+" \u91D1":U>0?"\u5E93\u5B58 "+U:sa[pt]+" \u91D1",Q=ve?"floor":"add",oe=A(se,ge,()=>f.select(Q,pt),f.tool===Q&&f.choice===pt?"on":"");oe.insertAdjacentHTML("afterbegin",Fp(ve?20+pt:pt)),oe.insertAdjacentHTML("beforeend","<small>"+_t+"</small>")}),ve?(A(P(),"\u6574\u5385\u94FA\u8BBE",()=>L.edit(ge=>{ge.room.base=f.choice,ge.room.tiles={}}),"",f.tool!=="floor"),I("\u540C\u6B3E\u5730\u677F\u672C\u5385\u4E70\u65AD\uFF0C\u6309\u4F4F\u62D6\u52A8\u8FDE\u94FA\u3002","jade")):I("\u9009\u62E9\u6B3E\u5F0F\uFF0C\u518D\u70B9\u7A7A\u5730\u653E\u7F6E\u3002\u5207\u56DE\u300C\u9009\u62E9\u300D\u53EF\u79FB\u52A8\u3001\u65CB\u8F6C\u548C\u6536\u56DE\u3002","jade")}else{let $=P();if(A($,"\u6846\u9009\u590D\u5236",()=>f.select("copy"),f.tool==="copy"?"on":""),A($,"\u7C98\u8D34",()=>f.select("paste"),f.tool==="paste"?"on":"",!f.paste),f2(L.base)){I("\u793A\u4F8B\u5E03\u5C40 \xB7 \u53EF\u64A4\u9500","brass");let se=P();for(let[ve,ge]of["\u8D1D\u58F3\u5E7F\u573A","\u661F\u5149\u957F\u5ECA"].entries())A(se,ge,()=>{L.edit(Je=>u2(Je,!!ve)),f.select(),S(),f.notice="\u5DF2\u8F7D\u5165"+ge+" \xB7 \u9884\u89C8\u540E\u53EF\u7EE7\u7EED\u4FEE\u6539"})}I("\u5E03\u5C40\u65B9\u6848 \xB7 \u672C\u5385\u4E13\u7528","brass");for(let se=0;se<3;se++){let ve=P();A(ve,(L.slots[se]?"\u8986\u76D6 ":"\u5B58\u5165 ")+["A","B","C"][se],()=>{L.saveSlot(n,se),f.notice="\u65B9\u6848\u5DF2\u4FDD\u5B58 \xB7 \u5C1A\u672A\u5E94\u7528\u5230\u5C55\u5385"}),A(ve,"\u8F7D\u5165\u8349\u7A3F",()=>{L.load(se),f.select(),S()},"",!L.slots[se])}I("\u4FDD\u5B58\u4F4D\u7F6E\u548C\u88C5\u9970\uFF0C\u4E0D\u590D\u5236\u9C7C\u548C\u5E93\u5B58\u3002\u8F7D\u5165\u540E\u53EF\u64A4\u9500\u3002")}}A(u,"\u53D6\u6D88",k),A(u,"\u7ED3\u7B97\u5EFA\u9020",()=>{b="pay",c.scrollTop=0},"gold",!L.changed)}_()}return window.addEventListener("keydown",L=>{m&&(L.key==="Escape"||L.key===" "||L.key==="r"||L.ctrlKey||L.metaKey)&&(L.stopImmediatePropagation(),L.key==="Escape"&&w(k),!b&&L.key==="r"&&!p&&w(()=>f.turn()),!b&&(L.ctrlKey||L.metaKey)&&["y","z"].includes(L.key.toLowerCase())&&(L.preventDefault(),w(()=>F(L.shiftKey||L.key.toLowerCase()==="y"))))},!0),l("build").onclick=()=>T(),{open:T,get active(){return!!m},resize(){m&&S()},state(){if(!m)return null;let L=(z,te)=>t.inspectPoint({x:Tn(z),z:Qt(te)}),N=f.target&&t.display(f.target);return{tool:f.tool,reef:f.reef,tab:g,inspect:p,dialog:b,selected:f.selected,error:f.error,undo:m.history.length,redo:m.future.length,plan:f.plan,cost:tc(m.base,f.plan).cost,grid:[L(0,0),L(1,0),L(0,1)],basin:N&&t.inspectPoint(N,.86),anchors:N&&f.target?.decor.map(z=>{let te=Cr(N,z);return t.inspectPoint(t.at(f.target,te.x,te.z),.86)})}}}}var Rt=1652054,bs=1667970,Mt=15841377,gn=16772030,$i=8519674,Ki={value:1},ni=class extends zs{box(e,t,i,s,r,o,a,l=0){let c=[s,r,o];for(let h=0;h<3;h++)for(let d of[-1,1])this.grid(1,1,(u,f)=>{let m=[e,t,i],x=(h+1)%3,g=(h+2)%3;return m[h]+=d*c[h]/2,m[x]+=(u-.5)*c[x],m[g]+=(f-.5)*c[g],[m,a,l]})}drum(e,t,i,s,r,o,a=0,l=40){this.tube([e,t-r/2,i],[e,t+r/2,i],s,s,o,o,l,a),this.grid(l,1,(c,h)=>[[e+s*h*Be(ut*c),t+r/2,i+s*h*_e(ut*c)],o,a])}},vo=new vt({uniforms:{...gi,day:Ki},side:nn,vertexShader:`
attribute vec3 tint;attribute vec2 detail;
varying vec3 col;
uniform float day,clock;
void main(){
vec3 p=position;p.x+=detail.y*sin(clock*1.4+p.z*3.+p.y);
vec3 N=normalize(mat3(modelMatrix)*normal);
vec3 P=(modelMatrix*vec4(p,1.)).xyz;
vec3 V=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
if(dot(N,V)<0.)N=-N;
float lit=max(dot(N,vec3(-.47,.81,.35)),0.);
vec3 skylight=mix(vec3(.48,.54,.82),vec3(.84,.90,1.),day);
col=tint*(skylight*(.74+.42*lit)+vec3(.17,.09,.02)*day*lit);
float pool=exp(-abs(P.z+2.9)*.65)+exp(-abs(abs(P.x)-6.9)*.7-abs(P.z-2.)*.36);
col+=vec3(.03,.19,.23)*pool*(1.-.62*day);
if(detail.x==1.)col=tint;
if(detail.x==2.)col=tint*(.76+.24*lit)+vec3(.01,.09,.12)*(1.+sin(P.x*6.+clock));
if(detail.x==9.)col=tint*(.83+.17*sin(P.x*4.+P.z*3.-clock*2.))+vec3(.28)*pow(max(0.,cos(P.x*3.+P.z-clock*1.6)),10.);
if(detail.x==3.)col+=vec3(.38,.32,.2)*pow(1.-abs(dot(N,V)),3.)+vec3(.17,.1,.04);
gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,fragmentShader:"varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}"});function Xs(n){return new tt(n.finish(),vo)}var hw=new vt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.015,.045,.12,.62*pow(max(0.,1.-dot(q,q)),2.));}"}),fw=new tn;function qs(n,e,t,i){let s=new tt(fw,hw);return s.rotation.x=-Math.PI/2,s.position.set(n,.012,e),s.scale.set(t,i,1),s.renderOrder=-2,s.layers.set(1),s}function uw(n,e){let t=e===2?.29:.25,i=[gn,7376353,2795168][e];n.tube([0,.04,0],[0,.48,0],.19,t,i,i,10),n.drum(0,.49,0,t+.028,.08,Mt,3,10),n.drum(0,.105,0,.216,.065,Rt,0,10),n.drum(0,.54,0,t,.022,5713992,0,10);for(let s=0;s<16;s++){let r=s*2.4,o=(e===0?1.29:e===1?.58:.71)*(1-s/31),a=.15+s*.025;if(n.grid(2,9,(l,c)=>{let h=(l-.5)*(.18+.1*(e===2?1:0))*_e(c*Math.PI),d=a*c;return[[Be(r)*d-_e(r)*h,.51+o*_e(c*2.38)+Math.abs(h)*.56,_e(r)*d+Be(r)*h],l===.5?11659626:s%2?4377206:1213033,0,.034*c*c]}),e===1&&s<8){let l=.245*Be(r),c=.245*_e(r),h=1.15+.09*Be(2*r);for(let d=0;d<6;d++)n.oval([l+.083*Be(d),h+.04*_e(2*d),c+.083*_e(d)],[.092,.096,.092],d%2?16753608:13596092,5);n.oval([l,h+.09,c],[.065,.06,.066],16767887,6)}}}function dw(n,e){let t=[Rt,2832745,1274729][e-3],i=[14385736,4306636,16768689][e-3];for(let s of[-1,1])n.box(.91*s,.55,-.24,.105,1.08,.11,t),n.box(.91*s,.3,.23,.105,.58,.11,t),n.box(.91*s,.69,0,.14,.095,.69,Mt,3),n.drum(.91*s,1.12,-.24,.084,.12,Mt,3,8);n.box(0,.41,0,1.88,.13,.55,t);for(let s=0;s<4;s++)n.box(0,.524,(s-1.5)*.154,1.87,.123,.145,e===3&&s%2?16758632:i),n.box(0,.68+s*.128,-.268,1.88,.119,.11,s===3?Mt:i);if(e===4)for(let s of[-1,1]){n.box(.43*s,.846,-.18,.82,.42,.14,2386059);for(let r=-1;r<=1;r++)n.box(.43*s+r*.21,.86,-.098,.044,.044,.04,gn)}if(e===5)for(let s=-4;s<=4;s++)n.box(.18*s,.89,-.195,.077,.39,.08,bs)}function pw(n,e){let t=e===7?1.62:1.93,i=[16767106,14200319,8715007][e-6];if(n.drum(0,.11,0,.255,.22,Rt,0,8),n.drum(0,.236,0,.21,.065,Mt,3,8),n.drum(0,t/2,0,.063,t,bs,0,8),n.drum(0,t-.3,0,.18,.077,Mt,3,8),e===7){n.oval([0,t+.12,0],[.37,.28,.37],i,12,1),n.drum(0,t+.01,0,.394,.064,16358348,1,12);for(let r=0;r<8;r++)n.grid(1,9,(o,a)=>[[.25*Be(r*ut/8)+.064*_e(a*5+r)+o*.035,t-a*(.49+.1*Be(r)),.25*_e(r*ut/8)],a<.65?i:$i,1,.046*a])}else if(e===8)n.tube([0,t-.26,0],[0,t+.14,0],.055,.295,6001919,i,5,1),n.tube([0,t+.14,0],[0,t+.54,0],.295,.008,i,gn,5,1),n.drum(0,t+.13,0,.32,.047,Mt,3,5);else{n.drum(0,t,0,.214,.52,i,1,8),n.tube([0,t+.26,0],[0,t+.46,0],.33,.058,Rt,Mt,8,3);for(let r of[-.16,.16])for(let o of[-.16,.16])n.box(r,t,o,.037,.56,.037,Mt,3)}let s=new tt(new tn,new vt({transparent:!0,depthWrite:!1,blending:ss,uniforms:{tint:{value:new rt(i)}},vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*(modelViewMatrix*vec4(0.,0.,0.,1.)+vec4(p*3.,0.,0.));}",fragmentShader:"varying vec2 p;uniform vec3 tint;void main(){gl_FragColor=vec4(tint,.67*exp(-dot(p,p)*19.));}"}));return s.position.y=t,s.renderOrder=6,s}function T2(n){let e=Array.from({length:9},(i,s)=>{let r=new ni,o=new Zt,a=s>=3&&s<=5;return s<3?uw(r,s):a?dw(r,s):o.add(pw(r,s)),o.add(Xs(r),qs(0,0,a?3:1.55,1.37)),o}),t=[];return i=>{for(;t.length>i.length;)t.pop().removeFromParent();i.forEach((s,r)=>{t[r]?.userData.kind!==s.kind&&(t[r]?.removeFromParent(),t[r]=e[s.kind].clone(),t[r].userData.kind=s.kind,n.add(t[r])),t[r].position.set(Tn(s.col),0,Qt(s.row)),t[r].rotation.y=(s.turn??0)*Math.PI/2})}}function E2(n){let e=n.catalogSize??(n.stock.length<=24?12:Xe),t=i=>i>=e?i-e+Xe:i;if(e<Xe){let i=Array(ot.length).fill(0);n.stock.forEach((s,r)=>i[t(r)]=s),n.stock=i;for(let s of n.exhibits??[])s.residents=s.residents.map(t);if(n.best){let s=Array(ot.length).fill(null);n.best.forEach((r,o)=>{r&&(s[t(o)]={...r,id:t(r.id)})}),n.best=s}if(n.heldScores&&(n.heldScores=Object.fromEntries(Object.entries(n.heldScores).map(([s,r])=>[t(+s),r]))),n.pending&&(n.pending={...n.pending,id:t(n.pending.id)}),n.brood){n.brood.parents=n.brood.parents.map(t);for(let s of n.brood.children)s.id=t(s.id)}}return n.catalogSize=Xe,n.stock=ot.map((i,s)=>n.stock[s]??0),n.best&&(n.best=ot.map((i,s)=>n.best[s]??null)),n}function Nt(n,e){if(!n)throw Error(e)}var Ot=(n,e=Number.MAX_SAFE_INTEGER,t=0)=>Number.isSafeInteger(n)&&n>=t&&n<=e;function nu(n,e=!1){Nt(n,"\u672A\u53D1\u73B0\u540C\u6E90\u5B58\u6863\uFF0C\u8BF7\u5BFC\u5165 JSON \u6216\u4F53\u9A8C\u793A\u4F8B\u9986");let t;try{t=JSON.parse(n)}catch{throw Error("JSON \u635F\u574F\uFF0C\u8BF7\u91CD\u65B0\u5BFC\u51FA")}Nt(t&&typeof t=="object","\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684\u9986\u85CF");let i=t.version;Nt((i===void 0||i===1)&&[void 0,12,48].includes(t.catalogSize),"\u4E0D\u652F\u6301\u7684\u5B58\u6863\u7248\u672C"),Nt(Ot(t.coins)&&Array.isArray(t.stock)&&t.stock.length<=192&&t.stock.every(f=>Ot(f,1e6)),"\u91D1\u5E01\u6216\u5E93\u5B58\u5F02\u5E38"),Nt(Array.isArray(t.tanks)&&t.tanks.length<=500&&Array.isArray(t.exhibits)&&t.exhibits.length===t.tanks.length,"\u5C55\u7F38\u4E0E\u5C45\u6C11\u5217\u8868\u4E0D\u5339\u914D\uFF0C\u8BF7\u4ECE\u539F\u7248\u91CD\u65B0\u5BFC\u51FA");let s=[];(t.catalogSize??(t.stock.length<=24?12:48))===12&&(Nt(!t.individuals?.length&&t.stock.length<=24,"\u65E7\u7248\u7269\u79CD\u8868\u4E0E\u4E2A\u4F53\u6863\u6848\u4E0D\u5339\u914D"),s.push("\u5DF2\u6309\u65E7\u8868\u8F6C\u6362\u5F02\u8272\u7F16\u53F7")),E2(t),t.rank??=1,t.wing??=0,t.tickets??=0,t.photos??=0,Nt(Ot(t.rank,30,1)&&Ot(t.wing,Xi(t.rank)-1),"\u5C55\u5385\u7B49\u7EA7\u5F02\u5E38");for(let f of[t.tickets,t.photos,t.press??0,t.decorBuzz??0,t.rests??0,t.premium??0,t.starPhotos??0,t.decorIncome??0])Nt(Ot(f),"\u7ECF\u8425\u7EDF\u8BA1\u5F02\u5E38");let o=10+5*qi(t.rank);t.tankIds??=t.tanks.map((f,m)=>"T"+(m+1)),Nt(Array.isArray(t.tankIds)&&t.tankIds.length===t.tanks.length&&t.tankIds.every(f=>typeof f=="string"&&/^T[0-9]+$/.test(f))&&new Set(t.tankIds).size===t.tanks.length,"\u5C55\u7F38\u7F16\u53F7\u5F02\u5E38"),wg(t,e);let a=!t.individuals;t.individuals??=[],Nt(Array.isArray(t.individuals),"\u4E2A\u4F53\u5217\u8868\u635F\u574F");let l=new Map(t.individuals.map(f=>[f.uid,f])),c=1;for(let f of t.individuals)Nt(Ot(f.uid,1e9,1)&&Ot(f.kind,191)&&Ot(f.score,1e3)&&l.get(f.uid)===f,"\u91CD\u590D\u6216\u635F\u574F\u7684\u4E2A\u4F53\u7F16\u53F7 "+f.uid),c=Math.max(c,f.uid+1);let h=new Set,d=new Set,u=new Set(t.exhibits.flatMap(f=>f.uids??[]));if(t.tanks.forEach((f,m)=>{let x=f.wing??0,g=t.tankIds[m],p=t.exhibits[m];t.wide||(f.col+=8),Nt(Ot(x,Xi(t.rank)-1)&&Ot(f.col,27,1)&&Ot(f.row,o-2,3)&&Ot(f.level,5,1),g+" \u8D8A\u754C\u6216\u7B49\u7EA7\u65E0\u6548"),$f(f,t.fleet.active[m],o,x,d,new Set),e&&m===0&&!p.decor&&(p.decor=Array.from({length:18},(b,y)=>({kind:[2,1,0,4,5,3][y%6],size:1.04+.44*Math.cos(y*2.5),x:(y+.5)/18,y:.64+.047*Math.sin(y*2.5)}))),p.decor??=[],p.scores??=[],p.uids??=[],Nt(Array.isArray(p.decor)&&p.decor.length<=500&&p.decor.every(b=>Ot(b.kind,5)&&[b.x,b.y,b.size].every(Number.isFinite)&&b.x>=0&&b.x<=1&&b.y>=0&&b.y<=1&&b.size>0&&b.size<=3),g+" \u9020\u666F\u5F02\u5E38"),Nt(Array.isArray(p.residents)&&Array.isArray(p.scores)&&Array.isArray(p.uids)&&p.scores.length<=p.residents.length&&p.uids.length<=p.residents.length,g+" \u4E2A\u4F53\u6761\u76EE\u6570\u91CF\u5F02\u5E38"),p.residents.length>Sn(t.fleet.active[m],t.rank)&&s.push(g+" \u8D85\u5BB9\uFF0C\u5DF2\u5B8C\u6574\u4FDD\u7559"),p.residents.forEach((b,y)=>{let v=p.uids[y],_=p.scores[y]??l.get(v)?.score??0;Nt(Ot(b,191)&&Ot(_,1e3),g+" \u7269\u79CD\u6216\u8BC4\u5206\u5F02\u5E38");let S=l.get(v);if(v==null){let E=t.individuals.filter(T=>!u.has(T.uid)&&!h.has(T.uid)&&T.kind===b&&T.score===_);for(Nt(E.length<=1,g+" \u7F3A\u5931 UID\uFF0C\u5B58\u5728\u591A\u4E2A\u76F8\u540C\u4E2A\u4F53");u.has(c);)c++;S=E[0]??{uid:c++,kind:b,score:_,source:"\u65E7\u6863\u8FC1\u5165"},s.push(g+" \u7B2C "+(y+1)+" \u4F4D\u6620\u5C04\u81F3 #"+S.uid)}else Nt(Ot(v,1e9,1)&&!h.has(v),g+" \u91CD\u590D\u6216\u65E0\u6548 UID "+v);S||(Nt(a,g+" \u627E\u4E0D\u5230\u4E2A\u4F53 #"+v),S={uid:v,kind:b,score:_,source:"\u65E7\u6863\u8FC1\u5165"}),Nt(S.kind===b&&S.score===_,g+" \u4E2A\u4F53\u4E0E\u6863\u6848\u4E0D\u7B26 #"+S.uid),l.has(S.uid)||(t.individuals.push(S),l.set(S.uid,S)),h.add(S.uid),p.uids[y]=S.uid,p.scores[y]=_})}),a){let f=t.stock.slice();for(let m of[0,2,1,0,1,2])f[m]++;for(let m of t.individuals)f[m.kind]--;Nt(f.reduce((m,x)=>m+Math.max(x,0),0)<1e5,"\u5E93\u5B58\u5F02\u5E38"),f.forEach((m,x)=>{for(let g=0;g<m;g++){for(;l.has(c);)c++;t.individuals.push({uid:c++,kind:x,score:t.heldScores?.[x]?.[g]??0,source:"\u65E7\u6863\u8FC1\u5165"})}})}t.wide=!0;for(let[f,m]of Object.entries(t.rooms??{})){Nt(Ot(+f,Xi(t.rank)-1)&&m&&Array.isArray(m.items)&&m.tiles,"\u88C5\u4FEE\u8BB0\u5F55\u5F02\u5E38"),Nt(Ot(m.base,5)&&Object.entries(m.tiles).every(([x,g])=>Ot(+x,29*(o+1)-1)&&Ot(g,5)),"\u5730\u677F\u8BB0\u5F55\u5F02\u5E38"),m.owned&&Nt(Array.isArray(m.owned.floors)&&m.owned.floors.every(x=>Ot(x,5))&&Array.isArray(m.owned.counts)&&m.owned.counts.every(x=>Ot(x)),"\u672C\u5385\u5BB6\u5177\u5E93\u5B58\u5F02\u5E38");for(let x of m.items)Nt(Ot(x.kind,8)&&Ot(x.col,28)&&Ot(x.row,o),"\u5BB6\u5177\u8D8A\u754C");for(let x of Jf(m.items,o)){let g=+f*2e3+x;Nt(!d.has(g),"\u5BB6\u5177\u91CD\u53E0\u6216\u8D8A\u754C"),d.add(g)}}return{save:t,notes:s,count:h.size,reserve:t.individuals.length-h.size}}function A2(n){return 108+n%5*21}function C2(n,e,t){return{id:n,x:e,z:t,phase:"queue",age:0,look:0,cell:-1,path:[],target:null,angle:-Math.PI/2,distance:0,pace:0,sideX:0,sideZ:0,visited:[],rested:!1}}var R2=()=>({sold:0,revenue:0,base:0,premium:0,decor:0,photos:0,rests:0,departed:0});function ou(){return{serial:0,lastSale:0,day:"",daily:R2(),time:0,arrival:0,people:[],rooms:{},flash:0,amount:0}}var _o=n=>n.phase==="queue"||n.phase==="pay",vs=1/60;function yo(n,e){n.phase=e,n.age=0}function su(n,e){let t=e-n.angle;n.angle+=Math.atan2(Math.sin(t),Math.cos(t))*.155}function iu(n,e,t=!1){let i=e.x-n.x,s=e.z-n.z,r=Math.hypot(i,s);if(r<.001)return!0;su(n,Math.atan2(i,s));let o=1.32+n.id%4*.106,a=Math.min(r,vs*o*Math.min(1,n.pace+.086,t?1:Math.sqrt(r*3.6)));return n.x+=a*i/r,n.z+=a*s/r,n.distance+=a,n.pace+=(a/vs/o-n.pace)*.47,r<=a}var ru=class{constructor(e,t,i=!1){this.save=e;this.state=t;this.sample=i;if(this.rep=new Ta(e),this.floor=bi(e,i),!t.serial){let s=this.floor.front;for(let r=0;r<3;r++)t.people.push(C2(++t.serial,-1.46+r*.94,s+1.41));t.arrival=2}}save;state;sample;rep;floor;rebuild(){this.floor=bi(this.save,this.sample),this.rep.refresh(),this.rep.refreshDecor()}remainder=0;get count(){return this.state.people.filter(e=>!_o(e)&&e.phase!=="out").length}advance(e,t){let i=this.state;for(t!==i.day&&(i.day=t,i.daily=R2()),this.remainder+=e;this.remainder+1e-9>=vs;)this.remainder-=vs,this.tick()}sale(e){let t=this.state,i=this.rep,s=t.daily;e.id>t.lastSale&&(t.lastSale=e.id,t.amount=i.price,t.flash=1.32,s.sold++,s.revenue+=i.price,s.base+=i.base,s.premium+=i.premium,s.decor+=i.decor.fee,this.save.coins+=i.price,this.save.tickets++,this.save.premium+=i.premium,this.save.decorIncome+=i.decorExtra),yo(e,"enter")}next(e){let{stops:t,seats:i,route:s,exit:r}=this.floor,o=u=>!this.state.people.some(f=>f!==e&&f.target?.cell===u.cell),a=t.filter(u=>o(u)&&!e.visited.includes(u.index)),l=u=>(e.id*137+u.cell*43)%101+Math.min(65,this.rep.power(u.index));a.sort((u,f)=>l(f)-l(u));let c;e.visited.length&&!e.rested&&e.distance*35>=A2(e.id)&&(c=i.filter(o).sort((u,f)=>Math.abs(u.cell-e.cell)-Math.abs(f.cell-e.cell))[0]),!c&&e.visited.length<2+e.id%2&&(c=a[0]),e.target=c??null;let h=new Set(this.state.people.flatMap(u=>u!==e&&u.target?[u.target.cell]:[])),d=c?.cell??r;e.path=s(e.cell,d,h)??s(e.cell,d)??[],yo(e,c?"walk":"leave")}tick(){let e=this.state,{front:t,entrance:i}=this.floor;e.time+=vs,e.flash=Math.max(0,e.flash-vs),this.rep.tick(vs);let s=e.people.filter(_o);if((e.arrival-=vs)<=0&&s.length<4&&e.people.length<13+Math.ceil(this.rep.value*.09)+this.floor.last-10){let r=C2(++e.serial,2.5,t+1.41);e.people.push(r),s.push(r),e.arrival=e1(this.save.wing??0,this.floor.stops.length>3)/this.rep.flow}for(let r of e.people){r.age+=vs;let o=r.distance;switch(r.phase){case"queue":{let c=s.indexOf(r);iu(r,{x:-1.46+c*.94,z:t+1.41})&&c===0&&yo(r,"pay");break}case"pay":su(r,-Math.PI/2),r.age>=1.65/this.rep.flow&&this.sale(r);break;case"enter":iu(r,Ar(i))&&(r.cell=i,this.next(r));break;case"leave":case"walk":r.path.length?iu(r,Ar(r.path[0]),r.path.length>1)&&(r.cell=r.path.shift()):r.target?r.target.seat?(this.save.rests++,e.daily.rests++,r.rested=!0,yo(r,"rest")):(r.visited.push(r.target.index),yo(r,"watch")):yo(r,"out");break;case"watch":su(r,r.target.angle),r.age>2+r.id%3*.54&&((r.id+r.visited.length)%3||this.rep.power(r.target.index)?yo(r,"photo"):this.next(r));break;case"photo":r.age>=.68&&r.age<.68+vs&&(e.daily.photos++,this.save.photos++,this.rep.photo(r.target.index)),r.age>1.5&&this.next(r);break;case"rest":su(r,r.target.angle),r.age>=4.2&&this.next(r);break;case"out":iu(r,{x:3.66,z:t+2.86})&&(e.daily.departed++,r.cell=-2);break}o===r.distance&&(r.pace*=.78),r.look=(r.look??0)*.92+(r.phase==="watch"||r.phase==="photo"?.08:0);let a=0,l=0;if(r.pace>.1&&!_o(r))for(let c of e.people){if(c===r)continue;let h=r.x-c.x,d=r.z-c.z,u=Math.hypot(h,d);if(u>1.23)continue;let f=Math.sin(r.angle),m=Math.cos(r.angle),x=h*m-d*f,g=Math.max(0,1-Math.abs(x)/.65)*Math.min(1,(1.23-u)*1.65);a+=m*g,l-=f*g}r.sideX+=.14*(.24*Math.tanh(a*1.6)-r.sideX),r.sideZ+=.14*(.24*Math.tanh(l*1.6)-r.sideZ)}e.people=e.people.filter(r=>r.cell!==-2)}};function P2(){let{save:n}=nu(JSON.stringify({rank:1,wide:!0,catalogSize:48,coins:520,stock:Array(192).fill(0),tanks:[{col:5,row:6,level:1},{col:23,row:6,level:3}],exhibits:[{residents:[0,1,0,1,0],scores:[870,630,0,0,0]},{residents:[33,33,33,33,33],scores:[940,0,0,0,0]}]}),!0);return n.individuals=n.individuals?.slice(0,10),{format:"sea3d-1",save:n,sample:!0,shift:ou()}}function I2(n){let e=nu(n);for(let t=0;t<Xi(e.save.rank);t++)bi({...e.save,wing:t},!1);return{...e,record:{format:"sea3d-1",save:e.save,shift:ou(),sample:!1}}}function nc(n){let e=JSON.parse(n);if(e?.format!=="sea3d-1"||typeof e.sample!="boolean")throw Error("3D \u5B58\u6863\u7248\u672C\u4E0D\u517C\u5BB9");let{save:t}=nu(JSON.stringify(e.save),e.sample),i=e.shift;if(!i||!Array.isArray(i.people)||!i.rooms||!i.daily||!Number.isSafeInteger(i.serial)||!Number.isSafeInteger(i.lastSale)||!Number.isFinite(i.time)||i.lastSale>i.serial)throw Error("\u8425\u4E1A\u6570\u636E\u635F\u574F");if(![i.time,i.arrival,i.amount,i.flash].every(Number.isFinite)||!Object.keys(ou().daily).every(s=>Number.isSafeInteger(i.daily[s]))||!Object.values(i.rooms).every(Array.isArray))throw Error("\u8425\u4E1A\u7EDF\u8BA1\u5F02\u5E38");if(e.sample&&(t.tanks.length!==2||t.rank!==1))throw Error("\u793A\u4F8B\u9986\u5E03\u5C40\u5F02\u5E38");for(let s=0;s<Xi(t.rank);s++)bi({...t,wing:s},e.sample);for(let s of[...i.people,...Object.values(i.rooms).flat()])if(s.sideX??=0,s.sideZ??=0,![s.sideX,s.sideZ,s.x,s.z,s.id,s.age,s.angle,s.distance].every(Number.isFinite)||!Array.isArray(s.path)||!Array.isArray(s.visited)||!["queue","pay","watch","photo","rest","walk","leave","out","enter"].includes(s.phase)||["watch","photo","rest"].includes(s.phase)&&!s.target)throw Error("\u6E38\u5BA2\u8BB0\u5F55\u65E0\u6548");return{...e,save:t}}var Rr="seabreeze-3d-v1",L2=()=>localStorage.getItem("seabreeze-v1"),au=class{record=P2();error="";previous=null;invalid=!1;get readOnly(){return this.invalid}constructor(){try{this.previous=localStorage.getItem(Rr),this.previous&&(this.record=nc(this.previous))}catch{this.invalid=!0,this.error="\u65E0\u6CD5\u8BFB\u53D6 3D \u8FDB\u5EA6\uFF0C\u5F53\u524D\u4E3A\u793A\u4F8B\u9884\u89C8\u3002\u53EF\u5C1D\u8BD5\u6062\u590D\u5907\u4EFD\u3002"}}backup(){let e=localStorage.getItem(Rr+".bak");if(!e)throw Error("\u8FD8\u6CA1\u6709\u53EF\u6062\u590D\u7684\u5907\u4EFD");return nc(e)}alternate(){let e=localStorage.getItem(Rr+(this.record.sample?".mine":".demo"));if(e)return nc(e);if(!this.record.sample)return P2();throw Error("\u8BF7\u5148\u5BFC\u5165\u4F60\u7684\u9986\u85CF")}write(e=this.record){try{if(this.invalid&&e===this.record)return!1;if(localStorage.getItem(Rr)!==this.previous)throw Error("\u5176\u4ED6\u9875\u9762\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u7EE7\u7EED");let t=JSON.stringify(e);return t!==this.previous&&(this.previous&&!this.invalid&&(e!==this.record&&this.record.sample!==e.sample&&localStorage.setItem(Rr+(this.record.sample?".demo":".mine"),JSON.stringify(this.record)),(e!==this.record||!localStorage.getItem(Rr+".bak"))&&localStorage.setItem(Rr+".bak",e===this.record?this.previous:JSON.stringify(this.record))),localStorage.setItem(Rr,t),this.previous=t),this.invalid=!1,this.error="",this.record=e,!0}catch(t){return this.error="\u4FDD\u5B58\u5931\u8D25\uFF0C\u53EF\u91CD\u8BD5\u6216\u5BFC\u51FA\u3002"+String(t),!1}}switchWing(e){let t=structuredClone(this.record),i=t.shift;return i.rooms[t.save.wing]=i.people.filter(s=>!_o(s)),t.save.wing=e,i.people=i.rooms[e]??[],delete i.rooms[e],i.arrival=0,this.write(t)}};function D2(n){let e=document.createElement("a"),t=URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"}));e.href=t,e.download="\u6211\u7684\u6C34\u65CF\u4E16\u754C-3D.json",e.click(),setTimeout(()=>URL.revokeObjectURL(t),5e3)}function Mo({save:n},e,t,i=""){let{col:s,row:r}=n.tanks[e],o=n.fleet.active[e];return{i:e,id:o.id,action:t,revision:n.fleet.revision,choice:i,col:s,row:r,light:o.light,remove:[],add:[]}}function wo(n,e){let t=n.save,i=t.fleet,s=i.active[e.i];if(!s||e.revision!==i.revision||s.id!==e.id||(t.tanks[e.i].wing??0)!==t.wing)throw Error("\u5C55\u4F4D\u5DF2\u6539\u53D8\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9");let r={...s},o=0;switch(e.action){case"upgrade":if(s.level>=5)throw Error("\u5DF2\u8FBE\u5230\u6700\u9AD8\u7B49\u7EA7");o=Uf(s),r.level++;break;case"buy":{let h=e.choice;if(!Gl.includes(h))throw Error("\u672A\u77E5\u89C4\u683C");let d=1,u=new Set([...i.active,...i.stock].map(f=>f.id));for(;u.has("T"+d);)d++;r={id:"T"+d,spec:h,level:1,light:0},o=Yt[h].price;break}case"reuse":{let h=i.stock.find(d=>d.id===e.choice);if(!h)throw Error("\u4ED3\u5E93\u4E2D\u5DF2\u6CA1\u6709\u8FD9\u53E3\u7F38");r={...h};break}case"light":if(s.spec!=="cylinder"||!Number.isInteger(e.light)||!mo[e.light])throw Error("\u706F\u8272\u4E0D\u53EF\u7528");r.light=e.light;break;case"move":case"residents":break;default:throw Error("\u64CD\u4F5C\u65E0\u6548")}let a=Sn(r,t.rank),l=r.id!==s.id,c=Math.max(0,t.exhibits[e.i].residents.length-a);return{before:s,after:r,capacity:a,cost:o,needed:c,swap:l}}function Np(n,e){let t=n.save,{after:i,swap:s}=wo(n,e),r=e.i,o=t.tanks[r];if(!s&&e.action!=="move"&&(e.col!==o.col||e.row!==o.row))throw Error("\u539F\u4F4D\u5347\u7EA7\u4E0D\u80FD\u6539\u53D8\u5730\u5757");let a=t.tanks.slice(),l=t.fleet.active.slice();return a[r]={...o,level:i.level,col:e.col,row:e.row},l[r]=i,bi({...t,tanks:a,fleet:{...t.fleet,active:l}},n.sample)}function Op(n,e){let t=wo(n,e),{i,remove:s,add:r}=e;if(t.cost>n.save.coins)throw Error("\u8FD8\u5DEE "+(t.cost-n.save.coins)+" \u91D1");let o=Np(n,e),a=structuredClone(n),l=a.save,c=l.exhibits[i],h=l.fleet;if(e.action!=="residents"&&(r.length||s.length!==(t.swap?t.needed:0)))throw Error("\u8BF7\u9009\u62E9\u6070\u597D "+t.needed+" \u53EA\u6682\u517B");let d=new Set(l.exhibits.flatMap(g=>g.uids)),u=new Set(s);if(u.size!==s.length||s.some(g=>!c.uids.includes(g)))throw Error("\u6682\u517B\u540D\u5355\u65E0\u6548");for(let g=c.uids.length-1;g>=0;g--)u.has(c.uids[g])&&(c.uids.splice(g,1),c.scores.splice(g,1),c.residents.splice(g,1));for(let g of r){let p=l.individuals.find(b=>b.uid===g);if(!p||d.has(g))throw Error("\u4E2A\u4F53\u4E0D\u5728\u6682\u517B\u7BB1\u4E2D");d.add(g),c.uids.push(g),c.residents.push(p.kind),c.scores.push(p.score)}if((t.swap||r.length)&&c.residents.length>t.capacity)throw Error("\u5BB9\u91CF\u4E0D\u8DB3");t.swap&&(h.stock=h.stock.filter(g=>g.id!==t.after.id),h.stock.push({...t.before})),e.action==="upgrade"&&(h.upgradeXP+=12),l.coins-=t.cost,h.revision++,h.active[i]=t.after,l.tankIds[i]=t.after.id;let f=l.tanks[i],m=f.col!==e.col||f.row!==e.row||t.swap;if(Object.assign(f,{col:e.col,row:e.row,level:t.after.level}),m||e.action==="residents"){let g=bi(l,a.sample);for(let p of a.shift.people){if(p.cell<0||p.phase==="out")continue;let b=!g.route(g.entrance,p.cell);b&&(p.cell=g.entrance,Object.assign(p,Ar(p.cell)));let y=p.target?.index===i;if(y){let v=g.stops.filter(S=>S.index===i&&!a.shift.people.some(E=>E!==p&&E.target?.cell===S.cell)),_=v.find(S=>S.cell===p.target?.cell);if(p.target=_??v[0]??null,_&&!b&&!p.path.some(S=>o.blocked.has(S)))continue}(b||y||p.path.some(v=>o.blocked.has(v)))&&(p.phase=p.target?"walk":"leave",p.age=0,p.path=g.route(p.cell,p.target?.cell??g.exit),Object.assign(p,Ar(p.cell)))}}let x=new Ta(l);return x.refresh(),{...t,next:a,ticket:x.price}}function k2(n,e){let t=n.record,i=Op(t,e);if(!n.write(i.next))throw Error(n.error||"\u4FDD\u5B58\u5931\u8D25");return Object.assign(t.save,i.next.save),Object.assign(t.shift,i.next.shift),n.record=t,i}var Bp=n=>Yt[n.spec].name+"  Lv."+n.level;function U2(n,e,t,i){let{button:s,line:r,tank:o}=i,a=e.save,l=null;function c(b){i.show(b,"work"),l=null}function h(b){let y=mn(b);return b.id+" \xB7 "+Bp(b)+`
`+y.cols+"\xD7"+y.rows+" \u683C   /   \u5BB9\u91CF "+Sn(b,a.rank)+(b.spec==="cylinder"?"   /   "+mo[b.light]:"")}function d(b,y,v){let _=a.individuals.find(M=>M.uid===b),S=s("#"+b+"  "+ot[_.kind]+`
`+yn(_.kind)+" \xB7 "+_.score+" \u5206",v);S.className="pick",S.setAttribute("aria-pressed",String(y));let E=document.createElement("canvas");E.width=104,E.height=76;let T=new It(_.kind,0,0,1);return T.size=1,T.beat=0,wn(E.getContext("2d"),T,52,38,1.45),S.prepend(E),S}function u(b){let y=wo(n.record,b),{before:v,after:_,cost:S,capacity:E}=y,T=b.i;c(b.action==="upgrade"?"\u5347\u7EA7\u9884\u89C8":"\u786E\u8BA4\u53D8\u66F4");let M=Sn(v,a.rank);if(r(Hl[_.level-1]+"   Lv."+_.level,"tierName"),r(Yt[_.spec].name+"   \xB7   "+_.id+"   /   \u5BB9\u91CF "+M+" \u2192 "+E,"highlight"),b.action==="upgrade"){let F=r("","stepRow");Yt[_.spec].capacity.forEach((L,N)=>{let z=document.createElement("span");z.innerText="Lv."+(N+1)+`
`+Sn({..._,level:N+1},a.rank)+" \u53EA",N+1===_.level&&(z.className="next"),F.append(z)});let k=!1,O=s("\u67E5\u770B\u539F\u7F38",()=>{k=!k,t.focus(T,k?void 0:_),O.innerText=k?"\u67E5\u770B\u5347\u7EA7\u540E":"\u67E5\u770B\u539F\u7F38"})}else y.swap&&r(v.id+" "+Bp(v)+" \u5C06\u4F5C\u4E3A\u7A7A\u7F38\u5165\u5E93");b.action==="light"&&r("\u706F\u8272   "+mo[_.light]);let w=a.coins-S,A;try{A=Op(n.record,b)}catch(F){r(F.message,"warning")}if(r((S?S+" \u91D1":"\u514D\u8D39")+"   \xB7   \u4F59\u989D "+a.coins+(w>=0?" \u2192 "+w:""),"sum"),t.focus(T,_,A?.next.save.exhibits[T].residents),A){let F=A.next.save.exhibits[T].residents.length;r("\u5728\u5C55 "+F+" \u53EA  \xB7  \u9020\u666F\u4FDD\u7559 "+a.exhibits[T].decor.length+` \u4EF6
\u7968\u4EF7 `+e.rep.price+" \u2192 "+A.ticket+" \u91D1"+(b.action==="upgrade"?"   \xB7   \u6210\u957F +12 XP":""))}b.remove.length&&r("\u8F6C\u5165\u6682\u517B   #"+b.remove.join("\u3001#")),b.add.length&&r("\u8F6C\u5165\u5C55\u7F38   #"+b.add.join("\u3001#")),l={...b,cost:S,capacity:E,valid:!!A};let P=!1,I=s(b.action==="upgrade"?"\u786E\u8BA4\u5347\u7EA7":"\u786E\u8BA4\u53D8\u66F4",()=>{if(P||!A)return;let F=k2(n,b);P=!0,c(b.action==="upgrade"?"\u5347\u7EA7\u6210\u529F":"\u5E03\u7F6E\u5B8C\u6210"),t.rebuild(T,b.action==="upgrade"||y.swap),r("\u2726  "+Hl[_.level-1]+"  \u2726","tierName prize"),r(Bp(_)+" \xB7 "+_.id,"highlight"),r("\u5BB9\u91CF "+M+" \u2192 "+E+" \u53EA","sum prize"),y.swap&&r(v.id+" \u5DF2\u5165\u5E93 \xB7 \u53EF\u514D\u8D39\u590D\u7528"),r("\u5269\u4F59 "+a.coins+" \u91D1   \xB7   \u95E8\u7968 "+F.ticket+" \u91D1"),s("\u5B8C\u6210",()=>o(T),!0),_.level<5?s("\u7EE7\u7EED\u5347\u7EA7",()=>u(Mo(n.record,T,"upgrade"))):r("\u5DF2\u8FBE\u5230\u6700\u9AD8\u7B49\u7EA7","highlight")},!0);I.disabled=!A,(y.swap||b.action==="move")&&s("\u91CD\u65B0\u6446\u653E",()=>m(b)),s("\u53D6\u6D88",()=>o(T))}function f(b){let y=wo(n.record,b),v=b.i,_=b.action==="residents",S=a.exhibits[v].uids;c(_?"\u8C03\u6574\u5C45\u6C11":"\u9009\u62E9\u6682\u517B\u4E2A\u4F53"),t.focus(v,y.after);let E=r("","highlight"),T=s("\u6838\u5BF9\u540D\u5355",()=>u(b),!0);s("\u53D6\u6D88",()=>o(v));let M=()=>{let A=S.length-b.remove.length+b.add.length;E.innerText=_?"\u5728\u5C55 "+A+" / "+y.capacity+"   \xB7   \u9009\u4E2D\u540E\u79FB\u5230\u53E6\u4E00\u4FA7":"\u8FD8\u9700\u9009\u62E9 "+(y.needed-b.remove.length)+" \u53EA\u8F6C\u5165\u6682\u517B\u7BB1",T.disabled=_?A>y.capacity||!(b.add.length+b.remove.length):b.remove.length!==y.needed};function w(A,P){for(let I of A){let F=d(I,P.includes(I),()=>{let k=P.indexOf(I);k>=0?P.splice(k,1):(_||P.length<y.needed)&&P.push(I),F.setAttribute("aria-pressed",String(P.includes(I))),M()})}}if(r("\u5728\u5C55 \xB7 \u52FE\u9009\u8F6C\u5165\u6682\u517B\u7BB1"),w(S,b.remove),_){let A=new Set(a.exhibits.flatMap(I=>I.uids)),P=a.individuals.filter(I=>!A.has(I.uid)).map(I=>I.uid);r("\u6682\u517B\u7BB1 \xB7 "+P.length+" \u53EA"),w(P,b.add)}M()}function m(b){let{after:y,needed:v,swap:_,cost:S}=wo(n.record,b),E=b.i;c("\u6446\u653E\u5C55\u7F38"),r(h(y),"highlight"),r("\u70B9\u6309\u6216\u62D6\u52A8\u5B9A\u4F4D\uFF0C\u9EC4\u8272\u4E3A\u89C2\u8D4F\u70B9\u3002");let T=r(""),M=!1;function w(P,I){if(M&&P===b.col&&I===b.row)return;M=!0,b.col=P,b.row=I;let F=Er({...a.tanks[E],col:P,row:I},y,E),k="";try{Np(n.record,b)}catch(O){k=O.message}T.className=k?"warning":"highlight",T.innerText=k||"\u53EF\u653E\u7F6E   \xB7   \u7B2C "+(P+1)+" \u5217\uFF0C\u7B2C "+(I+1)+" \u884C",t.draw(F,!k),A.disabled=!!k,l={...b,cost:S,valid:!k,error:k}}for(let[P,I,F]of[["\u2190",-1,0],["\u2191",0,-1],["\u2193",0,1],["\u2192",1,0]])s(P,()=>w(b.col+I,b.row+F));r((S?"\u8D2D\u7F6E "+S+" \u91D1":"\u514D\u8D39")+(v&&_?"   \xB7   \u9700\u6682\u517B "+v+" \u53EA":""));let A=s(v&&_?"\u9009\u62E9\u6682\u517B":"\u4E0B\u4E00\u6B65",()=>v&&_?f(b):u(b),!0);_&&s("\u91CD\u9009",()=>x(E)),s("\u53D6\u6D88",()=>o(E)),t.place(E,w),w(b.col,b.row)}function x(b){c("\u66FF\u6362\u5C55\u7F38"),t.focus(b),r("\u5C55\u7F38\u4ED3\u5E93   \xB7   "+a.fleet.stock.length+" \u53E3","highlight"),a.fleet.stock.length||r("\u65E7\u7F38\u4F1A\u81EA\u52A8\u5165\u5E93\uFF0C\u518D\u6B21\u4F7F\u7528\u514D\u8D39\u3002");function y(v,_){let S=Yt[v.spec],E=a.fleet.stock.filter(A=>A.spec===v.spec).length,T=_?S.name+"   "+S.price+` \u91D1
`+S.cols+"\xD7"+S.rows+" \u683C   Lv.1 \xB7 "+Sn(v,a.rank)+" \u53EA"+(E?"   \u5E93\u5B58 "+E:""):h(v)+"  \xB7  \u514D\u8D39",M=s(T,()=>{let A=Mo(n.record,b,_?"buy":"reuse",_?v.spec:v.id);c("\u89C4\u683C\u9884\u89C8"),t.focus(b,v),r(h(wo(n.record,A).after),"highlight"),r("\u5BB9\u91CF\u4E0A\u9650   "+S.capacity[4]+" \u53EA   \xB7   "+(_?S.price+" \u91D1":"\u4ED3\u5E93\u590D\u7528\u514D\u8D39"));let P=(_?S.price:0)-a.coins;P>0&&r("\u8FD8\u5DEE "+P+" \u91D1","warning"),E&&_&&r("\u4ED3\u5E93\u5DF2\u6709 "+E+" \u53E3\u540C\u89C4\u683C\u5C55\u7F38\uFF0C\u53EF\u8FD4\u56DE\u514D\u8D39\u9009\u7528\u3002"),s("\u9009\u62E9\u4F4D\u7F6E",()=>m(A),!0).disabled=P>0,s("\u91CD\u9009",()=>x(b)),s("\u53D6\u6D88",()=>o(b))});M.className="pick";let w=document.createElement("span");w.className="mini "+v.spec,w.innerText="L"+v.level,M.prepend(w)}for(let v of a.fleet.stock)y(v,!1);r("\u8D2D\u7F6E\u65B0\u7F38   \xB7   \u4F59\u989D "+a.coins+" \u91D1","highlight");for(let v of Gl)y({spec:v,id:"",level:1,light:0},!0);s("\u8FD4\u56DE",()=>o(b))}function g(b,y){let v={...a.fleet.active[b],level:y};c("\u4E94\u7EA7\u5916\u89C2 \xB7 "+Yt[v.spec].name),t.focus(b,v),r("\u81EA\u7531\u9884\u89C8 \xB7 \u4E0D\u6D88\u8017\u91D1\u5E01","highlight");let _=["\u6696\u6728\u677F\u4E0E\u94C6\u9489\uFF0C\u7425\u73C0\u8272\u5E95\u7802","\u94F6\u8272\u5305\u89D2\u4E0E\u51B0\u84DD\u706F\u5E26","\u78A7\u7389\u5E95\u5EA7\u4E0E\u6447\u66F3\u7684\u6C34\u8349","\u60AC\u6D6E\u91D1\u8FB9\u4E0E\u53CC\u5C42\u6D41\u5149","\u68F1\u9762\u6C34\u6676\u4E0E\u6781\u5149\u6C34\u8272"];for(let S=1;S<=5;S++){let E=s("Lv."+S+"   "+Hl[S-1]+"  \xB7  "+Sn({...v,level:S},a.rank)+` \u53EA
`+_[S-1],()=>g(b,S));E.className="pick grade g"+S,E.setAttribute("aria-pressed",String(y===S))}s("\u8FD4\u56DE\u5C55\u7F38",()=>o(b),!0)}function p(b){let y=a.fleet.active[b];r(Hl[y.level-1]+"   \xB7   "+mn(y).cols+"\xD7"+mn(y).rows+" \u683C","tierName"),s(y.level===5?"\u5DF2\u6EE1\u7EA7":"\u5347\u7EA7 \xB7 "+Uf(y)+" \u91D1",()=>u(Mo(n.record,b,"upgrade")),!0).disabled=y.level===5,s("\u66FF\u6362\u5C55\u7F38",()=>x(b)),s("\u4E94\u7EA7\u9884\u89C8",()=>g(b,y.level)),s("\u79FB\u52A8",()=>m(Mo(n.record,b,"move"))),s("\u8C03\u6574\u5C45\u6C11",()=>f(Mo(n.record,b,"residents"))),y.spec==="cylinder"&&s("\u706F\u8272 \xB7 "+mo[y.light],()=>{let v=Mo(n.record,b,"light");v.light=(y.light+1)%3,u(v)})}return{menu:p,preview:()=>l}}var lu=n=>n===0?2:n===1?3:n===24?4:n===33?5:0;function F2(n){let e=document.createElement("canvas");e.width=176,e.height=144;let t=e.getContext("2d"),i=new Hr(e);i.colorSpace=En,i.magFilter=kn,i.minFilter=An,i.generateMipmaps=!1;let s=new tt(new tn,new Gn({map:i,transparent:!0,depthWrite:!1,side:nn})),r=-1/0;return s.onBeforeRender=(o,a,l)=>{let c=s.userData.swimmer;if(!c)return;let h=l.matrixWorld.elements,d=Math.cos(n.rotation.y)*h[10]+Math.sin(n.rotation.y)*h[8];s.scale.set(d<0?-1.34:1.34,1.096,1),s.quaternion.copy(n.quaternion).invert().multiply(l.quaternion),s.updateMatrixWorld();let u=l.projectionMatrix.elements[5]>.2?1/60:1/24;c.clock-r<u-1e-4||(r=c.clock,t.clearRect(0,0,176,144),t.save(),wn(t,c,88,72,2.04),t.restore(),i.needsUpdate=!0)},s.renderOrder=2,s.layers.set(1),n.add(s),s}var Jn=n=>document.getElementById(n);function N2(n,e,t,i,s,r){let o=e.save,a=e.state,l=Jn("panel"),c=Jn("content"),h=document.querySelector("main"),{focus:d,solo:u}=t,f=U2(n,e,t,{show:b,line:v,button:_,tank:A}),m=o.wing??0,x="",g=-1,p="";function b(k,O){h.classList.remove("hide"),(x==="tank"||x==="work")&&O!=="tank"&&O!=="work"&&(u(g,-1),d(null)),x=O,l.hidden=!1,Jn("title").textContent=k,c.replaceChildren(),c.scrollTop=0}function y(){(x==="tank"||x==="work")&&(u(g,-1),d(null)),x="",l.hidden=!0,c.replaceChildren()}function v(k,O=""){let L=document.createElement("div");return L.className=O,L.innerText=k,c.append(L),L}function _(k,O,L=!1){let N=document.createElement("button");return N.innerText=k,N.className=L?"gold":"",N.onclick=()=>{try{O()}catch(z){S(String(z))}},c.append(N),N}function S(k){let O=v(k,"warning");c.prepend(O),c.scrollTop=0}function E(k){n.write(k)?location.reload():S(n.error)}function T(k,O=[]){b("\u786E\u8BA4\u9986\u85CF\u526F\u672C","confirm");let L=k.save,N=L.exhibits.reduce((z,te)=>z+te.residents.length,0);v("Lv."+L.rank+"   \xB7   "+L.coins+" \u91D1\u5E01","highlight"),v(L.tanks.length+" \u53E3\u5C55\u7F38   /   "+N+" \u53EA\u5728\u5C55   /   "+(L.individuals.length-N)+" \u53EA\u6682\u517B"),v("\u5C06\u66FF\u6362\u5F53\u524D 3D \u8FDB\u5EA6\u5E76\u4FDD\u7559\u4E0A\u6B21\u5FEB\u7167\u3002\u539F\u7248\u4E0D\u53D7\u5F71\u54CD\uFF0C\u4E24\u8FB9\u8FDB\u5EA6\u72EC\u7ACB\u3002"),_("\u786E\u8BA4\u8F7D\u5165",()=>E(k),!0),_("\u53D6\u6D88",y),O.length&&v(O.join(`
`))}function M(k){if(k&&JSON.parse(k)?.format)T(nc(k));else{let O=I2(k);T(O.record,O.notes)}}function w(k=[]){if(b("\u6211\u7684\u6C34\u65CF\u9986","library"),v((e.sample?"\u793A\u4F8B\u9986":"\u72EC\u7ACB\u9986\u85CF")+"   \xB7   "+o.tanks.length+" \u7F38   \xB7   "+o.individuals.length+" \u53EA","highlight"),k.length){v("\u6682\u517B\u7BB1 \xB7 \u65B0\u4F19\u4F34","highlight");for(let z of k){let te=o.individuals.find(me=>me.uid===z);v("#"+z+"\u3000"+ot[te.kind]+" \xB7 "+yn(te.kind))}v("\u9009\u62E9\u5C55\u7F38\uFF0C\u70B9\u300C\u8C03\u6574\u5C45\u6C11\u300D\u5C06\u65B0\u4F19\u4F34\u63A5\u56DE\u3002");for(let z of e.floor.tanks)_("\u524D\u5F80 "+o.tankIds[z.index],()=>A(z.index))}_("\u8BFB\u53D6\u539F\u7248\u526F\u672C",()=>M(L2()),!0),_("\u5BFC\u5165 JSON",()=>Jn("file").click()),v("\u53EA\u8BFB\u5BFC\u5165\uFF0C\u786E\u8BA4\u524D\u53EF\u9884\u89C8\u3002\u4E24\u7248\u8FDB\u5EA6\u72EC\u7ACB\u3002\u82E5\u672A\u627E\u5230\u540C\u6E90\u5B58\u6863\uFF0C\u8BF7\u7528\u539F\u6D4F\u89C8\u5668\u6253\u5F00\u539F\u7248\u5730\u5740\u5E76\u5728\u672B\u5C3E\u52A0 #export-3d\u3002");let O=document.createElement("a");O.href="../index.html#export-3d",O.target="_blank",O.rel="noopener",O.innerText="\u6253\u5F00\u539F\u7248\u53EA\u8BFB\u5BFC\u51FA\u9875 \u2197",c.append(O),v("3D \u5B58\u6863","highlight"),_("\u5BFC\u51FA\u8FDB\u5EA6",()=>D2(n.record)),_("\u6062\u590D\u5907\u4EFD",()=>T(n.backup())),_(e.sample?"\u7EE7\u7EED\u6211\u7684\u9986":"\u4F53\u9A8C\u793A\u4F8B\u9986",()=>E(n.alternate())),n.error&&(S(n.error),_("\u91CD\u8BD5\u4FDD\u5B58",()=>{n.write()?y():S(n.error)})),v("\u5C55\u5385\u4E0E\u9986\u85CF","highlight");for(let z=0;z<Xi(o.rank);z++){let te=z;_(pi[te].name,()=>{if(te===m)return w();n.switchWing(te)?location.reload():S(n.error)},z===m)}for(let z of e.floor.tanks)_(o.tankIds[z.index]+"  \xB7  "+o.exhibits[z.index].residents.length+" \u53EA",()=>A(z.index));let L=new Set(o.exhibits.flatMap(z=>z.uids)),N=o.individuals.filter(z=>!L.has(z.uid));v("\u6682\u517B\u7BB1   \xB7   "+N.length+" \u53EA","highlight");for(let z of N)v("#"+z.uid+"  "+ot[z.kind]+"  "+z.score+" \u5206")}function A(k){if(k<0){b("\u9CB8\u9CA8\u5168\u666F\u7F38","feature"),v("\u516C\u5171\u5C55\u666F \xB7 \u4E0D\u5360\u7528\u9986\u85CF\u540D\u989D"),_("\u4E92\u52A8\u6295\u5582",()=>s(k),!0),_("\u6F5C\u5165\u73CA\u745A\u6D45\u6E7E",()=>r(1),!0);return}g=k,b(o.tankIds[k]+"   "+Yt[o.fleet.active[k].spec].name+"   Lv."+o.tanks[k].level,"tank"),d(k),u(k,-1),f.menu(k),_("\u4E92\u52A8\u6295\u5582",()=>s(k),!0),_("\u7F38\u5185\u9020\u666F",()=>i(k));let O=o.exhibits[k];v("\u5C45\u6C11 "+O.residents.length+" / "+Sn(o.fleet.active[k],o.rank)+"     \u9020\u666F "+O.decor.length+" \u4EF6","highlight"),O.residents.length||v("\u8FD9\u53E3\u5C55\u7F38\u6682\u65F6\u6CA1\u6709\u5C45\u6C11\u3002"),O.residents.length&&v("\u70B9\u9009\u4E2A\u4F53\u72EC\u8D4F\uFF0C\u518D\u70B9\u4E00\u6B21\u6062\u590D\u7FA4\u6E38"),O.residents.forEach((L,N)=>{let z=document.createElement("button");z.className="resident",c.append(z),z.innerText=ot[L]+"   #"+O.uids[N]+`
`+yn(L)+"  \xB7  "+O.scores[N]+" \u5206"+(lu(L)?"":"  \xB7  \u50CF\u7D20\u9884\u89C8"),z.setAttribute("aria-pressed","false"),z.onclick=()=>{let te=z.getAttribute("aria-pressed")!=="true";c.querySelectorAll(".resident").forEach(me=>me.setAttribute("aria-pressed","false")),z.setAttribute("aria-pressed",String(te)),u(k,te?N:-1)},z.style.borderLeftColor=un[Xt(L)]}),e.sample&&_("\u6F5C\u5165\u73CA\u745A\u6D45\u6E7E",()=>r(k===0?2:5),!0),_("\u8FD4\u56DE\u5C55\u5385",y,!0),_("\u5168\u90E8\u5C55\u7F38",()=>w())}function P(){b("\u4ECA\u65E5\u8425\u4E1A","report");let k=a.daily,O=e.rep;v(a.day+"   \xB7   \u5168\u9986\u95E8\u7968","highlight"),v("\u5165\u9986 "+k.sold+" \u4EBA   \xB7   \u6536\u5165 "+k.revenue+" \u91D1","sum"),v("\u57FA\u7840 "+k.base+"   +   \u4EBA\u6C14 "+k.premium+"   +   \u88C5\u4FEE "+k.decor),v("\u62CD\u7167 "+k.photos+" \u6B21    \u4F11\u606F "+k.rests+" \u6B21    \u79BB\u9986 "+k.departed+" \u4EBA"),v("\u5F53\u524D\u7968\u4EF7 "+O.price+" \u91D1 / \u4EBA","highlight"),v("\u57FA\u7840 "+O.base+"   +   \u4EBA\u6C14 "+O.premium+"   +   \u88C5\u4FEE "+O.decor.fee),v("\u4EBA\u6C14 "+O.value+" / 100   \xB7   \u6392\u961F "+a.people.filter(_o).length+" \u4EBA"),v("\u5C55\u7F38\u6210\u957F "+o.fleet.upgradeXP+" XP   \xB7   \u4ED3\u5E93 "+o.fleet.stock.length+" \u53E3","highlight"),v("\u4EC5\u7ED3\u7B97\u5F53\u524D\u5C55\u5385\u5728\u7EBF\u95E8\u7968\u3002\u67E5\u770B\u62A5\u8868\u65F6\u6682\u505C\u8425\u4E1A\u3002"),_("\u8FD4\u56DE\u8425\u4E1A",y,!0)}Jn("close").onclick=y,Jn("library").onclick=()=>w(),Jn("report").onclick=P,Jn("warning").onclick=()=>w();let I=0;c.addEventListener("touchstart",k=>{I=k.touches[0].clientX}),c.addEventListener("touchmove",k=>{if(innerWidth<innerHeight){let O=k.touches[0].clientX;c.scrollTop+=O-I,I=O}});let F=Jn("file");return F.onchange=async()=>{let k=F.files?.[0];if(F.value="",!!k)try{if(k.size>8*1024*1024)throw Error("\u6587\u4EF6\u8FC7\u5927");M(await k.text())}catch(O){S(String(O))}},Jn("name").textContent=(e.sample?"\u793A\u4F8B\u9986":pi[m].name)+" Lv."+o.rank,{close:y,library:w,tank:A,preview:()=>x==="work"?f.preview():null,get selected(){return x==="tank"?g:null},get open(){return!!x},get frozen(){return!!x&&x!=="tank"},update(){let k=o.coins+" \u91D1  \xB7  "+e.count+" \u4EBA\u5728\u9986";p!==k&&(p=k,Jn("stats").textContent=k),Jn("warning").hidden=!n.error,Jn("gain").style.opacity=String(Math.min(1,a.flash*3)),Jn("gain").style.transform="translateY("+(-1.5+a.flash)+"em)",a.flash>0&&(Jn("gain").textContent="\u95E8\u7968 +"+a.amount)}}}var zp=[15750469,5495242,16756277,16222381,7180799,16774105,9655477],mw=[3744570,6568497,16297810,2105656,11161649];function Vp(n){let e=new ni,t=zp[n%7],i=[16761751,16767662,12481618,16758145][n%4],s=mw[n%5],r=n%2?Rt:4611201,o=1643820,a=e.box.bind(e);a(0,.727,0,.44,.517,.32,t),a(0,.98,0,.24,.115,.24,i),a(0,.58,0,.46,.059,.335,n%2?gn:Rt),n%3===0&&a(0,.532,0,.52,.164,.398,t),a(0,1.267,0,.562,.523,.498,i),a(0,1.52,-.026,.62,.183,.571,s),a(0,1.307,-.197,.59,.36,.22,s);for(let h of[-1,1]){a(h*.119,1.235,.255,.059,.093,.028,o),a(h*.13,1.26,.274,.022,.026,.012,gn),a(h*.178,1.158,.252,.088,.039,.011,16025714),a(h*.287,1.35,0,.067,.225,.45,s),a(h*.284,1.206,-.025,.076,.12,.116,i);let d=h===1?4:5,u=h===1?6:7;a(h*.124,.308,0,.175,.428,.212,r,d),a(h*.124,.094,.039,.199,.161,.309,n%2?7222336:o,d),a(h*.124,.042,.039,.204,.069,.315,gn,d),a(h*.289,.848,0,.147,.212,.257,t,u),a(h*.286,.666,.024,.139,.203,.171,i,u),a(h*.154,.832,.172,.052,.267,.031,Rt)}a(0,.765,-.207,.361,.383,.183,Rt),a(0,.721,-.304,.302,.18,.037,zp[(n+2)%7]),a(0,.82,-.332,.086,.056,.025,gn);for(let h=0;h<4;h++)a(.077*h-.172,1.444-h%2*.04,.24,.094,.152,.069,s);n%3===0?(a(0,1.601,0,.661,.162,.602,zp[(n+2)%7]),a(0,1.544,.295,.633,.064,.298,gn),a(0,1.705,0,.113,.052,.117,gn)):n%3===1?(a(0,1.32,-.331,.26,.28,.226,t),a(0,1.12,-.422,.28,.431,.21,s)):a(.161,1.62,0,.239,.111,.398,s),a(0,.67,.232,.29,.156,.125,o,8),a(0,.67,.31,.122,.114,.059,9627115,8);let l=vo.clone();l.uniforms={...vo.uniforms,motion:{value:new Dt}},l.vertexShader=`uniform vec4 motion;
`+vo.vertexShader.replace("vec3 N=",`
 float swing=motion.x,raise=motion.y;
 if(detail.x>=4.&&detail.x<8.){
 bool arm=detail.x>=6.;
 float s=mod(detail.x,2.)>.5?-1.:1.;
 float a=arm?mix(s*swing*.71,-1.91,max(0.,raise)):-s*swing;
 float pivot=arm?.93:.51;
 p.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*(p.yz-vec2(pivot,0.))+vec2(pivot,0.);
 if(arm){p.x*=1.-max(0.,raise)*.38;if(s>0.&&raise<0.)p.z-=raise*.39;}
 else {
 p.y+=.08*abs(swing);
 p.z+=motion.w*min(.31,(.52-position.y)*1.33);
 p.y+=motion.w*.15*(1.-smoothstep(.08,.46,position.y));
 }
 }
 if(detail.x==8.)p.yz+=max(0.,raise)*vec2(.446,.177);
 if(p.y>.99&&detail.x<4.)p.y+=motion.z*p.z;
 vec3 N=`);let c=new tt(e.finish(),l);return c.scale.setScalar(n%5===2?.69:.9+.048*(n%4)),c}var cu=n=>{let e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function gw(n,e){let t=Vp(n),i=qs(0,0,1.35,.99),s=new tt(new tl(.16),new Gn({color:16776424}));return t.add(s),s.position.set(0,1.16,.51),e.add(t,i),{body:t,foot:i,flash:s}}function O2(n,e){let t=new Map;return{update(i){let s=new Set(e.state.people.map(r=>r.id));for(let[r,{body:o,foot:a,flash:l}]of t)s.has(r)||(n.remove(o,a),o.geometry.dispose(),o.material.dispose(),l.geometry.dispose(),l.material.dispose(),t.delete(r));for(let r of e.state.people){t.has(r.id)||t.set(r.id,gw(r.id,n));let{body:o,foot:a,flash:l}=t.get(r.id),c=r.age,h=r.phase==="rest"?cu((c-.17)*1.7)*cu((4.2-c)*1.7):0,d=r.phase==="photo"?cu(c*2.6)*cu((1.5-c)*2.4):0,u=r.phase==="pay"?Math.sin(Math.min(ji,c*3.35)):0,f=r.target?.seat,m=r.distance*8.6/o.scale.x,x=ti(r.x+r.sideX,f?.x??r.x,h),g=ti(r.z+r.sideZ,f?.z??r.z,h),p=.043*r.pace*_e(m)**2+.009*_e(i*3+r.id);o.position.set(x,.018+p+h*(.56-.51*o.scale.x),g),a.position.set(x,.014,g),o.rotation.y=r.angle,o.rotation.z=.031*r.pace*Be(m),o.material.uniforms.motion.value.set(.63*r.pace*_e(m),d-u,.046*_e(i*2+r.id)+.26*(r.look??0),h),l.visible=d>.9&&Math.abs(c-.68)<.094,l.scale.setScalar(Math.max(0,1-Math.abs(c-.68)*10))}}}}function B2(n,e,t){let s=t+1.43;n.add(qs(-3.02,s,3.5,2.42)),e.box(-3.02,.39,s,1.77,.8,1.46,bs);for(let h of[.12,.73])e.box(-3.02,h,s,1.87,.083,1.54,Mt,3);e.box(-3.02,.84,s,1.98,.14,1.57,gn);for(let h of[-1,1])e.box(-3.02-.8,1.52,s+.63*h,.096,1.66,.096,Mt,3),e.box(-3.02+.74,1.52,s+.63*h,.081,1.66,.081,Rt);for(let h=-4;h<=4;h++){let d=h%2?gn:15948102;e.box(-3.02+h*.24,2.25,s,.243,.157,1.94,d),e.box(-3.02+h*.24,2.12,s+.91,.243,.21,.118,d)}let r=Vp(5);r.position.set(-3.02,.35,s),r.rotation.y=1.21,n.add(r),e.box(-3.02,.42,s+.78,1.19,.36,.04,Rt);let o=document.createElement("canvas");o.width=192,o.height=54;let a=o.getContext("2d");a.font="bold 46px Microsoft YaHei,sans-serif",a.textAlign="center",a.fillStyle="#ffe596",a.fillText("\u552E \u7968 \u5904",96,44);let l=new Hr(o);l.colorSpace=En;let c=new tt(new tn(1.16,.33),new Gn({map:l,transparent:!0}));c.position.set(-3.02,.435,s+.81),n.add(c);for(let h=0;h<4;h++){let d=-1.46+.94*h;e.drum(d,.024,s,.246,.024,Rt,0,8),e.drum(d,.041,s,.201,.011,Mt,3,8)}for(let h=0;h<2;h++){let d=h?3.58:2.16;for(let u of[-1,1])e.box(d+u*.12,.036,t+2.32,.2,.044,.15,h?16750953:$i,1);e.box(d,.036,t+2.32+(h?.15:-.15),.16,.044,.167,h?16750953:$i,1)}}function z2(n,e,t,i){let{extra:s,front:r}=t,o=Zi(331),a=new ni;a.box(0,-.39,0,23.1,.76,16.1,Rt),a.box(0,-.17,0,23.18,.09,16.18,Mt,3);let l=Xs(a);l.scale.z=1+s/16,l.position.z=s/2,l.layers.set(1),n.add(l);function c(f,m,x){n.add(qs(f,m,x*3.8,x*3.6)),e.drum(f,.36,m,x,.72,gn,0,10),e.drum(f,.69,m,x+.045,.13,Mt,3,10),e.drum(f,.77,m,x*.85,.05,Rt,0,10),e.drum(f,.15,m,x+.02,.16,bs,0,10);for(let g=0;g<24;g++){let p=g*2.4,b=x*(.69+o()*1.31),y=x*(1.1+o()*1.84);e.grid(2,10,(v,_)=>{let S=(v-.5)*x*.73*_e(_*3.14);return[[f+b*_*Be(p)-S*_e(p),.78+y*_e(_*2.09)+.06*(v===.5?1:0),m+b*_*_e(p)+S*Be(p)],v===0?681819:g%2?3520377:9689455,0,.041*_]})}}function h(f,m,x){e.drum(f,.12,m,.3,.24,Rt,0,8),e.drum(f,x/2,m,.082,x,Mt,3,8);for(let b of[-1,1])e.drum(f,x+.29*b,m,.26,.095,Rt,0,8);e.drum(f,x,m,.215,.53,16768915,1,8),e.oval([f,x+.38,m],[.13,.14,.13],Mt,8,3);for(let b=0;b<4;b++)e.box(f+.16*Be(b*1.57+.78),x,m+.16*_e(b*1.57+.78),.033,.54,.033,Mt,3);let g=new vt({transparent:!0,depthWrite:!1,blending:ss,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*(modelViewMatrix*vec4(0.,0.,0.,1.)+vec4(p*3.6,0.,0.));}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(1.,.52,.14,.48*exp(-dot(p,p)*21.));}"}),p=new tt(new tn,g);p.position.set(f,x,m),p.renderOrder=6,n.add(p)}for(let f of[-1,1]){for(let m=-3;m<4+Math.floor(s/2.3);m++){let x=m*2.3;e.box(11.26*f,.3,x,.32,.6,2.3,bs),e.box(11.26*f,.62,x,.42,.08,2.3,Mt,3),e.box(11.26*f,.51,x,.45,.044,1.7,$i,1)}for(let m of[-6.7,-3.22]){e.box(8.07*f,3.17,m,.87,6.34,.84,Rt);for(let x of[-1,1])e.box(8.07*f,3.17,m+.43*x,.46,5.78,.04,bs),e.box(8.07*f,3.17,m+.47*x,.11,5.63,.05,16768913,1),e.box(8.07*f+.43*x,3.17,m,.06,5.9,.42,Mt,3);for(let x of[.22,.57,5.98,6.25])e.box(8.07*f,x,m,1.09,.15,1.1,Mt,3);e.drum(8.07*f,6.42,m,.49,.18,Rt,0,8),e.oval([8.07*f,6.55,m],[.28,.29,.28],gn,10,1)}c(9.55*f,-3.7,.73),c(8.76*f,-2.96,.51),c(f*9.82,r+1.45,.77),h(4.99*f,r+1.5,2.24),c(8.48*f,r+1.37,.48)}for(let f of t.seats.slice(0,2)){let{x:m,z:x}=f.seat,g=f.angle===0?-1:1;n.add(qs(m,x,3,1.2));for(let p=0;p<4;p++)e.box(m,.53,x+(p-1.5)*.15,2.11,.1,.136,p%2?14251586:16759661);for(let p=0;p<3;p++)e.box(m,.73+p*.16,x+.29*g,2.11,.134,.085,15178068);for(let p of[-1,1])e.box(m+p*.92,.53,x+.26*g,.1,1.06,.106,Rt),e.box(m+p*.92,.25,x-.23*g,.11,.5,.12,Rt),e.box(m+p*.92,.64,x,.1,.1,.61,Mt,3)}B2(n,e,r);let d=new ni;d.box(0,3.02,-7.64,22.75,6.04,.34,Rt);for(let f=-11;f<=11;f++)d.box(f,3.1,-7.46,.87,6.12,.1,bs),d.box(f,6.34,-7.63,.86,.36,.5,2516102),d.box(f,6.32,-7.35,.43,.09,.09,$i,1);d.box(0,6.57,-7.63,23,.12,.57,Mt,3);let u=Xs(d);return n.add(Xs(e),u),u}var{sin:Li,cos:So,exp:V2,abs:xw}=Math,Qi=(n,e,t)=>Math.max(e,Math.min(t,n)),hu=class{constructor(e,t){this.tank=e;this.lanes=t.map((i,s)=>(s+.5)/t.length),this.depth=t.map((i,s)=>.12*So(s*2.41)),this.heading=t.map((i,s)=>So(s*2.41)<0?Math.PI:0),this.speed=t.map((i,s)=>{let r=Ne(i);return(Ht(r)?.21:r===33?.255:.47+ft[r].speed*.004)*(1+.055*Li(s*4.62))*Math.min(1,5/e.w)}),this.fish=t.map((i,s)=>{let r=new It(i,202+146*Li(s*2.41),Ht(Ne(i))?330:176+120*this.lanes[s],1);return r.size=1,r.dir=r.trunk=r.tailFace=r.tipFace=r.face=So(s*2.41)<0?-1:1,cs(Ne(i))&&(r.x=48+308*this.lanes[s]),r.vx=cs(Ne(i))?0:So(s*2.41)*this.speed[s]*146,r.vy=0,r.clock=s*1.67,r})}tank;water=new Af;fish;time=0;lanes;depth;heading;speed;sprinkle(e){return this.water.sprinkle(52+Qi(e,0,1)*301,this.time,this.fish)}report(){return{...this.water.report(this.fish),message:this.water.message}}step(e){for(let t=Math.min(e,24);t>1e-7;t-=1/60)this.tick(Math.min(t,1/60))}tick(e){let t=this.tank,i=Qi(t.w/t.h,.8,2.35);this.time+=e,this.water.step(e,this.time,this.fish,i),this.fish.forEach((s,r)=>{let o=Ne(s.k),a=cs(o),l=Ht(o),c=gr(o),h=this.time,d=h*this.speed[r]+r*2.41+.1*c.coast*Li(h*c.cycle+r),u=this.lanes[r],f=202+145*Li(d),m=l?334+3*Li(r+h):173+121*u+(10+5*c.lift)*Li(d*2+r*.67)+4*Li(h*1.47+r),x=s.feeding!==void 0,g=a?0:s.feeding?.x??Qi((f-s.x)*1.42+145*this.speed[r]*So(d),-122,122),p=l?Qi((m-s.y)*3,-12,12):s.feeding?.y??Qi((m-s.y)*1.45,-68,68),b=1-V2(-e*(x?7:3.2));s.vx+=(g-s.vx)*b,s.vy+=(p-s.vy)*b,s.x=Qi(s.x+e*s.vx,23,381),s.y=Qi(s.y+e*s.vy,112,344),xw(g)>6&&(s.dir=Math.sign(g)),s.clock+=e,s.pose(e),a&&(s.face=s.trunk=s.tailFace=s.tipFace=1);let y=a?.18*Li(r*2.4):x?.088*Li(r*7.36):.144*So(d)+.043*Li(r*5+h*.77),v=0;if(!a)for(let M=0;M<this.fish.length;M++){if(M===r)continue;let w=this.fish[M],A=Math.abs(s.x-w.x)*i*.45+Math.abs(s.y-w.y);A<60&&(v+=(1-A/60)*(r>M?1:-1)*.087)}let _=(Qi(y+v,-.23,.23)-this.depth[r])*(x?3:2.1);this.depth[r]+=_*e;let S=s.vx*t.w/400,T=Math.atan2(-_*t.d,S)-this.heading[r];!a&&Math.hypot(_*t.d,S)>.022&&(this.heading[r]+=Math.atan2(Li(T),So(T))*(1-V2(-e*(4.9+c.turn*.29))))})}point(e,t,i=0){let s=this.tank,r=Qi((e-202.5)/301,-.5,.5),o=Qi((t-77)/433,0,1),a=Math.min(.59,s.w*.212),l=.72+s.h;return{x:s.x+r*(s.w-2*a),y:l-.04-o*(s.h-.18),z:s.z+i*s.d}}position(e){let t=this.tank,i=this.fish[e],s=Ne(i.k),r=this.point(28.35+.86*i.x,122.4+(i.y-135)*1.735,this.depth[e]),o=Math.min(.42,t.h*.195);return r.y=Ht(s)?1.066+.022*Li(this.time+e):Qi(r.y,.88+o,t.h+.72-o),r}};var{sin:ic,cos:Gp}=Math;function bw(n){let t=new Dn(new Float32Array(1080),3),i=new Dn(new Float32Array(360*3),3),s=new ln().setAttribute("position",t).setAttribute("effect",i),r=new Oi(s,new vt({transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 effect;varying vec2 fx;void main(){
 fx=effect.xy;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 gl_PointSize=clamp(effect.z*projectionMatrix[1][1],2.,25.);
 }`,fragmentShader:`varying vec2 fx;
 void main(){
 vec2 q=gl_PointCoord*2.-1.;float r=length(q);
 vec3 c=vec3(1.,.76,.24);float a=fx.y;
 if(fx.x<.5){if(r>.98)discard;c=r>.76?vec3(.72,.21,.015):mix(vec3(1.,.47,.03),vec3(1.,.99,.58),.6-.4*q.y);}
 else if(fx.x<1.5){if(r>1.)discard;c=vec3(.65,1.,1.);a*=r>.63?.96:.28;}
 else if(fx.x<2.5){if(abs(q.x)*abs(q.y)>.1)discard;c=vec3(1.,.88,.52);}
 else{q.y=-q.y;float m=length(q-vec2(sign(q.x)*.38,.28));if(m>.49&&(q.y>0.||abs(q.x)>.85+q.y))discard;c=vec3(1.,.42,.52);}
 gl_FragColor=vec4(c,a);
 }`}));return r.renderOrder=5,r.layers.set(1),r.frustumCulled=!1,n.add(r),o=>{let a=0;function l(h,d,u,f,m,x){a>=360||(t.setXYZ(a,h,d,u),i.setXYZ(a++,f,m,x))}let c=Math.min(2.8,Math.max(.75,o.tank.w/4));for(let h of o.water.food){if(h.age<0)continue;let d=o.point(h.x,h.y,.038*ic(h.seed+h.age));l(d.x,d.y,d.z,0,Math.max(0,Math.min(1,(545-h.y)/50)),c*(15+3*Gp(h.seed)))}for(let h of o.water.effects){let d=h.age,u=Math.max(0,1-d),f=o.point(h.x,h.y);if(h.kind==="surface")for(let m=0;m<32;m++){let x=(.038+Math.sqrt(d)*.49)*Math.min(1,o.tank.d/1.3);l(f.x+x*Gp(m*.19635),o.tank.h+.751,f.z+x*ic(m*.19635),1,u*u,c*6)}else if(h.kind==="bite")for(let m=0;m<7;m++)l(f.x+Gp(m*2.4)*d*.32,f.y+.27*d+ic(m*2.4)*d*.3,f.z+.09,m%2+1,u,c*11*u);else l(f.x,f.y+.21+.47*d,f.z+.15,3,u,c*34)}s.setDrawRange(0,a),t.needsUpdate=i.needsUpdate=!0}}function G2(n,e,t,i){let s=new hu(e,t),r,o=i.map(l=>l.scale.x);function a(l){s.step(l),n.visible&&(s.fish.forEach((c,h)=>{let d=i[h],u=Ne(c.k),f=s.position(h);if(d.position.set(f.x,f.y,f.z),d.material instanceof vt){let m=u===33,x=s.heading[h],g=Math.atan2(-c.vy,Math.abs(c.vx)+27)*.51;d.rotation.set(0,m?s.time*.44:x,m?.12*ic(c.beat*.4):g,"YXZ"),d.material.uniforms.beat.value=c.beat*(m?.74:.65),d.material.uniforms.turn.value=m?0:Math.max(-.71,Math.min(.71,-.43*ic(x)**4+.25*c.turn)),d.scale.setScalar(o[h]*(1+.025*c.chomp))}else d.userData.swimmer=c}),(s.water.food.length||s.water.effects.length)&&(r??=bw(n)),r?.(s))}return{school:s,update:a}}var H2=1056062,vw=13533749,yw=[16760945,8510463,5504973,16768378,11993087];function W2(n,e){let{x:t,z:i,w:s,d:r,h:o,asset:a}=e,l=a.level,c=a.spec==="cylinder",h=o+.72,d=[8733735,3365241,479836,1515341,5330863][l-1],u=[15111756,12245227,15520664,Mt,16771503][l-1],f=c?[15838463,6617087,16766340][a.light]:yw[l-1];function m(y,v,_,S,E=0){c?n.drum(t,y,i,s/2+_,v,S,E,56):n.box(t,y,i,s+_*2,v,r+_*2,S,E)}function x(y,v,_,S,E=0){if(c){let T=s/2+_;n.tube([t,y-v/2,i],[t,y+v/2,i],T,T,S,S,56,E),n.grid(56,1,(M,w)=>[[t+(T-.094*w)*Be(M*ut),y+v/2,i+(T-.094*w)*_e(M*ut)],S,E])}else for(let T of[-1,1])n.box(t,y,i+T*(r/2+_-.047),s+_*2,v,.094,S,E),n.box(t+T*(s/2+_-.047),y,i,.094,v,r+2*_-.18,S,E)}function g(y,v,_,S,E){n.tube([y,v-S,_],[y,v,_],.001,S*.71,E,f,5,3),n.tube([y,v,_],[y,v+S,_],S*.71,.001,f,16777215,5,3)}if(m(.065,.13,.108,l===1?4597303:H2),m(.16,.071,.08,u,3),m(.386,.39,l===4?-.094:.018,d),m(.61,.1,.082,l===1?5383729:H2),m(.688,.061,.111,u,3),m(.76,.083,.025,l===1?11821880:f,l===1?0:9),m(.823,.063,-.018,[12882275,3635097,4241820,3559570,6847181][l-1],2),x(h,.12,.067,d),l===1){for(let y=0;y<3;y++)x(.266+y*.123,.1,.036,[11559217,10045476,13398845][y]);x(h+.087,.062,.085,u)}else x(h-.074,.042,.055,f,9),x(h+.08,.05,.095,u,3),m(.227,.048,.061,f,9);let p=c?16:Math.ceil(s/.64);for(let y=0;y<p;y++)for(let v of c?[1]:[-1,1]){let _=y*ut/p,S=c?_e(_):0,E=c?Be(_):v,T=t+(c?S*(s/2+.04):s*((y+.5)/p-.5)),M=i+E*(r/2+.04);if(l===1){n.box(T,.385,M,.045,.36,.045,6502435);for(let w of[.265,.51])n.oval([T,w,M],[.036,.034,.036],u,6,3);c||n.box(T+.075,.36,M,.16,.015,.02,8206884)}else if(l===2)n.oval([T,.415,M],[.055,.054,.055],u,8,3);else if(l===3)for(let w=-1;w<=1;w++)n.oval([T+.083*w,.398-Math.abs(w)*.04,M],[.045,w?.065:.106,.045],w?4831628:f,7,3);else g(T,.405,M,.122,l===4?vw:7762175),l===5&&(g(T,h+.16,M,y%2?.11:.19,8881661),c||n.box(T,.273,M,.24,.024,.033,f,9))}l>=3&&(x(h+.155,.057,.055,l===3?2266753:d),x(.556,.031,.086,u,3),l===3&&x(.877,.055,-.004,8454114,9)),l>=4&&(x(h+.213,.063,.084,u,3),x(h+.3,.037,.038,f,9),x(.316,.041,.053,u,3),l===5&&x(.495,.034,.063,16756735,9));for(let y=0;y<4;y++){let v=y%2?1:-1,_=y<2?1:-1,S=c?.707:1,E=t+v*(s/2-.018)*S,T=i+_*(r/2-.018)*S;l<=3&&n.box(E,.72+o/2,T,l===1?.104:.061,o,l===1?.104:.061,l===1?6698024:u,3);for(let M of[0,1]){let w=M?h-.086:.91;n.box(E,w,T,.154,.207,.154,u,3),l>=3&&n.box(E,w,T,.168,.069,.168,f,9),l>=4&&(n.box(E,w,T,.22,.083,.22,u,3),g(E,w+(M?-.19:.19),T,l===5?.235:.147,d))}l===5&&g(E,h+.34,T,.235,12028415)}let b=Zi(175+e.index);for(let y=0;y<s*r*13;y++){let v=b()-.5,_=b()-.5;if(c&&v*v+_*_>.24)continue;let S=.009+.034*b()**2;n.oval([t+(s-.18)*v,.855,i+_*(r-.18)],[S*1.24,S*.64,S],[16768929,4166031,16773322,8837580][y%4],4,2)}for(let y=0;y<s*5;y++){let v=(y+.5)/Math.ceil(s*5)-.5,_=t+v*(s-.36),S=i-r*.32*(c?Math.sqrt(1-4*v*v):1);if(n.oval([_,.85,S],[.153,.038+.032*(1+_e(y*4)),.139],y%2?11465420:7321e3,6,2),l>=3)for(let E=0;E<3;E++){let T=.15+.25*(1+_e(y*4+E))*(.5+Math.abs(v));n.grid(1,5,(M,w)=>[[_+(E-1)*.086*w+(M-.5)*.072*_e(w*3.14),.85+w*T,S+.05*E],w>.6?f:1551504,2,.04*w])}}}function X2(n,e){let t=n.focus===5,i=new tt(t?new Wr(.5,.5,1,56):new wi,new vt({uniforms:{...gi,day:Ki,kind:{value:n.focus},tier:{value:n.asset?.level??3},lamp:{value:n.asset?.light??0}},side:e?Ni:Cn,transparent:e,depthWrite:!e,vertexShader:"varying vec3 P,L,N;void main(){L=position;N=normalize(mat3(modelMatrix)*normal);P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}",fragmentShader:Sa+`
 varying vec3 P,L,N;uniform float day,kind,lamp,tier;
 void main(){
 vec3 V=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
 float fres=pow(1.-abs(dot(V,normalize(N))),3.);
 float h=L.y+.5;vec2 q=P.xz+vec2(.31,.15)*h;
 float u=q.x+q.y*.72;
 float ca=ripple(q+vec2(0.,2.5*h));
 float rays=texture2D(waves,vec2(u*.047+clock*.006,.43+clock*.003)).g;
 vec3 deepC=kind==5.?vec3(.12,.035,.37):vec3(.008,.085,.26);
 vec3 surf=kind==5.?vec3(.64,.41,1.):kind==2.?vec3(.09,1.,.77):vec3(.03,.92,1.);
 if(kind==5.&&lamp>0.)surf=lamp==1.?vec3(.21,.88,1.):vec3(1.,.58,.15);
 if(kind!=5.&&kind!=1.){
 if(tier==1.)surf=vec3(.16,.72,.79);
 if(tier==2.)surf=vec3(.11,.84,1.);
 if(tier==4.){surf=vec3(.23,.68,1.);deepC=vec3(.06,.04,.26);}
 if(tier==5.){surf=mix(vec3(.17,1.,1.),vec3(.91,.56,1.),.5+.45*sin(u*1.42+clock*.67));deepC=vec3(.14,.07,.38);}
 }
 vec3 water=mix(deepC,surf,h*h*.92)+surf*(.09*ca+.68*rays*rays*h);
 #ifdef BACK_WALL
 gl_FragColor=vec4(water,1.);
 #else
 float wrap=kind==5.?atan(L.z,L.x)*1.91:L.x*5.;
 float seam=kind==1.?1.-smoothstep(.001,.008,abs(fract(wrap)-.5)):0.;
 float stripe=fract((P.x+P.z*.84)*.29-h*.53+V.x*.72);
 float sheen=smoothstep(.62,.66,stripe)*(1.-smoothstep(.75,.78,stripe))+.72*step(.804,stripe)*step(stripe,.824);
 float edge=kind==5.?0.:smoothstep(.486,.5,min(abs(L.x),abs(L.z)));
 float flare=pow(max(0.,dot(normalize(N),normalize(vec3(-.58,0.,.81)))),64.);
 float line=smoothstep(.973,.985,h+.009*sin(clock*1.7+u*4.));
 if(tier>=4.)sheen+=.39*smoothstep(.95,1.,stripe)+.43*ca;
 float glint=fres*.62+edge*.42+line*.49+seam*.21+flare*.29+sheen*(.053+.11*day);
 if(abs(N.y)>.95){
 gl_FragColor=vec4(surf*.71+ca*.51+sheen*.11,.32+ca*.38);
 }else{
 gl_FragColor=vec4(mix(surf,vec3(.85,1.,1.),min(1.,glint*2.6))+.29*ca,.092+.23*rays*rays*h+glint);}
 #endif
 }`,defines:e?{}:{BACK_WALL:1}}));return i.position.set(n.x,.72+n.h/2,n.z),i.scale.set(n.w,n.h,n.d),i.renderOrder=4,i.userData.focus=n.focus,i}function _w(n,e){let{x:t,z:i,w:s,d:r,h:o,focus:a}=e;function l(c,h,d,u,f=0){a===5?n.drum(t,c,i,s/2+d,h,u,f,56):n.box(t,c,i,s+2*d,h,r+2*d,u,f)}l(.34,.68,.13,Rt),l(.08,.16,.25,1056825),l(.18,.046,.21,$i,1),l(.43,.32,.16,2646137),l(.64,.13,.21,Mt,3),l(.72,.07,.14,gn,1),l(.79,.11,-.01,a===5?4466563:2123144,2);for(let c=0;c<2;c++){let h=o+.69+c*.14,d=c?Mt:Rt;if(a===5)n.tube([t,h-.06,i],[t,h+.06,i],s/2+.04,s/2+.04,d,d,56,3);else for(let u of[-1,1])if(n.box(t,h,i+u*r/2,s+.18,.13,.12,d,3),n.box(t+u*s/2,h,i,.14,.13,r,d,3),!c)for(let f of[-1,1])n.box(t+u*s/2,.72+o/2,i+f*r/2,.085,o,.085,Mt,3)}if(a!==5)for(let c=-Math.floor(s/2);c<=s/2;c++)for(let h of[-1,1])n.box(t+c,.42,i+h*(r/2+.171),.73,.19,.035,Rt),n.box(t+c,.42,i+h*(r/2+.196),.29,.048,.03,$i,1)}function Mw(n,e){let t=Zi(301+e.focus);for(let i=0;i<e.w*6;i++){let s=t()-.5,r=e.x+s*(e.w-.98),o=e.z+(t()-(e.index<0?.5:.91))*(e.d-1.37)*(e.focus===5?.67:1),a=(e.index<0?1:.54)*(.31+t()*.51)*(1+Math.abs(s)*1.45);n.oval([r,.847,o],[.6,.03,.49],1258339,8,2),n.oval([r,.89,o],[.46,a*.58,.36],i%2?2184316:3307403,7,2);for(let l=0;l<5;l++){let c=t()*ut,h=a*(.67+.54*t()),d=i%3===0,u=[r,.97,o],f=[r+.43*Be(c),.97+h,o+.38*_e(c)];if(d){let m=i%2?16738408:16751416;n.tube(u,f,.065,.043,m,16758650,5,2);for(let x of[-1,1]){let g=[r+.21*Be(c),.97+h*.45,o+.17*_e(c)];n.tube(g,[g[0]+x*.16,g[1]+.24,g[2]],.045,.026,m,16751763,5,2)}n.oval(f,[.06,.077,.06],16765322,5,2)}else n.grid(1,6,(m,x)=>[[r+.4*Be(c)*x+.13*_e(x*6+c)+(m-.5)*.18*_e(Math.PI*x),.88+h*x,o+.37*_e(c)*x],x>.7?8645548:1160600,2,x*.075])}}}function fu(n,e,t,i){let s=[],r=[],o=new Map,a=new Map,l=new Map,c=new Map;function h(m,x){let g=t??e.floor.tanks.find(_=>_.index===m),p=c.get(m),b=JSON.stringify(x);if(b===p?.key)return;if(p?.mesh?.geometry.dispose(),p?.mesh?.removeFromParent(),!x.length){c.set(m,{key:b});return}let y=new ni;v2(y,g,x);let v=Xs(y);l.get(m).add(v),c.set(m,{key:b,mesh:v})}function d(m,x,g,p){let b=t??e.floor.tanks.find(v=>v.index===m),y=l.get(m);y.rotation.y=p*Math.PI/2,y.position.set(x,0,g).sub(new G(b.x,0,b.z).applyQuaternion(y.quaternion))}let u=t?[t]:[{asset:void 0,x:0,z:-5,w:15,d:4.8,h:5.35,focus:1,index:-1},...e.floor.tanks];for(let m of u){let S=function(T,M){let w=Bf(T,T===5),A=new tt(wa[T],w);if(w.uniforms.sun={value:.91},w.uniforms.tankDepth.value=m.d/2,w.uniforms.tankCenter.value=m.z,A.scale.setScalar(M),M<.62&&A.layers.set(1),x.add(A),T!==1){a.get(m.index).push(A);return}r.push(P=>{let I=P*.184-.1;A.position.set(m.x+_e(I)*4.03,3.63+.19*_e(I*2+P*.37-.1),m.z+Be(I)*.57),A.rotation.y=Math.atan2(_e(I)*.57,Be(I)*4.03),A.rotation.z=.064*Be(I*2),w.uniforms.beat.value=P*2-.1,w.uniforms.turn.value=-.31*Math.pow(_e(I),8)})};var f=S;let x=new Zt,g=new ni;l.set(m.index,x),n.add(x),m.asset?W2(g,{...m,asset:m.asset}):_w(g,m),m.asset?(d(m.index,m.x,m.z,m.asset.turn??0),h(m.index,e.save.exhibits[m.index].decor)):Mw(g,m),x.add(Xs(g));let p=[],b=Zi(39);for(let T=0;T<12*m.w;T++)p.push((T%2?1:-1)*(.29+.11*b())*m.w,b(),(b()-.5)*m.d*.44);let y=new ln().setAttribute("position",new Gt(p,3)),v=new Oi(y,new vt({transparent:!0,depthWrite:!1,uniforms:{...gi,h:{value:m.h}},vertexShader:`uniform float clock,h;varying float alpha;
 void main(){vec3 p=position;float v=fract(p.y+clock*(.081+.061*fract(p.x*51.)));
 p.y=.91+v*(h-.26);p.x+=.117*sin(v*11.+clock+p.z);alpha=.64*sin(3.14*v);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=clamp((14.+24.*fract(position.y*21.))*projectionMatrix[1][1],1.,11.);} `,fragmentShader:"varying float alpha;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.81,1.,1.,alpha*smoothstep(.12,.38,d)*(1.-smoothstep(.39,.5,d)));}"}));v.position.set(m.x,0,m.z),v.frustumCulled=!1,v.layers.set(1),x.add(v);let _=X2(m,!0);if(_.userData.index=m.index,s.push(_),x.add(_,X2(m,!1)),a.set(m.index,[]),m.focus===1){S(1,2.64);for(let T=0;T<10;T++)S(T%4?3:2,.25+T%3*.062)}else{let T=i??e.save.exhibits[m.index].residents;T.forEach((M,w)=>{let A=lu(M),P=A===5;if(!A){a.get(m.index).push(F2(x));return}let I=e.sample&&m.w>3&&T.length<=8?P?.54:w?.41:.63:P?.39:.305;S(A,I)})}let E=m.index<0?Array.from({length:10},(T,M)=>M%4?1:0):i??e.save.exhibits[m.index].residents;o.set(m.index,G2(x,m,E,a.get(m.index)))}return{schools:o,panes:s,plant:h,arrange:d,groups:l,solo(m,x){a.get(m)?.forEach((g,p)=>g.visible=x===-1||x===p)},update(m,x){o.forEach(g=>g.update(x)),r.forEach(g=>g(m))}}}function q2(n,e){let t=new Zt,i=Zi(880),s={value:0};n.add(t),t.rotation.y=(e.asset.turn??0)*Math.PI/2,t.position.set(e.x,0,e.z).sub(new G(e.x,0,e.z).applyQuaternion(t.quaternion));let r=e.focus===5?new Wr(.51,.51,1,52,1,!0):new wi(1.012,1,1.018),o=new vt({transparent:!0,depthWrite:!1,blending:ss,side:nn,uniforms:{clock:s},vertexShader:"varying vec3 q;void main(){q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 q;uniform float clock;void main(){
 float h=q.y+.5+.035*sin(q.x*18.+q.z*7.+clock*12.);
 float wave=abs(h-smoothstep(.05,1.08,clock));
 float k=floor(12.*(q.x+.5))/12.;
 float lamps=step(.41,abs(q.y))*smoothstep(k,k+.08,clock-.36)*step(.12,fract(q.x*12.));
 gl_FragColor=vec4(mix(vec3(.21,.99,1.),vec3(1.,.76,.32),lamps),(.54*exp(-wave*18.)+.23*exp(-wave*5.)+.61*lamps)*(1.-smoothstep(1.28,2.1,clock)));
 }`}),a=new tt(r,o);a.position.set(e.x,.5*(e.h+.95),e.z),a.scale.set(e.w,e.h+.8,e.d),a.renderOrder=9,t.add(a);let l=new ln,c=[],h=[];for(let m=0;m<128;m++){let x=i()*ut;c.push(Be(x)*.57,i(),_e(x)*.65),h.push(...m%3?[1,.79,.31]:[.48,1,1])}l.setAttribute("position",new Gt(c,3)),l.setAttribute("tint",new Gt(h,3));let d=new vt({uniforms:{clock:s},transparent:!0,depthWrite:!1,vertexShader:`uniform float clock;attribute vec3 tint;varying vec4 c;void main(){
 float t=clamp((clock-.44-position.y*.61)*.82,0.,1.);
 vec3 p=position;p.xz*=1.+.55*t;p.y=.22+position.y*.62+t*.95-t*t*.54;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=2.+10.*sin(t*3.14159)*(.7+.3*cos(position.y*120.+clock*15.));c=vec4(tint,sin(3.14159*t));
 }`,fragmentShader:"varying vec4 c;void main(){vec2 p=abs(gl_PointCoord-.5);if(min(p.x,p.y)>.115&&p.x+p.y>.4)discard;gl_FragColor=c;}"}),u=new Oi(l,d);u.position.set(e.x,0,e.z),u.scale.set(e.w,e.h+.72,e.d),u.renderOrder=11,u.frustumCulled=!1,t.add(u);function f(){t.parent&&(t.removeFromParent(),r.dispose(),o.dispose(),l.dispose(),d.dispose())}return{end:f,update(m){s.value+=m,s.value>2.34&&f()}}}function uu(n){n.removeFromParent(),n.traverse(e=>{(e instanceof tt||e instanceof Oi)&&(wa.includes(e.geometry)||e.geometry.dispose(),e.material!==vo&&(e.material.map?.dispose(),e.material.dispose()))})}function Y2(n,e,t,i,s,r){let o=document.querySelector("main"),a=fu(n,i),l,c,h,d,u,f,m=new Zt;n.add(m);function x(){h?.end(),h=void 0,u=void 0,d=void 0,f=void 0,o.classList.remove("building");for(let T of l?.groups.values()??[])uu(T);l=void 0;for(let T of[...m.children])uu(T)}function g(T){d=T;let M=t.clientWidth/t.clientHeight,w=Math.max(13.1,22/M),A=Math.max((T.h+1.35)*1.21+T.d*.16,(T.w+.54)/(.53*M));s.aimAt((T.h+1)/2),Object.assign(s.goal,{x:T.x+A*M*.19*Math.cos(Ws(T.asset)),z:T.z-A*M*.19*Math.sin(Ws(T.asset)),yaw:Ws(T.asset)+.085,pitch:.228,zoom:Math.min(4.4,w/A)})}function p(T,M,w){x(),o.classList.toggle("detail",T!==null),e.visible=T===null;for(let[P,I]of a.groups)I.visible=T===null||!M&&P===T;if(T===null){s.aimAt(1.93),c&&Object.assign(s.goal,c),c=void 0;return}c??={...s.goal};let A=Er(i.save.tanks[T],M??i.save.fleet.active[T],T);M&&(l=fu(n,i,A,w)),g(A)}function b(T,M){for(let w of a.groups.values())uu(w);i.rebuild(),r(),a=fu(n,i),p(T),M&&T!==null&&(h=q2(n,i.floor.tanks.find(w=>w.index===T)))}function y(T,M,w,A,P,I,F,k=.04){let O=new tt(new wi(w,P,A),new Gn({color:I,transparent:!0,opacity:F,depthWrite:!1}));O.position.set(T,k+P/2,M),O.renderOrder=12,m.add(O)}function v(T,M){f=T;for(let k of[...m.children])uu(k);let w=M?3604396:16724047,{cols:A,rows:P}=mn(T.asset),I=Math.floor(T.x/.73+14.01),F=Math.round((T.z+1.92)/.74+(P-1)/2);for(let k=0;k<A;k++)for(let O=0;O<P;O++)y(Tn(I+k-Math.floor((A-1)/2)),Qt(F-O),.685,.695,.06,w,.72);for(let k of Ia({...i.save.tanks[T.index],col:I,row:F},T.asset))y(Tn(k.col),Qt(k.row),.45,.45,.07,16768096,.94);y(T.x,T.z,A*.73-.25,P*.74-.25,T.h+.7,w,.28),y(T.x,T.z,A*.73-.25,P*.74-.25,.08,w,.67,T.h+.7)}function _(T,M){x(),u=M,e.visible=!0,o.classList.add("building");for(let[w,A]of a.groups)A.visible=T!==w;S()}function S(){let T=t.clientWidth/t.clientHeight,M=Math.max(25/(.59*T),i.floor.last*.74+5);s.aimAt(.06),Object.assign(s.goal,{yaw:0,pitch:1.402,x:M*T*.192,z:Qt(i.floor.last/2),zoom:Math.max(13.1,22/T)/M})}function E(T){if(!u||!f||(T.stopImmediatePropagation(),T.type==="pointerdown"&&t.setPointerCapture(T.pointerId),!t.hasPointerCapture(T.pointerId)))return;let M=t.getBoundingClientRect(),w=innerWidth<innerHeight?new Ze((T.clientY-M.top)/M.height,(M.right-T.clientX)/M.width):new Ze((T.clientX-M.left)/M.width,(T.clientY-M.top)/M.height),A=new Bi;A.setFromCamera(new Ze(2*w.x-1,1-2*w.y),s.camera);let P=A.ray.intersectPlane(new Qn(new G(0,1,0),0),new G);P&&u(Math.round(P.x/.73+14-(mn(f.asset).cols%2?0:.5)),Math.round((P.z+1.92)/.74+(mn(f.asset).rows-1)/2))}for(let T of["pointerdown","pointermove","pointerup"])t.addEventListener(T,E,!0);return t.addEventListener("wheel",T=>{u&&(T.stopImmediatePropagation(),T.preventDefault())},{capture:!0,passive:!1}),{get overview(){return c??s.view},resize(){u?S():d&&g(d)},get layout(){return a},get panes(){return a.panes},isolate(T){x(),e.visible=!1;for(let[M,w]of a.groups)w.visible=M===T},focus:p,place:_,draw:v,rebuild:b,solo(T,M){a.solo(T,M)},update(T,M){a.update(T,M),l?.update(T,M),h?.update(M)}}}function j2(n,e,t,i,s,r){let o=new Uint8Array(5336),a=[0,14127449,16775391,4832410,15189640,4353478],l=new lr(o,29,46),c=116,h=184,d=new Uint8Array(c*h*4),u=new lr(d,c,h);u.magFilter=u.minFilter=An;let f;function m(_,S){let E=_?.items.filter(M=>M.kind>=6)??[],T=JSON.stringify([E,S]);if(f!==T){f=T,d.fill(0);for(let{kind:M,col:w,row:A}of E){let P=[[255,155,47],[197,100,248],[63,209,255]][M-6],I=w*4+2,F=A*4+2;for(let k=Math.max(0,F-13);k<Math.min(h,F+13);k++)for(let O=Math.max(0,I-13);O<Math.min(c,I+13);O++){let L=(k*c+O)*4,N=Math.exp(-((k+.5-F)**2+(O+.5-I)**2)/34)*.83;for(let z=0;z<3;z++)d[L+z]=Math.min(255,d[L+z]+P[z]*N)}}for(let M of S){let{cols:w,rows:A}=mn(M.asset),P=(M.x/.73+14.5)*4,I=((M.z+1.92)/.74+.5)*4,F=w*2,k=A*2,O=M.focus===5?[[124,66,234],[44,128,248],[243,159,57]][M.asset.light]:M.asset.level===5?[123,132,254]:[24,211,222];for(let L=Math.max(0,Math.floor(I-k-14));L<Math.min(h,I+k+14);L++)for(let N=Math.max(0,Math.floor(P-F-14));N<Math.min(c,P+F+14);N++){let z=Math.abs(N+.5-P),te=Math.abs(L+.5-I),me=M.focus===5?Math.hypot(z,te)-F:Math.hypot(Math.max(0,z-F),Math.max(0,te-k)),ue=(L*c+N)*4,Ke=.61*Math.exp(-Math.max(0,me)*.23);for(let nt=0;nt<3;nt++)d[ue+nt]=Math.min(255,d[ue+nt]+O[nt]*Ke)}}u.needsUpdate=!0}}let x={value:0};function g(_,S=!1,E=r){m(_,E),o.fill(0),x.value=+S;for(let T=0;T<1334;T++){let M=a[_?.tiles[T]??_?.base??0];M&&o.set([M>>16,M>>8&255,M&255,255],4*T)}l.needsUpdate=!0}g(s);let p=new Mi(1,1),b=new Ze,y=new tt(new tn(23,16+i),new vt({uniforms:{...gi,finishes:{value:l},guide:x,lamps:{value:u},extra:{value:i},day:Ki,size:{value:b},mirror:{value:p.texture}},vertexShader:"varying vec2 p;void main(){p=(modelMatrix*vec4(position,1.)).xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Sa+`
 uniform sampler2D mirror,finishes,lamps;uniform float day,extra,guide;uniform vec2 size;varying vec2 p;
 void main(){
 vec2 uv=gl_FragCoord.xy/size;
 vec2 tile=fract(p/1.25);
 float grout=min(min(tile.x,tile.y),min(1.-tile.x,1.-tile.y));
 vec4 noise=texture2D(waves,p*.031);
 vec3 stone=mix(vec3(.31,.59,.66),vec3(.85,.89,.80),.48+.09*noise.g+.15*hash(floor(p/1.25)));
 float edge=min(11.5-abs(p.x),8.+extra*.5-abs(p.y-extra*.5));
 vec3 trim=vec3(.99,.77,.45),sea=vec3(.07,.36,.45);
 if(edge<1.15)stone=sea;
 if(abs(edge-1.1)<.055||abs(edge-.29)<.05)stone=trim;
 vec2 q=p-vec2(0.,2.);float r=length(q),a=atan(q.y,q.x);
 if(r<2.62){
 stone=sea*(.86+.15*cos(a*32.));
 if(r<2.11)stone=vec3(.13,.52,.59);
 float arc=mod(a+.392699,.785398)-.392699;
 if(r*(cos(arc)+abs(sin(arc))*3.4)<1.58+.29*cos(a*4.))stone=arc<0.?trim:vec3(1.,.94,.75);
 if(abs(r-2.5)<.06||abs(r-2.14)<.038||abs(r-.46)<.055||(abs(r-1.71)<.095&&cos(a*16.)<-.65))stone=trim;
 if(r<.36)stone=sea;
 }
 vec2 grid=(p+vec2(10.585,2.29))/vec2(.73,.74);
 if(grid.x>=0.&&grid.x<29.&&grid.y>=0.&&p.y<5.85+extra-.95){
 vec4 paint=texture2D(finishes,grid/vec2(29.,46.));
 vec2 f=fract(grid);float grain=hash(floor(grid*18.));
 vec3 finish=paint.rgb;
 if(paint.a>.5){
 if(finish.r>.8&&finish.b<.5){float k=floor(f.y*4.);finish*=.85+.18*hash(vec2(k,floor(grid.x)))+.085*sin(f.y*74.+noise.g*2.);if(fract(f.y*4.)<.048)finish*=.65;}
 else if(finish.b>.7&&finish.g>.8)finish*=.89+.1*sin(9.*length(f-vec2(.5,.12))+.35*grain);
 else if(finish.g>.68&&finish.r<.4)finish*=.73+.32*noise.g+.13*grain;
 else if(finish.b>.68){float v=abs(f.x-.5)+abs(f.y-.5);if(abs(v-.35)<.05||v<.12)finish=vec3(.97,.86,.57);else if(v>.65)finish*=.65;}
 else {finish*=.9+.15*grain;if(grain>.96)finish=vec3(1.,1.,.86);}
 stone=mix(stone,finish,.94);}
 float line=min(min(f.x,f.y),min(1.-f.x,1.-f.y));
 if(guide>.5)stone=mix(stone,vec3(.57,1.,.99),.66*(1.-smoothstep(.006,.03,line)));
 if(paint.a>.5){vec2 f=fract(grid);grout=min(min(f.x,f.y),min(1.-f.x,1.-f.y));}
 }
 stone*=.83+.17*smoothstep(.001,.019,grout);
 vec2 sunGrid=fract(mat2(1.,.23,-.46,1.)*p/vec2(4.,6.));
 float sunPatch=smoothstep(.06,.16,min(sunGrid.x,sunGrid.y))*smoothstep(-2.,5.,p.y-p.x*.48);
 vec3 col=stone*mix(vec3(.18,.26,.41),vec3(.72,.81,.92)+vec3(.46,.34,.14)*sunPatch,day);
 float blue=exp(-max(0.,abs(p.y+2.5)+max(abs(p.x)-7.,0.))*.6);
 col+=vec3(.0,.76,.89)*blue*(.34+.52*ripple(p))*(1.-day*.54);
 col+=vec3(1.,.53,.17)*.72*exp(-length(vec2(abs(p.x)-4.7,p.y-5.7)));
 if(grid.y>0.&&grid.y<46.&&grid.x>0.&&grid.x<29.)col+=texture2D(lamps,grid/vec2(29.,46.)).rgb*(.68+.26*ripple(p)-.47*day);
 vec2 t=vec2(.0018,.004);
 uv+=(noise.gb-.5)*.004;
 vec3 ref=(texture2D(mirror,uv).rgb*2.+texture2D(mirror,uv+t).rgb+texture2D(mirror,uv-t).rgb+texture2D(mirror,uv+vec2(t.x,-t.y)).rgb+texture2D(mirror,uv+vec2(-t.x,t.y)).rgb)/6.;
 gl_FragColor=vec4(mix(col,ref,.27+.14*(1.-day)),1.);
 }`}));return y.position.z=i/2,y.rotation.x=-Math.PI/2,y.layers.set(1),n.add(y),Object.assign(_=>{t.getDrawingBufferSize(b),p.setSize(Math.round(b.x*.55),Math.round(b.y*.55)),_.layers.disable(1),e.scale.y=-1,t.setRenderTarget(p),t.render(n,_),_.layers.enable(1),e.scale.y=1,t.setRenderTarget(null),t.render(n,_)},{paint:g})}var ww={yaw:.22,pitch:.5,zoom:1,x:0,z:0};function Z2(n,e,t){let i={...ww,z:t/2,zoom:Math.max(.39,13.1/(13.85+t*.57))},s=new fr(-1,1,1,-1,.1,130),r={...i},o={...i},a=hd.clamp;function l(){Object.assign(r,i,{yaw:i.yaw+Math.round((o.yaw-i.yaw)/(2*Math.PI))*2*Math.PI})}function c(b){r.zoom=a(r.zoom*b,Math.min(.6,i.zoom),4.5)}let h=13,d=1.93,u=1.93;function f(b){for(let M of Object.keys(r))o[M]+=(r[M]-o[M])*(1-Math.exp(-b*14));d+=(u-d)*(1-Math.exp(-b*12));let y=n.width/n.height;h=Math.max(13.1,22/y)/o.zoom,s.top=h/2,s.bottom=-h/2,s.right=h/2*y,s.left=-s.right,s.updateProjectionMatrix();let{x:v,z:_,pitch:S,yaw:E}=o,T=50*Math.cos(S);s.position.set(v+T*Math.sin(E),d+50*Math.sin(S),_+T*Math.cos(E)),s.lookAt(v,d,_),s.updateMatrixWorld()}let m=new Map;function x(b){return innerWidth<innerHeight?new Ze(b.clientY,innerWidth-b.clientX):new Ze(b.clientX,b.clientY)}let g=new Ze,p=!1;return n.oncontextmenu=b=>b.preventDefault(),n.onpointerdown=b=>{n.setPointerCapture(b.pointerId),g=x(b),m.set(b.pointerId,g),p=m.size===1&&b.button===0},n.onpointermove=b=>{let y=m.get(b.pointerId);if(!y)return;let v=x(b),_=v.x-y.x,S=v.y-y.y,E=n.clientHeight;if(v.distanceTo(g)>5&&(p=!1),m.size===1&&b.buttons!==2&&!b.shiftKey)r.yaw-=_*3.4/E,r.pitch=a(r.pitch+S*2/E,.2,1.34);else{let T=[...m].find(([I])=>I!==b.pointerId)?.[1];T&&c(Math.max(5,v.distanceTo(T))/Math.max(5,y.distanceTo(T)));let M=h/E/(T?2:1),w=Math.cos(o.yaw),A=Math.sin(o.yaw),P=S/Math.sin(o.pitch);r.x=a(r.x-M*(_*w+P*A),-10,10),r.z=a(r.z-M*(P*w-_*A),-7,7+t)}m.set(b.pointerId,v)},n.onpointerup=b=>{if(m.delete(b.pointerId),p){let y=x(b);e(new Ze(2*y.x/n.clientWidth-1,1-2*y.y/n.clientHeight))}p=!1},n.onpointercancel=b=>{m.delete(b.pointerId),p=!1},n.onwheel=b=>{b.preventDefault(),c(Math.exp(-b.deltaY*.0014))},{view:o,goal:r,reset:l,zoom:c,update:f,camera:s,aimAt(b){u=b}}}var es=document.querySelector("main"),Ir=document.querySelector("canvas"),Yp=new URLSearchParams(location.search).has("capture");if(!Ir.getContext("webgl2",{alpha:!0,preserveDrawingBuffer:Yp}))throw es.textContent="\u89C2\u8D4F\u5927\u5385\u9700\u8981 WebGL 2\uFF0C\u8BF7\u5F00\u542F\u786C\u4EF6\u52A0\u901F",Error("WebGL2 unavailable");var To=new qh({alpha:!0,canvas:Ir,preserveDrawingBuffer:Yp});To.info.autoReset=!1;var mu=new Gr,rc=new Zt,Sw=new ni;mu.add(rc);var ys=new au,sc=ys.record,Tt=new ru(sc.save,sc.shift,sc.sample),Ua=new Zt;rc.add(Ua);var jp=new Zt;Ua.add(jp);var Tw=O2(jp,Tt),Zp=j2(mu,rc,To,Tt.floor.extra,Tt.save.rooms?.[Tt.save.wing],Tt.floor.tanks),J2=T2(Ua);J2(Tt.floor.items);var Ew=z2(Ua,Sw,Tt.floor,Tt.sample),La=n=>document.getElementById(n),Zs=!1,js=!1,Da=sc.shift.time,xn=Z2(Ir,n=>{if(ka.active)return;if(Ys.active){Ys.tap(n);return}if(ii.open){ii.close();return}let e=new Bi;e.setFromCamera(n,xn.camera);let t=e.intersectObjects(_s.panes,!1)[0];if(!t){es.classList.toggle("hide");return}ii.tank(t.object.userData.index)},Tt.floor.extra),_s=Y2(rc,Ua,Ir,Tt,xn,()=>Zp.paint(Tt.save.rooms?.[Tt.save.wing],!1,Tt.floor.tanks)),ii=N2(ys,Tt,_s,n=>ka.open(n),n=>{ii.close(),Ys.open(n)},n=>{if(!ys.write())return;let e=[Da,+Zs,+js,...Object.values(_s.overview),ii.selected??-1].join(",");location.href="bay.html?focus="+n+"&night="+Number(Zs)+"#"+e}),ka=S2(ys,_s,y2(rc,Ua,Ir,Tt,_s,xn,Zp.paint,J2),xn,ii.close),Ys=Zm(Ir,_s,xn),pu=h2(To,ys,_s,ii),Pr=location.hash.slice(1).split(",").map(Number);if((Pr.length===8||Pr.length===9)&&Pr.every(Number.isFinite)){let[n,e,t,i,s,r,o,a]=Pr;Da=n,Zs=!!e,js=!!t,Object.assign(xn.goal,{yaw:i,pitch:s,zoom:r,x:o,z:a}),Object.assign(xn.view,xn.goal),Ki.value=Zs?0:1,Pr[8]>=0&&Tt.sample&&Pr[8]<2&&Number.isInteger(Pr[8])&&ii.tank(Pr[8]),history.replaceState(null,"",location.pathname+location.search)}function Jp(){es.classList.toggle("night",Zs),es.classList.toggle("pause",js)}Jp();La("sun").onclick=()=>{Zs=!Zs,Jp()};La("pause").onclick=()=>{js=!js,Jp()};La("full").onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.fullscreenEnabled?es.requestFullscreen().catch(()=>es.classList.toggle("hide")):es.classList.toggle("hide")};var Aw={\u5168\u666F:()=>{ii.close(),xn.reset()},"\u21B6":()=>xn.goal.yaw-=Math.PI/4,"\uFF0D":()=>xn.zoom(.8),"\uFF0B":()=>xn.zoom(1.25),"\u21B7":()=>xn.goal.yaw+=Math.PI/4};for(let[n,e]of Object.entries(Aw)){let t=document.createElement("button");t.innerText=n;let i={"\u21B6":"M8 2v4h6v2h3v3h2v5h-3v-4h-2V9H8v4L1 7z","\uFF0D":"M3 9h14v3H3z","\uFF0B":"M3 9h6V3h3v6h6v3h-6v6H9v-6H3z","\u21B7":"M12 2v4H6v2H3v3H1v5h3v-4h2V9h6v4l7-6z"};i[n]&&(t.innerHTML='<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" style="display:block"><path d="'+i[n]+'"/></svg>'),t.onclick=e,t.title={"\u21B6":"\u5411\u5DE6\u65CB\u8F6C","\u21B7":"\u5411\u53F3\u65CB\u8F6C","\uFF0D":"\u7F29\u5C0F","\uFF0B":"\u653E\u5927"}[n]||"\u6062\u590D\u5168\u666F",t.setAttribute("aria-label",t.title),document.querySelector("nav").append(t)}window.onkeydown=n=>{n.key===" "&&(n.preventDefault(),La("pause").click()),n.key==="Escape"&&(ii.close(),xn.reset(),es.classList.remove("hide")),n.key==="n"&&La("sun").click()};var $2=680;function $p(){let n=Math.max(innerWidth,innerHeight),e=Math.min(innerWidth,innerHeight);es.style.width=n+"px",es.style.height=e+"px",es.style.transform="translate(-50%,-50%) rotate("+(innerWidth<innerHeight?90:0)+"deg)";let t=Math.min($2,Math.round(e*devicePixelRatio*.93));To.setSize(Math.round(t*n/e),t,!1)}window.onresize=()=>{$p(),_s.resize(),ka.resize(),Ys.fit(),pu.active&&pu.fit()};$p();var Cw=new rt(266794),Rw=new rt(1595e3);mu.background=new rt;var Hp=0;function K2(){let n=new Date;return[n.getFullYear(),n.getMonth()+1,n.getDate()].join("-")}Tt.advance(0,K2());function Kp(){ys.record===sc&&!ys.error&&ys.write()}window.addEventListener("pagehide",Kp);window.addEventListener("pageshow",n=>{n.persisted&&location.reload()});document.addEventListener("visibilitychange",()=>{qp=performance.now(),document.hidden&&Kp()});var Wp=Da;function Qp(n){if(!pu.step(n)){if((!js||Ys.active)&&(Wp+=n),!js&&!ka.active&&!Ys.active&&!ii.frozen&&!ys.error){let e=Tt.state.lastSale;Tt.advance(n,K2()),Da=Tt.state.time,Hp+=n,(Hp>6||e!==Tt.state.lastSale)&&(Kp(),Hp=0)}ii.update(),gi.clock.value=Wp,Ki.value+=((Zs?0:1)-Ki.value)*(1-Math.exp(-n*1.7)),mu.background.lerpColors(Cw,Rw,Ki.value),xn.update(n),Ew.visible=Math.cos(xn.view.yaw)>0,_s.update(Wp,js&&!Ys.active?0:n),Ys.update(),jp.visible=!ka.active,Tw.update(Da),To.info.reset(),Zp(xn.camera)}}Object.assign(window,{advanceTime:n=>Qp(n/1e3),render_game_to_text:()=>JSON.stringify({scene:La("name").textContent,time:Da,night:Zs,paused:js,day:Ki.value,visitors:Tt.count,people:Tt.state.people.map(n=>[n.id,n.phase,n.x,n.z]),selected:ii.selected,fleet:Tt.save.fleet,feed:Ys.report(),life:pu.report(),workshop:ii.preview(),building:ka.state(),room:Tt.save.rooms?.[Tt.save.wing],positions:Tt.save.tanks,sample:Tt.sample,coins:Tt.save.coins,daily:Tt.state.daily,storage:ys.error,view:xn.view,axes:"x right y up z toward entrance",calls:To.info.render.calls,triangles:To.info.render.triangles,tanks:_s.panes.map(n=>n.getWorldPosition(new G).project(xn.camera).toArray())})});var qp=performance.now(),Xp=0,du=0;function Q2(n){if(!document.hidden){let e=n-qp;e>0&&e<750&&(du+=e,Xp++,du>=3e3&&(Xp*1e3/du<34&&Ir.height>400&&($2=Math.max(400,Math.round(Ir.height*.8)),$p()),Xp=0,du=0)),Qp(Math.max(0,Math.min(.1,e*.001)))}qp=n,requestAnimationFrame(Q2)}Qp(0);Yp||requestAnimationFrame(Q2);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
