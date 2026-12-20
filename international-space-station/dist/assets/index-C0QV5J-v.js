(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xr="174",ki={ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hh=0,Ca=1,uh=2,cc=1,hc=2,Pn=3,yn=0,Zt=1,pn=2,Yn=0,Hi=1,fo=2,La=3,Ia=4,dh=5,hi=100,fh=101,ph=102,mh=103,gh=104,_h=200,vh=201,xh=202,yh=203,po=204,mo=205,Sh=206,Mh=207,bh=208,wh=209,Eh=210,Ah=211,Th=212,Rh=213,Ph=214,go=0,_o=1,vo=2,Wi=3,xo=4,yo=5,So=6,Mo=7,uc=0,Ch=1,Lh=2,qn=0,Ih=1,Dh=2,Oh=3,dc=4,Nh=5,Uh=6,Fh=7,fc=300,Xi=301,Zi=302,bo=303,wo=304,yr=306,Yi=1e3,Wn=1001,ur=1002,an=1003,pc=1004,as=1005,gn=1006,sr=1007,Xn=1008,On=1009,mc=1010,gc=1011,gs=1012,ra=1013,fi=1014,Cn=1015,Ms=1016,oa=1017,aa=1018,qi=1020,_c=35902,vc=1021,xc=1022,on=1023,yc=1024,Sc=1025,Gi=1026,$i=1027,Mc=1028,la=1029,bc=1030,ca=1031,ha=1033,rr=33776,or=33777,ar=33778,lr=33779,Eo=35840,Ao=35841,To=35842,Ro=35843,Po=36196,Co=37492,Lo=37496,Io=37808,Do=37809,Oo=37810,No=37811,Uo=37812,Fo=37813,Bo=37814,zo=37815,ko=37816,Ho=37817,Go=37818,Vo=37819,Wo=37820,Xo=37821,cr=36492,Zo=36494,Yo=36495,wc=36283,qo=36284,$o=36285,jo=36286,Bh=2300,zh=2301,kh=3200,Hh=3201,Ec=0,Gh=1,xn="",Ht="srgb",ji="srgb-linear",dr="linear",ut="srgb",Mi=7680,Da=519,Vh=512,Wh=513,Xh=514,Ac=515,Zh=516,Yh=517,qh=518,$h=519,Oa=35044,Na="300 es",Ln=2e3,fr=2001;class gi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ua=1234567;const hs=Math.PI/180,_s=180/Math.PI;function _i(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[s&255]+zt[s>>8&255]+zt[s>>16&255]+zt[s>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Xe(s,e,t){return Math.max(e,Math.min(t,s))}function ua(s,e){return(s%e+e)%e}function jh(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Kh(s,e,t){return s!==e?(t-s)/(e-s):0}function us(s,e,t){return(1-t)*s+t*e}function Jh(s,e,t,n){return us(s,e,1-Math.exp(-t*n))}function Qh(s,e=1){return e-Math.abs(ua(s,e*2)-e)}function eu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function tu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function nu(s,e){return s+Math.floor(Math.random()*(e-s+1))}function iu(s,e){return s+Math.random()*(e-s)}function su(s){return s*(.5-Math.random())}function ru(s){s!==void 0&&(Ua=s);let e=Ua+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ou(s){return s*hs}function au(s){return s*_s}function lu(s){return(s&s-1)===0&&s!==0}function cu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function hu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function uu(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),u=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*d,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*u,a*c);break;case"YXY":s.set(l*u,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ui(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Wt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const vt={DEG2RAD:hs,RAD2DEG:_s,generateUUID:_i,clamp:Xe,euclideanModulo:ua,mapLinear:jh,inverseLerp:Kh,lerp:us,damp:Jh,pingpong:Qh,smoothstep:eu,smootherstep:tu,randInt:nu,randFloat:iu,randFloatSpread:su,seededRandom:ru,degToRad:ou,radToDeg:au,isPowerOfTwo:lu,ceilPowerOfTwo:cu,floorPowerOfTwo:hu,setQuaternionFromProperEuler:uu,normalize:Wt,denormalize:Ui};class ne{constructor(e=0,t=0){ne.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class We{constructor(e,t,n,i,r,o,a,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],_=i[0],p=i[3],m=i[6],S=i[1],y=i[4],x=i[7],T=i[2],A=i[5],R=i[8];return r[0]=o*_+a*S+l*T,r[3]=o*p+a*y+l*A,r[6]=o*m+a*x+l*R,r[1]=c*_+h*S+d*T,r[4]=c*p+h*y+d*A,r[7]=c*m+h*x+d*R,r[2]=f*_+u*S+g*T,r[5]=f*p+u*y+g*A,r[8]=f*m+u*x+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,g=t*d+n*f+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=u*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ar.makeScale(e,t)),this}rotate(e){return this.premultiply(Ar.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ar.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ar=new We;function Tc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function pr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function du(){const s=pr("canvas");return s.style.display="block",s}const Fa={};function ai(s){s in Fa||(Fa[s]=!0,console.warn(s))}function fu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function pu(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function mu(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ba=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),za=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gu(){const s={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ut&&(i.r=In(i.r),i.g=In(i.g),i.b=In(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xn?dr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ji]:{primaries:e,whitePoint:n,transfer:dr,toXYZ:Ba,fromXYZ:za,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:Ba,fromXYZ:za,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),s}const rt=gu();function In(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let bi;class _u{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{bi===void 0&&(bi=pr("canvas")),bi.width=e.width,bi.height=e.height;const n=bi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=bi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=pr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=In(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(In(t[n]/255)*255):t[n]=In(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let vu=0;class Sr{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Tr(i[o].image)):r.push(Tr(i[o]))}else r=Tr(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Tr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_u.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xu=0;class Gt extends gi{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,n=Wn,i=Wn,r=gn,o=Xn,a=on,l=On,c=Gt.DEFAULT_ANISOTROPY,h=xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=_i(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yi:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yi:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=fc;Gt.DEFAULT_ANISOTROPY=1;class Et{constructor(e=0,t=0,n=0,i=1){Et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(u+1)/2,T=(m+1)/2,A=(h+f)/4,R=(d+_)/4,L=(g+p)/4;return y>x&&y>T?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=A/n,r=R/n):x>T?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=A/i,r=L/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=R/r,i=L/r),this.set(n,i,r,t),this}let S=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(d-_)/S,this.z=(f-h)/S,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yu extends gi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Gt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends yu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Rc extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Su extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $n{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const f=r[o+0],u=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=u,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==f||c!==u||h!==g){let p=1-a;const m=l*f+c*u+h*g+d*_,S=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const T=Math.sqrt(y),A=Math.atan2(T,m*S);p=Math.sin(p*A)/T,a=Math.sin(a*A)/T}const x=a*S;if(l=l*p+f*x,c=c*p+u*x,h=h*p+g*x,d=d*p+_*x,p===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],f=r[o+1],u=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*u-c*f,e[t+1]=l*g+h*f+c*d-a*u,e[t+2]=c*g+h*u+a*f-l*d,e[t+3]=h*g-a*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),f=l(n/2),u=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-i)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+c)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const u=1-t;return this._w=u*o+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class v{constructor(e=0,t=0,n=0){v.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ka.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ka.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rr.copy(this).projectOnVector(e),this.sub(Rr)}reflect(e){return this.sub(Rr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rr=new v,ka=new $n;class vi{constructor(e=new v(1/0,1/0,1/0),t=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hn):hn.fromBufferAttribute(r,o),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ts.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ts.copy(n.boundingBox)),Ts.applyMatrix4(e.matrixWorld),this.union(Ts)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ts),Rs.subVectors(this.max,ts),wi.subVectors(e.a,ts),Ei.subVectors(e.b,ts),Ai.subVectors(e.c,ts),Fn.subVectors(Ei,wi),Bn.subVectors(Ai,Ei),Jn.subVectors(wi,Ai);let t=[0,-Fn.z,Fn.y,0,-Bn.z,Bn.y,0,-Jn.z,Jn.y,Fn.z,0,-Fn.x,Bn.z,0,-Bn.x,Jn.z,0,-Jn.x,-Fn.y,Fn.x,0,-Bn.y,Bn.x,0,-Jn.y,Jn.x,0];return!Pr(t,wi,Ei,Ai,Rs)||(t=[1,0,0,0,1,0,0,0,1],!Pr(t,wi,Ei,Ai,Rs))?!1:(Ps.crossVectors(Fn,Bn),t=[Ps.x,Ps.y,Ps.z],Pr(t,wi,Ei,Ai,Rs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const wn=[new v,new v,new v,new v,new v,new v,new v,new v],hn=new v,Ts=new vi,wi=new v,Ei=new v,Ai=new v,Fn=new v,Bn=new v,Jn=new v,ts=new v,Rs=new v,Ps=new v,Qn=new v;function Pr(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Qn.fromArray(s,r);const a=i.x*Math.abs(Qn.x)+i.y*Math.abs(Qn.y)+i.z*Math.abs(Qn.z),l=e.dot(Qn),c=t.dot(Qn),h=n.dot(Qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Mu=new vi,ns=new v,Cr=new v;class bs{constructor(e=new v,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Mu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ns.subVectors(e,this.center);const t=ns.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ns,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ns.copy(e.center).add(Cr)),this.expandByPoint(ns.copy(e.center).sub(Cr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const En=new v,Lr=new v,Cs=new v,zn=new v,Ir=new v,Ls=new v,Dr=new v;class Ji{constructor(e=new v,t=new v(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,En)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=En.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(En.copy(this.origin).addScaledVector(this.direction,t),En.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Lr.copy(e).add(t).multiplyScalar(.5),Cs.copy(t).sub(e).normalize(),zn.copy(this.origin).sub(Lr);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Cs),a=zn.dot(this.direction),l=-zn.dot(Cs),c=zn.lengthSq(),h=Math.abs(1-o*o);let d,f,u,g;if(h>0)if(d=o*l-a,f=o*a-l,g=r*h,d>=0)if(f>=-g)if(f<=g){const _=1/h;d*=_,f*=_,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Lr).addScaledVector(Cs,f),u}intersectSphere(e,t){En.subVectors(e.center,this.origin);const n=En.dot(this.direction),i=En.dot(En)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,En)!==null}intersectTriangle(e,t,n,i,r){Ir.subVectors(t,e),Ls.subVectors(n,e),Dr.crossVectors(Ir,Ls);let o=this.direction.dot(Dr),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zn.subVectors(this.origin,e);const l=a*this.direction.dot(Ls.crossVectors(zn,Ls));if(l<0)return null;const c=a*this.direction.dot(Ir.cross(zn));if(c<0||l+c>o)return null;const h=-a*zn.dot(Dr);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,n,i,r,o,a,l,c,h,d,f,u,g,_,p){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,d,f,u,g,_,p)}set(e,t,n,i,r,o,a,l,c,h,d,f,u,g,_,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ti.setFromMatrixColumn(e,0).length(),r=1/Ti.setFromMatrixColumn(e,1).length(),o=1/Ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=o*h,u=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+u*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*h,u=l*d,g=c*h,_=c*d;t[0]=f+_*a,t[4]=g*a-u,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=u*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*h,u=l*d,g=c*h,_=c*d;t[0]=f-_*a,t[4]=-o*d,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*h,u=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=g*c-u,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=u*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,u=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-f*d,t[8]=g*d+u,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*d+g,t[10]=f-_*d}else if(e.order==="XZY"){const f=o*l,u=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+_,t[5]=o*h,t[9]=u*d-g,t[2]=g*d-u,t[6]=a*h,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bu,e,wu)}lookAt(e,t,n){const i=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),kn.crossVectors(n,jt),kn.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),kn.crossVectors(n,jt)),kn.normalize(),Is.crossVectors(jt,kn),i[0]=kn.x,i[4]=Is.x,i[8]=jt.x,i[1]=kn.y,i[5]=Is.y,i[9]=jt.y,i[2]=kn.z,i[6]=Is.z,i[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],_=n[6],p=n[10],m=n[14],S=n[3],y=n[7],x=n[11],T=n[15],A=i[0],R=i[4],L=i[8],E=i[12],M=i[1],I=i[5],V=i[9],N=i[13],z=i[2],W=i[6],B=i[10],q=i[14],Z=i[3],ue=i[7],te=i[11],Se=i[15];return r[0]=o*A+a*M+l*z+c*Z,r[4]=o*R+a*I+l*W+c*ue,r[8]=o*L+a*V+l*B+c*te,r[12]=o*E+a*N+l*q+c*Se,r[1]=h*A+d*M+f*z+u*Z,r[5]=h*R+d*I+f*W+u*ue,r[9]=h*L+d*V+f*B+u*te,r[13]=h*E+d*N+f*q+u*Se,r[2]=g*A+_*M+p*z+m*Z,r[6]=g*R+_*I+p*W+m*ue,r[10]=g*L+_*V+p*B+m*te,r[14]=g*E+_*N+p*q+m*Se,r[3]=S*A+y*M+x*z+T*Z,r[7]=S*R+y*I+x*W+T*ue,r[11]=S*L+y*V+x*B+T*te,r[15]=S*E+y*N+x*q+T*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+r*l*d-i*c*d-r*a*f+n*c*f+i*a*u-n*l*u)+_*(+t*l*u-t*c*f+r*o*f-i*o*u+i*c*h-r*l*h)+p*(+t*c*d-t*a*u-r*o*d+n*o*u+r*a*h-n*c*h)+m*(-i*a*h-t*l*d+t*a*f+i*o*d-n*o*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],g=e[12],_=e[13],p=e[14],m=e[15],S=d*p*c-_*f*c+_*l*u-a*p*u-d*l*m+a*f*m,y=g*f*c-h*p*c-g*l*u+o*p*u+h*l*m-o*f*m,x=h*_*c-g*d*c+g*a*u-o*_*u-h*a*m+o*d*m,T=g*d*l-h*_*l-g*a*f+o*_*f+h*a*p-o*d*p,A=t*S+n*y+i*x+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=S*R,e[1]=(_*f*r-d*p*r-_*i*u+n*p*u+d*i*m-n*f*m)*R,e[2]=(a*p*r-_*l*r+_*i*c-n*p*c-a*i*m+n*l*m)*R,e[3]=(d*l*r-a*f*r-d*i*c+n*f*c+a*i*u-n*l*u)*R,e[4]=y*R,e[5]=(h*p*r-g*f*r+g*i*u-t*p*u-h*i*m+t*f*m)*R,e[6]=(g*l*r-o*p*r-g*i*c+t*p*c+o*i*m-t*l*m)*R,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*u+t*l*u)*R,e[8]=x*R,e[9]=(g*d*r-h*_*r-g*n*u+t*_*u+h*n*m-t*d*m)*R,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*m+t*a*m)*R,e[11]=(h*a*r-o*d*r-h*n*c+t*d*c+o*n*u-t*a*u)*R,e[12]=T*R,e[13]=(h*_*i-g*d*i+g*n*f-t*_*f-h*n*p+t*d*p)*R,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*p-t*a*p)*R,e[15]=(o*d*i-h*a*i+h*n*l-t*d*l-o*n*f+t*a*f)*R,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,g=r*d,_=o*h,p=o*d,m=a*d,S=l*c,y=l*h,x=l*d,T=n.x,A=n.y,R=n.z;return i[0]=(1-(_+m))*T,i[1]=(u+x)*T,i[2]=(g-y)*T,i[3]=0,i[4]=(u-x)*A,i[5]=(1-(f+m))*A,i[6]=(p+S)*A,i[7]=0,i[8]=(g+y)*R,i[9]=(p-S)*R,i[10]=(1-(f+_))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Ti.set(i[0],i[1],i[2]).length();const o=Ti.set(i[4],i[5],i[6]).length(),a=Ti.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],un.copy(this);const c=1/r,h=1/o,d=1/a;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=d,un.elements[9]*=d,un.elements[10]*=d,t.setFromRotationMatrix(un),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ln){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i);let u,g;if(a===Ln)u=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===fr)u=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ln){const l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(o-r),f=(t+e)*c,u=(n+i)*h;let g,_;if(a===Ln)g=(o+r)*d,_=-2*d;else if(a===fr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ti=new v,un=new ct,bu=new v(0,0,0),wu=new v(1,1,1),kn=new v,Is=new v,jt=new v,Ha=new ct,Ga=new $n;class Sn{constructor(e=0,t=0,n=0,i=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ha.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ha,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ga.setFromEuler(this),this.setFromQuaternion(Ga,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class da{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Eu=0;const Va=new v,Ri=new $n,An=new ct,Ds=new v,is=new v,Au=new v,Tu=new $n,Wa=new v(1,0,0),Xa=new v(0,1,0),Za=new v(0,0,1),Ya={type:"added"},Ru={type:"removed"},Pi={type:"childadded",child:null},Or={type:"childremoved",child:null};class Lt extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new v,t=new Sn,n=new $n,i=new v(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ct},normalMatrix:{value:new We}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.premultiply(Ri),this}rotateX(e){return this.rotateOnAxis(Wa,e)}rotateY(e){return this.rotateOnAxis(Xa,e)}rotateZ(e){return this.rotateOnAxis(Za,e)}translateOnAxis(e,t){return Va.copy(e).applyQuaternion(this.quaternion),this.position.add(Va.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wa,e)}translateY(e){return this.translateOnAxis(Xa,e)}translateZ(e){return this.translateOnAxis(Za,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ds.copy(e):Ds.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(is,Ds,this.up):An.lookAt(Ds,is,this.up),this.quaternion.setFromRotationMatrix(An),i&&(An.extractRotation(i.matrixWorld),Ri.setFromRotationMatrix(An),this.quaternion.premultiply(Ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ya),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ru),Or.child=e,this.dispatchEvent(Or),Or.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ya),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,e,Au),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,Tu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Lt.DEFAULT_UP=new v(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new v,Tn=new v,Nr=new v,Rn=new v,Ci=new v,Li=new v,qa=new v,Ur=new v,Fr=new v,Br=new v,zr=new Et,kr=new Et,Hr=new Et;class mn{constructor(e=new v,t=new v,n=new v){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),dn.subVectors(e,t),i.cross(dn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){dn.subVectors(i,t),Tn.subVectors(n,t),Nr.subVectors(e,t);const o=dn.dot(dn),a=dn.dot(Tn),l=dn.dot(Nr),c=Tn.dot(Tn),h=Tn.dot(Nr),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rn.x),l.addScaledVector(o,Rn.y),l.addScaledVector(a,Rn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return zr.setScalar(0),kr.setScalar(0),Hr.setScalar(0),zr.fromBufferAttribute(e,t),kr.fromBufferAttribute(e,n),Hr.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(zr,r.x),o.addScaledVector(kr,r.y),o.addScaledVector(Hr,r.z),o}static isFrontFacing(e,t,n,i){return dn.subVectors(n,t),Tn.subVectors(e,t),dn.cross(Tn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),dn.cross(Tn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return mn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Ci.subVectors(i,n),Li.subVectors(r,n),Ur.subVectors(e,n);const l=Ci.dot(Ur),c=Li.dot(Ur);if(l<=0&&c<=0)return t.copy(n);Fr.subVectors(e,i);const h=Ci.dot(Fr),d=Li.dot(Fr);if(h>=0&&d<=h)return t.copy(i);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ci,o);Br.subVectors(e,r);const u=Ci.dot(Br),g=Li.dot(Br);if(g>=0&&u<=g)return t.copy(r);const _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Li,a);const p=h*g-u*d;if(p<=0&&d-h>=0&&u-g>=0)return qa.subVectors(r,i),a=(d-h)/(d-h+(u-g)),t.copy(i).addScaledVector(qa,a);const m=1/(p+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(Ci,o).addScaledVector(Li,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Pc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Os={h:0,s:0,l:0};function Gr(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class He{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=ua(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Gr(o,r,e+1/3),this.g=Gr(o,r,e),this.b=Gr(o,r,e-1/3)}return rt.toWorkingColorSpace(this,i),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const n=Pc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=In(e.r),this.g=In(e.g),this.b=In(e.b),this}copyLinearToSRGB(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return rt.fromWorkingColorSpace(kt.copy(this),e),Math.round(Xe(kt.r*255,0,255))*65536+Math.round(Xe(kt.g*255,0,255))*256+Math.round(Xe(kt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(kt.copy(this),t);const n=kt.r,i=kt.g,r=kt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=Ht){rt.fromWorkingColorSpace(kt.copy(this),e);const t=kt.r,n=kt.g,i=kt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(Os);const n=us(Hn.h,Os.h,t),i=us(Hn.s,Os.s,t),r=us(Hn.l,Os.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kt=new He;He.NAMES=Pc;let Pu=0;class xi extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=Hi,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=po,this.blendDst=mo,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Da,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==po&&(n.blendSrc=this.blendSrc),this.blendDst!==mo&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Da&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ds extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rt=new v,Ns=new ne;let Cu=0;class At{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oa,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ns.fromBufferAttribute(this,t),Ns.applyMatrix3(e),this.setXY(t,Ns.x,Ns.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),i=Wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),i=Wt(i,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oa&&(e.usage=this.usage),e}}class Cc extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Lc extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ft extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Lu=0;const nn=new ct,Vr=new Lt,Ii=new v,Kt=new vi,ss=new vi,Ot=new v;class Nt extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tc(e)?Lc:Cc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return Vr.lookAt(e),Vr.updateMatrix(),this.applyMatrix4(Vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(e){const n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(Kt.min,ss.min),Kt.expandByPoint(Ot),Ot.addVectors(Kt.max,ss.max),Kt.expandByPoint(Ot)):(Kt.expandByPoint(ss.min),Kt.expandByPoint(ss.max))}Kt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ot.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ot));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ot.fromBufferAttribute(a,c),l&&(Ii.fromBufferAttribute(e,c),Ot.add(Ii)),i=Math.max(i,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new v,l[L]=new v;const c=new v,h=new v,d=new v,f=new ne,u=new ne,g=new ne,_=new v,p=new v;function m(L,E,M){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,L),u.fromBufferAttribute(r,E),g.fromBufferAttribute(r,M),h.sub(c),d.sub(c),u.sub(f),g.sub(f);const I=1/(u.x*g.y-g.x*u.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(I),p.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(I),a[L].add(_),a[E].add(_),a[M].add(_),l[L].add(p),l[E].add(p),l[M].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,E=S.length;L<E;++L){const M=S[L],I=M.start,V=M.count;for(let N=I,z=I+V;N<z;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const y=new v,x=new v,T=new v,A=new v;function R(L){T.fromBufferAttribute(i,L),A.copy(T);const E=a[L];y.copy(E),y.sub(T.multiplyScalar(T.dot(E))).normalize(),x.crossVectors(A,E);const I=x.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,I)}for(let L=0,E=S.length;L<E;++L){const M=S[L],I=M.start,V=M.count;for(let N=I,z=I+V;N<z;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const i=new v,r=new v,o=new v,a=new v,l=new v,c=new v,h=new v,d=new v;if(e)for(let f=0,u=e.count;f<u;f+=3){const g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h);let u=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let m=0;m<h;m++)f[g++]=c[u++]}return new At(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $a=new ct,ei=new Ji,Us=new bs,ja=new v,Fs=new v,Bs=new v,zs=new v,Wr=new v,ks=new v,Ka=new v,Hs=new v;class H extends Lt{constructor(e=new Nt,t=new ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){ks.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(Wr.fromBufferAttribute(d,e),o?ks.addScaledVector(Wr,h):ks.addScaledVector(Wr.sub(t),h))}t.add(ks)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Us.copy(n.boundingSphere),Us.applyMatrix4(r),ei.copy(e.ray).recast(e.near),!(Us.containsPoint(ei.origin)===!1&&(ei.intersectSphere(Us,ja)===null||ei.origin.distanceToSquared(ja)>(e.far-e.near)**2))&&($a.copy(r).invert(),ei.copy(e.ray).applyMatrix4($a),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ei)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=o[p.materialIndex],S=Math.max(p.start,u.start),y=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let x=S,T=y;x<T;x+=3){const A=a.getX(x),R=a.getX(x+1),L=a.getX(x+2);i=Gs(this,m,e,n,c,h,d,A,R,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let p=g,m=_;p<m;p+=3){const S=a.getX(p),y=a.getX(p+1),x=a.getX(p+2);i=Gs(this,o,e,n,c,h,d,S,y,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=o[p.materialIndex],S=Math.max(p.start,u.start),y=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let x=S,T=y;x<T;x+=3){const A=x,R=x+1,L=x+2;i=Gs(this,m,e,n,c,h,d,A,R,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let p=g,m=_;p<m;p+=3){const S=p,y=p+1,x=p+2;i=Gs(this,o,e,n,c,h,d,S,y,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function Iu(s,e,t,n,i,r,o,a){let l;if(e.side===Zt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===yn,a),l===null)return null;Hs.copy(a),Hs.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Hs);return c<t.near||c>t.far?null:{distance:c,point:Hs.clone(),object:s}}function Gs(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Fs),s.getVertexPosition(l,Bs),s.getVertexPosition(c,zs);const h=Iu(s,e,t,n,Fs,Bs,zs,Ka);if(h){const d=new v;mn.getBarycoord(Ka,Fs,Bs,zs,d),i&&(h.uv=mn.getInterpolatedAttribute(i,a,l,c,d,new ne)),r&&(h.uv1=mn.getInterpolatedAttribute(r,a,l,c,d,new ne)),o&&(h.normal=mn.getInterpolatedAttribute(o,a,l,c,d,new v),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new v,materialIndex:0};mn.getNormal(Fs,Bs,zs,f.normal),h.face=f,h.barycoord=d}return h}class Ke extends Nt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let f=0,u=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(d,2));function g(_,p,m,S,y,x,T,A,R,L,E){const M=x/R,I=T/L,V=x/2,N=T/2,z=A/2,W=R+1,B=L+1;let q=0,Z=0;const ue=new v;for(let te=0;te<B;te++){const Se=te*I-N;for(let Oe=0;Oe<W;Oe++){const ze=Oe*M-V;ue[_]=ze*S,ue[p]=Se*y,ue[m]=z,c.push(ue.x,ue.y,ue.z),ue[_]=0,ue[p]=0,ue[m]=A>0?1:-1,h.push(ue.x,ue.y,ue.z),d.push(Oe/R),d.push(1-te/L),q+=1}}for(let te=0;te<L;te++)for(let Se=0;Se<R;Se++){const Oe=f+Se+W*te,ze=f+Se+W*(te+1),j=f+(Se+1)+W*(te+1),ce=f+(Se+1)+W*te;l.push(Oe,ze,ce),l.push(ze,j,ce),Z+=6}a.addGroup(u,Z,E),u+=Z,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ke(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ki(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Xt(s){const e={};for(let t=0;t<s.length;t++){const n=Ki(s[t]);for(const i in n)e[i]=n[i]}return e}function Du(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ic(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const Ou={clone:Ki,merge:Xt};var Nu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nu,this.fragmentShader=Uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=Du(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Dc extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Ln}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new v,Ja=new ne,Qa=new ne;class rn extends Dc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,Ja,Qa),t.subVectors(Qa,Ja)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(hs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Di=-90,Oi=1;class Fu extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new rn(Di,Oi,e,t);i.layers=this.layers,this.add(i);const r=new rn(Di,Oi,e,t);r.layers=this.layers,this.add(r);const o=new rn(Di,Oi,e,t);o.layers=this.layers,this.add(o);const a=new rn(Di,Oi,e,t);a.layers=this.layers,this.add(a);const l=new rn(Di,Oi,e,t);l.layers=this.layers,this.add(l);const c=new rn(Di,Oi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Oc extends Gt{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Xi,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bu extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Oc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ke(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:Yn});r.uniforms.tEquirect.value=t;const o=new H(i,r),a=t.minFilter;return t.minFilter===Xn&&(t.minFilter=gn),new Fu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class ve extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zu={type:"move"};class Xr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new v,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new v),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new v,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new v),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zu)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class mr extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Zr=new v,ku=new v,Hu=new We;class Vn{constructor(e=new v(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Zr.subVectors(n,t).cross(ku.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Zr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Hu.getNormalMatrix(e),i=this.coplanarPoint(Zr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ti=new bs,Vs=new v;class fa{constructor(e=new Vn,t=new Vn,n=new Vn,i=new Vn,r=new Vn,o=new Vn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],d=i[6],f=i[7],u=i[8],g=i[9],_=i[10],p=i[11],m=i[12],S=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-r,f-c,p-u,x-m).normalize(),n[1].setComponents(l+r,f+c,p+u,x+m).normalize(),n[2].setComponents(l+o,f+h,p+g,x+S).normalize(),n[3].setComponents(l-o,f-h,p-g,x-S).normalize(),n[4].setComponents(l-a,f-d,p-_,x-y).normalize(),t===Ln)n[5].setComponents(l+a,f+d,p+_,x+y).normalize();else if(t===fr)n[5].setComponents(a,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(e){return ti.center.set(0,0,0),ti.radius=.7071067811865476,ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Vs.x=i.normal.x>0?e.max.x:e.min.x,Vs.y=i.normal.y>0?e.max.y:e.min.y,Vs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class pa extends xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const gr=new v,_r=new v,el=new ct,rs=new Ji,Ws=new bs,Yr=new v,tl=new v;class Gu extends Lt{constructor(e=new Nt,t=new pa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)gr.fromBufferAttribute(t,i-1),_r.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=gr.distanceTo(_r);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(i),Ws.radius+=r,e.ray.intersectsSphere(Ws)===!1)return;el.copy(i).invert(),rs.copy(e.ray).applyMatrix4(el);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=u,p=g-1;_<p;_+=c){const m=h.getX(_),S=h.getX(_+1),y=Xs(this,e,rs,l,m,S,_);y&&t.push(y)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(u),m=Xs(this,e,rs,l,_,p,g-1);m&&t.push(m)}}else{const u=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=u,p=g-1;_<p;_+=c){const m=Xs(this,e,rs,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=Xs(this,e,rs,l,g-1,u,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Xs(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(gr.fromBufferAttribute(a,i),_r.fromBufferAttribute(a,r),t.distanceSqToSegment(gr,_r,Yr,tl)>n)return;Yr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Yr);if(!(c<e.near||c>e.far))return{distance:c,point:tl.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const nl=new v,il=new v;class Nc extends Gu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)nl.fromBufferAttribute(t,i),il.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+nl.distanceTo(il);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Uc extends xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const sl=new ct,Ko=new Ji,Zs=new bs,Ys=new v;class Vu extends Lt{constructor(e=new Nt,t=new Uc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(i),Zs.radius+=r,e.ray.intersectsSphere(Zs)===!1)return;sl.copy(i).invert(),Ko.copy(e.ray).applyMatrix4(sl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=f,_=u;g<_;g++){const p=c.getX(g);Ys.fromBufferAttribute(d,p),rl(Ys,p,l,i,e,t,this)}}else{const f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let g=f,_=u;g<_;g++)Ys.fromBufferAttribute(d,g),rl(Ys,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function rl(s,e,t,n,i,r,o){const a=Ko.distanceSqToPoint(s);if(a<t){const l=new v;Ko.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class qr extends Gt{constructor(e,t,n,i,r,o,a,l,c,h,d,f){super(null,o,a,l,c,h,i,r,d,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class Fc extends Gt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bc extends Gt{constructor(e,t,n,i,r,o,a,l,c,h=Gi){if(h!==Gi&&h!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gi&&(n=fi),n===void 0&&h===$i&&(n=qi),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,u=(o-h)/f;return(i+u)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ne:new v);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new v,i=[],r=[],o=[],a=new v,l=new ct;for(let u=0;u<=e;u++){const g=u/e;i[u]=this.getTangentAt(g,new v)}r[0]=new v,o[0]=new v;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Xe(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(i[u],r[u])}if(t===!0){let u=Math.acos(Xe(r[0].dot(r[e]),-1,1));u/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],u*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ma extends Mn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ne){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Wu extends ma{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ga(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,i(o,a,f,u)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const qs=new v,$r=new ga,jr=new ga,Kr=new ga;class Xu extends Mn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new v){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(qs.subVectors(i[0],i[1]).add(i[0]),c=qs);const d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(qs.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=qs),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),$r.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,_,p),jr.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,_,p),Kr.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&($r.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),jr.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Kr.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set($r.calc(l),jr.calc(l),Kr.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new v().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ol(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Zu(s,e){const t=1-s;return t*t*e}function Yu(s,e){return 2*(1-s)*s*e}function qu(s,e){return s*s*e}function fs(s,e,t,n){return Zu(s,e)+Yu(s,t)+qu(s,n)}function $u(s,e){const t=1-s;return t*t*t*e}function ju(s,e){const t=1-s;return 3*t*t*s*e}function Ku(s,e){return 3*(1-s)*s*s*e}function Ju(s,e){return s*s*s*e}function ps(s,e,t,n,i){return $u(s,e)+ju(s,t)+Ku(s,n)+Ju(s,i)}class zc extends Mn{constructor(e=new ne,t=new ne,n=new ne,i=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ne){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ps(e,i.x,r.x,o.x,a.x),ps(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qu extends Mn{constructor(e=new v,t=new v,n=new v,i=new v){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new v){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ps(e,i.x,r.x,o.x,a.x),ps(e,i.y,r.y,o.y,a.y),ps(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class kc extends Mn{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ed extends Mn{constructor(e=new v,t=new v){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new v){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new v){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hc extends Mn{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(fs(e,i.x,r.x,o.x),fs(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class td extends Mn{constructor(e=new v,t=new v,n=new v){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new v){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(fs(e,i.x,r.x,o.x),fs(e,i.y,r.y,o.y),fs(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gc extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(ol(a,l.x,c.x,h.x,d.x),ol(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ne().fromArray(i))}return this}}var Jo=Object.freeze({__proto__:null,ArcCurve:Wu,CatmullRomCurve3:Xu,CubicBezierCurve:zc,CubicBezierCurve3:Qu,EllipseCurve:ma,LineCurve:kc,LineCurve3:ed,QuadraticBezierCurve:Hc,QuadraticBezierCurve3:td,SplineCurve:Gc});class nd extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Jo[i.type]().fromJSON(i))}return this}}class Qo extends nd{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new kc(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Hc(this.currentPoint.clone(),new ne(e,t),new ne(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new zc(this.currentPoint.clone(),new ne(e,t),new ne(n,i),new ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Gc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new ma(e,t,n,i,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ws extends Nt{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Xe(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,d=new v,f=new ne,u=new v,g=new v,_=new v;let p=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:p=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,u.x=m*1,u.y=-p,u.z=m*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:p=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(g)}for(let S=0;S<=t;S++){const y=n+S*h*i,x=Math.sin(y),T=Math.cos(y);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*x,d.y=e[A].y,d.z=e[A].x*T,o.push(d.x,d.y,d.z),f.x=S/t,f.y=A/(e.length-1),a.push(f.x,f.y);const R=l[3*A+0]*x,L=l[3*A+1],E=l[3*A+0]*T;c.push(R,L,E)}}for(let S=0;S<t;S++)for(let y=0;y<e.length-1;y++){const x=y+S*e.length,T=x,A=x+e.length,R=x+e.length+1,L=x+1;r.push(T,A,L),r.push(R,L,A)}this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ws(e.points,e.segments,e.phiStart,e.phiLength)}}class _a extends ws{constructor(e=1,t=1,n=4,i=8){const r=new Qo;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new _a(e.radius,e.length,e.capSegments,e.radialSegments)}}class fe extends Nt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],f=[],u=[];let g=0;const _=[],p=n/2;let m=0;S(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(u,2));function S(){const x=new v,T=new v;let A=0;const R=(t-e)/n;for(let L=0;L<=r;L++){const E=[],M=L/r,I=M*(t-e)+e;for(let V=0;V<=i;V++){const N=V/i,z=N*l+a,W=Math.sin(z),B=Math.cos(z);T.x=I*W,T.y=-M*n+p,T.z=I*B,d.push(T.x,T.y,T.z),x.set(W,R,B).normalize(),f.push(x.x,x.y,x.z),u.push(N,1-M),E.push(g++)}_.push(E)}for(let L=0;L<i;L++)for(let E=0;E<r;E++){const M=_[E][L],I=_[E+1][L],V=_[E+1][L+1],N=_[E][L+1];(e>0||E!==0)&&(h.push(M,I,N),A+=3),(t>0||E!==r-1)&&(h.push(I,V,N),A+=3)}c.addGroup(m,A,0),m+=A}function y(x){const T=g,A=new ne,R=new v;let L=0;const E=x===!0?e:t,M=x===!0?1:-1;for(let V=1;V<=i;V++)d.push(0,p*M,0),f.push(0,M,0),u.push(.5,.5),g++;const I=g;for(let V=0;V<=i;V++){const z=V/i*l+a,W=Math.cos(z),B=Math.sin(z);R.x=E*B,R.y=p*M,R.z=E*W,d.push(R.x,R.y,R.z),f.push(0,M,0),A.x=W*.5+.5,A.y=B*.5*M+.5,u.push(A.x,A.y),g++}for(let V=0;V<i;V++){const N=T+V,z=I+V;x===!0?h.push(z,z+1,N):h.push(z+1,z,N),L+=3}c.addGroup(m,L,x===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fe(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vc extends Qo{constructor(e){super(e),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Qo().fromJSON(i))}return this}}class id{static triangulate(e,t,n=2){const i=t&&t.length,r=i?t[0]*n:e.length;let o=Wc(e,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let l,c,h,d,f,u,g;if(i&&(o=ld(e,t,o,n)),e.length>80*n){l=h=e[0],c=d=e[1];for(let _=n;_<r;_+=n)f=e[_],u=e[_+1],f<l&&(l=f),u<c&&(c=u),f>h&&(h=f),u>d&&(d=u);g=Math.max(h-l,d-c),g=g!==0?32767/g:0}return vs(o,a,n,l,c,g,0),a}}function Wc(s,e,t,n,i){let r,o;if(i===xd(s,e,t,n)>0)for(r=e;r<t;r+=n)o=al(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=al(r,s[r],s[r+1],o);return o&&Mr(o,o.next)&&(ys(o),o=o.next),o}function mi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Mr(t,t.next)||Mt(t.prev,t,t.next)===0)){if(ys(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function vs(s,e,t,n,i,r,o){if(!s)return;!o&&r&&fd(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?rd(s,n,i,r):sd(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),ys(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=od(mi(s),e,t),vs(s,e,t,n,i,r,2)):o===2&&ad(s,e,t,n,i,r):vs(mi(s),e,t,n,i,r,1);break}}}function sd(s){const e=s.prev,t=s,n=s.next;if(Mt(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,f=i>r?i>o?i:o:r>o?r:o,u=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&Bi(i,a,r,l,o,c,g.x,g.y)&&Mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function rd(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Mt(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,d=r.y,f=o.y,u=a<l?a<c?a:c:l<c?l:c,g=h<d?h<f?h:f:d<f?d:f,_=a>l?a>c?a:c:l>c?l:c,p=h>d?h>f?h:f:d>f?d:f,m=ea(u,g,e,t,n),S=ea(_,p,e,t,n);let y=s.prevZ,x=s.nextZ;for(;y&&y.z>=m&&x&&x.z<=S;){if(y.x>=u&&y.x<=_&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&Bi(a,h,l,d,c,f,y.x,y.y)&&Mt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=u&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&Bi(a,h,l,d,c,f,x.x,x.y)&&Mt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=m;){if(y.x>=u&&y.x<=_&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&Bi(a,h,l,d,c,f,y.x,y.y)&&Mt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=S;){if(x.x>=u&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&Bi(a,h,l,d,c,f,x.x,x.y)&&Mt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function od(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Mr(i,r)&&Xc(i,n,n.next,r)&&xs(i,r)&&xs(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ys(n),ys(n.next),n=s=r),n=n.next}while(n!==s);return mi(n)}function ad(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gd(o,a)){let l=Zc(o,a);o=mi(o,o.next),l=mi(l,l.next),vs(o,e,t,n,i,r,0),vs(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function ld(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Wc(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(md(c));for(i.sort(cd),r=0;r<i.length;r++)t=hd(i[r],t);return t}function cd(s,e){return s.x-e.x}function hd(s,e){const t=ud(s,e);if(!t)return e;const n=Zc(t,s);return mi(n,n.next),mi(t,t.next)}function ud(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,d;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&Bi(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),xs(t,s)&&(d<h||d===h&&(t.x>i.x||t.x===i.x&&dd(i,t)))&&(i=t,h=d)),t=t.next;while(t!==a);return i}function dd(s,e){return Mt(s.prev,s,e.prev)<0&&Mt(e.next,s,s.next)<0}function fd(s,e,t,n){let i=s;do i.z===0&&(i.z=ea(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,pd(i)}function pd(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function ea(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function md(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Bi(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function gd(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!_d(s,e)&&(xs(s,e)&&xs(e,s)&&vd(s,e)&&(Mt(s.prev,s,e.prev)||Mt(s,e.prev,e))||Mr(s,e)&&Mt(s.prev,s,s.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Mr(s,e){return s.x===e.x&&s.y===e.y}function Xc(s,e,t,n){const i=js(Mt(s,e,t)),r=js(Mt(s,e,n)),o=js(Mt(t,n,s)),a=js(Mt(t,n,e));return!!(i!==r&&o!==a||i===0&&$s(s,t,e)||r===0&&$s(s,n,e)||o===0&&$s(t,s,n)||a===0&&$s(t,e,n))}function $s(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function js(s){return s>0?1:s<0?-1:0}function _d(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Xc(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function xs(s,e){return Mt(s.prev,s,s.next)<0?Mt(s,e,s.next)>=0&&Mt(s,s.prev,e)>=0:Mt(s,e,s.prev)<0||Mt(s,s.next,e)<0}function vd(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Zc(s,e){const t=new ta(s.i,s.x,s.y),n=new ta(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function al(s,e,t,n){const i=new ta(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ys(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ta(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function xd(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class ms{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return ms.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];ll(e),cl(n,e);let o=e.length;t.forEach(ll);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,cl(n,t[l]);const a=id.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function ll(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function cl(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class va extends Nt{constructor(e=new Vc([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new ft(i,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:yd;let y,x=!1,T,A,R,L;m&&(y=m.getSpacedPoints(h),x=!0,f=!1,T=m.computeFrenetFrames(h,!1),A=new v,R=new v,L=new v),f||(p=0,u=0,g=0,_=0);const E=a.extractPoints(c);let M=E.shape;const I=E.holes;if(!ms.isClockWise(M)){M=M.reverse();for(let Q=0,ie=I.length;Q<ie;Q++){const C=I[Q];ms.isClockWise(C)&&(I[Q]=C.reverse())}}const N=ms.triangulateShape(M,I),z=M;for(let Q=0,ie=I.length;Q<ie;Q++){const C=I[Q];M=M.concat(C)}function W(Q,ie,C){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ie,C)}const B=M.length,q=N.length;function Z(Q,ie,C){let Ce,re,Ee;const de=Q.x-ie.x,Ne=Q.y-ie.y,xe=C.x-Q.x,P=C.y-Q.y,b=de*de+Ne*Ne,k=de*P-Ne*xe;if(Math.abs(k)>Number.EPSILON){const $=Math.sqrt(b),se=Math.sqrt(xe*xe+P*P),K=ie.x-Ne/$,Le=ie.y+de/$,me=C.x-P/se,be=C.y+xe/se,Qe=((me-K)*P-(be-Le)*xe)/(de*P-Ne*xe);Ce=K+de*Qe-Q.x,re=Le+Ne*Qe-Q.y;const le=Ce*Ce+re*re;if(le<=2)return new ne(Ce,re);Ee=Math.sqrt(le/2)}else{let $=!1;de>Number.EPSILON?xe>Number.EPSILON&&($=!0):de<-Number.EPSILON?xe<-Number.EPSILON&&($=!0):Math.sign(Ne)===Math.sign(P)&&($=!0),$?(Ce=-Ne,re=de,Ee=Math.sqrt(b)):(Ce=de,re=Ne,Ee=Math.sqrt(b/2))}return new ne(Ce/Ee,re/Ee)}const ue=[];for(let Q=0,ie=z.length,C=ie-1,Ce=Q+1;Q<ie;Q++,C++,Ce++)C===ie&&(C=0),Ce===ie&&(Ce=0),ue[Q]=Z(z[Q],z[C],z[Ce]);const te=[];let Se,Oe=ue.concat();for(let Q=0,ie=I.length;Q<ie;Q++){const C=I[Q];Se=[];for(let Ce=0,re=C.length,Ee=re-1,de=Ce+1;Ce<re;Ce++,Ee++,de++)Ee===re&&(Ee=0),de===re&&(de=0),Se[Ce]=Z(C[Ce],C[Ee],C[de]);te.push(Se),Oe=Oe.concat(Se)}for(let Q=0;Q<p;Q++){const ie=Q/p,C=u*Math.cos(ie*Math.PI/2),Ce=g*Math.sin(ie*Math.PI/2)+_;for(let re=0,Ee=z.length;re<Ee;re++){const de=W(z[re],ue[re],Ce);he(de.x,de.y,-C)}for(let re=0,Ee=I.length;re<Ee;re++){const de=I[re];Se=te[re];for(let Ne=0,xe=de.length;Ne<xe;Ne++){const P=W(de[Ne],Se[Ne],Ce);he(P.x,P.y,-C)}}}const ze=g+_;for(let Q=0;Q<B;Q++){const ie=f?W(M[Q],Oe[Q],ze):M[Q];x?(R.copy(T.normals[0]).multiplyScalar(ie.x),A.copy(T.binormals[0]).multiplyScalar(ie.y),L.copy(y[0]).add(R).add(A),he(L.x,L.y,L.z)):he(ie.x,ie.y,0)}for(let Q=1;Q<=h;Q++)for(let ie=0;ie<B;ie++){const C=f?W(M[ie],Oe[ie],ze):M[ie];x?(R.copy(T.normals[Q]).multiplyScalar(C.x),A.copy(T.binormals[Q]).multiplyScalar(C.y),L.copy(y[Q]).add(R).add(A),he(L.x,L.y,L.z)):he(C.x,C.y,d/h*Q)}for(let Q=p-1;Q>=0;Q--){const ie=Q/p,C=u*Math.cos(ie*Math.PI/2),Ce=g*Math.sin(ie*Math.PI/2)+_;for(let re=0,Ee=z.length;re<Ee;re++){const de=W(z[re],ue[re],Ce);he(de.x,de.y,d+C)}for(let re=0,Ee=I.length;re<Ee;re++){const de=I[re];Se=te[re];for(let Ne=0,xe=de.length;Ne<xe;Ne++){const P=W(de[Ne],Se[Ne],Ce);x?he(P.x,P.y+y[h-1].y,y[h-1].x+C):he(P.x,P.y,d+C)}}}j(),ce();function j(){const Q=i.length/3;if(f){let ie=0,C=B*ie;for(let Ce=0;Ce<q;Ce++){const re=N[Ce];D(re[2]+C,re[1]+C,re[0]+C)}ie=h+p*2,C=B*ie;for(let Ce=0;Ce<q;Ce++){const re=N[Ce];D(re[0]+C,re[1]+C,re[2]+C)}}else{for(let ie=0;ie<q;ie++){const C=N[ie];D(C[2],C[1],C[0])}for(let ie=0;ie<q;ie++){const C=N[ie];D(C[0]+B*h,C[1]+B*h,C[2]+B*h)}}n.addGroup(Q,i.length/3-Q,0)}function ce(){const Q=i.length/3;let ie=0;we(z,ie),ie+=z.length;for(let C=0,Ce=I.length;C<Ce;C++){const re=I[C];we(re,ie),ie+=re.length}n.addGroup(Q,i.length/3-Q,1)}function we(Q,ie){let C=Q.length;for(;--C>=0;){const Ce=C;let re=C-1;re<0&&(re=Q.length-1);for(let Ee=0,de=h+p*2;Ee<de;Ee++){const Ne=B*Ee,xe=B*(Ee+1),P=ie+Ce+Ne,b=ie+re+Ne,k=ie+re+xe,$=ie+Ce+xe;J(P,b,k,$)}}}function he(Q,ie,C){l.push(Q),l.push(ie),l.push(C)}function D(Q,ie,C){ae(Q),ae(ie),ae(C);const Ce=i.length/3,re=S.generateTopUV(n,i,Ce-3,Ce-2,Ce-1);Ge(re[0]),Ge(re[1]),Ge(re[2])}function J(Q,ie,C,Ce){ae(Q),ae(ie),ae(Ce),ae(ie),ae(C),ae(Ce);const re=i.length/3,Ee=S.generateSideWallUV(n,i,re-6,re-3,re-2,re-1);Ge(Ee[0]),Ge(Ee[1]),Ge(Ee[3]),Ge(Ee[1]),Ge(Ee[2]),Ge(Ee[3])}function ae(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function Ge(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sd(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Jo[i.type]().fromJSON(i)),new va(n,e.options)}}const yd={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ne(r,o),new ne(a,l),new ne(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[i*3],u=e[i*3+1],g=e[i*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ne(o,1-l),new ne(c,1-d),new ne(f,1-g),new ne(_,1-m)]:[new ne(a,1-l),new ne(h,1-d),new ne(u,1-g),new ne(p,1-m)]}};function Sd(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class di extends Nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=e/a,f=t/l,u=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const S=m*f-o;for(let y=0;y<c;y++){const x=y*d-r;g.push(x,-S,0),_.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){const y=S+c*m,x=S+c*(m+1),T=S+1+c*(m+1),A=S+1+c*m;u.push(y,x,A),u.push(x,T,A)}this.setIndex(u),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ft extends Nt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new v,f=new v,u=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const S=[],y=m/n;let x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){const A=T/t;d.x=-e*Math.cos(i+A*r)*Math.sin(o+y*a),d.y=e*Math.cos(o+y*a),d.z=e*Math.sin(i+A*r)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),p.push(A+x,1-y),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const y=h[m][S+1],x=h[m][S],T=h[m+1][S],A=h[m+1][S+1];(m!==0||o>0)&&u.push(y,x,A),(m!==n-1||l<Math.PI)&&u.push(x,T,A)}this.setIndex(u),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Un extends Nt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new v,d=new v,f=new v;for(let u=0;u<=n;u++)for(let g=0;g<=i;g++){const _=g/i*r,p=u/n*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(_),d.y=(e+t*Math.cos(p))*Math.sin(_),d.z=t*Math.sin(p),a.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=i;g++){const _=(i+1)*u+g-1,p=(i+1)*(u-1)+g-1,m=(i+1)*(u-1)+g,S=(i+1)*u+g;o.push(_,p,S),o.push(p,m,S)}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Un(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class pt extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Md extends pt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class bd extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wd extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ed extends pa{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}class Yc extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class hl extends Yc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Jr=new ct,ul=new v,dl=new v;class Ad{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fa,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ul.setFromMatrixPosition(e.matrixWorld),t.position.copy(ul),dl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dl),t.updateMatrixWorld(),Jr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class qc extends Dc{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Td extends Ad{constructor(){super(new qc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class os extends Yc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Td}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Rd extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const xa="\\[\\]\\.:\\/",Pd=new RegExp("["+xa+"]","g"),ya="[^"+xa+"]",Cd="[^"+xa.replace("\\.","")+"]",Ld=/((?:WC+[\/:])*)/.source.replace("WC",ya),Id=/(WCOD+)?/.source.replace("WCOD",Cd),Dd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ya),Od=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ya),Nd=new RegExp("^"+Ld+Id+Dd+Od+"$"),Ud=["material","materials","bones","map"];class Fd{constructor(e,t,n){const i=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class st{constructor(e,t,n){this.path=t,this.parsedPath=n||st.parseTrackName(t),this.node=st.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new st.Composite(e,t,n):new st(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pd,"")}static parseTrackName(e){const t=Nd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Ud.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=st.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}st.Composite=Fd;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const fl=new ct;class Bd{constructor(e,t,n=0,i=1/0){this.ray=new Ji(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fl),this}intersectObject(e,t=!0,n=[]){return na(e,this,n,t),n.sort(pl),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)na(e[i],this,n,t);return n.sort(pl),n}}function pl(s,e){return s.distance-e.distance}function na(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)na(r[o],e,t,!0)}}class ml{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Xe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class zd extends Nc{constructor(e=10,t=10,n=4473924,i=8947848){n=new He(n),i=new He(i);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,u=0,g=-a;f<=t;f++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);const _=f===r?n:i;_.toArray(c,u),u+=3,_.toArray(c,u),u+=3,_.toArray(c,u),u+=3,_.toArray(c,u),u+=3}const h=new Nt;h.setAttribute("position",new ft(l,3)),h.setAttribute("color",new ft(c,3));const d=new pa({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class kd extends gi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function gl(s,e,t,n){const i=Hd(n);switch(t){case vc:return s*e;case yc:return s*e;case Sc:return s*e*2;case Mc:return s*e/i.components*i.byteLength;case la:return s*e/i.components*i.byteLength;case bc:return s*e*2/i.components*i.byteLength;case ca:return s*e*2/i.components*i.byteLength;case xc:return s*e*3/i.components*i.byteLength;case on:return s*e*4/i.components*i.byteLength;case ha:return s*e*4/i.components*i.byteLength;case rr:case or:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ar:case lr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ao:case Ro:return Math.max(s,16)*Math.max(e,8)/4;case Eo:case To:return Math.max(s,8)*Math.max(e,8)/2;case Po:case Co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Lo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case No:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case zo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ko:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Go:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case cr:case Zo:case Yo:return Math.ceil(s/4)*Math.ceil(e/4)*16;case wc:case qo:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $o:case jo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hd(s){switch(s){case On:case mc:return{byteLength:1,components:1};case gs:case gc:case Ms:return{byteLength:2,components:1};case oa:case aa:return{byteLength:2,components:4};case fi:case ra:case Cn:return{byteLength:4,components:1};case _c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xr);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $c(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Gd(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){const g=d[f],_=d[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){const _=d[u];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kd=`#ifdef USE_BATCHING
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
#endif`,Jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nf=`#ifdef USE_IRIDESCENCE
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
#endif`,sf=`#ifdef USE_BUMPMAP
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ff=`#define PI 3.141592653589793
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
} // validated`,pf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mf=`vec3 transformedNormal = objectNormal;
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
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lf=`#ifdef USE_GRADIENTMAP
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
}`,If=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nf=`uniform bool receiveShadow;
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
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hf=`PhysicalMaterial material;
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
#endif`,Gf=`struct PhysicalMaterial {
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
}`,Vf=`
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
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qf=`#if defined( USE_POINTS_UV )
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
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`#ifdef USE_MORPHTARGETS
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
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dp=`#ifdef USE_NORMALMAP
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
#endif`,fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rp=`float getShadowMask() {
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
}`,Pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,Dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`#include <common>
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
}`,jp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Kp=`#define DISTANCE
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
}`,Jp=`#define DISTANCE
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`uniform float scale;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#define LAMBERT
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
}`,om=`#define LAMBERT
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
}`,am=`#define MATCAP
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
}`,lm=`#define MATCAP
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
}`,cm=`#define NORMAL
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
}`,hm=`#define NORMAL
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
}`,um=`#define PHONG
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
}`,dm=`#define PHONG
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
}`,fm=`#define STANDARD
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
}`,pm=`#define STANDARD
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
}`,mm=`#define TOON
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
}`,gm=`#define TOON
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
}`,_m=`uniform float size;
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
}`,vm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,ym=`uniform vec3 color;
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
}`,Sm=`uniform float rotation;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Vd,alphahash_pars_fragment:Wd,alphamap_fragment:Xd,alphamap_pars_fragment:Zd,alphatest_fragment:Yd,alphatest_pars_fragment:qd,aomap_fragment:$d,aomap_pars_fragment:jd,batching_pars_vertex:Kd,batching_vertex:Jd,begin_vertex:Qd,beginnormal_vertex:ef,bsdfs:tf,iridescence_fragment:nf,bumpmap_pars_fragment:sf,clipping_planes_fragment:rf,clipping_planes_pars_fragment:of,clipping_planes_pars_vertex:af,clipping_planes_vertex:lf,color_fragment:cf,color_pars_fragment:hf,color_pars_vertex:uf,color_vertex:df,common:ff,cube_uv_reflection_fragment:pf,defaultnormal_vertex:mf,displacementmap_pars_vertex:gf,displacementmap_vertex:_f,emissivemap_fragment:vf,emissivemap_pars_fragment:xf,colorspace_fragment:yf,colorspace_pars_fragment:Sf,envmap_fragment:Mf,envmap_common_pars_fragment:bf,envmap_pars_fragment:wf,envmap_pars_vertex:Ef,envmap_physical_pars_fragment:Uf,envmap_vertex:Af,fog_vertex:Tf,fog_pars_vertex:Rf,fog_fragment:Pf,fog_pars_fragment:Cf,gradientmap_pars_fragment:Lf,lightmap_pars_fragment:If,lights_lambert_fragment:Df,lights_lambert_pars_fragment:Of,lights_pars_begin:Nf,lights_toon_fragment:Ff,lights_toon_pars_fragment:Bf,lights_phong_fragment:zf,lights_phong_pars_fragment:kf,lights_physical_fragment:Hf,lights_physical_pars_fragment:Gf,lights_fragment_begin:Vf,lights_fragment_maps:Wf,lights_fragment_end:Xf,logdepthbuf_fragment:Zf,logdepthbuf_pars_fragment:Yf,logdepthbuf_pars_vertex:qf,logdepthbuf_vertex:$f,map_fragment:jf,map_pars_fragment:Kf,map_particle_fragment:Jf,map_particle_pars_fragment:Qf,metalnessmap_fragment:ep,metalnessmap_pars_fragment:tp,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:sp,morphtarget_pars_vertex:rp,morphtarget_vertex:op,normal_fragment_begin:ap,normal_fragment_maps:lp,normal_pars_fragment:cp,normal_pars_vertex:hp,normal_vertex:up,normalmap_pars_fragment:dp,clearcoat_normal_fragment_begin:fp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:_p,packing:vp,premultiplied_alpha_fragment:xp,project_vertex:yp,dithering_fragment:Sp,dithering_pars_fragment:Mp,roughnessmap_fragment:bp,roughnessmap_pars_fragment:wp,shadowmap_pars_fragment:Ep,shadowmap_pars_vertex:Ap,shadowmap_vertex:Tp,shadowmask_pars_fragment:Rp,skinbase_vertex:Pp,skinning_pars_vertex:Cp,skinning_vertex:Lp,skinnormal_vertex:Ip,specularmap_fragment:Dp,specularmap_pars_fragment:Op,tonemapping_fragment:Np,tonemapping_pars_fragment:Up,transmission_fragment:Fp,transmission_pars_fragment:Bp,uv_pars_fragment:zp,uv_pars_vertex:kp,uv_vertex:Hp,worldpos_vertex:Gp,background_vert:Vp,background_frag:Wp,backgroundCube_vert:Xp,backgroundCube_frag:Zp,cube_vert:Yp,cube_frag:qp,depth_vert:$p,depth_frag:jp,distanceRGBA_vert:Kp,distanceRGBA_frag:Jp,equirect_vert:Qp,equirect_frag:em,linedashed_vert:tm,linedashed_frag:nm,meshbasic_vert:im,meshbasic_frag:sm,meshlambert_vert:rm,meshlambert_frag:om,meshmatcap_vert:am,meshmatcap_frag:lm,meshnormal_vert:cm,meshnormal_frag:hm,meshphong_vert:um,meshphong_frag:dm,meshphysical_vert:fm,meshphysical_frag:pm,meshtoon_vert:mm,meshtoon_frag:gm,points_vert:_m,points_frag:vm,shadow_vert:xm,shadow_frag:ym,sprite_vert:Sm,sprite_frag:Mm},pe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},_n={basic:{uniforms:Xt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Xt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new He(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Xt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Xt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Xt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new He(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Xt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Xt([pe.points,pe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Xt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Xt([pe.common,pe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Xt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Xt([pe.sprite,pe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Xt([pe.common,pe.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Xt([pe.lights,pe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};_n.physical={uniforms:Xt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Ks={r:0,b:0,g:0},ni=new Sn,bm=new ct;function wm(s,e,t,n,i,r,o){const a=new He(0);let l=r===!0?0:1,c,h,d=null,f=0,u=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function _(y){let x=!1;const T=g(y);T===null?m(a,l):T&&T.isColor&&(m(T,1),x=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(y,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===yr)?(h===void 0&&(h=new H(new Ke(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Ki(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ni.copy(x.backgroundRotation),ni.x*=-1,ni.y*=-1,ni.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bm.makeRotationFromEuler(ni)),h.material.toneMapped=rt.getTransfer(T.colorSpace)!==ut,(d!==T||f!==T.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,d=T,f=T.version,u=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new H(new di(2,2),new Nn({name:"BackgroundMaterial",uniforms:Ki(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=rt.getTransfer(T.colorSpace)!==ut,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,d=T,f=T.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,x){y.getRGB(Ks,Ic(s)),n.buffers.color.setClear(Ks.r,Ks.g,Ks.b,x,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:_,addToRenderList:p,dispose:S}}function Em(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(M,I,V,N,z){let W=!1;const B=d(N,V,I);r!==B&&(r=B,c(r.object)),W=u(M,N,V,z),W&&g(M,N,V,z),z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(M,I,V,N),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function d(M,I,V){const N=V.wireframe===!0;let z=n[M.id];z===void 0&&(z={},n[M.id]=z);let W=z[I.id];W===void 0&&(W={},z[I.id]=W);let B=W[N];return B===void 0&&(B=f(l()),W[N]=B),B}function f(M){const I=[],V=[],N=[];for(let z=0;z<t;z++)I[z]=0,V[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:N,object:M,attributes:{},index:null}}function u(M,I,V,N){const z=r.attributes,W=I.attributes;let B=0;const q=V.getAttributes();for(const Z in q)if(q[Z].location>=0){const te=z[Z];let Se=W[Z];if(Se===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(Se=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(Se=M.instanceColor)),te===void 0||te.attribute!==Se||Se&&te.data!==Se.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function g(M,I,V,N){const z={},W=I.attributes;let B=0;const q=V.getAttributes();for(const Z in q)if(q[Z].location>=0){let te=W[Z];te===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(te=M.instanceColor));const Se={};Se.attribute=te,te&&te.data&&(Se.data=te.data),z[Z]=Se,B++}r.attributes=z,r.attributesNum=B,r.index=N}function _(){const M=r.newAttributes;for(let I=0,V=M.length;I<V;I++)M[I]=0}function p(M){m(M,0)}function m(M,I){const V=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;V[M]=1,N[M]===0&&(s.enableVertexAttribArray(M),N[M]=1),z[M]!==I&&(s.vertexAttribDivisor(M,I),z[M]=I)}function S(){const M=r.newAttributes,I=r.enabledAttributes;for(let V=0,N=I.length;V<N;V++)I[V]!==M[V]&&(s.disableVertexAttribArray(V),I[V]=0)}function y(M,I,V,N,z,W,B){B===!0?s.vertexAttribIPointer(M,I,V,z,W):s.vertexAttribPointer(M,I,V,N,z,W)}function x(M,I,V,N){_();const z=N.attributes,W=V.getAttributes(),B=I.defaultAttributeValues;for(const q in W){const Z=W[q];if(Z.location>=0){let ue=z[q];if(ue===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor)),ue!==void 0){const te=ue.normalized,Se=ue.itemSize,Oe=e.get(ue);if(Oe===void 0)continue;const ze=Oe.buffer,j=Oe.type,ce=Oe.bytesPerElement,we=j===s.INT||j===s.UNSIGNED_INT||ue.gpuType===ra;if(ue.isInterleavedBufferAttribute){const he=ue.data,D=he.stride,J=ue.offset;if(he.isInstancedInterleavedBuffer){for(let ae=0;ae<Z.locationSize;ae++)m(Z.location+ae,he.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ae=0;ae<Z.locationSize;ae++)p(Z.location+ae);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let ae=0;ae<Z.locationSize;ae++)y(Z.location+ae,Se/Z.locationSize,j,te,D*ce,(J+Se/Z.locationSize*ae)*ce,we)}else{if(ue.isInstancedBufferAttribute){for(let he=0;he<Z.locationSize;he++)m(Z.location+he,ue.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let he=0;he<Z.locationSize;he++)p(Z.location+he);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let he=0;he<Z.locationSize;he++)y(Z.location+he,Se/Z.locationSize,j,te,Se*ce,Se/Z.locationSize*he*ce,we)}}else if(B!==void 0){const te=B[q];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(Z.location,te);break;case 3:s.vertexAttrib3fv(Z.location,te);break;case 4:s.vertexAttrib4fv(Z.location,te);break;default:s.vertexAttrib1fv(Z.location,te)}}}}S()}function T(){L();for(const M in n){const I=n[M];for(const V in I){const N=I[V];for(const z in N)h(N[z].object),delete N[z];delete I[V]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const I=n[M.id];for(const V in I){const N=I[V];for(const z in N)h(N[z].object),delete N[z];delete I[V]}delete n[M.id]}function R(M){for(const I in n){const V=n[I];if(V[M.id]===void 0)continue;const N=V[M.id];for(const z in N)h(N[z].object),delete N[z];delete V[M.id]}}function L(){E(),o=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:p,disableUnusedAttributes:S}}function Am(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];t.update(u,n,1)}function l(c,h,d,f){if(d===0)return;const u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*f[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Tm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==on&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const L=R===Ms&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==On&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Cn&&!L)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function Rm(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Vn,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{const S=r?0:n,y=S*4;let x=m.clippingState||null;l.value=x,x=h(g,f,y,u);for(let T=0;T!==y;++T)x[T]=t[T];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=u+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,x=u;y!==_;++y,x+=4)o.copy(d[y]).applyMatrix4(S,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function Pm(s){let e=new WeakMap;function t(o,a){return a===bo?o.mapping=Xi:a===wo&&(o.mapping=Zi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===bo||a===wo)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Bu(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const zi=4,_l=[.125,.215,.35,.446,.526,.582],ui=20,Qr=new qc,vl=new He;let eo=null,to=0,no=0,io=!1;const li=(1+Math.sqrt(5))/2,Ni=1/li,xl=[new v(-li,Ni,0),new v(li,Ni,0),new v(-Ni,0,li),new v(Ni,0,li),new v(0,li,-Ni),new v(0,li,Ni),new v(-1,1,-1),new v(1,1,-1),new v(-1,1,1),new v(1,1,1)],Cm=new v;class ia{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=Cm}=r;eo=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ml(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(eo,to,no),this._renderer.xr.enabled=io,e.scissorTest=!1,Js(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===Zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),eo=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Ms,format:on,colorSpace:ji,depthBuffer:!1},i=yl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lm(r)),this._blurMaterial=Im(r,e,t)}return i}_compileMaterial(e){const t=new H(this._lodPlanes[0],e);this._renderer.compile(t,Qr)}_sceneToCubeUV(e,t,n,i,r){const l=new rn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(vl),d.toneMapping=qn,d.autoClear=!1;const g=new ds({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),_=new H(new Ke,g);let p=!1;const m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,p=!0):(g.color.copy(vl),p=!0);for(let S=0;S<6;S++){const y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));const x=this._cubeSize;Js(i,y*x,S>2?x:0,x,x),d.setRenderTarget(i),p&&d.render(_,l),d.render(e,l)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=u,d.autoClear=f,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Xi||e.mapping===Zi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ml()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new H(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Js(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Qr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xl[(i-r-1)%xl.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new H(this._lodPlanes[i],c),f=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ui-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):ui;p>ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ui}`);const m=[];let S=0;for(let R=0;R<ui;++R){const L=R/_,E=Math.exp(-L*L/2);m.push(E),R===0?S+=E:R<p&&(S+=2*E)}for(let R=0;R<m.length;R++)m[R]=m[R]/S;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const x=this._sizeLods[i],T=3*x*(i>y-zi?i-y+zi:0),A=4*(this._cubeSize-x);Js(t,T,A,3*x,2*x),l.setRenderTarget(t),l.render(d,Qr)}}function Lm(s){const e=[],t=[],n=[];let i=s;const r=s-zi+1+_l.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-zi?l=_l[o-s+zi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,_=3,p=2,m=1,S=new Float32Array(_*g*u),y=new Float32Array(p*g*u),x=new Float32Array(m*g*u);for(let A=0;A<u;A++){const R=A%3*2/3-1,L=A>2?0:-1,E=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];S.set(E,_*g*A),y.set(f,p*g*A);const M=[A,A,A,A,A,A];x.set(M,m*g*A)}const T=new Nt;T.setAttribute("position",new At(S,_)),T.setAttribute("uv",new At(y,p)),T.setAttribute("faceIndex",new At(x,m)),e.push(T),i>zi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yl(s,e,t){const n=new pi(s,e,t);return n.texture.mapping=yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Js(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Im(s,e,t){const n=new Float32Array(ui),i=new v(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sa(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Sl(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sa(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Ml(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Sa(){return`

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
	`}function Dm(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===bo||l===wo,h=l===Xi||l===Zi;if(c||h){let d=e.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ia(s)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return c&&u&&u.height>0||h&&u&&i(u)?(t===null&&(t=new ia(s)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Om(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ai("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Nm(s,e,t,n){const i={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];const u=r.get(f);u&&(e.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const u in f)e.update(f[u],s.ARRAY_BUFFER)}function c(d){const f=[],u=d.index,g=d.attributes.position;let _=0;if(u!==null){const S=u.array;_=u.version;for(let y=0,x=S.length;y<x;y+=3){const T=S[y+0],A=S[y+1],R=S[y+2];f.push(T,A,A,R,R,T)}}else if(g!==void 0){const S=g.array;_=g.version;for(let y=0,x=S.length/3-1;y<x;y+=3){const T=y+0,A=y+1,R=y+2;f.push(T,A,A,R,R,T)}}else return;const p=new(Tc(f)?Lc:Cc)(f,1);p.version=_;const m=r.get(d);m&&e.remove(m),r.set(d,p)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Um(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){s.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,g){g!==0&&(s.drawElementsInstanced(n,u,r,f*o,g),t.update(u,n,g))}function h(f,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=u[m];t.update(p,n,1)}function d(f,u,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,u[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,_,0,g);let m=0;for(let S=0;S<g;S++)m+=u[S]*_[S];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Fm(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Bm(s,e,t){const n=new WeakMap,i=new Et;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let M=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var u=M;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),p===!0&&(x=3);let T=a.attributes.position.count*x,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const R=new Float32Array(T*A*4*d),L=new Rc(R,T,A,d);L.type=Cn,L.needsUpdate=!0;const E=x*4;for(let I=0;I<d;I++){const V=m[I],N=S[I],z=y[I],W=T*A*4*I;for(let B=0;B<V.count;B++){const q=B*E;g===!0&&(i.fromBufferAttribute(V,B),R[W+q+0]=i.x,R[W+q+1]=i.y,R[W+q+2]=i.z,R[W+q+3]=0),_===!0&&(i.fromBufferAttribute(N,B),R[W+q+4]=i.x,R[W+q+5]=i.y,R[W+q+6]=i.z,R[W+q+7]=0),p===!0&&(i.fromBufferAttribute(z,B),R[W+q+8]=i.x,R[W+q+9]=i.y,R[W+q+10]=i.z,R[W+q+11]=z.itemSize===4?i.w:1)}}f={count:d,texture:L,size:new ne(T,A)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function zm(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return d}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const jc=new Gt,bl=new Bc(1,1),Kc=new Rc,Jc=new Su,Qc=new Oc,wl=[],El=[],Al=new Float32Array(16),Tl=new Float32Array(9),Rl=new Float32Array(4);function Qi(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=wl[i];if(r===void 0&&(r=new Float32Array(i),wl[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function It(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function br(s,e){let t=El[e];t===void 0&&(t=new Int32Array(e),El[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function km(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Hm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2fv(this.addr,e),Dt(t,e)}}function Gm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;s.uniform3fv(this.addr,e),Dt(t,e)}}function Vm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4fv(this.addr,e),Dt(t,e)}}function Wm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;Rl.set(n),s.uniformMatrix2fv(this.addr,!1,Rl),Dt(t,n)}}function Xm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;Tl.set(n),s.uniformMatrix3fv(this.addr,!1,Tl),Dt(t,n)}}function Zm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;Al.set(n),s.uniformMatrix4fv(this.addr,!1,Al),Dt(t,n)}}function Ym(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function qm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2iv(this.addr,e),Dt(t,e)}}function $m(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3iv(this.addr,e),Dt(t,e)}}function jm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4iv(this.addr,e),Dt(t,e)}}function Km(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Jm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2uiv(this.addr,e),Dt(t,e)}}function Qm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3uiv(this.addr,e),Dt(t,e)}}function eg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4uiv(this.addr,e),Dt(t,e)}}function tg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(bl.compareFunction=Ac,r=bl):r=jc,t.setTexture2D(e||r,i)}function ng(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Jc,i)}function ig(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Qc,i)}function sg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Kc,i)}function rg(s){switch(s){case 5126:return km;case 35664:return Hm;case 35665:return Gm;case 35666:return Vm;case 35674:return Wm;case 35675:return Xm;case 35676:return Zm;case 5124:case 35670:return Ym;case 35667:case 35671:return qm;case 35668:case 35672:return $m;case 35669:case 35673:return jm;case 5125:return Km;case 36294:return Jm;case 36295:return Qm;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}function og(s,e){s.uniform1fv(this.addr,e)}function ag(s,e){const t=Qi(e,this.size,2);s.uniform2fv(this.addr,t)}function lg(s,e){const t=Qi(e,this.size,3);s.uniform3fv(this.addr,t)}function cg(s,e){const t=Qi(e,this.size,4);s.uniform4fv(this.addr,t)}function hg(s,e){const t=Qi(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ug(s,e){const t=Qi(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function dg(s,e){const t=Qi(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function fg(s,e){s.uniform1iv(this.addr,e)}function pg(s,e){s.uniform2iv(this.addr,e)}function mg(s,e){s.uniform3iv(this.addr,e)}function gg(s,e){s.uniform4iv(this.addr,e)}function _g(s,e){s.uniform1uiv(this.addr,e)}function vg(s,e){s.uniform2uiv(this.addr,e)}function xg(s,e){s.uniform3uiv(this.addr,e)}function yg(s,e){s.uniform4uiv(this.addr,e)}function Sg(s,e,t){const n=this.cache,i=e.length,r=br(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||jc,r[o])}function Mg(s,e,t){const n=this.cache,i=e.length,r=br(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Jc,r[o])}function bg(s,e,t){const n=this.cache,i=e.length,r=br(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Qc,r[o])}function wg(s,e,t){const n=this.cache,i=e.length,r=br(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Kc,r[o])}function Eg(s){switch(s){case 5126:return og;case 35664:return ag;case 35665:return lg;case 35666:return cg;case 35674:return hg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return _g;case 36294:return vg;case 36295:return xg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return wg}}class Ag{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rg(t.type)}}class Tg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Eg(t.type)}}class Rg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const so=/(\w+)(\])?(\[|\.)?/g;function Pl(s,e){s.seq.push(e),s.map[e.id]=e}function Pg(s,e,t){const n=s.name,i=n.length;for(so.lastIndex=0;;){const r=so.exec(n),o=so.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Pl(t,c===void 0?new Ag(a,s,e):new Tg(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Rg(a),Pl(t,d)),t=d}}}class hr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Pg(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Cl(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Cg=37297;let Lg=0;function Ig(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Ll=new We;function Dg(s){rt._getMatrix(Ll,rt.workingColorSpace,s);const e=`mat3( ${Ll.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(s)){case dr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Il(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Ig(s.getShaderSource(e),o)}else return i}function Og(s,e){const t=Dg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ng(s,e){let t;switch(e){case Ih:t="Linear";break;case Dh:t="Reinhard";break;case Oh:t="Cineon";break;case dc:t="ACESFilmic";break;case Uh:t="AgX";break;case Fh:t="Neutral";break;case Nh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Qs=new v;function Ug(){rt.getLuminanceCoefficients(Qs);const s=Qs.x.toFixed(4),e=Qs.y.toFixed(4),t=Qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ls).join(`
`)}function Bg(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zg(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ls(s){return s!==""}function Dl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ol(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function sa(s){return s.replace(kg,Gg)}const Hg=new Map;function Gg(s,e){let t=qe[e];if(t===void 0){const n=Hg.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sa(t)}const Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nl(s){return s.replace(Vg,Wg)}function Wg(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ul(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Xg(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===cc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===hc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Pn&&(e="SHADOWMAP_TYPE_VSM"),e}function Zg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Xi:case Zi:e="ENVMAP_TYPE_CUBE";break;case yr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Yg(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Zi:e="ENVMAP_MODE_REFRACTION";break}return e}function qg(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case uc:e="ENVMAP_BLENDING_MULTIPLY";break;case Ch:e="ENVMAP_BLENDING_MIX";break;case Lh:e="ENVMAP_BLENDING_ADD";break}return e}function $g(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function jg(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Xg(t),c=Zg(t),h=Yg(t),d=qg(t),f=$g(t),u=Fg(t),g=Bg(r),_=i.createProgram();let p,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ls).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ls).join(`
`),m.length>0&&(m+=`
`)):(p=[Ul(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),m=[Ul(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?qe.tonemapping_pars_fragment:"",t.toneMapping!==qn?Ng("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Og("linearToOutputTexel",t.outputColorSpace),Ug(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ls).join(`
`)),o=sa(o),o=Dl(o,t),o=Ol(o,t),a=sa(a),a=Dl(a,t),a=Ol(a,t),o=Nl(o),a=Nl(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Na?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Na?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=S+p+o,x=S+m+a,T=Cl(i,i.VERTEX_SHADER,y),A=Cl(i,i.FRAGMENT_SHADER,x);i.attachShader(_,T),i.attachShader(_,A),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(I){if(s.debug.checkShaderErrors){const V=i.getProgramInfoLog(_).trim(),N=i.getShaderInfoLog(T).trim(),z=i.getShaderInfoLog(A).trim();let W=!0,B=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,A);else{const q=Il(i,T,"vertex"),Z=Il(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+q+`
`+Z)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(N===""||z==="")&&(B=!1);B&&(I.diagnostics={runnable:W,programLog:V,vertexShader:{log:N,prefix:p},fragmentShader:{log:z,prefix:m}})}i.deleteShader(T),i.deleteShader(A),L=new hr(i,_),E=zg(i,_)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,Cg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}let Kg=0;class Jg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Qg(e),t.set(e,n)),n}}class Qg{constructor(e){this.id=Kg++,this.code=e,this.usedTimes=0}}function e0(s,e,t,n,i,r,o){const a=new da,l=new Jg,c=new Set,h=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures;let u=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,M,I,V,N){const z=V.fog,W=N.geometry,B=E.isMeshStandardMaterial?V.environment:null,q=(E.isMeshStandardMaterial?t:e).get(E.envMap||B),Z=q&&q.mapping===yr?q.image.height:null,ue=g[E.type];E.precision!==null&&(u=i.getMaxPrecision(E.precision),u!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",u,"instead."));const te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Se=te!==void 0?te.length:0;let Oe=0;W.morphAttributes.position!==void 0&&(Oe=1),W.morphAttributes.normal!==void 0&&(Oe=2),W.morphAttributes.color!==void 0&&(Oe=3);let ze,j,ce,we;if(ue){const ht=_n[ue];ze=ht.vertexShader,j=ht.fragmentShader}else ze=E.vertexShader,j=E.fragmentShader,l.update(E),ce=l.getVertexShaderID(E),we=l.getFragmentShaderID(E);const he=s.getRenderTarget(),D=s.state.buffers.depth.getReversed(),J=N.isInstancedMesh===!0,ae=N.isBatchedMesh===!0,Ge=!!E.map,Q=!!E.matcap,ie=!!q,C=!!E.aoMap,Ce=!!E.lightMap,re=!!E.bumpMap,Ee=!!E.normalMap,de=!!E.displacementMap,Ne=!!E.emissiveMap,xe=!!E.metalnessMap,P=!!E.roughnessMap,b=E.anisotropy>0,k=E.clearcoat>0,$=E.dispersion>0,se=E.iridescence>0,K=E.sheen>0,Le=E.transmission>0,me=b&&!!E.anisotropyMap,be=k&&!!E.clearcoatMap,Qe=k&&!!E.clearcoatNormalMap,le=k&&!!E.clearcoatRoughnessMap,Te=se&&!!E.iridescenceMap,Ue=se&&!!E.iridescenceThicknessMap,Fe=K&&!!E.sheenColorMap,Re=K&&!!E.sheenRoughnessMap,et=!!E.specularMap,Ye=!!E.specularColorMap,mt=!!E.specularIntensityMap,O=Le&&!!E.transmissionMap,ge=Le&&!!E.thicknessMap,Y=!!E.gradientMap,ee=!!E.alphaMap,Me=E.alphaTest>0,ye=!!E.alphaHash,Ze=!!E.extensions;let bt=qn;E.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(bt=s.toneMapping);const Bt={shaderID:ue,shaderType:E.type,shaderName:E.name,vertexShader:ze,fragmentShader:j,defines:E.defines,customVertexShaderID:ce,customFragmentShaderID:we,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:u,batching:ae,batchingColor:ae&&N._colorsTexture!==null,instancing:J,instancingColor:J&&N.instanceColor!==null,instancingMorph:J&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?s.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:ji,alphaToCoverage:!!E.alphaToCoverage,map:Ge,matcap:Q,envMap:ie,envMapMode:ie&&q.mapping,envMapCubeUVHeight:Z,aoMap:C,lightMap:Ce,bumpMap:re,normalMap:Ee,displacementMap:f&&de,emissiveMap:Ne,normalMapObjectSpace:Ee&&E.normalMapType===Gh,normalMapTangentSpace:Ee&&E.normalMapType===Ec,metalnessMap:xe,roughnessMap:P,anisotropy:b,anisotropyMap:me,clearcoat:k,clearcoatMap:be,clearcoatNormalMap:Qe,clearcoatRoughnessMap:le,dispersion:$,iridescence:se,iridescenceMap:Te,iridescenceThicknessMap:Ue,sheen:K,sheenColorMap:Fe,sheenRoughnessMap:Re,specularMap:et,specularColorMap:Ye,specularIntensityMap:mt,transmission:Le,transmissionMap:O,thicknessMap:ge,gradientMap:Y,opaque:E.transparent===!1&&E.blending===Hi&&E.alphaToCoverage===!1,alphaMap:ee,alphaTest:Me,alphaHash:ye,combine:E.combine,mapUv:Ge&&_(E.map.channel),aoMapUv:C&&_(E.aoMap.channel),lightMapUv:Ce&&_(E.lightMap.channel),bumpMapUv:re&&_(E.bumpMap.channel),normalMapUv:Ee&&_(E.normalMap.channel),displacementMapUv:de&&_(E.displacementMap.channel),emissiveMapUv:Ne&&_(E.emissiveMap.channel),metalnessMapUv:xe&&_(E.metalnessMap.channel),roughnessMapUv:P&&_(E.roughnessMap.channel),anisotropyMapUv:me&&_(E.anisotropyMap.channel),clearcoatMapUv:be&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Re&&_(E.sheenRoughnessMap.channel),specularMapUv:et&&_(E.specularMap.channel),specularColorMapUv:Ye&&_(E.specularColorMap.channel),specularIntensityMapUv:mt&&_(E.specularIntensityMap.channel),transmissionMapUv:O&&_(E.transmissionMap.channel),thicknessMapUv:ge&&_(E.thicknessMap.channel),alphaMapUv:ee&&_(E.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ee||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(Ge||ee),fog:!!z,useFog:E.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:D,skinning:N.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Oe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:bt,decodeVideoTexture:Ge&&E.map.isVideoTexture===!0&&rt.getTransfer(E.map.colorSpace)===ut,decodeVideoTextureEmissive:Ne&&E.emissiveMap.isVideoTexture===!0&&rt.getTransfer(E.emissiveMap.colorSpace)===ut,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===pn,flipSided:E.side===Zt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ze&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&E.extensions.multiDraw===!0||ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function m(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const I in E.defines)M.push(I),M.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(S(M,E),y(M,E),M.push(s.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function S(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function y(E,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){const M=g[E.type];let I;if(M){const V=_n[M];I=Ou.clone(V.uniforms)}else I=E.uniforms;return I}function T(E,M){let I;for(let V=0,N=h.length;V<N;V++){const z=h[V];if(z.cacheKey===M){I=z,++I.usedTimes;break}}return I===void 0&&(I=new jg(s,M,E,r),h.push(I)),I}function A(E){if(--E.usedTimes===0){const M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function R(E){l.remove(E)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:L}}function t0(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function n0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Fl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Bl(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,f,u,g,_,p){let m=s[e];return m===void 0?(m={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},s[e]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=u,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=_,m.group=p),e++,m}function a(d,f,u,g,_,p){const m=o(d,f,u,g,_,p);u.transmission>0?n.push(m):u.transparent===!0?i.push(m):t.push(m)}function l(d,f,u,g,_,p){const m=o(d,f,u,g,_,p);u.transmission>0?n.unshift(m):u.transparent===!0?i.unshift(m):t.unshift(m)}function c(d,f){t.length>1&&t.sort(d||n0),n.length>1&&n.sort(f||Fl),i.length>1&&i.sort(f||Fl)}function h(){for(let d=e,f=s.length;d<f;d++){const u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function i0(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Bl,s.set(n,[o])):i>=r.length?(o=new Bl,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function s0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new v,color:new He};break;case"SpotLight":t={position:new v,direction:new v,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new v,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new v,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new v,halfWidth:new v,halfHeight:new v};break}return s[e.id]=t,t}}}function r0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let o0=0;function a0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function l0(s){const e=new s0,t=r0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new v);const i=new v,r=new ct,o=new ct;function a(c){let h=0,d=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let u=0,g=0,_=0,p=0,m=0,S=0,y=0,x=0,T=0,A=0,R=0;c.sort(a0);for(let E=0,M=c.length;E<M;E++){const I=c[E],V=I.color,N=I.intensity,z=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=V.r*N,d+=V.g*N,f+=V.b*N;else if(I.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(I.sh.coefficients[B],N);R++}else if(I.isDirectionalLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const q=I.shadow,Z=t.get(I);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,n.directionalShadow[u]=Z,n.directionalShadowMap[u]=W,n.directionalShadowMatrix[u]=I.shadow.matrix,S++}n.directional[u]=B,u++}else if(I.isSpotLight){const B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(V).multiplyScalar(N),B.distance=z,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[_]=B;const q=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,q.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[_]=q.matrix,I.castShadow){const Z=t.get(I);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=W,x++}_++}else if(I.isRectAreaLight){const B=e.get(I);B.color.copy(V).multiplyScalar(N),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),n.rectArea[p]=B,p++}else if(I.isPointLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){const q=I.shadow,Z=t.get(I);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,Z.shadowCameraNear=q.camera.near,Z.shadowCameraFar=q.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=B,g++}else if(I.isHemisphereLight){const B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(N),B.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[m]=B,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==u||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==p||L.hemiLength!==m||L.numDirectionalShadows!==S||L.numPointShadows!==y||L.numSpotShadows!==x||L.numSpotMaps!==T||L.numLightProbes!==R)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.directionalLength=u,L.pointLength=g,L.spotLength=_,L.rectAreaLength=p,L.hemiLength=m,L.numDirectionalShadows=S,L.numPointShadows=y,L.numSpotShadows=x,L.numSpotMaps=T,L.numLightProbes=R,n.version=o0++)}function l(c,h){let d=0,f=0,u=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){const y=c[m];if(y.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),d++}else if(y.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),u++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function zl(s){const e=new l0(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function c0(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new zl(s),e.set(i,[a])):r>=o.length?(a=new zl(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const h0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u0=`uniform sampler2D shadow_pass;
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
}`;function d0(s,e,t){let n=new fa;const i=new ne,r=new ne,o=new Et,a=new bd({depthPacking:Hh}),l=new wd,c={},h=t.maxTextureSize,d={[yn]:Zt,[Zt]:yn,[pn]:pn},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:h0,fragmentShader:u0}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const g=new Nt;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new H(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cc;let m=this.type;this.render=function(A,R,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const E=s.getRenderTarget(),M=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),V=s.state;V.setBlending(Yn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const N=m!==Pn&&this.type===Pn,z=m===Pn&&this.type!==Pn;for(let W=0,B=A.length;W<B;W++){const q=A[W],Z=q.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);const ue=Z.getFrameExtents();if(i.multiply(ue),r.copy(Z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ue.x),i.x=r.x*ue.x,Z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ue.y),i.y=r.y*ue.y,Z.mapSize.y=r.y)),Z.map===null||N===!0||z===!0){const Se=this.type!==Pn?{minFilter:an,magFilter:an}:{};Z.map!==null&&Z.map.dispose(),Z.map=new pi(i.x,i.y,Se),Z.map.texture.name=q.name+".shadowMap",Z.camera.updateProjectionMatrix()}s.setRenderTarget(Z.map),s.clear();const te=Z.getViewportCount();for(let Se=0;Se<te;Se++){const Oe=Z.getViewport(Se);o.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),V.viewport(o),Z.updateMatrices(q,Se),n=Z.getFrustum(),x(R,L,Z.camera,q,this.type)}Z.isPointLightShadow!==!0&&this.type===Pn&&S(Z,L),Z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(E,M,I)};function S(A,R){const L=e.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new pi(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(R,null,L,f,_,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(R,null,L,u,_,null)}function y(A,R,L,E){let M=null;const I=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)M=I;else if(M=L.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const V=M.uuid,N=R.uuid;let z=c[V];z===void 0&&(z={},c[V]=z);let W=z[N];W===void 0&&(W=M.clone(),z[N]=W,R.addEventListener("dispose",T)),M=W}if(M.visible=R.visible,M.wireframe=R.wireframe,E===Pn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:d[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const V=s.properties.get(M);V.light=L}return M}function x(A,R,L,E,M){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Pn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const N=e.update(A),z=A.material;if(Array.isArray(z)){const W=N.groups;for(let B=0,q=W.length;B<q;B++){const Z=W[B],ue=z[Z.materialIndex];if(ue&&ue.visible){const te=y(A,ue,E,M);A.onBeforeShadow(s,A,R,L,N,te,Z),s.renderBufferDirect(L,null,N,te,A,Z),A.onAfterShadow(s,A,R,L,N,te,Z)}}}else if(z.visible){const W=y(A,z,E,M);A.onBeforeShadow(s,A,R,L,N,W,null),s.renderBufferDirect(L,null,N,W,A,null),A.onAfterShadow(s,A,R,L,N,W,null)}}const V=A.children;for(let N=0,z=V.length;N<z;N++)x(V[N],R,L,E,M)}function T(A){A.target.removeEventListener("dispose",T);for(const L in c){const E=c[L],M=A.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const f0={[go]:_o,[vo]:So,[xo]:Mo,[Wi]:yo,[_o]:go,[So]:vo,[Mo]:xo,[yo]:Wi};function p0(s,e){function t(){let O=!1;const ge=new Et;let Y=null;const ee=new Et(0,0,0,0);return{setMask:function(Me){Y!==Me&&!O&&(s.colorMask(Me,Me,Me,Me),Y=Me)},setLocked:function(Me){O=Me},setClear:function(Me,ye,Ze,bt,Bt){Bt===!0&&(Me*=bt,ye*=bt,Ze*=bt),ge.set(Me,ye,Ze,bt),ee.equals(ge)===!1&&(s.clearColor(Me,ye,Ze,bt),ee.copy(ge))},reset:function(){O=!1,Y=null,ee.set(-1,0,0,0)}}}function n(){let O=!1,ge=!1,Y=null,ee=null,Me=null;return{setReversed:function(ye){if(ge!==ye){const Ze=e.get("EXT_clip_control");ge?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT);const bt=Me;Me=null,this.setClear(bt)}ge=ye},getReversed:function(){return ge},setTest:function(ye){ye?he(s.DEPTH_TEST):D(s.DEPTH_TEST)},setMask:function(ye){Y!==ye&&!O&&(s.depthMask(ye),Y=ye)},setFunc:function(ye){if(ge&&(ye=f0[ye]),ee!==ye){switch(ye){case go:s.depthFunc(s.NEVER);break;case _o:s.depthFunc(s.ALWAYS);break;case vo:s.depthFunc(s.LESS);break;case Wi:s.depthFunc(s.LEQUAL);break;case xo:s.depthFunc(s.EQUAL);break;case yo:s.depthFunc(s.GEQUAL);break;case So:s.depthFunc(s.GREATER);break;case Mo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ee=ye}},setLocked:function(ye){O=ye},setClear:function(ye){Me!==ye&&(ge&&(ye=1-ye),s.clearDepth(ye),Me=ye)},reset:function(){O=!1,Y=null,ee=null,Me=null,ge=!1}}}function i(){let O=!1,ge=null,Y=null,ee=null,Me=null,ye=null,Ze=null,bt=null,Bt=null;return{setTest:function(ht){O||(ht?he(s.STENCIL_TEST):D(s.STENCIL_TEST))},setMask:function(ht){ge!==ht&&!O&&(s.stencilMask(ht),ge=ht)},setFunc:function(ht,ln,bn){(Y!==ht||ee!==ln||Me!==bn)&&(s.stencilFunc(ht,ln,bn),Y=ht,ee=ln,Me=bn)},setOp:function(ht,ln,bn){(ye!==ht||Ze!==ln||bt!==bn)&&(s.stencilOp(ht,ln,bn),ye=ht,Ze=ln,bt=bn)},setLocked:function(ht){O=ht},setClear:function(ht){Bt!==ht&&(s.clearStencil(ht),Bt=ht)},reset:function(){O=!1,ge=null,Y=null,ee=null,Me=null,ye=null,Ze=null,bt=null,Bt=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,u=[],g=null,_=!1,p=null,m=null,S=null,y=null,x=null,T=null,A=null,R=new He(0,0,0),L=0,E=!1,M=null,I=null,V=null,N=null,z=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,q=0;const Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(Z)[1]),B=q>=1):Z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),B=q>=2);let ue=null,te={};const Se=s.getParameter(s.SCISSOR_BOX),Oe=s.getParameter(s.VIEWPORT),ze=new Et().fromArray(Se),j=new Et().fromArray(Oe);function ce(O,ge,Y,ee){const Me=new Uint8Array(4),ye=s.createTexture();s.bindTexture(O,ye),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ze=0;Ze<Y;Ze++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ge,0,s.RGBA,1,1,ee,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(ge+Ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return ye}const we={};we[s.TEXTURE_2D]=ce(s.TEXTURE_2D,s.TEXTURE_2D,1),we[s.TEXTURE_CUBE_MAP]=ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[s.TEXTURE_2D_ARRAY]=ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),we[s.TEXTURE_3D]=ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(s.DEPTH_TEST),o.setFunc(Wi),re(!1),Ee(Ca),he(s.CULL_FACE),C(Yn);function he(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function D(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function J(O,ge){return d[O]!==ge?(s.bindFramebuffer(O,ge),d[O]=ge,O===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ge),O===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ge),!0):!1}function ae(O,ge){let Y=u,ee=!1;if(O){Y=f.get(ge),Y===void 0&&(Y=[],f.set(ge,Y));const Me=O.textures;if(Y.length!==Me.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let ye=0,Ze=Me.length;ye<Ze;ye++)Y[ye]=s.COLOR_ATTACHMENT0+ye;Y.length=Me.length,ee=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,ee=!0);ee&&s.drawBuffers(Y)}function Ge(O){return g!==O?(s.useProgram(O),g=O,!0):!1}const Q={[hi]:s.FUNC_ADD,[fh]:s.FUNC_SUBTRACT,[ph]:s.FUNC_REVERSE_SUBTRACT};Q[mh]=s.MIN,Q[gh]=s.MAX;const ie={[_h]:s.ZERO,[vh]:s.ONE,[xh]:s.SRC_COLOR,[po]:s.SRC_ALPHA,[Eh]:s.SRC_ALPHA_SATURATE,[bh]:s.DST_COLOR,[Sh]:s.DST_ALPHA,[yh]:s.ONE_MINUS_SRC_COLOR,[mo]:s.ONE_MINUS_SRC_ALPHA,[wh]:s.ONE_MINUS_DST_COLOR,[Mh]:s.ONE_MINUS_DST_ALPHA,[Ah]:s.CONSTANT_COLOR,[Th]:s.ONE_MINUS_CONSTANT_COLOR,[Rh]:s.CONSTANT_ALPHA,[Ph]:s.ONE_MINUS_CONSTANT_ALPHA};function C(O,ge,Y,ee,Me,ye,Ze,bt,Bt,ht){if(O===Yn){_===!0&&(D(s.BLEND),_=!1);return}if(_===!1&&(he(s.BLEND),_=!0),O!==dh){if(O!==p||ht!==E){if((m!==hi||x!==hi)&&(s.blendEquation(s.FUNC_ADD),m=hi,x=hi),ht)switch(O){case Hi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fo:s.blendFunc(s.ONE,s.ONE);break;case La:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ia:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Hi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fo:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case La:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ia:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,y=null,T=null,A=null,R.set(0,0,0),L=0,p=O,E=ht}return}Me=Me||ge,ye=ye||Y,Ze=Ze||ee,(ge!==m||Me!==x)&&(s.blendEquationSeparate(Q[ge],Q[Me]),m=ge,x=Me),(Y!==S||ee!==y||ye!==T||Ze!==A)&&(s.blendFuncSeparate(ie[Y],ie[ee],ie[ye],ie[Ze]),S=Y,y=ee,T=ye,A=Ze),(bt.equals(R)===!1||Bt!==L)&&(s.blendColor(bt.r,bt.g,bt.b,Bt),R.copy(bt),L=Bt),p=O,E=!1}function Ce(O,ge){O.side===pn?D(s.CULL_FACE):he(s.CULL_FACE);let Y=O.side===Zt;ge&&(Y=!Y),re(Y),O.blending===Hi&&O.transparent===!1?C(Yn):C(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const ee=O.stencilWrite;a.setTest(ee),ee&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ne(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):D(s.SAMPLE_ALPHA_TO_COVERAGE)}function re(O){M!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),M=O)}function Ee(O){O!==hh?(he(s.CULL_FACE),O!==I&&(O===Ca?s.cullFace(s.BACK):O===uh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):D(s.CULL_FACE),I=O}function de(O){O!==V&&(B&&s.lineWidth(O),V=O)}function Ne(O,ge,Y){O?(he(s.POLYGON_OFFSET_FILL),(N!==ge||z!==Y)&&(s.polygonOffset(ge,Y),N=ge,z=Y)):D(s.POLYGON_OFFSET_FILL)}function xe(O){O?he(s.SCISSOR_TEST):D(s.SCISSOR_TEST)}function P(O){O===void 0&&(O=s.TEXTURE0+W-1),ue!==O&&(s.activeTexture(O),ue=O)}function b(O,ge,Y){Y===void 0&&(ue===null?Y=s.TEXTURE0+W-1:Y=ue);let ee=te[Y];ee===void 0&&(ee={type:void 0,texture:void 0},te[Y]=ee),(ee.type!==O||ee.texture!==ge)&&(ue!==Y&&(s.activeTexture(Y),ue=Y),s.bindTexture(O,ge||we[O]),ee.type=O,ee.texture=ge)}function k(){const O=te[ue];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function $(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qe(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function le(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Te(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ue(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Fe(O){ze.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),ze.copy(O))}function Re(O){j.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),j.copy(O))}function et(O,ge){let Y=c.get(ge);Y===void 0&&(Y=new WeakMap,c.set(ge,Y));let ee=Y.get(O);ee===void 0&&(ee=s.getUniformBlockIndex(ge,O.name),Y.set(O,ee))}function Ye(O,ge){const ee=c.get(ge).get(O);l.get(ge)!==ee&&(s.uniformBlockBinding(ge,ee,O.__bindingPointIndex),l.set(ge,ee))}function mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ue=null,te={},d={},f=new WeakMap,u=[],g=null,_=!1,p=null,m=null,S=null,y=null,x=null,T=null,A=null,R=new He(0,0,0),L=0,E=!1,M=null,I=null,V=null,N=null,z=null,ze.set(0,0,s.canvas.width,s.canvas.height),j.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:D,bindFramebuffer:J,drawBuffers:ae,useProgram:Ge,setBlending:C,setMaterial:Ce,setFlipSided:re,setCullFace:Ee,setLineWidth:de,setPolygonOffset:Ne,setScissorTest:xe,activeTexture:P,bindTexture:b,unbindTexture:k,compressedTexImage2D:$,compressedTexImage3D:se,texImage2D:Te,texImage3D:Ue,updateUBOMapping:et,uniformBlockBinding:Ye,texStorage2D:Qe,texStorage3D:le,texSubImage2D:K,texSubImage3D:Le,compressedTexSubImage2D:me,compressedTexSubImage3D:be,scissor:Fe,viewport:Re,reset:mt}}function m0(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return u?new OffscreenCanvas(P,b):pr("canvas")}function _(P,b,k){let $=1;const se=xe(P);if((se.width>k||se.height>k)&&($=k/Math.max(se.width,se.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor($*se.width),Le=Math.floor($*se.height);d===void 0&&(d=g(K,Le));const me=b?g(K,Le):d;return me.width=K,me.height=Le,me.getContext("2d").drawImage(P,0,0,K,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+K+"x"+Le+")."),me}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){s.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,b,k,$,se=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=b;if(b===s.RED&&(k===s.FLOAT&&(K=s.R32F),k===s.HALF_FLOAT&&(K=s.R16F),k===s.UNSIGNED_BYTE&&(K=s.R8)),b===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.R8UI),k===s.UNSIGNED_SHORT&&(K=s.R16UI),k===s.UNSIGNED_INT&&(K=s.R32UI),k===s.BYTE&&(K=s.R8I),k===s.SHORT&&(K=s.R16I),k===s.INT&&(K=s.R32I)),b===s.RG&&(k===s.FLOAT&&(K=s.RG32F),k===s.HALF_FLOAT&&(K=s.RG16F),k===s.UNSIGNED_BYTE&&(K=s.RG8)),b===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RG8UI),k===s.UNSIGNED_SHORT&&(K=s.RG16UI),k===s.UNSIGNED_INT&&(K=s.RG32UI),k===s.BYTE&&(K=s.RG8I),k===s.SHORT&&(K=s.RG16I),k===s.INT&&(K=s.RG32I)),b===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGB8UI),k===s.UNSIGNED_SHORT&&(K=s.RGB16UI),k===s.UNSIGNED_INT&&(K=s.RGB32UI),k===s.BYTE&&(K=s.RGB8I),k===s.SHORT&&(K=s.RGB16I),k===s.INT&&(K=s.RGB32I)),b===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),k===s.UNSIGNED_INT&&(K=s.RGBA32UI),k===s.BYTE&&(K=s.RGBA8I),k===s.SHORT&&(K=s.RGBA16I),k===s.INT&&(K=s.RGBA32I)),b===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),b===s.RGBA){const Le=se?dr:rt.getTransfer($);k===s.FLOAT&&(K=s.RGBA32F),k===s.HALF_FLOAT&&(K=s.RGBA16F),k===s.UNSIGNED_BYTE&&(K=Le===ut?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(P,b){let k;return P?b===null||b===fi||b===qi?k=s.DEPTH24_STENCIL8:b===Cn?k=s.DEPTH32F_STENCIL8:b===gs&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fi||b===qi?k=s.DEPTH_COMPONENT24:b===Cn?k=s.DEPTH_COMPONENT32F:b===gs&&(k=s.DEPTH_COMPONENT16),k}function T(P,b){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==an&&P.minFilter!==gn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function A(P){const b=P.target;b.removeEventListener("dispose",A),L(b),b.isVideoTexture&&h.delete(b)}function R(P){const b=P.target;b.removeEventListener("dispose",R),M(b)}function L(P){const b=n.get(P);if(b.__webglInit===void 0)return;const k=P.source,$=f.get(k);if($){const se=$[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&E(P),Object.keys($).length===0&&f.delete(k)}n.remove(P)}function E(P){const b=n.get(P);s.deleteTexture(b.__webglTexture);const k=P.source,$=f.get(k);delete $[b.__cacheKey],o.memory.textures--}function M(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let se=0;se<b.__webglFramebuffer[$].length;se++)s.deleteFramebuffer(b.__webglFramebuffer[$][se]);else s.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)s.deleteFramebuffer(b.__webglFramebuffer[$]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const k=P.textures;for(let $=0,se=k.length;$<se;$++){const K=n.get(k[$]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(k[$])}n.remove(P)}let I=0;function V(){I=0}function N(){const P=I;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),I+=1,P}function z(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function W(P,b){const k=n.get(P);if(P.isVideoTexture&&de(P),P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){const $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(k,P,b);return}}t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+b)}function B(P,b){const k=n.get(P);if(P.version>0&&k.__version!==P.version){j(k,P,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+b)}function q(P,b){const k=n.get(P);if(P.version>0&&k.__version!==P.version){j(k,P,b);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+b)}function Z(P,b){const k=n.get(P);if(P.version>0&&k.__version!==P.version){ce(k,P,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+b)}const ue={[Yi]:s.REPEAT,[Wn]:s.CLAMP_TO_EDGE,[ur]:s.MIRRORED_REPEAT},te={[an]:s.NEAREST,[pc]:s.NEAREST_MIPMAP_NEAREST,[as]:s.NEAREST_MIPMAP_LINEAR,[gn]:s.LINEAR,[sr]:s.LINEAR_MIPMAP_NEAREST,[Xn]:s.LINEAR_MIPMAP_LINEAR},Se={[Vh]:s.NEVER,[$h]:s.ALWAYS,[Wh]:s.LESS,[Ac]:s.LEQUAL,[Xh]:s.EQUAL,[qh]:s.GEQUAL,[Zh]:s.GREATER,[Yh]:s.NOTEQUAL};function Oe(P,b){if(b.type===Cn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===gn||b.magFilter===sr||b.magFilter===as||b.magFilter===Xn||b.minFilter===gn||b.minFilter===sr||b.minFilter===as||b.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,ue[b.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,ue[b.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,ue[b.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,te[b.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,te[b.minFilter]),b.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Se[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===an||b.minFilter!==as&&b.minFilter!==Xn||b.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ze(P,b){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",A));const $=b.source;let se=f.get($);se===void 0&&(se={},f.set($,se));const K=z(b);if(K!==P.__cacheKey){se[K]===void 0&&(se[K]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),se[K].usedTimes++;const Le=se[P.__cacheKey];Le!==void 0&&(se[P.__cacheKey].usedTimes--,Le.usedTimes===0&&E(b)),P.__cacheKey=K,P.__webglTexture=se[K].texture}return k}function j(P,b,k){let $=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=s.TEXTURE_3D);const se=ze(P,b),K=b.source;t.bindTexture($,P.__webglTexture,s.TEXTURE0+k);const Le=n.get(K);if(K.version!==Le.__version||se===!0){t.activeTexture(s.TEXTURE0+k);const me=rt.getPrimaries(rt.workingColorSpace),be=b.colorSpace===xn?null:rt.getPrimaries(b.colorSpace),Qe=b.colorSpace===xn||me===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let le=_(b.image,!1,i.maxTextureSize);le=Ne(b,le);const Te=r.convert(b.format,b.colorSpace),Ue=r.convert(b.type);let Fe=y(b.internalFormat,Te,Ue,b.colorSpace,b.isVideoTexture);Oe($,b);let Re;const et=b.mipmaps,Ye=b.isVideoTexture!==!0,mt=Le.__version===void 0||se===!0,O=K.dataReady,ge=T(b,le);if(b.isDepthTexture)Fe=x(b.format===$i,b.type),mt&&(Ye?t.texStorage2D(s.TEXTURE_2D,1,Fe,le.width,le.height):t.texImage2D(s.TEXTURE_2D,0,Fe,le.width,le.height,0,Te,Ue,null));else if(b.isDataTexture)if(et.length>0){Ye&&mt&&t.texStorage2D(s.TEXTURE_2D,ge,Fe,et[0].width,et[0].height);for(let Y=0,ee=et.length;Y<ee;Y++)Re=et[Y],Ye?O&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,Re.width,Re.height,Te,Ue,Re.data):t.texImage2D(s.TEXTURE_2D,Y,Fe,Re.width,Re.height,0,Te,Ue,Re.data);b.generateMipmaps=!1}else Ye?(mt&&t.texStorage2D(s.TEXTURE_2D,ge,Fe,le.width,le.height),O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le.width,le.height,Te,Ue,le.data)):t.texImage2D(s.TEXTURE_2D,0,Fe,le.width,le.height,0,Te,Ue,le.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ye&&mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Fe,et[0].width,et[0].height,le.depth);for(let Y=0,ee=et.length;Y<ee;Y++)if(Re=et[Y],b.format!==on)if(Te!==null)if(Ye){if(O)if(b.layerUpdates.size>0){const Me=gl(Re.width,Re.height,b.format,b.type);for(const ye of b.layerUpdates){const Ze=Re.data.subarray(ye*Me/Re.data.BYTES_PER_ELEMENT,(ye+1)*Me/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,ye,Re.width,Re.height,1,Te,Ze)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,Re.width,Re.height,le.depth,Te,Re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,Fe,Re.width,Re.height,le.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,Re.width,Re.height,le.depth,Te,Ue,Re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Y,Fe,Re.width,Re.height,le.depth,0,Te,Ue,Re.data)}else{Ye&&mt&&t.texStorage2D(s.TEXTURE_2D,ge,Fe,et[0].width,et[0].height);for(let Y=0,ee=et.length;Y<ee;Y++)Re=et[Y],b.format!==on?Te!==null?Ye?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,Re.width,Re.height,Te,Re.data):t.compressedTexImage2D(s.TEXTURE_2D,Y,Fe,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?O&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,Re.width,Re.height,Te,Ue,Re.data):t.texImage2D(s.TEXTURE_2D,Y,Fe,Re.width,Re.height,0,Te,Ue,Re.data)}else if(b.isDataArrayTexture)if(Ye){if(mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Fe,le.width,le.height,le.depth),O)if(b.layerUpdates.size>0){const Y=gl(le.width,le.height,b.format,b.type);for(const ee of b.layerUpdates){const Me=le.data.subarray(ee*Y/le.data.BYTES_PER_ELEMENT,(ee+1)*Y/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ee,le.width,le.height,1,Te,Ue,Me)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Te,Ue,le.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Fe,le.width,le.height,le.depth,0,Te,Ue,le.data);else if(b.isData3DTexture)Ye?(mt&&t.texStorage3D(s.TEXTURE_3D,ge,Fe,le.width,le.height,le.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Te,Ue,le.data)):t.texImage3D(s.TEXTURE_3D,0,Fe,le.width,le.height,le.depth,0,Te,Ue,le.data);else if(b.isFramebufferTexture){if(mt)if(Ye)t.texStorage2D(s.TEXTURE_2D,ge,Fe,le.width,le.height);else{let Y=le.width,ee=le.height;for(let Me=0;Me<ge;Me++)t.texImage2D(s.TEXTURE_2D,Me,Fe,Y,ee,0,Te,Ue,null),Y>>=1,ee>>=1}}else if(et.length>0){if(Ye&&mt){const Y=xe(et[0]);t.texStorage2D(s.TEXTURE_2D,ge,Fe,Y.width,Y.height)}for(let Y=0,ee=et.length;Y<ee;Y++)Re=et[Y],Ye?O&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,Te,Ue,Re):t.texImage2D(s.TEXTURE_2D,Y,Fe,Te,Ue,Re);b.generateMipmaps=!1}else if(Ye){if(mt){const Y=xe(le);t.texStorage2D(s.TEXTURE_2D,ge,Fe,Y.width,Y.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,Ue,le)}else t.texImage2D(s.TEXTURE_2D,0,Fe,Te,Ue,le);p(b)&&m($),Le.__version=K.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ce(P,b,k){if(b.image.length!==6)return;const $=ze(P,b),se=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+k);const K=n.get(se);if(se.version!==K.__version||$===!0){t.activeTexture(s.TEXTURE0+k);const Le=rt.getPrimaries(rt.workingColorSpace),me=b.colorSpace===xn?null:rt.getPrimaries(b.colorSpace),be=b.colorSpace===xn||Le===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Qe=b.isCompressedTexture||b.image[0].isCompressedTexture,le=b.image[0]&&b.image[0].isDataTexture,Te=[];for(let ee=0;ee<6;ee++)!Qe&&!le?Te[ee]=_(b.image[ee],!0,i.maxCubemapSize):Te[ee]=le?b.image[ee].image:b.image[ee],Te[ee]=Ne(b,Te[ee]);const Ue=Te[0],Fe=r.convert(b.format,b.colorSpace),Re=r.convert(b.type),et=y(b.internalFormat,Fe,Re,b.colorSpace),Ye=b.isVideoTexture!==!0,mt=K.__version===void 0||$===!0,O=se.dataReady;let ge=T(b,Ue);Oe(s.TEXTURE_CUBE_MAP,b);let Y;if(Qe){Ye&&mt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,et,Ue.width,Ue.height);for(let ee=0;ee<6;ee++){Y=Te[ee].mipmaps;for(let Me=0;Me<Y.length;Me++){const ye=Y[Me];b.format!==on?Fe!==null?Ye?O&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Me,0,0,ye.width,ye.height,Fe,ye.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Me,et,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Me,0,0,ye.width,ye.height,Fe,Re,ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Me,et,ye.width,ye.height,0,Fe,Re,ye.data)}}}else{if(Y=b.mipmaps,Ye&&mt){Y.length>0&&ge++;const ee=xe(Te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,et,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(le){Ye?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Te[ee].width,Te[ee].height,Fe,Re,Te[ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,et,Te[ee].width,Te[ee].height,0,Fe,Re,Te[ee].data);for(let Me=0;Me<Y.length;Me++){const Ze=Y[Me].image[ee].image;Ye?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Me+1,0,0,Ze.width,Ze.height,Fe,Re,Ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Me+1,et,Ze.width,Ze.height,0,Fe,Re,Ze.data)}}else{Ye?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Fe,Re,Te[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,et,Fe,Re,Te[ee]);for(let Me=0;Me<Y.length;Me++){const ye=Y[Me];Ye?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Me+1,0,0,Fe,Re,ye.image[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Me+1,et,Fe,Re,ye.image[ee])}}}p(b)&&m(s.TEXTURE_CUBE_MAP),K.__version=se.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function we(P,b,k,$,se,K){const Le=r.convert(k.format,k.colorSpace),me=r.convert(k.type),be=y(k.internalFormat,Le,me,k.colorSpace),Qe=n.get(b),le=n.get(k);if(le.__renderTarget=b,!Qe.__hasExternalTextures){const Te=Math.max(1,b.width>>K),Ue=Math.max(1,b.height>>K);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,K,be,Te,Ue,b.depth,0,Le,me,null):t.texImage2D(se,K,be,Te,Ue,0,Le,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Ee(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,se,le.__webglTexture,0,re(b)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,se,le.__webglTexture,K),t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(P,b,k){if(s.bindRenderbuffer(s.RENDERBUFFER,P),b.depthBuffer){const $=b.depthTexture,se=$&&$.isDepthTexture?$.type:null,K=x(b.stencilBuffer,se),Le=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=re(b);Ee(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,K,b.width,b.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,K,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,K,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Le,s.RENDERBUFFER,P)}else{const $=b.textures;for(let se=0;se<$.length;se++){const K=$[se],Le=r.convert(K.format,K.colorSpace),me=r.convert(K.type),be=y(K.internalFormat,Le,me,K.colorSpace),Qe=re(b);k&&Ee(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Qe,be,b.width,b.height):Ee(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Qe,be,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,be,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function D(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);const se=$.__webglTexture,K=re(b);if(b.depthTexture.format===Gi)Ee(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(b.depthTexture.format===$i)Ee(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function J(P){const b=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const $=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){const se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",se)};$.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=$}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");D(b.__webglFramebuffer,P)}else if(k){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=s.createRenderbuffer(),he(b.__webglDepthbuffer[$],P,!1);else{const se=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,K)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),he(b.__webglDepthbuffer,P,!1);else{const $=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,se),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,se)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(P,b,k){const $=n.get(P);b!==void 0&&we($.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&J(P)}function Ge(P){const b=P.texture,k=n.get(P),$=n.get(b);P.addEventListener("dispose",R);const se=P.textures,K=P.isWebGLCubeRenderTarget===!0,Le=se.length>1;if(Le||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=b.version,o.memory.textures++),K){k.__webglFramebuffer=[];for(let me=0;me<6;me++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[me]=[];for(let be=0;be<b.mipmaps.length;be++)k.__webglFramebuffer[me][be]=s.createFramebuffer()}else k.__webglFramebuffer[me]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let me=0;me<b.mipmaps.length;me++)k.__webglFramebuffer[me]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(Le)for(let me=0,be=se.length;me<be;me++){const Qe=n.get(se[me]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&Ee(P)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let me=0;me<se.length;me++){const be=se[me];k.__webglColorRenderbuffer[me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[me]);const Qe=r.convert(be.format,be.colorSpace),le=r.convert(be.type),Te=y(be.internalFormat,Qe,le,be.colorSpace,P.isXRRenderTarget===!0),Ue=re(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,Te,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,k.__webglColorRenderbuffer[me])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),he(k.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Oe(s.TEXTURE_CUBE_MAP,b);for(let me=0;me<6;me++)if(b.mipmaps&&b.mipmaps.length>0)for(let be=0;be<b.mipmaps.length;be++)we(k.__webglFramebuffer[me][be],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,be);else we(k.__webglFramebuffer[me],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);p(b)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let me=0,be=se.length;me<be;me++){const Qe=se[me],le=n.get(Qe);t.bindTexture(s.TEXTURE_2D,le.__webglTexture),Oe(s.TEXTURE_2D,Qe),we(k.__webglFramebuffer,P,Qe,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,0),p(Qe)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(me=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,$.__webglTexture),Oe(me,b),b.mipmaps&&b.mipmaps.length>0)for(let be=0;be<b.mipmaps.length;be++)we(k.__webglFramebuffer[be],P,b,s.COLOR_ATTACHMENT0,me,be);else we(k.__webglFramebuffer,P,b,s.COLOR_ATTACHMENT0,me,0);p(b)&&m(me),t.unbindTexture()}P.depthBuffer&&J(P)}function Q(P){const b=P.textures;for(let k=0,$=b.length;k<$;k++){const se=b[k];if(p(se)){const K=S(P),Le=n.get(se).__webglTexture;t.bindTexture(K,Le),m(K),t.unbindTexture()}}}const ie=[],C=[];function Ce(P){if(P.samples>0){if(Ee(P)===!1){const b=P.textures,k=P.width,$=P.height;let se=s.COLOR_BUFFER_BIT;const K=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=n.get(P),me=b.length>1;if(me)for(let be=0;be<b.length;be++)t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let be=0;be<b.length;be++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Le.__webglColorRenderbuffer[be]);const Qe=n.get(b[be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qe,0)}s.blitFramebuffer(0,0,k,$,0,0,k,$,se,s.NEAREST),l===!0&&(ie.length=0,C.length=0,ie.push(s.COLOR_ATTACHMENT0+be),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ie.push(K),C.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,C)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),me)for(let be=0;be<b.length;be++){t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,Le.__webglColorRenderbuffer[be]);const Qe=n.get(b[be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,Qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function re(P){return Math.min(i.maxSamples,P.samples)}function Ee(P){const b=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function de(P){const b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Ne(P,b){const k=P.colorSpace,$=P.format,se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==ji&&k!==xn&&(rt.getTransfer(k)===ut?($!==on||se!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function xe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=V,this.setTexture2D=W,this.setTexture2DArray=B,this.setTexture3D=q,this.setTextureCube=Z,this.rebindTextures=ae,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ee}function g0(s,e){function t(n,i=xn){let r;const o=rt.getTransfer(i);if(n===On)return s.UNSIGNED_BYTE;if(n===oa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===aa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===mc)return s.BYTE;if(n===gc)return s.SHORT;if(n===gs)return s.UNSIGNED_SHORT;if(n===ra)return s.INT;if(n===fi)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===Ms)return s.HALF_FLOAT;if(n===vc)return s.ALPHA;if(n===xc)return s.RGB;if(n===on)return s.RGBA;if(n===yc)return s.LUMINANCE;if(n===Sc)return s.LUMINANCE_ALPHA;if(n===Gi)return s.DEPTH_COMPONENT;if(n===$i)return s.DEPTH_STENCIL;if(n===Mc)return s.RED;if(n===la)return s.RED_INTEGER;if(n===bc)return s.RG;if(n===ca)return s.RG_INTEGER;if(n===ha)return s.RGBA_INTEGER;if(n===rr||n===or||n===ar||n===lr)if(o===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eo||n===Ao||n===To||n===Ro)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Po||n===Co||n===Lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Po||n===Co)return o===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lo)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Io||n===Do||n===Oo||n===No||n===Uo||n===Fo||n===Bo||n===zo||n===ko||n===Ho||n===Go||n===Vo||n===Wo||n===Xo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Io)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===No)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fo)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bo)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zo)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ko)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Go)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vo)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wo)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xo)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cr||n===Zo||n===Yo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===cr)return o===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===qo||n===$o||n===jo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const _0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v0=`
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

}`;class x0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Gt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Nn({vertexShader:_0,fragmentShader:v0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class y0 extends gi{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null;const _=new x0,p=t.getContextAttributes();let m=null,S=null;const y=[],x=[],T=new ne;let A=null;const R=new rn;R.viewport=new Et;const L=new rn;L.viewport=new Et;const E=[R,L],M=new Rd;let I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ce=y[j];return ce===void 0&&(ce=new Xr,y[j]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(j){let ce=y[j];return ce===void 0&&(ce=new Xr,y[j]=ce),ce.getGripSpace()},this.getHand=function(j){let ce=y[j];return ce===void 0&&(ce=new Xr,y[j]=ce),ce.getHandSpace()};function N(j){const ce=x.indexOf(j.inputSource);if(ce===-1)return;const we=y[ce];we!==void 0&&(we.update(j.inputSource,j.frame,c||o),we.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",W);for(let j=0;j<y.length;j++){const ce=x[j];ce!==null&&(x[j]=null,y[j].disconnect(ce))}I=null,V=null,_.reset(),e.setRenderTarget(m),u=null,f=null,d=null,i=null,S=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",z),i.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,he=null,D=null;p.depth&&(D=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=p.stencil?$i:Gi,he=p.stencil?qi:fi);const J={colorFormat:t.RGBA8,depthFormat:D,scaleFactor:r};d=new XRWebGLBinding(i,t),f=d.createProjectionLayer(J),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new pi(f.textureWidth,f.textureHeight,{format:on,type:On,depthTexture:new Bc(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const we={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,t,we),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new pi(u.framebufferWidth,u.framebufferHeight,{format:on,type:On,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ze.setContext(i),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(j){for(let ce=0;ce<j.removed.length;ce++){const we=j.removed[ce],he=x.indexOf(we);he>=0&&(x[he]=null,y[he].disconnect(we))}for(let ce=0;ce<j.added.length;ce++){const we=j.added[ce];let he=x.indexOf(we);if(he===-1){for(let J=0;J<y.length;J++)if(J>=x.length){x.push(we),he=J;break}else if(x[J]===null){x[J]=we,he=J;break}if(he===-1)break}const D=y[he];D&&D.connect(we)}}const B=new v,q=new v;function Z(j,ce,we){B.setFromMatrixPosition(ce.matrixWorld),q.setFromMatrixPosition(we.matrixWorld);const he=B.distanceTo(q),D=ce.projectionMatrix.elements,J=we.projectionMatrix.elements,ae=D[14]/(D[10]-1),Ge=D[14]/(D[10]+1),Q=(D[9]+1)/D[5],ie=(D[9]-1)/D[5],C=(D[8]-1)/D[0],Ce=(J[8]+1)/J[0],re=ae*C,Ee=ae*Ce,de=he/(-C+Ce),Ne=de*-C;if(ce.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ne),j.translateZ(de),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),D[10]===-1)j.projectionMatrix.copy(ce.projectionMatrix),j.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const xe=ae+de,P=Ge+de,b=re-Ne,k=Ee+(he-Ne),$=Q*Ge/P*xe,se=ie*Ge/P*xe;j.projectionMatrix.makePerspective(b,k,$,se,xe,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ue(j,ce){ce===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ce.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let ce=j.near,we=j.far;_.texture!==null&&(_.depthNear>0&&(ce=_.depthNear),_.depthFar>0&&(we=_.depthFar)),M.near=L.near=R.near=ce,M.far=L.far=R.far=we,(I!==M.near||V!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,V=M.far),R.layers.mask=j.layers.mask|2,L.layers.mask=j.layers.mask|4,M.layers.mask=R.layers.mask|L.layers.mask;const he=j.parent,D=M.cameras;ue(M,he);for(let J=0;J<D.length;J++)ue(D[J],he);D.length===2?Z(M,R,L):M.projectionMatrix.copy(R.projectionMatrix),te(j,M,he)};function te(j,ce,we){we===null?j.matrix.copy(ce.matrixWorld):(j.matrix.copy(we.matrixWorld),j.matrix.invert(),j.matrix.multiply(ce.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ce.projectionMatrix),j.projectionMatrixInverse.copy(ce.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=_s*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let Se=null;function Oe(j,ce){if(h=ce.getViewerPose(c||o),g=ce,h!==null){const we=h.views;u!==null&&(e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S));let he=!1;we.length!==M.cameras.length&&(M.cameras.length=0,he=!0);for(let ae=0;ae<we.length;ae++){const Ge=we[ae];let Q=null;if(u!==null)Q=u.getViewport(Ge);else{const C=d.getViewSubImage(f,Ge);Q=C.viewport,ae===0&&(e.setRenderTargetTextures(S,C.colorTexture,f.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(S))}let ie=E[ae];ie===void 0&&(ie=new rn,ie.layers.enable(ae),ie.viewport=new Et,E[ae]=ie),ie.matrix.fromArray(Ge.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Ge.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Q.x,Q.y,Q.width,Q.height),ae===0&&(M.matrix.copy(ie.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),he===!0&&M.cameras.push(ie)}const D=i.enabledFeatures;if(D&&D.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const ae=d.getDepthInformation(we[0]);ae&&ae.isValid&&ae.texture&&_.init(e,ae,i.renderState)}}for(let we=0;we<y.length;we++){const he=x[we],D=y[we];he!==null&&D!==void 0&&D.update(he,ce,c||o)}Se&&Se(j,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}const ze=new $c;ze.setAnimationLoop(Oe),this.setAnimationLoop=function(j){Se=j},this.dispose=function(){}}}const ii=new Sn,S0=new ct;function M0(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ic(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,S,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&u(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,S,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Zt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Zt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=e.get(m),y=S.envMap,x=S.envMapRotation;y&&(p.envMap.value=y,ii.copy(x),ii.x*=-1,ii.y*=-1,ii.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),p.envMapRotation.value.setFromMatrix4(S0.makeRotationFromEuler(ii)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,S){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function b0(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){const x=y.program;n.uniformBlockBinding(S,x)}function c(S,y){let x=i[S.id];x===void 0&&(g(S),x=h(S),i[S.id]=x,S.addEventListener("dispose",p));const T=y.program;n.updateUBOMapping(S,T);const A=e.render.frame;r[S.id]!==A&&(f(S),r[S.id]=A)}function h(S){const y=d();S.__bindingPointIndex=y;const x=s.createBuffer(),T=S.__size,A=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,T,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const y=i[S.id],x=S.uniforms,T=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let A=0,R=x.length;A<R;A++){const L=Array.isArray(x[A])?x[A]:[x[A]];for(let E=0,M=L.length;E<M;E++){const I=L[E];if(u(I,A,E,T)===!0){const V=I.__offset,N=Array.isArray(I.value)?I.value:[I.value];let z=0;for(let W=0;W<N.length;W++){const B=N[W],q=_(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,V+z,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,z),z+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(S,y,x,T){const A=S.value,R=y+"_"+x;if(T[R]===void 0)return typeof A=="number"||typeof A=="boolean"?T[R]=A:T[R]=A.clone(),!0;{const L=T[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return T[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(S){const y=S.uniforms;let x=0;const T=16;for(let R=0,L=y.length;R<L;R++){const E=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,I=E.length;M<I;M++){const V=E[M],N=Array.isArray(V.value)?V.value:[V.value];for(let z=0,W=N.length;z<W;z++){const B=N[z],q=_(B),Z=x%T,ue=Z%q.boundary,te=Z+ue;x+=ue,te!==0&&T-te<q.storage&&(x+=T-te),V.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=q.storage}}}const A=x%T;return A>0&&(x+=T-A),S.__size=x,S.__cache={},this}function _(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function p(S){const y=S.target;y.removeEventListener("dispose",p);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(const S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class w0{constructor(e={}){const{canvas:t=du(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ht,this.toneMapping=qn,this.toneMappingExposure=1;const x=this;let T=!1,A=0,R=0,L=null,E=-1,M=null;const I=new Et,V=new Et;let N=null;const z=new He(0);let W=0,B=t.width,q=t.height,Z=1,ue=null,te=null;const Se=new Et(0,0,B,q),Oe=new Et(0,0,B,q);let ze=!1;const j=new fa;let ce=!1,we=!1;this.transmissionResolutionScale=1;const he=new ct,D=new ct,J=new v,ae=new Et,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Q=!1;function ie(){return L===null?Z:1}let C=n;function Ce(w,U){return t.getContext(w,U)}try{const w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xr}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ye,!1),C===null){const U="webgl2";if(C=Ce(U,w),C===null)throw Ce(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let re,Ee,de,Ne,xe,P,b,k,$,se,K,Le,me,be,Qe,le,Te,Ue,Fe,Re,et,Ye,mt,O;function ge(){re=new Om(C),re.init(),Ye=new g0(C,re),Ee=new Tm(C,re,e,Ye),de=new p0(C,re),Ee.reverseDepthBuffer&&f&&de.buffers.depth.setReversed(!0),Ne=new Fm(C),xe=new t0,P=new m0(C,re,de,xe,Ee,Ye,Ne),b=new Pm(x),k=new Dm(x),$=new Gd(C),mt=new Em(C,$),se=new Nm(C,$,Ne,mt),K=new zm(C,se,$,Ne),Fe=new Bm(C,Ee,P),le=new Rm(xe),Le=new e0(x,b,k,re,Ee,mt,le),me=new M0(x,xe),be=new i0,Qe=new c0(re),Ue=new wm(x,b,k,de,K,u,l),Te=new d0(x,K,Ee),O=new b0(C,Ne,Ee,de),Re=new Am(C,re,Ne),et=new Um(C,re,Ne),Ne.programs=Le.programs,x.capabilities=Ee,x.extensions=re,x.properties=xe,x.renderLists=be,x.shadowMap=Te,x.state=de,x.info=Ne}ge();const Y=new y0(x,C);this.xr=Y,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const w=re.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=re.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(w){w!==void 0&&(Z=w,this.setSize(B,q,!1))},this.getSize=function(w){return w.set(B,q)},this.setSize=function(w,U,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,q=U,t.width=Math.floor(w*Z),t.height=Math.floor(U*Z),G===!0&&(t.style.width=w+"px",t.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(B*Z,q*Z).floor()},this.setDrawingBufferSize=function(w,U,G){B=w,q=U,Z=G,t.width=Math.floor(w*G),t.height=Math.floor(U*G),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(Se)},this.setViewport=function(w,U,G,X){w.isVector4?Se.set(w.x,w.y,w.z,w.w):Se.set(w,U,G,X),de.viewport(I.copy(Se).multiplyScalar(Z).round())},this.getScissor=function(w){return w.copy(Oe)},this.setScissor=function(w,U,G,X){w.isVector4?Oe.set(w.x,w.y,w.z,w.w):Oe.set(w,U,G,X),de.scissor(V.copy(Oe).multiplyScalar(Z).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(w){de.setScissorTest(ze=w)},this.setOpaqueSort=function(w){ue=w},this.setTransparentSort=function(w){te=w},this.getClearColor=function(w){return w.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,G=!0){let X=0;if(w){let F=!1;if(L!==null){const oe=L.texture.format;F=oe===ha||oe===ca||oe===la}if(F){const oe=L.texture.type,_e=oe===On||oe===fi||oe===gs||oe===qi||oe===oa||oe===aa,Ae=Ue.getClearColor(),Pe=Ue.getClearAlpha(),Be=Ae.r,ke=Ae.g,Ie=Ae.b;_e?(g[0]=Be,g[1]=ke,g[2]=Ie,g[3]=Pe,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Be,_[1]=ke,_[2]=Ie,_[3]=Pe,C.clearBufferiv(C.COLOR,0,_))}else X|=C.COLOR_BUFFER_BIT}U&&(X|=C.DEPTH_BUFFER_BIT),G&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ue.dispose(),be.dispose(),Qe.dispose(),xe.dispose(),b.dispose(),k.dispose(),K.dispose(),mt.dispose(),O.dispose(),Le.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ba),Y.removeEventListener("sessionend",wa),jn.stop()};function ee(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=Ne.autoReset,U=Te.enabled,G=Te.autoUpdate,X=Te.needsUpdate,F=Te.type;ge(),Ne.autoReset=w,Te.enabled=U,Te.autoUpdate=G,Te.needsUpdate=X,Te.type=F}function ye(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ze(w){const U=w.target;U.removeEventListener("dispose",Ze),bt(U)}function bt(w){Bt(w),xe.remove(w)}function Bt(w){const U=xe.get(w).programs;U!==void 0&&(U.forEach(function(G){Le.releaseProgram(G)}),w.isShaderMaterial&&Le.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,G,X,F,oe){U===null&&(U=Ge);const _e=F.isMesh&&F.matrixWorld.determinant()<0,Ae=sh(w,U,G,X,F);de.setMaterial(X,_e);let Pe=G.index,Be=1;if(X.wireframe===!0){if(Pe=se.getWireframeAttribute(G),Pe===void 0)return;Be=2}const ke=G.drawRange,Ie=G.attributes.position;let nt=ke.start*Be,at=(ke.start+ke.count)*Be;oe!==null&&(nt=Math.max(nt,oe.start*Be),at=Math.min(at,(oe.start+oe.count)*Be)),Pe!==null?(nt=Math.max(nt,0),at=Math.min(at,Pe.count)):Ie!=null&&(nt=Math.max(nt,0),at=Math.min(at,Ie.count));const Tt=at-nt;if(Tt<0||Tt===1/0)return;mt.setup(F,X,Ae,G,Pe);let wt,it=Re;if(Pe!==null&&(wt=$.get(Pe),it=et,it.setIndex(wt)),F.isMesh)X.wireframe===!0?(de.setLineWidth(X.wireframeLinewidth*ie()),it.setMode(C.LINES)):it.setMode(C.TRIANGLES);else if(F.isLine){let De=X.linewidth;De===void 0&&(De=1),de.setLineWidth(De*ie()),F.isLineSegments?it.setMode(C.LINES):F.isLineLoop?it.setMode(C.LINE_LOOP):it.setMode(C.LINE_STRIP)}else F.isPoints?it.setMode(C.POINTS):F.isSprite&&it.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ai("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))it.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const De=F._multiDrawStarts,Ut=F._multiDrawCounts,lt=F._multiDrawCount,cn=Pe?$.get(Pe).bytesPerElement:1,Si=xe.get(X).currentProgram.getUniforms();for(let $t=0;$t<lt;$t++)Si.setValue(C,"_gl_DrawID",$t),it.render(De[$t]/cn,Ut[$t])}else if(F.isInstancedMesh)it.renderInstances(nt,Tt,F.count);else if(G.isInstancedBufferGeometry){const De=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ut=Math.min(G.instanceCount,De);it.renderInstances(nt,Tt,Ut)}else it.render(nt,Tt)};function ht(w,U,G){w.transparent===!0&&w.side===pn&&w.forceSinglePass===!1?(w.side=Zt,w.needsUpdate=!0,As(w,U,G),w.side=yn,w.needsUpdate=!0,As(w,U,G),w.side=pn):As(w,U,G)}this.compile=function(w,U,G=null){G===null&&(G=w),m=Qe.get(G),m.init(U),y.push(m),G.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),w!==G&&w.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();const X=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const oe=F.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){const Ae=oe[_e];ht(Ae,G,F),X.add(Ae)}else ht(oe,G,F),X.add(oe)}),m=y.pop(),X},this.compileAsync=function(w,U,G=null){const X=this.compile(w,U,G);return new Promise(F=>{function oe(){if(X.forEach(function(_e){xe.get(_e).currentProgram.isReady()&&X.delete(_e)}),X.size===0){F(w);return}setTimeout(oe,10)}re.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ln=null;function bn(w){ln&&ln(w)}function ba(){jn.stop()}function wa(){jn.start()}const jn=new $c;jn.setAnimationLoop(bn),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(w){ln=w,Y.setAnimationLoop(w),w===null?jn.stop():jn.start()},Y.addEventListener("sessionstart",ba),Y.addEventListener("sessionend",wa),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(U),U=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,U,L),m=Qe.get(w,y.length),m.init(U),y.push(m),D.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),j.setFromProjectionMatrix(D),we=this.localClippingEnabled,ce=le.init(this.clippingPlanes,we),p=be.get(w,S.length),p.init(),S.push(p),Y.enabled===!0&&Y.isPresenting===!0){const oe=x.xr.getDepthSensingMesh();oe!==null&&wr(oe,U,-1/0,x.sortObjects)}wr(w,U,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(ue,te),Q=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Q&&Ue.addToRenderList(p,w),this.info.render.frame++,ce===!0&&le.beginShadows();const G=m.state.shadowsArray;Te.render(G,w,U),ce===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=p.opaque,F=p.transmissive;if(m.setupLights(),U.isArrayCamera){const oe=U.cameras;if(F.length>0)for(let _e=0,Ae=oe.length;_e<Ae;_e++){const Pe=oe[_e];Aa(X,F,w,Pe)}Q&&Ue.render(w);for(let _e=0,Ae=oe.length;_e<Ae;_e++){const Pe=oe[_e];Ea(p,w,Pe,Pe.viewport)}}else F.length>0&&Aa(X,F,w,U),Q&&Ue.render(w),Ea(p,w,U);L!==null&&R===0&&(P.updateMultisampleRenderTarget(L),P.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(x,w,U),mt.resetDefaultState(),E=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],ce===!0&&le.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function wr(w,U,G,X){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||j.intersectsSprite(w)){X&&ae.setFromMatrixPosition(w.matrixWorld).applyMatrix4(D);const _e=K.update(w),Ae=w.material;Ae.visible&&p.push(w,_e,Ae,G,ae.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||j.intersectsObject(w))){const _e=K.update(w),Ae=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ae.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ae.copy(_e.boundingSphere.center)),ae.applyMatrix4(w.matrixWorld).applyMatrix4(D)),Array.isArray(Ae)){const Pe=_e.groups;for(let Be=0,ke=Pe.length;Be<ke;Be++){const Ie=Pe[Be],nt=Ae[Ie.materialIndex];nt&&nt.visible&&p.push(w,_e,nt,G,ae.z,Ie)}}else Ae.visible&&p.push(w,_e,Ae,G,ae.z,null)}}const oe=w.children;for(let _e=0,Ae=oe.length;_e<Ae;_e++)wr(oe[_e],U,G,X)}function Ea(w,U,G,X){const F=w.opaque,oe=w.transmissive,_e=w.transparent;m.setupLightsView(G),ce===!0&&le.setGlobalState(x.clippingPlanes,G),X&&de.viewport(I.copy(X)),F.length>0&&Es(F,U,G),oe.length>0&&Es(oe,U,G),_e.length>0&&Es(_e,U,G),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Aa(w,U,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new pi(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Ms:On,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const oe=m.state.transmissionRenderTarget[X.id],_e=X.viewport||I;oe.setSize(_e.z*x.transmissionResolutionScale,_e.w*x.transmissionResolutionScale);const Ae=x.getRenderTarget();x.setRenderTarget(oe),x.getClearColor(z),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),Q&&Ue.render(G);const Pe=x.toneMapping;x.toneMapping=qn;const Be=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),ce===!0&&le.setGlobalState(x.clippingPlanes,X),Es(w,G,X),P.updateMultisampleRenderTarget(oe),P.updateRenderTargetMipmap(oe),re.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ie=0,nt=U.length;Ie<nt;Ie++){const at=U[Ie],Tt=at.object,wt=at.geometry,it=at.material,De=at.group;if(it.side===pn&&Tt.layers.test(X.layers)){const Ut=it.side;it.side=Zt,it.needsUpdate=!0,Ta(Tt,G,X,wt,it,De),it.side=Ut,it.needsUpdate=!0,ke=!0}}ke===!0&&(P.updateMultisampleRenderTarget(oe),P.updateRenderTargetMipmap(oe))}x.setRenderTarget(Ae),x.setClearColor(z,W),Be!==void 0&&(X.viewport=Be),x.toneMapping=Pe}function Es(w,U,G){const X=U.isScene===!0?U.overrideMaterial:null;for(let F=0,oe=w.length;F<oe;F++){const _e=w[F],Ae=_e.object,Pe=_e.geometry,Be=X===null?_e.material:X,ke=_e.group;Ae.layers.test(G.layers)&&Ta(Ae,U,G,Pe,Be,ke)}}function Ta(w,U,G,X,F,oe){w.onBeforeRender(x,U,G,X,F,oe),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(x,U,G,X,w,oe),F.transparent===!0&&F.side===pn&&F.forceSinglePass===!1?(F.side=Zt,F.needsUpdate=!0,x.renderBufferDirect(G,U,X,F,w,oe),F.side=yn,F.needsUpdate=!0,x.renderBufferDirect(G,U,X,F,w,oe),F.side=pn):x.renderBufferDirect(G,U,X,F,w,oe),w.onAfterRender(x,U,G,X,F,oe)}function As(w,U,G){U.isScene!==!0&&(U=Ge);const X=xe.get(w),F=m.state.lights,oe=m.state.shadowsArray,_e=F.state.version,Ae=Le.getParameters(w,F.state,oe,U,G),Pe=Le.getProgramCacheKey(Ae);let Be=X.programs;X.environment=w.isMeshStandardMaterial?U.environment:null,X.fog=U.fog,X.envMap=(w.isMeshStandardMaterial?k:b).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Be===void 0&&(w.addEventListener("dispose",Ze),Be=new Map,X.programs=Be);let ke=Be.get(Pe);if(ke!==void 0){if(X.currentProgram===ke&&X.lightsStateVersion===_e)return Pa(w,Ae),ke}else Ae.uniforms=Le.getUniforms(w),w.onBeforeCompile(Ae,x),ke=Le.acquireProgram(Ae,Pe),Be.set(Pe,ke),X.uniforms=Ae.uniforms;const Ie=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=le.uniform),Pa(w,Ae),X.needsLights=oh(w),X.lightsStateVersion=_e,X.needsLights&&(Ie.ambientLightColor.value=F.state.ambient,Ie.lightProbe.value=F.state.probe,Ie.directionalLights.value=F.state.directional,Ie.directionalLightShadows.value=F.state.directionalShadow,Ie.spotLights.value=F.state.spot,Ie.spotLightShadows.value=F.state.spotShadow,Ie.rectAreaLights.value=F.state.rectArea,Ie.ltc_1.value=F.state.rectAreaLTC1,Ie.ltc_2.value=F.state.rectAreaLTC2,Ie.pointLights.value=F.state.point,Ie.pointLightShadows.value=F.state.pointShadow,Ie.hemisphereLights.value=F.state.hemi,Ie.directionalShadowMap.value=F.state.directionalShadowMap,Ie.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ie.spotShadowMap.value=F.state.spotShadowMap,Ie.spotLightMatrix.value=F.state.spotLightMatrix,Ie.spotLightMap.value=F.state.spotLightMap,Ie.pointShadowMap.value=F.state.pointShadowMap,Ie.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=ke,X.uniformsList=null,ke}function Ra(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=hr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Pa(w,U){const G=xe.get(w);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.batchingColor=U.batchingColor,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.instancingMorph=U.instancingMorph,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function sh(w,U,G,X,F){U.isScene!==!0&&(U=Ge),P.resetTextureUnits();const oe=U.fog,_e=X.isMeshStandardMaterial?U.environment:null,Ae=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ji,Pe=(X.isMeshStandardMaterial?k:b).get(X.envMap||_e),Be=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ke=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ie=!!G.morphAttributes.position,nt=!!G.morphAttributes.normal,at=!!G.morphAttributes.color;let Tt=qn;X.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Tt=x.toneMapping);const wt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,it=wt!==void 0?wt.length:0,De=xe.get(X),Ut=m.state.lights;if(ce===!0&&(we===!0||w!==M)){const Vt=w===M&&X.id===E;le.setState(X,w,Vt)}let lt=!1;X.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Ut.state.version||De.outputColorSpace!==Ae||F.isBatchedMesh&&De.batching===!1||!F.isBatchedMesh&&De.batching===!0||F.isBatchedMesh&&De.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&De.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&De.instancing===!1||!F.isInstancedMesh&&De.instancing===!0||F.isSkinnedMesh&&De.skinning===!1||!F.isSkinnedMesh&&De.skinning===!0||F.isInstancedMesh&&De.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&De.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&De.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&De.instancingMorph===!1&&F.morphTexture!==null||De.envMap!==Pe||X.fog===!0&&De.fog!==oe||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==le.numPlanes||De.numIntersection!==le.numIntersection)||De.vertexAlphas!==Be||De.vertexTangents!==ke||De.morphTargets!==Ie||De.morphNormals!==nt||De.morphColors!==at||De.toneMapping!==Tt||De.morphTargetsCount!==it)&&(lt=!0):(lt=!0,De.__version=X.version);let cn=De.currentProgram;lt===!0&&(cn=As(X,U,F));let Si=!1,$t=!1,es=!1;const _t=cn.getUniforms(),en=De.uniforms;if(de.useProgram(cn.program)&&(Si=!0,$t=!0,es=!0),X.id!==E&&(E=X.id,$t=!0),Si||M!==w){de.buffers.depth.getReversed()?(he.copy(w.projectionMatrix),pu(he),mu(he),_t.setValue(C,"projectionMatrix",he)):_t.setValue(C,"projectionMatrix",w.projectionMatrix),_t.setValue(C,"viewMatrix",w.matrixWorldInverse);const Yt=_t.map.cameraPosition;Yt!==void 0&&Yt.setValue(C,J.setFromMatrixPosition(w.matrixWorld)),Ee.logarithmicDepthBuffer&&_t.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&_t.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,$t=!0,es=!0)}if(F.isSkinnedMesh){_t.setOptional(C,F,"bindMatrix"),_t.setOptional(C,F,"bindMatrixInverse");const Vt=F.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),_t.setValue(C,"boneTexture",Vt.boneTexture,P))}F.isBatchedMesh&&(_t.setOptional(C,F,"batchingTexture"),_t.setValue(C,"batchingTexture",F._matricesTexture,P),_t.setOptional(C,F,"batchingIdTexture"),_t.setValue(C,"batchingIdTexture",F._indirectTexture,P),_t.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&_t.setValue(C,"batchingColorTexture",F._colorsTexture,P));const tn=G.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&Fe.update(F,G,cn),($t||De.receiveShadow!==F.receiveShadow)&&(De.receiveShadow=F.receiveShadow,_t.setValue(C,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(en.envMap.value=Pe,en.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&U.environment!==null&&(en.envMapIntensity.value=U.environmentIntensity),$t&&(_t.setValue(C,"toneMappingExposure",x.toneMappingExposure),De.needsLights&&rh(en,es),oe&&X.fog===!0&&me.refreshFogUniforms(en,oe),me.refreshMaterialUniforms(en,X,Z,q,m.state.transmissionRenderTarget[w.id]),hr.upload(C,Ra(De),en,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(hr.upload(C,Ra(De),en,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&_t.setValue(C,"center",F.center),_t.setValue(C,"modelViewMatrix",F.modelViewMatrix),_t.setValue(C,"normalMatrix",F.normalMatrix),_t.setValue(C,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Vt=X.uniformsGroups;for(let Yt=0,Er=Vt.length;Yt<Er;Yt++){const Kn=Vt[Yt];O.update(Kn,cn),O.bind(Kn,cn)}}return cn}function rh(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function oh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,U,G){xe.get(w.texture).__webglTexture=U,xe.get(w.depthTexture).__webglTexture=G;const X=xe.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=G===void 0,X.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){const G=xe.get(w);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0};const ah=C.createFramebuffer();this.setRenderTarget=function(w,U=0,G=0){L=w,A=U,R=G;let X=!0,F=null,oe=!1,_e=!1;if(w){const Pe=xe.get(w);if(Pe.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(C.FRAMEBUFFER,null),X=!1;else if(Pe.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(Pe.__hasExternalTextures)P.rebindTextures(w,xe.get(w.texture).__webglTexture,xe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ie=w.depthTexture;if(Pe.__boundDepthTexture!==Ie){if(Ie!==null&&xe.has(Ie)&&(w.width!==Ie.image.width||w.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}const Be=w.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(_e=!0);const ke=xe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ke[U])?F=ke[U][G]:F=ke[U],oe=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?F=xe.get(w).__webglMultisampledFramebuffer:Array.isArray(ke)?F=ke[G]:F=ke,I.copy(w.viewport),V.copy(w.scissor),N=w.scissorTest}else I.copy(Se).multiplyScalar(Z).floor(),V.copy(Oe).multiplyScalar(Z).floor(),N=ze;if(G!==0&&(F=ah),de.bindFramebuffer(C.FRAMEBUFFER,F)&&X&&de.drawBuffers(w,F),de.viewport(I),de.scissor(V),de.setScissorTest(N),oe){const Pe=xe.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,Pe.__webglTexture,G)}else if(_e){const Pe=xe.get(w.texture),Be=U;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pe.__webglTexture,G,Be)}else if(w!==null&&G!==0){const Pe=xe.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Pe.__webglTexture,G)}E=-1},this.readRenderTargetPixels=function(w,U,G,X,F,oe,_e){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(Ae=Ae[_e]),Ae){de.bindFramebuffer(C.FRAMEBUFFER,Ae);try{const Pe=w.texture,Be=Pe.format,ke=Pe.type;if(!Ee.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-X&&G>=0&&G<=w.height-F&&C.readPixels(U,G,X,F,Ye.convert(Be),Ye.convert(ke),oe)}finally{const Pe=L!==null?xe.get(L).__webglFramebuffer:null;de.bindFramebuffer(C.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(w,U,G,X,F,oe,_e){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(Ae=Ae[_e]),Ae){const Pe=w.texture,Be=Pe.format,ke=Pe.type;if(!Ee.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-X&&G>=0&&G<=w.height-F){de.bindFramebuffer(C.FRAMEBUFFER,Ae);const Ie=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ie),C.bufferData(C.PIXEL_PACK_BUFFER,oe.byteLength,C.STREAM_READ),C.readPixels(U,G,X,F,Ye.convert(Be),Ye.convert(ke),0);const nt=L!==null?xe.get(L).__webglFramebuffer:null;de.bindFramebuffer(C.FRAMEBUFFER,nt);const at=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await fu(C,at,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ie),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,oe),C.deleteBuffer(Ie),C.deleteSync(at),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,G=0){w.isTexture!==!0&&(ai("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);const X=Math.pow(2,-G),F=Math.floor(w.image.width*X),oe=Math.floor(w.image.height*X),_e=U!==null?U.x:0,Ae=U!==null?U.y:0;P.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,G,0,0,_e,Ae,F,oe),de.unbindTexture()};const lh=C.createFramebuffer(),ch=C.createFramebuffer();this.copyTextureToTexture=function(w,U,G=null,X=null,F=0,oe=null){w.isTexture!==!0&&(ai("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],U=arguments[2],oe=arguments[3]||0,G=null),oe===null&&(F!==0?(ai("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=F,F=0):oe=0);let _e,Ae,Pe,Be,ke,Ie,nt,at,Tt;const wt=w.isCompressedTexture?w.mipmaps[oe]:w.image;if(G!==null)_e=G.max.x-G.min.x,Ae=G.max.y-G.min.y,Pe=G.isBox3?G.max.z-G.min.z:1,Be=G.min.x,ke=G.min.y,Ie=G.isBox3?G.min.z:0;else{const tn=Math.pow(2,-F);_e=Math.floor(wt.width*tn),Ae=Math.floor(wt.height*tn),w.isDataArrayTexture?Pe=wt.depth:w.isData3DTexture?Pe=Math.floor(wt.depth*tn):Pe=1,Be=0,ke=0,Ie=0}X!==null?(nt=X.x,at=X.y,Tt=X.z):(nt=0,at=0,Tt=0);const it=Ye.convert(U.format),De=Ye.convert(U.type);let Ut;U.isData3DTexture?(P.setTexture3D(U,0),Ut=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(P.setTexture2DArray(U,0),Ut=C.TEXTURE_2D_ARRAY):(P.setTexture2D(U,0),Ut=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);const lt=C.getParameter(C.UNPACK_ROW_LENGTH),cn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Si=C.getParameter(C.UNPACK_SKIP_PIXELS),$t=C.getParameter(C.UNPACK_SKIP_ROWS),es=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,wt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,wt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Be),C.pixelStorei(C.UNPACK_SKIP_ROWS,ke),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ie);const _t=w.isDataArrayTexture||w.isData3DTexture,en=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){const tn=xe.get(w),Vt=xe.get(U),Yt=xe.get(tn.__renderTarget),Er=xe.get(Vt.__renderTarget);de.bindFramebuffer(C.READ_FRAMEBUFFER,Yt.__webglFramebuffer),de.bindFramebuffer(C.DRAW_FRAMEBUFFER,Er.__webglFramebuffer);for(let Kn=0;Kn<Pe;Kn++)_t&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xe.get(w).__webglTexture,F,Ie+Kn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xe.get(U).__webglTexture,oe,Tt+Kn)),C.blitFramebuffer(Be,ke,_e,Ae,nt,at,_e,Ae,C.DEPTH_BUFFER_BIT,C.NEAREST);de.bindFramebuffer(C.READ_FRAMEBUFFER,null),de.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||xe.has(w)){const tn=xe.get(w),Vt=xe.get(U);de.bindFramebuffer(C.READ_FRAMEBUFFER,lh),de.bindFramebuffer(C.DRAW_FRAMEBUFFER,ch);for(let Yt=0;Yt<Pe;Yt++)_t?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,tn.__webglTexture,F,Ie+Yt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,tn.__webglTexture,F),en?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Vt.__webglTexture,oe,Tt+Yt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Vt.__webglTexture,oe),F!==0?C.blitFramebuffer(Be,ke,_e,Ae,nt,at,_e,Ae,C.COLOR_BUFFER_BIT,C.NEAREST):en?C.copyTexSubImage3D(Ut,oe,nt,at,Tt+Yt,Be,ke,_e,Ae):C.copyTexSubImage2D(Ut,oe,nt,at,Be,ke,_e,Ae);de.bindFramebuffer(C.READ_FRAMEBUFFER,null),de.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else en?w.isDataTexture||w.isData3DTexture?C.texSubImage3D(Ut,oe,nt,at,Tt,_e,Ae,Pe,it,De,wt.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(Ut,oe,nt,at,Tt,_e,Ae,Pe,it,wt.data):C.texSubImage3D(Ut,oe,nt,at,Tt,_e,Ae,Pe,it,De,wt):w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,oe,nt,at,_e,Ae,it,De,wt.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,oe,nt,at,wt.width,wt.height,it,wt.data):C.texSubImage2D(C.TEXTURE_2D,oe,nt,at,_e,Ae,it,De,wt);C.pixelStorei(C.UNPACK_ROW_LENGTH,lt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,cn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Si),C.pixelStorei(C.UNPACK_SKIP_ROWS,$t),C.pixelStorei(C.UNPACK_SKIP_IMAGES,es),oe===0&&U.generateMipmaps&&C.generateMipmap(Ut),de.unbindTexture()},this.copyTextureToTexture3D=function(w,U,G=null,X=null,F=0){return w.isTexture!==!0&&(ai("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,X=arguments[1]||null,w=arguments[2],U=arguments[3],F=arguments[4]||0),ai('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,G,X,F)},this.initRenderTarget=function(w){xe.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),de.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,de.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}const kl={type:"change"},Ma={type:"start"},eh={type:"end"},er=new Ji,Hl=new Vn,E0=Math.cos(70*vt.DEG2RAD),Pt=new v,qt=2*Math.PI,dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ro=1e-6;class A0 extends kd{constructor(e,t=null){super(e,t),this.state=dt.NONE,this.enabled=!0,this.target=new v,this.cursor=new v,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ki.ROTATE,MIDDLE:ki.DOLLY,RIGHT:ki.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new v,this._lastQuaternion=new $n,this._lastTargetPosition=new v,this._quat=new $n().setFromUnitVectors(e.up,new v(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ml,this._sphericalDelta=new ml,this._scale=1,this._panOffset=new v,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new v,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=R0.bind(this),this._onPointerDown=T0.bind(this),this._onPointerUp=P0.bind(this),this._onContextMenu=U0.bind(this),this._onMouseWheel=I0.bind(this),this._onKeyDown=D0.bind(this),this._onTouchStart=O0.bind(this),this._onTouchMove=N0.bind(this),this._onMouseDown=C0.bind(this),this._onMouseMove=L0.bind(this),this._interceptControlDown=F0.bind(this),this._interceptControlUp=B0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(kl),this.update(),this.state=dt.NONE}update(e=null){const t=this.object.position;Pt.copy(t).sub(this.target),Pt.applyQuaternion(this._quat),this._spherical.setFromVector3(Pt),this.autoRotate&&this.state===dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=qt:n>Math.PI&&(n-=qt),i<-Math.PI?i+=qt:i>Math.PI&&(i-=qt),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Pt.setFromSpherical(this._spherical),Pt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Pt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Pt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new v(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new v(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Pt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(er.origin.copy(this.object.position),er.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(er.direction))<E0?this.object.lookAt(this.target):(Hl.setFromNormalAndCoplanarPoint(this.object.up,this.target),er.intersectPlane(Hl,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ro||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ro||this._lastTargetPosition.distanceToSquared(this.target)>ro?(this.dispatchEvent(kl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?qt/60*this.autoRotateSpeed*e:qt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Pt.setFromMatrixColumn(t,0),Pt.multiplyScalar(-e),this._panOffset.add(Pt)}_panUp(e,t){this.screenSpacePanning===!0?Pt.setFromMatrixColumn(t,1):(Pt.setFromMatrixColumn(t,0),Pt.crossVectors(this.object.up,Pt)),Pt.multiplyScalar(e),this._panOffset.add(Pt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Pt.copy(i).sub(this.target);let r=Pt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function T0(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function R0(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function P0(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(eh),this.state=dt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function C0(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=dt.DOLLY;break;case ki.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=dt.ROTATE}break;case ki.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=dt.PAN}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Ma)}function L0(s){switch(this.state){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function I0(s){this.enabled===!1||this.enableZoom===!1||this.state!==dt.NONE||(s.preventDefault(),this.dispatchEvent(Ma),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(eh))}function D0(s){this.enabled!==!1&&this._handleKeyDown(s)}function O0(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Fi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=dt.TOUCH_ROTATE;break;case Fi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=dt.TOUCH_PAN;break;default:this.state=dt.NONE}break;case 2:switch(this.touches.TWO){case Fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=dt.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=dt.TOUCH_DOLLY_ROTATE;break;default:this.state=dt.NONE}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Ma)}function N0(s){switch(this._trackPointer(s),this.state){case dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=dt.NONE}}function U0(s){this.enabled!==!1&&s.preventDefault()}function F0(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function B0(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Dn=[{id:"truss_mss",nameZh:"集成主桁架与移动维修系统",nameEn:"ITS & Mobile Servicing System",shortNameZh:"主桁架 / 机械臂",accentColor:"#94a3b8",descriptionZh:"横跨 109 米的太空骨架，集成电源母线、氨冷却管路、SARJ 追日转台与加拿大臂2 轨道维修系统。"},{id:"power_thermal",nameZh:"太阳翼发电与热控散热系统",nameEn:"Solar Arrays (SAW/iROSA) & EATCS",shortNameZh:"能源 / 热控",accentColor:"#d99b38",descriptionZh:"4 对 8 翼标志性琥珀金柔性太阳翼、新一代深蓝 iROSA 卷展式太阳翼及高反射白色氨冷散热翼。"},{id:"usos",nameZh:"美国轨道段核心轴与节点",nameEn:"US Orbital Segment (USOS)",shortNameZh:"美国段核心",accentColor:"#38bdf8",descriptionZh:"以和谐号、命运号、团结号构成前中段主轴，延伸出寻求号气闸舱、宁静号节点与穹顶全景观察舱。"},{id:"intl_labs",nameZh:"国际合作实验舱（ESA / JAXA）",nameEn:"International Partner Laboratories",shortNameZh:"欧日实验舱",accentColor:"#818cf8",descriptionZh:"对接于和谐号左右两舷的欧洲哥伦布实验舱与日本希望号实验舱体系（含舱外暴露平台与机械臂）。"},{id:"ros",nameZh:"俄罗斯轨道段（ROS）",nameEn:"Russian Orbital Segment",shortNameZh:"俄罗斯段",accentColor:"#f87171",descriptionZh:"以曙光号、星辰号为后向脊梁，提供轨道维持推进、姿态控制，并向天底延伸出科学号实验舱与码头号节点。"},{id:"visiting",nameZh:"来访载人与货运航天器",nameEn:"Visiting Crew & Cargo Spacecraft",shortNameZh:"来访飞船",accentColor:"#34d399",descriptionZh:"支持「常态在轨构型」与「满载轮换构型」切换，包含载人龙飞船、联盟号 MS、进步号 MS 与天鹅座货运飞船。"}],z0=[{id:"truss_s0",assemblyId:"truss_mss",nameZh:"S0 中心主桁架",nameEn:"Starboard Zero (S0) Truss",code:"ITS-S0",agency:"NASA",agencyLabelZh:"NASA · 美国国家航空航天局",launchYear:"2002 (STS-110)",dimensions:"13.4 × 4.6 × 4.6 m",mass:"13,970 kg",volumeOrPowerLabel:"结构跨距",volumeOrPower:"中央枢纽 · 4 组钛合金 MTS 支架",summaryZh:"S0 桁架通过四根高强度钛合金 MTS 撑杆直接锚固在命运号实验舱顶部，是整个 109 米集成主桁架的中心承力基座，并在前向面铺设移动运输车（MT）导轨。",highlightsZh:["集成 4 套主电源/数据/氨制冷汇流接口，贯通左右舷全部桁架","搭载 GPS 姿态测量天线阵列与脐带电缆管理系统","作为加拿大臂2 轨道移动基座的中央通行段"],featuredAnnotation:!0,annotationPriority:92},{id:"truss_p1",assemblyId:"truss_mss",nameZh:"P1 左舷热控桁架",nameEn:"Port 1 (P1) Thermal Truss",code:"ITS-P1",agency:"NASA",agencyLabelZh:"NASA · 美国国家航空航天局",launchYear:"2002 (STS-113)",dimensions:"13.7 × 4.6 × 3.8 m",mass:"12,500 kg",volumeOrPowerLabel:"热控回路",volumeOrPower:"EATCS Loop B · 氨泵模块",summaryZh:"对接于 S0 桁架左舷，承载 B 回路外部主动热控系统（EATCS）氨泵组件、热控散热翼旋转接头（TRRJ）以及舱外航天员使用的 CETA 轨道手推车。",highlightsZh:["后向安装 TRRJ 旋转驱动机构，支撑 3 组白色 EATCS 散热翼","前向导轨与 S0 无缝衔接，支持移动运输车向 P3 延伸","内置 290 kg 无水液氨循环泵，排散美欧日加舱段废热"]},{id:"truss_s1",assemblyId:"truss_mss",nameZh:"S1 右舷热控桁架",nameEn:"Starboard 1 (S1) Thermal Truss",code:"ITS-S1",agency:"NASA",agencyLabelZh:"NASA · 美国国家航空航天局",launchYear:"2002 (STS-112)",dimensions:"13.7 × 4.6 × 3.8 m",mass:"12,500 kg",volumeOrPowerLabel:"热控回路",volumeOrPower:"EATCS Loop A · S 波段通信",summaryZh:"对接于 S0 桁架右舷，与 P1 对称布置，负责 A 回路液氨热控循环与右舷 3 组白色 EATCS 辐射散热翼驱动，并搭载 S 波段通信天线与 CETA 轨道车。",highlightsZh:["通过右舷 TRRJ 使白色散热翼在日照期自动侧对太阳","搭载氮气增压箱与外部相机云台，辅助机械臂作业监视","为右舷太阳翼桁架提供主供电母线与结构过渡"]},{id:"truss_p3p4",assemblyId:"truss_mss",nameZh:"P3/P4 左舷太阳翼桁架与 SARJ",nameEn:"Port 3/4 Truss & Port SARJ",code:"ITS-P3/P4",agency:"NASA",agencyLabelZh:"NASA · 美国国家航空航天局",launchYear:"2006 (STS-115)",dimensions:"13.8 × 4.8 × 4.5 m",mass:"15,824 kg",volumeOrPowerLabel:"旋转自由度",volumeOrPower:"360° Alpha 连续追日 · 含 P4 PVTCS",summaryZh:"由非旋转段 P3、直径 3.2 米的左舷太阳阿尔法旋转接头（Port SARJ）和旋转光伏段 P4 组成，负责驱动整个左舷外段（P4/P5/P6）绕桁架轴 360° 连续追日，并挂载白色 P4 光伏散热翼（PVTCS）。",highlightsZh:["Port SARJ 为全站核心 α 轴转盘，内含电滑环传输数十千瓦电力","P4 综合电子组件（IEA）集成锂离子电池与直流稳压器","自带 13.6 m × 3.1 m 白色 7 片式 PVTCS 光伏专用散热翼"]},{id:"truss_s3s4",assemblyId:"truss_mss",nameZh:"S3/S4 右舷太阳翼桁架与 SARJ",nameEn:"Starboard 3/4 Truss & Stbd SARJ",code:"ITS-S3/S4",agency:"NASA",agencyLabelZh:"NASA · 美国国家航空航天局",launchYear:"2007 (STS-117)",dimensions:"13.8 × 4.8 × 4.5 m",mass:"15,824 kg",volumeOrPowerLabel:"旋转自由度",volumeOrPower:"360° Alpha 连续追日 · 含 S4 PVTCS",summaryZh:"右舷对称主发电桁架组件，包含 S3 外部载荷挂点（PAS）、直径 3.2 米右舷 SARJ 驱动环、S4 光伏集成电子箱与 S4 白色 PVTCS 散热翼。",highlightsZh:["S3 外挂平台搭载了阿尔法磁谱仪（AMS-02）等大型空间物理载荷","Stbd SARJ 驱动 S4/S5/S6 同步绕 X 轴跟踪太阳高度角","配置 13.6 m 白色 PVTCS 辐射器，维持蓄电池工作在理想温区"]},{id:"truss_p5p6",assemblyId:"truss_mss",nameZh:"P5/P6 左舷远端桁架",nameEn:"Port 5 Spacer & Port 6 Truss",code:"ITS-P5/P6",agency:"NASA",agencyLabelZh:"NASA · 美国国家航空航天局",launchYear:"2000 / 2006 (STS-97/116)",dimensions:"13.4 × 4.5 × 4.5 m",mass:"17,690 kg",volumeOrPowerLabel:"翼展端距",volumeOrPower:"距中心 54.5 m · 含 P6 PVTCS",summaryZh:"由 3.4 米长的 P5 过渡间距桁架与空间站最早入轨的 P6 远端光伏桁架组成。P5 的精确间距确保 P4 与 P6 太阳翼在全角度 BGA 旋转时永不碰撞，P6 端头并部署白色 PVTCS 光伏散热翼。",highlightsZh:["P6 曾于 2000 年临时架设在 Z1 顶上，2007 年由机械臂整体迁移至左舷远端","P5 间距段提供 2.1 米以上安全余量，保障双翼 360° BGA 无干涉旋转","托管空间站首批安装 iROSA 卷展式太阳翼的 2B/4B 电源通道"]},{id:"truss_s5s6",assemblyId:"truss_mss",nameZh:"S5/S6 右舷远端桁架",nameEn:"Starboard 5 Spacer & Starboard 6 Truss",code:"ITS-S5/S6",agency:"NASA",agencyLabelZh:"NASA · 美国国家航空航天局",launchYear:"2007 / 2009 (STS-118/119)",dimensions:"13.4 × 4.5 × 4.5 m",mass:"15,960 kg",volumeOrPowerLabel:"翼展端距",volumeOrPower:"距中心 54.5 m · 含 S6 PVTCS",summaryZh:"S5 间距桁架与 S6 远端光伏桁架共同构成 109 米主桁架的右舷末端。2009 年 STS-119 安装 S6 后，国际空间站主桁架与 4 对主太阳翼首次实现完全对称满配。",highlightsZh:["内含 1B/3B 双通道锂电池储能与直流配电总线","内置 7 片式白色 S6 光伏散热翼，随右舷 SARJ 同步旋转","使空间站全桁架横向翼展达到标志性的 108.9 米"]},{id:"mss_mbs",assemblyId:"truss_mss",nameZh:"移动基座系统（MBS）",nameEn:"Mobile Base System",code:"MSS-MBS",agency:"CSA",agencyLabelZh:"CSA · 加拿大航天局",launchYear:"2002 (STS-111)",dimensions:"5.7 × 4.5 × 2.9 m",mass:"1,450 kg",volumeOrPowerLabel:"轨道行程",volumeOrPower:"沿 S0/P1/S1/P3/S3 轨道滑行 ~84 m",summaryZh:"安装于移动运输车（MT）之上的工作平台，可在主桁架前向导轨上沿左/右舷长距离机动，设有 4 个标准供电数据抓手接口（PDGF），为加拿大臂2 和 Dextre 提供移动“底座”。",highlightsZh:["可承载重达 20 吨的桁架舱段或大型在轨替换单元（ORU）","配置载荷临时停放架与太空行走工具挂接点","实现机械臂“尺蠖步态”与长距离轨道巡检的完美结合"]},{id:"mss_canadarm2",assemblyId:"truss_mss",nameZh:"加拿大臂2（SSRMS）",nameEn:"Canadarm2 / SSRMS",code:"MSS-SSRMS",agency:"CSA",agencyLabelZh:"CSA · 加拿大航天局",launchYear:"2001 (STS-100)",dimensions:"全长 17.6 m · 臂径 0.35 m",mass:"1,800 kg",volumeOrPowerLabel:"最大抓取质量",volumeOrPower:"116,000 kg · 7 自由度",summaryZh:"国际空间站的核心七自由度大型柔性机械臂，两端装有完全对称的闭锁末端执行器（LEE），既能固定在移动基座上作业，也能在空间站外部各 PDGF 节点间“像尺蠖一样翻滚爬行”。",highlightsZh:["可执行自由飞行的天鹅座、龙飞船等货运飞船在轨精准捕获停泊","7 个旋转关节提供冗余避障姿态，覆盖全站绝大多数外部维修点","配备 4 路高清照明摄像机，由穹顶舱或地面控制中心遥控操作"],featuredAnnotation:!0,annotationPriority:86},{id:"mss_dextre",assemblyId:"truss_mss",nameZh:"双臂灵巧机械手（Dextre）",nameEn:"Special Purpose Dexterous Manipulator",code:"MSS-SPDM",agency:"CSA",agencyLabelZh:"CSA · 加拿大航天局",launchYear:"2008 (STS-123)",dimensions:"高 3.7 m · 双臂各长 3.5 m",mass:"1,662 kg",volumeOrPowerLabel:"自由度",volumeOrPower:"双臂共 15 自由度 · 力矩感知",summaryZh:"俗称“空间站太空维修工”的双臂精密机器人，可安装在加拿大臂2 末端或停泊于 MBS，具备毫米级力反馈与自动换刀能力，大幅减少航天员高风险舱外太空行走次数。",highlightsZh:["单臂长 3.51 m，末端集成微动电动扳手、相机与照明灯","具备“触觉”力矩传感器，可安全拔插高压蓄电池与液氨泵模块","底部自带工具箱，存放多型专用舱外维护工具"]},{id:"saw_p6",assemblyId:"power_thermal",nameZh:"P6 双翼太阳翼与双 iROSA（2B/4B）",nameEn:"P6 Solar Array Wings 2B/4B + iROSA",code:"SAW-2B/4B",agency:"NASA",agencyLabelZh:"NASA · 美国国家航空航天局",launchYear:"2000 / iROSA 2021",dimensions:"翼展 73.0 × 11.5 m（双翼）",mass:"2,176 kg + 2×340 kg iROSA",volumeOrPowerLabel:"额定发电",volumeOrPower:"~55 kW（含 2B/4B 双 iROSA 增容）",summaryZh:"位于左舷最外端的 P6 双翼琥珀金聚酰亚胺柔性太阳翼（通道 2B 与 4B），每翼长 35 m，由中央可展开格构桅杆张紧；2021 年 6 月率先在前侧以 10° 仰角加装了首批两翼深蓝 iROSA 卷展式太阳翼。",highlightsZh:["配有独立 BGA（贝塔云台），与 Port SARJ 组成双自由度全自动追日机构","琥珀金 Kapton 薄膜基底配合硅光伏电池，构筑 ISS 最具辨识度的外观","前侧 10° 倾角安装的深蓝 iROSA（18.2×6 m）单翼额外提供 20+ kW 高效电力"],featuredAnnotation:!0,annotationPriority:95},{id:"saw_p4",assemblyId:"power_thermal",nameZh:"P4 双翼太阳翼与 4A iROSA（2A/4A）",nameEn:"P4 Solar Array Wings 2A/4A + 4A iROSA",code:"SAW-2A/4A",agency:"NASA",agencyLabelZh:"NASA · 美国国家航空航天局",launchYear:"2006 / iROSA 2022",dimensions:"翼展 73.0 × 11.5 m（双翼）",mass:"2,176 kg + 340 kg iROSA",volumeOrPowerLabel:"额定发电",volumeOrPower:"~46 kW（4A 已部署 iROSA，2A 保留原翼展示）",summaryZh:"安装于 P4 桁架内侧的 2A/4A 琥珀金双翼太阳翼。4A 通道已于 2022 年 12 月升级深蓝 iROSA 卷展翼，而 2A 翼保留经典全幅琥珀金光伏阵面，清晰展现新旧两代光伏技术同框对比。",highlightsZh:["通过 BGA 绕桅杆轴调节 β 倾角，确保电池阵面始终正对太阳","与 P6 太阳翼保持 2.1 米以上全角旋转净空，杜绝干涉阴影","为美欧日实验舱提供 160 V 直流一次电源"]},{id:"saw_s4",assemblyId:"power_thermal",nameZh:"S4 双翼太阳翼与双 iROSA（1A/3A）",nameEn:"S4 Solar Array Wings 1A/3A + iROSA",code:"SAW-1A/3A",agency:"NASA",agencyLabelZh:"NASA · 美国国家航空航天局",launchYear:"2007 / iROSA 2022–2023",dimensions:"翼展 73.0 × 11.5 m（双翼）",mass:"2,176 kg + 2×340 kg iROSA",volumeOrPowerLabel:"额定发电",volumeOrPower:"~55 kW（含 1A/3A 双 iROSA）",summaryZh:"右舷内侧 S4 桁架承载的 1A/3A 双翼柔性太阳翼，分别于 2022 年底（3A）与 2023 年 6 月（1A）完成新型深蓝高效 iROSA 卷展式太阳翼部署，显著提升右舷供电冗余。",highlightsZh:["深蓝三结砷化镓 iROSA 电池转换效率超 30%，靠复合材料张力梁自动卷展","iROSA 支架以 10° 仰角偏移安装在原桅杆筒基座上，与原翼零接触","配合 Stbd SARJ 与 BGA 双轴伺服机构，全轨道周期高效发电"]},{id:"saw_s6",assemblyId:"power_thermal",nameZh:"S6 双翼太阳翼与 1B iROSA（1B/3B）",nameEn:"S6 Solar Array Wings 1B/3B + 1B iROSA",code:"SAW-1B/3B",agency:"NASA",agencyLabelZh:"NASA · 美国国家航空航天局",launchYear:"2009 / iROSA 2023",dimensions:"翼展 73.0 × 11.5 m（双翼）",mass:"2,176 kg + 340 kg iROSA",volumeOrPowerLabel:"额定发电",volumeOrPower:"~46 kW（1B 已部署 iROSA，3B 保留原翼展示）",summaryZh:"位于右舷最远端的 1B/3B 双翼柔性太阳翼。1B 翼于 2023 年 6 月加装深蓝 iROSA 卷展太阳翼，与左舷 P6 构成空间站壮观的 109 米对称翼展轮廓。",highlightsZh:["全站 8 翼 SAW 原始铺展面积约 2,500 m²，升级 iROSA 后全站发电突破 215 kW","采用轻量化抗原子氧涂层，抵御 400 km 低轨恶劣太空环境","翼尖配有防撞与张力监测靶标，便于舱外光学监测"],featuredAnnotation:!0,annotationPriority:94},{id:"rad_eatcs",assemblyId:"power_thermal",nameZh:"主热控白色散热翼阵列（P1/S1 EATCS）",nameEn:"EATCS White Thermal Control Radiators",code:"EATCS-P1/S1",agency:"NASA",agencyLabelZh:"NASA · 美国国家航空航天局",launchYear:"2002 (STS-112/113)",dimensions:"6 组 × (13.5 × 3.2 m) 折叠 8 片式",mass:"6 × 1,123 kg",volumeOrPowerLabel:"排热能力",volumeOrPower:"70 kW · Z-93 航天白色高发射率涂层",summaryZh:"对称部署于 P1 与 S1 桁架后向的 6 组大型折叠热控辐射散热翼。表面喷涂高反射率、高红外发射率的航天白色 Z-93 热控涂层（绝非黑色太阳能板），内部循环液氨将舱内废热辐射至深空。",highlightsZh:["白色 Z-93 涂层太阳吸收率极低（<0.15）而红外发射率高达 0.91","通过 TRRJ 旋转接头实时调节 γ 角，日照期侧对太阳、阴影期正对深空","与 P4/P6/S4/S6 的白色光伏散热翼（PVTCS）共同守护全站热平衡"],featuredAnnotation:!0,annotationPriority:84},{id:"usos_harmony",assemblyId:"usos",nameZh:"和谐号节点舱（Node 2 / Harmony）",nameEn:"Harmony (Node 2) + PMA-2/3 & IDA-2/3",code:"NODE-2",agency:"NASA",agencyLabelZh:"NASA / ESA（意大利泰雷兹制造）",launchYear:"2007 (STS-120)",dimensions:"长 6.71 m × 直径 4.48 m",mass:"14,288 kg",volumeOrPowerLabel:"加压容积",volumeOrPower:"70 m³ · 6 个 CBM 对接口",summaryZh:"美国轨道段前向核心枢纽，串联命运号、欧洲哥伦布与日本希望号三大实验舱；前向与天顶分别延伸出 PMA-2/IDA-2 和 PMA-3/IDA-3 国际对接适配器，是 SpaceX 龙飞船的主要对接门户。",highlightsZh:["内置 4 个乘员睡眠隔间与电源/冷气/数据分配机柜","前向 IDA-2 与天顶 IDA-3 采用国际对接系统标准（IDSS），支持全自动交会对接","天底 CBM 接口同样可用于停泊商业货运飞船"],featuredAnnotation:!0,annotationPriority:96},{id:"usos_destiny",assemblyId:"usos",nameZh:"命运号实验舱（Destiny）",nameEn:"U.S. Laboratory Destiny",code:"US-LAB",agency:"NASA",agencyLabelZh:"NASA · 美国国家航空航天局",launchYear:"2001 (STS-98)",dimensions:"长 8.53 m × 直径 4.27 m",mass:"14,515 kg",volumeOrPowerLabel:"加压容积",volumeOrPower:"104.8 m³ · 24 个国际标准机柜",summaryZh:"位于 S0 主桁架正下方的美国核心科研实验室与美段指挥控制中枢。舱体外壳采用高强度铝镁合金微流星体/碎片防护装甲（Whipple 护盾），天底面嵌有著名的 51 厘米光学级对地观测科学窗。",highlightsZh:["顶部直接承托 S0 中心主桁架，是全站结构与坐标系的几何核心","容纳生命科学、微重力材料、流体物理与医学研究机柜","天底面的 WORF 光学窗口配备可开闭舱外防碎片保护盖"],featuredAnnotation:!0,annotationPriority:98},{id:"usos_unity",assemblyId:"usos",nameZh:"团结号节点舱（Node 1 / Unity）",nameEn:"Unity (Node 1) & Z1 Truss",code:"NODE-1",agency:"NASA",agencyLabelZh:"NASA · 美国国家航空航天局",launchYear:"1998 (STS-88)",dimensions:"长 5.47 m × 直径 4.57 m",mass:"11,612 kg (+ Z1 8,755 kg)",volumeOrPowerLabel:"加压容积",volumeOrPower:"42.5 m³ · 联结美俄两大舱段",summaryZh:"空间站首个发射入轨的美国组件，承担美俄两大轨道段之间的中枢桥梁角色：前接命运号，后经 PMA-1 连接俄罗斯曙光号，左右分别对接宁静号与寻求号，顶部架设搭载 4 台控制力矩陀螺（CMG）的 Z1 桁架，天底口供天鹅座货运飞船停泊。",highlightsZh:["顶部 Z1 桁架内置 4 台大型控制力矩陀螺，不消耗推进剂即可维持全站姿态","舱内是全体航天员日常聚餐与社交的“空间站餐厅”","2015 年 PMM 迁至宁静号后，团结号天底口成为天鹅座飞船专用泊位"]},{id:"usos_pmm",assemblyId:"usos",nameZh:"莱昂纳多永久多功能舱（PMM）",nameEn:"Permanent Multipurpose Module Leonardo",code:"PMM",agency:"NASA",agencyLabelZh:"NASA / ASI（意大利航天局）",launchYear:"2011 (STS-133)",dimensions:"长 6.60 m × 直径 4.48 m",mass:"4,428 kg（干重）",volumeOrPowerLabel:"储物容积",volumeOrPower:"70 m³ · 增强型碎片防护装甲",summaryZh:"由多用途后勤舱改造而成的永久在轨储藏舱。2011 年最初安装于团结号天底口，2015 年 5 月由加拿大臂2 迁移至宁静号前向对接口（与命运号平行并列），从而腾出团结号天底口供商业货运飞船停泊。",highlightsZh:["外壳加装升级版 Nextel/Kevlar 微流星体复合防护层以适应长期在轨","内部可容纳 16 个标准存储机柜，存放备件、食品与实验耗材","最新在轨构型中紧邻命运号左舷并排布置，与 P1 桁架间保持精确净空"]},{id:"usos_quest",assemblyId:"usos",nameZh:"寻求号联合气闸舱（Quest）",nameEn:"Quest Joint Airlock",code:"AIRLOCK",agency:"NASA",agencyLabelZh:"NASA · 美国国家航空航天局",launchYear:"2001 (STS-104)",dimensions:"长 5.50 m × 直径 4.00 m",mass:"6,064 kg（不含高压储罐）",volumeOrPowerLabel:"加压容积",volumeOrPower:"34 m³ · 4 个高压氧/氮球罐",summaryZh:"对接于团结号右舷的美国段主要太空行走（EVA）出舱气闸，由大型设备舱与细长乘员舱两段组成，舱外显著环绕着 4 个高强度碳纤维缠绕高压氧气与氮气球形储罐。",highlightsZh:["兼容美国 EMU 与俄罗斯海鹰号两套舱外航天服维护与充气","支持“宿营减压”排氮流程，显著缩短出舱准备时间","外部 4 个直径约 0.9 米的标志性高压气球罐为全站补给呼吸与增压气体"]},{id:"usos_tranquility",assemblyId:"usos",nameZh:"宁静号节点舱（Node 3 / Tranquility）",nameEn:"Tranquility (Node 3)",code:"NODE-3",agency:"NASA",agencyLabelZh:"NASA / ESA（意大利泰雷兹制造）",launchYear:"2010 (STS-130)",dimensions:"长 6.71 m × 直径 4.48 m",mass:"19,000 kg",volumeOrPowerLabel:"加压容积",volumeOrPower:"70 m³ · 环控生保与健身中心",summaryZh:"对接于团结号左舷的生命保障与多功能枢纽节点舱，集中布置水回收、制氧、二氧化碳清除（ECLSS）与先进抗阻锻炼设备，并在四周挂载穹顶舱、PMM 莱昂纳多、BEAM 充气舱与主教商业气闸舱。",highlightsZh:["天底挂载 7 窗穹顶舱（Cupola），是航天员观测地球与操作机械臂的圣地","前向对接 PMM、后向对接 BEAM 充气舱、左舷端头对接 Bishop 气闸舱","尿液回收制纯水系统循环率高达 98%，保障长期载人驻留"]},{id:"usos_cupola",assemblyId:"usos",nameZh:"穹顶舱（Cupola 全景观察舱）",nameEn:"Cupola Observation Module",code:"CUPOLA",agency:"ESA",agencyLabelZh:"ESA · 欧洲空间局",launchYear:"2010 (STS-130)",dimensions:"底径 2.95 m × 高 1.50 m",mass:"1,880 kg",volumeOrPowerLabel:"全景视窗",volumeOrPower:"7 扇熔融石英窗（含 80 cm 圆形主窗）",summaryZh:"倒挂在宁静号天底面、直面蓝色地球的穹顶形 360° 全景观察舱。由 1 扇直径 80 厘米的中央圆形窗与 6 扇环形梯形侧窗组成，每扇窗均配备四层防碎片石英玻璃与可手动开合的外部金属护窗百叶。",highlightsZh:["拥有人类航天史上在轨使用的最大单块光学观测窗","内设加拿大臂2 机器人工作站（RWS），可目视引导货运飞船捕获","非观测期间关闭外部护窗百叶，抵御微流星体与空间碎片高速撞击"],featuredAnnotation:!0,annotationPriority:97},{id:"usos_beam",assemblyId:"usos",nameZh:"毕格罗充气活动舱（BEAM）",nameEn:"Bigelow Expandable Activity Module",code:"BEAM",agency:"BIGELOW",agencyLabelZh:"NASA / Bigelow Aerospace",launchYear:"2016 (CRS-8)",dimensions:"展开长 4.01 m × 直径 3.23 m",mass:"1,413 kg",volumeOrPowerLabel:"加压容积",volumeOrPower:"16.0 m³ · 柔性织物膨胀结构",summaryZh:"对接于宁静号后向接口的充气式柔性空间站试验舱。发射时折叠塞入龙飞船尾舱，入轨充气后体积扩大近 5 倍，多层 Vectran 凯夫拉织物外壳表现出卓越的抗辐射与微流星体防护性能。",highlightsZh:["原定 2 年技术验证期，因表现优异现已转为永久在轨储物与监测舱","外表面呈标志性米白色缝合柔性织物与防撞束带纹理","为未来月球门户与火星栖息地的柔性充气舱段积累了关键在轨数据"]},{id:"usos_bishop",assemblyId:"usos",nameZh:"主教商业气闸舱（Bishop）",nameEn:"Nanoracks Bishop Airlock",code:"BISHOP",agency:"NANORACKS",agencyLabelZh:"Nanoracks / Voyager Space",launchYear:"2020 (CRS-21)",dimensions:"高 1.80 m × 直径 2.01 m",mass:"1,059 kg",volumeOrPowerLabel:"加压容积",volumeOrPower:"3.99 m³ · 商业载荷部署气闸",summaryZh:"对接于宁静号左舷端头的全球首个永久性商业空间站气闸舱，外形呈流线型钟罩状。可由加拿大臂2 整体摘下并移动至外部作业区，单次部署卫星与外部载荷的容积是希望号气闸的 5 倍。",highlightsZh:["支持立方星批量释放、舱外仪器托管以及大型太空垃圾袋精准弹射再入","钟罩顶部配置标准抓取接口，允许加拿大臂2 直接拎起进行气闸作业","标志着近地轨道商业化基础设施运营迈入全新阶段"]},{id:"lab_columbus",assemblyId:"intl_labs",nameZh:"哥伦布实验舱（Columbus）",nameEn:"ESA Columbus Laboratory",code:"COL-ESA",agency:"ESA",agencyLabelZh:"ESA · 欧洲空间局",launchYear:"2008 (STS-122)",dimensions:"长 6.87 m × 直径 4.48 m",mass:"10,300 kg（干重）",volumeOrPowerLabel:"加压容积",volumeOrPower:"75 m³ · 10 个有效载荷机柜",summaryZh:"欧洲空间局对国际空间站的最大单项贡献，永久对接于和谐号右舷。舱内集成了生物实验室、流体科学实验室与人体生理研究设施，右舷端头外挂 Bartolomeo 商业舱外载荷平台。",highlightsZh:["舱体显著喷涂 ESA 欧盟与欧洲空间局弧面标识及精密铝装甲接缝","右舷端头配置 4 套外部暴露挂点（CEPF）与 Bartolomeo 平台","由德国慕尼黑奥伯帕芬霍芬的哥伦布控制中心（Col-CC）直接管控"],featuredAnnotation:!0,annotationPriority:91},{id:"lab_kibo_pm",assemblyId:"intl_labs",nameZh:"希望号主加压实验舱（Kibo PM）",nameEn:"JAXA Kibo Pressurized Module",code:"JEM-PM",agency:"JAXA",agencyLabelZh:"JAXA · 日本宇宙航空研究开发机构",launchYear:"2008 (STS-124)",dimensions:"长 11.19 m × 直径 4.40 m",mass:"14,800 kg",volumeOrPowerLabel:"加压容积",volumeOrPower:"100 m³ · 全站最大单体实验舱",summaryZh:"对接于和谐号左舷的日本实验舱主体，也是整个国际空间站单体加压容积最大的实验舱。内部可容纳 23 个标准机柜，端头设有专用小型科学气闸，可不依赖太空行走直接向外部暴露平台递送实验载荷。",highlightsZh:["作为“希望号”四件套核心，顶部对接 ELM-PS，外端衔接 JEM-EF 平台","内置独立科学载荷气闸，经常用于批量部署超小型立方体卫星","舱壁带有标志性 JAXA 标识与日文「きぼう / KIBO」弧面涂装"],featuredAnnotation:!0,annotationPriority:93},{id:"lab_kibo_elm",assemblyId:"intl_labs",nameZh:"希望号实验后勤舱（Kibo ELM-PS）",nameEn:"Kibo Experiment Logistics Module",code:"JEM-ELM-PS",agency:"JAXA",agencyLabelZh:"JAXA · 日本宇宙航空研究开发机构",launchYear:"2008 (STS-123)",dimensions:"高 4.20 m × 直径 4.40 m",mass:"4,200 kg",volumeOrPowerLabel:"加压容积",volumeOrPower:"32 m³ · 8 个机柜储运空间",summaryZh:"垂直架设在希望号主加压舱（PM）天顶接口上的圆柱形后勤存储舱，被称为希望号的“阁楼”，专门存放实验样品、工具与备品机柜。",highlightsZh:["2008 年先于主舱发射并曾临时停泊在和谐号天顶口，后由机械臂移至 Kibo 顶部","与主舱共用环控生保系统，垂直空间高度利用","顶部与 P1 桁架保持近 4 米安全横向净空"]},{id:"lab_kibo_ef",assemblyId:"intl_labs",nameZh:"希望号舱外暴露设施（JEM-EF）",nameEn:'Kibo Exposed Facility ("Space Porch")',code:"JEM-EF",agency:"JAXA",agencyLabelZh:"JAXA · 日本宇宙航空研究开发机构",launchYear:"2009 (STS-127)",dimensions:"5.6 × 5.0 × 4.0 m",mass:"4,100 kg",volumeOrPowerLabel:"外部载荷位",volumeOrPower:"12 个标准 EFU 舱外暴露挂载位",summaryZh:"对接在希望号主舱左舷外端的标志性箱式“太空露台”，直接面向真空、微重力与强太阳辐射环境，提供供电、液冷与高速数据总线，搭载 MAXI 全天 X 射线监视器、CALET 宇宙线探测器等旗舰载荷。",highlightsZh:["空间站独一无二的大型模块化暴露实验平台，支持多国载荷即插即用","通过 Kibo 气闸与 JEMRMS 机械臂协同，无需出舱即可更换舱外实验箱","平台四周布置标准热控百叶与光学标定靶标"]},{id:"lab_kibo_rms",assemblyId:"intl_labs",nameZh:"希望号机械臂系统（JEMRMS）",nameEn:"JEM Remote Manipulator System",code:"JEMRMS",agency:"JAXA",agencyLabelZh:"JAXA · 日本宇宙航空研究开发机构",launchYear:"2008 (STS-124)",dimensions:"主臂 10.0 m + 精巧小臂 2.2 m",mass:"780 kg",volumeOrPowerLabel:"最大载荷",volumeOrPower:"7,000 kg（主臂）· 6 自由度",summaryZh:"安装于希望号主加压舱外端后上角的日本专用 6 自由度机械臂系统，由 10 米主臂（MA）与可套接在末端的 2.2 米灵巧小臂（SFA）组成，专职服务希望号气闸与 JEM-EF 露台载荷搬运。",highlightsZh:["航天员可在希望号舱内通过专用观测窗与控制台直接操纵","具备独立部署立方星弹射器的精密夹持能力","与加拿大臂2、欧洲机械臂共同组成空间站三大机械臂体系"]},{id:"ros_pma1",assemblyId:"ros",nameZh:"PMA-1 锥形对接适配器",nameEn:"Pressurized Mating Adapter 1",code:"PMA-1",agency:"NASA",agencyLabelZh:"NASA / Roscosmos 联结接口",launchYear:"1998 (STS-88)",dimensions:"长 1.86 m × 直径 1.3–1.9 m",mass:"1,589 kg",volumeOrPowerLabel:"连接功能",volumeOrPower:"美段 CBM ↔ 俄段 APAS-95 转换",summaryZh:"永久串联美国团结号（Unity）后向接口与俄罗斯曙光号（Zarya）前向球形节点的倾斜锥形加压通道，是国际空间站美俄两大标准体系的物理“咽喉要道”。",highlightsZh:["内部铺设跨段直流电源转换线缆、以太网与音频通信总线","外壳包覆多层隔热材料（MLI）与微流星体防护套筒","1998 年 12 月首次将美俄首两舱在轨锁紧，标志 ISS 正式诞生"]},{id:"ros_zarya",assemblyId:"ros",nameZh:"曙光号功能货舱（Zarya / FGB）",nameEn:"Zarya Functional Cargo Block",code:"ROS-FGB",agency:"ROSCOSMOS",agencyLabelZh:"Roscosmos · 俄罗斯航天国家集团",launchYear:"1998 (质子-K)",dimensions:"长 12.56 m × 最大径 4.10 m",mass:"19,323 kg（干重）",volumeOrPowerLabel:"加压容积",volumeOrPower:"71.5 m³ · 16 组外部燃料储箱",summaryZh:"1998 年 11 月 20 日发射的国际空间站首个入轨舱段，由美国出资、俄罗斯赫鲁尼切夫中心基于礼炮/TKS 架构建造。早期提供供电与变轨推进，如今承担燃料储备、物资存储与主干通道任务。",highlightsZh:["前向球形节点天底口对接黎明号（Rassvet），外侧保留已收拢折叠的早期太阳翼翼盒","外部环绕 16 个圆柱形推进剂储箱，可向星辰号输送多达 6 吨推进剂","舱体包覆经典俄式灰绿/米白色热控毯与散热环带"]},{id:"ros_zvezda",assemblyId:"ros",nameZh:"星辰号服务舱（Zvezda）",nameEn:"Zvezda Service Module",code:"ROS-SM",agency:"ROSCOSMOS",agencyLabelZh:"Roscosmos · 俄罗斯航天国家集团",launchYear:"2000 (质子-K)",dimensions:"长 13.10 m × 翼展 29.7 m",mass:"20,320 kg",volumeOrPowerLabel:"加压容积",volumeOrPower:"75 m³ · 主推进与轨道维持核心",summaryZh:"俄罗斯轨道段的核心生活、指挥与动力中枢，结构沿袭和平号核心舱。自带跨度近 30 米的双刚性深蓝太阳翼与尾部双主发动机构型，承担全站周期性轨道抬升与太空碎片规避机动。",highlightsZh:["前向球形过渡舱天顶接探索号（Poisk）、天底接科学号（Nauka）","尾部对接端口常年停靠进步号货运飞船，辅助执行全站抬轨与燃料加注","内含俄罗斯段乘员卧舱、环控生保系统与对地观测舷窗"],featuredAnnotation:!0,annotationPriority:95},{id:"ros_nauka",assemblyId:"ros",nameZh:"科学号多功能实验舱（Nauka / MLM）",nameEn:"Nauka Multipurpose Laboratory Module",code:"ROS-MLM",agency:"ROSCOSMOS",agencyLabelZh:"Roscosmos · 俄罗斯航天国家集团",launchYear:"2021 (质子-M)",dimensions:"长 13.12 m × 最大径 4.25 m",mass:"20,357 kg",volumeOrPowerLabel:"加压容积",volumeOrPower:"80.9 m³ · 含双太阳翼与科学气闸",summaryZh:"2021 年 7 月取代码头舱（Pirs）垂直对接于星辰号天底口的大型俄罗斯现代实验舱，显著拓展了俄段科研空间、乘员卧舱与环控生保冗余，自带 23.9 米翼展刚性太阳翼与外部热控散热器。",highlightsZh:["舱体外部挂载 11.3 米长的欧洲机械臂（ERA）及其工作基座","配有一套小型科学载荷气闸，2023 年通过出舱作业转移安装至前侧","天底端头永久对接码头号六通球形节点舱（Prichal）"],featuredAnnotation:!0,annotationPriority:88},{id:"ros_era",assemblyId:"ros",nameZh:"欧洲机械臂（ERA）",nameEn:"European Robotic Arm",code:"ROS-ERA",agency:"ESA",agencyLabelZh:"ESA · 欧洲空间局（服务俄罗斯段）",launchYear:"2021 (随科学号入轨)",dimensions:"全长 11.3 m · 有效臂展 9.7 m",mass:"630 kg",volumeOrPowerLabel:"最大载荷",volumeOrPower:"8,000 kg · 7 自由度双对称末端",summaryZh:"由欧洲空间局研制并随科学号一起发射的俄罗斯段专属大型智能机械臂，采用碳纤维轻量化对称双端设计，能在科学号与星辰号表面基点间“手递手”自主跨步移动。",highlightsZh:["填补加拿大臂2 无法触及俄罗斯轨道段的作业盲区","支持舱内、舱外及地面三种控制模式，定位精度达 5 毫米","已完成科学号外部散热器与科学气闸的机械臂搬运安装任务"]},{id:"ros_prichal",assemblyId:"ros",nameZh:"码头号球形节点舱（Prichal / UM）",nameEn:"Prichal Nodal Module",code:"ROS-UM",agency:"ROSCOSMOS",agencyLabelZh:"Roscosmos · 俄罗斯航天国家集团",launchYear:"2021 (联盟-2.1b)",dimensions:"长 4.91 m × 球体径 3.30 m",mass:"3,890 kg",volumeOrPowerLabel:"加压容积",volumeOrPower:"19.0 m³ · 六向球形对接节点",summaryZh:"对接于科学号实验舱天底口的球形六通节点舱，外观极具辨识度。除顶部永久连接科学号外，其余 5 个方向均配有全自动对接口，现为联盟号载人飞船与进步号飞船的常用停泊枢纽。",highlightsZh:["球体表面密布扶手、交会光学靶标与燃料转注管路接口","底端活动对接口支持多型载人及货运飞船直接停靠并输注推进剂","将俄罗斯轨道段向天底延伸至距星辰号轴线近 20 米深处"]},{id:"ros_rassvet",assemblyId:"ros",nameZh:"黎明号微型研究舱（Rassvet / MRM-1）",nameEn:"Rassvet Mini-Research Module 1",code:"ROS-MRM1",agency:"ROSCOSMOS",agencyLabelZh:"Roscosmos · 俄罗斯航天国家集团",launchYear:"2010 (STS-132)",dimensions:"长 6.00 m × 直径 2.35 m",mass:"5,075 kg",volumeOrPowerLabel:"加压容积",volumeOrPower:"17.4 m³ · 天底对接与储物",summaryZh:"2010 年搭乘美国亚特兰蒂斯号航天飞机送入轨道并安装于曙光号天底口的微型研究与对接舱，提供额外的天底向联盟号/进步号停泊端口，并用于俄段生物与材料实验存储。",highlightsZh:["历史上曾外挂欧洲机械臂备用肘关节与科学号专用气闸壳体长达十余年","为曙光号提供净空充足的天底对接延伸段，避开临近美段舱体","舱体包覆经典灰白热控多层隔热罩与防微流星护板"]},{id:"ros_poisk",assemblyId:"ros",nameZh:"探索号微型研究舱（Poisk / MRM-2）",nameEn:"Poisk Mini-Research Module 2",code:"ROS-MRM2",agency:"ROSCOSMOS",agencyLabelZh:"Roscosmos · 俄罗斯航天国家集团",launchYear:"2009 (联盟-U)",dimensions:"长 4.05 m × 直径 2.55 m",mass:"3,670 kg",volumeOrPowerLabel:"加压容积",volumeOrPower:"14.8 m³ · 俄段主出舱气闸",summaryZh:"垂直对接于星辰号前向球形过渡舱天顶口的多功能对接与出舱气闸舱。在码头舱（Pirs）退役离轨后，探索号全面接管俄罗斯航天员穿着“海鹰号”航天服执行太空行走的出舱任务。",highlightsZh:["双侧配有 1 米直径外开式出舱舱门及可展开舱外伸缩吊臂（Strela）","天顶端头配有主被动对接口，可供联盟号或进步号停靠","舱体外部设有科研暴露挂载点，用于空间材料与微生物暴露试验"]},{id:"vv_dragon1_capsule",assemblyId:"visiting",nameZh:"载人龙飞船 1 号 · 载人舱（IDA-2）",nameEn:"SpaceX Crew Dragon Capsule (Forward)",code:"CD-1 CAP",agency:"SPACEX",agencyLabelZh:"SpaceX · NASA 商业载人计划",launchYear:"2020–至今",dimensions:"高 4.5 m × 底径 4.0 m",mass:"9,525 kg（含推进剂）",volumeOrPowerLabel:"乘员能力",volumeOrPower:"4 名航天员 · 9.3 m³ 加压舱",summaryZh:"停泊于和谐号前向国际对接适配器（IDA-2）的 SpaceX 载人龙飞船可复用加压返回舱。标志性雪白隔热机身配黑色碳酚醛防热盾、可开合流线头锥与 4 组 SuperDraco 逃逸发动机舱。",highlightsZh:["内置全触控玻璃驾驶舱，支持全自动激光雷达交会对接 IDA-2","爆炸拆解第二阶段可与非加压尾舱（Trunk）沿对接轴清晰分离","可重复执行多次近地轨道载人往返，采用海上伞降回收"],featuredAnnotation:!0,annotationPriority:95},{id:"vv_dragon1_trunk",assemblyId:"visiting",nameZh:"载人龙飞船 1 号 · 非加压尾舱（Trunk）",nameEn:"Crew Dragon Unpressurized Trunk",code:"CD-1 TRK",agency:"SPACEX",agencyLabelZh:"SpaceX · NASA 商业载人计划",launchYear:"2020–至今",dimensions:"长 3.6 m × 直径 4.0 m",mass:"1,600 kg",volumeOrPowerLabel:"尾舱功能",volumeOrPower:"37 m³ 非加压货舱 · 贴片光伏 + 散热面",summaryZh:"位于载人龙飞船后部的圆柱形非加压服务尾舱，采用独创的“半周贴片太阳翼 + 半周白色热控散热面”一体化外壁设计，取代传统展开翼板，再入大气层前自动抛弃烧毁。",highlightsZh:["一侧紧贴深蓝色高效率砷化镓太阳电池阵，另一侧为纯白色液冷散热表面","外壁布置 4 片气动稳定尾翼，用于在发射中止逃逸时保持飞行稳定","内部可携带大型空间站舱外替换载荷（如 iROSA 卷筒等）"]},{id:"vv_soyuz_bo",assemblyId:"visiting",nameZh:"联盟号 MS · 轨道舱（BO）",nameEn:"Soyuz MS Orbital Module (BO)",code:"SOYUZ-BO",agency:"ROSCOSMOS",agencyLabelZh:"Roscosmos · 能源火箭航天集团",launchYear:"2016–至今（MS 型）",dimensions:"长 2.65 m × 直径 2.26 m",mass:"1,350 kg",volumeOrPowerLabel:"加压容积",volumeOrPower:"5.0 m³ · 球形生活与对接舱",summaryZh:"停泊于码头号（Prichal）天底口的联盟号 MS 载人飞船最前端球形轨道舱，集成主动探头式对接机构、Kurs-NA 交会雷达天线、舱内生活空间与侧向进入舱门。",highlightsZh:["发射与在轨期间为航天员提供起居、储物与出舱过渡空间","返回地球前在轨道上与返回舱火工分离并在大气层中烧毁","支持与返回舱、推进舱三段独立爆炸拆解展示"]},{id:"vv_soyuz_sa",assemblyId:"visiting",nameZh:"联盟号 MS · 返回舱（SA）",nameEn:"Soyuz MS Descent Module (SA)",code:"SOYUZ-SA",agency:"ROSCOSMOS",agencyLabelZh:"Roscosmos · 能源火箭航天集团",launchYear:"2016–至今（MS 型）",dimensions:"高 2.24 m × 直径 2.17 m",mass:"2,950 kg",volumeOrPowerLabel:"乘员能力",volumeOrPower:"3 名航天员 · 钟形防热返回体",summaryZh:"位于联盟号中段的钟形“大灯笼”返回舱，也是整艘飞船唯一耐受 1,600 °C 再入高温并着陆回收的舱段。配备烧蚀防热底、降落伞舱、潜望观测窗与着陆反推固体引擎。",highlightsZh:["经典升力体钟形气动外型，可将弹道再入过载控制在 4G 左右","离地 0.7 米瞬时点燃底部软着陆固体火箭，实现哈萨克斯坦草原着陆","保持着人类载人航天史上最高飞行次数与可靠性纪录"],featuredAnnotation:!0,annotationPriority:87},{id:"vv_soyuz_pao",assemblyId:"visiting",nameZh:"联盟号 MS · 仪器推进舱与太阳翼（PAO）",nameEn:"Soyuz MS Service Module & Solar Wings",code:"SOYUZ-PAO",agency:"ROSCOSMOS",agencyLabelZh:"Roscosmos · 能源火箭航天集团",launchYear:"2016–至今（MS 型）",dimensions:"长 2.30 m · 太阳翼展 10.7 m",mass:"2,780 kg",volumeOrPowerLabel:"太阳翼发电",volumeOrPower:"~1.4 kW · SKD 主变轨发动机",summaryZh:"联盟号尾端的非加压仪器与推进舱，外侧展开跨度 10.7 米的双翼蓝灰色刚性太阳能板，下部集成白色环状散热器、SKD 主轨控发动机及 28 台 DPO 姿控推力器。",highlightsZh:["MS 改进型换装高效光伏电池、LED 交会照明与卫星中继通信天线","离轨制动点火完成后，与返回舱分离并在大气层再入烧毁","双翼展开后与上方科学号太阳翼保持超过 15 米纵向净空"]},{id:"vv_progress_ms",assemblyId:"visiting",nameZh:"进步号 MS 货运飞船（Progress MS）",nameEn:"Progress MS Cargo Resupply Craft",code:"PROG-MS",agency:"ROSCOSMOS",agencyLabelZh:"Roscosmos · 能源火箭航天集团",launchYear:"2015–至今",dimensions:"长 7.23 m × 直径 2.72 m · 翼展 10.7 m",mass:"7,280 kg",volumeOrPowerLabel:"运载能力",volumeOrPower:"2,600 kg 物资/燃料 · 尾部抬轨引擎",summaryZh:"对接于星辰号尾部轴向对接口的无人自动货运补给飞船，基于联盟号平台去除防热返回结构，中段改为燃料补给舱，既为空间站运送食物、饮水与氧氮气体，也定期点火执行全站抬轨机动。",highlightsZh:["中段球罐可直接通过星辰号尾部管路向空间站泵送推进剂","完成补给后装满站内废旧垃圾，离轨受控坠入南太平洋“航天器坟场”","双翼 10.7 米太阳翼位于星辰号太阳翼后方 15 米处，完全无遮挡干涉"],featuredAnnotation:!0,annotationPriority:85},{id:"vv_dragon2",assemblyId:"visiting",nameZh:"载人龙飞船 2 号（轮换态 · IDA-3 天顶）",nameEn:"SpaceX Crew Dragon #2 (Zenith Rotation)",code:"CD-2 ZENITH",agency:"SPACEX",agencyLabelZh:"SpaceX · 乘组交接轮换态",launchYear:"2021–至今（双龙停靠）",dimensions:"总长 8.1 m × 直径 4.0 m",mass:"12,055 kg",volumeOrPowerLabel:"轮换停泊位",volumeOrPower:"和谐号天顶 IDA-3 · 载人舱+尾舱可分离",summaryZh:"仅在「满载轮换构型」下激活的第二艘 SpaceX 载人龙飞船，垂直停泊于和谐号天顶国际对接适配器（IDA-3），真实还原美段新老乘组在轨交接期间“双龙同驻”壮观场面。",highlightsZh:["垂直朝向天顶深空，与 S0 主桁架保持 3.3 米以上安全轴向间距","精密拆解阶段（45%→100%）尾舱同样沿天顶轴与载人舱自动脱离","与前向龙飞船 1 号共同保障 8 名美欧日加乘员的在轨交接安全"],rotationOnly:!0,featuredAnnotation:!0,annotationPriority:83},{id:"vv_cygnus",assemblyId:"visiting",nameZh:"天鹅座货运飞船（轮换态 · Unity 天底）",nameEn:"Northrop Grumman Cygnus Enhanced",code:"CYGNUS-NG",agency:"NG",agencyLabelZh:"Northrop Grumman · 诺斯罗普·格鲁曼",launchYear:"2015–至今（增强型）",dimensions:"长 6.87 m × 直径 3.07 m · 双圆盘翼 3.7 m",mass:"7,500 kg",volumeOrPowerLabel:"运载能力",volumeOrPower:"3,750 kg 货物 · 27 m³ 货舱",summaryZh:"在「满载轮换构型」下由加拿大臂2 捕获并停泊于团结号（Unity）天底 CBM 接口的增强型天鹅座货运飞船，最显著特征是尾部左右伸展的一对直径 3.7 米圆形扇折式 UltraFlex 太阳翼。",highlightsZh:["圆盘状 UltraFlex 太阳翼采用折扇式展开机构，重量更轻、抗刚度更高","利用 2015 年 PMM 移位后腾出的团结号天底口停泊，与穹顶舱及黎明号完全零干涉","具备辅助国际空间站实施轨道抬升机动的能力"],rotationOnly:!0,featuredAnnotation:!0,annotationPriority:84}],k0=new Map(Dn.map(s=>[s.id,s])),$e=new Map(z0.map(s=>[s.id,s])),Gl={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]};class vr{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new j0(e)}),this.register(function(e){return new K0(e)}),this.register(function(e){return new t_(e)}),this.register(function(e){return new n_(e)}),this.register(function(e){return new i_(e)}),this.register(function(e){return new s_(e)}),this.register(function(e){return new J0(e)}),this.register(function(e){return new Q0(e)}),this.register(function(e){return new e_(e)}),this.register(function(e){return new r_(e)}),this.register(function(e){return new o_(e)}),this.register(function(e){return new a_(e)}),this.register(function(e){return new l_(e)}),this.register(function(e){return new c_(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,i){const r=new $0,o=[];for(let a=0,l=this.pluginCallbacks.length;a<l;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,i).catch(n)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,i,r,t)})}}const Je={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},oo="KHR_mesh_quantization",Qt={};Qt[an]=Je.NEAREST;Qt[pc]=Je.NEAREST_MIPMAP_NEAREST;Qt[as]=Je.NEAREST_MIPMAP_LINEAR;Qt[gn]=Je.LINEAR;Qt[sr]=Je.LINEAR_MIPMAP_NEAREST;Qt[Xn]=Je.LINEAR_MIPMAP_LINEAR;Qt[Wn]=Je.CLAMP_TO_EDGE;Qt[Yi]=Je.REPEAT;Qt[ur]=Je.MIRRORED_REPEAT;const Vl={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},H0=new He,Wl=12,G0=1179937895,V0=2,Xl=8,W0=1313821514,X0=5130562;function cs(s,e){return s.length===e.length&&s.every(function(t,n){return t===e[n]})}function Z0(s){return new TextEncoder().encode(s).buffer}function Y0(s){return cs(s.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function q0(s,e,t){const n={min:new Array(s.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(s.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let i=e;i<e+t;i++)for(let r=0;r<s.itemSize;r++){let o;s.itemSize>4?o=s.array[i*s.itemSize+r]:(r===0?o=s.getX(i):r===1?o=s.getY(i):r===2?o=s.getZ(i):r===3&&(o=s.getW(i)),s.normalized===!0&&(o=vt.normalize(o,s.array))),n.min[r]=Math.min(n.min[r],o),n.max[r]=Math.max(n.max[r],o)}return n}function th(s){return Math.ceil(s/4)*4}function ao(s,e=0){const t=th(s.byteLength);if(t!==s.byteLength){const n=new Uint8Array(t);if(n.set(new Uint8Array(s)),e!==0)for(let i=s.byteLength;i<t;i++)n[i]=e;return n.buffer}return s}function Zl(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function Yl(s,e){if(s.toBlob!==void 0)return new Promise(n=>s.toBlob(n,e));let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),s.convertToBlob({type:e,quality:t})}class $0{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r"+xr}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);const i=this,r=i.buffers,o=i.json;n=i.options;const a=i.extensionsUsed,l=i.extensionsRequired,c=new Blob(r,{type:"application/octet-stream"}),h=Object.keys(a),d=Object.keys(l);if(h.length>0&&(o.extensionsUsed=h),d.length>0&&(o.extensionsRequired=d),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=c.size),n.binary===!0){const f=new FileReader;f.readAsArrayBuffer(c),f.onloadend=function(){const u=ao(f.result),g=new DataView(new ArrayBuffer(Xl));g.setUint32(0,u.byteLength,!0),g.setUint32(4,X0,!0);const _=ao(Z0(JSON.stringify(o)),32),p=new DataView(new ArrayBuffer(Xl));p.setUint32(0,_.byteLength,!0),p.setUint32(4,W0,!0);const m=new ArrayBuffer(Wl),S=new DataView(m);S.setUint32(0,G0,!0),S.setUint32(4,V0,!0);const y=Wl+p.byteLength+_.byteLength+g.byteLength+u.byteLength;S.setUint32(8,y,!0);const x=new Blob([m,p,_,g,u],{type:"application/octet-stream"}),T=new FileReader;T.readAsArrayBuffer(x),T.onloadend=function(){t(T.result)}}}else if(o.buffers&&o.buffers.length>0){const f=new FileReader;f.readAsDataURL(c),f.onloadend=function(){const u=f.result;o.buffers[0].uri=u,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;const n=this.options,i=this.extensionsUsed;try{const r=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(const o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],i[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){const i=new Map;i.set(!0,this.uid++),i.set(!1,this.uid++),this.uids.set(e,i)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;const n=new v;for(let i=0,r=e.count;i<r;i++)if(Math.abs(n.fromBufferAttribute(e,i).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){const t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);const n=e.clone(),i=new v;for(let r=0,o=n.count;r<o;r++)i.fromBufferAttribute(n,r),i.x===0&&i.y===0&&i.z===0?i.setX(1):i.normalize(),n.setXYZ(r,i.x,i.y,i.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1;const i={};(t.offset.x!==0||t.offset.y!==0)&&(i.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(i.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(i.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=i,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(u){return u.colorSpace===Ht?function(_){return _<.04045?_*.0773993808:Math.pow(_*.9478672986+.0521327014,2.4)}:function(_){return _}}e instanceof qr&&(e=await this.decompressTextureAsync(e)),t instanceof qr&&(t=await this.decompressTextureAsync(t));const i=e?e.image:null,r=t?t.image:null,o=Math.max(i?i.width:0,r?r.width:0),a=Math.max(i?i.height:0,r?r.height:0),l=Zl();l.width=o,l.height=a;const c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,o,a);const h=c.getImageData(0,0,o,a);if(i){c.drawImage(i,0,0,o,a);const u=n(e),g=c.getImageData(0,0,o,a).data;for(let _=2;_<g.length;_+=4)h.data[_]=u(g[_]/256)*256}if(r){c.drawImage(r,0,0,o,a);const u=n(t),g=c.getImageData(0,0,o,a).data;for(let _=1;_<g.length;_+=4)h.data[_]=u(g[_]/256)*256}c.putImageData(h,0,0);const f=(e||t).clone();return f.source=new Sr(l),f.colorSpace=xn,f.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),f}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){const t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,i,r){const o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case Je.BYTE:case Je.UNSIGNED_BYTE:a=1;break;case Je.SHORT:case Je.UNSIGNED_SHORT:a=2;break;default:a=4}let l=e.itemSize*a;r===Je.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);const c=th(i*l),h=new DataView(new ArrayBuffer(c));let d=0;for(let g=n;g<n+i;g++){for(let _=0;_<e.itemSize;_++){let p;e.itemSize>4?p=e.array[g*e.itemSize+_]:(_===0?p=e.getX(g):_===1?p=e.getY(g):_===2?p=e.getZ(g):_===3&&(p=e.getW(g)),e.normalized===!0&&(p=vt.normalize(p,e.array))),t===Je.FLOAT?h.setFloat32(d,p,!0):t===Je.INT?h.setInt32(d,p,!0):t===Je.UNSIGNED_INT?h.setUint32(d,p,!0):t===Je.SHORT?h.setInt16(d,p,!0):t===Je.UNSIGNED_SHORT?h.setUint16(d,p,!0):t===Je.BYTE?h.setInt8(d,p):t===Je.UNSIGNED_BYTE&&h.setUint8(d,p),d+=a}d%l!==0&&(d+=l-d%l)}const f={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:c};return r!==void 0&&(f.target=r),r===Je.ARRAY_BUFFER&&(f.byteStride=l),this.byteOffset+=c,o.bufferViews.push(f),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){const t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(i){const r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){const o=ao(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,i(n.bufferViews.push(a)-1)}})}processAccessor(e,t,n,i){const r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"};let a;if(e.array.constructor===Float32Array)a=Je.FLOAT;else if(e.array.constructor===Int32Array)a=Je.INT;else if(e.array.constructor===Uint32Array)a=Je.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=Je.SHORT;else if(e.array.constructor===Uint16Array)a=Je.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=Je.BYTE;else if(e.array.constructor===Uint8Array)a=Je.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(i===void 0||i===1/0)&&(i=e.count),i===0)return null;const l=q0(e,n,i);let c;t!==void 0&&(c=e===t.index?Je.ELEMENT_ARRAY_BUFFER:Je.ARRAY_BUFFER);const h=this.processBufferView(e,a,n,i,c),d={bufferView:h.id,byteOffset:h.byteOffset,componentType:a,count:i,max:l.max,min:l.min,type:o[e.itemSize]};return e.normalized===!0&&(d.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(d)-1}processImage(e,t,n,i="image/png"){if(e!==null){const r=this,o=r.cache,a=r.json,l=r.options,c=r.pending;o.images.has(e)||o.images.set(e,{});const h=o.images.get(e),d=i+":flipY/"+n.toString();if(h[d]!==void 0)return h[d];a.images||(a.images=[]);const f={mimeType:i},u=Zl();u.width=Math.min(e.width,l.maxTextureSize),u.height=Math.min(e.height,l.maxTextureSize);const g=u.getContext("2d",{willReadFrequently:!0});if(n===!0&&(g.translate(0,u.height),g.scale(1,-1)),e.data!==void 0){t!==on&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);const p=new Uint8ClampedArray(e.height*e.width*4);for(let m=0;m<p.length;m+=4)p[m+0]=e.data[m+0],p[m+1]=e.data[m+1],p[m+2]=e.data[m+2],p[m+3]=e.data[m+3];g.putImageData(new ImageData(p,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)g.drawImage(e,0,0,u.width,u.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(Yl(u,i).then(p=>r.processBufferViewImage(p)).then(p=>{f.bufferView=p})):u.toDataURL!==void 0?f.uri=u.toDataURL(i):c.push(Yl(u,i).then(p=>new FileReader().readAsDataURL(p)).then(p=>{f.uri=p}));const _=a.images.push(f)-1;return h[d]=_,_}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){const t=this.json;t.samplers||(t.samplers=[]);const n={magFilter:Qt[e.magFilter],minFilter:Qt[e.minFilter],wrapS:Qt[e.wrapS],wrapT:Qt[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){const n=this.options,i=this.cache,r=this.json;if(i.textures.has(e))return i.textures.get(e);r.textures||(r.textures=[]),e instanceof qr&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");const a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(c){c.writeTexture&&await c.writeTexture(e,a)});const l=r.textures.push(a)-1;return i.textures.set(e,l),l}async processMaterialAsync(e){const t=this.cache,n=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;n.materials||(n.materials=[]);const i={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");const r=e.color.toArray().concat([e.opacity]);if(cs(r,[1,1,1,1])||(i.pbrMetallicRoughness.baseColorFactor=r),e.isMeshStandardMaterial?(i.pbrMetallicRoughness.metallicFactor=e.metalness,i.pbrMetallicRoughness.roughnessFactor=e.roughness):(i.pbrMetallicRoughness.metallicFactor=0,i.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){const a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),l={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(l,a),i.pbrMetallicRoughness.metallicRoughnessTexture=l}if(e.map){const a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),i.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){const a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(i.emissiveFactor=e.emissive.toArray()),e.emissiveMap){const c={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(c,e.emissiveMap),i.emissiveTexture=c}}if(e.normalMap){const a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),i.normalTexture=a}if(e.aoMap){const a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),i.occlusionTexture=a}e.transparent?i.alphaMode="BLEND":e.alphaTest>0&&(i.alphaMode="MASK",i.alphaCutoff=e.alphaTest),e.side===pn&&(i.doubleSided=!0),e.name!==""&&(i.name=e.name),this.serializeUserData(e,i),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,i)});const o=n.materials.push(i)-1;return t.materials.set(e,o),o}async processMeshAsync(e){const t=this.cache,n=this.json,i=[e.geometry.uuid];if(Array.isArray(e.material))for(let x=0,T=e.material.length;x<T;x++)i.push(e.material[x].uuid);else i.push(e.material.uuid);const r=i.join(":");if(t.meshes.has(r))return t.meshes.get(r);const o=e.geometry;let a;e.isLineSegments?a=Je.LINES:e.isLineLoop?a=Je.LINE_LOOP:e.isLine?a=Je.LINE_STRIP:e.isPoints?a=Je.POINTS:a=e.material.wireframe?Je.LINES:Je.TRIANGLES;const l={},c={},h=[],d=[],f={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},u=o.getAttribute("normal");u!==void 0&&!this.isNormalizedNormalAttribute(u)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(u)));let g=null;for(let x in o.attributes){if(x.slice(0,5)==="morph")continue;const T=o.attributes[x];if(x=f[x]||x.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(x)||(x="_"+x),t.attributes.has(this.getUID(T))){c[x]=t.attributes.get(this.getUID(T));continue}g=null;const R=T.array;x==="JOINTS_0"&&!(R instanceof Uint16Array)&&!(R instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=new At(new Uint16Array(R),T.itemSize,T.normalized)):(R instanceof Uint32Array||R instanceof Int32Array)&&!x.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${x}" converted to type FLOAT.`),g=vr.Utils.toFloat32BufferAttribute(T));const L=this.processAccessor(g||T,o);L!==null&&(x.startsWith("_")||this.detectMeshQuantization(x,T),c[x]=L,t.attributes.set(this.getUID(T),L))}if(u!==void 0&&o.setAttribute("normal",u),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){const x=[],T=[],A={};if(e.morphTargetDictionary!==void 0)for(const R in e.morphTargetDictionary)A[e.morphTargetDictionary[R]]=R;for(let R=0;R<e.morphTargetInfluences.length;++R){const L={};let E=!1;for(const M in o.morphAttributes){if(M!=="position"&&M!=="normal"){E||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),E=!0);continue}const I=o.morphAttributes[M][R],V=M.toUpperCase(),N=o.attributes[M];if(t.attributes.has(this.getUID(I,!0))){L[V]=t.attributes.get(this.getUID(I,!0));continue}const z=I.clone();if(!o.morphTargetsRelative)for(let W=0,B=I.count;W<B;W++)for(let q=0;q<I.itemSize;q++)q===0&&z.setX(W,I.getX(W)-N.getX(W)),q===1&&z.setY(W,I.getY(W)-N.getY(W)),q===2&&z.setZ(W,I.getZ(W)-N.getZ(W)),q===3&&z.setW(W,I.getW(W)-N.getW(W));L[V]=this.processAccessor(z,o),t.attributes.set(this.getUID(N,!0),L[V])}d.push(L),x.push(e.morphTargetInfluences[R]),e.morphTargetDictionary!==void 0&&T.push(A[R])}l.weights=x,T.length>0&&(l.extras={},l.extras.targetNames=T)}const _=Array.isArray(e.material);if(_&&o.groups.length===0)return null;let p=!1;if(_&&o.index===null){const x=[];for(let T=0,A=o.attributes.position.count;T<A;T++)x[T]=T;o.setIndex(x),p=!0}const m=_?e.material:[e.material],S=_?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let x=0,T=S.length;x<T;x++){const A={mode:a,attributes:c};if(this.serializeUserData(o,A),d.length>0&&(A.targets=d),o.index!==null){let L=this.getUID(o.index);(S[x].start!==void 0||S[x].count!==void 0)&&(L+=":"+S[x].start+":"+S[x].count),t.attributes.has(L)?A.indices=t.attributes.get(L):(A.indices=this.processAccessor(o.index,o,S[x].start,S[x].count),t.attributes.set(L,A.indices)),A.indices===null&&delete A.indices}const R=await this.processMaterialAsync(m[S[x].materialIndex]);R!==null&&(A.material=R),h.push(A)}p===!0&&o.setIndex(null),l.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(x){x.writeMesh&&x.writeMesh(e,l)});const y=n.meshes.push(l)-1;return t.meshes.set(r,y),y}detectMeshQuantization(e,t){if(this.extensionsUsed[oo])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");const i=e.split("_",1)[0];Gl[i]&&Gl[i].includes(n)&&(this.extensionsUsed[oo]=!0,this.extensionsRequired[oo]=!0)}processCamera(e){const t=this.json;t.cameras||(t.cameras=[]);const n=e.isOrthographicCamera,i={type:n?"orthographic":"perspective"};return n?i.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:i.perspective={aspectRatio:e.aspect,yfov:vt.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(i.name=e.type),t.cameras.push(i)-1}processAnimation(e,t){const n=this.json,i=this.nodeMap;n.animations||(n.animations=[]),e=vr.Utils.mergeMorphTargetTracks(e.clone(),t);const r=e.tracks,o=[],a=[];for(let l=0;l<r.length;++l){const c=r[l],h=st.parseTrackName(c.name);let d=st.findNode(t,h.nodeName);const f=Vl[h.propertyName];if(h.objectName==="bones"&&(d.isSkinnedMesh===!0?d=d.skeleton.getBoneByName(h.objectIndex):d=void 0),!d||!f){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',c.name);continue}const u=1;let g=c.values.length/c.times.length;f===Vl.morphTargetInfluences&&(g/=d.morphTargetInfluences.length);let _;c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(_="CUBICSPLINE",g/=3):c.getInterpolation()===Bh?_="STEP":_="LINEAR",a.push({input:this.processAccessor(new At(c.times,u)),output:this.processAccessor(new At(c.values,g)),interpolation:_}),o.push({sampler:a.length-1,target:{node:i.get(d),path:f}})}return n.animations.push({name:e.name||"clip_"+n.animations.length,samplers:a,channels:o}),n.animations.length-1}processSkin(e){const t=this.json,n=this.nodeMap,i=t.nodes[n.get(e)],r=e.skeleton;if(r===void 0)return null;const o=e.skeleton.bones[0];if(o===void 0)return null;const a=[],l=new Float32Array(r.bones.length*16),c=new ct;for(let d=0;d<r.bones.length;++d)a.push(n.get(r.bones[d])),c.copy(r.boneInverses[d]),c.multiply(e.bindMatrix).toArray(l,d*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new At(l,16)),joints:a,skeleton:n.get(o)}),i.skin=t.skins.length-1}async processNodeAsync(e){const t=this.json,n=this.options,i=this.nodeMap;t.nodes||(t.nodes=[]);const r={};if(n.trs){const a=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();cs(a,[0,0,0,1])||(r.rotation=a),cs(l,[0,0,0])||(r.translation=l),cs(c,[1,1,1])||(r.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),Y0(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){const a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));if(e.isSkinnedMesh&&this.skins.push(e),e.children.length>0){const a=[];for(let l=0,c=e.children.length;l<c;l++){const h=e.children[l];if(h.visible||n.onlyVisible===!1){const d=await this.processNodeAsync(h);d!==null&&a.push(d)}}a.length>0&&(r.children=a)}await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)});const o=t.nodes.push(r)-1;return i.set(e,o),o}async processSceneAsync(e){const t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);const i={};e.name!==""&&(i.name=e.name),t.scenes.push(i);const r=[];for(let o=0,a=e.children.length;o<a;o++){const l=e.children[o];if(l.visible||n.onlyVisible===!1){const c=await this.processNodeAsync(l);c!==null&&r.push(c)}}r.length>0&&(i.nodes=r),this.serializeUserData(e,i)}async processObjectsAsync(e){const t=new mr;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){const t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(i){i.beforeParse&&i.beforeParse(e)});const n=[];for(let i=0;i<e.length;i++)e[i]instanceof mr?await this.processSceneAsync(e[i]):n.push(e[i]);n.length>0&&await this.processObjectsAsync(n);for(let i=0;i<this.skins.length;++i)this.processSkin(this.skins[i]);for(let i=0;i<t.animations.length;++i)this.processAnimation(t.animations[i],e[0]);await this._invokeAllAsync(function(i){i.afterParse&&i.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}}class j0{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}const n=this.writer,i=n.json,r=n.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(i.extensions=i.extensions||{},i.extensions[this.name]={lights:[]},r[this.name]=!0);const a=i.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}}class K0{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;const i=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},i[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}}class J0{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;const n=this.writer,i=n.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){const o={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){const o={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){const o={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}}class Q0{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;const i=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}}class e_{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;const n=this.writer,i=n.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){const o={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){const o={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}}class t_{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;const n=this.writer,i=n.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){const o={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}}class n_{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;const n=this.writer,i=n.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){const o={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}}class i_{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;const i=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}}class s_{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(H0)&&!e.specularIntensityMap&&!e.specularColorMap)return;const n=this.writer,i=n.extensionsUsed,r={};if(e.specularIntensityMap){const o={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){const o={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}}class r_{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;const n=this.writer,i=n.extensionsUsed,r={};if(e.sheenRoughnessMap){const o={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){const o={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}}class o_{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;const n=this.writer,i=n.extensionsUsed,r={};if(e.anisotropyMap){const o={index:await n.processTextureAsync(e.anisotropyMap)};n.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}}class a_{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;const i=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}}class l_{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;const n=this.writer,i=n.extensionsUsed,r={};if(e.bumpMap){const o={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}}class c_{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;const n=this.writer,i=e,r=new Float32Array(i.count*3),o=new Float32Array(i.count*4),a=new Float32Array(i.count*3),l=new ct,c=new v,h=new $n,d=new v;for(let u=0;u<i.count;u++)i.getMatrixAt(u,l),l.decompose(c,h,d),c.toArray(r,u*3),h.toArray(o,u*4),d.toArray(a,u*3);const f={TRANSLATION:n.processAccessor(new At(r,3)),ROTATION:n.processAccessor(new At(o,4)),SCALE:n.processAccessor(new At(a,3))};i.instanceColor&&(f._COLOR_0=n.processAccessor(i.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:f},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}}vr.Utils={insertKeyframe:function(s,e){const n=s.getValueSize(),i=new s.TimeBufferType(s.times.length+1),r=new s.ValueBufferType(s.values.length+n),o=s.createInterpolant(new s.ValueBufferType(n));let a;if(s.times.length===0){i[0]=e;for(let l=0;l<n;l++)r[l]=0;a=0}else if(e<s.times[0]){if(Math.abs(s.times[0]-e)<.001)return 0;i[0]=e,i.set(s.times,1),r.set(o.evaluate(e),0),r.set(s.values,n),a=0}else if(e>s.times[s.times.length-1]){if(Math.abs(s.times[s.times.length-1]-e)<.001)return s.times.length-1;i[i.length-1]=e,i.set(s.times,0),r.set(s.values,0),r.set(o.evaluate(e),s.values.length),a=i.length-1}else for(let l=0;l<s.times.length;l++){if(Math.abs(s.times[l]-e)<.001)return l;if(s.times[l]<e&&s.times[l+1]>e){i.set(s.times.slice(0,l+1),0),i[l+1]=e,i.set(s.times.slice(l+1),l+2),r.set(s.values.slice(0,(l+1)*n),0),r.set(o.evaluate(e),(l+1)*n),r.set(s.values.slice((l+1)*n),(l+2)*n),a=l+1;break}}return s.times=i,s.values=r,a},mergeMorphTargetTracks:function(s,e){const t=[],n={},i=s.tracks;for(let r=0;r<i.length;++r){let o=i[r];const a=st.parseTrackName(o.name),l=st.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(zh)}const c=l.morphTargetInfluences.length,h=l.morphTargetDictionary[a.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let d;if(n[l.uuid]===void 0){d=o.clone();const u=new d.ValueBufferType(c*d.times.length);for(let g=0;g<d.times.length;g++)u[g*c+h]=d.values[g];d.name=(a.nodeName||"")+".morphTargetInfluences",d.values=u,n[l.uuid]=d,t.push(d);continue}const f=o.createInterpolant(new o.ValueBufferType(1));d=n[l.uuid];for(let u=0;u<d.times.length;u++)d.values[u*c+h]=f.evaluate(d.times[u]);for(let u=0;u<o.times.length;u++){const g=this.insertKeyframe(d,o.times[u]);d.values[g*c+h]=o.values[u]}}return s.tracks=t,s},toFloat32BufferAttribute:function(s){const e=new At(new Float32Array(s.count*s.itemSize),s.itemSize,!1);if(!s.normalized&&!s.isInterleavedBufferAttribute)return e.array.set(s.array),e;for(let t=0,n=s.count;t<n;t++)for(let i=0;i<s.itemSize;i++)e.setComponent(t,i,s.getComponent(t,i));return e}};const nh=new vr;function ql(s,e){const t=new Blob([s],{type:"model/gltf-binary"}),n=URL.createObjectURL(t),i=document.createElement("a");i.href=n,i.download=e.endsWith(".glb")?e:`${e}.glb`,document.body.appendChild(i),i.click(),document.body.removeChild(i),window.setTimeout(()=>URL.revokeObjectURL(n),1500)}async function $l(s,e){const t=e.suspendForExport(),n=new Map,i=r=>{n.has(r)||n.set(r,r.visible),r.visible=!0};try{let r=s.root;for(;r;)i(r),r=r.parent;s.root.traverse(a=>{i(a)}),s.root.updateMatrixWorld(!0);const o=await nh.parseAsync(s.root,{binary:!0,onlyVisible:!1});if(!(o instanceof ArrayBuffer))throw new Error("GLTFExporter did not return a binary ArrayBuffer.");return o}finally{for(const[r,o]of n.entries())r.visible=o;t()}}async function jl(s,e,t,n){const i=n.suspendForExport(),r=new Map;try{for(const a of e){r.set(a.root,a.root.visible);const l=t==="full"||!a.spec.rotationOnly;a.root.visible=l}s.updateMatrixWorld(!0);const o=await nh.parseAsync(s,{binary:!0,onlyVisible:!0});if(!(o instanceof ArrayBuffer))throw new Error("GLTFExporter did not return a binary ArrayBuffer.");return o}finally{for(const[o,a]of r.entries())o.visible=a;i()}}function xt(s,e){const t=document.createElement("canvas");t.width=s,t.height=e;const n=t.getContext("2d");return[t,n]}function yt(s,e,t=1,n=1){const i=new Fc(s);return i.wrapS=Yi,i.wrapT=Yi,i.repeat.set(t,n),i.anisotropy=8,i.colorSpace=e?Ht:xn,i.needsUpdate=!0,i}function yi(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function h_(){const[t,n]=xt(512,1024),[i,r]=xt(512,1024),[o,a]=xt(512,1024),l=yi(101);n.fillStyle="#9c5a18",n.fillRect(0,0,512,1024),r.fillStyle="#555555",r.fillRect(0,0,512,1024),a.fillStyle="#888888",a.fillRect(0,0,512,1024);const c=8,h=24,d=512/c,f=1024/h;for(let u=0;u<h;u++){const g=u%3===0;for(let _=0;_<c;_++){const p=_*d,m=u*f,S=.92+l()*.16,y=Math.min(255,Math.round(188*S)),x=Math.min(255,Math.round(118*S)),T=Math.min(255,Math.round(32*S)),A=n.createLinearGradient(p,m,p+d,m+f);A.addColorStop(0,`rgb(${y}, ${x}, ${T})`),A.addColorStop(.5,`rgb(${Math.round(y*.82)}, ${Math.round(x*.78)}, ${Math.round(T*.75)})`),A.addColorStop(1,`rgb(${Math.round(y*.96)}, ${Math.round(x*.88)}, ${Math.round(T*.85)})`),n.fillStyle=A,n.fillRect(p+2,m+2,d-4,f-4),n.strokeStyle="rgba(245, 198, 108, 0.45)",n.lineWidth=1;for(let R=1;R<4;R++)n.beginPath(),n.moveTo(p+2,m+f*R/4),n.lineTo(p+d-2,m+f*R/4),n.stroke();r.fillStyle="#c8c8c8",r.fillRect(p+2,m+2,d-4,f-4),a.fillStyle="#3c3c3c",a.fillRect(p+2,m+2,d-4,f-4)}g&&(n.fillStyle="#5c3410",n.fillRect(0,u*f-2,512,4),r.fillStyle="#202020",r.fillRect(0,u*f-2,512,4),a.fillStyle="#cccccc",a.fillRect(0,u*f-2,512,4))}return n.fillStyle="#d49a3a",n.fillRect(0,0,8,1024),n.fillRect(504,0,8,1024),{color:yt(t,!0,1,2),bump:yt(i,!1,1,2),roughness:yt(o,!1,1,2)}}function u_(){const[t,n]=xt(512,1024),[i,r]=xt(512,1024),[o,a]=xt(512,1024),l=yi(202);n.fillStyle="#091529",n.fillRect(0,0,512,1024),r.fillStyle="#404040",r.fillRect(0,0,512,1024),a.fillStyle="#707070",a.fillRect(0,0,512,1024);const c=6,h=20,d=512/c,f=1024/h;for(let u=0;u<h;u++)for(let g=0;g<c;g++){const _=g*d,p=u*f,m=.88+l()*.24,S=Math.round(16*m),y=Math.round(44*m),x=Math.round(108*m),T=n.createLinearGradient(_,p,_+d,p+f);T.addColorStop(0,`rgb(${S}, ${y}, ${x})`),T.addColorStop(.5,`rgb(${Math.round(S*1.15)}, ${Math.round(y*1.25)}, ${Math.round(x*1.22)})`),T.addColorStop(1,`rgb(${Math.round(S*.8)}, ${Math.round(y*.9)}, ${Math.round(x*.95)})`),n.fillStyle=T,n.fillRect(_+3,p+3,d-6,f-6),n.fillStyle="#7ba7e2",n.fillRect(_+3,p+3,5,5),n.fillRect(_+d-8,p+f-8,5,5),n.strokeStyle="rgba(130, 175, 240, 0.35)",n.lineWidth=1,n.beginPath(),n.moveTo(_+d*.5,p+3),n.lineTo(_+d*.5,p+f-3),n.stroke(),r.fillStyle="#d4d4d4",r.fillRect(_+3,p+3,d-6,f-6),a.fillStyle="#2a2a2a",a.fillRect(_+3,p+3,d-6,f-6)}return n.fillStyle="#1b2434",n.fillRect(0,0,12,1024),n.fillRect(500,0,12,1024),n.fillRect(512/2-4,0,8,1024),{color:yt(t,!0,1,1),bump:yt(i,!1,1,1),roughness:yt(o,!1,1,1)}}function d_(){const[t,n]=xt(512,512),[i,r]=xt(512,512),o=yi(303);n.fillStyle="#1c2b3e",n.fillRect(0,0,512,512),r.fillStyle="#505050",r.fillRect(0,0,512,512);const a=8,l=12,c=512/a,h=512/l;for(let d=0;d<l;d++)for(let f=0;f<a;f++){const u=f*c,g=d*h,_=.9+o()*.2;n.fillStyle=`rgb(${Math.round(30*_)}, ${Math.round(58*_)}, ${Math.round(112*_)})`,n.fillRect(u+2,g+2,c-4,h-4),n.strokeStyle="rgba(180, 210, 245, 0.35)",n.lineWidth=1,n.strokeRect(u+2.5,g+2.5,c-5,h-5),r.fillStyle="#c0c0c0",r.fillRect(u+2,g+2,c-4,h-4)}return n.fillStyle="#9aa6b5",n.fillRect(0,0,512,6),n.fillRect(0,506,512,6),n.fillRect(0,512/2-3,512,6),n.fillRect(0,0,6,512),n.fillRect(506,0,6,512),{color:yt(t,!0,1,2),bump:yt(i,!1,1,2)}}function f_(){const[e,t]=xt(512,512),n=512/2,i=512/2,r=512*.48;t.fillStyle="#0d1a2e",t.fillRect(0,0,512,512);const o=10;for(let a=0;a<o;a++){const l=a/o*Math.PI*2,c=(a+1)/o*Math.PI*2,h=(l+c)/2,d=t.createLinearGradient(n+Math.cos(l)*r,i+Math.sin(l)*r,n+Math.cos(c)*r,i+Math.sin(c)*r);d.addColorStop(0,"#122c5c"),d.addColorStop(.5,"#204d99"),d.addColorStop(1,"#10244a"),t.beginPath(),t.moveTo(n,i),t.arc(n,i,r,l,c),t.closePath(),t.fillStyle=d,t.fill(),t.strokeStyle="rgba(170, 205, 255, 0.35)",t.lineWidth=1.5;for(let f=1;f<=6;f++)t.beginPath(),t.arc(n,i,r*f/6,l+.03,c-.03),t.stroke();t.strokeStyle="#b4c2d4",t.lineWidth=3,t.beginPath(),t.moveTo(n,i),t.lineTo(n+Math.cos(l)*r,i+Math.sin(l)*r),t.stroke(),t.strokeStyle="rgba(10, 20, 40, 0.65)",t.lineWidth=1.5,t.beginPath(),t.moveTo(n,i),t.lineTo(n+Math.cos(h)*r,i+Math.sin(h)*r),t.stroke()}return t.beginPath(),t.arc(n,i,r*.14,0,Math.PI*2),t.fillStyle="#c9d2de",t.fill(),t.strokeStyle="#606d80",t.lineWidth=3,t.stroke(),yt(e,!0,1,1)}function Kl(s,e,t){const[r,o]=xt(1024,512),[a,l]=xt(1024,512),[c,h]=xt(1024,512),d=yi(t);o.fillStyle=s,o.fillRect(0,0,1024,512),l.fillStyle="#808080",l.fillRect(0,0,1024,512),h.fillStyle="#686868",h.fillRect(0,0,1024,512);const f=8,u=4,g=1024/f,_=512/u;for(let p=0;p<u;p++)for(let m=0;m<f;m++){const S=m*g,y=p*_,x=Math.round((d()-.5)*16);o.fillStyle=`rgba(${x>0?255:0}, ${x>0?255:0}, ${x>0?255:0}, ${Math.abs(x)/255})`,o.fillRect(S+2,y+2,g-4,_-4);for(let A=0;A<14;A++){const R=y+4+d()*(_-8);o.fillStyle=d()>.5?"rgba(255,255,255,0.06)":"rgba(20,30,45,0.05)",o.fillRect(S+3,R,g-6,1.5)}const T=Math.round(92+d()*44);h.fillStyle=`rgb(${T},${T},${T})`,h.fillRect(S+2,y+2,g-4,_-4),o.strokeStyle=e,o.lineWidth=2.5,o.strokeRect(S+1,y+1,g-2,_-2),l.strokeStyle="#282828",l.lineWidth=3,l.strokeRect(S+1,y+1,g-2,_-2);for(let A=S+10;A<S+g-6;A+=16)for(const R of[y+8,y+_-8])o.fillStyle="rgba(70, 82, 96, 0.55)",o.beginPath(),o.arc(A,R,1.7,0,Math.PI*2),o.fill(),l.fillStyle="#e0e0e0",l.beginPath(),l.arc(A,R,1.8,0,Math.PI*2),l.fill();for(let A=y+18;A<y+_-12;A+=18)for(const R of[S+8,S+g-8])o.fillStyle="rgba(70, 82, 96, 0.55)",o.beginPath(),o.arc(R,A,1.7,0,Math.PI*2),o.fill(),l.fillStyle="#e0e0e0",l.beginPath(),l.arc(R,A,1.8,0,Math.PI*2),l.fill()}return{color:yt(r,!0,2,1),bump:yt(a,!1,2,1),roughness:yt(c,!1,2,1)}}function Jl(s,e){const[n,i]=xt(512,512),[r,o]=xt(512,512),[a,l]=xt(512,512),c=yi(e);i.fillStyle=s[0],i.fillRect(0,0,512,512),o.fillStyle="#808080",o.fillRect(0,0,512,512),l.fillStyle="#484848",l.fillRect(0,0,512,512);const h=16,d=512/h,f=[];for(let g=0;g<=h;g++){const _=[];for(let p=0;p<=h;p++){const m=p===0||p===h?0:(c()-.5)*d*.65,S=g===0||g===h?0:(c()-.5)*d*.65;_.push([p*d+m,g*d+S])}f.push(_)}const u=(g,_,p)=>{const m=c();i.fillStyle=m<.33?s[0]:m<.72?s[1]:s[2],i.beginPath(),i.moveTo(g[0],g[1]),i.lineTo(_[0],_[1]),i.lineTo(p[0],p[1]),i.closePath(),i.fill();const S=Math.round(40+c()*190);o.fillStyle=`rgb(${S},${S},${S})`,o.beginPath(),o.moveTo(g[0],g[1]),o.lineTo(_[0],_[1]),o.lineTo(p[0],p[1]),o.closePath(),o.fill();const y=Math.round(45+c()*65);l.fillStyle=`rgb(${y},${y},${y})`,l.beginPath(),l.moveTo(g[0],g[1]),l.lineTo(_[0],_[1]),l.lineTo(p[0],p[1]),l.closePath(),l.fill()};for(let g=0;g<h;g++)for(let _=0;_<h;_++)u(f[g][_],f[g][_+1],f[g+1][_+1]),u(f[g][_],f[g+1][_+1],f[g+1][_]);return i.strokeStyle="rgba(255, 240, 190, 0.28)",i.lineWidth=2,i.strokeRect(4,4,504,504),i.beginPath(),i.moveTo(0,512/2),i.lineTo(512,512/2),i.stroke(),{color:yt(n,!0,2,2),bump:yt(r,!1,2,2),roughness:yt(a,!1,2,2)}}function p_(){const[t,n]=xt(512,1024),[i,r]=xt(512,1024);n.fillStyle="#f3f6fb",n.fillRect(0,0,512,1024),r.fillStyle="#b0b0b0",r.fillRect(0,0,512,1024);const o=8,a=1024/o;for(let l=0;l<o;l++){const c=l*a,h=n.createLinearGradient(0,c,0,c+a);h.addColorStop(0,"#f7f9fc"),h.addColorStop(.5,"#edf1f7"),h.addColorStop(1,"#e6ebf3"),n.fillStyle=h,n.fillRect(8,c+4,496,a-8);for(let d=24;d<492;d+=18)n.fillStyle="rgba(182, 194, 210, 0.45)",n.fillRect(d,c+6,3,a-12),r.fillStyle="#e8e8e8",r.fillRect(d,c+6,4,a-12);n.fillStyle="#c2ccd9",n.fillRect(0,c,512,5),r.fillStyle="#404040",r.fillRect(0,c,512,5)}return n.fillStyle="#d3dbe6",n.fillRect(0,0,10,1024),n.fillRect(502,0,10,1024),{color:yt(t,!0,1,1),bump:yt(i,!1,1,1)}}function Ql(s,e,t){const[i,r]=xt(512,512),[o,a]=xt(512,512),l=yi(t);r.fillStyle=s,r.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512);const c=64;for(let h=0;h<512;h+=c)for(let d=0;d<512;d+=c){const f=r.createRadialGradient(d+c/2,h+c/2,4,d+c/2,h+c/2,c*.72);f.addColorStop(0,e),f.addColorStop(1,s),r.fillStyle=f,r.fillRect(d+2,h+2,c-4,c-4);const u=a.createRadialGradient(d+c/2,h+c/2,2,d+c/2,h+c/2,c*.65);u.addColorStop(0,"#dedede"),u.addColorStop(1,"#585858"),a.fillStyle=u,a.fillRect(d+1,h+1,c-2,c-2),l()>.25&&(r.fillStyle="rgba(40,48,44,0.35)",r.beginPath(),r.arc(d+c/2,h+c/2,2.2,0,Math.PI*2),r.fill())}return{color:yt(i,!0,3,2),bump:yt(o,!1,3,2)}}function m_(){const[e,t]=xt(512,512),[n,i]=xt(512,512);t.fillStyle="#e7e4dc",t.fillRect(0,0,512,512),i.fillStyle="#909090",i.fillRect(0,0,512,512),t.strokeStyle="rgba(160, 154, 140, 0.24)",t.lineWidth=1;for(let a=0;a<512;a+=8)t.beginPath(),t.moveTo(a,0),t.lineTo(a,512),t.moveTo(0,a),t.lineTo(512,a),t.stroke();const r=8,o=512/r;for(let a=0;a<r;a++){const l=a*o;t.fillStyle="#cbc6ba",t.fillRect(l,0,10,512),i.fillStyle="#3c3c3c",i.fillRect(l,0,10,512)}return{color:yt(e,!0,2,1),bump:yt(n,!1,2,1)}}let tr=null;function g_(){if(tr)return tr;const s=h_(),e=u_(),t=d_(),n=f_(),i=Kl("#d7dde6","rgba(84, 96, 114, 0.55)",505),r=Kl("#e6ebf2","rgba(110, 122, 138, 0.45)",506),o=Jl(["#c9972c","#e6bd53","#966b18"],601),a=Jl(["#b7c2cf","#dce4ee","#8c99a8"],602),l=p_(),c=Ql("#8f9b8d","#a9b5a6",701),h=Ql("#cfd5db","#e2e6eb",702),d=m_();return tr={sawAmberFront:new pt({name:"SAW_AmberGold_Front",map:s.color,bumpMap:s.bump,bumpScale:.03,roughnessMap:s.roughness,roughness:.34,metalness:.48}),sawAmberBack:new pt({name:"SAW_Kapton_Back",color:8144921,roughness:.62,metalness:.25}),irosaBlueFront:new pt({name:"iROSA_DeepBlue_Front",map:e.color,bumpMap:e.bump,bumpScale:.025,roughnessMap:e.roughness,roughness:.22,metalness:.55}),irosaBlueBack:new pt({name:"iROSA_Carbon_Back",color:1712688,roughness:.65,metalness:.3}),rosSolarBlue:new pt({name:"ROS_RigidSolar_Blue",map:t.color,bumpMap:t.bump,bumpScale:.02,roughness:.28,metalness:.52}),cygnusUltraFlex:new pt({name:"Cygnus_UltraFlex_Blue",map:n,roughness:.26,metalness:.5,side:pn}),whippleHull:new pt({name:"USOS_Whipple_Armor",map:i.color,bumpMap:i.bump,bumpScale:.035,roughnessMap:i.roughness,roughness:.42,metalness:.58}),whippleHullLight:new pt({name:"USOS_Whipple_Light",map:r.color,bumpMap:r.bump,bumpScale:.03,roughnessMap:r.roughness,roughness:.38,metalness:.48}),rosHullSage:new pt({name:"ROS_ThermalQuilt_Sage",map:c.color,bumpMap:c.bump,bumpScale:.04,roughness:.72,metalness:.14}),rosHullWhite:new pt({name:"ROS_ThermalQuilt_White",map:h.color,bumpMap:h.bump,bumpScale:.035,roughness:.66,metalness:.18}),mliGold:new pt({name:"MLI_Gold_Kapton",map:o.color,bumpMap:o.bump,bumpScale:.06,roughnessMap:o.roughness,roughness:.34,metalness:.86}),mliSilver:new pt({name:"MLI_Silver_Foil",map:a.color,bumpMap:a.bump,bumpScale:.055,roughnessMap:a.roughness,roughness:.32,metalness:.82}),radiatorWhite:new pt({name:"Aerospace_White_Z93_Radiator",map:l.color,bumpMap:l.bump,bumpScale:.02,color:16777215,roughness:.54,metalness:.02,envMapIntensity:.35}),trussAluminum:new pt({name:"ITS_Aluminum_Strut",color:13358046,roughness:.42,metalness:.68}),trussDarkTitanium:new pt({name:"ITS_Titanium_Joint",color:5397612,roughness:.46,metalness:.76}),dockingRingSteel:new pt({name:"CBM_IDSS_Steel",color:10134706,roughness:.36,metalness:.82}),dragonWhiteThermal:new pt({name:"Dragon_White_PICA",color:15791352,roughness:.36,metalness:.08}),dragonHeatshieldDark:new pt({name:"Dragon_Carbon_Heatshield",color:1909291,roughness:.62,metalness:.24}),beamFabric:new pt({name:"BEAM_Vectran_Fabric",map:d.color,bumpMap:d.bump,bumpScale:.05,roughness:.84,metalness:.04}),cupolaGlass:new Md({name:"Cupola_FusedQuartz_Glass",color:1194082,roughness:.06,metalness:.15,reflectivity:.98,clearcoat:1,clearcoatRoughness:.05}),cupolaFrame:new pt({name:"Cupola_ForgedAluminum",color:12174289,roughness:.4,metalness:.66}),roboticWhite:new pt({name:"Robotic_BetaCloth_White",color:15331060,roughness:.5,metalness:.16}),goldJointAccent:new pt({name:"Robotic_Gold_Joint",color:13935160,roughness:.32,metalness:.84}),tankCarbonWhite:new pt({name:"Quest_HighPressure_Tank",color:15133939,roughness:.3,metalness:.2})},tr}function __(){const[t,n]=xt(2048,1024),[i,r]=xt(2048,1024),[o,a]=xt(2048,1024),l=yi(9001),c=n.createLinearGradient(0,0,0,1024);c.addColorStop(0,"#dce9f7"),c.addColorStop(.08,"#143c73"),c.addColorStop(.5,"#0b2b5e"),c.addColorStop(.92,"#143c73"),c.addColorStop(1,"#dce9f7"),n.fillStyle=c,n.fillRect(0,0,2048,1024),r.fillStyle="#383838",r.fillRect(0,0,2048,1024);const h=[{x:.22,y:.34,rx:.14,ry:.14,c:"#3d6346",d:"#8a7c58"},{x:.31,y:.62,rx:.08,ry:.15,c:"#2f5c3a",d:"#736e4b"},{x:.54,y:.44,rx:.12,ry:.16,c:"#7d7350",d:"#b0996c"},{x:.58,y:.28,rx:.18,ry:.12,c:"#3f5f42",d:"#7f7854"},{x:.78,y:.36,rx:.13,ry:.13,c:"#486646",d:"#9c8c62"},{x:.83,y:.68,rx:.07,ry:.08,c:"#9e754a",d:"#bd8c5a"}];for(const g of h){for(let _=0;_<24;_++){const p=(g.x+(l()-.5)*g.rx*1.4)*2048,m=(g.y+(l()-.5)*g.ry*1.4)*1024,S=(.025+l()*.055)*2048,y=n.createRadialGradient(p,m,S*.3,p,m,S);y.addColorStop(0,"rgba(30, 128, 175, 0.35)"),y.addColorStop(1,"rgba(11, 43, 94, 0)"),n.fillStyle=y,n.beginPath(),n.arc(p,m,S,0,Math.PI*2),n.fill()}for(let _=0;_<38;_++){const p=(g.x+(l()-.5)*g.rx*1.2)*2048,m=(g.y+(l()-.5)*g.ry*1.2)*1024,S=(.015+l()*.042)*2048,y=(.014+l()*.036)*1024;n.fillStyle=l()>.38?g.c:g.d,n.beginPath(),n.ellipse(p,m,S,y,l()*Math.PI,0,Math.PI*2),n.fill(),r.fillStyle="#cfcfcf",r.beginPath(),r.ellipse(p,m,S,y,l()*Math.PI,0,Math.PI*2),r.fill()}}a.clearRect(0,0,2048,1024);for(let g=0;g<240;g++){const _=l()*2048,p=1024*(.06+l()*.88),m=(.018+l()*.09)*2048,S=(.008+l()*.03)*1024,y=(l()-.5)*.55,x=a.createRadialGradient(_,p,2,_,p,m),T=.24+l()*.52;x.addColorStop(0,`rgba(255, 255, 255, ${T})`),x.addColorStop(.55,`rgba(242, 248, 255, ${T*.55})`),x.addColorStop(1,"rgba(255, 255, 255, 0)"),a.save(),a.translate(_,p),a.rotate(y),a.scale(1,S/m),a.fillStyle=x,a.beginPath(),a.arc(0,0,m,0,Math.PI*2),a.fill(),a.restore()}const d=yt(t,!0,1,1),f=yt(i,!1,1,1),u=yt(o,!0,1,1);return{earthMap:d,earthRoughness:f,cloudMap:u}}function v_(s,e,t,n,i){switch(s.save(),s.translate(t,n),e){case"NASA":{s.beginPath(),s.arc(0,0,i,0,Math.PI*2),s.fillStyle="#0b3d91",s.fill(),s.fillStyle="#ffffff";for(const[r,o]of[[-.42,-.35],[.45,-.4],[-.35,.42],[.42,.35],[.05,-.58]])s.beginPath(),s.arc(r*i,o*i,i*.055,0,Math.PI*2),s.fill();s.strokeStyle="#fc3d21",s.lineWidth=i*.16,s.lineJoin="round",s.beginPath(),s.moveTo(-i*.68,i*.48),s.lineTo(i*.1,-i*.56),s.lineTo(i*.72,i*.32),s.stroke(),s.strokeStyle="#ffffff",s.lineWidth=i*.08,s.beginPath(),s.ellipse(0,0,i*.92,i*.34,-.36,0,Math.PI*2),s.stroke(),s.fillStyle="#ffffff",s.font=`900 ${Math.round(i*.56)}px "Segoe UI", Arial, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText("NASA",0,i*.04);break}case"ESA":{s.beginPath(),s.arc(0,0,i,0,Math.PI*2),s.fillStyle="#003247",s.fill(),s.strokeStyle="#6ec1e4",s.lineWidth=i*.08,s.stroke(),s.fillStyle="#ffffff",s.font=`800 ${Math.round(i*.76)}px "Segoe UI", Arial, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText("esa",0,i*.02);break}case"JAXA":{s.beginPath(),s.arc(0,0,i,0,Math.PI*2),s.fillStyle="#00479d",s.fill(),s.fillStyle="#e60012",s.beginPath(),s.arc(i*.25,-i*.36,i*.22,0,Math.PI*2),s.fill(),s.fillStyle="#ffffff",s.font=`900 ${Math.round(i*.54)}px "Segoe UI", Arial, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText("JAXA",0,i*.16);break}case"CSA":{s.beginPath(),s.arc(0,0,i,0,Math.PI*2),s.fillStyle="#c8102e",s.fill(),s.fillStyle="#ffffff",s.font=`900 ${Math.round(i*.6)}px "Segoe UI", Arial, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText("CSA",0,i*.04);break}case"ROSCOSMOS":{s.beginPath(),s.arc(0,0,i,0,Math.PI*2),s.fillStyle="#f2f5f9",s.fill(),s.strokeStyle="#1b4f9c",s.lineWidth=i*.12,s.stroke(),s.fillStyle="#d8232a",s.beginPath(),s.moveTo(0,-i*.72),s.lineTo(i*.55,i*.56),s.lineTo(0,i*.26),s.lineTo(-i*.55,i*.56),s.closePath(),s.fill();break}case"SPACEX":{s.beginPath(),s.arc(0,0,i,0,Math.PI*2),s.fillStyle="#0c1322",s.fill(),s.strokeStyle="#38bdf8",s.lineWidth=i*.08,s.stroke(),s.fillStyle="#ffffff",s.font=`900 ${Math.round(i*.72)}px "Segoe UI", Arial, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText("X",0,i*.02);break}case"NG":{s.beginPath(),s.arc(0,0,i,0,Math.PI*2),s.fillStyle="#12294a",s.fill(),s.fillStyle="#ffffff",s.font=`900 ${Math.round(i*.56)}px "Segoe UI", Arial, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText("NG",0,i*.04);break}default:s.beginPath(),s.arc(0,0,i,0,Math.PI*2),s.fillStyle="#1e293b",s.fill(),s.fillStyle="#38bdf8",s.font=`800 ${Math.round(i*.5)}px "Segoe UI", Arial, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(e.slice(0,3),0,0)}s.restore()}function x_(s){const n=document.createElement("canvas");n.width=768,n.height=256;const i=n.getContext("2d"),r=s.plateBg??"rgba(236, 241, 248, 0.94)",o=s.textColor??"#122036",a=s.accentColor??"#0b3d91";i.clearRect(0,0,768,256);const l=12,c=22;i.fillStyle=r,i.beginPath(),i.roundRect(l,l,768-l*2,256-l*2,c),i.fill(),i.fillStyle=a,i.fillRect(l+20,l,768-l*2-40,10),i.fillRect(l+20,256-l-10,768-l*2-40,10),i.strokeStyle="rgba(30, 50, 80, 0.35)",i.lineWidth=4,i.beginPath(),i.roundRect(l,l,768-l*2,256-l*2,c),i.stroke(),v_(i,s.agency,118,256/2,68),i.fillStyle=o,i.textAlign="left",i.textBaseline="middle",s.subtitle?(i.font='800 62px "Segoe UI", "Microsoft YaHei", Arial, sans-serif',i.fillText(s.title,214,256*.42),i.fillStyle=a,i.font='700 34px "Segoe UI", "Microsoft YaHei", Arial, sans-serif',i.fillText(s.subtitle,216,256*.72)):(i.font='800 72px "Segoe UI", "Microsoft YaHei", Arial, sans-serif',i.fillText(s.title,214,256*.52));const h=new Fc(n);return h.colorSpace=Ht,h.anisotropy=8,h.needsUpdate=!0,h}function Zn(s){const e=s.facingDir.clone().normalize(),t=s.upDir.clone().normalize(),n=new v().crossVectors(t,e).normalize(),i=s.cylinderAxis==="x"?new v(1,0,0):s.cylinderAxis==="y"?new v(0,1,0):new v(0,0,1),r=s.axialOffset??0,o=s.radius+.022,a=Math.abs(i.dot(n))>.5,l=16,c=12,h=[],d=[],f=[],u=[],g=i.clone().multiplyScalar(r);for(let y=0;y<=c;y++){const x=y/c;for(let T=0;T<=l;T++){const A=T/l,R=new v,L=new v;if(a){const E=Math.min(Math.PI*.42,s.height/2/o),M=(x-.5)*2*E;L.copy(e).multiplyScalar(Math.cos(M)).addScaledVector(t,Math.sin(M)).normalize(),R.copy(g).addScaledVector(n,(A-.5)*s.width).addScaledVector(L,o)}else{const E=Math.min(Math.PI*.42,s.width/2/o),M=(A-.5)*2*E;L.copy(e).multiplyScalar(Math.cos(M)).addScaledVector(n,Math.sin(M)).normalize(),R.copy(g).addScaledVector(t,(x-.5)*s.height).addScaledVector(L,o)}h.push(R.x,R.y,R.z),d.push(L.x,L.y,L.z),f.push(A,x)}}for(let y=0;y<c;y++)for(let x=0;x<l;x++){const T=y*(l+1)+x,A=T+1,R=T+(l+1),L=R+1;u.push(T,A,L,T,L,R)}const _=new Nt;_.setAttribute("position",new ft(h,3)),_.setAttribute("normal",new ft(d,3)),_.setAttribute("uv",new ft(f,2)),_.setIndex(u);const p=x_(s),m=new pt({name:`Decal_${s.title.replace(/\s+/g,"_")}`,map:p,transparent:!0,roughness:.36,metalness:.12,side:yn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),S=new H(_,m);return S.name=`decal_${s.title.replace(/\s+/g,"_")}`,S.castShadow=!1,S.receiveShadow=!0,S}function sn(s,e){const t=new v(0,1,0);let n,i;e.cylinderAxis==="z"?(n=new v(1,0,0),i=new v(-1,0,0)):e.cylinderAxis==="x"?(n=new v(0,0,-1),i=new v(0,0,1)):(n=new v(0,0,-1),i=new v(1,0,0)),s.add(Zn({...e,facingDir:n,upDir:t})),s.add(Zn({...e,facingDir:i,upDir:t}))}function vn(s,e,t,n,i=6){const r=new v().subVectors(e,s),o=r.length(),a=new fe(t,t,o,i),l=new H(a,n);return l.position.copy(s).add(e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new v(0,1,0),r.normalize()),l.castShadow=!0,l.receiveShadow=!0,l}function ci(s){const e=new ve,{length:t,height:n,depth:i,bays:r,matBeam:o,matJoint:a}=s,l=s.strutRadius??.085,c=t/2,h=n/2,d=i/2,f=[[-h,-d],[h,-d],[h,d],[-h,d]];for(const[g,_]of f)e.add(vn(new v(-c,g,_),new v(c,g,_),l*1.15,o,8));const u=t/r;for(let g=0;g<=r;g++){const _=-c+g*u;for(let p=0;p<4;p++){const[m,S]=f[p],[y,x]=f[(p+1)%4];e.add(vn(new v(_,m,S),new v(_,y,x),l*.9,o,6));const T=new H(new Ke(l*3.1,l*3.1,l*3.1),a);T.position.set(_,m,S),e.add(T)}if(g<r){const p=_+u,m=g%2===0,S=m?_:p,y=m?p:_;e.add(vn(new v(S,-h,-d),new v(y,h,-d),l*.72,o,6)),e.add(vn(new v(y,-h,d),new v(S,h,d),l*.72,o,6)),e.add(vn(new v(S,h,-d),new v(y,h,d),l*.72,o,6)),e.add(vn(new v(y,-h,-d),new v(S,-h,d),l*.72,o,6))}}if(s.addCoreBus!==!1){const g=new H(new Ke(t*.96,n*.24,i*.26),a);g.castShadow=!0,g.receiveShadow=!0,e.add(g)}return e}function Jt(s){const e=new ve,t=s.coneLength??Math.min(.62,s.length*.14),n=Math.max(.4,s.length-t*2),i=s.radius,r=i*.64,o=new ve,a=new H(new fe(i,i,n,36),s.hullMat);a.castShadow=!0,a.receiveShadow=!0,o.add(a);for(const h of[-1,1]){const d=new H(new fe(h>0?r:i,h>0?i:r,t,32),s.endCapMat);d.position.y=h*(n/2+t/2),d.castShadow=!0,d.receiveShadow=!0,o.add(d);const f=new H(new fe(r*.88,r*.88,.14,24),s.ringMat);f.position.y=h*(s.length/2-.05),o.add(f)}const l=s.addRibs??2,c=l<=0?[]:l===1?[.42]:l===2?[-.42,.42]:[-.44,-.32,.32,.44];for(const h of c){const d=new H(new Un(i+.025,.042,8,36),s.ringMat);d.rotation.x=Math.PI/2,d.position.y=h*n,o.add(d)}if(s.addHandrails!==!1&&n>1.8)for(let h=0;h<4;h++){const d=h*Math.PI/2+Math.PI/4,f=new H(new fe(.022,.022,n*.78,6),s.ringMat);f.position.set(Math.cos(d)*(i+.09),0,Math.sin(d)*(i+.09)),o.add(f)}if(s.axis==="z"?o.rotation.x=Math.PI/2:s.axis==="x"&&(o.rotation.z=-Math.PI/2),e.add(o),s.portFlanges){const h=Math.min(1.08,i*.52);for(const d of s.portFlanges){const f=new H(new fe(h,h*1.08,.24,24),s.ringMat);d==="posX"?(f.rotation.z=-Math.PI/2,f.position.x=i-.04):d==="negX"?(f.rotation.z=Math.PI/2,f.position.x=-(i-.04)):d==="posY"?f.position.y=i-.04:d==="negY"?f.position.y=-(i-.04):d==="posZ"?(f.rotation.x=Math.PI/2,f.position.z=i-.04):d==="negZ"&&(f.rotation.x=-Math.PI/2,f.position.z=-(i-.04)),e.add(f)}}return e}function lo(s){const e=new ve,{length:t,width:n,panels:i,mats:r,namePrefix:o}=s,a=new Ke(n,.08,t),l=new H(a,r.radiatorWhite);l.name=`${o}_louver_panel`,l.position.set(0,0,t/2),l.castShadow=!0,l.receiveShadow=!0,e.add(l);const c=new H(new Ke(.16,.14,t),r.trussAluminum);c.position.set(0,.05,t/2),e.add(c);const h=t/i;for(let f=0;f<=i;f++){const u=new H(new Ke(n+.06,.11,.06),r.trussAluminum);u.position.set(0,0,f*h),e.add(u)}const d=new H(new Ke(n*.96,.48,.42),r.whippleHullLight);return d.position.set(0,0,-.18),e.add(d),{group:e,panelMesh:l}}function Ss(s){const e=new ve,{points:t,boomRadius:n,mats:i}=s;for(let r=0;r<t.length-1;r++){const o=t[r],a=t[r+1];e.add(vn(o,a,n,i.roboticWhite,12));const l=new H(new Ft(n*1.48,12,12),i.goldJointAccent);if(l.position.copy(o),e.add(l),r===Math.floor(t.length/2)-1){const c=new H(new Ke(n*2.4,n*2,n*3),i.trussDarkTitanium);c.position.copy(o).lerp(a,.5).add(new v(0,n*1.6,0)),e.add(c)}}for(const r of[0,t.length-1]){const o=t[r],a=r===0?t[1]:t[t.length-2],l=new v().subVectors(o,a).normalize(),c=new H(new fe(n*1.38,n*1.38,n*3.4,14),i.dockingRingSteel);c.position.copy(o),c.quaternion.setFromUnitVectors(new v(0,1,0),l),e.add(c)}return e}function je(s){const e=[];return s.traverse(t=>{t.isMesh&&e.push(t)}),e}function nr(s){const e=new ve,{rootXOffset:t,wingLength:n,wingWidth:i,mats:r,idPrefix:o,labelPrefix:a,groupKey:l}=s,c=s.tiltX??.32;for(const h of[-1,1]){const d=new ve;d.position.set(h*t,0,0),d.rotation.x=c,e.add(d);const f=new H(new fe(.18,.22,.55,12),r.trussDarkTitanium);f.rotation.z=Math.PI/2,f.position.x=h*.25,d.add(f);const u=new H(new Ke(n,.06,i),r.rosSolarBlue);u.name=`${o}_${h<0?"Port":"Stbd"}`,u.position.x=h*(.45+n/2),u.castShadow=!0,u.receiveShadow=!0,d.add(u);for(const g of[-i/2,i/2]){const _=new H(new Ke(n+.1,.09,.08),r.trussAluminum);_.position.set(h*(.45+n/2),0,g),d.add(_)}s.solarAuditEntries.push({id:u.name,label:`${a} ${h<0?"左":"右"}翼`,kind:"spacecraft_solar",groupKey:l,mesh:u})}return e}function ec(s){const e=new ve,t=new H(new fe(.76,.92,.45,24),s.dockingRingSteel);t.position.y=.22,e.add(t);const n=new H(new Ft(.86,20,12,0,Math.PI*2,0,Math.PI*.42),s.dragonWhiteThermal);n.position.set(.95,.32,0),n.rotation.z=-Math.PI*.62,e.add(n);const i=[new ne(.88,.4),new ne(1.24,1.05),new ne(1.62,2),new ne(1.88,3),new ne(1.99,3.95),new ne(1.95,4.25),new ne(1.4,4.48),new ne(.01,4.5)],r=new H(new ws(i,32),s.dragonWhiteThermal);r.castShadow=!0,r.receiveShadow=!0,e.add(r);const o=new H(new fe(1.97,2.01,.52,32),s.dragonHeatshieldDark);o.position.y=4.02,e.add(o);for(let a=0;a<4;a++){const l=a*Math.PI/2+Math.PI/4,c=new H(new _a(.24,1.05,8,12),s.dragonWhiteThermal);c.position.set(Math.cos(l)*1.78,2.75,Math.sin(l)*1.78),c.rotation.z=Math.cos(l)*-.16,c.rotation.x=Math.sin(l)*.16,e.add(c)}for(const a of[0,Math.PI*.5,Math.PI,Math.PI*1.5]){const l=new H(new fe(.18,.18,.12,16),s.cupolaGlass);l.position.set(Math.cos(a)*1.48,1.75,Math.sin(a)*1.48),l.rotation.z=Math.PI/2,l.rotation.y=-a,e.add(l)}return e}function tc(s){const e=new ve,t=new H(new fe(1.99,1.99,3.55,24,1,!0,Math.PI,Math.PI),s.radiatorWhite);t.position.y=1.78,t.castShadow=!0,e.add(t);const n=new H(new fe(2.01,2.01,3.55,24,1,!0,0,Math.PI),s.irosaBlueFront);n.position.y=1.78,n.castShadow=!0,e.add(n);const i=new H(new fe(1.88,1.88,3.5,24,1,!0),s.dragonHeatshieldDark);i.material=s.dragonHeatshieldDark.clone(),i.material.side=Zt,i.position.y=1.78,e.add(i);for(const r of[.06,3.52]){const o=new H(new Un(1.96,.08,10,32),s.dockingRingSteel);o.rotation.x=Math.PI/2,o.position.y=r,e.add(o)}for(let r=0;r<4;r++){const o=r*Math.PI/2,a=new H(new Ke(.12,2.3,.56),s.dragonWhiteThermal);a.position.set(Math.cos(o)*2.18,2.25,Math.sin(o)*2.18),a.rotation.y=-o+Math.PI/2,e.add(a)}return e}function y_(s,e,t,n){{const i=new ve;i.name="ros_pma1",i.position.set(0,0,10.665);const r=new H(new fe(.84,1.04,1.86,24),e.mliSilver);r.rotation.x=Math.PI/2,r.castShadow=!0,i.add(r);for(const o of[-.9,.9]){const a=new H(new Un(o<0?1.02:.84,.09,10,24),e.dockingRingSteel);a.position.z=o,i.add(a)}s.add(i),t({spec:$e.get("ros_pma1"),root:i,basePosition:i.position.clone(),explode:{stage1Offset:new v(0,0,9.5),stage2Offset:new v(0,0,1.8),localOffset:new v(0,0,4.5),yieldFromAssemblies:{usos:new v(0,0,5.5)},guideParentId:"usos_unity"},meshes:je(i),annotationOffset:new v(0,1.6,0)})}{const i=new ve;i.name="ros_zarya",i.position.set(0,0,17.875);const r=new H(new Ft(1.45,24,18),e.rosHullWhite);r.position.z=-4.425,r.castShadow=!0,i.add(r);const o=new H(new fe(.84,1.05,.9,20),e.dockingRingSteel);o.rotation.x=Math.PI/2,o.position.z=-5.85,i.add(o);const a=new H(new fe(1.52,1.82,3.2,28),e.rosHullWhite);a.rotation.x=Math.PI/2,a.position.z=-1.75,a.castShadow=!0,i.add(a);const l=new H(new fe(2.05,2.05,5.8,32),e.rosHullSage);l.rotation.x=Math.PI/2,l.position.z=2.65,l.castShadow=!0,l.receiveShadow=!0,i.add(l);const c=new H(new fe(2.05,1.38,1.25,28),e.rosHullWhite);c.rotation.x=Math.PI/2,c.position.z=5.72,i.add(c);for(let h=0;h<8;h++){const d=h*Math.PI/4,f=new H(new fe(.24,.24,3.8,12),e.mliSilver);f.rotation.x=Math.PI/2,f.position.set(Math.cos(d)*2.12,Math.sin(d)*2.12,2.5),i.add(f)}for(const h of[-1,1]){const d=new H(new Ke(.65,1.45,2.6),e.rosHullWhite);d.position.set(h*2.28,0,-.35),i.add(d)}sn(i,{radius:2.05,width:2.8,height:.9,cylinderAxis:"z",axialOffset:2.65,title:"ZARYA · ЗАРЯ",subtitle:"FGB · ROSCOSMOS",agency:"ROSCOSMOS",accentColor:"#b91c1c"}),s.add(i),t({spec:$e.get("ros_zarya"),root:i,basePosition:i.position.clone(),explode:{stage1Offset:new v(0,0,11.5),stage2Offset:new v(0,0,5.2),localOffset:new v(0,0,8.5),yieldFromAssemblies:{usos:new v(0,0,5.5)},guideParentId:"ros_pma1"},meshes:je(i),annotationOffset:new v(0,2.9,1.5)})}{const i=new ve;i.name="ros_zvezda",i.position.set(0,0,30.705);const r=new H(new Ft(1.52,24,18),e.rosHullWhite);r.position.z=-5.105,r.castShadow=!0,i.add(r);const o=new H(new fe(1.45,1.45,3.3,28),e.rosHullWhite);o.rotation.x=Math.PI/2,o.position.z=-2.1,o.castShadow=!0,i.add(o);const a=new H(new fe(2.175,1.45,1.2,28),e.rosHullSage);a.rotation.x=Math.PI/2,a.position.z=.15,i.add(a);const l=new H(new fe(2.175,2.175,3.8,32),e.rosHullSage);l.rotation.x=Math.PI/2,l.position.z=2.65,l.castShadow=!0,l.receiveShadow=!0,i.add(l);const c=new H(new fe(1.78,2.15,1.85,28),e.rosHullWhite);c.rotation.x=Math.PI/2,c.position.z=5.45,i.add(c);for(const f of[-.72,.72]){const u=new H(new fe(.22,.38,.72,16),e.trussDarkTitanium);u.rotation.x=Math.PI/2,u.position.set(f,-.35,6.45),i.add(u)}const h=new H(new fe(.95,1.15,.52,20),e.dockingRingSteel);h.rotation.x=Math.PI/2,h.position.z=6.38,i.add(h);const d=nr({rootXOffset:2.15,wingLength:12.2,wingWidth:3.1,mats:e,idPrefix:"Zvezda_Solar",labelPrefix:"星辰号太阳翼",groupKey:"ros_zvezda",solarAuditEntries:n,tiltX:.38});d.position.set(0,.15,-1.7),i.add(d),sn(i,{radius:2.175,width:2.8,height:.92,cylinderAxis:"z",axialOffset:2.65,title:"ZVEZDA · ЗВЕЗДА",subtitle:"SERVICE MODULE",agency:"ROSCOSMOS",accentColor:"#b91c1c"}),s.add(i),t({spec:$e.get("ros_zvezda"),root:i,basePosition:i.position.clone(),explode:{stage1Offset:new v(0,0,11.5),stage2Offset:new v(0,0,11.5),localOffset:new v(0,0,15),yieldFromAssemblies:{usos:new v(0,0,5.5)},guideParentId:"ros_zarya"},meshes:je(i),annotationOffset:new v(0,3.2,2.2)})}{const i=new ve;i.name="ros_nauka",i.position.set(0,-8.06,25.6);const r=new H(new fe(1.48,1.92,4.2,28),e.rosHullWhite);r.position.y=4.35,r.castShadow=!0,i.add(r);const o=new H(new fe(2.12,2.12,6.8,32),e.rosHullSage);o.position.y=-.7,o.castShadow=!0,o.receiveShadow=!0,i.add(o);const a=new H(new fe(2.12,1.32,2.1,28),e.rosHullWhite);a.position.y=-5.15,i.add(a);const l=new H(new fe(.68,.72,1.55,20),e.whippleHullLight);l.rotation.x=Math.PI/2,l.position.set(0,-3.2,-2.25),i.add(l);const c=new H(new Ke(1.9,5.4,.1),e.radiatorWhite);c.position.set(0,-1.6,2.55),i.add(c);const h=nr({rootXOffset:2.12,wingLength:9.35,wingWidth:2.6,mats:e,idPrefix:"Nauka_Solar",labelPrefix:"科学号太阳翼",groupKey:"ros_nauka",solarAuditEntries:n,tiltX:.35});h.position.set(0,-1.55,0),i.add(h),i.add(Zn({radius:2.12,width:2.6,height:.88,cylinderAxis:"y",facingDir:new v(0,0,-1),upDir:new v(0,1,0),axialOffset:.4,title:"NAUKA · НАУКА",subtitle:"MLM · ROSCOSMOS",agency:"ROSCOSMOS",accentColor:"#b91c1c"})),i.add(Zn({radius:2.12,width:2.6,height:.88,cylinderAxis:"y",facingDir:new v(1,0,0),upDir:new v(0,1,0),axialOffset:.4,title:"NAUKA · НАУКА",subtitle:"MLM · ROSCOSMOS",agency:"ROSCOSMOS",accentColor:"#b91c1c"})),s.add(i),t({spec:$e.get("ros_nauka"),root:i,basePosition:i.position.clone(),explode:{stage1Offset:new v(0,0,11.5),stage2Offset:new v(0,-4.8,11.5),localOffset:new v(0,-4.8,15),yieldFromAssemblies:{usos:new v(0,0,5.5)},guideParentId:"ros_zvezda"},meshes:je(i),annotationOffset:new v(-2.8,0,-2)})}{const i=new ve;i.name="ros_era",i.position.set(1.98,-7.2,24.85);const r=new H(new fe(.32,.38,.36,16),e.goldJointAccent);r.rotation.z=Math.PI/2,r.position.set(-.08,0,0),i.add(r);const o=[new v(0,0,0),new v(.55,.45,-.55),new v(2.4,2.8,-2.6),new v(1.1,-1.2,-3.5),new v(.35,-1.9,-2.9)];i.add(Ss({points:o,boomRadius:.13,mats:e})),s.add(i),t({spec:$e.get("ros_era"),root:i,basePosition:i.position.clone(),explode:{stage1Offset:new v(0,0,11.5),stage2Offset:new v(4.5,-4.8,8.8),localOffset:new v(4.8,-4.8,12.2),yieldFromAssemblies:{usos:new v(0,0,5.5)},guideParentId:"ros_nauka"},meshes:je(i),annotationOffset:new v(2.5,1.8,-3.6)})}{const i=new ve;i.name="ros_prichal",i.position.set(0,-17.08,25.6);const r=new H(new Ft(1.65,28,22),e.rosHullWhite);r.castShadow=!0,r.receiveShadow=!0,i.add(r);const o=[[0,1.98,0,[0,0,0]],[0,-1.98,0,[0,0,0]],[1.82,0,0,[0,0,Math.PI/2]],[-1.82,0,0,[0,0,Math.PI/2]],[0,0,1.82,[Math.PI/2,0,0]],[0,0,-1.82,[Math.PI/2,0,0]]];for(const[a,l,c,h]of o){const d=new H(new fe(.68,.78,.85,20),e.dockingRingSteel);d.position.set(a,l,c),d.rotation.set(h[0],h[1],h[2]),i.add(d)}s.add(i),t({spec:$e.get("ros_prichal"),root:i,basePosition:i.position.clone(),explode:{stage1Offset:new v(0,0,11.5),stage2Offset:new v(0,-9.8,11.5),localOffset:new v(0,-9.8,15),yieldFromAssemblies:{usos:new v(0,0,5.5)},guideParentId:"ros_nauka"},meshes:je(i),annotationOffset:new v(2.4,0,0)})}{const i=new ve;i.name="ros_rassvet",i.position.set(0,-4.45,13.45),i.add(Jt({length:6,radius:1.175,axis:"y",hullMat:e.rosHullWhite,endCapMat:e.rosHullSage,ringMat:e.dockingRingSteel,coneLength:.55})),s.add(i),t({spec:$e.get("ros_rassvet"),root:i,basePosition:i.position.clone(),explode:{stage1Offset:new v(0,0,11.5),stage2Offset:new v(0,-4.6,5.2),localOffset:new v(0,-4.8,8.5),yieldFromAssemblies:{usos:new v(0,0,5.5)},guideParentId:"ros_zarya"},meshes:je(i),annotationOffset:new v(1.8,-1.2,0)})}{const i=new ve;i.name="ros_poisk",i.position.set(0,3.525,25.6),i.add(Jt({length:4.05,radius:1.275,axis:"y",hullMat:e.rosHullWhite,endCapMat:e.rosHullSage,ringMat:e.dockingRingSteel,coneLength:.48}));for(const r of[-1,1]){const o=new H(new fe(.54,.54,.25,16),e.dockingRingSteel);o.rotation.z=Math.PI/2,o.position.set(r*1.28,.2,0),i.add(o)}s.add(i),t({spec:$e.get("ros_poisk"),root:i,basePosition:i.position.clone(),explode:{stage1Offset:new v(0,0,11.5),stage2Offset:new v(0,4.8,11.5),localOffset:new v(0,4.8,15),yieldFromAssemblies:{usos:new v(0,0,5.5)},guideParentId:"ros_zvezda"},meshes:je(i),annotationOffset:new v(0,2.5,0)})}{const i=new ve;i.name="vv_dragon1_capsule",i.position.set(0,0,-13.935);const r=ec(e);r.rotation.x=-Math.PI/2,i.add(r),sn(i,{radius:1.72,width:1.8,height:.56,cylinderAxis:"z",axialOffset:-2.4,title:"DRAGON",subtitle:"SPACEX · CREW",agency:"SPACEX",accentColor:"#0284c7"}),s.add(i),t({spec:$e.get("vv_dragon1_capsule"),root:i,basePosition:i.position.clone(),explode:{stage1Offset:new v(0,0,-11.5),stage2Offset:new v(0,0,-3.5),localOffset:new v(0,0,-6.5),yieldFromAssemblies:{usos:new v(0,0,-9)},guideParentId:"usos_harmony"},meshes:je(i),annotationOffset:new v(0,2.5,-2.2)})}{const i=new ve;i.name="vv_dragon1_trunk",i.position.set(0,0,-18.435);const r=tc(e);r.rotation.x=-Math.PI/2,r.rotation.y=Math.PI*.15,i.add(r),s.add(i),t({spec:$e.get("vv_dragon1_trunk"),root:i,basePosition:i.position.clone(),explode:{stage1Offset:new v(0,0,-11.5),stage2Offset:new v(0,0,-8.5),localOffset:new v(0,0,-11.5),yieldFromAssemblies:{usos:new v(0,0,-9)},guideParentId:"vv_dragon1_capsule"},meshes:je(i),annotationOffset:new v(0,2.5,-1.8)})}{const i=new ve;i.name="vv_soyuz_bo",i.position.set(0,-20.855,25.6);const r=new H(new fe(.42,.56,.6,16),e.dockingRingSteel);r.position.y=1.08,i.add(r);const o=new H(new Ft(1.13,24,18),e.rosHullSage);o.scale.y=1.05,o.castShadow=!0,i.add(o);const a=new H(new fe(.32,.12,.16,14),e.whippleHullLight);a.position.set(0,.65,-1.22),a.rotation.x=Math.PI/2,i.add(a),s.add(i),t({spec:$e.get("vv_soyuz_bo"),root:i,basePosition:i.position.clone(),explode:{stage1Offset:new v(0,-6.5,11.5),stage2Offset:new v(0,-10,11.5),localOffset:new v(0,-4.5,0),yieldFromAssemblies:{ros:new v(0,-13,15),usos:new v(0,0,5.5)},guideParentId:"ros_prichal"},meshes:je(i),annotationOffset:new v(-1.8,0,0)});const l=new ve;l.name="vv_soyuz_sa",l.position.set(0,-23.3,25.6);const c=[new ne(.58,1.12),new ne(.88,.68),new ne(1.06,.05),new ne(1.09,-.58),new ne(.82,-1.04),new ne(.01,-1.12)],h=new H(new ws(c,28),e.rosHullSage);h.castShadow=!0,l.add(h);const d=new H(new Ft(1.08,24,12,0,Math.PI*2,Math.PI*.72,Math.PI*.28),e.dragonHeatshieldDark);d.position.y=-.18,l.add(d);const f=new H(new fe(.14,.14,.45,12),e.dockingRingSteel);f.rotation.x=Math.PI/2,f.position.set(0,.2,-1.12),l.add(f),s.add(l),t({spec:$e.get("vv_soyuz_sa"),root:l,basePosition:l.position.clone(),explode:{stage1Offset:new v(0,-6.5,11.5),stage2Offset:new v(0,-13.5,11.5),localOffset:new v(0,-8.2,0),yieldFromAssemblies:{ros:new v(0,-13,15),usos:new v(0,0,5.5)},guideParentId:"vv_soyuz_bo"},meshes:je(l),annotationOffset:new v(-2.1,0,0)});const u=new ve;u.name="vv_soyuz_pao",u.position.set(0,-25.57,25.6);const g=new H(new fe(1.06,1.12,1.3,24),e.rosHullSage);g.position.y=.5,g.castShadow=!0,u.add(g);const _=new H(new fe(1.14,1.36,1,24),e.radiatorWhite);_.position.y=-.62,u.add(_);const p=new H(new fe(.24,.42,.52,16),e.trussDarkTitanium);p.position.y=-1.25,u.add(p);const m=nr({rootXOffset:1.12,wingLength:3.95,wingWidth:1.45,mats:e,idPrefix:"Soyuz_Solar",labelPrefix:"联盟号 MS 太阳翼",groupKey:"vv_soyuz_pao",solarAuditEntries:n,tiltX:.42});m.position.y=-.15,u.add(m),s.add(u),t({spec:$e.get("vv_soyuz_pao"),root:u,basePosition:u.position.clone(),explode:{stage1Offset:new v(0,-6.5,11.5),stage2Offset:new v(0,-17.5,11.5),localOffset:new v(0,-12.4,0),yieldFromAssemblies:{ros:new v(0,-13,15),usos:new v(0,0,5.5)},guideParentId:"vv_soyuz_sa"},meshes:je(u),annotationOffset:new v(3.2,-.5,0)})}{const i=new ve;i.name="vv_progress_ms",i.position.set(0,0,40.87);const r=new H(new Ft(1.12,22,18),e.rosHullWhite);r.scale.z=1.25,r.position.z=-2.1,r.castShadow=!0,i.add(r);const o=new H(new fe(1.06,1.06,2.1,24),e.rosHullSage);o.rotation.x=Math.PI/2,o.position.z=.15,i.add(o);const a=new H(new fe(1.36,1.1,2.25,24),e.radiatorWhite);a.rotation.x=Math.PI/2,a.position.z=2.32,i.add(a);const l=new H(new fe(.24,.42,.52,16),e.trussDarkTitanium);l.rotation.x=Math.PI/2,l.position.z=3.55,i.add(l);const c=nr({rootXOffset:1.15,wingLength:3.95,wingWidth:1.45,mats:e,idPrefix:"Progress_Solar",labelPrefix:"进步号 MS 太阳翼",groupKey:"vv_progress_ms",solarAuditEntries:n,tiltX:.42});c.position.z=2.2,i.add(c),s.add(i),t({spec:$e.get("vv_progress_ms"),root:i,basePosition:i.position.clone(),explode:{stage1Offset:new v(0,0,17.5),stage2Offset:new v(0,0,15.5),localOffset:new v(0,0,7.5),yieldFromAssemblies:{ros:new v(0,0,19.5),usos:new v(0,0,5.5)},guideParentId:"ros_zvezda"},meshes:je(i),annotationOffset:new v(0,2.4,1.8)})}{const i=new ve;i.name="vv_dragon2",i.position.set(0,5.2,-7.62);const r=ec(e);i.add(r);const o=new ve;o.position.set(0,4.5,0);const a=tc(e);o.add(a),i.add(o),i.add(Zn({radius:1.72,width:1.8,height:.56,cylinderAxis:"y",facingDir:new v(0,0,-1),upDir:new v(0,1,0),axialOffset:2.4,title:"DRAGON 2",subtitle:"SPACEX · IDA-3",agency:"SPACEX",accentColor:"#0284c7"})),s.add(i),t({spec:$e.get("vv_dragon2"),root:i,basePosition:i.position.clone(),explode:{stage1Offset:new v(0,6,-5.5),stage2Offset:new v(0,3.5,-2.5),localOffset:new v(0,6.2,0),yieldFromAssemblies:{usos:new v(0,2.5,-5.5)},guideParentId:"usos_harmony"},meshes:je(i),onExplodeUpdate:(l,c,h)=>{o.position.y=4.5+Math.max(c,h)*3.8},annotationOffset:new v(2.4,5,0)})}{const i=new ve;i.name="vv_cygnus",i.position.set(0,-2.285,7);const r=Jt({length:5.1,radius:1.535,axis:"y",hullMat:e.whippleHullLight,endCapMat:e.whippleHull,ringMat:e.dockingRingSteel,coneLength:.5,addHandrails:!1});r.position.y=-2.6,i.add(r);const o=new H(new fe(1.38,1.18,1.65,24),e.mliGold);o.position.y=-5.95,o.castShadow=!0,i.add(o);const a=new H(new fe(.28,.45,.45,16),e.trussDarkTitanium);a.position.y=-6.92,i.add(a);for(const l of[-1,1]){i.add(vn(new v(l*1.32,-5.6,0),new v(l*3.85,-5.6,0),.08,e.trussAluminum,8));const c=new H(new fe(1.85,1.85,.05,32),e.cygnusUltraFlex);c.name=`Cygnus_UltraFlex_${l<0?"Port":"Stbd"}`,c.position.set(l*3.85,-5.6,0),c.rotation.x=Math.PI*.35,c.castShadow=!0,c.receiveShadow=!0,i.add(c),n.push({id:c.name,label:`天鹅座 UltraFlex 圆盘翼(${l<0?"左":"右"})`,kind:"spacecraft_solar",groupKey:"vv_cygnus",mesh:c})}i.add(Zn({radius:1.535,width:2.1,height:.72,cylinderAxis:"y",facingDir:new v(0,0,-1),upDir:new v(0,1,0),axialOffset:-2.6,title:"CYGNUS",subtitle:"NORTHROP GRUMMAN",agency:"NG",accentColor:"#1e3a8a"})),s.add(i),t({spec:$e.get("vv_cygnus"),root:i,basePosition:i.position.clone(),explode:{stage1Offset:new v(0,-6,4.5),stage2Offset:new v(0,-3.5,2),localOffset:new v(0,-6.5,0),yieldFromAssemblies:{usos:new v(0,-3.5,4.5)},guideParentId:"usos_unity"},meshes:je(i),annotationOffset:new v(0,-7.4,0)})}}const nc=5.4;function S_(s,e,t,n){const i=new ve;i.name="ISS_ITS_Root",i.position.set(0,nc,0),s.add(i);const r=new ve;r.name="Port_SARJ_Alpha_Pivot",i.add(r);const o=new ve;o.name="Stbd_SARJ_Alpha_Pivot",i.add(o);const a=[],l=[],c=[];{const u=new ve;u.name="truss_s0",u.position.set(0,0,0),u.add(ci({length:13.4,height:4.4,depth:4.4,bays:4,strutRadius:.095,matBeam:e.trussAluminum,matJoint:e.trussDarkTitanium})),[[-2.1,-2.2,-1.35,-3.35],[2.1,-2.2,1.35,-3.35],[-2.1,-2.2,-1.35,-3.35],[2.1,-2.2,1.35,-3.35]].forEach(([_,p,m,S],y)=>{const x=y<2?-1:1;u.add(vn(new v(_,p,x*1.8),new v(m,S,x*1.45),.11,e.trussDarkTitanium,8))});for(const _ of[-1.25,1.25]){const p=new H(new Ke(13.4,.14,.24),e.dockingRingSteel);p.position.set(0,_,-2.32),u.add(p)}for(const _ of[-4.2,4.2]){const p=new H(new Ke(2.2,.85,1.8),e.mliGold);p.position.set(_,2.35,.4),p.castShadow=!0,u.add(p)}i.add(u),t({spec:$e.get("truss_s0"),root:u,basePosition:u.position.clone(),explode:{stage1Offset:new v(0,4.5,0),stage2Offset:new v(0,1.2,0),localOffset:new v(0,4.2,0),inParentFrame:!0},meshes:je(u),annotationOffset:new v(0,3,0)})}for(const u of[-1,1]){const g=u<0?"truss_p1":"truss_s1",_=new ve;_.name=g,_.position.set(u*13.55,0,0),_.add(ci({length:13.7,height:4.1,depth:3.8,bays:4,strutRadius:.088,matBeam:e.trussAluminum,matJoint:e.trussDarkTitanium}));for(const y of[-1.25,1.25]){const x=new H(new Ke(13.7,.14,.24),e.dockingRingSteel);x.position.set(0,y,-2.02),_.add(x)}const p=new H(new fe(.68,.68,2.6,18),e.mliSilver);p.rotation.z=Math.PI/2,p.position.set(u*2.2,1.35,.8),_.add(p);const m=new H(new Ke(2.1,1.15,.85),e.whippleHullLight);if(m.position.set(u*1.4,-.2,-2.42),_.add(m),u>0){const y=new H(new fe(1.15,.22,.36,20),e.whippleHullLight);y.position.set(3.4,2.65,-.5),y.rotation.x=-.35,_.add(y)}const S=new H(new fe(.62,.62,1.1,18),e.goldJointAccent);S.rotation.x=Math.PI/2,S.position.set(0,0,2.1),_.add(S),i.add(_),t({spec:$e.get(g),root:_,basePosition:_.position.clone(),explode:{stage1Offset:new v(u*4.5,4.5,0),stage2Offset:new v(u*2,1.2,0),localOffset:new v(u*5.2,4.2,0),yieldFromAssemblies:{power_thermal:new v(0,0,0)},inParentFrame:!0,guideParentId:"truss_s0"},meshes:je(_),annotationOffset:new v(0,2.8,0)})}for(const u of[-1,1]){const g=u<0?"truss_p3p4":"truss_s3s4",_=u<0?r:o,p=new ve;p.name=g,p.position.set(u*29.6,0,0);const m=ci({length:6.4,height:4.1,depth:3.8,bays:2,strutRadius:.085,matBeam:e.trussAluminum,matJoint:e.trussDarkTitanium});if(m.position.x=-u*6,p.add(m),u>0){const L=new H(new Ke(2.4,1.9,2.2),e.mliSilver);L.position.set(-5.8,2.65,-.2),L.castShadow=!0,p.add(L);const E=new H(new fe(.95,.95,.45,16),e.trussDarkTitanium);E.position.set(-5.8,3.72,-.2),p.add(E)}const S=new H(new Un(1.75,.34,14,36),e.goldJointAccent);S.rotation.y=Math.PI/2,S.position.x=-u*2.8,p.add(S);const y=new H(new fe(1.55,1.55,1.05,28),e.dockingRingSteel);y.rotation.z=Math.PI/2,y.position.x=-u*2.8,p.add(y);const x=ci({length:11.2,height:4.2,depth:4,bays:3,strutRadius:.088,matBeam:e.trussAluminum,matJoint:e.trussDarkTitanium});x.position.x=u*3.5,p.add(x);const T=new H(new Ke(4.2,2.8,3.2),e.mliGold);T.position.set(u*1.1,0,0),T.castShadow=!0,p.add(T);const A=lo({length:13.4,width:2.9,panels:7,mats:e,namePrefix:u<0?"p4_pvtcs":"s4_pvtcs"});A.group.position.set(u*.6,0,2.25),p.add(A.group),n.push({id:`${g}_pvtcs`,label:u<0?"P4 光伏散热翼":"S4 光伏散热翼",kind:"radiator",groupKey:g,mesh:A.panelMesh});const R=new H(new fe(.95,.95,4.8,18),e.whippleHullLight);R.position.set(u*5.6,0,0),p.add(R),_.add(p),t({spec:$e.get(g),root:p,basePosition:p.position.clone(),explode:{stage1Offset:new v(u*10.5,0,0),stage2Offset:new v(u*4.5,0,0),localOffset:new v(u*11,0,0),inParentFrame:!0,guideParentId:u<0?"truss_p1":"truss_s1"},meshes:je(p),annotationOffset:new v(u*2,3,0)})}for(const u of[-1,1]){const g=u<0?"truss_p5p6":"truss_s5s6",_=u<0?r:o,p=new ve;p.name=g,p.position.set(u*45.5,0,0);const m=ci({length:3.4,height:3.8,depth:3.6,bays:1,strutRadius:.085,matBeam:e.trussAluminum,matJoint:e.trussDarkTitanium});m.position.x=-u*5,p.add(m);const S=ci({length:10,height:4.2,depth:4,bays:3,strutRadius:.088,matBeam:e.trussAluminum,matJoint:e.trussDarkTitanium});S.position.x=u*1.7,p.add(S);const y=new H(new Ke(3.8,2.7,3.1),e.mliGold);y.position.set(-u*1.2,0,0),y.castShadow=!0,p.add(y);const x=lo({length:13.4,width:2.9,panels:7,mats:e,namePrefix:u<0?"p6_pvtcs":"s6_pvtcs"});x.group.position.set(-u*1.5,0,2.25),p.add(x.group),n.push({id:`${g}_pvtcs`,label:u<0?"P6 光伏散热翼":"S6 光伏散热翼",kind:"radiator",groupKey:g,mesh:x.panelMesh});const T=new H(new fe(.95,.95,4.8,18),e.whippleHullLight);T.position.set(u*3.3,0,0),p.add(T),_.add(p),t({spec:$e.get(g),root:p,basePosition:p.position.clone(),explode:{stage1Offset:new v(u*18,0,0),stage2Offset:new v(u*8.5,0,0),localOffset:new v(u*18.5,0,0),inParentFrame:!0,guideParentId:u<0?"truss_p3p4":"truss_s3s4"},meshes:je(p),annotationOffset:new v(u*2,3,0)})}{const u=new ve;u.name="mss_mbs",u.position.set(-4.8,0,-3.55);const g=new H(new Ke(5.6,2.5,2.2),e.whippleHullLight);g.castShadow=!0,g.receiveShadow=!0,u.add(g);for(const x of[-2,2]){const T=new H(new Ke(.75,2.75,1.3),e.trussDarkTitanium);T.position.set(x,0,1.15),u.add(T)}for(const[x,T]of[[-1.8,1.32],[1.8,1.32],[-1.6,-1.32],[1.6,-1.32]]){const A=new H(new fe(.32,.36,.24,14),e.goldJointAccent);A.position.set(x,T,-.4),u.add(A)}i.add(u),t({spec:$e.get("mss_mbs"),root:u,basePosition:u.position.clone(),explode:{stage1Offset:new v(0,4.5,-2.5),stage2Offset:new v(0,3,-4.5),localOffset:new v(0,6.2,-4.5),inParentFrame:!0,guideParentId:"truss_s0"},meshes:je(u),annotationOffset:new v(0,2,-1.5)});const _=new ve;_.name="mss_canadarm2",_.position.set(-3,1.4,-3.95);const p=[new v(0,0,0),new v(.4,1.1,-.6),new v(4.6,5.2,-3.8),new v(5.2,5.4,-4.2),new v(9.4,1.5,-7.8),new v(9.8,.7,-8.3)];_.add(Ss({points:p,boomRadius:.19,mats:e})),i.add(_),t({spec:$e.get("mss_canadarm2"),root:_,basePosition:_.position.clone(),explode:{stage1Offset:new v(0,4.5,-2.5),stage2Offset:new v(2.8,6.8,-6.5),localOffset:new v(2.5,8.8,-6.5),inParentFrame:!0,guideParentId:"mss_mbs"},meshes:je(_),annotationOffset:new v(5,5.8,-4)});const m=new ve;m.name="mss_dextre",m.position.set(-6.6,1.45,-3.95);const S=new H(new fe(.42,.48,2.9,14),e.roboticWhite);S.position.y=1.5,S.castShadow=!0,m.add(S);const y=new H(new Ke(2.35,.44,.56),e.mliGold);y.position.y=2.65,m.add(y);for(const x of[-1,1])m.add(Ss({points:[new v(x*1.15,2.65,0),new v(x*2.1,2.1,-1.1),new v(x*1.45,1.05,-2.2)],boomRadius:.11,mats:e}));i.add(m),t({spec:$e.get("mss_dextre"),root:m,basePosition:m.position.clone(),explode:{stage1Offset:new v(0,4.5,-2.5),stage2Offset:new v(-4.2,6.4,-6),localOffset:new v(-4.2,8.4,-6),inParentFrame:!0,guideParentId:"mss_mbs"},meshes:je(m),annotationOffset:new v(0,3.4,-1.2)})}const h=[{id:"saw_p6",side:-1,xPos:-48.8,parentTrussId:"truss_p5p6",zenithChannel:"2B",nadirChannel:"4B",hasIrosaZenith:!0,hasIrosaNadir:!0,trussStage1X:-18,trussStage2X:-8.5,trussLocalX:-18.5},{id:"saw_p4",side:-1,xPos:-35.2,parentTrussId:"truss_p3p4",zenithChannel:"2A",nadirChannel:"4A",hasIrosaZenith:!1,hasIrosaNadir:!0,trussStage1X:-10.5,trussStage2X:-4.5,trussLocalX:-11},{id:"saw_s4",side:1,xPos:35.2,parentTrussId:"truss_s3s4",zenithChannel:"1A",nadirChannel:"3A",hasIrosaZenith:!0,hasIrosaNadir:!0,trussStage1X:10.5,trussStage2X:4.5,trussLocalX:11},{id:"saw_s6",side:1,xPos:48.8,parentTrussId:"truss_s5s6",zenithChannel:"1B",nadirChannel:"3B",hasIrosaZenith:!0,hasIrosaNadir:!1,trussStage1X:18,trussStage2X:8.5,trussLocalX:18.5}],d=[e.trussDarkTitanium,e.trussDarkTitanium,e.trussDarkTitanium,e.trussDarkTitanium,e.sawAmberFront,e.sawAmberBack],f=[e.trussDarkTitanium,e.trussDarkTitanium,e.trussDarkTitanium,e.trussDarkTitanium,e.irosaBlueFront,e.irosaBlueBack];for(const u of h){const g=u.side<0?r:o,_=new ve;_.name=u.id,_.position.set(u.xPos,0,0);const p=new ve;p.name=`${u.id}_BGA_Pivot`,_.add(p),a.push(p);const m=[];for(const S of[1,-1]){const y=S>0?u.zenithChannel:u.nadirChannel,x=S>0?u.hasIrosaZenith:u.hasIrosaNadir,T=new ve;T.name=`wing_${y}`,p.add(T),m.push({group:T,dir:S});const A=new H(new fe(.68,.72,1.3,18),e.whippleHullLight);A.position.y=S*2.95,T.add(A);const R=new H(new fe(.84,.84,.34,18),e.goldJointAccent);R.position.y=S*2.38,T.add(R);const L=33.05,E=new H(new Ke(.46,L,.46),e.trussAluminum);E.position.y=S*(3.55+L/2),T.add(E);for(const M of[3.58,36.62]){const I=new H(new Ke(11.4,.24,.28),e.whippleHull);I.position.y=S*M,T.add(I)}for(const M of[-1,1]){const I=new H(new Ke(4.85,32.8,.06),d);I.name=`SAW_${y}_${M<0?"L":"R"}`,I.position.set(M*3.275,S*20.1,0),I.castShadow=!0,I.receiveShadow=!0,T.add(I),n.push({id:I.name,label:`SAW ${y} 翼(${M<0?"左":"右"}幅)`,kind:"saw",groupKey:u.id,mesh:I})}if(x){const V=vt.degToRad(10),N=new ve;N.name=`iROSA_${y}`,N.position.set(0,S*3.9,.78),N.rotation.x=S*V,T.add(N);for(const B of[-1.2,1.2])T.add(vn(new v(B*.5,S*3,.32),new v(B,S*3.9,.78),.065,e.trussDarkTitanium,6));const z=new H(new fe(.18,.18,5.8+.3,12),e.whippleHullLight);z.rotation.z=Math.PI/2,N.add(z);const W=new H(new Ke(5.8,18.2,.06),f);W.name=`iROSA_Blanket_${y}`,W.position.set(0,S*(18.2/2+.12),0),W.castShadow=!0,W.receiveShadow=!0,N.add(W);for(const B of[-5.8/2-.06,5.8/2+.06]){const q=new H(new fe(.055,.055,18.4,8),e.trussDarkTitanium);q.position.set(B,S*(18.2/2+.12),0),N.add(q)}n.push({id:W.name,label:`iROSA ${y} 卷展翼`,kind:"irosa",groupKey:u.id,mesh:W})}}g.add(_),t({spec:$e.get(u.id),root:_,basePosition:_.position.clone(),explode:{stage1Offset:new v(u.trussStage1X,0,0),stage2Offset:new v(u.trussStage2X+u.side*3.5,0,0),localOffset:new v(u.side*5,0,0),yieldFromAssemblies:{truss_mss:new v(u.trussLocalX,0,0)},inParentFrame:!0,guideParentId:u.parentTrussId},meshes:je(_),onExplodeUpdate:(S,y,x)=>{const T=Math.max(y,x)*4.5;for(const A of m)A.group.position.y=A.dir*T},annotationOffset:new v(0,22,0)})}{const u=new ve;u.name="rad_eatcs",u.position.set(0,0,0);const g=new ve;g.name="EATCS_Port_Cluster";const _=new ve;_.name="EATCS_Stbd_Cluster",u.add(g,_);const p=[9.8,13.55,17.3];for(const m of[-1,1]){const S=m<0?g:_,y=m<0?l:c;p.forEach((x,T)=>{const A=new ve;A.position.set(m*x,0,2.35);const R=lo({length:13.4,width:3,panels:8,mats:e,namePrefix:m<0?`eatcs_p1_${T+1}`:`eatcs_s1_${T+1}`});A.add(R.group),S.add(A),y.push(A),n.push({id:`EATCS_${m<0?"P1":"S1"}_${T+1}`,label:`${m<0?"P1":"S1"} 白色主散热翼 #${T+1}`,kind:"radiator",groupKey:"rad_eatcs",mesh:R.panelMesh})})}i.add(u),t({spec:$e.get("rad_eatcs"),root:u,basePosition:u.position.clone(),explode:{stage1Offset:new v(0,4.5,0),stage2Offset:new v(0,1.2,6.5),localOffset:new v(0,0,7.5),yieldFromAssemblies:{truss_mss:new v(0,4.2,0)},inParentFrame:!0,guideParentId:"truss_s0"},meshes:je(u),onExplodeUpdate:(m,S,y,x)=>{const T=m*4.5+S*2+x.truss_mss*5.2,A=Math.max(S,y)*1.5;g.position.set(-T,0,A),_.position.set(T,0,A)},annotationOffset:new v(13.55,1.8,9.5)})}return{portSarjPivot:r,stbdSarjPivot:o,bgaPivots:a,eatcsPortPivots:l,eatcsStbdPivots:c,trussY:nc}}function ic(s){const e=new ve,t=new H(new fe(.78,.94,1.86,24),s.trussDarkTitanium);t.position.y=.93,t.castShadow=!0,t.receiveShadow=!0,e.add(t);const n=new H(new fe(.84,.9,.92,24),s.mliSilver);n.position.y=.95,e.add(n);const i=new H(new fe(.82,.8,.94,24),s.whippleHullLight);i.position.y=1.86+.47,i.castShadow=!0,e.add(i);const r=new H(new Un(.86,.11,10,28),s.dockingRingSteel);r.rotation.x=Math.PI/2,r.position.y=2.86,e.add(r);for(let o=0;o<3;o++){const a=o*Math.PI*2/3,l=new H(new Ke(.28,.18,.12),s.goldJointAccent);l.position.set(Math.cos(a)*.92,2.9,Math.sin(a)*.92),l.rotation.y=-a,e.add(l)}return e}function M_(s,e,t){{const n=new ve;n.name="usos_harmony",n.position.set(0,0,-7.62),n.add(Jt({length:6.71,radius:2.24,axis:"z",hullMat:e.whippleHull,endCapMat:e.whippleHullLight,ringMat:e.dockingRingSteel,portFlanges:["posX","negX","posY","negY"]}));const i=ic(e);i.rotation.x=-Math.PI/2,i.position.set(0,0,-3.355),n.add(i);const r=ic(e);r.position.set(0,2.24,0),n.add(r),sn(n,{radius:2.24,width:2.3,height:.78,cylinderAxis:"z",axialOffset:-1.65,title:"HARMONY",subtitle:"NODE 2 · NASA",agency:"NASA",accentColor:"#0b3d91"}),s.add(n),t({spec:$e.get("usos_harmony"),root:n,basePosition:n.position.clone(),explode:{stage1Offset:new v(0,0,-5.5),stage2Offset:new v(0,0,-2.5),localOffset:new v(0,0,-5.5),guideParentId:"usos_destiny"},meshes:je(n),annotationOffset:new v(0,3.6,-2)})}{const n=new ve;n.name="usos_destiny",n.position.set(0,0,0),n.add(Jt({length:8.53,radius:2.135,axis:"z",hullMat:e.whippleHull,endCapMat:e.whippleHullLight,ringMat:e.dockingRingSteel,addRibs:3}));const i=new H(new fe(.46,.54,.24,24),e.trussDarkTitanium);i.position.set(0,-2.14,-.4),n.add(i);const r=new H(new fe(.34,.34,.26,24),e.cupolaGlass);r.position.set(0,-2.14,-.4),n.add(r);for(const o of[-1.35,1.35])for(const a of[-1.45,1.45]){const l=new H(new Ke(.5,.22,.5),e.trussDarkTitanium);l.position.set(o,2.08,a),n.add(l)}sn(n,{radius:2.135,width:3.1,height:1,cylinderAxis:"z",axialOffset:0,title:"DESTINY",subtitle:"U.S. LAB · NASA",agency:"NASA",accentColor:"#0b3d91"}),s.add(n),t({spec:$e.get("usos_destiny"),root:n,basePosition:n.position.clone(),explode:{stage1Offset:new v(0,0,0),stage2Offset:new v(0,0,0),localOffset:new v(0,0,0)},meshes:je(n),annotationOffset:new v(0,-2.8,0)})}{const n=new ve;n.name="usos_unity",n.position.set(0,0,7),n.add(Jt({length:5.47,radius:2.285,axis:"z",hullMat:e.whippleHullLight,endCapMat:e.whippleHull,ringMat:e.dockingRingSteel,portFlanges:["posX","negX","posY","negY"]}));const i=new ve;i.position.set(0,4.35,0),i.add(ci({length:4.1,height:4,depth:4,bays:2,strutRadius:.08,matBeam:e.trussAluminum,matJoint:e.trussDarkTitanium}));for(const o of[-.9,.9])for(const a of[-.9,.9]){const l=new H(new Ft(.55,16,16),e.mliGold);l.position.set(o,0,a),i.add(l)}const r=new H(new fe(1.05,.16,.34,24),e.whippleHullLight);r.position.set(0,2.65,.5),r.rotation.x=.25,i.add(r),n.add(i),sn(n,{radius:2.285,width:2.1,height:.72,cylinderAxis:"z",axialOffset:1.5,title:"UNITY",subtitle:"NODE 1 · NASA",agency:"NASA",accentColor:"#0b3d91"}),s.add(n),t({spec:$e.get("usos_unity"),root:n,basePosition:n.position.clone(),explode:{stage1Offset:new v(0,0,4.5),stage2Offset:new v(0,0,2),localOffset:new v(0,0,4.5),guideParentId:"usos_destiny"},meshes:je(n),annotationOffset:new v(0,6.8,0)})}{const n=new ve;n.name="usos_quest",n.position.set(5.035,0,7);const i=Jt({length:3.4,radius:2,axis:"x",hullMat:e.whippleHull,endCapMat:e.whippleHullLight,ringMat:e.dockingRingSteel,coneLength:.35});i.position.x=-1.05,n.add(i);const r=Jt({length:2.1,radius:1.05,axis:"x",hullMat:e.whippleHullLight,endCapMat:e.dockingRingSteel,ringMat:e.dockingRingSteel,coneLength:.25,addHandrails:!1});r.position.x=1.7,n.add(r),[Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75].forEach((a,l)=>{const c=new H(new Ft(.48,20,16),l%2===0?e.tankCarbonWhite:e.mliGold);c.position.set(1.55,Math.sin(a)*1.48,Math.cos(a)*1.48),c.castShadow=!0,n.add(c);const h=new H(new Un(.49,.04,8,20),e.trussDarkTitanium);h.position.copy(c.position),h.rotation.y=Math.PI/2,n.add(h)}),sn(n,{radius:2,width:2.1,height:.72,cylinderAxis:"x",axialOffset:-1.05,title:"QUEST",subtitle:"JOINT AIRLOCK",agency:"NASA",accentColor:"#0b3d91"}),s.add(n),t({spec:$e.get("usos_quest"),root:n,basePosition:n.position.clone(),explode:{stage1Offset:new v(0,0,4.5),stage2Offset:new v(5.8,0,2),localOffset:new v(5.8,0,4.5),guideParentId:"usos_unity"},meshes:je(n),annotationOffset:new v(1.2,2.6,0)})}{const n=new ve;n.name="usos_tranquility",n.position.set(-5.64,0,7),n.add(Jt({length:6.71,radius:2.24,axis:"x",hullMat:e.whippleHull,endCapMat:e.whippleHullLight,ringMat:e.dockingRingSteel,portFlanges:["posZ","negZ","posY","negY"]}));const i=new H(new fe(.45,.52,.35,16),e.goldJointAccent);i.position.set(0,2.38,0),n.add(i),sn(n,{radius:2.24,width:2.3,height:.78,cylinderAxis:"x",axialOffset:-1.65,title:"TRANQUILITY",subtitle:"NODE 3 · NASA",agency:"NASA",accentColor:"#0b3d91"}),s.add(n),t({spec:$e.get("usos_tranquility"),root:n,basePosition:n.position.clone(),explode:{stage1Offset:new v(0,0,4.5),stage2Offset:new v(-5.2,0,2),localOffset:new v(-5.5,0,4.5),guideParentId:"usos_unity"},meshes:je(n),annotationOffset:new v(0,2.8,0)})}{const n=new ve;n.name="usos_pmm",n.position.set(-5.64,0,1.46),n.add(Jt({length:6.6,radius:2.24,axis:"z",hullMat:e.whippleHullLight,endCapMat:e.mliSilver,ringMat:e.dockingRingSteel,addRibs:3})),sn(n,{radius:2.24,width:2.7,height:.9,cylinderAxis:"z",axialOffset:0,title:"LEONARDO",subtitle:"PMM · NASA / ASI",agency:"NASA",accentColor:"#1d4ed8"}),s.add(n),t({spec:$e.get("usos_pmm"),root:n,basePosition:n.position.clone(),explode:{stage1Offset:new v(0,0,4.5),stage2Offset:new v(-5.2,0,-4.5),localOffset:new v(-5.5,0,-2.5),guideParentId:"usos_tranquility"},meshes:je(n),annotationOffset:new v(-2.4,2.2,0)})}{const n=new ve;n.name="usos_cupola",n.position.set(-5.64,-2.24,7);const i=new H(new fe(1.48,1.44,.42,24),e.cupolaFrame);i.position.y=-.21,i.castShadow=!0,n.add(i);const r=new H(new fe(1.42,.92,1.05,6),e.cupolaFrame);r.position.y=-.94,r.castShadow=!0,n.add(r);const o=new H(new fe(.46,.46,.08,24),e.cupolaGlass);o.position.y=-1.48,n.add(o);const a=new H(new Un(.48,.06,10,24),e.trussDarkTitanium);a.rotation.x=Math.PI/2,a.position.y=-1.48,n.add(a);for(let l=0;l<6;l++){const c=l*Math.PI/3+Math.PI/6,h=new ve;h.rotation.y=c,n.add(h);const d=Math.atan2(.5,1.05),f=new Vc;f.moveTo(-.46,.34),f.lineTo(.46,.34),f.lineTo(.32,-.34),f.lineTo(-.32,-.34),f.closePath();const u=new va(f,{depth:.05,bevelEnabled:!1}),g=new H(u,e.cupolaGlass);g.position.set(0,-.92,1.04),g.rotation.x=d,h.add(g);const _=new H(new Ke(.98,.09,.09),e.trussDarkTitanium);_.position.set(0,-.56,1.24),h.add(_);const p=new ve;p.position.set(0,-.54,1.27),p.rotation.x=-Math.PI*.44;const m=new H(new Ke(.84,.66,.05),e.whippleHullLight);m.position.set(0,-.33,.03),m.castShadow=!0,p.add(m),h.add(p)}s.add(n),t({spec:$e.get("usos_cupola"),root:n,basePosition:n.position.clone(),explode:{stage1Offset:new v(0,0,4.5),stage2Offset:new v(-5.2,-4.5,2),localOffset:new v(-5.5,-4.8,4.5),guideParentId:"usos_tranquility"},meshes:je(n),annotationOffset:new v(0,-2,0)})}{const n=new ve;n.name="usos_beam",n.position.set(-5.64,0,11.245);const i=new ve,r=new H(new fe(1.615,1.615,2.1,28),e.beamFabric);r.castShadow=!0,r.receiveShadow=!0,i.add(r);for(const a of[-1,1]){const l=new H(new Ft(1.615,24,14,0,Math.PI*2,a>0?0:Math.PI/2,Math.PI/2),e.beamFabric);l.scale.y=.58,l.position.y=a*1.05,i.add(l)}const o=new H(new fe(1.02,1.08,.45,20),e.dockingRingSteel);o.position.y=-1.85,i.add(o),i.rotation.x=Math.PI/2,n.add(i),sn(n,{radius:1.615,width:1.6,height:.56,cylinderAxis:"z",axialOffset:0,title:"BEAM",subtitle:"EXPANDABLE",agency:"BIGELOW",accentColor:"#475569"}),s.add(n),t({spec:$e.get("usos_beam"),root:n,basePosition:n.position.clone(),explode:{stage1Offset:new v(0,0,4.5),stage2Offset:new v(-5.2,0,7.2),localOffset:new v(-5.5,0,9.8),guideParentId:"usos_tranquility"},meshes:je(n),annotationOffset:new v(0,2,0)})}{const n=new ve;n.name="usos_bishop",n.position.set(-9.895,0,7);const i=new ve,r=new H(new fe(.95,1.005,1,24),e.whippleHullLight);r.position.y=.4,r.castShadow=!0,i.add(r);const o=new H(new Ft(.95,24,14,0,Math.PI*2,0,Math.PI/2),e.mliSilver);o.scale.y=.85,o.position.y=.9,i.add(o);const a=new H(new fe(.28,.34,.22,14),e.goldJointAccent);a.position.y=1.72,i.add(a),i.rotation.z=Math.PI/2,i.position.x=.9,n.add(i),s.add(n),t({spec:$e.get("usos_bishop"),root:n,basePosition:n.position.clone(),explode:{stage1Offset:new v(0,0,4.5),stage2Offset:new v(-9.8,0,2),localOffset:new v(-10.2,0,4.5),guideParentId:"usos_tranquility"},meshes:je(n),annotationOffset:new v(-1,1.4,0)})}{const n=new ve;n.name="lab_columbus",n.position.set(5.675,0,-7.62),n.add(Jt({length:6.87,radius:2.24,axis:"x",hullMat:e.whippleHull,endCapMat:e.whippleHullLight,ringMat:e.dockingRingSteel,addRibs:3}));const i=new H(new Ke(1.1,1.5,2.2),e.mliGold);i.position.set(3.45,-.35,-.45),i.castShadow=!0,n.add(i);for(const r of[1.15,-1.15]){const o=new H(new Ke(.9,.72,.95),e.whippleHullLight);o.position.set(3.3,r,.55),n.add(o)}sn(n,{radius:2.24,width:3.1,height:1.02,cylinderAxis:"x",axialOffset:0,title:"COLUMBUS",subtitle:"ESA · EUROPEAN LAB",agency:"ESA",accentColor:"#003247"}),s.add(n),t({spec:$e.get("lab_columbus"),root:n,basePosition:n.position.clone(),explode:{stage1Offset:new v(3.5,0,-5.5),stage2Offset:new v(5.5,0,-2.5),localOffset:new v(6.8,0,0),yieldFromAssemblies:{usos:new v(0,0,-5.5)},guideParentId:"usos_harmony"},meshes:je(n),annotationOffset:new v(.4,2.8,0)})}{const n=new ve;n.name="lab_kibo_pm",n.position.set(-7.835,0,-7.62),n.add(Jt({length:11.19,radius:2.2,axis:"x",hullMat:e.whippleHullLight,endCapMat:e.whippleHull,ringMat:e.dockingRingSteel,addRibs:4,portFlanges:["posY"]}));const i=new H(new fe(.68,.72,.9,20),e.dockingRingSteel);i.rotation.z=Math.PI/2,i.position.set(-5.65,-.35,0),n.add(i),sn(n,{radius:2.2,width:3.6,height:1.05,cylinderAxis:"x",axialOffset:-.6,title:"KIBO · きぼう",subtitle:"JAXA · JEM-PM",agency:"JAXA",accentColor:"#00479d"}),s.add(n),t({spec:$e.get("lab_kibo_pm"),root:n,basePosition:n.position.clone(),explode:{stage1Offset:new v(-3.5,0,-5.5),stage2Offset:new v(-4.5,0,-2.5),localOffset:new v(-5.8,0,0),yieldFromAssemblies:{usos:new v(0,0,-5.5)},guideParentId:"usos_harmony"},meshes:je(n),annotationOffset:new v(-1,-2.9,0)})}{const n=new ve;n.name="lab_kibo_elm",n.position.set(-6.5,4.3,-7.62),n.add(Jt({length:4.2,radius:2.2,axis:"y",hullMat:e.whippleHullLight,endCapMat:e.whippleHull,ringMat:e.dockingRingSteel,coneLength:.42})),n.add(Zn({radius:2.2,width:2.4,height:.85,cylinderAxis:"y",facingDir:new v(0,0,-1),upDir:new v(0,1,0),title:"ELM-PS",subtitle:"JAXA · KIBO",agency:"JAXA",accentColor:"#00479d"})),n.add(Zn({radius:2.2,width:2.4,height:.85,cylinderAxis:"y",facingDir:new v(0,0,1),upDir:new v(0,1,0),title:"ELM-PS",subtitle:"JAXA · KIBO",agency:"JAXA",accentColor:"#00479d"})),s.add(n),t({spec:$e.get("lab_kibo_elm"),root:n,basePosition:n.position.clone(),explode:{stage1Offset:new v(-3.5,0,-5.5),stage2Offset:new v(-4.5,4.8,-2.5),localOffset:new v(-5.8,4.6,0),yieldFromAssemblies:{usos:new v(0,0,-5.5)},guideParentId:"lab_kibo_pm"},meshes:je(n),annotationOffset:new v(0,2.7,0)})}{const n=new ve;n.name="lab_kibo_ef",n.position.set(-16.23,-.2,-7.62);const i=new H(new Ke(5.5,1.15,4.5),e.whippleHullLight);i.castShadow=!0,i.receiveShadow=!0,n.add(i);const r=new H(new fe(.75,.85,.45,18),e.dockingRingSteel);r.rotation.z=Math.PI/2,r.position.set(2.8,.2,0),n.add(r);const o=[[-1.7,1.1,-1.45,1.2,1.1,e.mliGold],[0,1,-1.5,1.2,.95,e.whippleHull],[1.6,1.15,-1.45,1.1,1.2,e.mliSilver],[-1.7,1.05,1.45,1.2,1,e.whippleHullLight],[.1,1.25,1.45,1.3,1.35,e.mliGold],[1.7,.95,1.45,1,.85,e.mliSilver],[-2.8,.2,-.9,.85,1.1,e.radiatorWhite],[-2.8,.2,.95,.85,1.1,e.mliGold]];for(const[a,l,c,h,d,f]of o){const u=new H(new Ke(h,d,1.1),f);u.position.set(a,l,c),u.castShadow=!0,n.add(u)}s.add(n),t({spec:$e.get("lab_kibo_ef"),root:n,basePosition:n.position.clone(),explode:{stage1Offset:new v(-3.5,0,-5.5),stage2Offset:new v(-10.2,0,-2.5),localOffset:new v(-11.8,0,0),yieldFromAssemblies:{usos:new v(0,0,-5.5)},guideParentId:"lab_kibo_pm"},meshes:je(n),annotationOffset:new v(-1.5,2.2,0)})}{const n=new ve;n.name="lab_kibo_rms",n.position.set(-13.1,1.5,-5.85);const i=[new v(0,0,0),new v(-.3,.7,.3),new v(-4.2,2.5,-.5),new v(-8.4,.8,-1.6),new v(-9.1,.2,-1.8)];n.add(Ss({points:i,boomRadius:.135,mats:e})),n.add(Ss({points:[new v(-9.1,.2,-1.8),new v(-8.5,-.6,-2.4),new v(-7.6,-.9,-2)],boomRadius:.075,mats:e})),s.add(n),t({spec:$e.get("lab_kibo_rms"),root:n,basePosition:n.position.clone(),explode:{stage1Offset:new v(-3.5,0,-5.5),stage2Offset:new v(-7.2,4.2,-1),localOffset:new v(-8.2,4.4,2.2),yieldFromAssemblies:{usos:new v(0,0,-5.5)},guideParentId:"lab_kibo_pm"},meshes:je(n),annotationOffset:new v(-4.5,3.1,-.8)})}}function b_(s,e){const t=new Map(e.map(m=>[m.spec.id,m]));let n=0,i=0;const r={truss_mss:0,power_thermal:0,usos:0,intl_labs:0,ros:0,visiting:0},o={...r},a=e.length,l=new Float32Array(a*2*3),c=new Nt;c.setAttribute("position",new At(l,3));const h=new Ed({color:5688562,dashSize:.75,gapSize:.45,transparent:!0,opacity:.72}),d=new Nc(c,h);d.name="ISS_Explosion_GuideLines",d.frustumCulled=!1,d.visible=!1,s.add(d);let f=!0;const u=new v,g=new v,_=new v,p=()=>{const m=vt.clamp(n/.45,0,1),S=vt.clamp((n-.45)/.55,0,1);let y=n>.004;for(const A of Dn)r[A.id]>.004&&(y=!0);for(const A of e){const R=r[A.spec.assemblyId];if(_.set(0,0,0),n>1e-4&&(_.addScaledVector(A.explode.stage1Offset,m),_.addScaledVector(A.explode.stage2Offset,S)),R>1e-4){const L=R*(1-n*.65);_.addScaledVector(A.explode.localOffset,L)}if(A.explode.yieldFromAssemblies)for(const[L,E]of Object.entries(A.explode.yieldFromAssemblies)){const M=r[L];if(M>1e-4&&E){const I=M*(1-m*.85);_.addScaledVector(E,I)}}A.root.position.copy(A.basePosition).add(_),A.onExplodeUpdate&&A.onExplodeUpdate(m,S,R,r)}if(!y||!f){d.visible=!1;return}s.updateMatrixWorld(!0);let x=0;const T=c.getAttribute("position");for(const A of e){if(!A.root.visible)continue;const R=A.explode.guideParentId;if(!R)continue;const L=t.get(R);if(!L||!L.root.visible||(A.root.getWorldPosition(u),L.root.getWorldPosition(g),u.distanceTo(g)<.25))continue;const M=x*6;l[M]=g.x,l[M+1]=g.y,l[M+2]=g.z,l[M+3]=u.x,l[M+4]=u.y,l[M+5]=u.z,x++}c.setDrawRange(0,x*2),T.needsUpdate=!0,d.computeLineDistances(),d.visible=x>0};return{setGlobalTarget:m=>{i=vt.clamp(m,0,1)},setGlobalInstant:m=>{i=vt.clamp(m,0,1),n=i,p()},getGlobalValue:()=>n,getGlobalTarget:()=>i,setLocalAssemblyTarget:(m,S)=>{o[m]=S?1:0},toggleLocalAssembly:m=>{const S=o[m]<.5;return o[m]=S?1:0,S},isLocalAssemblyExpanded:m=>o[m]>=.5,resetAll:()=>{i=0;for(const m of Dn)o[m.id]=0},update:m=>{const S=1-Math.exp(-7.5*Math.min(m,.1));let y=!1;Math.abs(n-i)>4e-4?(n+=(i-n)*S,y=!0):n!==i&&(n=i,y=!0);for(const x of Dn){const T=o[x.id]-r[x.id];Math.abs(T)>4e-4?(r[x.id]+=T*S,y=!0):r[x.id]!==o[x.id]&&(r[x.id]=o[x.id],y=!0)}(y||d.visible)&&p()},applyNow:p,setGuideLinesVisible:m=>{f=m,m?p():d.visible=!1}}}const w_=1797800,E_=8015376;class A_{selectedId=null;hoveredId=null;activeOverrides=new Map;partMap;suspended=!1;constructor(e){this.partMap=new Map(e.map(t=>[t.spec.id,t]))}setSelected(e){this.selectedId!==e&&(this.selectedId=e,this.suspended||this.rebuild())}setHovered(e){this.hoveredId!==e&&(this.hoveredId=e,this.suspended||this.rebuild())}getSelected(){return this.selectedId}suspendForExport(){this.suspended=!0,this.clearAllOverrides();let e=!1;return()=>{e||(e=!0,this.suspended=!1,this.rebuild())}}clearAllOverrides(){for(const e of this.activeOverrides.values())for(const t of e){t.mesh.material=t.originalMaterial;for(const n of t.clonedMaterials)n.dispose()}this.activeOverrides.clear()}applyTint(e,t,n){const i=this.partMap.get(e);if(!i)return;const r=[];for(const o of i.meshes){const a=o.material,l=[],c=h=>{const d=h.clone();if(l.push(d),"emissive"in d&&d.emissive){const f=d;f.emissive=new He(t),f.emissiveIntensity=n}return d};Array.isArray(a)?o.material=a.map(c):o.material=c(a),r.push({mesh:o,originalMaterial:a,clonedMaterials:l})}this.activeOverrides.set(e,r)}rebuild(){this.clearAllOverrides(),this.hoveredId&&this.hoveredId!==this.selectedId&&this.applyTint(this.hoveredId,E_,.34),this.selectedId&&this.applyTint(this.selectedId,w_,.44)}}const tt={c:null,u:[new v,new v,new v],e:[]},ot={c:null,u:[new v,new v,new v],e:[]},St=[[],[],[]],Ve=[[],[],[]],gt=[],si=new v,ri=new v,oi=new v,Ct=new v,sc=new v,rc=new v,fn=new We,oc=new vi,ir=new ct,ac=new ct,lc=new Ji;class ih{constructor(e=new v,t=new v,n=new We){this.center=e,this.halfSize=t,this.rotation=n}set(e,t,n){return this.center=e,this.halfSize=t,this.rotation=n,this}copy(e){return this.center.copy(e.center),this.halfSize.copy(e.halfSize),this.rotation.copy(e.rotation),this}clone(){return new this.constructor().copy(this)}getSize(e){return e.copy(this.halfSize).multiplyScalar(2)}clampPoint(e,t){const n=this.halfSize;Ct.subVectors(e,this.center),this.rotation.extractBasis(si,ri,oi),t.copy(this.center);const i=vt.clamp(Ct.dot(si),-n.x,n.x);t.add(si.multiplyScalar(i));const r=vt.clamp(Ct.dot(ri),-n.y,n.y);t.add(ri.multiplyScalar(r));const o=vt.clamp(Ct.dot(oi),-n.z,n.z);return t.add(oi.multiplyScalar(o)),t}containsPoint(e){return Ct.subVectors(e,this.center),this.rotation.extractBasis(si,ri,oi),Math.abs(Ct.dot(si))<=this.halfSize.x&&Math.abs(Ct.dot(ri))<=this.halfSize.y&&Math.abs(Ct.dot(oi))<=this.halfSize.z}intersectsBox3(e){return this.intersectsOBB(T_.fromBox3(e))}intersectsSphere(e){return this.clampPoint(e.center,rc),rc.distanceToSquared(e.center)<=e.radius*e.radius}intersectsOBB(e,t=Number.EPSILON){tt.c=this.center,tt.e[0]=this.halfSize.x,tt.e[1]=this.halfSize.y,tt.e[2]=this.halfSize.z,this.rotation.extractBasis(tt.u[0],tt.u[1],tt.u[2]),ot.c=e.center,ot.e[0]=e.halfSize.x,ot.e[1]=e.halfSize.y,ot.e[2]=e.halfSize.z,e.rotation.extractBasis(ot.u[0],ot.u[1],ot.u[2]);for(let r=0;r<3;r++)for(let o=0;o<3;o++)St[r][o]=tt.u[r].dot(ot.u[o]);Ct.subVectors(ot.c,tt.c),gt[0]=Ct.dot(tt.u[0]),gt[1]=Ct.dot(tt.u[1]),gt[2]=Ct.dot(tt.u[2]);for(let r=0;r<3;r++)for(let o=0;o<3;o++)Ve[r][o]=Math.abs(St[r][o])+t;let n,i;for(let r=0;r<3;r++)if(n=tt.e[r],i=ot.e[0]*Ve[r][0]+ot.e[1]*Ve[r][1]+ot.e[2]*Ve[r][2],Math.abs(gt[r])>n+i)return!1;for(let r=0;r<3;r++)if(n=tt.e[0]*Ve[0][r]+tt.e[1]*Ve[1][r]+tt.e[2]*Ve[2][r],i=ot.e[r],Math.abs(gt[0]*St[0][r]+gt[1]*St[1][r]+gt[2]*St[2][r])>n+i)return!1;return n=tt.e[1]*Ve[2][0]+tt.e[2]*Ve[1][0],i=ot.e[1]*Ve[0][2]+ot.e[2]*Ve[0][1],!(Math.abs(gt[2]*St[1][0]-gt[1]*St[2][0])>n+i||(n=tt.e[1]*Ve[2][1]+tt.e[2]*Ve[1][1],i=ot.e[0]*Ve[0][2]+ot.e[2]*Ve[0][0],Math.abs(gt[2]*St[1][1]-gt[1]*St[2][1])>n+i)||(n=tt.e[1]*Ve[2][2]+tt.e[2]*Ve[1][2],i=ot.e[0]*Ve[0][1]+ot.e[1]*Ve[0][0],Math.abs(gt[2]*St[1][2]-gt[1]*St[2][2])>n+i)||(n=tt.e[0]*Ve[2][0]+tt.e[2]*Ve[0][0],i=ot.e[1]*Ve[1][2]+ot.e[2]*Ve[1][1],Math.abs(gt[0]*St[2][0]-gt[2]*St[0][0])>n+i)||(n=tt.e[0]*Ve[2][1]+tt.e[2]*Ve[0][1],i=ot.e[0]*Ve[1][2]+ot.e[2]*Ve[1][0],Math.abs(gt[0]*St[2][1]-gt[2]*St[0][1])>n+i)||(n=tt.e[0]*Ve[2][2]+tt.e[2]*Ve[0][2],i=ot.e[0]*Ve[1][1]+ot.e[1]*Ve[1][0],Math.abs(gt[0]*St[2][2]-gt[2]*St[0][2])>n+i)||(n=tt.e[0]*Ve[1][0]+tt.e[1]*Ve[0][0],i=ot.e[1]*Ve[2][2]+ot.e[2]*Ve[2][1],Math.abs(gt[1]*St[0][0]-gt[0]*St[1][0])>n+i)||(n=tt.e[0]*Ve[1][1]+tt.e[1]*Ve[0][1],i=ot.e[0]*Ve[2][2]+ot.e[2]*Ve[2][0],Math.abs(gt[1]*St[0][1]-gt[0]*St[1][1])>n+i)||(n=tt.e[0]*Ve[1][2]+tt.e[1]*Ve[0][2],i=ot.e[0]*Ve[2][1]+ot.e[1]*Ve[2][0],Math.abs(gt[1]*St[0][2]-gt[0]*St[1][2])>n+i))}intersectsPlane(e){this.rotation.extractBasis(si,ri,oi);const t=this.halfSize.x*Math.abs(e.normal.dot(si))+this.halfSize.y*Math.abs(e.normal.dot(ri))+this.halfSize.z*Math.abs(e.normal.dot(oi)),n=e.normal.dot(this.center)-e.constant;return Math.abs(n)<=t}intersectRay(e,t){return this.getSize(sc),oc.setFromCenterAndSize(Ct.set(0,0,0),sc),ir.setFromMatrix3(this.rotation),ir.setPosition(this.center),ac.copy(ir).invert(),lc.copy(e).applyMatrix4(ac),lc.intersectBox(oc,t)?t.applyMatrix4(ir):null}intersectsRay(e){return this.intersectRay(e,Ct)!==null}fromBox3(e){return e.getCenter(this.center),e.getSize(this.halfSize).multiplyScalar(.5),this.rotation.identity(),this}equals(e){return e.center.equals(this.center)&&e.halfSize.equals(this.halfSize)&&e.rotation.equals(this.rotation)}applyMatrix4(e){const t=e.elements;let n=Ct.set(t[0],t[1],t[2]).length();const i=Ct.set(t[4],t[5],t[6]).length(),r=Ct.set(t[8],t[9],t[10]).length();e.determinant()<0&&(n=-n),fn.setFromMatrix4(e);const a=1/n,l=1/i,c=1/r;return fn.elements[0]*=a,fn.elements[1]*=a,fn.elements[2]*=a,fn.elements[3]*=l,fn.elements[4]*=l,fn.elements[5]*=l,fn.elements[6]*=c,fn.elements[7]*=c,fn.elements[8]*=c,this.rotation.multiply(fn),this.halfSize.x*=n,this.halfSize.y*=i,this.halfSize.z*=r,Ct.setFromMatrixPosition(e),this.center.add(Ct),this}}const T_=new ih;function R_(s){let e=s;for(;e;){if(!e.visible)return!1;e=e.parent}return!0}function P_(s){const e=s.geometry;e.boundingBox||e.computeBoundingBox();const t=new ih;return t.fromBox3(e.boundingBox),t.applyMatrix4(s.matrixWorld),t}function C_(s,e,t){let n=0,i=0,r=!1,o=vt.degToRad(39);const a=vt.degToRad(34),l=u=>{const g=Math.sin(a),_=Math.cos(a),p=Math.sin(u)*_,m=-Math.cos(u)*_;return new v(g,p,m).normalize()},c=(u,g)=>{n=u,i=g,e.portSarjPivot.rotation.x=u,e.stbdSarjPivot.rotation.x=u;for(const p of e.bgaPivots)p.rotation.y=g;const _=Math.sin(u)*vt.degToRad(24);for(const p of e.eatcsPortPivots)p.rotation.z=_;for(const p of e.eatcsStbdPivots)p.rotation.z=-_},h=u=>{const g=u.clone().normalize(),_=Math.asin(vt.clamp(g.x,-.96,.96)),p=Math.atan2(-g.y,g.z);return c(p,_),{alphaRad:p,betaRad:_}};h(l(o));const d=u=>{s.updateMatrixWorld(!0);const g=t.filter(R=>R_(R.mesh)),_=g.map(R=>({entry:R,obb:P_(R.mesh)})),p=[];let m=0;const S=Math.round(vt.radToDeg(n)),y=Math.round(vt.radToDeg(i)),x=u?.explode??0,T=u?.configMode??"normal";for(let R=0;R<_.length;R++)for(let L=R+1;L<_.length;L++){const E=_[R],M=_[L],I=E.entry.kind!=="radiator"&&E.entry.kind!=="truss_core",V=M.entry.kind!=="radiator"&&M.entry.kind!=="truss_core";!I&&!V||(m++,E.obb.intersectsOBB(M.obb,-1e-4)&&p.push({a:E.entry.id,b:M.entry.id,alphaDeg:S,betaDeg:y,explode:x,configMode:T}))}return{checkedPanels:g.filter(R=>R.kind!=="radiator"&&R.kind!=="truss_core").length,checkedPairs:m,overlaps:p}};return{setAngles:c,trackSunVector:h,getAnglesDeg:()=>({alphaDeg:Math.round((vt.radToDeg(n)%360+360)%360),betaDeg:Math.round(vt.radToDeg(i))}),update:(u,g)=>{if(!r)return;o=(o+u*.32)%(Math.PI*2);const _=l(o);h(_),g(_)},setAutoTrack:u=>{r=u},isAutoTrack:()=>r,setManualOrbitalPhaseDeg:(u,g)=>{o=vt.degToRad(u);const _=l(o);h(_),g(_)},getOrbitalPhaseDeg:()=>Math.round((vt.radToDeg(o)%360+360)%360),auditSolarClearances:d,auditSolarClearancesFullCycle:u=>{const g=n,_=i,p=u.getExplode(),m=u.getConfigMode(),S=[];let y=0,x=0;const T=["normal","full"],A=[0,.45,1],R=[0,30,60,90,120,150,180,210,240,270,300,330],L=[-45,0,45];try{for(const E of T){u.setConfigMode(E);for(const M of A){u.setInstantExplode(M);for(const I of R)for(const V of L){c(vt.degToRad(I),vt.degToRad(V));const N=d({explode:M,configMode:E});y++,x+=N.checkedPairs,N.overlaps.length>0&&S.push(...N.overlaps)}}}}finally{u.setConfigMode(m),u.setInstantExplode(p),c(g,_),s.updateMatrixWorld(!0)}return{totalStatesTested:y,totalPairsChecked:x,overlaps:S}}}}const L_=`
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,I_=`
  uniform vec3 uSunDir;
  uniform vec3 uGlowColor;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  void main() {
    float ndotv = clamp(dot(vNormalWorld, vViewDir), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 3.4);
    float sunFactor = smoothstep(-0.35, 0.55, dot(vNormalWorld, normalize(uSunDir)));
    float intensity = fresnel * (0.28 + 0.95 * sunFactor);
    vec3 col = mix(vec3(0.12, 0.45, 0.92), uGlowColor, fresnel);
    gl_FragColor = vec4(col * intensity * 1.35, clamp(intensity, 0.0, 0.95));
  }
`;function D_(s){const e=new ia(s),t=new mr;t.background=new He(857378);const n=new ds({color:16777215}),i=new ds({color:9226495}),r=new ds({color:16766875}),o=new H(new di(18,18),n);o.position.set(0,12,0),o.rotation.x=Math.PI/2,t.add(o);const a=new H(new di(16,10),i);a.position.set(-14,-4,6),a.lookAt(0,0,0),t.add(a);const l=new H(new di(14,10),r);l.position.set(14,5,-10),l.lookAt(0,0,0),t.add(l);const c=e.fromScene(t,.04);return e.dispose(),c.texture}function O_(s,e){const t=new ve;t.name="LEO_Orbital_Environment",s.add(t);const n=new ve;n.name="Engineering_Studio_Environment",n.visible=!1,s.add(n);const i=D_(e);s.environment=i,s.environmentIntensity=.62;const r=new os(16774630,3.1);r.position.set(120,108,-138),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.near=10,r.shadow.camera.far=360;const o=72;r.shadow.camera.left=-o,r.shadow.camera.right=o,r.shadow.camera.top=o,r.shadow.camera.bottom=-o,r.shadow.bias=-5e-4,r.shadow.normalBias=.06,t.add(r);const a=new os(4954856,1.05);a.position.set(0,-140,12),t.add(a);const l=new hl(7176867,3899079,.56);t.add(l);const c=3800,h=new v(0,-4055,340),{earthMap:d,earthRoughness:f,cloudMap:u}=__(),g=new H(new Ft(c,96,64),new pt({map:d,roughnessMap:f,roughness:.72,metalness:.06}));g.position.copy(h),g.rotation.set(.28,-1.1,.14),t.add(g);const _=new H(new Ft(c+8,96,64),new pt({map:u,transparent:!0,opacity:.78,depthWrite:!1,roughness:.92,metalness:0}));_.position.copy(h),_.rotation.set(.28,-.9,.14),t.add(_);const p={uSunDir:{value:r.position.clone().normalize()},uGlowColor:{value:new He(6210815)}},m=new H(new Ft(c+34,96,64),new Nn({vertexShader:L_,fragmentShader:I_,uniforms:p,transparent:!0,blending:fo,depthWrite:!1,side:yn}));m.position.copy(h),t.add(m);const S=3600,y=new Float32Array(S*3),x=new Float32Array(S*3);let T=4219;const A=()=>(T=T*16807%2147483647,(T-1)/2147483646);for(let B=0;B<S;B++){const q=A(),Z=A(),ue=q*Math.PI*2,te=Math.acos(2*Z-1),Se=1800+A()*800;y[B*3]=Se*Math.sin(te)*Math.cos(ue),y[B*3+1]=Se*Math.cos(te),y[B*3+2]=Se*Math.sin(te)*Math.sin(ue);const Oe=A(),ze=.55+A()*.45;Oe<.25?(x[B*3]=ze*.78,x[B*3+1]=ze*.88,x[B*3+2]=ze):Oe>.82?(x[B*3]=ze,x[B*3+1]=ze*.9,x[B*3+2]=ze*.72):(x[B*3]=ze,x[B*3+1]=ze,x[B*3+2]=ze)}const R=new Nt;R.setAttribute("position",new At(y,3)),R.setAttribute("color",new At(x,3));const L=new Vu(R,new Uc({size:2.4,vertexColors:!0,transparent:!0,opacity:.92,sizeAttenuation:!1}));t.add(L);const E=new os(16777215,2);E.position.set(65,85,-75),E.castShadow=!0,E.shadow.mapSize.set(2048,2048),E.shadow.camera.left=-o,E.shadow.camera.right=o,E.shadow.camera.top=o,E.shadow.camera.bottom=-o,n.add(E);const M=new os(12770552,1.15);M.position.set(-70,-35,65),n.add(M);const I=new os(16771010,.85);I.position.set(10,40,95),n.add(I);const V=new hl(14477560,2503236,.78);n.add(V);const N=new zd(160,32,3900150,1977666);N.position.y=-34,N.material.transparent=!0,N.material.opacity=.42,n.add(N);const z=B=>{const q=B==="orbital";t.visible=q,n.visible=!q,s.background=new He(q?198156:857120),s.environmentIntensity=q?.56:.95},W=B=>{const q=B.clone().normalize();r.position.copy(q).multiplyScalar(220),p.uSunDir.value.copy(q)};return z("orbital"),{envGroup:t,studioGroup:n,sunLight:r,setMode:z,setSunDirection:W,update:B=>{t.visible&&(g.rotation.x-=B*.0042,_.rotation.x-=B*.0051,_.rotation.y+=B*.0014)}}}function co(s,e){return!(s.right<=e.left||s.left>=e.right||s.bottom<=e.top||s.top>=e.bottom)}class N_{container;items=[];enabled=!0;selectedId=null;isolatedId=null;tmpPos=new v;tmpProj=new v;constructor(e,t,n){this.container=e,this.container.innerHTML="";for(const i of t){const r=document.createElement("button");r.type="button",r.className="iss-annotation-pill",r.dataset.annotation="true",r.dataset.partId=i.spec.id,r.dataset.visible="false";const o=i.spec.nameZh.replace(/（.*?）/g,"");r.innerHTML=`<span class="ann-dot"></span><span class="ann-title">${o}</span><span class="ann-code">${i.spec.code}</span>`,r.addEventListener("click",a=>{a.stopPropagation(),n(i.spec.id)}),this.container.appendChild(r),this.items.push({part:i,el:r,priority:i.spec.annotationPriority??(i.spec.featuredAnnotation?80:30)})}}setEnabled(e){if(this.enabled=e,!e)for(const t of this.items)this.hideItem(t)}isEnabled(){return this.enabled}setFocusState(e,t){this.selectedId=e,this.isolatedId=t}hideItem(e){e.el.dataset.visible="false",e.el.style.opacity="0",e.el.style.visibility="hidden",e.el.style.pointerEvents="none"}update(e,t){if(!this.enabled)return;const n=window.innerWidth,i=window.innerHeight,r=6,o=6,a=8,l=document.querySelectorAll("[data-hud-obstacle]"),c=[];for(const f of l){const u=window.getComputedStyle(f);if(u.display==="none"||u.visibility==="hidden"||Number(u.opacity)===0)continue;const g=f.getBoundingClientRect();g.width<=0||g.height<=0||c.push({left:g.left-o,right:g.right+o,top:g.top-o,bottom:g.bottom+o})}const h=[];for(const f of this.items){const u=f.part.spec.id,g=u===this.selectedId,_=u===this.isolatedId;if(!f.part.root.visible){this.hideItem(f);continue}if(this.isolatedId&&!_){this.hideItem(f);continue}if(!(g||_||!!f.part.spec.featuredAnnotation||t>.35)){this.hideItem(f);continue}const m=_?1e3:g?500:f.priority;h.push({item:f,effPriority:m})}h.sort((f,u)=>u.effPriority-f.effPriority);const d=[];for(const{item:f}of h){const u=f.part.spec.id===this.selectedId;if(f.el.classList.toggle("is-selected",u),this.tmpPos.copy(f.part.annotationOffset),f.part.root.localToWorld(this.tmpPos),this.tmpProj.copy(this.tmpPos).project(e),this.tmpProj.z<-1||this.tmpProj.z>1){this.hideItem(f);continue}const g=(this.tmpProj.x*.5+.5)*n,_=(-this.tmpProj.y*.5+.5)*i,p=f.el.offsetWidth,m=f.el.offsetHeight;if(p<=0||m<=0){this.hideItem(f);continue}const S=g-p/2,y=_-m/2,x={left:S,right:S+p,top:y,bottom:y+m};if(x.left<r||x.right>n-r||x.top<r||x.bottom>i-r){this.hideItem(f);continue}let T=!1;for(const A of c)if(co(x,A)){T=!0;break}if(T){this.hideItem(f);continue}for(const A of d)if(co(x,A)){T=!0;break}if(T){this.hideItem(f);continue}f.el.style.transform=`translate3d(${Math.round(S)}px, ${Math.round(y)}px, 0)`,f.el.style.opacity="1",f.el.style.visibility="visible",f.el.style.pointerEvents="auto",f.el.dataset.visible="true",d.push({left:x.left-a,right:x.right+a,top:x.top-a,bottom:x.bottom+a})}}auditCollisions(){const e=Array.from(document.querySelectorAll('[data-annotation="true"][data-visible="true"]')),t=Array.from(document.querySelectorAll("[data-hud-obstacle]")).filter(i=>{const r=window.getComputedStyle(i),o=i.getBoundingClientRect();return r.display!=="none"&&r.visibility!=="hidden"&&Number(r.opacity)>0&&o.width>0&&o.height>0}),n=[];for(const i of e){const r=i.getBoundingClientRect();for(const o of t){const a=o.getBoundingClientRect();co(r,a)&&n.push({annotationId:i.dataset.partId??"unknown",obstacleId:o.dataset.hudObstacle??o.id??o.className})}}return{visibleAnnotations:e.length,hudObstacles:t.length,collisionCount:n.length,collisions:n}}}function U_(s){switch(s){case"NASA":return"#2563eb";case"ESA":return"#0ea5e9";case"JAXA":return"#3b82f6";case"CSA":return"#ef4444";case"ROSCOSMOS":return"#e11d48";case"SPACEX":return"#38bdf8";case"NG":return"#6366f1";case"BIGELOW":return"#a855f7";case"NANORACKS":return"#14b8a6"}}function F_(s){switch(s){case"NASA":return`<svg viewBox="0 0 40 40" class="agency-svg" aria-label="NASA">
        <circle cx="20" cy="20" r="18" fill="#0b3d91" stroke="#60a5fa" stroke-width="1.4"/>
        <ellipse cx="20" cy="20" rx="15" ry="5.5" transform="rotate(-22 20 20)" fill="none" stroke="#ffffff" stroke-width="1.3" opacity="0.9"/>
        <path d="M9 28 L21 10 L31 25" fill="none" stroke="#fc3d21" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="20" y="23.5" text-anchor="middle" fill="#fff" font-size="9.2" font-weight="800" font-family="sans-serif">NASA</text>
      </svg>`;case"ESA":return`<svg viewBox="0 0 40 40" class="agency-svg" aria-label="ESA">
        <circle cx="20" cy="20" r="18" fill="#003247" stroke="#38bdf8" stroke-width="1.4"/>
        <circle cx="29" cy="11" r="2.2" fill="#38bdf8"/>
        <text x="20" y="24" text-anchor="middle" fill="#fff" font-size="13" font-weight="700" font-family="sans-serif">esa</text>
      </svg>`;case"JAXA":return`<svg viewBox="0 0 40 40" class="agency-svg" aria-label="JAXA">
        <circle cx="20" cy="20" r="18" fill="#00479d" stroke="#60a5fa" stroke-width="1.4"/>
        <circle cx="25" cy="12" r="4" fill="#ef4444"/>
        <text x="20" y="25.5" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="800" font-family="sans-serif">JAXA</text>
      </svg>`;case"CSA":return`<svg viewBox="0 0 40 40" class="agency-svg" aria-label="CSA">
        <circle cx="20" cy="20" r="18" fill="#b91c1c" stroke="#fca5a5" stroke-width="1.4"/>
        <text x="20" y="24" text-anchor="middle" fill="#fff" font-size="11" font-weight="800" font-family="sans-serif">CSA</text>
      </svg>`;case"ROSCOSMOS":return`<svg viewBox="0 0 40 40" class="agency-svg" aria-label="Roscosmos">
        <circle cx="20" cy="20" r="18" fill="#0f172a" stroke="#3b82f6" stroke-width="1.8"/>
        <polygon points="20,7 30,29 20,23 10,29" fill="#ef4444"/>
      </svg>`;case"SPACEX":return`<svg viewBox="0 0 40 40" class="agency-svg" aria-label="SpaceX">
        <circle cx="20" cy="20" r="18" fill="#090d16" stroke="#38bdf8" stroke-width="1.4"/>
        <path d="M12 28 L27 12 M13 13 L25 27" stroke="#f8fafc" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M21 15 Q29 10 34 10" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
      </svg>`;case"NG":return`<svg viewBox="0 0 40 40" class="agency-svg" aria-label="Northrop Grumman">
        <circle cx="20" cy="20" r="18" fill="#172554" stroke="#818cf8" stroke-width="1.4"/>
        <text x="20" y="24" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800" font-family="sans-serif">NG</text>
      </svg>`;default:return`<svg viewBox="0 0 40 40" class="agency-svg" aria-label="${s}">
        <circle cx="20" cy="20" r="18" fill="#1e293b" stroke="#2dd4bf" stroke-width="1.4"/>
        <text x="20" y="23.5" text-anchor="middle" fill="#e2e8f0" font-size="9" font-weight="800" font-family="sans-serif">${s.slice(0,4)}</text>
      </svg>`}}class B_{root;parts;callbacks;leftCollapsed=!1;rightCollapsed=!1;searchQuery="";openGroups=new Set(Dn.map(e=>e.id));lastState;explodeSlider;explodeValEl;explodeStageEl;sunReadoutEl;sunPhaseSlider;toastEl;toastTimer=null;constructor(e,t,n){this.root=e,this.parts=t,this.callbacks=n,this.mountBaseShell()}mountBaseShell(){this.root.innerHTML=`
      <!-- Top Telemetry & Mode Bar -->
      <header class="hud-topbar" data-hud-obstacle="topbar">
        <div class="topbar-brand">
          <div class="brand-emblem" aria-hidden="true">ISS</div>
          <div class="brand-text">
            <h1>国际空间站 <span>1:1 数字孪生</span></h1>
            <p class="telemetry-strip">
              <span>LEO 408 km</span><i>·</i>
              <span>翼展 108.9 m</span><i>·</i>
              <span id="hud-active-count">43 / 45 分件</span>
            </p>
          </div>
        </div>

        <div class="topbar-controls">
          <div class="segmented-group" role="group" aria-label="构型切换">
            <button type="button" class="seg-btn" id="btn-cfg-normal">常态在轨</button>
            <button type="button" class="seg-btn" id="btn-cfg-full">满载轮换</button>
          </div>

          <div class="segmented-group" role="group" aria-label="光效切换">
            <button type="button" class="seg-btn" id="btn-light-orbital">近地轨道</button>
            <button type="button" class="seg-btn" id="btn-light-studio">工程棚光</button>
          </div>

          <button type="button" class="hud-chip-btn" id="btn-sun-track" title="开启/暂停 SARJ 与 BGA 轨道追日演示">
            <span class="chip-dot"></span>追日演示
          </button>
          <button type="button" class="hud-chip-btn" id="btn-toggle-ann" title="显示或隐藏 3D 空间中文标注">
            空间标注
          </button>
          <button type="button" class="hud-chip-btn" id="btn-reset-cam" title="复位至默认全景视角">
            复位视角
          </button>
          <button type="button" class="hud-primary-btn" id="btn-export-full">
            导出完整 .GLB
          </button>
        </div>
      </header>

      <!-- Floating Isolation Banner -->
      <div class="isolation-banner" id="isolation-banner" data-hud-obstacle="isolation-banner" style="display: none;">
        <span class="iso-dot"></span>
        <span id="isolation-banner-text">正在独立隔离查看分件</span>
        <button type="button" class="iso-exit-btn" id="btn-exit-isolation">退出隔离 (Esc)</button>
      </div>

      <!-- Left Collapsible Assembly Directory Tree -->
      <aside class="hud-sidebar hud-left" id="hud-left-panel" data-hud-obstacle="left-sidebar">
        <div class="panel-header">
          <div class="panel-title-wrap">
            <span class="panel-eyebrow">ASSEMBLY TREE</span>
            <h2>六大总成分件目录</h2>
          </div>
          <button type="button" class="icon-collapse-btn" id="btn-collapse-left" title="折叠左侧目录">‹</button>
        </div>
        <div class="tree-search-wrap">
          <input type="search" id="tree-search-input" placeholder="检索舱段、桁架、机械臂或飞船..." autocomplete="off" />
        </div>
        <div class="tree-scroll" id="tree-list-container"></div>
      </aside>
      <button type="button" class="collapsed-pill collapsed-left" id="pill-expand-left" data-hud-obstacle="left-pill" style="display:none;">
        <span>分件目录</span> ›
      </button>

      <!-- Right Collapsible Technical Dossier Panel -->
      <aside class="hud-sidebar hud-right" id="hud-right-panel" data-hud-obstacle="right-sidebar">
        <div class="panel-header">
          <div class="panel-title-wrap">
            <span class="panel-eyebrow">TECHNICAL DOSSIER</span>
            <h2>分件技术档案</h2>
          </div>
          <button type="button" class="icon-collapse-btn" id="btn-collapse-right" title="折叠右侧档案">›</button>
        </div>
        <div class="dossier-scroll" id="dossier-content"></div>
      </aside>
      <button type="button" class="collapsed-pill collapsed-right" id="pill-expand-right" data-hud-obstacle="right-pill" style="display:none;">
        ‹ <span>技术档案</span>
      </button>

      <!-- Bottom Explosion & Kinematics Control Dock -->
      <section class="hud-bottom-dock" data-hud-obstacle="bottom-dock">
        <div class="dock-left-presets">
          <button type="button" class="preset-btn" id="btn-exp-0" data-exp="0">组装 0%</button>
          <button type="button" class="preset-btn" id="btn-exp-45" data-exp="45">总成分离 45%</button>
          <button type="button" class="preset-btn" id="btn-exp-100" data-exp="100">精密拆解 100%</button>
        </div>

        <div class="dock-slider-zone">
          <div class="slider-meta">
            <span id="hud-explode-stage">组装态 · 严丝合缝</span>
            <span class="mono-val"><strong id="hud-explode-val">0%</strong> <small>(Space 切换)</small></span>
          </div>
          <input type="range" id="hud-explode-slider" min="0" max="100" step="1" value="0" />
          <div class="slider-ticks">
            <span>0% 组装</span>
            <span>45% 大总成脱离</span>
            <span>100% 全分件拆解</span>
          </div>
        </div>

        <div class="dock-kinematics">
          <div class="kin-header">
            <span>追日角</span>
            <span id="hud-sun-readout" class="mono-val">α 219° · β +34°</span>
          </div>
          <input type="range" id="hud-sun-slider" min="0" max="360" step="1" value="39" title="手动微调太阳轨道相位角" />
        </div>
      </section>

      <!-- Status Toast -->
      <div class="hud-toast" id="hud-toast" data-hud-obstacle="toast" role="status" aria-live="polite"></div>
    `,this.explodeSlider=document.getElementById("hud-explode-slider"),this.explodeValEl=document.getElementById("hud-explode-val"),this.explodeStageEl=document.getElementById("hud-explode-stage"),this.sunReadoutEl=document.getElementById("hud-sun-readout"),this.sunPhaseSlider=document.getElementById("hud-sun-slider"),this.toastEl=document.getElementById("hud-toast"),this.bindStaticEvents()}bindStaticEvents(){document.getElementById("btn-cfg-normal").addEventListener("click",()=>this.callbacks.onSetConfigMode("normal")),document.getElementById("btn-cfg-full").addEventListener("click",()=>this.callbacks.onSetConfigMode("full")),document.getElementById("btn-light-orbital").addEventListener("click",()=>this.callbacks.onSetLightingMode("orbital")),document.getElementById("btn-light-studio").addEventListener("click",()=>this.callbacks.onSetLightingMode("studio")),document.getElementById("btn-sun-track").addEventListener("click",()=>this.callbacks.onToggleAutoSunTrack()),document.getElementById("btn-toggle-ann").addEventListener("click",()=>this.callbacks.onToggleAnnotations()),document.getElementById("btn-reset-cam").addEventListener("click",()=>this.callbacks.onResetCamera()),document.getElementById("btn-export-full").addEventListener("click",()=>{this.callbacks.onExportFullGlb()}),document.getElementById("btn-exit-isolation").addEventListener("click",()=>this.callbacks.onExitIsolation());const e=document.getElementById("hud-left-panel"),t=document.getElementById("pill-expand-left"),n=document.getElementById("hud-right-panel"),i=document.getElementById("pill-expand-right"),r=()=>{e.style.display=this.leftCollapsed?"none":"flex",t.style.display=this.leftCollapsed?"flex":"none",n.style.display=this.rightCollapsed?"none":"flex",i.style.display=this.rightCollapsed?"flex":"none"};document.getElementById("btn-collapse-left").addEventListener("click",()=>{this.leftCollapsed=!0,r()}),t.addEventListener("click",()=>{this.leftCollapsed=!1,r()}),document.getElementById("btn-collapse-right").addEventListener("click",()=>{this.rightCollapsed=!0,r()}),i.addEventListener("click",()=>{this.rightCollapsed=!1,r()});const o=document.getElementById("tree-search-input");o.addEventListener("input",()=>{this.searchQuery=o.value.trim().toLowerCase(),this.lastState&&this.renderDirectoryTree(this.lastState)}),document.getElementById("btn-exp-0").addEventListener("click",()=>this.callbacks.onResetAssembly()),document.getElementById("btn-exp-45").addEventListener("click",()=>this.callbacks.onSetGlobalExplode(.45)),document.getElementById("btn-exp-100").addEventListener("click",()=>this.callbacks.onSetGlobalExplode(1)),this.explodeSlider.addEventListener("input",()=>{this.callbacks.onSetGlobalExplode(Number(this.explodeSlider.value)/100)}),this.sunPhaseSlider.addEventListener("input",()=>{this.callbacks.onManualSunPhase(Number(this.sunPhaseSlider.value))})}showToast(e,t="info"){this.toastEl.textContent=e,this.toastEl.dataset.tone=t,this.toastEl.classList.add("is-visible"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("is-visible")},3200)}setPanelsCollapsed(e,t){this.leftCollapsed=e,this.rightCollapsed=t,document.getElementById("hud-left-panel").style.display=e?"none":"flex",document.getElementById("pill-expand-left").style.display=e?"flex":"none",document.getElementById("hud-right-panel").style.display=t?"none":"flex",document.getElementById("pill-expand-right").style.display=t?"flex":"none"}updateLiveTelemetry(e,t,n,i,r){const o=Math.round(e);this.explodeValEl.textContent=`${o}%`,document.activeElement!==this.explodeSlider&&(this.explodeSlider.value=String(o)),o===0&&!r?this.explodeStageEl.textContent="组装态 · 1:1 严丝合缝":o===0&&r?this.explodeStageEl.textContent="局部总成展开中（邻近飞船已自动让位）":o<=45?this.explodeStageEl.textContent="一级拆解 · 大总成 / 桁架 / 飞船沿对接轴脱离":this.explodeStageEl.textContent="二级拆解 · 全分件精密分离";const a=n>=0?`+${n}°`:`${n}°`;this.sunReadoutEl.textContent=`α ${t}° · β ${a}`,document.activeElement!==this.sunPhaseSlider&&(this.sunPhaseSlider.value=String(i)),document.getElementById("btn-exp-0").classList.toggle("is-active",o===0&&!r),document.getElementById("btn-exp-45").classList.toggle("is-active",o>=42&&o<=48),document.getElementById("btn-exp-100").classList.toggle("is-active",o>=98)}syncState(e){this.lastState=e,document.getElementById("btn-cfg-normal").classList.toggle("is-active",e.configMode==="normal"),document.getElementById("btn-cfg-full").classList.toggle("is-active",e.configMode==="full"),document.getElementById("btn-light-orbital").classList.toggle("is-active",e.lightingMode==="orbital"),document.getElementById("btn-light-studio").classList.toggle("is-active",e.lightingMode==="studio"),document.getElementById("btn-sun-track").classList.toggle("is-active",e.autoSunTrack),document.getElementById("btn-toggle-ann").classList.toggle("is-active",e.annotationsEnabled);const t=this.parts.filter(r=>e.configMode==="full"||!r.spec.rotationOnly);document.getElementById("hud-active-count").textContent=`${t.length} / ${this.parts.length} 独立分件`;const n=document.getElementById("isolation-banner");if(e.isolatedId){const r=this.parts.find(o=>o.spec.id===e.isolatedId);document.getElementById("isolation-banner-text").textContent=`独立隔离检视：${r?.spec.nameZh??e.isolatedId}`,n.style.display="flex"}else n.style.display="none";this.renderDirectoryTree(e),this.renderDossierPanel(e);const i=Object.values(e.localExpanded).some(Boolean);this.updateLiveTelemetry(e.explodePercent,e.alphaDeg,e.betaDeg,e.sunPhaseDeg,i)}renderDirectoryTree(e){const t=document.getElementById("tree-list-container");t.innerHTML="";const n=this.searchQuery;for(const i of Dn){const r=this.parts.filter(h=>h.spec.assemblyId!==i.id||e.configMode==="normal"&&h.spec.rotationOnly?!1:n?h.spec.nameZh.toLowerCase().includes(n)||h.spec.nameEn.toLowerCase().includes(n)||h.spec.code.toLowerCase().includes(n)||h.spec.agency.toLowerCase().includes(n):!0);if(n&&r.length===0)continue;const o=!!n||this.openGroups.has(i.id),a=e.localExpanded[i.id],l=document.createElement("div");l.className="tree-group",l.dataset.assemblyId=i.id;const c=document.createElement("div");if(c.className="tree-group-header",c.innerHTML=`
        <button type="button" class="group-toggle-btn" aria-expanded="${o}">
          <span class="group-caret">${o?"▾":"▸"}</span>
          <span class="group-accent" style="background:${i.accentColor}"></span>
          <span class="group-name">${i.shortNameZh}</span>
          <span class="group-count">${r.length}</span>
        </button>
        <button type="button" class="group-local-exp-btn ${a?"is-expanded":""}" data-local-group="${i.id}" title="局部展开或收拢该总成（邻近飞船自动平滑让位）">
          ${a?"收拢":"局部展开"}
        </button>
      `,c.querySelector(".group-toggle-btn").addEventListener("click",()=>{this.openGroups.has(i.id)?this.openGroups.delete(i.id):this.openGroups.add(i.id),this.renderDirectoryTree(e)}),c.querySelector(".group-local-exp-btn").addEventListener("click",h=>{h.stopPropagation(),this.callbacks.onToggleLocalAssembly(i.id)}),l.appendChild(c),o){const h=document.createElement("div");h.className="tree-items";for(const d of r){const f=e.selectedId===d.spec.id,u=e.isolatedId===d.spec.id,g=e.userHiddenIds.has(d.spec.id),_=document.createElement("div");_.className=`tree-item ${f?"is-selected":""} ${g?"is-hidden":""}`,_.dataset.partId=d.spec.id,_.innerHTML=`
            <button type="button" class="item-main-btn">
              <span class="agency-dot" style="background:${U_(d.spec.agency)}"></span>
              <span class="item-label">
                <strong>${d.spec.nameZh}</strong>
                <small>${d.spec.code}${d.spec.rotationOnly?" · 轮换态":""}</small>
              </span>
            </button>
            <div class="item-actions">
              <button type="button" class="mini-action-btn ${u?"is-active":""}" data-act="isolate" title="单件孤立查看">孤</button>
              <button type="button" class="mini-action-btn ${g?"is-muted":""}" data-act="vis" title="${g?"显示此件":"隐藏此件"}">${g?"隐":"显"}</button>
            </div>
          `,_.querySelector(".item-main-btn").addEventListener("click",()=>{this.callbacks.onSelectPart(d.spec.id,!0)}),_.querySelector('[data-act="isolate"]').addEventListener("click",p=>{p.stopPropagation(),this.callbacks.onToggleIsolatePart(d.spec.id)}),_.querySelector('[data-act="vis"]').addEventListener("click",p=>{p.stopPropagation(),this.callbacks.onTogglePartVisibility(d.spec.id)}),h.appendChild(_)}l.appendChild(h)}t.appendChild(l)}}renderDossierPanel(e){const t=document.getElementById("dossier-content"),n=this.parts.find(l=>l.spec.id===e.selectedId)??this.parts.find(l=>l.spec.id==="usos_destiny"),i=k0.get(n.spec.assemblyId),r=e.isolatedId===n.spec.id,o=e.userHiddenIds.has(n.spec.id),a=e.localExpanded[n.spec.assemblyId];t.innerHTML=`
      <div class="dossier-hero">
        <div class="dossier-badge-row">
          ${F_(n.spec.agency)}
          <div class="dossier-title-block">
            <div class="dossier-code-line">
              <span class="code-tag">${n.spec.code}</span>
              <span class="year-tag">${n.spec.launchYear}</span>
            </div>
            <h3>${n.spec.nameZh}</h3>
            <p class="en-sub">${n.spec.nameEn}</p>
          </div>
        </div>
        <div class="dossier-agency-bar">
          <span>${n.spec.agencyLabelZh}</span>
          <span class="assembly-chip" style="border-color:${i.accentColor}55; color:${i.accentColor}">${i.shortNameZh}</span>
        </div>
      </div>

      <div class="dossier-metrics">
        <div class="metric-card">
          <label>官方米制尺寸</label>
          <strong>${n.spec.dimensions}</strong>
        </div>
        <div class="metric-card">
          <label>在轨 / 干重质量</label>
          <strong>${n.spec.mass}</strong>
        </div>
        <div class="metric-card metric-wide">
          <label>${n.spec.volumeOrPowerLabel}</label>
          <strong>${n.spec.volumeOrPower}</strong>
        </div>
      </div>

      <div class="dossier-section">
        <h4>核心功能与结构科普</h4>
        <p class="dossier-summary">${n.spec.summaryZh}</p>
      </div>

      <div class="dossier-section">
        <h4>关键工程亮点</h4>
        <ul class="dossier-highlights">
          ${n.spec.highlightsZh.map(l=>`<li>${l}</li>`).join("")}
        </ul>
      </div>

      <div class="dossier-actions">
        <button type="button" class="act-btn ${r?"is-primary":""}" id="dossier-btn-isolate">
          ${r?"退出独立隔离 (Esc)":"独立隔离查看 (Esc)"}
        </button>
        <button type="button" class="act-btn" id="dossier-btn-focus">拉近聚焦</button>
        <button type="button" class="act-btn ${a?"is-amber":""}" id="dossier-btn-local">
          ${a?"收拢所属模块":"局部展开所属模块"}
        </button>
        <button type="button" class="act-btn" id="dossier-btn-vis">
          ${o?"显示此分件":"隐藏此分件"}
        </button>
        <button type="button" class="act-btn act-export-part" id="dossier-btn-export">
          导出此件 .GLB
        </button>
      </div>
    `,document.getElementById("dossier-btn-isolate").addEventListener("click",()=>this.callbacks.onToggleIsolatePart(n.spec.id)),document.getElementById("dossier-btn-focus").addEventListener("click",()=>this.callbacks.onFocusPart(n.spec.id)),document.getElementById("dossier-btn-local").addEventListener("click",()=>this.callbacks.onToggleLocalAssembly(n.spec.assemblyId)),document.getElementById("dossier-btn-vis").addEventListener("click",()=>this.callbacks.onTogglePartVisibility(n.spec.id)),document.getElementById("dossier-btn-export").addEventListener("click",()=>{this.callbacks.onExportPartGlb(n.spec.id)})}}const ho=new v(88,52,-98),uo=new v(0,1,5);function z_(){const s=document.getElementById("viewport-container"),e=document.getElementById("annotations-layer"),t=document.getElementById("hud-root"),n=new mr,i=new rn(42,window.innerWidth/window.innerHeight,.2,12e3);i.position.copy(ho);const r=new w0({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});r.setPixelRatio(Math.min(window.devicePixelRatio,2)),r.setSize(window.innerWidth,window.innerHeight),r.shadowMap.enabled=!0,r.shadowMap.type=hc,r.toneMapping=dc,r.toneMappingExposure=1.08,r.outputColorSpace=Ht,s.appendChild(r.domElement);const o=new A0(i,r.domElement);o.enableDamping=!0,o.dampingFactor=.065,o.minDistance=4,o.maxDistance=320,o.target.copy(uo),o.update();const a=O_(n,r),l=g_(),c=new ve;c.name="International_Space_Station_1to1",n.add(c);const h=[],d=new Map,f=[],u=D=>{D.root.userData.partId=D.spec.id;for(const J of D.meshes)J.userData.partId=D.spec.id;h.push(D),d.set(D.spec.id,D)},g=S_(c,l,u,f);M_(c,l,u),y_(c,l,u,f);const _=C_(c,g,f),p=b_(n,h),m=new A_(h);let S="normal",y="orbital",x="usos_destiny",T=null;const A=new Set;let R={active:!1,targetPos:ho.clone(),targetLook:uo.clone()};o.addEventListener("start",()=>{R.active=!1});const L=()=>{for(const D of h){const J=S==="full"||!D.spec.rotationOnly,ae=A.has(D.spec.id),Ge=!T||T===D.spec.id;D.root.visible=J&&!ae&&Ge}p.setGuideLinesVisible(!T)},E=D=>{const J=d.get(D);if(!J)return null;c.updateMatrixWorld(!0);const ae=new vi().setFromObject(J.root);if(ae.isEmpty())return null;const Ge=ae.getCenter(new v),Q=ae.getSize(new v),ie=Math.max(2.6,Q.length()*.5),C=i.position.clone().sub(o.target).normalize();C.lengthSq()<.01&&C.set(.6,.4,-.7).normalize();const Ce=Math.min(140,Math.max(7.5,ie*2.55));return{pos:Ge.clone().addScaledVector(C,Ce),look:Ge}},M=D=>{const J=E(D);J&&(R.targetPos.copy(J.pos),R.targetLook.copy(J.look),R.active=!0)},I=D=>{const J=E(D);J&&(R.active=!1,i.position.copy(J.pos),o.target.copy(J.look),o.update())},V=()=>{R.targetPos.copy(ho),R.targetLook.copy(uo),R.active=!0},N=new N_(e,h,D=>{W(D,!0)}),z=()=>{const D=_.getAnglesDeg(),J={};for(const ae of Dn)J[ae.id]=p.isLocalAssemblyExpanded(ae.id);return{selectedId:x,isolatedId:T,configMode:S,lightingMode:y,autoSunTrack:_.isAutoTrack(),annotationsEnabled:N.isEnabled(),explodePercent:Math.round(p.getGlobalValue()*100),sunPhaseDeg:_.getOrbitalPhaseDeg(),alphaDeg:D.alphaDeg,betaDeg:D.betaDeg,localExpanded:J,userHiddenIds:A}},W=(D,J=!1)=>{d.has(D)&&(x=D,m.setSelected(D),N.setFocusState(x,T),J&&M(D),te.syncState(z()))},B=D=>{S=D,D==="normal"&&x&&d.get(x)?.spec.rotationOnly&&(x="usos_harmony",m.setSelected(x)),D==="normal"&&T&&d.get(T)?.spec.rotationOnly&&(T=null),L(),N.setFocusState(x,T),te.syncState(z()),te.showToast(D==="full"?"已切换至「满载轮换构型」（新增天顶龙飞船 2 号与天底天鹅座货运飞船）":"已切换至「常态在轨构型」（43 个核心分件）")},q=D=>{y=D,a.setMode(D),te.syncState(z())},Z=D=>{if(d.has(D)){if(T===D){T=null,L(),N.setFocusState(x,T),te.syncState(z()),te.showToast("已退出单件隔离视图");return}A.delete(D),x=D,T=D,m.setSelected(D),L(),N.setFocusState(x,T),M(D),te.syncState(z())}},ue=()=>{T&&(T=null,L(),N.setFocusState(x,T),te.syncState(z()),te.showToast("已恢复全站视图"))},te=new B_(t,h,{onSelectPart:(D,J)=>W(D,J),onFocusPart:D=>M(D),onTogglePartVisibility:D=>{A.has(D)?A.delete(D):(A.add(D),T===D&&(T=null)),L(),te.syncState(z())},onToggleIsolatePart:D=>Z(D),onExitIsolation:()=>ue(),onToggleLocalAssembly:D=>{const J=p.toggleLocalAssembly(D);te.syncState(z());const ae=Dn.find(Ge=>Ge.id===D)?.shortNameZh??D;te.showToast(J?`局部展开「${ae}」（邻近对接航天器已自动让位）`:`已收拢「${ae}」`)},onSetGlobalExplode:D=>{p.setGlobalTarget(D)},onResetAssembly:()=>{p.resetAll(),te.syncState(z()),te.showToast("已全部复位至 0% 组装态")},onSetConfigMode:D=>B(D),onSetLightingMode:D=>q(D),onToggleAutoSunTrack:()=>{_.setAutoTrack(!_.isAutoTrack()),te.syncState(z())},onManualSunPhase:D=>{_.setAutoTrack(!1),_.setManualOrbitalPhaseDeg(D,J=>a.setSunDirection(J)),te.syncState(z())},onToggleAnnotations:()=>{N.setEnabled(!N.isEnabled()),te.syncState(z())},onResetCamera:()=>V(),onExportFullGlb:async()=>{te.showToast("正在生成完整国际空间站 .GLB（已剥离临时高亮材质）...");try{const D=await jl(c,h,S,m);ql(D,`ISS_1to1_${S}.glb`),te.showToast(`完整空间站 .GLB 导出成功（${(D.byteLength/1024/1024).toFixed(2)} MB）`,"success")}catch(D){console.error(D),te.showToast("导出完整 .GLB 失败，请查看控制台","warn")}},onExportPartGlb:async D=>{const J=d.get(D);if(J){te.showToast(`正在导出单件「${J.spec.code}」.GLB...`);try{const ae=await $l(J,m);ql(ae,`ISS_${J.spec.id}.glb`),te.showToast(`单件「${J.spec.code}」导出成功（${(ae.byteLength/1024).toFixed(1)} KB）`,"success")}catch(ae){console.error(ae),te.showToast("导出单件 .GLB 失败，请查看控制台","warn")}}}});m.setSelected(x),L(),N.setFocusState(x,T),te.syncState(z());const Se=new Bd,Oe=new ne;let ze={x:0,y:0};const j=D=>{let J=D;for(;J;){if(typeof J.userData?.partId=="string")return J.userData.partId;J=J.parent}return null},ce=D=>{const J=r.domElement.getBoundingClientRect();Oe.x=(D.clientX-J.left)/J.width*2-1,Oe.y=-((D.clientY-J.top)/J.height)*2+1,Se.setFromCamera(Oe,i);const ae=[];for(const Q of h)Q.root.visible&&ae.push(Q.root);const Ge=Se.intersectObjects(ae,!0);return Ge.length===0?null:j(Ge[0].object)};r.domElement.addEventListener("pointerdown",D=>{ze={x:D.clientX,y:D.clientY}}),r.domElement.addEventListener("pointerup",D=>{if(Math.hypot(D.clientX-ze.x,D.clientY-ze.y)>5)return;const ae=ce(D);ae&&W(ae,!1)}),r.domElement.addEventListener("pointermove",D=>{if(D.buttons!==0){m.setHovered(null);return}const J=ce(D);m.setHovered(J),r.domElement.style.cursor=J?"pointer":"grab"}),window.addEventListener("keydown",D=>{const J=D.target?.tagName;if(!(J==="INPUT"||J==="TEXTAREA"))if(D.code==="Space"){D.preventDefault();const ae=p.getGlobalTarget();ae<.22?p.setGlobalTarget(.45):ae<.72?p.setGlobalTarget(1):p.resetAll(),te.syncState(z())}else D.code==="Escape"&&ue()}),window.addEventListener("resize",()=>{i.aspect=window.innerWidth/window.innerHeight,i.updateProjectionMatrix(),r.setSize(window.innerWidth,window.innerHeight)}),window.__ISS_APP__={getPartIds:()=>h.map(D=>D.spec.id),getActivePartCount:()=>h.filter(D=>D.root.visible).length,isPartVisible:D=>!!d.get(D)?.root.visible,getPartPosition:D=>{const J=d.get(D);if(!J)return[0,0,0];const ae=J.root.getWorldPosition(new v);return[Number(ae.x.toFixed(3)),Number(ae.y.toFixed(3)),Number(ae.z.toFixed(3))]},selectPart:(D,J=!1)=>W(D,J),setPartHidden:(D,J)=>{J?A.add(D):A.delete(D),L(),te.syncState(z())},toggleIsolate:D=>Z(D),exitIsolation:()=>ue(),setConfigMode:D=>B(D),setLightingMode:D=>q(D),setExplodeInstant:D=>{p.setGlobalInstant(D),te.syncState(z())},toggleLocalAssembly:D=>{const J=p.toggleLocalAssembly(D);return te.syncState(z()),J},resetAssembly:()=>{p.resetAll(),p.setGlobalInstant(0),te.syncState(z())},setCameraView:(D,J)=>{R.active=!1,i.position.set(D[0],D[1],D[2]),o.target.set(J[0],J[1],J[2]),o.update()},focusPartInstant:D=>I(D),setPanelsCollapsed:(D,J)=>te.setPanelsCollapsed(D,J),setSunPhaseDeg:D=>{_.setAutoTrack(!1),_.setManualOrbitalPhaseDeg(D,J=>a.setSunDirection(J)),te.syncState(z())},auditSolarClearances:()=>_.auditSolarClearances({explode:p.getGlobalValue(),configMode:S}),auditSolarClearancesFullCycle:()=>_.auditSolarClearancesFullCycle({setInstantExplode:D=>p.setGlobalInstant(D),getExplode:()=>p.getGlobalValue(),setConfigMode:D=>{S=D,L()},getConfigMode:()=>S}),auditAnnotationsOverlap:()=>N.auditCollisions(),exportPartGlbBuffer:D=>{const J=d.get(D);if(!J)throw new Error(`Unknown partId: ${D}`);return $l(J,m)},exportFullGlbBuffer:()=>jl(c,h,S,m)};let we=performance.now();const he=D=>{requestAnimationFrame(he);const J=Math.min(.05,(D-we)/1e3);if(we=D,R.active){const Q=1-Math.exp(-6.5*J);i.position.lerp(R.targetPos,Q),o.target.lerp(R.targetLook,Q),i.position.distanceTo(R.targetPos)<.08&&o.target.distanceTo(R.targetLook)<.08&&(R.active=!1)}o.update(),a.update(J),_.update(J,Q=>a.setSunDirection(Q)),p.update(J);const ae=_.getAnglesDeg(),Ge=Dn.some(Q=>p.isLocalAssemblyExpanded(Q.id));te.updateLiveTelemetry(p.getGlobalValue()*100,ae.alphaDeg,ae.betaDeg,_.getOrbitalPhaseDeg(),Ge),r.render(n,i),N.update(i,p.getGlobalValue())};requestAnimationFrame(he)}z_();
