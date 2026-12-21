(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const I={WIDTH:355.7,DEPTH:248.1,TOTAL_HEIGHT:16.8,HALF_W:355.7/2,HALF_D:248.1/2,FOOT_HEIGHT:1.4,BASE_HEIGHT:10.8,GASKET_GAP:.3,LID_HEIGHT:4.3,BASE_BOTTOM_Y:1.4,BASE_TOP_Y:12.2,LID_BOTTOM_Y:12.5,LID_TOP_Y:16.8,CORNER_RADIUS:10.5,BASE_BOTTOM_CURVE_R:4.2,LID_EDGE_RADIUS:1.15,THUMB_NOTCH_W:88,THUMB_NOTCH_DEPTH:4.4,THUMB_NOTCH_DROP:2.7,HINGE_BAY_W:282,HINGE_AXIS_Y:11.4,HINGE_AXIS_Z:-119.4,HINGE_BARREL_R:3.6,HINGE_BARREL_W:274,MAX_LID_ANGLE_DEG:135,FOOT_OUTER_R:10.5,FOOT_INNER_R:8.6,FOOT_X:144.5,FOOT_Z:95.5,DISPLAY_ACTIVE_W:345.6,DISPLAY_ACTIVE_H:223.4,DISPLAY_TOP_MARGIN:5.05,DISPLAY_SIDE_MARGIN:5.05,DISPLAY_BOTTOM_CHIN:19.65,DISPLAY_TOP_CORNER_R:4.8,NOTCH_W:37,NOTCH_H:6.4,NOTCH_CORNER_R:2.2,MACOS_LOGICAL_W:1728,MACOS_LOGICAL_H:1117,MACOS_CSS_SCALE:345.6/1728,KB_WELL_W:281,KB_WELL_D:114,KB_WELL_Z_BACK:-101,KB_WELL_Z_FRONT:13,KB_WELL_Z_CENTER:-44,KB_WELL_DEPTH:1.15,KB_WELL_CORNER_R:5.2,SPEAKER_W:25,SPEAKER_D:114,SPEAKER_X_CENTER:157,SPEAKER_Z_CENTER:-44,TRACKPAD_W:160,TRACKPAD_D:99,TRACKPAD_Z_CENTER:67.5,TRACKPAD_CORNER_R:5.5,TRACKPAD_RECESS:.35,PORT_Y:8.5,PORT_LEFT_MAGSAFE_Z:-91.5,PORT_LEFT_TB1_Z:-68,PORT_LEFT_TB2_Z:-52.5,PORT_LEFT_JACK_Z:-37.5,PORT_RIGHT_HDMI_Z:-89,PORT_RIGHT_TB3_Z:-68.5,PORT_RIGHT_SDXC_Z:-42,SIDE_VENT_Z_START:-18,SIDE_VENT_Z_END:82,SIDE_VENT_Y:2.75,SIDE_VENT_H:1.45},oi="macpro16_m4pro_2024_v1:",we={SHOWCASE:`${oi}showcase`,MACOS_PREFS:`${oi}macos_prefs`,MACOS_VFS:`${oi}macos_vfs`,MACOS_NOTES:`${oi}macos_notes`,MACOS_PHOTOS:`${oi}macos_photos`};let es=null;function ws(){if(es!==null)return es;try{const i=`${oi}__probe__`;window.localStorage.setItem(i,"1"),window.localStorage.removeItem(i),es=!0}catch{es=!1}return es}function us(i,t){if(!ws())return t;try{const e=window.localStorage.getItem(i);return e?JSON.parse(e)??t:t}catch{return t}}function li(i,t){if(!ws())return!1;try{return window.localStorage.setItem(i,JSON.stringify(t)),!0}catch{return!1}}function fr(i){if(ws())try{window.localStorage.removeItem(i)}catch{}}function $c(i){if(ws())for(const t of i)t.startsWith(oi)&&fr(t)}const ra={config:{finish:"space-black",memoryGB:24,storageGB:1024,displayGlass:"standard"},studio:"midnight",screenBrightness:.92,keyboardBacklight:.45,muted:!1,volume:.65,quality:"high"};function qc(i){if(!i||typeof i!="object")return structuredClone(ra);const t=i.config??ra.config,e=t.finish==="silver"?"silver":"space-black",n=t.memoryGB===48?48:24,s=[512,1024,2048,4096].includes(t.storageGB)?t.storageGB:1024,r=t.displayGlass==="nano-texture"?"nano-texture":"standard",a=["apple-studio","midnight","cinematic","natural"].includes(i.studio)?i.studio:"midnight",o=(c,l)=>typeof c=="number"&&Number.isFinite(c)?Math.min(1,Math.max(0,c)):l;return{config:{finish:e,memoryGB:n,storageGB:s,displayGlass:r},studio:a,screenBrightness:o(i.screenBrightness,.92),keyboardBacklight:o(i.keyboardBacklight,.45),muted:typeof i.muted=="boolean"?i.muted:!1,volume:o(i.volume,.65),quality:i.quality==="balanced"?"balanced":"high"}}class Yc{state;listeners=new Set;constructor(){const t=qc(us(we.SHOWCASE,null));this.state={...t,lidAngle:112,targetLidAngle:112,lidDragging:!1,powerState:"desktop",mode:"showcase",activeCameraPreset:"hero",autoRotate:!1,showHotspots:!1,activeHotspotId:null,hudImmersive:!1,configPanelOpen:!0,storageWarning:!ws(),screenDominantColor:"#3a78c9"}}getState(){return this.state}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(t,e=!1){e&&!li(we.SHOWCASE,{config:this.state.config,studio:this.state.studio,screenBrightness:this.state.screenBrightness,keyboardBacklight:this.state.keyboardBacklight,muted:this.state.muted,volume:this.state.volume,quality:this.state.quality})&&!this.state.storageWarning&&(this.state.storageWarning=!0,t.push("storageWarning"));const n=new Set(t);for(const s of this.listeners)s(this.state,n)}setConfig(t){this.state.config={...this.state.config,...t},this.emit(["config"],!0)}setStudio(t){this.state.studio!==t&&(this.state.studio=t,this.emit(["studio"],!0))}setScreenBrightness(t){const e=Math.min(1,Math.max(.08,t));Math.abs(this.state.screenBrightness-e)<.001||(this.state.screenBrightness=e,this.emit(["screenBrightness"],!0))}setKeyboardBacklight(t){const e=Math.min(1,Math.max(0,t));Math.abs(this.state.keyboardBacklight-e)<.001||(this.state.keyboardBacklight=e,this.emit(["keyboardBacklight"],!0))}setMuted(t){this.state.muted!==t&&(this.state.muted=t,this.emit(["muted"],!0))}setVolume(t){const e=Math.min(1,Math.max(0,t));this.state.volume=e,e>0&&this.state.muted?(this.state.muted=!1,this.emit(["volume","muted"],!0)):this.emit(["volume"],!0)}setQuality(t){this.state.quality!==t&&(this.state.quality=t,this.emit(["quality"],!0))}setTargetLidAngle(t,e=!1){const n=Math.min(I.MAX_LID_ANGLE_DEG,Math.max(0,t)),s=["targetLidAngle"];this.state.targetLidAngle=n,e&&(this.state.lidAngle=n,s.push("lidAngle")),this.emit(s,!1)}syncCurrentLidAngle(t){const e=Math.min(I.MAX_LID_ANGLE_DEG,Math.max(0,t)),n=this.state.lidAngle;this.state.lidAngle=e;const s=["lidAngle"];e<=7&&n>7?((this.state.powerState==="desktop"||this.state.powerState==="locked")&&(this.state.powerState="sleeping",s.push("powerState")),this.state.mode==="macos"&&(this.state.mode="showcase",s.push("mode"))):e>=16&&n<16&&this.state.powerState==="sleeping"&&(this.state.powerState="locked",s.push("powerState")),this.emit(s,!1)}setLidDragging(t){this.state.lidDragging!==t&&(this.state.lidDragging=t,this.emit(["lidDragging"],!1))}setPowerState(t){this.state.powerState!==t&&(this.state.powerState=t,this.emit(["powerState"],!1))}setMode(t){if(this.state.mode===t)return;const e=["mode"];this.state.mode=t,t!=="showcase"&&(this.state.autoRotate=!1,this.state.showHotspots=!1,this.state.activeHotspotId=null,e.push("autoRotate","showHotspots","activeHotspotId"),this.state.targetLidAngle<85&&(this.state.targetLidAngle=108,e.push("targetLidAngle")),(this.state.powerState==="sleeping"||this.state.powerState==="off")&&(this.state.powerState="locked",e.push("powerState"))),this.emit(e,!1)}setCameraPreset(t){this.state.activeCameraPreset=t,this.emit(["activeCameraPreset"],!1)}setAutoRotate(t){this.state.autoRotate!==t&&(this.state.autoRotate=t,this.emit(["autoRotate"],!1))}setShowHotspots(t){this.state.showHotspots!==t&&(this.state.showHotspots=t,t||(this.state.activeHotspotId=null),this.emit(["showHotspots","activeHotspotId"],!1))}setActiveHotspot(t){this.state.activeHotspotId!==t&&(this.state.activeHotspotId=t,this.emit(["activeHotspotId"],!1))}setHudImmersive(t){this.state.hudImmersive!==t&&(this.state.hudImmersive=t,this.emit(["hudImmersive"],!1))}setConfigPanelOpen(t){this.state.configPanelOpen!==t&&(this.state.configPanelOpen=t,this.emit(["configPanelOpen"],!1))}setScreenDominantColor(t){this.state.screenDominantColor!==t&&(this.state.screenDominantColor=t,this.emit(["screenDominantColor"],!1))}resetShowcaseDefaults(){fr(we.SHOWCASE);const t=structuredClone(ra);this.state.config=t.config,this.state.studio=t.studio,this.state.screenBrightness=t.screenBrightness,this.state.keyboardBacklight=t.keyboardBacklight,this.state.muted=t.muted,this.state.volume=t.volume,this.state.quality=t.quality,this.state.targetLidAngle=112,this.state.autoRotate=!1,this.state.showHotspots=!1,this.state.activeHotspotId=null,this.state.activeCameraPreset="hero",this.emit(["config","studio","screenBrightness","keyboardBacklight","muted","volume","quality","targetLidAngle","autoRotate","showHotspots","activeHotspotId","activeCameraPreset"],!1)}}const K=new Yc;class Kc{ctx=null;ensureContext(){const{muted:t,volume:e}=K.getState();if(t||e<=.001)return null;if(!this.ctx){const n=window.AudioContext||window.webkitAudioContext;if(!n)return null;try{this.ctx=new n}catch{return null}}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}getGainScale(){const{muted:t,volume:e}=K.getState();return t?0:Math.min(1,Math.max(0,e))}playStartupChime(){const t=this.ensureContext();if(!t)return;const e=this.getGainScale()*.16,n=t.currentTime,s=[174.61,261.63,349.23,440,523.25],r=t.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(e,n+.06),r.gain.exponentialRampToValueAtTime(1e-4,n+2.3),r.connect(t.destination),s.forEach((a,o)=>{const c=t.createOscillator(),l=t.createGain();c.type=o<2?"triangle":"sine",c.frequency.setValueAtTime(a,n),l.gain.setValueAtTime(o===0?.35:.22/(o*.45+.55),n),c.connect(l),l.connect(r),c.start(n),c.stop(n+2.4)})}playKeyTap(t=0){const e=this.ensureContext();if(!e)return;const n=this.getGainScale()*.075,s=e.currentTime,r=Math.floor(e.sampleRate*.022),a=e.createBuffer(1,r,e.sampleRate),o=a.getChannelData(0);for(let d=0;d<r;d++)o[d]=(Math.random()*2-1)*Math.exp(-d/(r*.22));const c=e.createBufferSource();c.buffer=a;const l=e.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(1650+t*180,s),l.Q.setValueAtTime(1.4,s);const h=e.createGain();h.gain.setValueAtTime(n,s),h.gain.exponentialRampToValueAtTime(1e-4,s+.024),c.connect(l),l.connect(h),h.connect(e.destination),c.start(s)}playTrackpadClick(){const t=this.ensureContext();if(!t)return;const e=this.getGainScale()*.09,n=t.currentTime,s=t.createOscillator();s.type="sine",s.frequency.setValueAtTime(420,n),s.frequency.exponentialRampToValueAtTime(115,n+.018);const r=t.createGain();r.gain.setValueAtTime(e,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.022),s.connect(r),r.connect(t.destination),s.start(n),s.stop(n+.025)}playSystemAlert(){const t=this.ensureContext();if(!t)return;const e=this.getGainScale()*.09,n=t.currentTime;[880,1318.5].forEach((s,r)=>{const a=t.createOscillator();a.type="sine",a.frequency.setValueAtTime(s,n+r*.045);const o=t.createGain();o.gain.setValueAtTime(1e-4,n+r*.045),o.gain.linearRampToValueAtTime(e*(r===0?.7:.5),n+r*.045+.012),o.gain.exponentialRampToValueAtTime(1e-4,n+r*.045+.24),a.connect(o),o.connect(t.destination),a.start(n+r*.045),a.stop(n+r*.045+.26)})}}const Xt=new Kc;/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ja="172",Bi={ROTATE:0,DOLLY:1,PAN:2},Ni={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zc=0,bo=1,jc=2,Jl=1,Ql=2,Tn=3,Dn=0,ke=1,hn=2,Rn=0,Hi=1,Eo=2,wo=3,To=4,Jc=5,ci=100,Qc=101,th=102,eh=103,nh=104,ih=200,sh=201,rh=202,ah=203,aa=204,oa=205,oh=206,lh=207,ch=208,hh=209,dh=210,uh=211,fh=212,ph=213,mh=214,la=0,ca=1,ha=2,Wi=3,da=4,ua=5,fa=6,pa=7,tc=0,gh=1,_h=2,Kn=0,vh=1,yh=2,xh=3,ec=4,Sh=5,Mh=6,bh=7,nc=300,Xi=301,$i=302,ma=303,ga=304,pr=306,_s=1e3,di=1001,_a=1002,Xe=1003,Eh=1004,Ps=1005,dn=1006,xr=1007,Yn=1008,In=1009,ic=1010,sc=1011,vs=1012,Qa=1013,ui=1014,un=1015,Ts=1016,to=1017,eo=1018,qi=1020,rc=35902,ac=1021,oc=1022,an=1023,lc=1024,cc=1025,Gi=1026,Yi=1027,no=1028,io=1029,hc=1030,so=1031,ro=1033,nr=33776,ir=33777,sr=33778,rr=33779,va=35840,ya=35841,xa=35842,Sa=35843,Ma=36196,ba=37492,Ea=37496,wa=37808,Ta=37809,Aa=37810,Ca=37811,Ra=37812,Pa=37813,La=37814,Da=37815,Ia=37816,Ua=37817,Na=37818,Oa=37819,Fa=37820,ka=37821,ar=36492,Ba=36494,Ha=36495,dc=36283,Ga=36284,za=36285,Va=36286,wh=3200,Th=3201,uc=0,Ah=1,$n="",Le="srgb",Ki="srgb-linear",cr="linear",ae="srgb",vi=7680,Ao=519,Ch=512,Rh=513,Ph=514,fc=515,Lh=516,Dh=517,Ih=518,Uh=519,Co=35044,Ro="300 es",An=2e3,hr=2001;class mi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Po=1234567;const fs=Math.PI/180,ys=180/Math.PI;function gi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function ao(i,t){return(i%t+t)%t}function Nh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Oh(i,t,e){return i!==t?(e-i)/(t-i):0}function ps(i,t,e){return(1-e)*i+e*t}function Fh(i,t,e,n){return ps(i,t,1-Math.exp(-e*n))}function kh(i,t=1){return t-Math.abs(ao(i,t*2)-t)}function Bh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Hh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Gh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function zh(i,t){return i+Math.random()*(t-i)}function Vh(i){return i*(.5-Math.random())}function Wh(i){i!==void 0&&(Po=i);let t=Po+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xh(i){return i*fs}function $h(i){return i*ys}function qh(i){return(i&i-1)===0&&i!==0}function Yh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zh(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ii(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const xs={DEG2RAD:fs,RAD2DEG:ys,generateUUID:gi,clamp:Yt,euclideanModulo:ao,mapLinear:Nh,inverseLerp:Oh,lerp:ps,damp:Fh,pingpong:kh,smoothstep:Bh,smootherstep:Hh,randInt:Gh,randFloat:zh,randFloatSpread:Vh,seededRandom:Wh,degToRad:Xh,radToDeg:$h,isPowerOfTwo:qh,ceilPowerOfTwo:Yh,floorPowerOfTwo:Kh,setQuaternionFromProperEuler:Zh,normalize:Ne,denormalize:Ii};class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,s,r,a,o,c,l){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],E=s[1],b=s[4],v=s[7],P=s[2],A=s[5],C=s[8];return r[0]=a*_+o*E+c*P,r[3]=a*m+o*b+c*A,r[6]=a*p+o*v+c*C,r[1]=l*_+h*E+d*P,r[4]=l*m+h*b+d*A,r[7]=l*p+h*v+d*C,r[2]=u*_+f*E+g*P,r[5]=u*m+f*b+g*A,r[8]=u*p+f*v+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Sr.makeScale(t,e)),this}rotate(t){return this.premultiply(Sr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Sr=new qt;function pc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jh(){const i=dr("canvas");return i.style.display="block",i}const Lo={};function Ui(i){i in Lo||(Lo[i]=!0,console.warn(i))}function Jh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Qh(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function td(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Do=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Io=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ed(){const i={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=Pn(s.r),s.g=Pn(s.g),s.b=Pn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?cr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ki]:{primaries:t,whitePoint:n,transfer:cr,toXYZ:Do,fromXYZ:Io,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Do,fromXYZ:Io,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}const ee=ed();function Pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let yi;class nd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{yi===void 0&&(yi=dr("canvas")),yi.width=t.width,yi.height=t.height;const n=yi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=yi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=dr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pn(e[n]/255)*255):e[n]=Pn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let id=0;class mc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=gi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Mr(s[a].image)):r.push(Mr(s[a]))}else r=Mr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Mr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sd=0;class Ie extends mi{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=di,s=di,r=dn,a=Yn,o=an,c=In,l=Ie.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=gi(),this.name="",this.source=new mc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _s:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case _a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _s:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case _a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=nc;Ie.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,n=0,s=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,v=(f+1)/2,P=(p+1)/2,A=(h+u)/4,C=(d+_)/4,L=(g+m)/4;return b>v&&b>P?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=C/n):v>P?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=L/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=C/r,s=L/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-_)/E,this.z=(u-h)/E,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rd extends mi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ie(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new mc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fi extends rd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class gc extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ad extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==u||l!==f||h!==g){let m=1-o;const p=c*u+l*f+h*g+d*_,E=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const P=Math.sqrt(b),A=Math.atan2(P,p*E);m=Math.sin(m*A)/P,o=Math.sin(o*A)/P}const v=o*E;if(c=c*m+u*v,l=l*m+f*v,h=h*m+g*v,d=d*m+_*v,m===1-o){const P=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=P,l*=P,h*=P,d*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-o*f,t[e+2]=l*g+h*f+o*u-c*d,t[e+3]=h*g-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return br.copy(this).projectOnVector(t),this.sub(br)}reflect(t){return this.sub(br.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const br=new D,Uo=new gn;class jn{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,tn):tn.fromBufferAttribute(r,a),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ls.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ls.copy(n.boundingBox)),Ls.applyMatrix4(t.matrixWorld),this.union(Ls)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ns),Ds.subVectors(this.max,ns),xi.subVectors(t.a,ns),Si.subVectors(t.b,ns),Mi.subVectors(t.c,ns),On.subVectors(Si,xi),Fn.subVectors(Mi,Si),ti.subVectors(xi,Mi);let e=[0,-On.z,On.y,0,-Fn.z,Fn.y,0,-ti.z,ti.y,On.z,0,-On.x,Fn.z,0,-Fn.x,ti.z,0,-ti.x,-On.y,On.x,0,-Fn.y,Fn.x,0,-ti.y,ti.x,0];return!Er(e,xi,Si,Mi,Ds)||(e=[1,0,0,0,1,0,0,0,1],!Er(e,xi,Si,Mi,Ds))?!1:(Is.crossVectors(On,Fn),e=[Is.x,Is.y,Is.z],Er(e,xi,Si,Mi,Ds))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Sn=[new D,new D,new D,new D,new D,new D,new D,new D],tn=new D,Ls=new jn,xi=new D,Si=new D,Mi=new D,On=new D,Fn=new D,ti=new D,ns=new D,Ds=new D,Is=new D,ei=new D;function Er(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ei.fromArray(i,r);const o=s.x*Math.abs(ei.x)+s.y*Math.abs(ei.y)+s.z*Math.abs(ei.z),c=t.dot(ei),l=e.dot(ei),h=n.dot(ei);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const od=new jn,is=new D,wr=new D;class As{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):od.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;is.subVectors(t,this.center);const e=is.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(is,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(is.copy(t.center).add(wr)),this.expandByPoint(is.copy(t.center).sub(wr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mn=new D,Tr=new D,Us=new D,kn=new D,Ar=new D,Ns=new D,Cr=new D;class oo{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tr.copy(t).add(e).multiplyScalar(.5),Us.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(Tr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Us),o=kn.dot(this.direction),c=-kn.dot(Us),l=kn.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Tr).addScaledVector(Us,u),f}intersectSphere(t,e){Mn.subVectors(t.center,this.origin);const n=Mn.dot(this.direction),s=Mn.dot(Mn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,n,s,r){Ar.subVectors(e,t),Ns.subVectors(n,t),Cr.crossVectors(Ar,Ns);let a=this.direction.dot(Cr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;kn.subVectors(this.origin,t);const c=o*this.direction.dot(Ns.crossVectors(kn,Ns));if(c<0)return null;const l=o*this.direction.dot(Ar.cross(kn));if(l<0||c+l>a)return null;const h=-o*kn.dot(Cr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,s,r,a,o,c,l,h,d,u,f,g,_,m){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,u,f,g,_,m)}set(t,e,n,s,r,a,o,c,l,h,d,u,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/bi.setFromMatrixColumn(t,0).length(),r=1/bi.setFromMatrixColumn(t,1).length(),a=1/bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,g=o*h,_=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-_*l,e[9]=-o*c,e[2]=_-u*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u+_*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+u*o,e[10]=a*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u-_*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const u=a*h,f=a*d,g=o*h,_=o*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ld,t,cd)}lookAt(t,e,n){const s=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),Bn.crossVectors(n,ze),Bn.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),Bn.crossVectors(n,ze)),Bn.normalize(),Os.crossVectors(ze,Bn),s[0]=Bn.x,s[4]=Os.x,s[8]=ze.x,s[1]=Bn.y,s[5]=Os.y,s[9]=ze.y,s[2]=Bn.z,s[6]=Os.z,s[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],E=n[3],b=n[7],v=n[11],P=n[15],A=s[0],C=s[4],L=s[8],S=s[12],x=s[1],R=s[5],G=s[9],F=s[13],k=s[2],X=s[6],V=s[10],Z=s[14],H=s[3],j=s[7],it=s[11],dt=s[15];return r[0]=a*A+o*x+c*k+l*H,r[4]=a*C+o*R+c*X+l*j,r[8]=a*L+o*G+c*V+l*it,r[12]=a*S+o*F+c*Z+l*dt,r[1]=h*A+d*x+u*k+f*H,r[5]=h*C+d*R+u*X+f*j,r[9]=h*L+d*G+u*V+f*it,r[13]=h*S+d*F+u*Z+f*dt,r[2]=g*A+_*x+m*k+p*H,r[6]=g*C+_*R+m*X+p*j,r[10]=g*L+_*G+m*V+p*it,r[14]=g*S+_*F+m*Z+p*dt,r[3]=E*A+b*x+v*k+P*H,r[7]=E*C+b*R+v*X+P*j,r[11]=E*L+b*G+v*V+P*it,r[15]=E*S+b*F+v*Z+P*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*d-s*l*d-r*o*u+n*l*u+s*o*f-n*c*f)+_*(+e*c*f-e*l*u+r*a*u-s*a*f+s*l*h-r*c*h)+m*(+e*l*d-e*o*f-r*a*d+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-e*c*d+e*o*u+s*a*d-n*a*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],E=d*m*l-_*u*l+_*c*f-o*m*f-d*c*p+o*u*p,b=g*u*l-h*m*l-g*c*f+a*m*f+h*c*p-a*u*p,v=h*_*l-g*d*l+g*o*f-a*_*f-h*o*p+a*d*p,P=g*d*c-h*_*c-g*o*u+a*_*u+h*o*m-a*d*m,A=e*E+n*b+s*v+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=E*C,t[1]=(_*u*r-d*m*r-_*s*f+n*m*f+d*s*p-n*u*p)*C,t[2]=(o*m*r-_*c*r+_*s*l-n*m*l-o*s*p+n*c*p)*C,t[3]=(d*c*r-o*u*r-d*s*l+n*u*l+o*s*f-n*c*f)*C,t[4]=b*C,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*C,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*C,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*f+e*c*f)*C,t[8]=v*C,t[9]=(g*d*r-h*_*r-g*n*f+e*_*f+h*n*p-e*d*p)*C,t[10]=(a*_*r-g*o*r+g*n*l-e*_*l-a*n*p+e*o*p)*C,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*f-e*o*f)*C,t[12]=P*C,t[13]=(h*_*s-g*d*s+g*n*u-e*_*u-h*n*m+e*d*m)*C,t[14]=(g*o*s-a*_*s-g*n*c+e*_*c+a*n*m-e*o*m)*C,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*u+e*o*u)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,g=r*d,_=a*h,m=a*d,p=o*d,E=c*l,b=c*h,v=c*d,P=n.x,A=n.y,C=n.z;return s[0]=(1-(_+p))*P,s[1]=(f+v)*P,s[2]=(g-b)*P,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(u+p))*A,s[6]=(m+E)*A,s[7]=0,s[8]=(g+b)*C,s[9]=(m-E)*C,s[10]=(1-(u+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=bi.set(s[0],s[1],s[2]).length();const a=bi.set(s[4],s[5],s[6]).length(),o=bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],en.copy(this);const l=1/r,h=1/a,d=1/o;return en.elements[0]*=l,en.elements[1]*=l,en.elements[2]*=l,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=d,en.elements[9]*=d,en.elements[10]*=d,e.setFromRotationMatrix(en),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=An){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let f,g;if(o===An)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===hr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=An){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-r),u=(e+t)*l,f=(n+s)*h;let g,_;if(o===An)g=(a+r)*d,_=-2*d;else if(o===hr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const bi=new D,en=new se,ld=new D(0,0,0),cd=new D(1,1,1),Bn=new D,Os=new D,ze=new D,No=new se,Oo=new gn;class _n{constructor(t=0,e=0,n=0,s=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return No.makeRotationFromQuaternion(t),this.setFromRotationMatrix(No,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oo.setFromEuler(this),this.setFromQuaternion(Oo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class lo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let hd=0;const Fo=new D,Ei=new gn,bn=new se,Fs=new D,ss=new D,dd=new D,ud=new gn,ko=new D(1,0,0),Bo=new D(0,1,0),Ho=new D(0,0,1),Go={type:"added"},fd={type:"removed"},wi={type:"childadded",child:null},Rr={type:"childremoved",child:null};class xe extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new D,e=new _n,n=new gn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new qt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(ko,t)}rotateY(t){return this.rotateOnAxis(Bo,t)}rotateZ(t){return this.rotateOnAxis(Ho,t)}translateOnAxis(t,e){return Fo.copy(t).applyQuaternion(this.quaternion),this.position.add(Fo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ko,t)}translateY(t){return this.translateOnAxis(Bo,t)}translateZ(t){return this.translateOnAxis(Ho,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fs.copy(t):Fs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(ss,Fs,this.up):bn.lookAt(Fs,ss,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(bn),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Go),wi.child=t,this.dispatchEvent(wi),wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fd),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Go),wi.child=t,this.dispatchEvent(wi),wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,t,dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}xe.DEFAULT_UP=new D(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const nn=new D,En=new D,Pr=new D,wn=new D,Ti=new D,Ai=new D,zo=new D,Lr=new D,Dr=new D,Ir=new D,Ur=new le,Nr=new le,Or=new le;class rn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),nn.subVectors(t,e),s.cross(nn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){nn.subVectors(s,e),En.subVectors(n,e),Pr.subVectors(t,e);const a=nn.dot(nn),o=nn.dot(En),c=nn.dot(Pr),l=En.dot(En),h=En.dot(Pr),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wn.x),c.addScaledVector(a,wn.y),c.addScaledVector(o,wn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ur.setScalar(0),Nr.setScalar(0),Or.setScalar(0),Ur.fromBufferAttribute(t,e),Nr.fromBufferAttribute(t,n),Or.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ur,r.x),a.addScaledVector(Nr,r.y),a.addScaledVector(Or,r.z),a}static isFrontFacing(t,e,n,s){return nn.subVectors(n,e),En.subVectors(t,e),nn.cross(En).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),nn.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Ti.subVectors(s,n),Ai.subVectors(r,n),Lr.subVectors(t,n);const c=Ti.dot(Lr),l=Ai.dot(Lr);if(c<=0&&l<=0)return e.copy(n);Dr.subVectors(t,s);const h=Ti.dot(Dr),d=Ai.dot(Dr);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Ti,a);Ir.subVectors(t,r);const f=Ti.dot(Ir),g=Ai.dot(Ir);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ai,o);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return zo.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(zo,o);const p=1/(m+_+u);return a=_*p,o=u*p,e.copy(n).addScaledVector(Ti,a).addScaledVector(Ai,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Fr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Rt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=ao(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Fr(a,r,t+1/3),this.g=Fr(a,r,t),this.b=Fr(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const n=_c[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return ee.fromWorkingColorSpace(Pe.copy(this),t),Math.round(Yt(Pe.r*255,0,255))*65536+Math.round(Yt(Pe.g*255,0,255))*256+Math.round(Yt(Pe.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Pe.copy(this),e);const n=Pe.r,s=Pe.g,r=Pe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=Le){ee.fromWorkingColorSpace(Pe.copy(this),t);const e=Pe.r,n=Pe.g,s=Pe.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(ks);const n=ps(Hn.h,ks.h,e),s=ps(Hn.s,ks.s,e),r=ps(Hn.l,ks.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pe=new Rt;Rt.NAMES=_c;let pd=0;class Ji extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=Hi,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=oa,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ao,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==aa&&(n.blendSrc=this.blendSrc),this.blendDst!==oa&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ao&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class on extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new D,Bs=new rt;class je{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Co,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bs.fromBufferAttribute(this,e),Bs.applyMatrix3(t),this.setXY(e,Bs.x,Bs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Co&&(t.usage=this.usage),t}}class vc extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class yc extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}}let md=0;const Ze=new se,kr=new xe,Ci=new D,Ve=new jn,rs=new jn,be=new D;class qe extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pc(t)?yc:vc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return kr.lookAt(t),kr.updateMatrix(),this.applyMatrix4(kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ci).negate(),this.translate(Ci.x,Ci.y,Ci.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ve.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];rs.setFromBufferAttribute(o),this.morphTargetsRelative?(be.addVectors(Ve.min,rs.min),Ve.expandByPoint(be),be.addVectors(Ve.max,rs.max),Ve.expandByPoint(be)):(Ve.expandByPoint(rs.min),Ve.expandByPoint(rs.max))}Ve.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(be));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)be.fromBufferAttribute(o,l),c&&(Ci.fromBufferAttribute(t,l),be.add(Ci)),s=Math.max(s,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new D,c[L]=new D;const l=new D,h=new D,d=new D,u=new rt,f=new rt,g=new rt,_=new D,m=new D;function p(L,S,x){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,x),u.fromBufferAttribute(r,L),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),h.sub(l),d.sub(l),f.sub(u),g.sub(u);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(R),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[L].add(_),o[S].add(_),o[x].add(_),c[L].add(m),c[S].add(m),c[x].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,S=E.length;L<S;++L){const x=E[L],R=x.start,G=x.count;for(let F=R,k=R+G;F<k;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const b=new D,v=new D,P=new D,A=new D;function C(L){P.fromBufferAttribute(s,L),A.copy(P);const S=o[L];b.copy(S),b.sub(P.multiplyScalar(P.dot(S))).normalize(),v.crossVectors(A,S);const R=v.dot(c[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,R)}for(let L=0,S=E.length;L<S;++L){const x=E[L],R=x.start,G=x.count;for(let F=R,k=R+G;F<k;F+=3)C(t.getX(F+0)),C(t.getX(F+1)),C(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new je(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new qe,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vo=new se,ni=new oo,Hs=new As,Wo=new D,Gs=new D,zs=new D,Vs=new D,Br=new D,Ws=new D,Xo=new D,Xs=new D;class St extends xe{constructor(t=new qe,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ws.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],d=r[c];h!==0&&(Br.fromBufferAttribute(d,t),a?Ws.addScaledVector(Br,h):Ws.addScaledVector(Br.sub(e),h))}e.add(Ws)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(r),ni.copy(t.ray).recast(t.near),!(Hs.containsPoint(ni.origin)===!1&&(ni.intersectSphere(Hs,Wo)===null||ni.origin.distanceToSquared(Wo)>(t.far-t.near)**2))&&(Vo.copy(r).invert(),ni.copy(t.ray).applyMatrix4(Vo),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ni)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],E=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=E,P=b;v<P;v+=3){const A=o.getX(v),C=o.getX(v+1),L=o.getX(v+2);s=$s(this,p,t,n,l,h,d,A,C,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const E=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);s=$s(this,a,t,n,l,h,d,E,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],E=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=E,P=b;v<P;v+=3){const A=v,C=v+1,L=v+2;s=$s(this,p,t,n,l,h,d,A,C,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const E=m,b=m+1,v=m+2;s=$s(this,a,t,n,l,h,d,E,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function gd(i,t,e,n,s,r,a,o){let c;if(t.side===ke?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Dn,o),c===null)return null;Xs.copy(o),Xs.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Xs);return l<e.near||l>e.far?null:{distance:l,point:Xs.clone(),object:i}}function $s(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Gs),i.getVertexPosition(c,zs),i.getVertexPosition(l,Vs);const h=gd(i,t,e,n,Gs,zs,Vs,Xo);if(h){const d=new D;rn.getBarycoord(Xo,Gs,zs,Vs,d),s&&(h.uv=rn.getInterpolatedAttribute(s,o,c,l,d,new rt)),r&&(h.uv1=rn.getInterpolatedAttribute(r,o,c,l,d,new rt)),a&&(h.normal=rn.getInterpolatedAttribute(a,o,c,l,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new D,materialIndex:0};rn.getNormal(Gs,zs,Vs,u.normal),h.face=u,h.barycoord=d}return h}class Te extends qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(d,2));function g(_,m,p,E,b,v,P,A,C,L,S){const x=v/C,R=P/L,G=v/2,F=P/2,k=A/2,X=C+1,V=L+1;let Z=0,H=0;const j=new D;for(let it=0;it<V;it++){const dt=it*R-F;for(let mt=0;mt<X;mt++){const Ft=mt*x-G;j[_]=Ft*E,j[m]=dt*b,j[p]=k,l.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[p]=A>0?1:-1,h.push(j.x,j.y,j.z),d.push(mt/C),d.push(1-it/L),Z+=1}}for(let it=0;it<L;it++)for(let dt=0;dt<C;dt++){const mt=u+dt+X*it,Ft=u+dt+X*(it+1),$=u+(dt+1)+X*(it+1),st=u+(dt+1)+X*it;c.push(mt,Ft,st),c.push(Ft,$,st),H+=6}o.addGroup(f,H,S),f+=H,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Oe(i){const t={};for(let e=0;e<i.length;e++){const n=Zi(i[e]);for(const s in n)t[s]=n[s]}return t}function _d(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const vd={clone:Zi,merge:Oe};var yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Un extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yd,this.fragmentShader=xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zi(t.uniforms),this.uniformsGroups=_d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Sc extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=An}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new D,$o=new rt,qo=new rt;class We extends Sc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,$o,qo),e.subVectors(qo,$o)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ri=-90,Pi=1;class Sd extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new We(Ri,Pi,t,e);s.layers=this.layers,this.add(s);const r=new We(Ri,Pi,t,e);r.layers=this.layers,this.add(r);const a=new We(Ri,Pi,t,e);a.layers=this.layers,this.add(a);const o=new We(Ri,Pi,t,e);o.layers=this.layers,this.add(o);const c=new We(Ri,Pi,t,e);c.layers=this.layers,this.add(c);const l=new We(Ri,Pi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Mc extends Ie{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Xi,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Md extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Mc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Te(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Rn});r.uniforms.tEquirect.value=e;const a=new St(s,r),o=e.minFilter;return e.minFilter===Yn&&(e.minFilter=dn),new Sd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Wa extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class bd extends Ie{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Xe,h=Xe,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yo extends je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Li=new se,Ko=new se,qs=[],Zo=new jn,Ed=new se,as=new St,os=new As;class wd extends St{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ed)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Li),Zo.copy(t.boundingBox).applyMatrix4(Li),this.boundingBox.union(Zo)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new As),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Li),os.copy(t.boundingSphere).applyMatrix4(Li),this.boundingSphere.union(os)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(as.geometry=this.geometry,as.material=this.material,as.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(n),t.ray.intersectsSphere(os)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Li),Ko.multiplyMatrices(n,Li),as.matrixWorld=Ko,as.raycast(t,qs);for(let a=0,o=qs.length;a<o;a++){const c=qs[a];c.instanceId=r,c.object=this,e.push(c)}qs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bd(new Float32Array(s*this.count),s,this.count,no,un));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Hr=new D,Td=new D,Ad=new qt;class Xn{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Hr.subVectors(n,e).cross(Td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Hr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ad.getNormalMatrix(t),s=this.coplanarPoint(Hr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ii=new As,Ys=new D;class co{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],E=s[13],b=s[14],v=s[15];if(n[0].setComponents(c-r,u-l,m-f,v-p).normalize(),n[1].setComponents(c+r,u+l,m+f,v+p).normalize(),n[2].setComponents(c+a,u+h,m+g,v+E).normalize(),n[3].setComponents(c-a,u-h,m-g,v-E).normalize(),n[4].setComponents(c-o,u-d,m-_,v-b).normalize(),e===An)n[5].setComponents(c+o,u+d,m+_,v+b).normalize();else if(e===hr)n[5].setComponents(o,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(t){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ys.x=s.normal.x>0?t.max.x:t.min.x,Ys.y=s.normal.y>0?t.max.y:t.min.y,Ys.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ys)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class De extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}class pn extends Ie{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bc extends Ie{constructor(t,e,n,s,r,a,o,c,l,h=Gi){if(h!==Gi&&h!==Yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gi&&(n=ui),n===void 0&&h===Yi&&(n=qi),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Xe,this.minFilter=c!==void 0?c:Xe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class yn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new rt:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,s=[],r=[],a=[],o=new D,c=new se;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Yt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ho extends yn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new rt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Cd extends ho{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function uo(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Ks=new D,Gr=new uo,zr=new uo,Vr=new uo;class Rd extends yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ks.subVectors(s[0],s[1]).add(s[0]),l=Ks);const d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ks.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ks),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Gr.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,_,m),zr.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,_,m),Vr.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Gr.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),zr.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Vr.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Gr.calc(c),zr.calc(c),Vr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jo(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Pd(i,t){const e=1-i;return e*e*t}function Ld(i,t){return 2*(1-i)*i*t}function Dd(i,t){return i*i*t}function ms(i,t,e,n){return Pd(i,t)+Ld(i,e)+Dd(i,n)}function Id(i,t){const e=1-i;return e*e*e*t}function Ud(i,t){const e=1-i;return 3*e*e*i*t}function Nd(i,t){return 3*(1-i)*i*i*t}function Od(i,t){return i*i*i*t}function gs(i,t,e,n,s){return Id(i,t)+Ud(i,e)+Nd(i,n)+Od(i,s)}class Ec extends yn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gs(t,s.x,r.x,a.x,o.x),gs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fd extends yn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gs(t,s.x,r.x,a.x,o.x),gs(t,s.y,r.y,a.y,o.y),gs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wc extends yn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kd extends yn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tc extends yn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ms(t,s.x,r.x,a.x),ms(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bd extends yn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ms(t,s.x,r.x,a.x),ms(t,s.y,r.y,a.y),ms(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ac extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(jo(o,c.x,l.x,h.x,d.x),jo(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new rt().fromArray(s))}return this}}var Xa=Object.freeze({__proto__:null,ArcCurve:Cd,CatmullRomCurve3:Rd,CubicBezierCurve:Ec,CubicBezierCurve3:Fd,EllipseCurve:ho,LineCurve:wc,LineCurve3:kd,QuadraticBezierCurve:Tc,QuadraticBezierCurve3:Bd,SplineCurve:Ac});class Hd extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Xa[s.type]().fromJSON(s))}return this}}class Nn extends Hd{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new wc(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Tc(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Ec(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ac(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new ho(t,e,n,s,r,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class fn extends qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new D,h=new rt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Cn extends qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=n/2;let p=0;E(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(f,2));function E(){const v=new D,P=new D;let A=0;const C=(e-t)/n;for(let L=0;L<=r;L++){const S=[],x=L/r,R=x*(e-t)+t;for(let G=0;G<=s;G++){const F=G/s,k=F*c+o,X=Math.sin(k),V=Math.cos(k);P.x=R*X,P.y=-x*n+m,P.z=R*V,d.push(P.x,P.y,P.z),v.set(X,C,V).normalize(),u.push(v.x,v.y,v.z),f.push(F,1-x),S.push(g++)}_.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){const x=_[S][L],R=_[S+1][L],G=_[S+1][L+1],F=_[S][L+1];(t>0||S!==0)&&(h.push(x,R,F),A+=3),(e>0||S!==r-1)&&(h.push(R,G,F),A+=3)}l.addGroup(p,A,0),p+=A}function b(v){const P=g,A=new rt,C=new D;let L=0;const S=v===!0?t:e,x=v===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,m*x,0),u.push(0,x,0),f.push(.5,.5),g++;const R=g;for(let G=0;G<=s;G++){const k=G/s*c+o,X=Math.cos(k),V=Math.sin(k);C.x=S*V,C.y=m*x,C.z=S*X,d.push(C.x,C.y,C.z),u.push(0,x,0),A.x=X*.5+.5,A.y=V*.5*x+.5,f.push(A.x,A.y),g++}for(let G=0;G<s;G++){const F=P+G,k=R+G;v===!0?h.push(k,k+1,F):h.push(k+1,k,F),L+=3}l.addGroup(p,L,v===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class mn extends Nn{constructor(t){super(t),this.uuid=gi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Nn().fromJSON(s))}return this}}const Gd={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Cc(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,d,u,f;if(n&&(r=$d(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)d=i[g],u=i[g+1],d<o&&(o=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return Ss(r,a,e,o,c,f,0),a}};function Cc(i,t,e,n,s){let r,a;if(s===iu(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Jo(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Jo(r,i[r],i[r+1],a);return a&&mr(a,a.next)&&(bs(a),a=a.next),a}function pi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(mr(e,e.next)||ue(e.prev,e,e.next)===0)){if(bs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ss(i,t,e,n,s,r,a){if(!i)return;!a&&r&&jd(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Vd(i,n,s,r):zd(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),bs(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Wd(pi(i),t,e),Ss(i,t,e,n,s,r,2)):a===2&&Xd(i,t,e,n,s,r):Ss(pi(i),t,e,n,s,r,1);break}}}function zd(i){const t=i.prev,e=i,n=i.next;if(ue(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,u=s>r?s>a?s:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Oi(s,o,r,c,a,l,g.x,g.y)&&ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vd(i,t,e,n){const s=i.prev,r=i,a=i.next;if(ue(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=o<c?o<l?o:l:c<l?c:l,g=h<d?h<u?h:u:d<u?d:u,_=o>c?o>l?o:l:c>l?c:l,m=h>d?h>u?h:u:d>u?d:u,p=$a(f,g,t,e,n),E=$a(_,m,t,e,n);let b=i.prevZ,v=i.nextZ;for(;b&&b.z>=p&&v&&v.z<=E;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Oi(o,h,c,d,l,u,b.x,b.y)&&ue(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Oi(o,h,c,d,l,u,v.x,v.y)&&ue(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Oi(o,h,c,d,l,u,b.x,b.y)&&ue(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=E;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Oi(o,h,c,d,l,u,v.x,v.y)&&ue(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Wd(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!mr(s,r)&&Rc(s,n,n.next,r)&&Ms(s,r)&&Ms(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),bs(n),bs(n.next),n=i=r),n=n.next}while(n!==i);return pi(n)}function Xd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tu(a,o)){let c=Pc(a,o);a=pi(a,a.next),c=pi(c,c.next),Ss(a,t,e,n,s,r,0),Ss(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function $d(i,t,e,n){const s=[];let r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Cc(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Qd(l));for(s.sort(qd),r=0;r<s.length;r++)e=Yd(s[r],e);return e}function qd(i,t){return i.x-t.x}function Yd(i,t){const e=Kd(i,t);if(!e)return t;const n=Pc(e,i);return pi(n,n.next),pi(e,e.next)}function Kd(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,c=s.x,l=s.y;let h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Oi(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),Ms(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Zd(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function Zd(i,t){return ue(i.prev,i,t.prev)<0&&ue(t.next,i,i.next)<0}function jd(i,t,e,n){let s=i;do s.z===0&&(s.z=$a(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jd(s)}function Jd(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function $a(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Qd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Oi(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function tu(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!eu(i,t)&&(Ms(i,t)&&Ms(t,i)&&nu(i,t)&&(ue(i.prev,i,t.prev)||ue(i,t.prev,t))||mr(i,t)&&ue(i.prev,i,i.next)>0&&ue(t.prev,t,t.next)>0)}function ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function mr(i,t){return i.x===t.x&&i.y===t.y}function Rc(i,t,e,n){const s=js(ue(i,t,e)),r=js(ue(i,t,n)),a=js(ue(e,n,i)),o=js(ue(e,n,t));return!!(s!==r&&a!==o||s===0&&Zs(i,e,t)||r===0&&Zs(i,n,t)||a===0&&Zs(e,i,n)||o===0&&Zs(e,t,n))}function Zs(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function js(i){return i>0?1:i<0?-1:0}function eu(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Rc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ms(i,t){return ue(i.prev,i,i.next)<0?ue(i,t,i.next)>=0&&ue(i,i.prev,t)>=0:ue(i,t,i.prev)<0||ue(i,i.next,t)<0}function nu(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pc(i,t){const e=new qa(i.i,i.x,i.y),n=new qa(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jo(i,t,e,n){const s=new qa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function bs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qa(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function iu(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Zn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Zn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Qo(t),tl(n,t);let a=t.length;e.forEach(Qo);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,tl(n,e[c]);const o=Gd.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Qo(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function tl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ln extends qe{constructor(t=new mn([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:su;let b,v=!1,P,A,C,L;p&&(b=p.getSpacedPoints(h),v=!0,u=!1,P=p.computeFrenetFrames(h,!1),A=new D,C=new D,L=new D),u||(m=0,f=0,g=0,_=0);const S=o.extractPoints(l);let x=S.shape;const R=S.holes;if(!Zn.isClockWise(x)){x=x.reverse();for(let J=0,ct=R.length;J<ct;J++){const T=R[J];Zn.isClockWise(T)&&(R[J]=T.reverse())}}const F=Zn.triangulateShape(x,R),k=x;for(let J=0,ct=R.length;J<ct;J++){const T=R[J];x=x.concat(T)}function X(J,ct,T){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ct,T)}const V=x.length,Z=F.length;function H(J,ct,T){let Ut,ot,Et;const ut=J.x-ct.x,Bt=J.y-ct.y,yt=T.x-J.x,w=T.y-J.y,y=ut*ut+Bt*Bt,B=ut*w-Bt*yt;if(Math.abs(B)>Number.EPSILON){const Q=Math.sqrt(y),nt=Math.sqrt(yt*yt+w*w),tt=ct.x-Bt/Q,Lt=ct.y+ut/Q,pt=T.x-w/nt,bt=T.y+yt/nt,jt=((pt-tt)*w-(bt-Lt)*yt)/(ut*w-Bt*yt);Ut=tt+ut*jt-J.x,ot=Lt+Bt*jt-J.y;const ht=Ut*Ut+ot*ot;if(ht<=2)return new rt(Ut,ot);Et=Math.sqrt(ht/2)}else{let Q=!1;ut>Number.EPSILON?yt>Number.EPSILON&&(Q=!0):ut<-Number.EPSILON?yt<-Number.EPSILON&&(Q=!0):Math.sign(Bt)===Math.sign(w)&&(Q=!0),Q?(Ut=-Bt,ot=ut,Et=Math.sqrt(y)):(Ut=ut,ot=Bt,Et=Math.sqrt(y/2))}return new rt(Ut/Et,ot/Et)}const j=[];for(let J=0,ct=k.length,T=ct-1,Ut=J+1;J<ct;J++,T++,Ut++)T===ct&&(T=0),Ut===ct&&(Ut=0),j[J]=H(k[J],k[T],k[Ut]);const it=[];let dt,mt=j.concat();for(let J=0,ct=R.length;J<ct;J++){const T=R[J];dt=[];for(let Ut=0,ot=T.length,Et=ot-1,ut=Ut+1;Ut<ot;Ut++,Et++,ut++)Et===ot&&(Et=0),ut===ot&&(ut=0),dt[Ut]=H(T[Ut],T[Et],T[ut]);it.push(dt),mt=mt.concat(dt)}for(let J=0;J<m;J++){const ct=J/m,T=f*Math.cos(ct*Math.PI/2),Ut=g*Math.sin(ct*Math.PI/2)+_;for(let ot=0,Et=k.length;ot<Et;ot++){const ut=X(k[ot],j[ot],Ut);at(ut.x,ut.y,-T)}for(let ot=0,Et=R.length;ot<Et;ot++){const ut=R[ot];dt=it[ot];for(let Bt=0,yt=ut.length;Bt<yt;Bt++){const w=X(ut[Bt],dt[Bt],Ut);at(w.x,w.y,-T)}}}const Ft=g+_;for(let J=0;J<V;J++){const ct=u?X(x[J],mt[J],Ft):x[J];v?(C.copy(P.normals[0]).multiplyScalar(ct.x),A.copy(P.binormals[0]).multiplyScalar(ct.y),L.copy(b[0]).add(C).add(A),at(L.x,L.y,L.z)):at(ct.x,ct.y,0)}for(let J=1;J<=h;J++)for(let ct=0;ct<V;ct++){const T=u?X(x[ct],mt[ct],Ft):x[ct];v?(C.copy(P.normals[J]).multiplyScalar(T.x),A.copy(P.binormals[J]).multiplyScalar(T.y),L.copy(b[J]).add(C).add(A),at(L.x,L.y,L.z)):at(T.x,T.y,d/h*J)}for(let J=m-1;J>=0;J--){const ct=J/m,T=f*Math.cos(ct*Math.PI/2),Ut=g*Math.sin(ct*Math.PI/2)+_;for(let ot=0,Et=k.length;ot<Et;ot++){const ut=X(k[ot],j[ot],Ut);at(ut.x,ut.y,d+T)}for(let ot=0,Et=R.length;ot<Et;ot++){const ut=R[ot];dt=it[ot];for(let Bt=0,yt=ut.length;Bt<yt;Bt++){const w=X(ut[Bt],dt[Bt],Ut);v?at(w.x,w.y+b[h-1].y,b[h-1].x+T):at(w.x,w.y,d+T)}}}$(),st();function $(){const J=s.length/3;if(u){let ct=0,T=V*ct;for(let Ut=0;Ut<Z;Ut++){const ot=F[Ut];Pt(ot[2]+T,ot[1]+T,ot[0]+T)}ct=h+m*2,T=V*ct;for(let Ut=0;Ut<Z;Ut++){const ot=F[Ut];Pt(ot[0]+T,ot[1]+T,ot[2]+T)}}else{for(let ct=0;ct<Z;ct++){const T=F[ct];Pt(T[2],T[1],T[0])}for(let ct=0;ct<Z;ct++){const T=F[ct];Pt(T[0]+V*h,T[1]+V*h,T[2]+V*h)}}n.addGroup(J,s.length/3-J,0)}function st(){const J=s.length/3;let ct=0;vt(k,ct),ct+=k.length;for(let T=0,Ut=R.length;T<Ut;T++){const ot=R[T];vt(ot,ct),ct+=ot.length}n.addGroup(J,s.length/3-J,1)}function vt(J,ct){let T=J.length;for(;--T>=0;){const Ut=T;let ot=T-1;ot<0&&(ot=J.length-1);for(let Et=0,ut=h+m*2;Et<ut;Et++){const Bt=V*Et,yt=V*(Et+1),w=ct+Ut+Bt,y=ct+ot+Bt,B=ct+ot+yt,Q=ct+Ut+yt;Dt(w,y,B,Q)}}}function at(J,ct,T){c.push(J),c.push(ct),c.push(T)}function Pt(J,ct,T){It(J),It(ct),It(T);const Ut=s.length/3,ot=E.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);Ht(ot[0]),Ht(ot[1]),Ht(ot[2])}function Dt(J,ct,T,Ut){It(J),It(ct),It(Ut),It(ct),It(T),It(Ut);const ot=s.length/3,Et=E.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);Ht(Et[0]),Ht(Et[1]),Ht(Et[3]),Ht(Et[1]),Ht(Et[2]),Ht(Et[3])}function It(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function Ht(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ru(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xa[s.type]().fromJSON(s)),new Ln(n,t.options)}}const su={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,c),new rt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new rt(a,1-c),new rt(l,1-d),new rt(u,1-g),new rt(_,1-p)]:[new rt(o,1-c),new rt(h,1-d),new rt(f,1-g),new rt(m,1-p)]}};function ru(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class $e extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const E=p*u-a;for(let b=0;b<l;b++){const v=b*d-r;g.push(v,-E,0),_.push(0,0,1),m.push(b/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<o;E++){const b=E+l*p,v=E+l*(p+1),P=E+1+l*(p+1),A=E+1+l*p;f.push(b,v,A),f.push(v,P,A)}this.setIndex(f),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $e(t.width,t.height,t.widthSegments,t.heightSegments)}}class gr extends qe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let d=t;const u=(e-t)/s,f=new D,g=new rt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const E=p+m,b=E,v=E+n+1,P=E+n+2,A=E+1;o.push(b,v,A),o.push(v,P,A)}}this.setIndex(o),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class vn extends qe{constructor(t=new mn([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(a,2));function l(h){const d=s.length/3,u=h.extractPoints(e);let f=u.shape;const g=u.holes;Zn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const E=g[m];Zn.isClockWise(E)===!0&&(g[m]=E.reverse())}const _=Zn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const E=g[m];f=f.concat(E)}for(let m=0,p=f.length;m<p;m++){const E=f[m];s.push(E.x,E.y,0),r.push(0,0,1),a.push(E.x,E.y)}for(let m=0,p=_.length;m<p;m++){const E=_[m],b=E[0]+d,v=E[1]+d,P=E[2]+d;n.push(b,v,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return au(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new vn(n,t.curveSegments)}}function au(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class ou extends Ji{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Rt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class Ee extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sn extends Ee{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class lu extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cu extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class fo extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class hu extends fo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Wr=new se,el=new D,nl=new D;class Lc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new co,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;el.setFromMatrixPosition(t.matrixWorld),e.position.copy(el),nl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nl),e.updateMatrixWorld(),Wr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const il=new se,ls=new D,Xr=new D;class du extends Lc{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ls.setFromMatrixPosition(t.matrixWorld),n.position.copy(ls),Xr.copy(n.position),Xr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Xr),n.updateMatrixWorld(),s.makeTranslation(-ls.x,-ls.y,-ls.z),il.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(il)}}class uu extends fo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new du}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Dc extends Sc{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class fu extends Lc{constructor(){super(new Dc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $r extends fo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new fu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class pu extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}const sl=new se;class mu{constructor(t,e,n=0,s=1/0){this.ray=new oo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new lo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sl),this}intersectObject(t,e=!0,n=[]){return Ya(t,this,n,e),n.sort(rl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ya(t[s],this,n,e);return n.sort(rl),n}}function rl(i,t){return i.distance-t.distance}function Ya(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Ya(r[a],t,e,!0)}}class al{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Yt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const ol=new rt;class gu{constructor(t=new rt(1/0,1/0),e=new rt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ol.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ol).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}class _u extends mi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function ll(i,t,e,n){const s=vu(n);switch(e){case ac:return i*t;case lc:return i*t;case cc:return i*t*2;case no:return i*t/s.components*s.byteLength;case io:return i*t/s.components*s.byteLength;case hc:return i*t*2/s.components*s.byteLength;case so:return i*t*2/s.components*s.byteLength;case oc:return i*t*3/s.components*s.byteLength;case an:return i*t*4/s.components*s.byteLength;case ro:return i*t*4/s.components*s.byteLength;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ya:case Sa:return Math.max(i,16)*Math.max(t,8)/4;case va:case xa:return Math.max(i,8)*Math.max(t,8)/2;case Ma:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ar:case Ba:case Ha:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dc:case Ga:return Math.ceil(i/4)*Math.ceil(t/4)*8;case za:case Va:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vu(i){switch(i){case In:case ic:return{byteLength:1,components:1};case vs:case sc:case Ts:return{byteLength:2,components:1};case to:case eo:return{byteLength:2,components:4};case ui:case Qa:case un:return{byteLength:4,components:1};case rc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ja}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ja);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ic(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yu(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Su=`#ifdef USE_ALPHAHASH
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
#endif`,Mu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tu=`#ifdef USE_AOMAP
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
#endif`,Au=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cu=`#ifdef USE_BATCHING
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
#endif`,Ru=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Du=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Iu=`#ifdef USE_IRIDESCENCE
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
#endif`,Uu=`#ifdef USE_BUMPMAP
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
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vu=`#define PI 3.141592653589793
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
} // validated`,Wu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xu=`vec3 transformedNormal = objectNormal;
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
#endif`,$u=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ku=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zu="gl_FragColor = linearToOutputTexel( gl_FragColor );",ju=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ju=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,of=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lf=`#ifdef USE_GRADIENTMAP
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
}`,cf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uf=`uniform bool receiveShadow;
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
#endif`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vf=`PhysicalMaterial material;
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
#endif`,yf=`struct PhysicalMaterial {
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
}`,xf=`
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
#endif`,Sf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ef=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pf=`#if defined( USE_POINTS_UV )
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
#endif`,Lf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Df=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,If=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Of=`#ifdef USE_MORPHTARGETS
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
#endif`,Ff=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vf=`#ifdef USE_NORMALMAP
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
#endif`,Wf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$f=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rp=`float getShadowMask() {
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
}`,ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,op=`#ifdef USE_SKINNING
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
#endif`,lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cp=`#ifdef USE_SKINNING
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
#endif`,hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,mp=`#ifdef USE_TRANSMISSION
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sp=`uniform sampler2D t2D;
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`#include <common>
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
}`,Ap=`#if DEPTH_PACKING == 3200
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
}`,Cp=`#define DISTANCE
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
}`,Rp=`#define DISTANCE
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`uniform float scale;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Np=`uniform vec3 diffuse;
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
}`,Op=`#define LAMBERT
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
}`,Fp=`#define LAMBERT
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
}`,kp=`#define MATCAP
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
}`,Bp=`#define MATCAP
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
}`,Hp=`#define NORMAL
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
}`,Gp=`#define NORMAL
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
}`,zp=`#define PHONG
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
}`,Vp=`#define PHONG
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
}`,Wp=`#define STANDARD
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
}`,Xp=`#define STANDARD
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
}`,$p=`#define TOON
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
}`,qp=`#define TOON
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
}`,Yp=`uniform float size;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,jp=`uniform vec3 color;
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
}`,Jp=`uniform float rotation;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:xu,alphahash_pars_fragment:Su,alphamap_fragment:Mu,alphamap_pars_fragment:bu,alphatest_fragment:Eu,alphatest_pars_fragment:wu,aomap_fragment:Tu,aomap_pars_fragment:Au,batching_pars_vertex:Cu,batching_vertex:Ru,begin_vertex:Pu,beginnormal_vertex:Lu,bsdfs:Du,iridescence_fragment:Iu,bumpmap_pars_fragment:Uu,clipping_planes_fragment:Nu,clipping_planes_pars_fragment:Ou,clipping_planes_pars_vertex:Fu,clipping_planes_vertex:ku,color_fragment:Bu,color_pars_fragment:Hu,color_pars_vertex:Gu,color_vertex:zu,common:Vu,cube_uv_reflection_fragment:Wu,defaultnormal_vertex:Xu,displacementmap_pars_vertex:$u,displacementmap_vertex:qu,emissivemap_fragment:Yu,emissivemap_pars_fragment:Ku,colorspace_fragment:Zu,colorspace_pars_fragment:ju,envmap_fragment:Ju,envmap_common_pars_fragment:Qu,envmap_pars_fragment:tf,envmap_pars_vertex:ef,envmap_physical_pars_fragment:ff,envmap_vertex:nf,fog_vertex:sf,fog_pars_vertex:rf,fog_fragment:af,fog_pars_fragment:of,gradientmap_pars_fragment:lf,lightmap_pars_fragment:cf,lights_lambert_fragment:hf,lights_lambert_pars_fragment:df,lights_pars_begin:uf,lights_toon_fragment:pf,lights_toon_pars_fragment:mf,lights_phong_fragment:gf,lights_phong_pars_fragment:_f,lights_physical_fragment:vf,lights_physical_pars_fragment:yf,lights_fragment_begin:xf,lights_fragment_maps:Sf,lights_fragment_end:Mf,logdepthbuf_fragment:bf,logdepthbuf_pars_fragment:Ef,logdepthbuf_pars_vertex:wf,logdepthbuf_vertex:Tf,map_fragment:Af,map_pars_fragment:Cf,map_particle_fragment:Rf,map_particle_pars_fragment:Pf,metalnessmap_fragment:Lf,metalnessmap_pars_fragment:Df,morphinstance_vertex:If,morphcolor_vertex:Uf,morphnormal_vertex:Nf,morphtarget_pars_vertex:Of,morphtarget_vertex:Ff,normal_fragment_begin:kf,normal_fragment_maps:Bf,normal_pars_fragment:Hf,normal_pars_vertex:Gf,normal_vertex:zf,normalmap_pars_fragment:Vf,clearcoat_normal_fragment_begin:Wf,clearcoat_normal_fragment_maps:Xf,clearcoat_pars_fragment:$f,iridescence_pars_fragment:qf,opaque_fragment:Yf,packing:Kf,premultiplied_alpha_fragment:Zf,project_vertex:jf,dithering_fragment:Jf,dithering_pars_fragment:Qf,roughnessmap_fragment:tp,roughnessmap_pars_fragment:ep,shadowmap_pars_fragment:np,shadowmap_pars_vertex:ip,shadowmap_vertex:sp,shadowmask_pars_fragment:rp,skinbase_vertex:ap,skinning_pars_vertex:op,skinning_vertex:lp,skinnormal_vertex:cp,specularmap_fragment:hp,specularmap_pars_fragment:dp,tonemapping_fragment:up,tonemapping_pars_fragment:fp,transmission_fragment:pp,transmission_pars_fragment:mp,uv_pars_fragment:gp,uv_pars_vertex:_p,uv_vertex:vp,worldpos_vertex:yp,background_vert:xp,background_frag:Sp,backgroundCube_vert:Mp,backgroundCube_frag:bp,cube_vert:Ep,cube_frag:wp,depth_vert:Tp,depth_frag:Ap,distanceRGBA_vert:Cp,distanceRGBA_frag:Rp,equirect_vert:Pp,equirect_frag:Lp,linedashed_vert:Dp,linedashed_frag:Ip,meshbasic_vert:Up,meshbasic_frag:Np,meshlambert_vert:Op,meshlambert_frag:Fp,meshmatcap_vert:kp,meshmatcap_frag:Bp,meshnormal_vert:Hp,meshnormal_frag:Gp,meshphong_vert:zp,meshphong_frag:Vp,meshphysical_vert:Wp,meshphysical_frag:Xp,meshtoon_vert:$p,meshtoon_frag:qp,points_vert:Yp,points_frag:Kp,shadow_vert:Zp,shadow_frag:jp,sprite_vert:Jp,sprite_frag:Qp},ft={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},cn={basic:{uniforms:Oe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Oe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Oe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Oe([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Oe([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Oe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Oe([ft.points,ft.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Oe([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Oe([ft.common,ft.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Oe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Oe([ft.sprite,ft.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Oe([ft.common,ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Oe([ft.lights,ft.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};cn.physical={uniforms:Oe([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Js={r:0,b:0,g:0},si=new _n,tm=new se;function em(i,t,e,n,s,r,a){const o=new Rt(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function _(b){let v=!1;const P=g(b);P===null?p(o,c):P&&P.isColor&&(p(P,1),v=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,v){const P=g(v);P&&(P.isCubeTexture||P.mapping===pr)?(h===void 0&&(h=new St(new Te(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Zi(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),si.copy(v.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tm.makeRotationFromEuler(si)),h.material.toneMapped=ee.getTransfer(P.colorSpace)!==ae,(d!==P||u!==P.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=P,u=P.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new St(new $e(2,2),new Un({name:"BackgroundMaterial",uniforms:Zi(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ee.getTransfer(P.colorSpace)!==ae,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||u!==P.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=P,u=P.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,v){b.getRGB(Js,xc(i)),n.buffers.color.setClear(Js.r,Js.g,Js.b,v,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:_,addToRenderList:m,dispose:E}}function nm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(x,R,G,F,k){let X=!1;const V=d(F,G,R);r!==V&&(r=V,l(r.object)),X=f(x,F,G,k),X&&g(x,F,G,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(x,R,G,F),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,R,G){const F=G.wireframe===!0;let k=n[x.id];k===void 0&&(k={},n[x.id]=k);let X=k[R.id];X===void 0&&(X={},k[R.id]=X);let V=X[F];return V===void 0&&(V=u(c()),X[F]=V),V}function u(x){const R=[],G=[],F=[];for(let k=0;k<e;k++)R[k]=0,G[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:G,attributeDivisors:F,object:x,attributes:{},index:null}}function f(x,R,G,F){const k=r.attributes,X=R.attributes;let V=0;const Z=G.getAttributes();for(const H in Z)if(Z[H].location>=0){const it=k[H];let dt=X[H];if(dt===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(dt=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(dt=x.instanceColor)),it===void 0||it.attribute!==dt||dt&&it.data!==dt.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function g(x,R,G,F){const k={},X=R.attributes;let V=0;const Z=G.getAttributes();for(const H in Z)if(Z[H].location>=0){let it=X[H];it===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(it=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(it=x.instanceColor));const dt={};dt.attribute=it,it&&it.data&&(dt.data=it.data),k[H]=dt,V++}r.attributes=k,r.attributesNum=V,r.index=F}function _(){const x=r.newAttributes;for(let R=0,G=x.length;R<G;R++)x[R]=0}function m(x){p(x,0)}function p(x,R){const G=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;G[x]=1,F[x]===0&&(i.enableVertexAttribArray(x),F[x]=1),k[x]!==R&&(i.vertexAttribDivisor(x,R),k[x]=R)}function E(){const x=r.newAttributes,R=r.enabledAttributes;for(let G=0,F=R.length;G<F;G++)R[G]!==x[G]&&(i.disableVertexAttribArray(G),R[G]=0)}function b(x,R,G,F,k,X,V){V===!0?i.vertexAttribIPointer(x,R,G,k,X):i.vertexAttribPointer(x,R,G,F,k,X)}function v(x,R,G,F){_();const k=F.attributes,X=G.getAttributes(),V=R.defaultAttributeValues;for(const Z in X){const H=X[Z];if(H.location>=0){let j=k[Z];if(j===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(j=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(j=x.instanceColor)),j!==void 0){const it=j.normalized,dt=j.itemSize,mt=t.get(j);if(mt===void 0)continue;const Ft=mt.buffer,$=mt.type,st=mt.bytesPerElement,vt=$===i.INT||$===i.UNSIGNED_INT||j.gpuType===Qa;if(j.isInterleavedBufferAttribute){const at=j.data,Pt=at.stride,Dt=j.offset;if(at.isInstancedInterleavedBuffer){for(let It=0;It<H.locationSize;It++)p(H.location+It,at.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let It=0;It<H.locationSize;It++)m(H.location+It);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let It=0;It<H.locationSize;It++)b(H.location+It,dt/H.locationSize,$,it,Pt*st,(Dt+dt/H.locationSize*It)*st,vt)}else{if(j.isInstancedBufferAttribute){for(let at=0;at<H.locationSize;at++)p(H.location+at,j.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let at=0;at<H.locationSize;at++)m(H.location+at);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let at=0;at<H.locationSize;at++)b(H.location+at,dt/H.locationSize,$,it,dt*st,dt/H.locationSize*at*st,vt)}}else if(V!==void 0){const it=V[Z];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(H.location,it);break;case 3:i.vertexAttrib3fv(H.location,it);break;case 4:i.vertexAttrib4fv(H.location,it);break;default:i.vertexAttrib1fv(H.location,it)}}}}E()}function P(){L();for(const x in n){const R=n[x];for(const G in R){const F=R[G];for(const k in F)h(F[k].object),delete F[k];delete R[G]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const G in R){const F=R[G];for(const k in F)h(F[k].object),delete F[k];delete R[G]}delete n[x.id]}function C(x){for(const R in n){const G=n[R];if(G[x.id]===void 0)continue;const F=G[x.id];for(const k in F)h(F[k].object),delete F[k];delete G[x.id]}}function L(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function im(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function sm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==an&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const L=C===Ts&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==In&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==un&&!L)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:P,maxSamples:A}}function rm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Xn,o=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const E=r?0:n,b=E*4;let v=p.clippingState||null;c.value=v,v=h(g,u,b,f);for(let P=0;P!==b;++P)v[P]=e[P];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=f;b!==_;++b,v+=4)a.copy(d[b]).applyMatrix4(E,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function am(i){let t=new WeakMap;function e(a,o){return o===ma?a.mapping=Xi:o===ga&&(a.mapping=$i),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ma||o===ga)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Md(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Fi=4,cl=[.125,.215,.35,.446,.526,.582],hi=20,qr=new Dc,hl=new Rt;let Yr=null,Kr=0,Zr=0,jr=!1;const ai=(1+Math.sqrt(5))/2,Di=1/ai,dl=[new D(-ai,Di,0),new D(ai,Di,0),new D(-Di,0,ai),new D(Di,0,ai),new D(0,ai,-Di),new D(0,ai,Di),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Ka{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Yr=this._renderer.getRenderTarget(),Kr=this._renderer.getActiveCubeFace(),Zr=this._renderer.getActiveMipmapLevel(),jr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yr,Kr,Zr),this._renderer.xr.enabled=jr,t.scissorTest=!1,Qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xi||t.mapping===$i?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yr=this._renderer.getRenderTarget(),Kr=this._renderer.getActiveCubeFace(),Zr=this._renderer.getActiveMipmapLevel(),jr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Ts,format:an,colorSpace:Ki,depthBuffer:!1},s=ul(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ul(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=om(r)),this._blurMaterial=lm(r,t,e)}return s}_compileMaterial(t){const e=new St(this._lodPlanes[0],t);this._renderer.compile(e,qr)}_sceneToCubeUV(t,e,n,s){const o=new We(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(hl),h.toneMapping=Kn,h.autoClear=!1;const f=new on({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new St(new Te,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(hl),_=!0);for(let p=0;p<6;p++){const E=p%3;E===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):E===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const b=this._cubeSize;Qs(s,E*b,p>2?b:0,b,b),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Xi||t.mapping===$i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new St(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Qs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,qr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=dl[(s-r-1)%dl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new St(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*hi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):hi;m>hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hi}`);const p=[];let E=0;for(let C=0;C<hi;++C){const L=C/_,S=Math.exp(-L*L/2);p.push(S),C===0?E+=S:C<m&&(E+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/E;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;const v=this._sizeLods[s],P=3*v*(s>b-Fi?s-b+Fi:0),A=4*(this._cubeSize-v);Qs(e,P,A,3*v,2*v),c.setRenderTarget(e),c.render(d,qr)}}function om(i){const t=[],e=[],n=[];let s=i;const r=i-Fi+1+cl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Fi?c=cl[a-i+Fi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,E=new Float32Array(_*g*f),b=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,L=A>2?0:-1,S=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];E.set(S,_*g*A),b.set(u,m*g*A);const x=[A,A,A,A,A,A];v.set(x,p*g*A)}const P=new qe;P.setAttribute("position",new je(E,_)),P.setAttribute("uv",new je(b,m)),P.setAttribute("faceIndex",new je(v,p)),t.push(P),s>Fi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ul(i,t,e){const n=new fi(i,t,e);return n.texture.mapping=pr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lm(i,t,e){const n=new Float32Array(hi),s=new D(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:po(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function fl(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:po(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function pl(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function po(){return`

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
	`}function cm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===ma||c===ga,h=c===Xi||c===$i;if(l||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Ka(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ka(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function hm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ui("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dm(i,t,e,n){const s={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)t.update(u[f],i.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const E=f.array;_=f.version;for(let b=0,v=E.length;b<v;b+=3){const P=E[b+0],A=E[b+1],C=E[b+2];u.push(P,A,A,C,C,P)}}else if(g!==void 0){const E=g.array;_=g.version;for(let b=0,v=E.length/3-1;b<v;b+=3){const P=b+0,A=b+1,C=b+2;u.push(P,A,A,C,C,P)}}else return;const m=new(pc(u)?yc:vc)(u,1);m.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function um(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*a,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*_[E];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function fm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pm(i,t,e){const n=new WeakMap,s=new le;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let x=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let P=o.attributes.position.count*v,A=1;P>t.maxTextureSize&&(A=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const C=new Float32Array(P*A*4*d),L=new gc(C,P,A,d);L.type=un,L.needsUpdate=!0;const S=v*4;for(let R=0;R<d;R++){const G=p[R],F=E[R],k=b[R],X=P*A*4*R;for(let V=0;V<G.count;V++){const Z=V*S;g===!0&&(s.fromBufferAttribute(G,V),C[X+Z+0]=s.x,C[X+Z+1]=s.y,C[X+Z+2]=s.z,C[X+Z+3]=0),_===!0&&(s.fromBufferAttribute(F,V),C[X+Z+4]=s.x,C[X+Z+5]=s.y,C[X+Z+6]=s.z,C[X+Z+7]=0),m===!0&&(s.fromBufferAttribute(k,V),C[X+Z+8]=s.x,C[X+Z+9]=s.y,C[X+Z+10]=s.z,C[X+Z+11]=k.itemSize===4?s.w:1)}}u={count:d,texture:L,size:new rt(P,A)},n.set(o,u),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function mm(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const Uc=new Ie,ml=new bc(1,1),Nc=new gc,Oc=new ad,Fc=new Mc,gl=[],_l=[],vl=new Float32Array(16),yl=new Float32Array(9),xl=new Float32Array(4);function Qi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=gl[s];if(r===void 0&&(r=new Float32Array(s),gl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _r(i,t){let e=_l[t];e===void 0&&(e=new Int32Array(t),_l[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),Me(e,t)}}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),Me(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),Me(e,t)}}function xm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(Se(e,n))return;xl.set(n),i.uniformMatrix2fv(this.addr,!1,xl),Me(e,n)}}function Sm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(Se(e,n))return;yl.set(n),i.uniformMatrix3fv(this.addr,!1,yl),Me(e,n)}}function Mm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(Se(e,n))return;vl.set(n),i.uniformMatrix4fv(this.addr,!1,vl),Me(e,n)}}function bm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),Me(e,t)}}function wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),Me(e,t)}}function Tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),Me(e,t)}}function Am(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),Me(e,t)}}function Rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),Me(e,t)}}function Pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),Me(e,t)}}function Lm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ml.compareFunction=fc,r=ml):r=Uc,e.setTexture2D(t||r,s)}function Dm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Oc,s)}function Im(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Fc,s)}function Um(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nc,s)}function Nm(i){switch(i){case 5126:return gm;case 35664:return _m;case 35665:return vm;case 35666:return ym;case 35674:return xm;case 35675:return Sm;case 35676:return Mm;case 5124:case 35670:return bm;case 35667:case 35671:return Em;case 35668:case 35672:return wm;case 35669:case 35673:return Tm;case 5125:return Am;case 36294:return Cm;case 36295:return Rm;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Dm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Um}}function Om(i,t){i.uniform1fv(this.addr,t)}function Fm(i,t){const e=Qi(t,this.size,2);i.uniform2fv(this.addr,e)}function km(i,t){const e=Qi(t,this.size,3);i.uniform3fv(this.addr,e)}function Bm(i,t){const e=Qi(t,this.size,4);i.uniform4fv(this.addr,e)}function Hm(i,t){const e=Qi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Gm(i,t){const e=Qi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zm(i,t){const e=Qi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vm(i,t){i.uniform1iv(this.addr,t)}function Wm(i,t){i.uniform2iv(this.addr,t)}function Xm(i,t){i.uniform3iv(this.addr,t)}function $m(i,t){i.uniform4iv(this.addr,t)}function qm(i,t){i.uniform1uiv(this.addr,t)}function Ym(i,t){i.uniform2uiv(this.addr,t)}function Km(i,t){i.uniform3uiv(this.addr,t)}function Zm(i,t){i.uniform4uiv(this.addr,t)}function jm(i,t,e){const n=this.cache,s=t.length,r=_r(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Uc,r[a])}function Jm(i,t,e){const n=this.cache,s=t.length,r=_r(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Oc,r[a])}function Qm(i,t,e){const n=this.cache,s=t.length,r=_r(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Fc,r[a])}function tg(i,t,e){const n=this.cache,s=t.length,r=_r(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Nc,r[a])}function eg(i){switch(i){case 5126:return Om;case 35664:return Fm;case 35665:return km;case 35666:return Bm;case 35674:return Hm;case 35675:return Gm;case 35676:return zm;case 5124:case 35670:return Vm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return $m;case 5125:return qm;case 36294:return Ym;case 36295:return Km;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return tg}}class ng{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nm(e.type)}}class ig{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eg(e.type)}}class sg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Jr=/(\w+)(\])?(\[|\.)?/g;function Sl(i,t){i.seq.push(t),i.map[t.id]=t}function rg(i,t,e){const n=i.name,s=n.length;for(Jr.lastIndex=0;;){const r=Jr.exec(n),a=Jr.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Sl(e,l===void 0?new ng(o,i,t):new ig(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new sg(o),Sl(e,d)),e=d}}}class or{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);rg(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Ml(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ag=37297;let og=0;function lg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const bl=new qt;function cg(i){ee._getMatrix(bl,ee.workingColorSpace,i);const t=`mat3( ${bl.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case cr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function El(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+lg(i.getShaderSource(t),a)}else return s}function hg(i,t){const e=cg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function dg(i,t){let e;switch(t){case vh:e="Linear";break;case yh:e="Reinhard";break;case xh:e="Cineon";break;case ec:e="ACESFilmic";break;case Mh:e="AgX";break;case bh:e="Neutral";break;case Sh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const tr=new D;function ug(){ee.getLuminanceCoefficients(tr);const i=tr.x.toFixed(4),t=tr.y.toFixed(4),e=tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ds).join(`
`)}function pg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ds(i){return i!==""}function wl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Za(i){return i.replace(gg,vg)}const _g=new Map;function vg(i,t){let e=Zt[t];if(e===void 0){const n=_g.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Za(e)}const yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Al(i){return i.replace(yg,xg)}function xg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Sg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ql?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tn&&(t="SHADOWMAP_TYPE_VSM"),t}function Mg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case $i:t="ENVMAP_TYPE_CUBE";break;case pr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case $i:t="ENVMAP_MODE_REFRACTION";break}return t}function Eg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tc:t="ENVMAP_BLENDING_MULTIPLY";break;case gh:t="ENVMAP_BLENDING_MIX";break;case _h:t="ENVMAP_BLENDING_ADD";break}return t}function wg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Tg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Sg(e),l=Mg(e),h=bg(e),d=Eg(e),u=wg(e),f=fg(e),g=pg(r),_=s.createProgram();let m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ds).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ds).join(`
`),p.length>0&&(p+=`
`)):(m=[Cl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),p=[Cl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?dg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,hg("linearToOutputTexel",e.outputColorSpace),ug(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ds).join(`
`)),a=Za(a),a=wl(a,e),a=Tl(a,e),o=Za(o),o=wl(o,e),o=Tl(o,e),a=Al(a),o=Al(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ro?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ro?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=E+m+a,v=E+p+o,P=Ml(s,s.VERTEX_SHADER,b),A=Ml(s,s.FRAGMENT_SHADER,v);s.attachShader(_,P),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(R){if(i.debug.checkShaderErrors){const G=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(P).trim(),k=s.getShaderInfoLog(A).trim();let X=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,A);else{const Z=El(s,P,"vertex"),H=El(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+Z+`
`+H)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(F===""||k==="")&&(V=!1);V&&(R.diagnostics={runnable:X,programLog:G,vertexShader:{log:F,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(P),s.deleteShader(A),L=new or(s,_),S=mg(s,_)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,ag)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=og++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=A,this}let Ag=0;class Cg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Rg(t),e.set(t,n)),n}}class Rg{constructor(t){this.id=Ag++,this.code=t,this.usedTimes=0}}function Pg(i,t,e,n,s,r,a){const o=new lo,c=new Cg,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,x,R,G,F){const k=G.fog,X=F.geometry,V=S.isMeshStandardMaterial?G.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||V),H=Z&&Z.mapping===pr?Z.image.height:null,j=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const it=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,dt=it!==void 0?it.length:0;let mt=0;X.morphAttributes.position!==void 0&&(mt=1),X.morphAttributes.normal!==void 0&&(mt=2),X.morphAttributes.color!==void 0&&(mt=3);let Ft,$,st,vt;if(j){const re=cn[j];Ft=re.vertexShader,$=re.fragmentShader}else Ft=S.vertexShader,$=S.fragmentShader,c.update(S),st=c.getVertexShaderID(S),vt=c.getFragmentShaderID(S);const at=i.getRenderTarget(),Pt=i.state.buffers.depth.getReversed(),Dt=F.isInstancedMesh===!0,It=F.isBatchedMesh===!0,Ht=!!S.map,J=!!S.matcap,ct=!!Z,T=!!S.aoMap,Ut=!!S.lightMap,ot=!!S.bumpMap,Et=!!S.normalMap,ut=!!S.displacementMap,Bt=!!S.emissiveMap,yt=!!S.metalnessMap,w=!!S.roughnessMap,y=S.anisotropy>0,B=S.clearcoat>0,Q=S.dispersion>0,nt=S.iridescence>0,tt=S.sheen>0,Lt=S.transmission>0,pt=y&&!!S.anisotropyMap,bt=B&&!!S.clearcoatMap,jt=B&&!!S.clearcoatNormalMap,ht=B&&!!S.clearcoatRoughnessMap,Tt=nt&&!!S.iridescenceMap,kt=nt&&!!S.iridescenceThicknessMap,Gt=tt&&!!S.sheenColorMap,At=tt&&!!S.sheenRoughnessMap,Jt=!!S.specularMap,Kt=!!S.specularColorMap,ce=!!S.specularIntensityMap,U=Lt&&!!S.transmissionMap,gt=Lt&&!!S.thicknessMap,q=!!S.gradientMap,et=!!S.alphaMap,Mt=S.alphaTest>0,xt=!!S.alphaHash,$t=!!S.extensions;let pe=Kn;S.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(pe=i.toneMapping);const Ce={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:Ft,fragmentShader:$,defines:S.defines,customVertexShaderID:st,customFragmentShaderID:vt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:It,batchingColor:It&&F._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&F.instanceColor!==null,instancingMorph:Dt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Ki,alphaToCoverage:!!S.alphaToCoverage,map:Ht,matcap:J,envMap:ct,envMapMode:ct&&Z.mapping,envMapCubeUVHeight:H,aoMap:T,lightMap:Ut,bumpMap:ot,normalMap:Et,displacementMap:u&&ut,emissiveMap:Bt,normalMapObjectSpace:Et&&S.normalMapType===Ah,normalMapTangentSpace:Et&&S.normalMapType===uc,metalnessMap:yt,roughnessMap:w,anisotropy:y,anisotropyMap:pt,clearcoat:B,clearcoatMap:bt,clearcoatNormalMap:jt,clearcoatRoughnessMap:ht,dispersion:Q,iridescence:nt,iridescenceMap:Tt,iridescenceThicknessMap:kt,sheen:tt,sheenColorMap:Gt,sheenRoughnessMap:At,specularMap:Jt,specularColorMap:Kt,specularIntensityMap:ce,transmission:Lt,transmissionMap:U,thicknessMap:gt,gradientMap:q,opaque:S.transparent===!1&&S.blending===Hi&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:Mt,alphaHash:xt,combine:S.combine,mapUv:Ht&&_(S.map.channel),aoMapUv:T&&_(S.aoMap.channel),lightMapUv:Ut&&_(S.lightMap.channel),bumpMapUv:ot&&_(S.bumpMap.channel),normalMapUv:Et&&_(S.normalMap.channel),displacementMapUv:ut&&_(S.displacementMap.channel),emissiveMapUv:Bt&&_(S.emissiveMap.channel),metalnessMapUv:yt&&_(S.metalnessMap.channel),roughnessMapUv:w&&_(S.roughnessMap.channel),anisotropyMapUv:pt&&_(S.anisotropyMap.channel),clearcoatMapUv:bt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:jt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:At&&_(S.sheenRoughnessMap.channel),specularMapUv:Jt&&_(S.specularMap.channel),specularColorMapUv:Kt&&_(S.specularColorMap.channel),specularIntensityMapUv:ce&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:gt&&_(S.thicknessMap.channel),alphaMapUv:et&&_(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Et||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(Ht||et),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Pt,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:mt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Ht&&S.map.isVideoTexture===!0&&ee.getTransfer(S.map.colorSpace)===ae,decodeVideoTextureEmissive:Bt&&S.emissiveMap.isVideoTexture===!0&&ee.getTransfer(S.emissiveMap.colorSpace)===ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===hn,flipSided:S.side===ke,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:$t&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&S.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)x.push(R),x.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(E(x,S),b(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function E(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function b(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const x=g[S.type];let R;if(x){const G=cn[x];R=vd.clone(G.uniforms)}else R=S.uniforms;return R}function P(S,x){let R;for(let G=0,F=h.length;G<F;G++){const k=h[G];if(k.cacheKey===x){R=k,++R.usedTimes;break}}return R===void 0&&(R=new Tg(i,x,S,r),h.push(R)),R}function A(S){if(--S.usedTimes===0){const x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:L}}function Lg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Rl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,u,f,g,_,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function o(d,u,f,g,_,m){const p=a(d,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(d,u,f,g,_,m){const p=a(d,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||Dg),n.length>1&&n.sort(u||Rl),s.length>1&&s.sort(u||Rl)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Ig(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Pl,i.set(n,[a])):s>=r.length?(a=new Pl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ug(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Rt};break;case"SpotLight":e={position:new D,direction:new D,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Ng(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Og=0;function Fg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kg(i){const t=new Ug,e=Ng(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new se,a=new se;function o(l){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,E=0,b=0,v=0,P=0,A=0,C=0;l.sort(Fg);for(let S=0,x=l.length;S<x;S++){const R=l[S],G=R.color,F=R.intensity,k=R.distance,X=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=G.r*F,d+=G.g*F,u+=G.b*F;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],F);C++}else if(R.isDirectionalLight){const V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,H=e.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=R.shadow.matrix,E++}n.directional[f]=V,f++}else if(R.isSpotLight){const V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(G).multiplyScalar(F),V.distance=k,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[_]=V;const Z=R.shadow;if(R.map&&(n.spotLightMap[P]=R.map,P++,Z.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[_]=Z.matrix,R.castShadow){const H=e.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=X,v++}_++}else if(R.isRectAreaLight){const V=t.get(R);V.color.copy(G).multiplyScalar(F),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=V,m++}else if(R.isPointLight){const V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){const Z=R.shadow,H=e.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=V,g++}else if(R.isHemisphereLight){const V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(F),V.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==E||L.numPointShadows!==b||L.numSpotShadows!==v||L.numSpotMaps!==P||L.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,L.directionalLength=f,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=E,L.numPointShadows=b,L.numSpotShadows=v,L.numSpotMaps=P,L.numLightProbes=C,n.version=Og++)}function c(l,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){const b=l[p];if(b.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(b.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function Ll(i){const t=new kg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Bg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Ll(i),t.set(s,[o])):r>=a.length?(o=new Ll(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gg=`uniform sampler2D shadow_pass;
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
}`;function zg(i,t,e){let n=new co;const s=new rt,r=new rt,a=new le,o=new lu({depthPacking:Th}),c=new cu,l={},h=e.maxTextureSize,d={[Dn]:ke,[ke]:Dn,[hn]:hn},u=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Hg,fragmentShader:Gg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new qe;g.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new St(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jl;let p=this.type;this.render=function(A,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const S=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Rn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const F=p!==Tn&&this.type===Tn,k=p===Tn&&this.type!==Tn;for(let X=0,V=A.length;X<V;X++){const Z=A[X],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const j=H.getFrameExtents();if(s.multiply(j),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,H.mapSize.y=r.y)),H.map===null||F===!0||k===!0){const dt=this.type!==Tn?{minFilter:Xe,magFilter:Xe}:{};H.map!==null&&H.map.dispose(),H.map=new fi(s.x,s.y,dt),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const it=H.getViewportCount();for(let dt=0;dt<it;dt++){const mt=H.getViewport(dt);a.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),G.viewport(a),H.updateMatrices(Z,dt),n=H.getFrustum(),v(C,L,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===Tn&&E(H,L),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,x,R)};function E(A,C){const L=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new fi(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,L,u,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,L,f,_,null)}function b(A,C,L,S){let x=null;const R=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)x=R;else if(x=L.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const G=x.uuid,F=C.uuid;let k=l[G];k===void 0&&(k={},l[G]=k);let X=k[F];X===void 0&&(X=x.clone(),k[F]=X,C.addEventListener("dispose",P)),x=X}if(x.visible=C.visible,x.wireframe=C.wireframe,S===Tn?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:d[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const G=i.properties.get(x);G.light=L}return x}function v(A,C,L,S,x){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===Tn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const F=t.update(A),k=A.material;if(Array.isArray(k)){const X=F.groups;for(let V=0,Z=X.length;V<Z;V++){const H=X[V],j=k[H.materialIndex];if(j&&j.visible){const it=b(A,j,S,x);A.onBeforeShadow(i,A,C,L,F,it,H),i.renderBufferDirect(L,null,F,it,A,H),A.onAfterShadow(i,A,C,L,F,it,H)}}}else if(k.visible){const X=b(A,k,S,x);A.onBeforeShadow(i,A,C,L,F,X,null),i.renderBufferDirect(L,null,F,X,A,null),A.onAfterShadow(i,A,C,L,F,X,null)}}const G=A.children;for(let F=0,k=G.length;F<k;F++)v(G[F],C,L,S,x)}function P(A){A.target.removeEventListener("dispose",P);for(const L in l){const S=l[L],x=A.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const Vg={[la]:ca,[ha]:fa,[da]:pa,[Wi]:ua,[ca]:la,[fa]:ha,[pa]:da,[ua]:Wi};function Wg(i,t){function e(){let U=!1;const gt=new le;let q=null;const et=new le(0,0,0,0);return{setMask:function(Mt){q!==Mt&&!U&&(i.colorMask(Mt,Mt,Mt,Mt),q=Mt)},setLocked:function(Mt){U=Mt},setClear:function(Mt,xt,$t,pe,Ce){Ce===!0&&(Mt*=pe,xt*=pe,$t*=pe),gt.set(Mt,xt,$t,pe),et.equals(gt)===!1&&(i.clearColor(Mt,xt,$t,pe),et.copy(gt))},reset:function(){U=!1,q=null,et.set(-1,0,0,0)}}}function n(){let U=!1,gt=!1,q=null,et=null,Mt=null;return{setReversed:function(xt){if(gt!==xt){const $t=t.get("EXT_clip_control");gt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const pe=Mt;Mt=null,this.setClear(pe)}gt=xt},getReversed:function(){return gt},setTest:function(xt){xt?at(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(xt){q!==xt&&!U&&(i.depthMask(xt),q=xt)},setFunc:function(xt){if(gt&&(xt=Vg[xt]),et!==xt){switch(xt){case la:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case ha:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case da:i.depthFunc(i.EQUAL);break;case ua:i.depthFunc(i.GEQUAL);break;case fa:i.depthFunc(i.GREATER);break;case pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=xt}},setLocked:function(xt){U=xt},setClear:function(xt){Mt!==xt&&(gt&&(xt=1-xt),i.clearDepth(xt),Mt=xt)},reset:function(){U=!1,q=null,et=null,Mt=null,gt=!1}}}function s(){let U=!1,gt=null,q=null,et=null,Mt=null,xt=null,$t=null,pe=null,Ce=null;return{setTest:function(re){U||(re?at(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(re){gt!==re&&!U&&(i.stencilMask(re),gt=re)},setFunc:function(re,Je,xn){(q!==re||et!==Je||Mt!==xn)&&(i.stencilFunc(re,Je,xn),q=re,et=Je,Mt=xn)},setOp:function(re,Je,xn){(xt!==re||$t!==Je||pe!==xn)&&(i.stencilOp(re,Je,xn),xt=re,$t=Je,pe=xn)},setLocked:function(re){U=re},setClear:function(re){Ce!==re&&(i.clearStencil(re),Ce=re)},reset:function(){U=!1,gt=null,q=null,et=null,Mt=null,xt=null,$t=null,pe=null,Ce=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,b=null,v=null,P=null,A=null,C=new Rt(0,0,0),L=0,S=!1,x=null,R=null,G=null,F=null,k=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Z=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=Z>=2);let j=null,it={};const dt=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),Ft=new le().fromArray(dt),$=new le().fromArray(mt);function st(U,gt,q,et){const Mt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(U,xt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<q;$t++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(gt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return xt}const vt={};vt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(Wi),ot(!1),Et(bo),at(i.CULL_FACE),T(Rn);function at(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Pt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Dt(U,gt){return d[U]!==gt?(i.bindFramebuffer(U,gt),d[U]=gt,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=gt),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function It(U,gt){let q=f,et=!1;if(U){q=u.get(gt),q===void 0&&(q=[],u.set(gt,q));const Mt=U.textures;if(q.length!==Mt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,$t=Mt.length;xt<$t;xt++)q[xt]=i.COLOR_ATTACHMENT0+xt;q.length=Mt.length,et=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,et=!0);et&&i.drawBuffers(q)}function Ht(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const J={[ci]:i.FUNC_ADD,[Qc]:i.FUNC_SUBTRACT,[th]:i.FUNC_REVERSE_SUBTRACT};J[eh]=i.MIN,J[nh]=i.MAX;const ct={[ih]:i.ZERO,[sh]:i.ONE,[rh]:i.SRC_COLOR,[aa]:i.SRC_ALPHA,[dh]:i.SRC_ALPHA_SATURATE,[ch]:i.DST_COLOR,[oh]:i.DST_ALPHA,[ah]:i.ONE_MINUS_SRC_COLOR,[oa]:i.ONE_MINUS_SRC_ALPHA,[hh]:i.ONE_MINUS_DST_COLOR,[lh]:i.ONE_MINUS_DST_ALPHA,[uh]:i.CONSTANT_COLOR,[fh]:i.ONE_MINUS_CONSTANT_COLOR,[ph]:i.CONSTANT_ALPHA,[mh]:i.ONE_MINUS_CONSTANT_ALPHA};function T(U,gt,q,et,Mt,xt,$t,pe,Ce,re){if(U===Rn){_===!0&&(Pt(i.BLEND),_=!1);return}if(_===!1&&(at(i.BLEND),_=!0),U!==Jc){if(U!==m||re!==S){if((p!==ci||v!==ci)&&(i.blendEquation(i.FUNC_ADD),p=ci,v=ci),re)switch(U){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eo:i.blendFunc(i.ONE,i.ONE);break;case wo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case To:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case To:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,b=null,P=null,A=null,C.set(0,0,0),L=0,m=U,S=re}return}Mt=Mt||gt,xt=xt||q,$t=$t||et,(gt!==p||Mt!==v)&&(i.blendEquationSeparate(J[gt],J[Mt]),p=gt,v=Mt),(q!==E||et!==b||xt!==P||$t!==A)&&(i.blendFuncSeparate(ct[q],ct[et],ct[xt],ct[$t]),E=q,b=et,P=xt,A=$t),(pe.equals(C)===!1||Ce!==L)&&(i.blendColor(pe.r,pe.g,pe.b,Ce),C.copy(pe),L=Ce),m=U,S=!1}function Ut(U,gt){U.side===hn?Pt(i.CULL_FACE):at(i.CULL_FACE);let q=U.side===ke;gt&&(q=!q),ot(q),U.blending===Hi&&U.transparent===!1?T(Rn):T(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const et=U.stencilWrite;o.setTest(et),et&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Bt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(U){x!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),x=U)}function Et(U){U!==Zc?(at(i.CULL_FACE),U!==R&&(U===bo?i.cullFace(i.BACK):U===jc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),R=U}function ut(U){U!==G&&(V&&i.lineWidth(U),G=U)}function Bt(U,gt,q){U?(at(i.POLYGON_OFFSET_FILL),(F!==gt||k!==q)&&(i.polygonOffset(gt,q),F=gt,k=q)):Pt(i.POLYGON_OFFSET_FILL)}function yt(U){U?at(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function w(U){U===void 0&&(U=i.TEXTURE0+X-1),j!==U&&(i.activeTexture(U),j=U)}function y(U,gt,q){q===void 0&&(j===null?q=i.TEXTURE0+X-1:q=j);let et=it[q];et===void 0&&(et={type:void 0,texture:void 0},it[q]=et),(et.type!==U||et.texture!==gt)&&(j!==q&&(i.activeTexture(q),j=q),i.bindTexture(U,gt||vt[U]),et.type=U,et.texture=gt)}function B(){const U=it[j];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function kt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Gt(U){Ft.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Ft.copy(U))}function At(U){$.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function Jt(U,gt){let q=l.get(gt);q===void 0&&(q=new WeakMap,l.set(gt,q));let et=q.get(U);et===void 0&&(et=i.getUniformBlockIndex(gt,U.name),q.set(U,et))}function Kt(U,gt){const et=l.get(gt).get(U);c.get(gt)!==et&&(i.uniformBlockBinding(gt,et,U.__bindingPointIndex),c.set(gt,et))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,it={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,b=null,v=null,P=null,A=null,C=new Rt(0,0,0),L=0,S=!1,x=null,R=null,G=null,F=null,k=null,Ft.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Pt,bindFramebuffer:Dt,drawBuffers:It,useProgram:Ht,setBlending:T,setMaterial:Ut,setFlipSided:ot,setCullFace:Et,setLineWidth:ut,setPolygonOffset:Bt,setScissorTest:yt,activeTexture:w,bindTexture:y,unbindTexture:B,compressedTexImage2D:Q,compressedTexImage3D:nt,texImage2D:Tt,texImage3D:kt,updateUBOMapping:Jt,uniformBlockBinding:Kt,texStorage2D:jt,texStorage3D:ht,texSubImage2D:tt,texSubImage3D:Lt,compressedTexSubImage2D:pt,compressedTexSubImage3D:bt,scissor:Gt,viewport:At,reset:ce}}function Xg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return f?new OffscreenCanvas(w,y):dr("canvas")}function _(w,y,B){let Q=1;const nt=yt(w);if((nt.width>B||nt.height>B)&&(Q=B/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const tt=Math.floor(Q*nt.width),Lt=Math.floor(Q*nt.height);d===void 0&&(d=g(tt,Lt));const pt=y?g(tt,Lt):d;return pt.width=tt,pt.height=Lt,pt.getContext("2d").drawImage(w,0,0,tt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+tt+"x"+Lt+")."),pt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(w,y,B,Q,nt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let tt=y;if(y===i.RED&&(B===i.FLOAT&&(tt=i.R32F),B===i.HALF_FLOAT&&(tt=i.R16F),B===i.UNSIGNED_BYTE&&(tt=i.R8)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(tt=i.R8UI),B===i.UNSIGNED_SHORT&&(tt=i.R16UI),B===i.UNSIGNED_INT&&(tt=i.R32UI),B===i.BYTE&&(tt=i.R8I),B===i.SHORT&&(tt=i.R16I),B===i.INT&&(tt=i.R32I)),y===i.RG&&(B===i.FLOAT&&(tt=i.RG32F),B===i.HALF_FLOAT&&(tt=i.RG16F),B===i.UNSIGNED_BYTE&&(tt=i.RG8)),y===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(tt=i.RG8UI),B===i.UNSIGNED_SHORT&&(tt=i.RG16UI),B===i.UNSIGNED_INT&&(tt=i.RG32UI),B===i.BYTE&&(tt=i.RG8I),B===i.SHORT&&(tt=i.RG16I),B===i.INT&&(tt=i.RG32I)),y===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),B===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),B===i.UNSIGNED_INT&&(tt=i.RGB32UI),B===i.BYTE&&(tt=i.RGB8I),B===i.SHORT&&(tt=i.RGB16I),B===i.INT&&(tt=i.RGB32I)),y===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),B===i.UNSIGNED_INT&&(tt=i.RGBA32UI),B===i.BYTE&&(tt=i.RGBA8I),B===i.SHORT&&(tt=i.RGBA16I),B===i.INT&&(tt=i.RGBA32I)),y===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),y===i.RGBA){const Lt=nt?cr:ee.getTransfer(Q);B===i.FLOAT&&(tt=i.RGBA32F),B===i.HALF_FLOAT&&(tt=i.RGBA16F),B===i.UNSIGNED_BYTE&&(tt=Lt===ae?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(w,y){let B;return w?y===null||y===ui||y===qi?B=i.DEPTH24_STENCIL8:y===un?B=i.DEPTH32F_STENCIL8:y===vs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ui||y===qi?B=i.DEPTH_COMPONENT24:y===un?B=i.DEPTH_COMPONENT32F:y===vs&&(B=i.DEPTH_COMPONENT16),B}function P(w,y){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Xe&&w.minFilter!==dn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function A(w){const y=w.target;y.removeEventListener("dispose",A),L(y),y.isVideoTexture&&h.delete(y)}function C(w){const y=w.target;y.removeEventListener("dispose",C),x(y)}function L(w){const y=n.get(w);if(y.__webglInit===void 0)return;const B=w.source,Q=u.get(B);if(Q){const nt=Q[y.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(w),Object.keys(Q).length===0&&u.delete(B)}n.remove(w)}function S(w){const y=n.get(w);i.deleteTexture(y.__webglTexture);const B=w.source,Q=u.get(B);delete Q[y.__cacheKey],a.memory.textures--}function x(w){const y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let nt=0;nt<y.__webglFramebuffer[Q].length;nt++)i.deleteFramebuffer(y.__webglFramebuffer[Q][nt]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const B=w.textures;for(let Q=0,nt=B.length;Q<nt;Q++){const tt=n.get(B[Q]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(B[Q])}n.remove(w)}let R=0;function G(){R=0}function F(){const w=R;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function k(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function X(w,y){const B=n.get(w);if(w.isVideoTexture&&ut(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){const Q=w.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,w,y);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function V(w,y){const B=n.get(w);if(w.version>0&&B.__version!==w.version){$(B,w,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function Z(w,y){const B=n.get(w);if(w.version>0&&B.__version!==w.version){$(B,w,y);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function H(w,y){const B=n.get(w);if(w.version>0&&B.__version!==w.version){st(B,w,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}const j={[_s]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[_a]:i.MIRRORED_REPEAT},it={[Xe]:i.NEAREST,[Eh]:i.NEAREST_MIPMAP_NEAREST,[Ps]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[xr]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},dt={[Ch]:i.NEVER,[Uh]:i.ALWAYS,[Rh]:i.LESS,[fc]:i.LEQUAL,[Ph]:i.EQUAL,[Ih]:i.GEQUAL,[Lh]:i.GREATER,[Dh]:i.NOTEQUAL};function mt(w,y){if(y.type===un&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===dn||y.magFilter===xr||y.magFilter===Ps||y.magFilter===Yn||y.minFilter===dn||y.minFilter===xr||y.minFilter===Ps||y.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,j[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,j[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,j[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,it[y.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,it[y.minFilter]),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,dt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Xe||y.minFilter!==Ps&&y.minFilter!==Yn||y.type===un&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ft(w,y){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",A));const Q=y.source;let nt=u.get(Q);nt===void 0&&(nt={},u.set(Q,nt));const tt=k(y);if(tt!==w.__cacheKey){nt[tt]===void 0&&(nt[tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),nt[tt].usedTimes++;const Lt=nt[w.__cacheKey];Lt!==void 0&&(nt[w.__cacheKey].usedTimes--,Lt.usedTimes===0&&S(y)),w.__cacheKey=tt,w.__webglTexture=nt[tt].texture}return B}function $(w,y,B){let Q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=i.TEXTURE_3D);const nt=Ft(w,y),tt=y.source;e.bindTexture(Q,w.__webglTexture,i.TEXTURE0+B);const Lt=n.get(tt);if(tt.version!==Lt.__version||nt===!0){e.activeTexture(i.TEXTURE0+B);const pt=ee.getPrimaries(ee.workingColorSpace),bt=y.colorSpace===$n?null:ee.getPrimaries(y.colorSpace),jt=y.colorSpace===$n||pt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let ht=_(y.image,!1,s.maxTextureSize);ht=Bt(y,ht);const Tt=r.convert(y.format,y.colorSpace),kt=r.convert(y.type);let Gt=b(y.internalFormat,Tt,kt,y.colorSpace,y.isVideoTexture);mt(Q,y);let At;const Jt=y.mipmaps,Kt=y.isVideoTexture!==!0,ce=Lt.__version===void 0||nt===!0,U=tt.dataReady,gt=P(y,ht);if(y.isDepthTexture)Gt=v(y.format===Yi,y.type),ce&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,Gt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Gt,ht.width,ht.height,0,Tt,kt,null));else if(y.isDataTexture)if(Jt.length>0){Kt&&ce&&e.texStorage2D(i.TEXTURE_2D,gt,Gt,Jt[0].width,Jt[0].height);for(let q=0,et=Jt.length;q<et;q++)At=Jt[q],Kt?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,At.width,At.height,Tt,kt,At.data):e.texImage2D(i.TEXTURE_2D,q,Gt,At.width,At.height,0,Tt,kt,At.data);y.generateMipmaps=!1}else Kt?(ce&&e.texStorage2D(i.TEXTURE_2D,gt,Gt,ht.width,ht.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,Tt,kt,ht.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,ht.width,ht.height,0,Tt,kt,ht.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Kt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Gt,Jt[0].width,Jt[0].height,ht.depth);for(let q=0,et=Jt.length;q<et;q++)if(At=Jt[q],y.format!==an)if(Tt!==null)if(Kt){if(U)if(y.layerUpdates.size>0){const Mt=ll(At.width,At.height,y.format,y.type);for(const xt of y.layerUpdates){const $t=At.data.subarray(xt*Mt/At.data.BYTES_PER_ELEMENT,(xt+1)*Mt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,xt,At.width,At.height,1,Tt,$t)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,At.width,At.height,ht.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Gt,At.width,At.height,ht.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,At.width,At.height,ht.depth,Tt,kt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Gt,At.width,At.height,ht.depth,0,Tt,kt,At.data)}else{Kt&&ce&&e.texStorage2D(i.TEXTURE_2D,gt,Gt,Jt[0].width,Jt[0].height);for(let q=0,et=Jt.length;q<et;q++)At=Jt[q],y.format!==an?Tt!==null?Kt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Gt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,At.width,At.height,Tt,kt,At.data):e.texImage2D(i.TEXTURE_2D,q,Gt,At.width,At.height,0,Tt,kt,At.data)}else if(y.isDataArrayTexture)if(Kt){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Gt,ht.width,ht.height,ht.depth),U)if(y.layerUpdates.size>0){const q=ll(ht.width,ht.height,y.format,y.type);for(const et of y.layerUpdates){const Mt=ht.data.subarray(et*q/ht.data.BYTES_PER_ELEMENT,(et+1)*q/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ht.width,ht.height,1,Tt,kt,Mt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Tt,kt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,ht.width,ht.height,ht.depth,0,Tt,kt,ht.data);else if(y.isData3DTexture)Kt?(ce&&e.texStorage3D(i.TEXTURE_3D,gt,Gt,ht.width,ht.height,ht.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Tt,kt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,ht.width,ht.height,ht.depth,0,Tt,kt,ht.data);else if(y.isFramebufferTexture){if(ce)if(Kt)e.texStorage2D(i.TEXTURE_2D,gt,Gt,ht.width,ht.height);else{let q=ht.width,et=ht.height;for(let Mt=0;Mt<gt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Gt,q,et,0,Tt,kt,null),q>>=1,et>>=1}}else if(Jt.length>0){if(Kt&&ce){const q=yt(Jt[0]);e.texStorage2D(i.TEXTURE_2D,gt,Gt,q.width,q.height)}for(let q=0,et=Jt.length;q<et;q++)At=Jt[q],Kt?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Tt,kt,At):e.texImage2D(i.TEXTURE_2D,q,Gt,Tt,kt,At);y.generateMipmaps=!1}else if(Kt){if(ce){const q=yt(ht);e.texStorage2D(i.TEXTURE_2D,gt,Gt,q.width,q.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,kt,ht)}else e.texImage2D(i.TEXTURE_2D,0,Gt,Tt,kt,ht);m(y)&&p(Q),Lt.__version=tt.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function st(w,y,B){if(y.image.length!==6)return;const Q=Ft(w,y),nt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);const tt=n.get(nt);if(nt.version!==tt.__version||Q===!0){e.activeTexture(i.TEXTURE0+B);const Lt=ee.getPrimaries(ee.workingColorSpace),pt=y.colorSpace===$n?null:ee.getPrimaries(y.colorSpace),bt=y.colorSpace===$n||Lt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const jt=y.isCompressedTexture||y.image[0].isCompressedTexture,ht=y.image[0]&&y.image[0].isDataTexture,Tt=[];for(let et=0;et<6;et++)!jt&&!ht?Tt[et]=_(y.image[et],!0,s.maxCubemapSize):Tt[et]=ht?y.image[et].image:y.image[et],Tt[et]=Bt(y,Tt[et]);const kt=Tt[0],Gt=r.convert(y.format,y.colorSpace),At=r.convert(y.type),Jt=b(y.internalFormat,Gt,At,y.colorSpace),Kt=y.isVideoTexture!==!0,ce=tt.__version===void 0||Q===!0,U=nt.dataReady;let gt=P(y,kt);mt(i.TEXTURE_CUBE_MAP,y);let q;if(jt){Kt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Jt,kt.width,kt.height);for(let et=0;et<6;et++){q=Tt[et].mipmaps;for(let Mt=0;Mt<q.length;Mt++){const xt=q[Mt];y.format!==an?Gt!==null?Kt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,xt.width,xt.height,Gt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,Jt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,xt.width,xt.height,Gt,At,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,Jt,xt.width,xt.height,0,Gt,At,xt.data)}}}else{if(q=y.mipmaps,Kt&&ce){q.length>0&&gt++;const et=yt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Jt,et.width,et.height)}for(let et=0;et<6;et++)if(ht){Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Tt[et].width,Tt[et].height,Gt,At,Tt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Jt,Tt[et].width,Tt[et].height,0,Gt,At,Tt[et].data);for(let Mt=0;Mt<q.length;Mt++){const $t=q[Mt].image[et].image;Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,$t.width,$t.height,Gt,At,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,Jt,$t.width,$t.height,0,Gt,At,$t.data)}}else{Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Gt,At,Tt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Jt,Gt,At,Tt[et]);for(let Mt=0;Mt<q.length;Mt++){const xt=q[Mt];Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,Gt,At,xt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,Jt,Gt,At,xt.image[et])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),tt.__version=nt.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function vt(w,y,B,Q,nt,tt){const Lt=r.convert(B.format,B.colorSpace),pt=r.convert(B.type),bt=b(B.internalFormat,Lt,pt,B.colorSpace),jt=n.get(y),ht=n.get(B);if(ht.__renderTarget=y,!jt.__hasExternalTextures){const Tt=Math.max(1,y.width>>tt),kt=Math.max(1,y.height>>tt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,tt,bt,Tt,kt,y.depth,0,Lt,pt,null):e.texImage2D(nt,tt,bt,Tt,kt,0,Lt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),Et(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,nt,ht.__webglTexture,0,ot(y)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,nt,ht.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(w,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer){const Q=y.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,tt=v(y.stencilBuffer,nt),Lt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=ot(y);Et(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,tt,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,tt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,tt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,w)}else{const Q=y.textures;for(let nt=0;nt<Q.length;nt++){const tt=Q[nt],Lt=r.convert(tt.format,tt.colorSpace),pt=r.convert(tt.type),bt=b(tt.internalFormat,Lt,pt,tt.colorSpace),jt=ot(y);B&&Et(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,bt,y.width,y.height):Et(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,bt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,bt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(y.depthTexture);Q.__renderTarget=y,(!Q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X(y.depthTexture,0);const nt=Q.__webglTexture,tt=ot(y);if(y.depthTexture.format===Gi)Et(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(y.depthTexture.format===Yi)Et(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Dt(w){const y=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const Q=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){const nt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),y.__depthDisposeCallback=nt}y.__boundDepthTexture=Q}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Pt(y.__webglFramebuffer,w)}else if(B){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=i.createRenderbuffer(),at(y.__webglDepthbuffer[Q],w,!1);else{const nt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=y.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),at(y.__webglDepthbuffer,w,!1);else{const Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(w,y,B){const Q=n.get(w);y!==void 0&&vt(Q.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Dt(w)}function Ht(w){const y=w.texture,B=n.get(w),Q=n.get(y);w.addEventListener("dispose",C);const nt=w.textures,tt=w.isWebGLCubeRenderTarget===!0,Lt=nt.length>1;if(Lt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=y.version,a.memory.textures++),tt){B.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[pt]=[];for(let bt=0;bt<y.mipmaps.length;bt++)B.__webglFramebuffer[pt][bt]=i.createFramebuffer()}else B.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let pt=0;pt<y.mipmaps.length;pt++)B.__webglFramebuffer[pt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let pt=0,bt=nt.length;pt<bt;pt++){const jt=n.get(nt[pt]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Et(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let pt=0;pt<nt.length;pt++){const bt=nt[pt];B.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[pt]);const jt=r.convert(bt.format,bt.colorSpace),ht=r.convert(bt.type),Tt=b(bt.internalFormat,jt,ht,bt.colorSpace,w.isXRRenderTarget===!0),kt=ot(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Tt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,B.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),at(B.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),mt(i.TEXTURE_CUBE_MAP,y);for(let pt=0;pt<6;pt++)if(y.mipmaps&&y.mipmaps.length>0)for(let bt=0;bt<y.mipmaps.length;bt++)vt(B.__webglFramebuffer[pt][bt],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,bt);else vt(B.__webglFramebuffer[pt],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let pt=0,bt=nt.length;pt<bt;pt++){const jt=nt[pt],ht=n.get(jt);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),mt(i.TEXTURE_2D,jt),vt(B.__webglFramebuffer,w,jt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),m(jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,Q.__webglTexture),mt(pt,y),y.mipmaps&&y.mipmaps.length>0)for(let bt=0;bt<y.mipmaps.length;bt++)vt(B.__webglFramebuffer[bt],w,y,i.COLOR_ATTACHMENT0,pt,bt);else vt(B.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,pt,0);m(y)&&p(pt),e.unbindTexture()}w.depthBuffer&&Dt(w)}function J(w){const y=w.textures;for(let B=0,Q=y.length;B<Q;B++){const nt=y[B];if(m(nt)){const tt=E(w),Lt=n.get(nt).__webglTexture;e.bindTexture(tt,Lt),p(tt),e.unbindTexture()}}}const ct=[],T=[];function Ut(w){if(w.samples>0){if(Et(w)===!1){const y=w.textures,B=w.width,Q=w.height;let nt=i.COLOR_BUFFER_BIT;const tt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(w),pt=y.length>1;if(pt)for(let bt=0;bt<y.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let bt=0;bt<y.length;bt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[bt]);const jt=n.get(y[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,B,Q,0,0,B,Q,nt,i.NEAREST),c===!0&&(ct.length=0,T.length=0,ct.push(i.COLOR_ATTACHMENT0+bt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ct.push(tt),T.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let bt=0;bt<y.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[bt]);const jt=n.get(y[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ot(w){return Math.min(s.maxSamples,w.samples)}function Et(w){const y=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ut(w){const y=a.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function Bt(w,y){const B=w.colorSpace,Q=w.format,nt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==Ki&&B!==$n&&(ee.getTransfer(B)===ae?(Q!==an||nt!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}function yt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=G,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=It,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Et}function $g(i,t){function e(n,s=$n){let r;const a=ee.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===to)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ic)return i.BYTE;if(n===sc)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===Qa)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===Ts)return i.HALF_FLOAT;if(n===ac)return i.ALPHA;if(n===oc)return i.RGB;if(n===an)return i.RGBA;if(n===lc)return i.LUMINANCE;if(n===cc)return i.LUMINANCE_ALPHA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===no)return i.RED;if(n===io)return i.RED_INTEGER;if(n===hc)return i.RG;if(n===so)return i.RG_INTEGER;if(n===ro)return i.RGBA_INTEGER;if(n===nr||n===ir||n===sr||n===rr)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===va||n===ya||n===xa||n===Sa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ma||n===ba||n===Ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ma||n===ba)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ea)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wa||n===Ta||n===Aa||n===Ca||n===Ra||n===Pa||n===La||n===Da||n===Ia||n===Ua||n===Na||n===Oa||n===Fa||n===ka)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Aa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ca)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ra)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===La)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Da)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ia)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ua)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Na)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ka)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ar||n===Ba||n===Ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ar)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===Ga||n===za||n===Va)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ar)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Va)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const qg={type:"move"};class Qr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new De;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kg=`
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

}`;class Zg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ie,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Un({vertexShader:Yg,fragmentShader:Kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new $e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jg extends mi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const _=new Zg,m=e.getContextAttributes();let p=null,E=null;const b=[],v=[],P=new rt;let A=null;const C=new We;C.viewport=new le;const L=new We;L.viewport=new le;const S=[C,L],x=new pu;let R=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=b[$];return st===void 0&&(st=new Qr,b[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=b[$];return st===void 0&&(st=new Qr,b[$]=st),st.getGripSpace()},this.getHand=function($){let st=b[$];return st===void 0&&(st=new Qr,b[$]=st),st.getHandSpace()};function F($){const st=v.indexOf($.inputSource);if(st===-1)return;const vt=b[st];vt!==void 0&&(vt.update($.inputSource,$.frame,l||a),vt.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",X);for(let $=0;$<b.length;$++){const st=v[$];st!==null&&(v[$]=null,b[$].disconnect(st))}R=null,G=null,_.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,E=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",k),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let vt=null,at=null,Pt=null;m.depth&&(Pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=m.stencil?Yi:Gi,at=m.stencil?qi:ui);const Dt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new fi(u.textureWidth,u.textureHeight,{format:an,type:In,depthTexture:new bc(u.textureWidth,u.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const vt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new fi(f.framebufferWidth,f.framebufferHeight,{format:an,type:In,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function X($){for(let st=0;st<$.removed.length;st++){const vt=$.removed[st],at=v.indexOf(vt);at>=0&&(v[at]=null,b[at].disconnect(vt))}for(let st=0;st<$.added.length;st++){const vt=$.added[st];let at=v.indexOf(vt);if(at===-1){for(let Dt=0;Dt<b.length;Dt++)if(Dt>=v.length){v.push(vt),at=Dt;break}else if(v[Dt]===null){v[Dt]=vt,at=Dt;break}if(at===-1)break}const Pt=b[at];Pt&&Pt.connect(vt)}}const V=new D,Z=new D;function H($,st,vt){V.setFromMatrixPosition(st.matrixWorld),Z.setFromMatrixPosition(vt.matrixWorld);const at=V.distanceTo(Z),Pt=st.projectionMatrix.elements,Dt=vt.projectionMatrix.elements,It=Pt[14]/(Pt[10]-1),Ht=Pt[14]/(Pt[10]+1),J=(Pt[9]+1)/Pt[5],ct=(Pt[9]-1)/Pt[5],T=(Pt[8]-1)/Pt[0],Ut=(Dt[8]+1)/Dt[0],ot=It*T,Et=It*Ut,ut=at/(-T+Ut),Bt=ut*-T;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Bt),$.translateZ(ut),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Pt[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const yt=It+ut,w=Ht+ut,y=ot-Bt,B=Et+(at-Bt),Q=J*Ht/w*yt,nt=ct*Ht/w*yt;$.projectionMatrix.makePerspective(y,B,Q,nt,yt,w),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function j($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let st=$.near,vt=$.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(vt=_.depthFar)),x.near=L.near=C.near=st,x.far=L.far=C.far=vt,(R!==x.near||G!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,G=x.far),C.layers.mask=$.layers.mask|2,L.layers.mask=$.layers.mask|4,x.layers.mask=C.layers.mask|L.layers.mask;const at=$.parent,Pt=x.cameras;j(x,at);for(let Dt=0;Dt<Pt.length;Dt++)j(Pt[Dt],at);Pt.length===2?H(x,C,L):x.projectionMatrix.copy(C.projectionMatrix),it($,x,at)};function it($,st,vt){vt===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(vt.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ys*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let dt=null;function mt($,st){if(h=st.getViewerPose(l||a),g=st,h!==null){const vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let at=!1;vt.length!==x.cameras.length&&(x.cameras.length=0,at=!0);for(let Dt=0;Dt<vt.length;Dt++){const It=vt[Dt];let Ht=null;if(f!==null)Ht=f.getViewport(It);else{const ct=d.getViewSubImage(u,It);Ht=ct.viewport,Dt===0&&(t.setRenderTargetTextures(E,ct.colorTexture,u.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(E))}let J=S[Dt];J===void 0&&(J=new We,J.layers.enable(Dt),J.viewport=new le,S[Dt]=J),J.matrix.fromArray(It.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(It.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Dt===0&&(x.matrix.copy(J.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),at===!0&&x.cameras.push(J)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const Dt=d.getDepthInformation(vt[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,s.renderState)}}for(let vt=0;vt<b.length;vt++){const at=v[vt],Pt=b[vt];at!==null&&Pt!==void 0&&Pt.update(at,st,l||a)}dt&&dt($,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const Ft=new Ic;Ft.setAnimationLoop(mt),this.setAnimationLoop=function($){dt=$},this.dispose=function(){}}}const ri=new _n,Jg=new se;function Qg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,E,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const E=t.get(p),b=E.envMap,v=E.envMapRotation;b&&(m.envMap.value=b,ri.copy(v),ri.x*=-1,ri.y*=-1,ri.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),m.envMapRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(ri)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t0(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,b){const v=b.program;n.uniformBlockBinding(E,v)}function l(E,b){let v=s[E.id];v===void 0&&(g(E),v=h(E),s[E.id]=v,E.addEventListener("dispose",m));const P=b.program;n.updateUBOMapping(E,P);const A=t.render.frame;r[E.id]!==A&&(u(E),r[E.id]=A)}function h(E){const b=d();E.__bindingPointIndex=b;const v=i.createBuffer(),P=E.__size,A=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){const b=s[E.id],v=E.uniforms,P=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,C=v.length;A<C;A++){const L=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,x=L.length;S<x;S++){const R=L[S];if(f(R,A,S,P)===!0){const G=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let k=0;for(let X=0;X<F.length;X++){const V=F[X],Z=_(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,G+k,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,k),k+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,b,v,P){const A=E.value,C=b+"_"+v;if(P[C]===void 0)return typeof A=="number"||typeof A=="boolean"?P[C]=A:P[C]=A.clone(),!0;{const L=P[C];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return P[C]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(E){const b=E.uniforms;let v=0;const P=16;for(let C=0,L=b.length;C<L;C++){const S=Array.isArray(b[C])?b[C]:[b[C]];for(let x=0,R=S.length;x<R;x++){const G=S[x],F=Array.isArray(G.value)?G.value:[G.value];for(let k=0,X=F.length;k<X;k++){const V=F[k],Z=_(V),H=v%P,j=H%Z.boundary,it=H+j;v+=j,it!==0&&P-it<Z.storage&&(v+=P-it),G.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=v,v+=Z.storage}}}const A=v%P;return A>0&&(v+=P-A),E.__size=v,E.__cache={},this}function _(E){const b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function m(E){const b=E.target;b.removeEventListener("dispose",m);const v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class e0{constructor(t={}){const{canvas:e=jh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const E=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=Kn,this.toneMappingExposure=1;const v=this;let P=!1,A=0,C=0,L=null,S=-1,x=null;const R=new le,G=new le;let F=null;const k=new Rt(0);let X=0,V=e.width,Z=e.height,H=1,j=null,it=null;const dt=new le(0,0,V,Z),mt=new le(0,0,V,Z);let Ft=!1;const $=new co;let st=!1,vt=!1;this.transmissionResolutionScale=1;const at=new se,Pt=new se,Dt=new D,It=new le,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function ct(){return L===null?H:1}let T=n;function Ut(M,N){return e.getContext(M,N)}try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ja}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),T===null){const N="webgl2";if(T=Ut(N,M),T===null)throw Ut(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let ot,Et,ut,Bt,yt,w,y,B,Q,nt,tt,Lt,pt,bt,jt,ht,Tt,kt,Gt,At,Jt,Kt,ce,U;function gt(){ot=new hm(T),ot.init(),Kt=new $g(T,ot),Et=new sm(T,ot,t,Kt),ut=new Wg(T,ot),Et.reverseDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),Bt=new fm(T),yt=new Lg,w=new Xg(T,ot,ut,yt,Et,Kt,Bt),y=new am(v),B=new cm(v),Q=new yu(T),ce=new nm(T,Q),nt=new dm(T,Q,Bt,ce),tt=new mm(T,nt,Q,Bt),Gt=new pm(T,Et,w),ht=new rm(yt),Lt=new Pg(v,y,B,ot,Et,ce,ht),pt=new Qg(v,yt),bt=new Ig,jt=new Bg(ot),kt=new em(v,y,B,ut,tt,f,c),Tt=new zg(v,tt,Et),U=new t0(T,Bt,Et,ut),At=new im(T,ot,Bt),Jt=new um(T,ot,Bt),Bt.programs=Lt.programs,v.capabilities=Et,v.extensions=ot,v.properties=yt,v.renderLists=bt,v.shadowMap=Tt,v.state=ut,v.info=Bt}gt();const q=new jg(v,T);this.xr=q,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const M=ot.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=ot.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(M){M!==void 0&&(H=M,this.setSize(V,Z,!1))},this.getSize=function(M){return M.set(V,Z)},this.setSize=function(M,N,z=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=M,Z=N,e.width=Math.floor(M*H),e.height=Math.floor(N*H),z===!0&&(e.style.width=M+"px",e.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(V*H,Z*H).floor()},this.setDrawingBufferSize=function(M,N,z){V=M,Z=N,H=z,e.width=Math.floor(M*z),e.height=Math.floor(N*z),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(R)},this.getViewport=function(M){return M.copy(dt)},this.setViewport=function(M,N,z,W){M.isVector4?dt.set(M.x,M.y,M.z,M.w):dt.set(M,N,z,W),ut.viewport(R.copy(dt).multiplyScalar(H).round())},this.getScissor=function(M){return M.copy(mt)},this.setScissor=function(M,N,z,W){M.isVector4?mt.set(M.x,M.y,M.z,M.w):mt.set(M,N,z,W),ut.scissor(G.copy(mt).multiplyScalar(H).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(M){ut.setScissorTest(Ft=M)},this.setOpaqueSort=function(M){j=M},this.setTransparentSort=function(M){it=M},this.getClearColor=function(M){return M.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(M=!0,N=!0,z=!0){let W=0;if(M){let O=!1;if(L!==null){const lt=L.texture.format;O=lt===ro||lt===so||lt===io}if(O){const lt=L.texture.type,_t=lt===In||lt===ui||lt===vs||lt===qi||lt===to||lt===eo,wt=kt.getClearColor(),Ct=kt.getClearAlpha(),zt=wt.r,Wt=wt.g,Nt=wt.b;_t?(g[0]=zt,g[1]=Wt,g[2]=Nt,g[3]=Ct,T.clearBufferuiv(T.COLOR,0,g)):(_[0]=zt,_[1]=Wt,_[2]=Nt,_[3]=Ct,T.clearBufferiv(T.COLOR,0,_))}else W|=T.COLOR_BUFFER_BIT}N&&(W|=T.DEPTH_BUFFER_BIT),z&&(W|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),kt.dispose(),bt.dispose(),jt.dispose(),yt.dispose(),y.dispose(),B.dispose(),tt.dispose(),ce.dispose(),U.dispose(),Lt.dispose(),q.dispose(),q.removeEventListener("sessionstart",go),q.removeEventListener("sessionend",_o),Jn.stop()};function et(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const M=Bt.autoReset,N=Tt.enabled,z=Tt.autoUpdate,W=Tt.needsUpdate,O=Tt.type;gt(),Bt.autoReset=M,Tt.enabled=N,Tt.autoUpdate=z,Tt.needsUpdate=W,Tt.type=O}function xt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function $t(M){const N=M.target;N.removeEventListener("dispose",$t),pe(N)}function pe(M){Ce(M),yt.remove(M)}function Ce(M){const N=yt.get(M).programs;N!==void 0&&(N.forEach(function(z){Lt.releaseProgram(z)}),M.isShaderMaterial&&Lt.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,z,W,O,lt){N===null&&(N=Ht);const _t=O.isMesh&&O.matrixWorld.determinant()<0,wt=Hc(M,N,z,W,O);ut.setMaterial(W,_t);let Ct=z.index,zt=1;if(W.wireframe===!0){if(Ct=nt.getWireframeAttribute(z),Ct===void 0)return;zt=2}const Wt=z.drawRange,Nt=z.attributes.position;let Qt=Wt.start*zt,ne=(Wt.start+Wt.count)*zt;lt!==null&&(Qt=Math.max(Qt,lt.start*zt),ne=Math.min(ne,(lt.start+lt.count)*zt)),Ct!==null?(Qt=Math.max(Qt,0),ne=Math.min(ne,Ct.count)):Nt!=null&&(Qt=Math.max(Qt,0),ne=Math.min(ne,Nt.count));const _e=ne-Qt;if(_e<0||_e===1/0)return;ce.setup(O,W,wt,z,Ct);let me,te=At;if(Ct!==null&&(me=Q.get(Ct),te=Jt,te.setIndex(me)),O.isMesh)W.wireframe===!0?(ut.setLineWidth(W.wireframeLinewidth*ct()),te.setMode(T.LINES)):te.setMode(T.TRIANGLES);else if(O.isLine){let Ot=W.linewidth;Ot===void 0&&(Ot=1),ut.setLineWidth(Ot*ct()),O.isLineSegments?te.setMode(T.LINES):O.isLineLoop?te.setMode(T.LINE_LOOP):te.setMode(T.LINE_STRIP)}else O.isPoints?te.setMode(T.POINTS):O.isSprite&&te.setMode(T.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)te.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))te.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ot=O._multiDrawStarts,Ae=O._multiDrawCounts,ie=O._multiDrawCount,Qe=Ct?Q.get(Ct).bytesPerElement:1,_i=yt.get(W).currentProgram.getUniforms();for(let Ge=0;Ge<ie;Ge++)_i.setValue(T,"_gl_DrawID",Ge),te.render(Ot[Ge]/Qe,Ae[Ge])}else if(O.isInstancedMesh)te.renderInstances(Qt,_e,O.count);else if(z.isInstancedBufferGeometry){const Ot=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Ae=Math.min(z.instanceCount,Ot);te.renderInstances(Qt,_e,Ae)}else te.render(Qt,_e)};function re(M,N,z){M.transparent===!0&&M.side===hn&&M.forceSinglePass===!1?(M.side=ke,M.needsUpdate=!0,Rs(M,N,z),M.side=Dn,M.needsUpdate=!0,Rs(M,N,z),M.side=hn):Rs(M,N,z)}this.compile=function(M,N,z=null){z===null&&(z=M),p=jt.get(z),p.init(N),b.push(p),z.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),M!==z&&M.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const W=new Set;return M.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const lt=O.material;if(lt)if(Array.isArray(lt))for(let _t=0;_t<lt.length;_t++){const wt=lt[_t];re(wt,z,O),W.add(wt)}else re(lt,z,O),W.add(lt)}),b.pop(),p=null,W},this.compileAsync=function(M,N,z=null){const W=this.compile(M,N,z);return new Promise(O=>{function lt(){if(W.forEach(function(_t){yt.get(_t).currentProgram.isReady()&&W.delete(_t)}),W.size===0){O(M);return}setTimeout(lt,10)}ot.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Je=null;function xn(M){Je&&Je(M)}function go(){Jn.stop()}function _o(){Jn.start()}const Jn=new Ic;Jn.setAnimationLoop(xn),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(M){Je=M,q.setAnimationLoop(M),M===null?Jn.stop():Jn.start()},q.addEventListener("sessionstart",go),q.addEventListener("sessionend",_o),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,N,L),p=jt.get(M,b.length),p.init(N),b.push(p),Pt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(Pt),vt=this.localClippingEnabled,st=ht.init(this.clippingPlanes,vt),m=bt.get(M,E.length),m.init(),E.push(m),q.enabled===!0&&q.isPresenting===!0){const lt=v.xr.getDepthSensingMesh();lt!==null&&vr(lt,N,-1/0,v.sortObjects)}vr(M,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(j,it),J=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,J&&kt.addToRenderList(m,M),this.info.render.frame++,st===!0&&ht.beginShadows();const z=p.state.shadowsArray;Tt.render(z,M,N),st===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,O=m.transmissive;if(p.setupLights(),N.isArrayCamera){const lt=N.cameras;if(O.length>0)for(let _t=0,wt=lt.length;_t<wt;_t++){const Ct=lt[_t];yo(W,O,M,Ct)}J&&kt.render(M);for(let _t=0,wt=lt.length;_t<wt;_t++){const Ct=lt[_t];vo(m,M,Ct,Ct.viewport)}}else O.length>0&&yo(W,O,M,N),J&&kt.render(M),vo(m,M,N);L!==null&&C===0&&(w.updateMultisampleRenderTarget(L),w.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(v,M,N),ce.resetDefaultState(),S=-1,x=null,b.pop(),b.length>0?(p=b[b.length-1],st===!0&&ht.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function vr(M,N,z,W){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||$.intersectsSprite(M)){W&&It.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Pt);const _t=tt.update(M),wt=M.material;wt.visible&&m.push(M,_t,wt,z,It.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||$.intersectsObject(M))){const _t=tt.update(M),wt=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),It.copy(M.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),It.copy(_t.boundingSphere.center)),It.applyMatrix4(M.matrixWorld).applyMatrix4(Pt)),Array.isArray(wt)){const Ct=_t.groups;for(let zt=0,Wt=Ct.length;zt<Wt;zt++){const Nt=Ct[zt],Qt=wt[Nt.materialIndex];Qt&&Qt.visible&&m.push(M,_t,Qt,z,It.z,Nt)}}else wt.visible&&m.push(M,_t,wt,z,It.z,null)}}const lt=M.children;for(let _t=0,wt=lt.length;_t<wt;_t++)vr(lt[_t],N,z,W)}function vo(M,N,z,W){const O=M.opaque,lt=M.transmissive,_t=M.transparent;p.setupLightsView(z),st===!0&&ht.setGlobalState(v.clippingPlanes,z),W&&ut.viewport(R.copy(W)),O.length>0&&Cs(O,N,z),lt.length>0&&Cs(lt,N,z),_t.length>0&&Cs(_t,N,z),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function yo(M,N,z,W){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new fi(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Ts:In,minFilter:Yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const lt=p.state.transmissionRenderTarget[W.id],_t=W.viewport||R;lt.setSize(_t.z*v.transmissionResolutionScale,_t.w*v.transmissionResolutionScale);const wt=v.getRenderTarget();v.setRenderTarget(lt),v.getClearColor(k),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),J&&kt.render(z);const Ct=v.toneMapping;v.toneMapping=Kn;const zt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),st===!0&&ht.setGlobalState(v.clippingPlanes,W),Cs(M,z,W),w.updateMultisampleRenderTarget(lt),w.updateRenderTargetMipmap(lt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Nt=0,Qt=N.length;Nt<Qt;Nt++){const ne=N[Nt],_e=ne.object,me=ne.geometry,te=ne.material,Ot=ne.group;if(te.side===hn&&_e.layers.test(W.layers)){const Ae=te.side;te.side=ke,te.needsUpdate=!0,xo(_e,z,W,me,te,Ot),te.side=Ae,te.needsUpdate=!0,Wt=!0}}Wt===!0&&(w.updateMultisampleRenderTarget(lt),w.updateRenderTargetMipmap(lt))}v.setRenderTarget(wt),v.setClearColor(k,X),zt!==void 0&&(W.viewport=zt),v.toneMapping=Ct}function Cs(M,N,z){const W=N.isScene===!0?N.overrideMaterial:null;for(let O=0,lt=M.length;O<lt;O++){const _t=M[O],wt=_t.object,Ct=_t.geometry,zt=W===null?_t.material:W,Wt=_t.group;wt.layers.test(z.layers)&&xo(wt,N,z,Ct,zt,Wt)}}function xo(M,N,z,W,O,lt){M.onBeforeRender(v,N,z,W,O,lt),M.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(v,N,z,W,M,lt),O.transparent===!0&&O.side===hn&&O.forceSinglePass===!1?(O.side=ke,O.needsUpdate=!0,v.renderBufferDirect(z,N,W,O,M,lt),O.side=Dn,O.needsUpdate=!0,v.renderBufferDirect(z,N,W,O,M,lt),O.side=hn):v.renderBufferDirect(z,N,W,O,M,lt),M.onAfterRender(v,N,z,W,O,lt)}function Rs(M,N,z){N.isScene!==!0&&(N=Ht);const W=yt.get(M),O=p.state.lights,lt=p.state.shadowsArray,_t=O.state.version,wt=Lt.getParameters(M,O.state,lt,N,z),Ct=Lt.getProgramCacheKey(wt);let zt=W.programs;W.environment=M.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(M.isMeshStandardMaterial?B:y).get(M.envMap||W.environment),W.envMapRotation=W.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,zt===void 0&&(M.addEventListener("dispose",$t),zt=new Map,W.programs=zt);let Wt=zt.get(Ct);if(Wt!==void 0){if(W.currentProgram===Wt&&W.lightsStateVersion===_t)return Mo(M,wt),Wt}else wt.uniforms=Lt.getUniforms(M),M.onBeforeCompile(wt,v),Wt=Lt.acquireProgram(wt,Ct),zt.set(Ct,Wt),W.uniforms=wt.uniforms;const Nt=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Nt.clippingPlanes=ht.uniform),Mo(M,wt),W.needsLights=zc(M),W.lightsStateVersion=_t,W.needsLights&&(Nt.ambientLightColor.value=O.state.ambient,Nt.lightProbe.value=O.state.probe,Nt.directionalLights.value=O.state.directional,Nt.directionalLightShadows.value=O.state.directionalShadow,Nt.spotLights.value=O.state.spot,Nt.spotLightShadows.value=O.state.spotShadow,Nt.rectAreaLights.value=O.state.rectArea,Nt.ltc_1.value=O.state.rectAreaLTC1,Nt.ltc_2.value=O.state.rectAreaLTC2,Nt.pointLights.value=O.state.point,Nt.pointLightShadows.value=O.state.pointShadow,Nt.hemisphereLights.value=O.state.hemi,Nt.directionalShadowMap.value=O.state.directionalShadowMap,Nt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Nt.spotShadowMap.value=O.state.spotShadowMap,Nt.spotLightMatrix.value=O.state.spotLightMatrix,Nt.spotLightMap.value=O.state.spotLightMap,Nt.pointShadowMap.value=O.state.pointShadowMap,Nt.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=Wt,W.uniformsList=null,Wt}function So(M){if(M.uniformsList===null){const N=M.currentProgram.getUniforms();M.uniformsList=or.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function Mo(M,N){const z=yt.get(M);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function Hc(M,N,z,W,O){N.isScene!==!0&&(N=Ht),w.resetTextureUnits();const lt=N.fog,_t=W.isMeshStandardMaterial?N.environment:null,wt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ki,Ct=(W.isMeshStandardMaterial?B:y).get(W.envMap||_t),zt=W.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Wt=!!z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Nt=!!z.morphAttributes.position,Qt=!!z.morphAttributes.normal,ne=!!z.morphAttributes.color;let _e=Kn;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(_e=v.toneMapping);const me=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,te=me!==void 0?me.length:0,Ot=yt.get(W),Ae=p.state.lights;if(st===!0&&(vt===!0||M!==x)){const Ue=M===x&&W.id===S;ht.setState(W,M,Ue)}let ie=!1;W.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Ae.state.version||Ot.outputColorSpace!==wt||O.isBatchedMesh&&Ot.batching===!1||!O.isBatchedMesh&&Ot.batching===!0||O.isBatchedMesh&&Ot.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ot.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ot.instancing===!1||!O.isInstancedMesh&&Ot.instancing===!0||O.isSkinnedMesh&&Ot.skinning===!1||!O.isSkinnedMesh&&Ot.skinning===!0||O.isInstancedMesh&&Ot.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ot.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ot.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ot.instancingMorph===!1&&O.morphTexture!==null||Ot.envMap!==Ct||W.fog===!0&&Ot.fog!==lt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ht.numPlanes||Ot.numIntersection!==ht.numIntersection)||Ot.vertexAlphas!==zt||Ot.vertexTangents!==Wt||Ot.morphTargets!==Nt||Ot.morphNormals!==Qt||Ot.morphColors!==ne||Ot.toneMapping!==_e||Ot.morphTargetsCount!==te)&&(ie=!0):(ie=!0,Ot.__version=W.version);let Qe=Ot.currentProgram;ie===!0&&(Qe=Rs(W,N,O));let _i=!1,Ge=!1,ts=!1;const he=Qe.getUniforms(),Ye=Ot.uniforms;if(ut.useProgram(Qe.program)&&(_i=!0,Ge=!0,ts=!0),W.id!==S&&(S=W.id,Ge=!0),_i||x!==M){ut.buffers.depth.getReversed()?(at.copy(M.projectionMatrix),Qh(at),td(at),he.setValue(T,"projectionMatrix",at)):he.setValue(T,"projectionMatrix",M.projectionMatrix),he.setValue(T,"viewMatrix",M.matrixWorldInverse);const Be=he.map.cameraPosition;Be!==void 0&&Be.setValue(T,Dt.setFromMatrixPosition(M.matrixWorld)),Et.logarithmicDepthBuffer&&he.setValue(T,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(T,"isOrthographic",M.isOrthographicCamera===!0),x!==M&&(x=M,Ge=!0,ts=!0)}if(O.isSkinnedMesh){he.setOptional(T,O,"bindMatrix"),he.setOptional(T,O,"bindMatrixInverse");const Ue=O.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),he.setValue(T,"boneTexture",Ue.boneTexture,w))}O.isBatchedMesh&&(he.setOptional(T,O,"batchingTexture"),he.setValue(T,"batchingTexture",O._matricesTexture,w),he.setOptional(T,O,"batchingIdTexture"),he.setValue(T,"batchingIdTexture",O._indirectTexture,w),he.setOptional(T,O,"batchingColorTexture"),O._colorsTexture!==null&&he.setValue(T,"batchingColorTexture",O._colorsTexture,w));const Ke=z.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&Gt.update(O,z,Qe),(Ge||Ot.receiveShadow!==O.receiveShadow)&&(Ot.receiveShadow=O.receiveShadow,he.setValue(T,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Ye.envMap.value=Ct,Ye.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Ye.envMapIntensity.value=N.environmentIntensity),Ge&&(he.setValue(T,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&Gc(Ye,ts),lt&&W.fog===!0&&pt.refreshFogUniforms(Ye,lt),pt.refreshMaterialUniforms(Ye,W,H,Z,p.state.transmissionRenderTarget[M.id]),or.upload(T,So(Ot),Ye,w)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(or.upload(T,So(Ot),Ye,w),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(T,"center",O.center),he.setValue(T,"modelViewMatrix",O.modelViewMatrix),he.setValue(T,"normalMatrix",O.normalMatrix),he.setValue(T,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ue=W.uniformsGroups;for(let Be=0,yr=Ue.length;Be<yr;Be++){const Qn=Ue[Be];U.update(Qn,Qe),U.bind(Qn,Qe)}}return Qe}function Gc(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function zc(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,N,z){yt.get(M.texture).__webglTexture=N,yt.get(M.depthTexture).__webglTexture=z;const W=yt.get(M);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=z===void 0,W.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,N){const z=yt.get(M);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};const Vc=T.createFramebuffer();this.setRenderTarget=function(M,N=0,z=0){L=M,A=N,C=z;let W=!0,O=null,lt=!1,_t=!1;if(M){const Ct=yt.get(M);if(Ct.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(T.FRAMEBUFFER,null),W=!1;else if(Ct.__webglFramebuffer===void 0)w.setupRenderTarget(M);else if(Ct.__hasExternalTextures)w.rebindTextures(M,yt.get(M.texture).__webglTexture,yt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Nt=M.depthTexture;if(Ct.__boundDepthTexture!==Nt){if(Nt!==null&&yt.has(Nt)&&(M.width!==Nt.image.width||M.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(M)}}const zt=M.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(_t=!0);const Wt=yt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Wt[N])?O=Wt[N][z]:O=Wt[N],lt=!0):M.samples>0&&w.useMultisampledRTT(M)===!1?O=yt.get(M).__webglMultisampledFramebuffer:Array.isArray(Wt)?O=Wt[z]:O=Wt,R.copy(M.viewport),G.copy(M.scissor),F=M.scissorTest}else R.copy(dt).multiplyScalar(H).floor(),G.copy(mt).multiplyScalar(H).floor(),F=Ft;if(z!==0&&(O=Vc),ut.bindFramebuffer(T.FRAMEBUFFER,O)&&W&&ut.drawBuffers(M,O),ut.viewport(R),ut.scissor(G),ut.setScissorTest(F),lt){const Ct=yt.get(M.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ct.__webglTexture,z)}else if(_t){const Ct=yt.get(M.texture),zt=N;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ct.__webglTexture,z,zt)}else if(M!==null&&z!==0){const Ct=yt.get(M.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ct.__webglTexture,z)}S=-1},this.readRenderTargetPixels=function(M,N,z,W,O,lt,_t){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=yt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){ut.bindFramebuffer(T.FRAMEBUFFER,wt);try{const Ct=M.texture,zt=Ct.format,Wt=Ct.type;if(!Et.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-W&&z>=0&&z<=M.height-O&&T.readPixels(N,z,W,O,Kt.convert(zt),Kt.convert(Wt),lt)}finally{const Ct=L!==null?yt.get(L).__webglFramebuffer:null;ut.bindFramebuffer(T.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(M,N,z,W,O,lt,_t){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=yt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){const Ct=M.texture,zt=Ct.format,Wt=Ct.type;if(!Et.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=M.width-W&&z>=0&&z<=M.height-O){ut.bindFramebuffer(T.FRAMEBUFFER,wt);const Nt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Nt),T.bufferData(T.PIXEL_PACK_BUFFER,lt.byteLength,T.STREAM_READ),T.readPixels(N,z,W,O,Kt.convert(zt),Kt.convert(Wt),0);const Qt=L!==null?yt.get(L).__webglFramebuffer:null;ut.bindFramebuffer(T.FRAMEBUFFER,Qt);const ne=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Jh(T,ne,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Nt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,lt),T.deleteBuffer(Nt),T.deleteSync(ne),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,N=null,z=0){M.isTexture!==!0&&(Ui("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,M=arguments[1]);const W=Math.pow(2,-z),O=Math.floor(M.image.width*W),lt=Math.floor(M.image.height*W),_t=N!==null?N.x:0,wt=N!==null?N.y:0;w.setTexture2D(M,0),T.copyTexSubImage2D(T.TEXTURE_2D,z,0,0,_t,wt,O,lt),ut.unbindTexture()};const Wc=T.createFramebuffer(),Xc=T.createFramebuffer();this.copyTextureToTexture=function(M,N,z=null,W=null,O=0,lt=null){M.isTexture!==!0&&(Ui("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,M=arguments[1],N=arguments[2],lt=arguments[3]||0,z=null),lt===null&&(O!==0?(Ui("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=O,O=0):lt=0);let _t,wt,Ct,zt,Wt,Nt,Qt,ne,_e;const me=M.isCompressedTexture?M.mipmaps[lt]:M.image;if(z!==null)_t=z.max.x-z.min.x,wt=z.max.y-z.min.y,Ct=z.isBox3?z.max.z-z.min.z:1,zt=z.min.x,Wt=z.min.y,Nt=z.isBox3?z.min.z:0;else{const Ke=Math.pow(2,-O);_t=Math.floor(me.width*Ke),wt=Math.floor(me.height*Ke),M.isDataArrayTexture?Ct=me.depth:M.isData3DTexture?Ct=Math.floor(me.depth*Ke):Ct=1,zt=0,Wt=0,Nt=0}W!==null?(Qt=W.x,ne=W.y,_e=W.z):(Qt=0,ne=0,_e=0);const te=Kt.convert(N.format),Ot=Kt.convert(N.type);let Ae;N.isData3DTexture?(w.setTexture3D(N,0),Ae=T.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(w.setTexture2DArray(N,0),Ae=T.TEXTURE_2D_ARRAY):(w.setTexture2D(N,0),Ae=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,N.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,N.unpackAlignment);const ie=T.getParameter(T.UNPACK_ROW_LENGTH),Qe=T.getParameter(T.UNPACK_IMAGE_HEIGHT),_i=T.getParameter(T.UNPACK_SKIP_PIXELS),Ge=T.getParameter(T.UNPACK_SKIP_ROWS),ts=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,me.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,me.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,zt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Wt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Nt);const he=M.isDataArrayTexture||M.isData3DTexture,Ye=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){const Ke=yt.get(M),Ue=yt.get(N),Be=yt.get(Ke.__renderTarget),yr=yt.get(Ue.__renderTarget);ut.bindFramebuffer(T.READ_FRAMEBUFFER,Be.__webglFramebuffer),ut.bindFramebuffer(T.DRAW_FRAMEBUFFER,yr.__webglFramebuffer);for(let Qn=0;Qn<Ct;Qn++)he&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,yt.get(M).__webglTexture,O,Nt+Qn),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,yt.get(N).__webglTexture,lt,_e+Qn)),T.blitFramebuffer(zt,Wt,_t,wt,Qt,ne,_t,wt,T.DEPTH_BUFFER_BIT,T.NEAREST);ut.bindFramebuffer(T.READ_FRAMEBUFFER,null),ut.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(O!==0||M.isRenderTargetTexture||yt.has(M)){const Ke=yt.get(M),Ue=yt.get(N);ut.bindFramebuffer(T.READ_FRAMEBUFFER,Wc),ut.bindFramebuffer(T.DRAW_FRAMEBUFFER,Xc);for(let Be=0;Be<Ct;Be++)he?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ke.__webglTexture,O,Nt+Be):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ke.__webglTexture,O),Ye?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ue.__webglTexture,lt,_e+Be):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ue.__webglTexture,lt),O!==0?T.blitFramebuffer(zt,Wt,_t,wt,Qt,ne,_t,wt,T.COLOR_BUFFER_BIT,T.NEAREST):Ye?T.copyTexSubImage3D(Ae,lt,Qt,ne,_e+Be,zt,Wt,_t,wt):T.copyTexSubImage2D(Ae,lt,Qt,ne,zt,Wt,_t,wt);ut.bindFramebuffer(T.READ_FRAMEBUFFER,null),ut.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Ye?M.isDataTexture||M.isData3DTexture?T.texSubImage3D(Ae,lt,Qt,ne,_e,_t,wt,Ct,te,Ot,me.data):N.isCompressedArrayTexture?T.compressedTexSubImage3D(Ae,lt,Qt,ne,_e,_t,wt,Ct,te,me.data):T.texSubImage3D(Ae,lt,Qt,ne,_e,_t,wt,Ct,te,Ot,me):M.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,lt,Qt,ne,_t,wt,te,Ot,me.data):M.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,lt,Qt,ne,me.width,me.height,te,me.data):T.texSubImage2D(T.TEXTURE_2D,lt,Qt,ne,_t,wt,te,Ot,me);T.pixelStorei(T.UNPACK_ROW_LENGTH,ie),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Qe),T.pixelStorei(T.UNPACK_SKIP_PIXELS,_i),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ge),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ts),lt===0&&N.generateMipmaps&&T.generateMipmap(Ae),ut.unbindTexture()},this.copyTextureToTexture3D=function(M,N,z=null,W=null,O=0){return M.isTexture!==!0&&(Ui("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,W=arguments[1]||null,M=arguments[2],N=arguments[3],O=arguments[4]||0),Ui('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,N,z,W,O)},this.initRenderTarget=function(M){yt.get(M).__webglFramebuffer===void 0&&w.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?w.setTextureCube(M,0):M.isData3DTexture?w.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?w.setTexture2DArray(M,0):w.setTexture2D(M,0),ut.unbindTexture()},this.resetState=function(){A=0,C=0,L=null,ut.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const Dl=new D,n0=new gn,Il=new D;class i0 extends xe{constructor(t=document.createElement("div")){super(),this.isCSS3DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this}}const ln=new se,s0=new se;class r0{constructor(t={}){const e=this;let n,s,r,a;const o={camera:{style:""},objects:new WeakMap},c=t.element!==void 0?t.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c;const l=document.createElement("div");l.style.transformOrigin="0 0",l.style.pointerEvents="none",c.appendChild(l);const h=document.createElement("div");h.style.transformStyle="preserve-3d",l.appendChild(h),this.getSize=function(){return{width:n,height:s}},this.render=function(m,p){const E=p.projectionMatrix.elements[5]*a;p.view&&p.view.enabled?(l.style.transform=`translate( ${-p.view.offsetX*(n/p.view.width)}px, ${-p.view.offsetY*(s/p.view.height)}px )`,l.style.transform+=`scale( ${p.view.fullWidth/p.view.width}, ${p.view.fullHeight/p.view.height} )`):l.style.transform="",m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),p.parent===null&&p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld();let b,v;p.isOrthographicCamera&&(b=-(p.right+p.left)/2,v=(p.top+p.bottom)/2);const P=p.view&&p.view.enabled?p.view.height/p.view.fullHeight:1,A=p.isOrthographicCamera?`scale( ${P} )scale(`+E+")translate("+d(b)+"px,"+d(v)+"px)"+u(p.matrixWorldInverse):`scale( ${P} )translateZ(`+E+"px)"+u(p.matrixWorldInverse),L=(p.isPerspectiveCamera?"perspective("+E+"px) ":"")+A+"translate("+r+"px,"+a+"px)";o.camera.style!==L&&(h.style.transform=L,o.camera.style=L),_(m,m,p)},this.setSize=function(m,p){n=m,s=p,r=n/2,a=s/2,c.style.width=m+"px",c.style.height=p+"px",l.style.width=m+"px",l.style.height=p+"px",h.style.width=m+"px",h.style.height=p+"px"};function d(m){return Math.abs(m)<1e-10?0:m}function u(m){const p=m.elements;return"matrix3d("+d(p[0])+","+d(-p[1])+","+d(p[2])+","+d(p[3])+","+d(p[4])+","+d(-p[5])+","+d(p[6])+","+d(p[7])+","+d(p[8])+","+d(-p[9])+","+d(p[10])+","+d(p[11])+","+d(p[12])+","+d(-p[13])+","+d(p[14])+","+d(p[15])+")"}function f(m){const p=m.elements;return"translate(-50%,-50%)"+("matrix3d("+d(p[0])+","+d(p[1])+","+d(p[2])+","+d(p[3])+","+d(-p[4])+","+d(-p[5])+","+d(-p[6])+","+d(-p[7])+","+d(p[8])+","+d(p[9])+","+d(p[10])+","+d(p[11])+","+d(p[12])+","+d(p[13])+","+d(p[14])+","+d(p[15])+")")}function g(m){m.isCSS3DObject&&(m.element.style.display="none");for(let p=0,E=m.children.length;p<E;p++)g(m.children[p])}function _(m,p,E,b){if(m.visible===!1){g(m);return}if(m.isCSS3DObject){const v=m.layers.test(E.layers)===!0,P=m.element;if(P.style.display=v===!0?"":"none",v===!0){m.onBeforeRender(e,p,E);let A;m.isCSS3DSprite?(ln.copy(E.matrixWorldInverse),ln.transpose(),m.rotation2D!==0&&ln.multiply(s0.makeRotationZ(m.rotation2D)),m.matrixWorld.decompose(Dl,n0,Il),ln.setPosition(Dl),ln.scale(Il),ln.elements[3]=0,ln.elements[7]=0,ln.elements[11]=0,ln.elements[15]=1,A=f(ln)):A=f(m.matrixWorld);const C=o.objects.get(m);if(C===void 0||C.style!==A){P.style.transform=A;const L={style:A};o.objects.set(m,L)}P.parentNode!==h&&h.appendChild(P),m.onAfterRender(e,p,E)}}for(let v=0,P=m.children.length;v<P;v++)_(m.children[v],p,E)}}}const ge={productName:"MacBook Pro",modelLine:"16 英寸 · M4 Pro（2024 年款）",modelNumber:"A3403",modelIdentifier:"Mac16,7",chipName:"Apple M4 Pro",chipDetail:"14 核中央处理器（10 颗性能核心 + 4 颗能效核心）· 20 核图形处理器 · 16 核神经网络引擎",memoryBandwidth:"273 GB/s 内存带宽",displaySummary:"16.2 英寸 Liquid Retina XDR 显示屏 · 3456 × 2234（254 ppi）· ProMotion 最高 120Hz",displayBrightness:"XDR 持续 1000 尼特 / HDR 峰值 1600 尼特 / SDR 户外最高 1000 尼特",camera:"12MP Center Stage 摄像头（支持桌上视角与 1080p 高清拍摄）",audio:"高保真六扬声器音响系统（含振动抵消低音单元）· 录音棚级三麦克风阵列",ports:"3× Thunderbolt 5（最高 120Gb/s）· MagSafe 3 · HDMI · SDXC 卡槽 · 3.5mm 耳机插孔",wireless:"Wi-Fi 6E (802.11ax) · 蓝牙 5.3",dimensions:"宽 355.7 mm × 深 248.1 mm × 厚 16.8 mm",weight:"2.14 kg（4.7 磅）",powerAdapter:"140W USB-C 电源适配器 · 100 瓦时锂聚合物电池",osName:"macOS Sequoia 15.1（网页模拟体验）"},Es={"space-black":{name:"深空黑色",en:"Space Black",swatch:"#26282c",ring:"#4a4e56",desc:"深色阳极氧化密封工艺，有效减少指纹留存"},silver:{name:"银色",en:"Silver",swatch:"#d6d9df",ring:"#eef1f6",desc:"经典原色微珠喷砂再生铝合金质感"}},a0=[{value:24,label:"24GB 统一内存",note:"M4 Pro 标配 · 273GB/s 带宽"},{value:48,label:"48GB 统一内存",note:"M4 Pro 官方选配 · 273GB/s 带宽"}],o0=[{value:512,label:"512GB 固态硬盘",short:"512GB SSD"},{value:1024,label:"1TB 固态硬盘",short:"1TB SSD"},{value:2048,label:"2TB 固态硬盘",short:"2TB SSD"},{value:4096,label:"4TB 固态硬盘",short:"4TB SSD"}],Ul=[{value:"standard",label:"标准显示屏玻璃",note:"高透亮镜面抗反射涂层"},{value:"nano-texture",label:"纳米纹理显示屏",note:"微蚀刻低眩光雾面散射（2024 官方选配）"}],lr={"apple-studio":{id:"apple-studio",label:"Apple Studio",en:"Studio",theme:"light",bgCss:"radial-gradient(ellipse at 50% 34%, #f7f8fa 0%, #eaedf2 58%, #dde1e8 100%)",desc:"明亮、柔和、克制的白色商业产品摄影棚"},midnight:{id:"midnight",label:"Midnight",en:"Midnight",theme:"dark",bgCss:"radial-gradient(ellipse at 50% 30%, #1b1f29 0%, #0d1016 56%, #06070a 100%)",desc:"深邃高对比度旗舰暗调展台"},cinematic:{id:"cinematic",label:"Cinematic",en:"Cinematic",theme:"dark",bgCss:"radial-gradient(ellipse at 48% 28%, #1e232c 0%, #111319 52%, #08090c 100%)",desc:"锐利轮廓光与冷暖明暗对比的电影级布光"},natural:{id:"natural",label:"Natural",en:"Natural",theme:"light",bgCss:"radial-gradient(ellipse at 35% 26%, #f8f5ef 0%, #eae4da 56%, #dbd3c6 100%)",desc:"接近柔和自然窗边漫射光线的静物氛围"}},ja=[{id:"hero",label:"三分之四",position:[345,236,488],target:[28,86,-12],recommendedLidAngle:112},{id:"front-desk",label:"正面办公",position:[0,152,468],target:[0,114,-48],recommendedLidAngle:108},{id:"rear-logo",label:"背部标识",position:[-190,215,-525],target:[0,108,-70],recommendedLidAngle:108},{id:"left-ports",label:"左侧接口",position:[-325,36,-58],target:[-176,8.5,-62]},{id:"right-ports",label:"右侧接口",position:[325,36,-64],target:[176,8.5,-66]},{id:"top-keyboard",label:"键盘触控板",position:[0,325,205],target:[0,12,10],recommendedLidAngle:118},{id:"display-notch",label:"屏幕与刘海",position:[0,212,178],target:[0,205,-150],recommendedLidAngle:108},{id:"speakers",label:"扬声器微孔",position:[-238,128,72],target:[-154,12,-38],recommendedLidAngle:116},{id:"hinge",label:"转轴与散热",position:[152,34,-262],target:[0,12,-120],recommendedLidAngle:112},{id:"closed",label:"完全闭合",position:[295,138,365],target:[0,8,0],recommendedLidAngle:0},{id:"bottom",label:"底部机身",position:[120,-285,290],target:[0,4,0],recommendedLidAngle:0}],ur=[{id:"display",title:"Liquid Retina XDR 显示屏",subtitle:"16.2 英寸 · 3456 × 2234 · ProMotion 120Hz",description:"mini-LED 背光带来 1,000,000:1 对比度、XDR 1000 尼特持续全屏与 1600 尼特 HDR 峰值亮度，户外 SDR 亮度最高可达 1000 尼特，可选配纳米纹理玻璃。",anchor:[0,132,-.5],attachTo:"lid",cameraPreset:"display-notch",highlightKey:"screen-bezel"},{id:"camera",title:"12MP Center Stage 摄像头",subtitle:"居中刘海模组 · 桌上视角",description:"内嵌于顶部黑色刘海区域，支持人物居中与桌上视角功能，具备 1080p 高清拍摄及计算视频图像信号处理能力。",anchor:[0,238.5,-.5],attachTo:"lid",cameraPreset:"display-notch",highlightKey:"notch"},{id:"keyboard",title:"背光妙控键盘",subtitle:"78 键美式布局 · 12 个全高功能键",description:"黑色阳极氧化下沉键盘槽配剪刀式结构键帽与柔和白色背光，包含全高功能键行、倒 T 形方向键与环境光传感器。",anchor:[-32,14,-44],attachTo:"base",cameraPreset:"top-keyboard",highlightKey:"keyboard"},{id:"touch-id",title:"Touch ID 触控电源键",subtitle:"独立圆形凹槽指纹感应器",description:"位于功能键行最右侧，轻点可在本演示中触发开机、锁屏或休眠唤醒联动。",anchor:[127,14,-92],attachTo:"base",cameraPreset:"top-keyboard",highlightKey:"touch-id"},{id:"trackpad",title:"Force Touch 触控板",subtitle:"大尺寸蚀刻玻璃面板",description:"精准定位玻璃面板与铝合金掌托间的微米级接缝。在本展示中可直接用指针在三维触控板内移动光标与模拟点击。",anchor:[0,14,67.5],attachTo:"base",cameraPreset:"top-keyboard",highlightKey:"trackpad"},{id:"speakers",title:"六扬声器音响系统",subtitle:"16 英寸专属宽幅微孔阵列",description:"配备四个振动抵消低音单元与两个高音单元，支持宽广立体声及杜比全景声空间音频播放。",anchor:[-157,14,-44],attachTo:"base",cameraPreset:"speakers",highlightKey:"speakers"},{id:"magsafe",title:"MagSafe 3 磁吸充电端口",subtitle:"支持 140W 快速充电",description:"位于机身左侧后部，采用磁吸导向凹槽与 5 枚镀金触点设计，搭配 140W USB-C 电源适配器实现快速充电。",anchor:[-178.5,8.5,-91.5],attachTo:"base",cameraPreset:"left-ports",highlightKey:"port-magsafe"},{id:"thunderbolt",title:"Thunderbolt 5 端口 × 3",subtitle:"最高 120Gb/s · DisplayPort 2.1 · USB 4",description:"2024 年款 M4 Pro 专属升级，机身左侧 2 个、右侧 1 个，支持双向高速数据传输、充电及多台高分辨率外接显示器。",anchor:[-178.5,8.5,-60.2],attachTo:"base",cameraPreset:"left-ports",highlightKey:"port-tb-left"},{id:"hdmi",title:"HDMI 端口",subtitle:"最高支持 8K@60Hz 或 4K@240Hz",description:"位于机身右侧靠近转轴位置，无需转接器即可直连专业监视器、电视与多声道音频设备。",anchor:[178.5,8.5,-89],attachTo:"base",cameraPreset:"right-ports",highlightKey:"port-hdmi"},{id:"sdxc",title:"SDXC 卡插槽",subtitle:"专业影像素材直读",description:"位于机身右侧靠前位置，方便摄影师与影视创作者高速导入高码率 RAW 照片与 ProRes 视频素材。",anchor:[178.5,8.5,-42],attachTo:"base",cameraPreset:"right-ports",highlightKey:"port-sdxc"}];function ji(i){return i>=1024?`${i/1024}TB`:`${i}GB`}function l0(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256),s=n.data;let r=133742;const a=()=>(r=r*1664525+1013904223>>>0,r/4294967295);for(let c=0;c<256*256;c++){const l=122+Math.floor((a()-.5)*26),h=c*4;s[h]=l,s[h+1]=l,s[h+2]=l,s[h+3]=255}e.putImageData(n,0,0);const o=new pn(t);return o.wrapS=_s,o.wrapT=_s,o.repeat.set(9,9),o.anisotropy=4,o}function Nl(i){const n=document.createElement("canvas");n.width=1024,n.height=720;const s=n.getContext("2d"),r=document.createElement("canvas");r.width=1024,r.height=720;const a=r.getContext("2d"),o=i==="space-black"?"#2c2f34":"#cfd3d9",c=i==="space-black"?"#1c1e22":"#a9aeb7",l=i==="space-black"?"#3a3e45":"#e4e7ec",h=i==="space-black"?"rgba(130,136,146,0.38)":"rgba(85,90,98,0.42)";s.fillStyle=o,s.fillRect(0,0,1024,720),a.fillStyle="#808080",a.fillRect(0,0,1024,720),s.textAlign="center",s.textBaseline="middle",s.font='500 54px -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif',s.fillStyle=l,s.fillText("MacBook Pro",1024/2,720/2+1.5),s.fillStyle=c,s.fillText("MacBook Pro",1024/2,720/2),a.textAlign="center",a.textBaseline="middle",a.font=s.font,a.fillStyle="#383838",a.fillText("MacBook Pro",1024/2,720/2),s.font='400 12.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, sans-serif',s.fillStyle=h,s.fillText("Designed by Apple in California  ·  Model A3403  ·  EMC 8892  ·  16-inch M4 Pro (2024)",1024/2,92);const d=new pn(n);d.colorSpace=Le,d.anisotropy=8;const u=new pn(r);return u.anisotropy=4,{map:d,bumpMap:u}}function Ol(i){const n=document.createElement("canvas");n.width=512,n.height=2048;const s=n.getContext("2d"),r=document.createElement("canvas");r.width=512,r.height=2048;const a=r.getContext("2d"),o=document.createElement("canvas");o.width=512,o.height=2048;const c=o.getContext("2d"),l=i==="space-black"?"#2c2f35":"#cfd3da",h=i==="space-black"?"#3a3e46":"#dfe3e9",d=i==="space-black"?"#07080a":"#1b1d22";s.fillStyle=l,s.fillRect(0,0,512,2048),a.fillStyle="#c8c8c8",a.fillRect(0,0,512,2048),c.fillStyle="#5c5c5c",c.fillRect(0,0,512,2048);const u=22,f=96,g=28,_=34,m=(512-g*2)/(u-1),p=(2048-_*2)/(f-1),E=Math.min(m,p)*.29;for(let A=0;A<f;A++){const C=A%2===1?m*.5:0,L=_+A*p;for(let S=0;S<u;S++){const x=g+S*m+C;x>512-g+2||(s.beginPath(),s.arc(x,L,E*1.32,0,Math.PI*2),s.fillStyle=h,s.fill(),s.beginPath(),s.arc(x,L,E,0,Math.PI*2),s.fillStyle=d,s.fill(),a.beginPath(),a.arc(x,L,E*1.15,0,Math.PI*2),a.fillStyle="#141414",a.fill(),c.beginPath(),c.arc(x,L,E*1.05,0,Math.PI*2),c.fillStyle="#e8e8e8",c.fill())}}const b=new pn(n);b.colorSpace=Le,b.anisotropy=16,b.minFilter=Yn;const v=new pn(r);v.anisotropy=16;const P=new pn(o);return P.anisotropy=16,{map:b,bumpMap:v,roughnessMap:P}}class c0{microGrain;aluminumBody;aluminumLid;aluminumBottom;aluminumChamfer;speakerGrille;trackpadGlass;trackpadGroove;keyboardWell;keycapBody;touchIdRing;screenBezel;screenGlassOverlay;screenDimVeil;appleLogo;rubberGasket;rubberFoot;footCollar;hingePlastic;ventCavity;portCavity;portMetalShield;portTongue;magsafeGoldPin;pentalobeScrew;cameraLensGlass;cameraLed;capsLockLed;bottomTextures;speakerTextures;constructor(){this.microGrain=l0(),this.bottomTextures={"space-black":Nl("space-black"),silver:Nl("silver")},this.speakerTextures={"space-black":Ol("space-black"),silver:Ol("silver")},this.aluminumBody=new sn({color:2895668,metalness:.88,roughness:.31,bumpMap:this.microGrain,bumpScale:.035,clearcoat:.08,clearcoatRoughness:.42,envMapIntensity:1.15}),this.aluminumLid=new sn({color:2829875,metalness:.89,roughness:.3,bumpMap:this.microGrain,bumpScale:.032,clearcoat:.1,clearcoatRoughness:.38,envMapIntensity:1.2}),this.aluminumBottom=new sn({color:16777215,map:this.bottomTextures["space-black"].map,bumpMap:this.bottomTextures["space-black"].bumpMap,bumpScale:.12,metalness:.86,roughness:.33,envMapIntensity:1.05}),this.aluminumChamfer=new sn({color:3488064,metalness:.92,roughness:.22,envMapIntensity:1.35}),this.speakerGrille=new Ee({color:16777215,map:this.speakerTextures["space-black"].map,bumpMap:this.speakerTextures["space-black"].bumpMap,bumpScale:.25,roughnessMap:this.speakerTextures["space-black"].roughnessMap,metalness:.82,roughness:.9,envMapIntensity:1}),this.trackpadGlass=new sn({color:2500910,metalness:.22,roughness:.2,clearcoat:.45,clearcoatRoughness:.18,reflectivity:.55,envMapIntensity:1.05}),this.trackpadGroove=new Ee({color:1052948,metalness:.4,roughness:.65}),this.keyboardWell=new Ee({color:1184534,metalness:.58,roughness:.48,envMapIntensity:.75}),this.keycapBody=new Ee({color:1579293,metalness:.08,roughness:.52,envMapIntensity:.55}),this.touchIdRing=new sn({color:1316121,metalness:.85,roughness:.14,clearcoat:.7,clearcoatRoughness:.1}),this.screenBezel=new sn({color:592396,metalness:.08,roughness:.09,clearcoat:.92,clearcoatRoughness:.06,reflectivity:.7,envMapIntensity:.85}),this.screenGlassOverlay=new sn({color:16777215,metalness:.05,roughness:.05,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.065,depthWrite:!1,envMapIntensity:1.15}),this.screenDimVeil=new on({color:263431,transparent:!0,opacity:.04,depthWrite:!1}),this.appleLogo=new sn({color:723983,metalness:.96,roughness:.045,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.65}),this.rubberGasket=new Ee({color:1118741,metalness:.02,roughness:.82}),this.rubberFoot=new Ee({color:1513500,metalness:.02,roughness:.88}),this.footCollar=new Ee({color:2105895,metalness:.72,roughness:.34}),this.hingePlastic=new Ee({color:1908774,metalness:.24,roughness:.44}),this.ventCavity=new Ee({color:460810,metalness:.25,roughness:.78}),this.portCavity=new Ee({color:526604,metalness:.35,roughness:.72}),this.portMetalShield=new Ee({color:4540754,metalness:.9,roughness:.28}),this.portTongue=new Ee({color:1776930,metalness:.2,roughness:.55}),this.magsafeGoldPin=new Ee({color:13939304,metalness:.95,roughness:.2}),this.pentalobeScrew=new Ee({color:3882823,metalness:.92,roughness:.26}),this.cameraLensGlass=new sn({color:1054760,metalness:.15,roughness:.04,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6}),this.cameraLed=new on({color:1451032}),this.capsLockLed=new on({color:1582618}),this.applyFinish("space-black"),this.applyDisplayGlass("standard")}applyFinish(t){const e=t==="space-black";this.aluminumBody.color.setHex(e?2895669:13883358),this.aluminumBody.metalness=e?.87:.86,this.aluminumBody.roughness=e?.3:.27,this.aluminumBody.clearcoat=e?.12:.05,this.aluminumBody.envMapIntensity=e?1.25:1.08,this.aluminumLid.color.setHex(e?2764083:14014944),this.aluminumLid.metalness=e?.88:.87,this.aluminumLid.roughness=e?.29:.26,this.aluminumLid.clearcoat=e?.14:.05,this.aluminumLid.envMapIntensity=e?1.28:1.1,this.aluminumChamfer.color.setHex(e?3685444:14936046),this.aluminumChamfer.metalness=.92,this.aluminumChamfer.roughness=e?.22:.19,this.aluminumBottom.map=this.bottomTextures[t].map,this.aluminumBottom.bumpMap=this.bottomTextures[t].bumpMap,this.aluminumBottom.metalness=e?.85:.84,this.aluminumBottom.roughness=e?.32:.29,this.aluminumBottom.needsUpdate=!0,this.speakerGrille.map=this.speakerTextures[t].map,this.speakerGrille.bumpMap=this.speakerTextures[t].bumpMap,this.speakerGrille.roughnessMap=this.speakerTextures[t].roughnessMap,this.speakerGrille.metalness=e?.8:.82,this.speakerGrille.needsUpdate=!0,this.trackpadGlass.color.setHex(e?2237739:12633807),this.trackpadGlass.metalness=e?.22:.25,this.trackpadGlass.roughness=e?.21:.19,this.trackpadGlass.clearcoat=.42,this.trackpadGlass.clearcoatRoughness=.18,this.appleLogo.color.setHex(e?723983:1711394),this.appleLogo.metalness=.96,this.appleLogo.roughness=e?.05:.04,this.appleLogo.clearcoat=1,this.pentalobeScrew.color.setHex(e?3553858:12107464),this.footCollar.color.setHex(e?2040102:5396062),this.portMetalShield.color.setHex(e?3948616:8159884)}applyDisplayGlass(t){const e=t==="nano-texture";this.screenGlassOverlay.roughness=e?.42:.04,this.screenGlassOverlay.clearcoat=e?.12:1,this.screenGlassOverlay.clearcoatRoughness=e?.55:.04,this.screenGlassOverlay.opacity=e?.045:.068,this.screenGlassOverlay.envMapIntensity=e?.55:1.15,this.screenBezel.roughness=e?.26:.08,this.screenBezel.clearcoat=e?.35:.92}setHighlight(t,e){!t||!(t instanceof Ee)||(e?(t.emissive.setHex(2250154),t.emissiveIntensity=.22):(t.emissive.setHex(0),t.emissiveIntensity=0))}dispose(){this.microGrain.dispose(),Object.values(this.bottomTextures).forEach(e=>{e.map.dispose(),e.bumpMap.dispose()}),Object.values(this.speakerTextures).forEach(e=>{e.map.dispose(),e.bumpMap.dispose(),e.roughnessMap.dispose()}),[this.aluminumBody,this.aluminumLid,this.aluminumBottom,this.aluminumChamfer,this.speakerGrille,this.trackpadGlass,this.trackpadGroove,this.keyboardWell,this.keycapBody,this.touchIdRing,this.screenBezel,this.screenGlassOverlay,this.screenDimVeil,this.appleLogo,this.rubberGasket,this.rubberFoot,this.footCollar,this.hingePlastic,this.ventCavity,this.portCavity,this.portMetalShield,this.portTongue,this.magsafeGoldPin,this.pentalobeScrew,this.cameraLensGlass,this.cameraLed,this.capsLockLed].forEach(e=>e.dispose())}}function Fe(i,t,e,n=0,s=0){const r=new mn,a=n-i/2,o=n+i/2,c=s-t/2,l=s+t/2,h=Math.min(e,i/2,t/2);return r.moveTo(a+h,c),r.lineTo(o-h,c),r.quadraticCurveTo(o,c,o,c+h),r.lineTo(o,l-h),r.quadraticCurveTo(o,l,o-h,l),r.lineTo(a+h,l),r.quadraticCurveTo(a,l,a,l-h),r.lineTo(a,c+h),r.quadraticCurveTo(a,c,a+h,c),r}function qn(i,t,e,n,s){const r=new Nn,a=i-e/2,o=i+e/2,c=t-n/2,l=t+n/2,h=Math.min(s,e/2,n/2);return r.moveTo(a+h,c),r.quadraticCurveTo(a,c,a,c+h),r.lineTo(a,l-h),r.quadraticCurveTo(a,l,a+h,l),r.lineTo(o-h,l),r.quadraticCurveTo(o,l,o,l-h),r.lineTo(o,c+h),r.quadraticCurveTo(o,c,o-h,c),r.lineTo(a+h,c),r}function Fl(i,t,e,n,s=!1){const r=e/2,a=n/2,o=a*.25,c=1.65,l=[[i-r,t+a],[i+r,t+a],[i+r,t-o],[i+r-c,t-a],[i-r+c,t-a],[i-r,t-o]],h=s?new mn:new Nn;if(s){h.moveTo(l[0][0],l[0][1]);for(let d=1;d<l.length;d++)h.lineTo(l[d][0],l[d][1]);h.closePath()}else{h.moveTo(l[0][0],l[0][1]);for(let d=l.length-1;d>=1;d--)h.lineTo(l[d][0],l[d][1]);h.closePath()}return h}function h0(i,t,e){const n=[],r=(c,l,h,d)=>{for(let u=0;u<=14;u++){const f=h+(d-h)*u/14;n.push({x:c+Math.cos(f)*e,z:l+Math.sin(f)*e})}};r(i-e,t-e,0,Math.PI/2);const a=[i-e-12,80,54,47,44,40,34,24,12,0,-12,-24,-34,-40,-44,-47,-54,-80,-(i-e-12)];for(const c of a)n.push({x:c,z:t});r(-(i-e),t-e,Math.PI/2,Math.PI),n.push({x:-i,z:112}),n.push({x:-i,z:-112}),r(-(i-e),-(t-e),Math.PI,Math.PI*1.5);const o=[-146,-142,-140,-100,-50,0,50,100,140,142,146];for(const c of o)n.push({x:c,z:-t});return r(i-e,-(t-e),Math.PI*1.5,Math.PI*2),n.push({x:i,z:-112}),n.push({x:i,z:112}),n}function kc(i){const e=I.THUMB_NOTCH_W/2,n=Math.abs(i);if(n>=e)return 0;if(n<=35)return 1;const s=(n-35)/(e-35);return .5*(1+Math.cos(Math.PI*s))}function d0(){const i=I.BASE_BOTTOM_CURVE_R,t=I.BASE_BOTTOM_Y,e=t+i,n=I.BASE_TOP_Y-.35,s=I.BASE_TOP_Y,r=[],a=9;for(let m=0;m<=a;m++){const p=Math.PI/2*(m/a),E=e-i*Math.cos(p),b=i*(1-Math.sin(p));r.push([E,b])}const o=r.length-1;r.push([8.5,0]),r.push([n,0]);const c=r.length-1;r.push([n+.22,.14]),r.push([s,.35]);const l=r.length,h=r.map(([,m])=>h0(I.HALF_W-m,I.HALF_D-m,Math.max(2,I.CORNER_RADIUS-m))),d=h[0].length,u=[],f=[],g=[];for(let m=0;m<l;m++){const[p]=r[m],E=h[m];for(let b=0;b<d;b++){let{x:v,z:P}=E[b],A=p;if(P>I.HALF_D-10&&p>8.6){const C=kc(v);if(C>0){const L=Math.min(1,(p-8.6)/(s-8.6));A-=I.THUMB_NOTCH_DROP*C*Math.pow(L,1.25),P-=I.THUMB_NOTCH_DEPTH*C*Math.pow(L,.9)}}if(P<-124.05+6&&Math.abs(v)<=141.5&&p>7.5){const C=Math.abs(v)>139.5?(141.5-Math.abs(v))/2:1;A=p-(p-6.8)*C}u.push(v,A,P),f.push((v+I.HALF_W)/I.WIDTH,(A-t)/I.BASE_HEIGHT)}}for(let m=0;m<l-1;m++){const p=m>=o&&m<c;for(let E=0;E<d;E++){const b=(E+1)%d,v=h[o][E],P=h[o][b];if(p){const x=Math.abs(v.x+I.HALF_W)<.05&&Math.abs(P.x+I.HALF_W)<.05&&Math.max(Math.abs(v.z),Math.abs(P.z))<=112.05,R=Math.abs(v.x-I.HALF_W)<.05&&Math.abs(P.x-I.HALF_W)<.05&&Math.max(Math.abs(v.z),Math.abs(P.z))<=112.05;if(x||R)continue}const A=m*d+E,C=m*d+b,L=(m+1)*d+b,S=(m+1)*d+E;g.push(A,S,C),g.push(C,S,L)}}const _=new qe;return _.setAttribute("position",new fe(u,3)),_.setAttribute("uv",new fe(f,2)),_.setIndex(g),_.computeVertexNormals(),_}function u0(){const t=I.HALF_W-.35,e=I.HALF_D-.35,n=I.CORNER_RADIUS-.35,s=new mn;s.moveTo(141,e),s.lineTo(t-n,e),s.quadraticCurveTo(t,e,t,e-n),s.lineTo(t,-113.55),s.quadraticCurveTo(t,-e,t-n,-e),s.lineTo(44,-e);const r=16;for(let o=0;o<=r;o++){const c=44-88*o/r,l=kc(c)*I.THUMB_NOTCH_DEPTH;s.lineTo(c,-(e-l))}s.lineTo(-167.35,-e),s.quadraticCurveTo(-t,-e,-t,-113.55),s.lineTo(-t,e-n),s.quadraticCurveTo(-t,e,-167.35,e),s.lineTo(-141,e),s.lineTo(-141,113.8),s.lineTo(141,113.8),s.closePath(),s.holes.push(qn(0,44,I.KB_WELL_W,I.KB_WELL_D,I.KB_WELL_CORNER_R)),s.holes.push(qn(0,-67.5,I.TRACKPAD_W+.9,I.TRACKPAD_D+.9,I.TRACKPAD_CORNER_R+.3));const a=new vn(s,18);return a.rotateX(-Math.PI/2),a.translate(0,I.BASE_TOP_Y,0),a}function f0(i,t){const e=new De,n=I.BASE_BOTTOM_Y+I.BASE_BOTTOM_CURVE_R,s=I.BASE_TOP_Y-.35,r=s-n,a=(n+s)/2,o=I.PORT_Y-a,c=(R,G,F,k,X,V,Z)=>{const H=new De,j=R==="left"?-177.85:I.HALF_W,it=R==="left"?1:-1,dt=.55,mt=new mn,Ft=new gu().setFromPoints(F.getPoints(24)),$=Ft.min.x-dt,st=Ft.max.x+dt,vt=Ft.min.y-dt,at=Ft.max.y+dt;mt.moveTo($,vt),mt.lineTo(st,vt),mt.lineTo(st,at),mt.lineTo($,at),mt.closePath();const Pt=new Nn(F.getPoints(28).reverse());mt.holes.push(Pt);const Dt=new Ln(mt,{depth:k,bevelEnabled:!1,curveSegments:16});R==="left"?Dt.rotateY(Math.PI/2):Dt.rotateY(-Math.PI/2);const It=new St(Dt,V);It.position.set(j+it*.04,I.PORT_Y,G),H.add(It);const Ht=new $e(st-$+.6,at-vt+.6);R==="left"?Ht.rotateY(-Math.PI/2):Ht.rotateY(Math.PI/2);const J=new St(Ht,X);return J.position.set(j+it*k,I.PORT_Y,G),H.add(J),Z&&t.set(Z,It),H},l=new mn;l.moveTo(-112,-r/2),l.lineTo(112,-r/2),l.lineTo(112,r/2),l.lineTo(-112,r/2),l.closePath(),l.holes.push(qn(I.PORT_LEFT_MAGSAFE_Z,o,15.6,3.8,1.8)),l.holes.push(qn(I.PORT_LEFT_TB1_Z,o,8.9,3.1,1.5)),l.holes.push(qn(I.PORT_LEFT_TB2_Z,o,8.9,3.1,1.5));const h=new Nn;h.absarc(I.PORT_LEFT_JACK_Z,o,1.8,0,Math.PI*2,!0),l.holes.push(h);const d=new vn(l,20);d.rotateY(-Math.PI/2);const u=new St(d,i.aluminumBody);u.position.set(-177.85,a,0),u.castShadow=!0,u.receiveShadow=!0,e.add(u);const f=c("left",I.PORT_LEFT_MAGSAFE_Z,Fe(15.6,3.8,1.8),3.2,i.portCavity,i.aluminumChamfer,"port-magsafe"),g=new St(new Te(1,1.6,10.6),i.portTongue);g.position.set(-177.85+2.55,I.PORT_Y,I.PORT_LEFT_MAGSAFE_Z),f.add(g);const _=new Cn(.32,.32,.7,12);_.rotateZ(Math.PI/2);for(let R=-2;R<=2;R++){const G=new St(_,i.magsafeGoldPin);G.position.set(-177.85+2.05,I.PORT_Y,I.PORT_LEFT_MAGSAFE_Z+R*1.65),f.add(G)}e.add(f);for(const[R,G]of[I.PORT_LEFT_TB1_Z,I.PORT_LEFT_TB2_Z].entries()){const F=c("left",G,Fe(8.9,3.1,1.5),4.8,i.portCavity,i.portMetalShield,R===0?"port-tb-left":void 0),k=new St(new Te(3.6,.65,6.2),i.portTongue);k.position.set(-177.85+2.8,I.PORT_Y,G),F.add(k),e.add(F)}const m=new St(new Cn(1.78,1.78,5.2,24,1,!0),i.portCavity);m.rotation.z=Math.PI/2,m.position.set(-177.85+2.6,I.PORT_Y,I.PORT_LEFT_JACK_Z),m.material=i.portCavity.clone(),m.material.side=ke,e.add(m);const p=new St(new fn(1.8,20),i.portCavity);p.rotation.y=-Math.PI/2,p.position.set(-177.85+5.1,I.PORT_Y,I.PORT_LEFT_JACK_Z),e.add(p);const E=new mn;E.moveTo(-112,-r/2),E.lineTo(112,-r/2),E.lineTo(112,r/2),E.lineTo(-112,r/2),E.closePath(),E.holes.push(Fl(89,o,14.5,4.6,!1)),E.holes.push(qn(68.5,o,8.9,3.1,1.5)),E.holes.push(qn(42,o,25,2.4,1.1));const b=new vn(E,20);b.rotateY(Math.PI/2);const v=new St(b,i.aluminumBody);v.position.set(I.HALF_W,a,0),v.castShadow=!0,v.receiveShadow=!0,e.add(v);const P=c("right",I.PORT_RIGHT_HDMI_Z,Fl(0,0,14.5,4.6,!0),5,i.portCavity,i.portMetalShield,"port-hdmi"),A=new St(new Te(3.8,.9,10.6),i.portTongue);A.position.set(I.HALF_W-2.9,I.PORT_Y+.15,I.PORT_RIGHT_HDMI_Z),P.add(A),e.add(P);const C=c("right",I.PORT_RIGHT_TB3_Z,Fe(8.9,3.1,1.5),4.8,i.portCavity,i.portMetalShield),L=new St(new Te(3.6,.65,6.2),i.portTongue);L.position.set(I.HALF_W-2.8,I.PORT_Y,I.PORT_RIGHT_TB3_Z),C.add(L),e.add(C);const S=c("right",I.PORT_RIGHT_SDXC_Z,Fe(25,2.4,1.1),5.2,i.portCavity,i.aluminumChamfer,"port-sdxc"),x=new St(new Te(2.5,.55,22.8),i.portTongue);return x.position.set(I.HALF_W-3.6,I.PORT_Y-.45,I.PORT_RIGHT_SDXC_Z),S.add(x),e.add(S),e}function p0(i){const t=new De,e=I.BASE_BOTTOM_CURVE_R,n=I.WIDTH-e*2,s=I.DEPTH-e*2,r=Math.max(2.5,I.CORNER_RADIUS-e),a=Fe(n,s,r),o=new vn(a,18),c=o.attributes.position,l=new Float32Array(c.count*2);for(let k=0;k<c.count;k++){const X=c.getX(k),V=c.getY(k);l[k*2]=(X+n/2)/n,l[k*2+1]=(V+s/2)/s}o.setAttribute("uv",new je(l,2)),o.rotateX(Math.PI/2);const h=new St(o,i.aluminumBottom);h.position.y=I.BASE_BOTTOM_Y,h.receiveShadow=!0,t.add(h);const d=Fe(n-4,s-4,Math.max(2,r-1.5));d.holes.push(qn(0,0,n-4.8,s-4.8,Math.max(1.5,r-2)));const u=new vn(d,16);u.rotateX(Math.PI/2);const f=new St(u,i.trackpadGroove);f.position.y=I.BASE_BOTTOM_Y-.03,t.add(f);const g=[[-144.5,-95.5],[I.FOOT_X,-95.5],[-144.5,I.FOOT_Z],[I.FOOT_X,I.FOOT_Z]],_=new Cn(I.FOOT_OUTER_R-.9,I.FOOT_OUTER_R,.75,32),m=new Cn(I.FOOT_INNER_R-.5,I.FOOT_INNER_R,I.FOOT_HEIGHT,32);for(const[k,X]of g){const V=new De;V.position.set(k,0,X);const Z=new St(_,i.footCollar);Z.position.y=I.BASE_BOTTOM_Y-.36,Z.castShadow=!0,V.add(Z);const H=new St(m,i.rubberFoot);H.position.y=I.FOOT_HEIGHT/2,H.castShadow=!0,H.receiveShadow=!0,V.add(H),t.add(V)}const p=[[-116,109.5],[-40,109.5],[40,109.5],[116,109.5],[-116,-109.5],[-40,-109.5],[40,-109.5],[116,-109.5]],E=new Cn(1.18,1.18,.16,16),b=new Cn(.42,.32,.12,5);for(const[k,X]of p){const V=new St(E,i.pentalobeScrew);V.position.set(k,I.BASE_BOTTOM_Y-.04,X),t.add(V);const Z=new St(b,i.portCavity);Z.position.set(k,I.BASE_BOTTOM_Y-.09,X),t.add(Z)}const v=I.SIDE_VENT_Z_END-I.SIDE_VENT_Z_START,P=(I.SIDE_VENT_Z_START+I.SIDE_VENT_Z_END)/2,A=new Te(2.2,1.25,v);for(const k of[-1,1]){const X=new St(A,i.ventCavity);X.position.set(k*(I.HALF_W-2.35),I.SIDE_VENT_Y-.12,P),X.rotation.z=k*.48,t.add(X)}const C=new St(new Te(I.HINGE_BAY_W,5.4,10.6),i.ventCavity);C.position.set(0,7.6,-118.9),t.add(C);const L=new Te(1.1,3.8,2.4),S=28,x=new wd(L,i.hingePlastic,S),R=new xe;for(let k=0;k<S;k++){const X=-126+252*k/(S-1);R.position.set(X,6.9,-122.4),R.updateMatrix(),x.setMatrixAt(k,R.matrix)}x.instanceMatrix.needsUpdate=!0,t.add(x);const G=new Te(.6,5.8,10.4);for(const k of[-1,1]){const X=new St(G,i.aluminumBody);X.position.set(k*141,9.2,-118.9),t.add(X)}const F=new St(new Te(I.THUMB_NOTCH_W-4,2.4,6.2),i.aluminumChamfer);return F.position.set(0,I.BASE_TOP_Y-1.55,I.HALF_D-2.8),t.add(F),t}function m0(i){const t=new De;t.name="MacBookBaseChassis";const e=new Map,n=d0(),s=new St(n,i.aluminumBody);s.name="UnibodySkirt",s.castShadow=!0,s.receiveShadow=!0,t.add(s);const r=u0(),a=new St(r,i.aluminumBody);return a.name="TopDeckPlate",a.castShadow=!0,a.receiveShadow=!0,t.add(a),t.add(f0(i,e)),t.add(p0(i)),{group:t,highlightRegistry:e}}function g0(){const n=(a,o)=>[(a-50)*.44,(54-o)*.44],s=new mn;s.moveTo(...n(76.5,53.5)),s.bezierCurveTo(...n(76.4,41.8),...n(86.1,36.1),...n(86.5,35.8)),s.bezierCurveTo(...n(81,27.8),...n(72.5,26.7),...n(69.5,26.5)),s.bezierCurveTo(...n(62.3,25.8),...n(55.4,30.8),...n(51.7,30.8)),s.bezierCurveTo(...n(48,30.8),...n(42.3,26.6),...n(36.2,26.7)),s.bezierCurveTo(...n(28.3,26.8),...n(21,31.3),...n(17,38.3)),s.bezierCurveTo(...n(8.8,52.6),...n(14.9,73.7),...n(22.8,85.2)),s.bezierCurveTo(...n(26.7,90.8),...n(31.3,97.1),...n(37.4,96.9)),s.bezierCurveTo(...n(43.3,96.7),...n(45.5,93.1),...n(52.6,93.1)),s.bezierCurveTo(...n(59.7,93.1),...n(61.7,96.9),...n(67.9,96.8)),s.bezierCurveTo(...n(74.3,96.7),...n(78.3,91),...n(82.1,85.4)),s.bezierCurveTo(...n(86.6,78.8),...n(88.5,72.4),...n(88.6,72.1)),s.bezierCurveTo(...n(88.4,72),...n(76.6,67.5),...n(76.5,53.5)),s.closePath();const r=new mn;return r.moveTo(...n(64.8,19.6)),r.bezierCurveTo(...n(68.1,15.6),...n(70.3,10),...n(69.7,4.4)),r.bezierCurveTo(...n(64.9,4.6),...n(59.1,7.6),...n(55.7,11.6)),r.bezierCurveTo(...n(52.7,15.1),...n(50.1,20.8),...n(50.8,26.2)),r.bezierCurveTo(...n(56.1,26.6),...n(61.5,23.5),...n(64.8,19.6)),r.closePath(),[s,r]}function _0(i){const t=I.WIDTH-2.4,e=I.DEPTH-2.4,n=I.CORNER_RADIUS-1.2,s=Fe(t,e,n,0,0),r=I.DISPLAY_ACTIVE_W/2,a=I.DISPLAY_ACTIVE_H/2,o=i,c=o-a,l=o+a,h=I.DISPLAY_TOP_CORNER_R,d=I.NOTCH_W/2,u=I.NOTCH_H,f=I.NOTCH_CORNER_R,g=new Nn;return g.moveTo(-r,c),g.lineTo(-r,l-h),g.quadraticCurveTo(-r,l,-r+h,l),g.lineTo(-d-1,l),g.quadraticCurveTo(-d,l,-d,l-1),g.lineTo(-d,l-u+f),g.quadraticCurveTo(-d,l-u,-d+f,l-u),g.lineTo(d-f,l-u),g.quadraticCurveTo(d,l-u,d,l-u+f),g.lineTo(d,l-1),g.quadraticCurveTo(d,l,d+1,l),g.lineTo(r-h,l),g.quadraticCurveTo(r,l,r,l-h),g.lineTo(r,c),g.closePath(),s.holes.push(g),new vn(s,18)}function v0(){return new Un({vertexShader:`
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      void main() {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
      }
    `,transparent:!0,blending:Rn,depthTest:!0,depthWrite:!0,side:Dn})}function y0(i){const t=new De;t.name="MacBookLidPivot",t.position.set(0,I.HINGE_AXIS_Y,I.HINGE_AXIS_Z);const e=new Map,n=I.HALF_D-4.65,s=I.LID_BOTTOM_Y-I.HINGE_AXIS_Y,r=I.LID_TOP_Y-I.HINGE_AXIS_Y,a=1.05,o=Fe(I.WIDTH-a*2,I.DEPTH-a*2,I.CORNER_RADIUS-a),c=I.LID_HEIGHT-a-.15,l=new Ln(o,{depth:c,bevelEnabled:!0,bevelSegments:6,steps:1,bevelSize:a,bevelThickness:a,curveSegments:22}),h=l.attributes.position;for(let Dt=0;Dt<h.count;Dt++){const It=h.getZ(Dt);It<0&&h.setZ(Dt,It*.24)}l.computeVertexNormals(),l.rotateX(-Math.PI/2);const d=new jn().setFromBufferAttribute(l.attributes.position),u=(r-(s+.48))/(d.max.y-d.min.y);l.scale(1,u,1),l.computeBoundingBox();const f=s+.48-l.boundingBox.min.y;l.translate(0,f,n);const g=new St(l,i.aluminumLid);g.name="LidAluminumShell",g.castShadow=!0,g.receiveShadow=!0,t.add(g);const _=Fe(I.WIDTH-.7,I.DEPTH-.7,I.CORNER_RADIUS-.4),m=new Nn(Fe(I.WIDTH-2.6,I.DEPTH-2.6,I.CORNER_RADIUS-1.3).getPoints(32).reverse());_.holes.push(m);const p=new Ln(_,{depth:.35,bevelEnabled:!1,curveSegments:16});p.rotateX(Math.PI/2);const E=new St(p,i.rubberGasket);E.position.set(0,s+.26,n),t.add(E);const b=g0(),v=new Ln(b,{depth:.09,bevelEnabled:!1,curveSegments:24});v.rotateY(Math.PI),v.rotateX(Math.PI/2);const P=new St(v,i.appleLogo);P.name="AppleLogoInlay",P.position.set(0,r+.02,n),t.add(P);const A=243.45-I.DISPLAY_TOP_MARGIN-I.DISPLAY_ACTIVE_H/2,C=A-n,L=_0(C);L.rotateX(Math.PI/2);const S=new St(L,i.screenBezel);S.name="DisplayBlackBezel",S.position.set(0,s+.04,n),S.renderOrder=2,t.add(S),e.set("screen-bezel",S);const x=243.45-I.DISPLAY_TOP_MARGIN-I.NOTCH_H/2,R=new De;R.name="CenterStageCameraModule",R.position.set(0,s+.01,x);const G=new St(new gr(1.15,1.55,24),i.touchIdRing);G.rotation.x=Math.PI/2,R.add(G);const F=new St(new fn(1.15,24),i.cameraLensGlass);F.rotation.x=Math.PI/2,F.position.y=.01,R.add(F);const k=new St(new fn(.46,16),new on({color:2110824}));k.rotation.x=Math.PI/2,k.position.y=-.01,R.add(k);const X=new St(new fn(.42,14),i.portCavity);X.rotation.x=Math.PI/2,X.position.set(-4.6,-.01,0),R.add(X);const V=new St(new fn(.36,14),i.cameraLed);V.rotation.x=Math.PI/2,V.position.set(4.6,-.01,0),R.add(V),t.add(R),e.set("notch",G);const Z=new $e(I.DISPLAY_ACTIVE_W+.4,I.DISPLAY_ACTIVE_H+.4);Z.rotateX(Math.PI/2);const H=new St(Z,v0());H.name="ScreenAlphaCutout",H.position.set(0,s+.24,A),H.renderOrder=1,t.add(H);const j=new $e(I.DISPLAY_ACTIVE_W-.1,I.DISPLAY_ACTIVE_H-.1);j.rotateX(Math.PI/2);const it=new St(j,i.screenDimVeil);it.name="ScreenDimVeil",it.position.set(0,s+.15,A),it.renderOrder=3,t.add(it);const dt=new St(j,i.screenGlassOverlay);dt.name="ScreenSpecularGlass",dt.position.set(0,s+.1,A),dt.renderOrder=4,t.add(dt);const mt=new Cn(I.HINGE_BARREL_R,I.HINGE_BARREL_R,I.HINGE_BARREL_W,24);mt.rotateZ(Math.PI/2);const Ft=new St(mt,i.hingePlastic);Ft.name="ClutchHingeBarrel",Ft.position.set(0,.25,-.35),Ft.castShadow=!0,t.add(Ft);const $=new St(new Te(I.HINGE_BARREL_W,2.2,5.2),i.hingePlastic);$.position.set(0,1.35,1.6),t.add($);const st=new Te(I.WIDTH,9,22),vt=new on({visible:!1}),at=new St(st,vt);at.name="LidDragHandle",at.position.set(0,s+2.5,236),t.add(at);const Pt=new D(0,s+.24,A);return{lidPivotGroup:t,screenAnchorLocalPos:Pt,screenGlassMesh:dt,screenDimMesh:it,screenCutoutMesh:H,lidDragHandleMesh:at,highlightRegistry:e}}function x0(){const i=[],t=(e,n)=>{let s=0;for(const r of n)i.push({...r,row:e,xUnits:s}),s+=r.wUnits};return t(0,[{code:"Escape",label:"esc",align:"bl",wUnits:1.5},{code:"F1",label:"F1",icon:"bright-down",wUnits:1},{code:"F2",label:"F2",icon:"bright-up",wUnits:1},{code:"F3",label:"F3",icon:"mission",wUnits:1},{code:"F4",label:"F4",icon:"spotlight",wUnits:1},{code:"F5",label:"F5",icon:"dictation",wUnits:1},{code:"F6",label:"F6",icon:"focus",wUnits:1},{code:"F7",label:"F7",icon:"rewind",wUnits:1},{code:"F8",label:"F8",icon:"play",wUnits:1},{code:"F9",label:"F9",icon:"ff",wUnits:1},{code:"F10",label:"F10",icon:"mute",wUnits:1},{code:"F11",label:"F11",icon:"vol-down",wUnits:1},{code:"F12",label:"F12",icon:"vol-up",wUnits:1},{code:"TouchID",icon:"touch-id",wUnits:1}]),t(1,[{code:"Backquote",label:"`",subLabel:"~",wUnits:1},{code:"Digit1",label:"1",subLabel:"!",wUnits:1},{code:"Digit2",label:"2",subLabel:"@",wUnits:1},{code:"Digit3",label:"3",subLabel:"#",wUnits:1},{code:"Digit4",label:"4",subLabel:"$",wUnits:1},{code:"Digit5",label:"5",subLabel:"%",wUnits:1},{code:"Digit6",label:"6",subLabel:"^",wUnits:1},{code:"Digit7",label:"7",subLabel:"&",wUnits:1},{code:"Digit8",label:"8",subLabel:"*",wUnits:1},{code:"Digit9",label:"9",subLabel:"(",wUnits:1},{code:"Digit0",label:"0",subLabel:")",wUnits:1},{code:"Minus",label:"-",subLabel:"_",wUnits:1},{code:"Equal",label:"=",subLabel:"+",wUnits:1},{code:"Backspace",label:"delete",align:"br",wUnits:1.5}]),t(2,[{code:"Tab",label:"tab",align:"bl",wUnits:1.5},{code:"KeyQ",label:"Q",wUnits:1},{code:"KeyW",label:"W",wUnits:1},{code:"KeyE",label:"E",wUnits:1},{code:"KeyR",label:"R",wUnits:1},{code:"KeyT",label:"T",wUnits:1},{code:"KeyY",label:"Y",wUnits:1},{code:"KeyU",label:"U",wUnits:1},{code:"KeyI",label:"I",wUnits:1},{code:"KeyO",label:"O",wUnits:1},{code:"KeyP",label:"P",wUnits:1},{code:"BracketLeft",label:"[",subLabel:"{",wUnits:1},{code:"BracketRight",label:"]",subLabel:"}",wUnits:1},{code:"Backslash",label:"\\",subLabel:"|",wUnits:1}]),t(3,[{code:"CapsLock",label:"caps lock",align:"bl",wUnits:1.75},{code:"KeyA",label:"A",wUnits:1},{code:"KeyS",label:"S",wUnits:1},{code:"KeyD",label:"D",wUnits:1},{code:"KeyF",label:"F",wUnits:1},{code:"KeyG",label:"G",wUnits:1},{code:"KeyH",label:"H",wUnits:1},{code:"KeyJ",label:"J",wUnits:1},{code:"KeyK",label:"K",wUnits:1},{code:"KeyL",label:"L",wUnits:1},{code:"Semicolon",label:";",subLabel:":",wUnits:1},{code:"Quote",label:"'",subLabel:'"',wUnits:1},{code:"Enter",label:"return",align:"br",wUnits:1.75}]),t(4,[{code:"ShiftLeft",label:"shift",align:"bl",wUnits:2.25},{code:"KeyZ",label:"Z",wUnits:1},{code:"KeyX",label:"X",wUnits:1},{code:"KeyC",label:"C",wUnits:1},{code:"KeyV",label:"V",wUnits:1},{code:"KeyB",label:"B",wUnits:1},{code:"KeyN",label:"N",wUnits:1},{code:"KeyM",label:"M",wUnits:1},{code:"Comma",label:",",subLabel:"<",wUnits:1},{code:"Period",label:".",subLabel:">",wUnits:1},{code:"Slash",label:"/",subLabel:"?",wUnits:1},{code:"ShiftRight",label:"shift",align:"br",wUnits:2.25}]),t(5,[{code:"Fn",topRight:"fn",icon:"globe",wUnits:1},{code:"ControlLeft",label:"control",topRight:"⌃",wUnits:1},{code:"AltLeft",label:"option",topRight:"⌥",wUnits:1},{code:"MetaLeft",label:"command",topRight:"⌘",wUnits:1.25},{code:"Space",wUnits:5},{code:"MetaRight",label:"command",topLeft:"⌘",wUnits:1.25},{code:"AltRight",label:"option",topLeft:"⌥",wUnits:1}]),i.push({code:"ArrowLeft",icon:"arrow-left",wUnits:1,row:5,xUnits:11.5,halfHeight:"bottom"}),i.push({code:"ArrowUp",icon:"arrow-up",wUnits:1,row:5,xUnits:12.5,halfHeight:"top"}),i.push({code:"ArrowDown",icon:"arrow-down",wUnits:1,row:5,xUnits:12.5,halfHeight:"bottom"}),i.push({code:"ArrowRight",icon:"arrow-right",wUnits:1,row:5,xUnits:13.5,halfHeight:"bottom"}),i}function ta(i,t,e,n,s,r){switch(i.save(),i.strokeStyle=r,i.fillStyle=r,i.lineWidth=Math.max(1.8,s*.095),i.lineCap="round",i.lineJoin="round",t){case"bright-down":case"bright-up":{const a=t==="bright-up"?s*.25:s*.2,o=t==="bright-up"?s*.52:s*.4,c=a+s*.1;i.beginPath(),i.arc(e,n,a,0,Math.PI*2),i.stroke();for(let l=0;l<8;l++){const h=l*Math.PI/4;i.beginPath(),i.moveTo(e+Math.cos(h)*c,n+Math.sin(h)*c),i.lineTo(e+Math.cos(h)*o,n+Math.sin(h)*o),i.stroke()}break}case"mission":{i.strokeRect(e-s*.44,n-s*.3,s*.36,s*.28),i.strokeRect(e+s*.08,n-s*.3,s*.36,s*.22),i.strokeRect(e-s*.16,n+s*.08,s*.42,s*.24);break}case"spotlight":{const a=s*.28;i.beginPath(),i.arc(e-s*.07,n-s*.07,a,0,Math.PI*2),i.stroke(),i.beginPath(),i.moveTo(e+s*.14,n+s*.14),i.lineTo(e+s*.38,n+s*.38),i.stroke();break}case"dictation":{i.beginPath(),i.roundRect(e-s*.14,n-s*.38,s*.28,s*.44,s*.14),i.stroke(),i.beginPath(),i.arc(e,n-s*.04,s*.28,.15*Math.PI,.85*Math.PI),i.stroke(),i.beginPath(),i.moveTo(e,n+s*.24),i.lineTo(e,n+s*.4),i.moveTo(e-s*.18,n+s*.4),i.lineTo(e+s*.18,n+s*.4),i.stroke();break}case"focus":{i.beginPath(),i.arc(e,n,s*.34,.35*Math.PI,1.75*Math.PI,!1),i.quadraticCurveTo(e-s*.05,n,e+s*.16,n+s*.3),i.closePath(),i.stroke();break}case"rewind":{const a=o=>{i.beginPath(),i.moveTo(e+o,n-s*.24),i.lineTo(e+o-s*.34,n),i.lineTo(e+o,n+s*.24),i.closePath(),i.stroke()};a(0),a(s*.36);break}case"ff":{const a=o=>{i.beginPath(),i.moveTo(e+o,n-s*.24),i.lineTo(e+o+s*.34,n),i.lineTo(e+o,n+s*.24),i.closePath(),i.stroke()};a(-s*.36),a(0);break}case"play":{i.beginPath(),i.moveTo(e-s*.36,n-s*.24),i.lineTo(e-s*.04,n),i.lineTo(e-s*.36,n+s*.24),i.closePath(),i.stroke(),i.beginPath(),i.moveTo(e+s*.14,n-s*.23),i.lineTo(e+s*.14,n+s*.23),i.moveTo(e+s*.32,n-s*.23),i.lineTo(e+s*.32,n+s*.23),i.stroke();break}case"mute":case"vol-down":case"vol-up":{const a=t==="mute"?0:-s*.14;i.beginPath(),i.moveTo(e+a-s*.24,n-s*.12),i.lineTo(e+a-s*.08,n-s*.12),i.lineTo(e+a+s*.1,n-s*.28),i.lineTo(e+a+s*.1,n+s*.28),i.lineTo(e+a-s*.08,n+s*.12),i.lineTo(e+a-s*.24,n+s*.12),i.closePath(),i.stroke(),(t==="vol-down"||t==="vol-up")&&(i.beginPath(),i.arc(e+a+s*.14,n,s*.18,-.35*Math.PI,.35*Math.PI),i.stroke()),t==="vol-up"&&(i.beginPath(),i.arc(e+a+s*.14,n,s*.34,-.35*Math.PI,.35*Math.PI),i.stroke());break}case"globe":{const a=s*.34;i.beginPath(),i.arc(e,n,a,0,Math.PI*2),i.stroke(),i.beginPath(),i.ellipse(e,n,a*.48,a,0,0,Math.PI*2),i.stroke(),i.beginPath(),i.moveTo(e-a,n),i.lineTo(e+a,n),i.stroke();break}case"arrow-up":case"arrow-down":case"arrow-left":case"arrow-right":{const a=s*.24;i.beginPath(),t==="arrow-up"?(i.moveTo(e,n-a*.7),i.lineTo(e+a,n+a*.65),i.lineTo(e-a,n+a*.65)):t==="arrow-down"?(i.moveTo(e,n+a*.7),i.lineTo(e+a,n-a*.65),i.lineTo(e-a,n-a*.65)):t==="arrow-left"?(i.moveTo(e-a*.75,n),i.lineTo(e+a*.6,n-a*.85),i.lineTo(e+a*.6,n+a*.85)):(i.moveTo(e+a*.75,n),i.lineTo(e-a*.6,n-a*.85),i.lineTo(e-a*.6,n+a*.85)),i.closePath(),i.fill();break}}i.restore()}function S0(i){const n=document.createElement("canvas");n.width=2048,n.height=864;const s=n.getContext("2d"),r=document.createElement("canvas");r.width=2048,r.height=864;const a=r.getContext("2d");s.fillStyle="#17181c",s.fillRect(0,0,2048,864),a.fillStyle="#000000",a.fillRect(0,0,2048,864);const o=2048/14.5,c=864/6,l='-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, sans-serif',h=(f,g,_,m)=>{const p=g.xUnits*o,E=g.wUnits*o;let b=g.row*c,v=c;g.halfHeight==="top"?v=c*.48:g.halfHeight==="bottom"&&(b+=c*.52,v=c*.48);const P=7,A=p+P,C=b+P,L=E-P*2,S=v-P*2;if(m?g.code!=="TouchID"&&(f.strokeStyle="rgba(235, 242, 255, 0.22)",f.lineWidth=3,f.beginPath(),f.roundRect(A+1,C+1,L-2,S-2,10),f.stroke()):(f.fillStyle="#191b1f",f.beginPath(),f.roundRect(A,C,L,S,10),f.fill()),f.fillStyle=_,f.strokeStyle=_,g.row===0&&g.icon&&g.icon!=="touch-id"){ta(f,g.icon,A+L*.5,C+S*.42,Math.min(L,S)*.42,_),g.label&&(f.font=`500 ${Math.round(S*.16)}px ${l}`,f.textAlign="center",f.textBaseline="bottom",f.fillText(g.label,A+L*.5,C+S-12));return}if(g.code==="Fn"){f.font=`500 ${Math.round(S*.18)}px ${l}`,f.textAlign="right",f.textBaseline="top",f.fillText("fn",A+L-14,C+13),ta(f,"globe",A+26,C+S-26,36,_);return}if(g.icon&&g.icon.startsWith("arrow-")){ta(f,g.icon,A+L*.5,C+S*.5,Math.min(L,S)*.85,_);return}if(g.topRight||g.topLeft){f.font=`400 ${Math.round(S*.24)}px ${l}`,f.textBaseline="top",g.topRight&&(f.textAlign="right",f.fillText(g.topRight,A+L-14,C+12)),g.topLeft&&(f.textAlign="left",f.fillText(g.topLeft,A+14,C+12)),g.label&&(f.font=`400 ${Math.round(S*.175)}px ${l}`,f.textAlign="center",f.textBaseline="bottom",f.fillText(g.label,A+L*.5,C+S-13));return}if(g.subLabel&&g.label){f.font=`400 ${Math.round(S*.24)}px ${l}`,f.textAlign="center",f.textBaseline="middle",f.fillText(g.subLabel,A+L*.5,C+S*.31),f.font=`400 ${Math.round(S*.27)}px ${l}`,f.fillText(g.label,A+L*.5,C+S*.69);return}if(g.align==="bl"||g.align==="br"){f.font=`400 ${Math.round(S*.19)}px ${l}`,f.textBaseline="bottom",g.align==="bl"?(f.textAlign="left",f.fillText(g.label??"",A+15,C+S-14)):(f.textAlign="right",f.fillText(g.label??"",A+L-15,C+S-14));return}g.label&&(f.font=`400 ${Math.round(S*.31)}px ${l}`,f.textAlign="center",f.textBaseline="middle",f.fillText(g.label,A+L*.5,C+S*.5))};for(const f of i)h(s,f,"#d7dbe4",!1),h(a,f,"#f5f8ff",!0);const d=new pn(n);d.colorSpace=Le,d.anisotropy=16;const u=new pn(r);return u.anisotropy=8,{albedoMap:d,emissiveMap:u}}function M0(i,t,e,n,s,r,a,o,c){const l=new De,h=Fe(i-.5,t-.5,1.25),d=new Ln(h,{depth:e*.54,bevelEnabled:!0,bevelThickness:e*.22,bevelSize:.26,bevelSegments:2,curveSegments:8});d.rotateX(-Math.PI/2);const u=new St(d,c);u.position.y=e*.22,u.castShadow=!1,u.receiveShadow=!0,l.add(u);const f=new $e(i-.3,t-.3),g=f.attributes.uv;g.setXY(0,n,a),g.setXY(1,s,a),g.setXY(2,n,r),g.setXY(3,s,r),f.rotateX(-Math.PI/2);const _=new St(f,o);return _.position.y=e*1.02,l.add(_),l}function b0(i){const t=new De;t.name="KeyboardSpeakersTrackpadDeck";const e=new Map,n=new Map,s=I.BASE_TOP_Y-I.KB_WELL_DEPTH,r=Fe(I.KB_WELL_W,I.KB_WELL_D,I.KB_WELL_CORNER_R),a=new vn(r,16);a.rotateX(-Math.PI/2);const o=new St(a,i.keyboardWell);o.position.set(0,s,I.KB_WELL_Z_CENTER),o.receiveShadow=!0,t.add(o),e.set("keyboard",o);const c=Fe(I.KB_WELL_W+1.2,I.KB_WELL_D+1.2,I.KB_WELL_CORNER_R+.5);c.holes.push(new Nn(r.getPoints(24).reverse()));const l=new Ln(c,{depth:I.KB_WELL_DEPTH+.04,bevelEnabled:!1,curveSegments:12});l.rotateX(-Math.PI/2);const h=new St(l,i.keyboardWell);h.position.set(0,s,I.KB_WELL_Z_CENTER),t.add(h);const d=new on({color:16054527,transparent:!0,opacity:0,depthWrite:!1}),u=new $e(I.KB_WELL_W-8,I.KB_WELL_D-8);u.rotateX(-Math.PI/2);const f=new St(u,d);f.position.set(0,s+.08,I.KB_WELL_Z_CENTER),t.add(f);const g=x0(),{albedoMap:_,emissiveMap:m}=S0(g),p=new Ee({map:_,emissive:new Rt(16185855),emissiveMap:m,emissiveIntensity:.75,roughness:.54,metalness:.06}),E=I.KB_WELL_W-8.4,b=I.KB_WELL_D-7.6,v=E/14.5,P=b/6,A=2.15,C=1.25,L=-E/2,S=I.KB_WELL_Z_CENTER-b/2;let x;for(const j of g){const it=j.wUnits*v-A;let dt=P-A,mt=L+(j.xUnits+j.wUnits*.5)*v,Ft=S+(j.row+.5)*P;const $=(j.xUnits+.03)/14.5,st=(j.xUnits+j.wUnits-.03)/14.5;let vt=j.row/6,at=(j.row+1)/6;j.halfHeight==="top"?(dt=(P-A)*.465,Ft=S+j.row*P+A*.5+dt*.5,at=(j.row+.48)/6):j.halfHeight==="bottom"&&(dt=(P-A)*.465,Ft=S+(j.row+1)*P-A*.5-dt*.5,vt=(j.row+.52)/6);const Pt=1-vt-.004,Dt=1-at+.004,It=s+.05,Ht=M0(it,dt,C,$,st,Dt,Pt,j.code==="TouchID"?i.keycapBody:p,i.keycapBody);if(Ht.position.set(mt,It,Ft),j.code==="CapsLock"){const J=new St(new fn(.62,14),i.capsLockLed);J.rotation.x=-Math.PI/2,J.position.set(-it*.37,C*1.06,-dt*.3),Ht.add(J)}if(j.code==="TouchID"){const J=new St(new gr(4.4,5.25,32),i.touchIdRing);J.rotation.x=-Math.PI/2,J.position.y=C*1.06,Ht.add(J);const ct=new St(new fn(4.35,32),new sn({color:723983,metalness:.18,roughness:.22,clearcoat:.75}));ct.rotation.x=-Math.PI/2,ct.position.y=C*1.04,Ht.add(ct),x=new St(new Te(it+2,3,dt+2),new on({visible:!1})),x.name="TouchIDPowerKey",x.position.y=C,Ht.add(x),e.set("touch-id",J)}t.add(Ht),n.set(j.code,{code:j.code,mesh:Ht,restY:It,pressed:!1,travel:0})}const R=new $e(I.SPEAKER_W,I.SPEAKER_D);R.rotateX(-Math.PI/2);for(const j of[-1,1]){const it=new St(R,i.speakerGrille);it.name=j<0?"LeftSpeakerGrille":"RightSpeakerGrille",it.position.set(j*I.SPEAKER_X_CENTER,I.BASE_TOP_Y+.04,I.SPEAKER_Z_CENTER),it.receiveShadow=!0,t.add(it),j<0&&e.set("speakers",it)}const G=Fe(I.TRACKPAD_W+1,I.TRACKPAD_D+1,I.TRACKPAD_CORNER_R+.35),F=new vn(G,18);F.rotateX(-Math.PI/2);const k=new St(F,i.trackpadGroove);k.position.set(0,I.BASE_TOP_Y-I.TRACKPAD_RECESS-.08,I.TRACKPAD_Z_CENTER),t.add(k);const X=Fe(I.TRACKPAD_W,I.TRACKPAD_D,I.TRACKPAD_CORNER_R),V=new Ln(X,{depth:.32,bevelEnabled:!0,bevelSize:.16,bevelThickness:.08,bevelSegments:2,curveSegments:16});V.rotateX(-Math.PI/2);const Z=new St(V,i.trackpadGlass);Z.name="ForceTouchTrackpad",Z.position.set(0,I.BASE_TOP_Y-I.TRACKPAD_RECESS,I.TRACKPAD_Z_CENTER),Z.receiveShadow=!0,t.add(Z),e.set("trackpad",Z);const H=new Map;return{group:t,keycaps:n,touchIdHitMesh:x,trackpadHitMesh:Z,highlightRegistry:e,setBacklight(j){const it=Math.min(1,Math.max(0,j));p.emissiveIntensity=it*1.45,d.opacity=it*.24},setCapsLockLed(j){i.capsLockLed.color.setHex(j?4125293:1582618)},pressKey(j,it){const dt=n.get(j);dt&&(dt.pressed=it,it&&H.delete(j))},pulseKey(j){const it=n.get(j);it&&(it.pressed=!0,H.set(j,.11))},updateAnimations(j){let it=!1;for(const[mt,Ft]of H.entries()){const $=Ft-j;if($<=0){H.delete(mt);const st=n.get(mt);st&&(st.pressed=!1)}else H.set(mt,$),it=!0}const dt=.78;for(const mt of n.values()){const Ft=mt.pressed?1:0,$=Ft-mt.travel;if(Math.abs($)>.004){const st=mt.pressed?34:20;mt.travel+=$*Math.min(1,j*st),mt.mesh.position.y=mt.restY-mt.travel*dt,it=!0}else mt.travel!==Ft&&(mt.travel=Ft,mt.mesh.position.y=mt.restY-mt.travel*dt)}return it},dispose(){_.dispose(),m.dispose(),p.dispose(),d.dispose()}}}class E0{root=new De;baseGroup=new De;materials;display;keyboard;highlightRegistry=new Map;activeHighlightKey=null;screenBounceLight;currentLidAngle=112;constructor(){this.root.name="MacBookPro16_M4Pro_2024",this.baseGroup.name="MacBookBaseAssembly",this.materials=new c0;const t=m0(this.materials);this.baseGroup.add(t.group),t.highlightRegistry.forEach((e,n)=>this.highlightRegistry.set(n,e)),this.keyboard=b0(this.materials),this.baseGroup.add(this.keyboard.group),this.keyboard.highlightRegistry.forEach((e,n)=>this.highlightRegistry.set(n,e)),this.root.add(this.baseGroup),this.display=y0(this.materials),this.display.highlightRegistry.forEach((e,n)=>this.highlightRegistry.set(n,e)),this.root.add(this.display.lidPivotGroup),this.screenBounceLight=new uu(7185653,0,520,1.35),this.screenBounceLight.position.set(0,165,110),this.root.add(this.screenBounceLight),this.setLidAngleImmediate(112)}setLidAngleImmediate(t){this.currentLidAngle=Math.min(I.MAX_LID_ANGLE_DEG,Math.max(0,t));const e=xs.degToRad(this.currentLidAngle);this.display.lidPivotGroup.rotation.x=-e,this.display.lidPivotGroup.updateMatrixWorld(!0)}getLidAngle(){return this.currentLidAngle}getScreenWorldTransform(t,e,n){this.display.lidPivotGroup.updateMatrixWorld(!0),t.copy(this.display.screenAnchorLocalPos),this.display.lidPivotGroup.localToWorld(t);const s=new gn().setFromAxisAngle(new D(1,0,0),Math.PI/2);this.display.lidPivotGroup.getWorldQuaternion(e),e.multiply(s),n.set(0,0,1).applyQuaternion(e).normalize()}applyFinish(t){this.materials.applyFinish(t)}applyDisplayGlass(t){this.materials.applyDisplayGlass(t)}updateScreenIllumination(t,e,n,s){const r=e==="desktop"||e==="locked"||e==="booting",a=xs.smoothstep(this.currentLidAngle,10,48);!r||this.currentLidAngle<6?this.materials.screenDimVeil.opacity=1:e==="booting"?this.materials.screenDimVeil.opacity=.08:this.materials.screenDimVeil.opacity=(1-t)*.72;const o=r?t*a*(e==="booting"?.15:1):0;this.screenBounceLight.color.set(n),this.screenBounceLight.intensity=o*420;const c=r&&this.currentLidAngle>12?s:0;this.keyboard.setBacklight(c)}setHighlightedPart(t){if(this.activeHighlightKey!==t){if(this.activeHighlightKey){const e=this.highlightRegistry.get(this.activeHighlightKey);e instanceof St&&this.materials.setHighlight(e.material,!1)}if(this.activeHighlightKey=t,t){const e=this.highlightRegistry.get(t);e instanceof St&&this.materials.setHighlight(e.material,!0)}}}dispose(){this.keyboard.dispose(),this.materials.dispose(),this.root.traverse(t=>{t instanceof St&&t.geometry.dispose()})}}const kl={"apple-studio":{keyColor:new Rt(16777215),keyIntensity:2.3,keyPos:new D(240,480,320),fillColor:new Rt(15922943),fillIntensity:1.35,fillPos:new D(-360,260,220),rimColor:new Rt(16777215),rimIntensity:1.25,rimPos:new D(-120,310,-420),hemiSky:new Rt(16777215),hemiGround:new Rt(14212582),hemiIntensity:1.15,floorColor:new Rt(15264752),floorOpacity:.72,shadowOpacity:.24,aoOpacity:.38,exposure:1.08},midnight:{keyColor:new Rt(16054527),keyIntensity:2.45,keyPos:new D(280,440,310),fillColor:new Rt(10467560),fillIntensity:.92,fillPos:new D(-360,210,240),rimColor:new Rt(14412031),rimIntensity:2.1,rimPos:new D(-160,260,-440),hemiSky:new Rt(8952252),hemiGround:new Rt(1448226),hemiIntensity:.65,floorColor:new Rt(790036),floorOpacity:.85,shadowOpacity:.56,aoOpacity:.72,exposure:1.12},cinematic:{keyColor:new Rt(16774374),keyIntensity:2.65,keyPos:new D(360,380,240),fillColor:new Rt(12110047),fillIntensity:1.05,fillPos:new D(-390,220,180),rimColor:new Rt(14083320),rimIntensity:2.55,rimPos:new D(-220,240,-430),hemiSky:new Rt(9082280),hemiGround:new Rt(1447450),hemiIntensity:.48,floorColor:new Rt(723984),floorOpacity:.88,shadowOpacity:.64,aoOpacity:.78,exposure:1.08},natural:{keyColor:new Rt(16774888),keyIntensity:2.35,keyPos:new D(-340,420,340),fillColor:new Rt(14675199),fillIntensity:1.2,fillPos:new D(360,280,160),rimColor:new Rt(16774372),rimIntensity:1.15,rimPos:new D(160,280,-390),hemiSky:new Rt(16446698),hemiGround:new Rt(13353652),hemiIntensity:1,floorColor:new Rt(14933200),floorOpacity:.75,shadowOpacity:.28,aoOpacity:.44,exposure:1.06}};function w0(i,t){const e=new Wa,n=t==="apple-studio"||t==="natural",s=t==="apple-studio"?14475754:t==="natural"?14143427:t==="cinematic"?658708:922139;e.background=new Rt(s);const r=(o,c,l,h,d,u=[0,0,0])=>{const f=new on({color:new Rt(l).multiplyScalar(h),side:hn}),g=new St(new $e(o,c),f);g.position.set(...d),g.lookAt(...u),e.add(g)};t==="apple-studio"?(r(28,20,16777215,2.8,[0,16,2]),r(16,10,16185855,2.2,[-18,8,8]),r(16,10,16777215,2,[18,9,6]),r(24,7,16777215,2.6,[0,10,-18]),r(30,30,14278374,.9,[0,-12,0])):t==="midnight"?(r(22,9,16777215,3.6,[2,16,4]),r(10,14,14214911,2.5,[-18,7,6]),r(8,12,15660031,2.2,[19,8,-4]),r(24,5.5,13360383,3.2,[0,7,-18]),r(26,26,1448742,.5,[0,-12,0])):t==="cinematic"?(r(16,10,16773340,3.9,[16,13,8]),r(12,16,13293804,2.3,[-18,6,-4]),r(26,4.5,14477304,3.4,[-4,9,-18]),r(18,6,16777215,1.9,[0,17,2]),r(24,24,1184794,.45,[0,-12,0])):(r(18,15,16775404,3.2,[-17,10,11]),r(24,18,16184559,2.1,[0,17,0]),r(14,10,14478079,1.8,[18,8,4]),r(20,6,16774112,2,[4,9,-18]),r(28,28,13353652,.85,[0,-12,0])),n&&(r(40,3.5,8357780,.5,[0,1.5,20]),r(40,3.5,8357780,.45,[0,1.5,-20]));const a=i.fromScene(e,.035);return e.traverse(o=>{o instanceof St&&(o.geometry.dispose(),o.material.dispose())}),a.texture}function T0(){const e=document.createElement("canvas");e.width=512,e.height=384;const n=e.getContext("2d");n.clearRect(0,0,512,384);const s=512/2,r=384/2;n.save(),n.filter="blur(26px)",n.fillStyle="rgba(0, 0, 0, 0.48)",n.beginPath(),n.roundRect(s-178,r-122,356,244,18),n.fill(),n.restore(),n.save(),n.filter="blur(10px)",n.fillStyle="rgba(0, 0, 0, 0.55)",n.beginPath(),n.roundRect(s-166,r-110,332,220,14),n.fill(),n.restore(),n.save(),n.filter="blur(3px)",n.fillStyle="rgba(0, 0, 0, 0.85)";const a=144.5,o=95.5;for(const[l,h]of[[-a,-o],[a,-o],[-a,o],[a,o]])n.beginPath(),n.arc(s+l,r+h,12.5,0,Math.PI*2),n.fill();n.restore();const c=new pn(e);return c.anisotropy=4,c}class A0{constructor(t,e){this.renderer=t,this.scene=e,this.group.name="StudioEnvironment",this.pmrem=new Ka(t),this.pmrem.compileEquirectangularShader(),this.keyLight=new $r(16777215,2.4),this.keyLight.position.set(280,440,310),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(2048,2048),this.keyLight.shadow.camera.near=80,this.keyLight.shadow.camera.far=1400;const n=340;this.keyLight.shadow.camera.left=-n,this.keyLight.shadow.camera.right=n,this.keyLight.shadow.camera.top=n,this.keyLight.shadow.camera.bottom=-n,this.keyLight.shadow.bias=-45e-5,this.keyLight.shadow.normalBias=.6,this.keyLight.shadow.radius=4,this.group.add(this.keyLight),this.fillLight=new $r(10467560,.9),this.fillLight.position.set(-360,210,240),this.group.add(this.fillLight),this.rimLight=new $r(14412031,2.1),this.rimLight.position.set(-160,260,-440),this.group.add(this.rimLight),this.hemiLight=new hu(8952252,1448226,.65),this.group.add(this.hemiLight);const s=new fn(1050,64);s.rotateX(-Math.PI/2);const r=document.createElement("canvas");r.width=256,r.height=256;const a=r.getContext("2d"),o=a.createRadialGradient(128,128,24,128,128,126);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.55,"rgba(255,255,255,0.65)"),o.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=o,a.fillRect(0,0,256,256);const c=new pn(r);this.floorMat=new Ee({color:790036,roughness:.78,metalness:.08,alphaMap:c,transparent:!0,opacity:.85,depthWrite:!0}),this.floorMesh=new St(s,this.floorMat),this.floorMesh.position.y=-.35,this.floorMesh.receiveShadow=!0,this.floorMesh.renderOrder=0,this.group.add(this.floorMesh);const l=new $e(1400,1400);l.rotateX(-Math.PI/2),this.shadowCatcherMat=new ou({opacity:.56,depthWrite:!1});const h=new St(l,this.shadowCatcherMat);h.position.y=-.18,h.receiveShadow=!0,h.renderOrder=0,this.group.add(h),this.contactShadowTex=T0();const d=new $e(512,384);d.rotateX(-Math.PI/2),this.contactShadowMat=new on({map:this.contactShadowTex,transparent:!0,opacity:.72,depthWrite:!1});const u=new St(d,this.contactShadowMat);u.position.y=-.06,u.renderOrder=0,this.group.add(u),this.scene.add(this.group),this.applyPreset("midnight",!0)}group=new De;pmrem;envMaps=new Map;keyLight;fillLight;rimLight;hemiLight;floorMesh;floorMat;shadowCatcherMat;contactShadowMat;contactShadowTex;activePreset="midnight";currentExposure=1.12;targetState=kl.midnight;getOrBuildEnv(t){let e=this.envMaps.get(t);return e||(e=w0(this.pmrem,t),this.envMaps.set(t,e)),e}applyPreset(t,e=!1){if(this.activePreset=t,this.targetState=kl[t],this.scene.environment=this.getOrBuildEnv(t),e){const n=this.targetState;this.keyLight.color.copy(n.keyColor),this.keyLight.intensity=n.keyIntensity,this.keyLight.position.copy(n.keyPos),this.fillLight.color.copy(n.fillColor),this.fillLight.intensity=n.fillIntensity,this.fillLight.position.copy(n.fillPos),this.rimLight.color.copy(n.rimColor),this.rimLight.intensity=n.rimIntensity,this.rimLight.position.copy(n.rimPos),this.hemiLight.color.copy(n.hemiSky),this.hemiLight.groundColor.copy(n.hemiGround),this.hemiLight.intensity=n.hemiIntensity,this.floorMat.color.copy(n.floorColor),this.floorMat.opacity=n.floorOpacity,this.shadowCatcherMat.opacity=n.shadowOpacity,this.contactShadowMat.opacity=n.aoOpacity,this.currentExposure=n.exposure,this.renderer.toneMappingExposure=n.exposure}}updateFloorVisibility(t){const e=t>-8;this.floorMesh.visible=e,this.contactShadowMat.visible=e,this.shadowCatcherMat.visible=e}update(t){const e=1-Math.exp(-t*5.5),n=this.targetState;return Math.abs(this.keyLight.intensity-n.keyIntensity)+Math.abs(this.rimLight.intensity-n.rimIntensity)+Math.abs(this.currentExposure-n.exposure)+this.keyLight.position.distanceTo(n.keyPos)*.01<.004?!1:(this.keyLight.color.lerp(n.keyColor,e),this.keyLight.intensity+=(n.keyIntensity-this.keyLight.intensity)*e,this.keyLight.position.lerp(n.keyPos,e),this.fillLight.color.lerp(n.fillColor,e),this.fillLight.intensity+=(n.fillIntensity-this.fillLight.intensity)*e,this.fillLight.position.lerp(n.fillPos,e),this.rimLight.color.lerp(n.rimColor,e),this.rimLight.intensity+=(n.rimIntensity-this.rimLight.intensity)*e,this.rimLight.position.lerp(n.rimPos,e),this.hemiLight.color.lerp(n.hemiSky,e),this.hemiLight.groundColor.lerp(n.hemiGround,e),this.hemiLight.intensity+=(n.hemiIntensity-this.hemiLight.intensity)*e,this.floorMat.color.lerp(n.floorColor,e),this.floorMat.opacity+=(n.floorOpacity-this.floorMat.opacity)*e,this.shadowCatcherMat.opacity+=(n.shadowOpacity-this.shadowCatcherMat.opacity)*e,this.contactShadowMat.opacity+=(n.aoOpacity-this.contactShadowMat.opacity)*e,this.currentExposure+=(n.exposure-this.currentExposure)*e,this.renderer.toneMappingExposure=this.currentExposure,!0)}getActivePreset(){return this.activePreset}dispose(){this.envMaps.forEach(t=>t.dispose()),this.envMaps.clear(),this.contactShadowTex.dispose(),this.pmrem.dispose()}}const Bl={type:"change"},mo={type:"start"},Bc={type:"end"},er=new oo,Hl=new Xn,C0=Math.cos(70*xs.DEG2RAD),ye=new D,He=2*Math.PI,oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ea=1e-6;class R0 extends _u{constructor(t,e=null){super(t,e),this.state=oe.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bi.ROTATE,MIDDLE:Bi.DOLLY,RIGHT:Bi.PAN},this.touches={ONE:Ni.ROTATE,TWO:Ni.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new gn,this._lastTargetPosition=new D,this._quat=new gn().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new al,this._sphericalDelta=new al,this._scale=1,this._panOffset=new D,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new D,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=L0.bind(this),this._onPointerDown=P0.bind(this),this._onPointerUp=D0.bind(this),this._onContextMenu=B0.bind(this),this._onMouseWheel=N0.bind(this),this._onKeyDown=O0.bind(this),this._onTouchStart=F0.bind(this),this._onTouchMove=k0.bind(this),this._onMouseDown=I0.bind(this),this._onMouseMove=U0.bind(this),this._interceptControlDown=H0.bind(this),this._interceptControlUp=G0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bl),this.update(),this.state=oe.NONE}update(t=null){const e=this.object.position;ye.copy(e).sub(this.target),ye.applyQuaternion(this._quat),this._spherical.setFromVector3(ye),this.autoRotate&&this.state===oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=He:n>Math.PI&&(n-=He),s<-Math.PI?s+=He:s>Math.PI&&(s-=He),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(ye.setFromSpherical(this._spherical),ye.applyQuaternion(this._quatInverse),e.copy(this.target).add(ye),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=ye.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=ye.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(er.origin.copy(this.object.position),er.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(er.direction))<C0?this.object.lookAt(this.target):(Hl.setFromNormalAndCoplanarPoint(this.object.up,this.target),er.intersectPlane(Hl,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ea||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ea||this._lastTargetPosition.distanceToSquared(this.target)>ea?(this.dispatchEvent(Bl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?He/60*this.autoRotateSpeed*t:He/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ye.setFromMatrixColumn(e,0),ye.multiplyScalar(-t),this._panOffset.add(ye)}_panUp(t,e){this.screenSpacePanning===!0?ye.setFromMatrixColumn(e,1):(ye.setFromMatrixColumn(e,0),ye.crossVectors(this.object.up,ye)),ye.multiplyScalar(t),this._panOffset.add(ye)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;ye.copy(s).sub(this.target);let r=ye.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(He*this._rotateDelta.x/e.clientHeight),this._rotateUp(He*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(He*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-He*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(He*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-He*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(He*this._rotateDelta.x/e.clientHeight),this._rotateUp(He*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function P0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function L0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function D0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Bc),this.state=oe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function I0(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Bi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=oe.DOLLY;break;case Bi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}break;case Bi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(mo)}function U0(i){switch(this.state){case oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function N0(i){this.enabled===!1||this.enableZoom===!1||this.state!==oe.NONE||(i.preventDefault(),this.dispatchEvent(mo),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Bc))}function O0(i){this.enabled!==!1&&this._handleKeyDown(i)}function F0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ni.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=oe.TOUCH_ROTATE;break;case Ni.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=oe.TOUCH_PAN;break;default:this.state=oe.NONE}break;case 2:switch(this.touches.TWO){case Ni.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=oe.TOUCH_DOLLY_PAN;break;case Ni.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=oe.TOUCH_DOLLY_ROTATE;break;default:this.state=oe.NONE}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(mo)}function k0(i){switch(this._trackPointer(i),this.state){case oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=oe.NONE}}function B0(i){this.enabled!==!1&&i.preventDefault()}function H0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function G0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class z0{constructor(t,e,n,s,r){this.camera=t,this.stageElement=e,this.webglDomElement=n,this.model=s,this.callbacks=r,this.controls=new R0(t,n),this.controls.enableDamping=!0,this.controls.dampingFactor=.075,this.controls.enablePan=!1,this.controls.minDistance=175,this.controls.maxDistance=1050,this.controls.minPolarAngle=.08,this.controls.maxPolarAngle=Math.PI-.14,this.controls.autoRotateSpeed=.85,this.controls.addEventListener("start",()=>{this.transitioning=!1,K.getState().autoRotate&&K.setAutoRotate(!1),K.getState().activeCameraPreset!==null&&K.setCameraPreset(null)});const a=ja[0],o=this.camera.aspect,c=o<.7?1.85:o<1?1.45:o<1.25?1.18:1,l=new D(...a.target);o<.9&&(l.x=0);const d=new D(...a.position).clone().sub(l).multiplyScalar(c);this.camera.position.copy(l).add(d),this.controls.target.copy(l),this.controls.update(),this.boundPointerDown=this.handlePointerDown.bind(this),this.boundPointerMove=this.handlePointerMove.bind(this),this.boundPointerUp=this.handlePointerUp.bind(this),this.boundWheel=this.handleWheel.bind(this),e.addEventListener("pointerdown",this.boundPointerDown,{passive:!0}),window.addEventListener("pointermove",this.boundPointerMove,{passive:!0}),window.addEventListener("pointerup",this.boundPointerUp,{passive:!0}),e.addEventListener("wheel",this.boundWheel,{passive:!1})}controls;transitioning=!1;transitionPos=new D;transitionTarget=new D;raycaster=new mu;pointerNdc=new rt;draggingLid=!1;dragStartY=0;dragStartAngle=112;pointerDownPos={x:0,y:0};pointerDownHit="none";hoveringTrackpad=!1;boundPointerDown;boundPointerMove;boundPointerUp;boundWheel;updateNdc(t,e){const n=this.stageElement.getBoundingClientRect();this.pointerNdc.x=(t-n.left)/n.width*2-1,this.pointerNdc.y=-((e-n.top)/n.height)*2+1}isEventInsideMacOSDom(t){return t instanceof HTMLElement?!!t.closest("#macos-root"):!1}hitTestTrackpad(){this.raycaster.setFromCamera(this.pointerNdc,this.camera);const t=this.raycaster.intersectObject(this.model.keyboard.trackpadHitMesh,!1);if(t.length===0)return null;const e=this.model.baseGroup.worldToLocal(t[0].point.clone()),n=(e.x+I.TRACKPAD_W/2)/I.TRACKPAD_W,s=(e.z-(I.TRACKPAD_Z_CENTER-I.TRACKPAD_D/2))/I.TRACKPAD_D;return{nx:Math.min(1,Math.max(0,n)),ny:Math.min(1,Math.max(0,s))}}handlePointerDown(t){if(t.button!==0)return;const e=K.getState();if(e.mode!=="fullscreen"&&!(e.mode==="macos"&&this.isEventInsideMacOSDom(t.target))){if(this.pointerDownPos={x:t.clientX,y:t.clientY},this.pointerDownHit="none",this.updateNdc(t.clientX,t.clientY),this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.raycaster.intersectObject(this.model.keyboard.touchIdHitMesh,!1).length>0){this.pointerDownHit="touchid";return}if(e.mode==="showcase"&&this.raycaster.intersectObject(this.model.display.lidDragHandleMesh,!1).length>0){this.pointerDownHit="lid",this.draggingLid=!0,this.dragStartY=t.clientY,this.dragStartAngle=K.getState().targetLidAngle,this.controls.enabled=!1,K.setLidDragging(!0),document.body.style.cursor="ns-resize";return}if(this.hitTestTrackpad()){this.pointerDownHit="trackpad";return}e.mode==="showcase"&&e.lidAngle>45&&this.raycaster.intersectObject(this.model.display.screenCutoutMesh,!1).length>0&&(this.pointerDownHit="screen")}}handlePointerMove(t){const e=K.getState();if(e.mode==="fullscreen")return;if(this.draggingLid){const s=this.dragStartY-t.clientY,r=Math.min(I.MAX_LID_ANGLE_DEG,Math.max(0,this.dragStartAngle+s*.45));K.setTargetLidAngle(r);return}if(e.mode==="macos"&&this.isEventInsideMacOSDom(t.target)){this.hoveringTrackpad&&(this.hoveringTrackpad=!1,this.callbacks.onLeave());return}const n=this.stageElement.getBoundingClientRect();if(!(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)){if(this.updateNdc(t.clientX,t.clientY),e.lidAngle>35&&e.powerState!=="off"&&e.powerState!=="sleeping"){const s=this.hitTestTrackpad();if(s){this.hoveringTrackpad=!0,this.callbacks.onMove(s.nx,s.ny),this.webglDomElement.style.cursor="crosshair";return}else this.hoveringTrackpad&&(this.hoveringTrackpad=!1,this.callbacks.onLeave())}e.mode==="showcase"?(this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.raycaster.intersectObject(this.model.keyboard.touchIdHitMesh,!1).length>0?this.webglDomElement.style.cursor="pointer":this.raycaster.intersectObject(this.model.display.lidDragHandleMesh,!1).length>0?this.webglDomElement.style.cursor="ns-resize":this.webglDomElement.style.cursor="grab"):this.webglDomElement.style.cursor="default"}}handlePointerUp(t){if(this.draggingLid){this.draggingLid=!1,K.setLidDragging(!1),document.body.style.cursor="",this.controls.enabled=K.getState().mode==="showcase";return}if(Math.hypot(t.clientX-this.pointerDownPos.x,t.clientY-this.pointerDownPos.y)<6)if(this.pointerDownHit==="touchid")this.callbacks.onTouchIdClick();else if(this.pointerDownHit==="trackpad"){this.updateNdc(t.clientX,t.clientY);const n=this.hitTestTrackpad();n&&this.callbacks.onClick(n.nx,n.ny)}else this.pointerDownHit==="screen"&&K.getState().mode==="showcase"&&this.callbacks.onScreenTap();this.pointerDownHit="none"}handleWheel(t){this.hoveringTrackpad&&K.getState().mode==="macos"&&(t.preventDefault(),this.callbacks.onWheel(t.deltaY))}goToPreset(t){const e=ja.find(c=>c.id===t);if(!e)return;K.setAutoRotate(!1),K.setCameraPreset(t);const n=this.camera.aspect,s=n<.9?1.48:n<1.2?1.18:1,r=new D(...e.target),o=new D(...e.position).clone().sub(r).multiplyScalar(s);this.transitionTarget.copy(r),this.transitionPos.copy(r).add(o),this.transitioning=!0,typeof e.recommendedLidAngle=="number"&&K.setTargetLidAngle(e.recommendedLidAngle)}enterMacOSFocus(){K.setAutoRotate(!1),K.setTargetLidAngle(108);const t=xs.degToRad(108),e=Math.cos(t),n=Math.sin(t),s=1.24,r=126.7,a=I.HINGE_AXIS_Y+(s*e+r*n),o=I.HINGE_AXIS_Z+(-s*n+r*e),c=0,l=-e,h=n,d=xs.degToRad(this.camera.fov),u=2*Math.atan(Math.tan(d/2)*this.camera.aspect),f=I.DISPLAY_ACTIVE_H*1.32/(2*Math.tan(d/2)),g=I.DISPLAY_ACTIVE_W*1.2/(2*Math.tan(u/2)),_=Math.max(f,g);this.transitionTarget.set(0,a-6,o),this.transitionPos.set(c*_,a-6+l*_,o+h*_),this.transitioning=!0,this.controls.enabled=!1}exitMacOSFocus(){this.controls.enabled=!0,this.goToPreset("hero")}setModeEnabled(t){this.controls.enabled=t==="showcase"&&!this.draggingLid}setAutoRotate(t){this.controls.autoRotate=t,t&&(this.transitioning=!1)}update(t){let e=!1;if(this.transitioning){const n=1-Math.exp(-t*6.8);this.camera.position.lerp(this.transitionPos,n),this.controls.target.lerp(this.transitionTarget,n),this.camera.position.distanceTo(this.transitionPos)+this.controls.target.distanceTo(this.transitionTarget)<.45&&(this.camera.position.copy(this.transitionPos),this.controls.target.copy(this.transitionTarget),this.transitioning=!1),e=!0}return(this.controls.enabled||this.transitioning)&&this.controls.update(),e||this.controls.autoRotate}dispose(){this.stageElement.removeEventListener("pointerdown",this.boundPointerDown),window.removeEventListener("pointermove",this.boundPointerMove),window.removeEventListener("pointerup",this.boundPointerUp),this.stageElement.removeEventListener("wheel",this.boundWheel),this.controls.dispose()}}class V0{constructor(t,e,n,s,r){this.stageEl=t,this.webglHostEl=e,this.cssHostEl=n,this.scene=new Wa,this.cssScene=new Wa;const a=Math.max(1,t.clientWidth),o=Math.max(1,t.clientHeight);this.camera=new We(34,a/o,8,5500),this.webglRenderer=new e0({antialias:!0,alpha:!0,powerPreference:"high-performance",premultipliedAlpha:!0}),this.webglRenderer.setClearColor(0,0),this.webglRenderer.outputColorSpace=Le,this.webglRenderer.toneMapping=ec,this.webglRenderer.toneMappingExposure=1.12,this.webglRenderer.shadowMap.enabled=!0,this.webglRenderer.shadowMap.type=Ql,this.webglRenderer.setSize(a,o),this.applyQuality(K.getState().quality),e.appendChild(this.webglRenderer.domElement),this.cssRenderer=new r0,this.cssRenderer.setSize(a,o),this.cssRenderer.domElement.style.position="absolute",this.cssRenderer.domElement.style.inset="0",this.cssRenderer.domElement.style.overflow="hidden",n.appendChild(this.cssRenderer.domElement),this.model=new E0,this.scene.add(this.model.root),this.cssMountWrapper=document.createElement("div"),this.cssMountWrapper.className="css3d-screen-mount",this.cssMountWrapper.style.width=`${I.MACOS_LOGICAL_W}px`,this.cssMountWrapper.style.height=`${I.MACOS_LOGICAL_H}px`,this.cssMountWrapper.appendChild(s),this.cssScreenObject=new i0(this.cssMountWrapper),this.cssScreenObject.scale.setScalar(I.MACOS_CSS_SCALE),this.cssScene.add(this.cssScreenObject),this.studio=new A0(this.webglRenderer,this.scene),this.cameraCtrl=new z0(this.camera,t,this.webglRenderer.domElement,this.model,r);const c=K.getState();this.model.applyFinish(c.config.finish),this.model.applyDisplayGlass(c.config.displayGlass),this.model.setLidAngleImmediate(c.lidAngle),this.studio.applyPreset(c.studio,!0),this.applyStudioBackdrop(c.studio),this.syncIllumination(),K.subscribe((l,h)=>{if(h.has("config")&&(this.model.applyFinish(l.config.finish),this.model.applyDisplayGlass(l.config.displayGlass)),h.has("studio")&&(this.studio.applyPreset(l.studio,!1),this.applyStudioBackdrop(l.studio)),(h.has("screenBrightness")||h.has("powerState")||h.has("screenDominantColor")||h.has("keyboardBacklight"))&&this.syncIllumination(),h.has("autoRotate")&&this.cameraCtrl.setAutoRotate(l.autoRotate),h.has("quality")&&this.applyQuality(l.quality),h.has("activeHotspotId")){const d=ur.find(u=>u.id===l.activeHotspotId);this.model.setHighlightedPart(d?d.highlightKey:null)}h.has("mode")&&this.handleModeChange(l.mode)}),this.boundResize=this.handleResize.bind(this),window.addEventListener("resize",this.boundResize),window.__MACPRO_DEBUG__={getLidAngle:()=>this.model.getLidAngle(),getTargetLidAngle:()=>K.getState().targetLidAngle,setLidAngle:l=>K.setTargetLidAngle(l),goToPreset:l=>this.cameraCtrl.goToPreset(l),getAvgFps:()=>this.getAverageFps(),isCssScreenVisible:()=>this.cssScreenObject.visible,getCameraPos:()=>this.camera.position.toArray()},this.lastTime=performance.now(),this.tick(this.lastTime)}scene;cssScene;camera;webglRenderer;cssRenderer;model;studio;cameraCtrl;cssScreenObject;cssMountWrapper;rafId=0;lastTime=0;disposed=!1;tmpPos=new D;tmpQuat=new gn;tmpNormal=new D;tmpToCam=new D;tmpProj=new D;onHotspotsProjected;boundResize;frameTimes=[];getCssMountWrapper(){return this.cssMountWrapper}setHotspotProjector(t){this.onHotspotsProjected=t}applyStudioBackdrop(t){const e=lr[t];this.stageEl.style.background=e.bgCss,document.documentElement.dataset.studioTheme=e.theme}applyQuality(t){const e=t==="high"?2:1.25;this.webglRenderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e)),this.webglRenderer.shadowMap.enabled=t==="high"}syncIllumination(){const t=K.getState();this.model.updateScreenIllumination(t.screenBrightness,t.powerState,t.screenDominantColor,t.keyboardBacklight)}handleModeChange(t){this.cameraCtrl.setModeEnabled(t),this.webglHostEl.style.pointerEvents=t==="macos"?"none":"auto",this.cssHostEl.style.pointerEvents=t==="macos"?"auto":"none",t==="macos"?this.cameraCtrl.enterMacOSFocus():t==="showcase"&&this.cameraCtrl.exitMacOSFocus()}handleResize(){const t=Math.max(1,this.stageEl.clientWidth),e=Math.max(1,this.stageEl.clientHeight);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.webglRenderer.setSize(t,e),this.cssRenderer.setSize(t,e),K.getState().mode==="macos"&&this.cameraCtrl.enterMacOSFocus()}projectHotspots(){if(!this.onHotspotsProjected)return;const t=K.getState();if(!t.showHotspots||t.mode!=="showcase"){this.onHotspotsProjected([]);return}const e=this.stageEl.clientWidth,n=this.stageEl.clientHeight,s=[];for(const r of ur){this.tmpProj.set(...r.anchor),r.attachTo==="lid"?this.model.display.lidPivotGroup.localToWorld(this.tmpProj):this.model.baseGroup.localToWorld(this.tmpProj),this.tmpProj.project(this.camera);const a=this.tmpProj.z>-1&&this.tmpProj.z<1&&Math.abs(this.tmpProj.x)<=1.05&&Math.abs(this.tmpProj.y)<=1.05;s.push({id:r.id,x:(this.tmpProj.x*.5+.5)*e,y:(-this.tmpProj.y*.5+.5)*n,visible:a})}this.onHotspotsProjected(s)}getAverageFps(){if(this.frameTimes.length<2)return 0;const t=this.frameTimes.reduce((e,n)=>e+n,0)/this.frameTimes.length;return t>0?Math.round(1e3/t):0}tick(t){if(this.disposed)return;this.rafId=requestAnimationFrame(d=>this.tick(d));const e=Math.min(50,Math.max(1,t-this.lastTime));this.lastTime=t;const n=e/1e3;this.frameTimes.push(e),this.frameTimes.length>60&&this.frameTimes.shift();const s=K.getState();if(s.mode==="fullscreen"){this.cssScreenObject.visible=!1;return}const r=this.model.getLidAngle(),a=s.targetLidAngle,o=a-r;if(Math.abs(o)>.015){const d=s.lidDragging?26:8.5,u=r+o*(1-Math.exp(-n*d));this.model.setLidAngleImmediate(u),K.syncCurrentLidAngle(u),this.syncIllumination()}else r!==a&&(this.model.setLidAngleImmediate(a),K.syncCurrentLidAngle(a),this.syncIllumination());this.model.keyboard.updateAnimations(n),this.studio.update(n),this.cameraCtrl.update(n),this.studio.updateFloorVisibility(this.camera.position.y),this.model.getScreenWorldTransform(this.tmpPos,this.tmpQuat,this.tmpNormal),this.cssScreenObject.position.copy(this.tmpPos),this.cssScreenObject.quaternion.copy(this.tmpQuat),this.tmpToCam.subVectors(this.camera.position,this.tmpPos).normalize();const c=this.tmpNormal.dot(this.tmpToCam),l=s.powerState==="desktop"||s.powerState==="locked"||s.powerState==="booting",h=c>.02&&this.model.getLidAngle()>3.5&&l;this.cssScreenObject.visible=h,this.cssMountWrapper.style.visibility=h?"visible":"hidden",this.model.display.screenCutoutMesh.visible=h,h&&this.cssRenderer.render(this.cssScene,this.camera),this.webglRenderer.render(this.scene,this.camera),this.projectHotspots()}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.boundResize),this.cameraCtrl.dispose(),this.studio.dispose(),this.model.dispose(),this.webglRenderer.dispose()}}const Vi=[{id:"sequoia-sunrise",name:"红杉晨曦",subtitle:"Sequoia Sunrise",dominantHex:"#4f7a68",previewGradient:"linear-gradient(135deg, #0d2134 0%, #1d4e4f 45%, #d68a4c 82%, #f4c686 100%)"},{id:"pro-dark-ribbon",name:"Pro 钛黑流影",subtitle:"MacBook Pro 2024",dominantHex:"#626d7f",previewGradient:"linear-gradient(135deg, #060709 0%, #1b1f27 52%, #4a5260 100%)"},{id:"pacific-dusk",name:"太平洋暮光",subtitle:"Pacific Twilight",dominantHex:"#3f6fc4",previewGradient:"linear-gradient(135deg, #0c1736 0%, #244f8c 50%, #52a4c7 85%, #d8a67b 100%)"},{id:"monterey-silk",name:"丝绸星云",subtitle:"Velvet Aurora",dominantHex:"#7d4fc4",previewGradient:"linear-gradient(135deg, #120826 0%, #4b1d7a 45%, #b83b8e 82%, #f07b9b 100%)"},{id:"silver-studio",name:"极简流银",subtitle:"Studio Light",dominantHex:"#9cb2d4",previewGradient:"linear-gradient(135deg, #dfe6f2 0%, #b7c8e0 52%, #e8ecf4 100%)"}],Gl=new Map;function ki(i){const t=Gl.get(i);if(t)return t;const e=1440,n=930,s=document.createElement("canvas");s.width=e,s.height=n;const r=s.getContext("2d");if(i==="sequoia-sunrise"){const o=r.createLinearGradient(0,0,e*.25,n);o.addColorStop(0,"#0a1c2e"),o.addColorStop(.32,"#1a3f4b"),o.addColorStop(.62,"#3d6b66"),o.addColorStop(.84,"#c4844e"),o.addColorStop(1,"#1b2824"),r.fillStyle=o,r.fillRect(0,0,e,n);const c=r.createRadialGradient(e*.68,n*.44,15,e*.68,n*.44,580);c.addColorStop(0,"rgba(255, 224, 168, 0.82)"),c.addColorStop(.3,"rgba(230, 152, 92, 0.42)"),c.addColorStop(.65,"rgba(65, 118, 108, 0.14)"),c.addColorStop(1,"rgba(10, 28, 46, 0)"),r.fillStyle=c,r.fillRect(0,0,e,n),r.save();for(let d=0;d<7;d++){const u=e*(.34+d*.085),f=r.createLinearGradient(u+160,0,u-220,n);f.addColorStop(0,"rgba(255, 232, 185, 0)"),f.addColorStop(.45,"rgba(255, 226, 175, 0.08)"),f.addColorStop(1,"rgba(255, 226, 175, 0)"),r.fillStyle=f,r.beginPath(),r.moveTo(u+120,0),r.lineTo(u+210,0),r.lineTo(u-120,n),r.lineTo(u-240,n),r.closePath(),r.fill()}r.restore();const l=(d,u,f,g,_)=>{r.beginPath(),r.moveTo(0,n);for(let m=0;m<=e;m+=12){const p=d+Math.sin(m*f+g)*u+Math.cos(m*f*2.1-g)*(u*.42);r.lineTo(m,p)}r.lineTo(e,n),r.closePath(),r.fillStyle=_,r.fill()};l(n*.64,48,.0042,.8,"rgba(22, 48, 52, 0.68)"),l(n*.75,36,.0055,2.3,"rgba(15, 36, 36, 0.85)"),l(n*.86,26,.0068,4.1,"rgba(9, 22, 22, 0.96)");const h=[{x:92,w:46,a:.9},{x:185,w:30,a:.72},{x:256,w:20,a:.5},{x:e-115,w:52,a:.92},{x:e-215,w:32,a:.7}];for(const d of h){const u=r.createLinearGradient(d.x-d.w/2,0,d.x+d.w/2,0);u.addColorStop(0,`rgba(8, 16, 16, ${d.a})`),u.addColorStop(.7,`rgba(22, 34, 30, ${d.a})`),u.addColorStop(1,`rgba(90, 74, 52, ${d.a*.55})`),r.fillStyle=u,r.fillRect(d.x-d.w/2,0,d.w,n)}}else if(i==="pro-dark-ribbon"){r.fillStyle="#050608",r.fillRect(0,0,e,n);const o=(c,l)=>{r.save(),r.lineCap="round",r.lineJoin="round",c(),r.strokeStyle="rgba(255,255,255,0.035)",r.lineWidth=l+36,r.stroke();const h=r.createLinearGradient(0,0,e,n);h.addColorStop(0,"#5a616d"),h.addColorStop(.32,"#22262e"),h.addColorStop(.62,"#474d58"),h.addColorStop(1,"#14171c"),c(),r.strokeStyle=h,r.lineWidth=l,r.stroke(),c(),r.strokeStyle="rgba(215, 224, 240, 0.24)",r.lineWidth=l*.24,r.stroke(),c(),r.strokeStyle="#060709",r.lineWidth=l*.54,r.stroke(),r.restore()};o(()=>{r.beginPath(),r.moveTo(95,n+40),r.lineTo(95,310),r.arcTo(95,165,240,165,145),r.lineTo(835,165),r.arcTo(960,165,960,290,125),r.arcTo(960,415,835,415,125),r.lineTo(435,415),r.arcTo(310,415,310,540,125),r.lineTo(310,n+40)},158),o(()=>{r.beginPath(),r.moveTo(1165,-40),r.lineTo(1165,515),r.arcTo(1165,650,1300,650,135),r.lineTo(e+60,650)},152),o(()=>{r.beginPath(),r.moveTo(560,n+40),r.lineTo(560,725),r.arcTo(560,610,675,610,115),r.lineTo(e+60,610)},136)}else if(i==="pacific-dusk"){const o=r.createLinearGradient(0,0,e,n);o.addColorStop(0,"#09152e"),o.addColorStop(.45,"#1b4782"),o.addColorStop(.78,"#4e9fc2"),o.addColorStop(1,"#d89b72"),r.fillStyle=o,r.fillRect(0,0,e,n);for(let c=0;c<6;c++){const l=n*(.28+c*.125),h=r.createLinearGradient(0,l-80,e,l+140);h.addColorStop(0,`rgba(18, 42, 92, ${.22+c*.1})`),h.addColorStop(.55,`rgba(74, 152, 206, ${.2+c*.08})`),h.addColorStop(1,`rgba(240, 178, 128, ${.14+c*.06})`),r.fillStyle=h,r.beginPath(),r.moveTo(0,n);for(let d=0;d<=e;d+=24){const u=l+Math.sin(d*.0032+c*1.15)*65+Math.cos(d*.006-c)*28;r.lineTo(d,u)}r.lineTo(e,n),r.closePath(),r.fill()}}else if(i==="monterey-silk"){const o=r.createLinearGradient(0,0,e,n);o.addColorStop(0,"#120724"),o.addColorStop(.48,"#3d156c"),o.addColorStop(.84,"#9a2c7c"),o.addColorStop(1,"#260b38"),r.fillStyle=o,r.fillRect(0,0,e,n);const c=[[e*.28,n*.36,460,"rgba(130, 82, 240, 0.55)"],[e*.72,n*.56,520,"rgba(235, 88, 165, 0.52)"],[e*.5,n*.25,380,"rgba(72, 165, 255, 0.32)"]];for(const[l,h,d,u]of c){const f=r.createRadialGradient(l,h,20,l,h,d);f.addColorStop(0,u),f.addColorStop(1,"rgba(18, 7, 36, 0)"),r.fillStyle=f,r.fillRect(0,0,e,n)}for(let l=0;l<4;l++)r.beginPath(),r.moveTo(-60,n*(.25+l*.18)),r.bezierCurveTo(e*.35,n*(.05+l*.14),e*.65,n*(.95-l*.12),e+60,n*(.35+l*.15)),r.strokeStyle=`rgba(255, 210, 242, ${.14-l*.02})`,r.lineWidth=65-l*10,r.stroke()}else{const o=r.createLinearGradient(0,0,e,n);o.addColorStop(0,"#eef2f8"),o.addColorStop(.5,"#d3dceb"),o.addColorStop(1,"#e6eaf2"),r.fillStyle=o,r.fillRect(0,0,e,n);for(let c=0;c<5;c++){const l=r.createRadialGradient(e*(.2+c*.18),n*(.3+c%2*.36),30,e*(.2+c*.18),n*(.3+c%2*.36),460);l.addColorStop(0,c%2===0?"rgba(255,255,255,0.88)":"rgba(146,174,216,0.34)"),l.addColorStop(1,"rgba(220,228,242,0)"),r.fillStyle=l,r.fillRect(0,0,e,n)}}const a=s.toDataURL("image/jpeg",.9);return Gl.set(i,a),a}function zl(){const i=t=>{const e=document.createElement("canvas");return e.width=960,e.height=640,t(e.getContext("2d"),960,640),e.toDataURL("image/jpeg",.9)};return[{id:"photo-1",title:"红杉晨雾 · Sequoia",subtitle:"广角风景样张 · P3 广色域",date:"2024 年 10 月 30 日",resolution:"3456 × 2234",dataUrl:ki("sequoia-sunrise")},{id:"photo-2",title:"CNC 铝合金光影结构",subtitle:"工业设计棚拍 · 柔光轮廓",date:"2024 年 11 月 08 日",resolution:"3456 × 2234",dataUrl:ki("pro-dark-ribbon")},{id:"photo-3",title:"太平洋暮色海岸",subtitle:"XDR 高动态范围样张",date:"2024 年 11 月 14 日",resolution:"3456 × 2234",dataUrl:ki("pacific-dusk")},{id:"photo-4",title:"北极光丝绸",subtitle:"暗部对比度 · 1,000,000:1",date:"2024 年 11 月 21 日",resolution:"3456 × 2234",dataUrl:ki("monterey-silk")},{id:"photo-5",title:"大瑟尔日落剪影",subtitle:"HDR 峰值亮度展示样张",date:"2024 年 12 月 02 日",resolution:"3456 × 2234",dataUrl:i((t,e,n)=>{const s=t.createLinearGradient(0,0,0,n);s.addColorStop(0,"#121832"),s.addColorStop(.42,"#6c385a"),s.addColorStop(.7,"#df7848"),s.addColorStop(.84,"#f6c270"),s.addColorStop(1,"#101622"),t.fillStyle=s,t.fillRect(0,0,e,n);const r=t.createRadialGradient(e*.56,n*.64,14,e*.56,n*.64,210);r.addColorStop(0,"rgba(255, 246, 214, 0.98)"),r.addColorStop(.25,"rgba(255, 196, 118, 0.65)"),r.addColorStop(1,"rgba(223, 120, 72, 0)"),t.fillStyle=r,t.fillRect(0,0,e,n),t.fillStyle="#182236",t.fillRect(0,n*.68,e,n*.32);for(let a=0;a<24;a++){const o=n*.69+a*8,c=Math.max(18,170-a*5);t.fillStyle=`rgba(255, 206, 132, ${.42-a*.015})`,t.fillRect(e*.56-c/2+Math.sin(a*1.7)*14,o,c,2.5)}t.fillStyle="#0c1018",t.beginPath(),t.moveTo(0,n),t.lineTo(0,n*.52),t.quadraticCurveTo(e*.22,n*.48,e*.42,n*.72),t.lineTo(e*.46,n),t.closePath(),t.fill()})},{id:"photo-6",title:"建筑几何 · 极简素描",subtitle:"单色阶与精准灰阶测试",date:"2024 年 12 月 10 日",resolution:"3456 × 2234",dataUrl:i((t,e,n)=>{const s=t.createLinearGradient(0,0,e,n);s.addColorStop(0,"#eef1f6"),s.addColorStop(1,"#b8c0cd"),t.fillStyle=s,t.fillRect(0,0,e,n),t.fillStyle="#252932",t.beginPath(),t.moveTo(0,n),t.lineTo(e*.48,n*.14),t.lineTo(e*.62,n),t.closePath(),t.fill(),t.fillStyle="#4f5766",t.beginPath(),t.moveTo(e*.48,n*.14),t.lineTo(e*.86,n*.34),t.lineTo(e*.62,n),t.closePath(),t.fill(),t.strokeStyle="rgba(255,255,255,0.65)",t.lineWidth=2,t.beginPath(),t.moveTo(e*.48,n*.14),t.lineTo(e*.62,n),t.stroke()})}]}const de=Date.now();function Vl(){return[{id:"root",name:"Macintosh HD",type:"folder",parentId:null,createdAt:de,updatedAt:de},{id:"users",name:"Users",type:"folder",parentId:"root",createdAt:de,updatedAt:de},{id:"home",name:"creator",type:"folder",parentId:"users",createdAt:de,updatedAt:de},{id:"desktop",name:"Desktop",type:"folder",parentId:"home",createdAt:de,updatedAt:de},{id:"documents",name:"Documents",type:"folder",parentId:"home",createdAt:de,updatedAt:de},{id:"downloads",name:"Downloads",type:"folder",parentId:"home",createdAt:de,updatedAt:de},{id:"pictures",name:"Pictures",type:"folder",parentId:"home",createdAt:de,updatedAt:de},{id:"projects",name:"M4Pro_Studio",type:"folder",parentId:"desktop",createdAt:de,updatedAt:de},{id:"readme-desktop",name:"欢迎体验 MacBook Pro.txt",type:"file",parentId:"desktop",mime:"text/plain",content:`欢迎来到 MAC//PRO · 性能之境

目标机型：Apple MacBook Pro 16 英寸 (2024 年款 · M4 Pro)
系统体验：macOS Sequoia 网页轻量模拟环境

你可以尝试：
1. 在 Finder 中新建文件夹、创建文稿或拖入回收站
2. 打开终端输入 ls / cd / mkdir / touch / cat / neofetch 与此文件系统实时联动
3. 在系统设置中调节屏幕亮度、键盘背光或切换壁纸，三维 MacBook Pro 将同步响应
4. 使用真实键盘打字，观察三维妙控键盘键帽按压动画`,createdAt:de,updatedAt:de},{id:"specs-doc",name:"M4_Pro_技术规格摘要.md",type:"file",parentId:"documents",mime:"text/markdown",content:`# MacBook Pro (16-inch, 2024) · M4 Pro

- 监管型号：A3403 (Mac16,7)
- 芯片：14 核 CPU (10P + 4E) / 20 核 GPU / 16 核神经网络引擎
- 内存带宽：273 GB/s
- 屏幕：16.2 英寸 Liquid Retina XDR (3456 × 2234, 254 ppi, 120Hz ProMotion)
- 扩展接口：3× Thunderbolt 5 (最高 120Gb/s)、MagSafe 3、HDMI、SDXC、3.5mm
- 尺寸：355.7 × 248.1 × 16.8 mm · 重量：2.14 kg`,createdAt:de,updatedAt:de},{id:"workflow-note",name:"后期剪辑清单.txt",type:"file",parentId:"projects",mime:"text/plain",content:`ProRes 422 HQ 剪辑工程清单
- 素材导入：SDXC 卡槽直读 RAW 序列
- 色彩空间：Display P3 / XDR 参考模式
- 外接监视器：Thunderbolt 5 输出 6K @ 60Hz
- 导出状态：待渲染`,createdAt:de,updatedAt:de},{id:"sample-script",name:"render_check.sh",type:"file",parentId:"downloads",mime:"text/plain",content:`#!/bin/zsh
echo "Apple M4 Pro · 14-Core CPU · 20-Core GPU"
echo "Virtual sandbox filesystem active."
`,createdAt:de,updatedAt:de}]}class W0{nodes;listeners=new Set;constructor(){const t=us(we.MACOS_VFS,null);this.nodes=Array.isArray(t)&&t.length>=6?t:Vl()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}commit(){li(we.MACOS_VFS,this.nodes),this.listeners.forEach(t=>t())}getNode(t){return this.nodes.find(e=>e.id===t)}getChildren(t,e=!1){return this.nodes.filter(n=>n.parentId===t&&(e||!n.trashed)).sort((n,s)=>n.type!==s.type?n.type==="folder"?-1:1:n.name.localeCompare(s.name,"zh-CN"))}getTrash(){return this.nodes.filter(t=>t.trashed).sort((t,e)=>e.updatedAt-t.updatedAt)}searchAll(t){const e=t.trim().toLowerCase();return e?this.nodes.filter(n=>!n.trashed&&n.parentId!==null&&n.name.toLowerCase().includes(e)):[]}getPath(t){const e=[];let n=this.getNode(t),s=0;for(;n&&s++<20&&n.id!=="root";)e.unshift(n.name),n=n.parentId?this.getNode(n.parentId):void 0;return"/"+e.join("/")}resolvePath(t,e){const n=e.trim();if(!n||n===".")return this.getNode(t)??null;if(n==="~")return this.getNode("home")??null;if(n==="/")return this.getNode("root")??null;let s,r=n;r.startsWith("~/")?(s=this.getNode("home"),r=r.slice(2)):r.startsWith("/")?(s=this.getNode("root"),r=r.slice(1)):s=this.getNode(t);const a=r.split("/").filter(Boolean);for(const o of a){if(!s)return null;if(o===".")continue;if(o===".."){s=s.parentId?this.getNode(s.parentId):s;continue}const c=this.nodes.find(l=>l.parentId===s.id&&!l.trashed&&l.name===o);if(!c)return null;s=c}return s??null}uniqueName(t,e){const n=new Set(this.getChildren(t).map(c=>c.name));if(!n.has(e))return e;const s=e.lastIndexOf("."),r=s>0?e.slice(0,s):e,a=s>0?e.slice(s):"";let o=2;for(;n.has(`${r} ${o}${a}`);)o++;return`${r} ${o}${a}`}createFolder(t,e="未命名文件夹"){const n=Date.now(),s={id:`dir_${n}_${Math.random().toString(36).slice(2,6)}`,name:this.uniqueName(t,e.trim()||"未命名文件夹"),type:"folder",parentId:t,createdAt:n,updatedAt:n};return this.nodes.push(s),this.commit(),s}createFile(t,e,n="",s="text/plain",r){const a=Date.now(),o=this.nodes.find(l=>l.parentId===t&&!l.trashed&&l.type==="file"&&l.name===e);if(o)return o.content=n,o.updatedAt=a,r&&(o.imageDataUrl=r),this.commit(),o;const c={id:`file_${a}_${Math.random().toString(36).slice(2,6)}`,name:this.uniqueName(t,e.trim()||"新建文稿.txt"),type:"file",parentId:t,content:n,mime:s,imageDataUrl:r,createdAt:a,updatedAt:a};return this.nodes.push(c),this.commit(),c}updateFileContent(t,e){const n=this.getNode(t);!n||n.type!=="file"||(n.content=e,n.updatedAt=Date.now(),this.commit())}rename(t,e){const n=e.trim();if(!n||new Set(["root","users","home","desktop","documents","downloads","pictures"]).has(t))return!1;const r=this.getNode(t);return!r||!r.parentId?!1:(r.name=n,r.updatedAt=Date.now(),this.commit(),!0)}moveToTrash(t){if(new Set(["root","users","home","desktop","documents","downloads","pictures"]).has(t))return!1;const n=this.getNode(t);return n?(n.trashed=!0,n.originalParentId=n.parentId,n.updatedAt=Date.now(),this.commit(),!0):!1}restoreFromTrash(t){const e=this.getNode(t);!e||!e.trashed||(e.trashed=!1,e.parentId=e.originalParentId??"desktop",e.updatedAt=Date.now(),this.commit())}emptyTrash(){const t=new Set(this.nodes.filter(n=>n.trashed).map(n=>n.id));let e=!0;for(;e;){e=!1;for(const n of this.nodes)!t.has(n.id)&&n.parentId&&t.has(n.parentId)&&(t.add(n.id),e=!0)}this.nodes=this.nodes.filter(n=>!t.has(n.id)),this.commit()}resetToDefaults(){fr(we.MACOS_VFS),this.nodes=Vl(),this.commit()}}const Vt=new W0,Wl={appearance:"dark",wallpaper:"sequoia-sunrise",dockSize:56,dockMagnification:!0,dockAutoHide:!1,wifiEnabled:!0,bluetoothEnabled:!0,focusMode:!1},Xl=[{id:"note-1",title:'MacBook Pro 16" M4 Pro 体验记录',body:`Apple M4 Pro（14 核中央处理器 + 20 核图形处理器）带来 273GB/s 统一内存带宽与三个 Thunderbolt 5 端口。

Liquid Retina XDR 屏幕在 1000 尼特持续全屏亮度与 120Hz ProMotion 刷新率下，剪辑 ProRes 与查看 P3 摄影样张非常通透。`,updatedAt:Date.now()-1e3*60*42},{id:"note-2",title:"快捷操作与键盘联动",body:`- Command/Ctrl + Space：打开 Spotlight 聚焦搜索
- Command/Ctrl + W：关闭当前活动窗口
- Command/Ctrl + M：最小化当前窗口
- Command/Ctrl + N：在备忘录或 Finder 中新建内容
- 轻点三维键盘右上角 Touch ID：锁屏 / 休眠 / 唤醒演示`,updatedAt:Date.now()-1e3*60*180}],$l={finder:{title:"访达",width:920,height:590,minWidth:620,minHeight:400},safari:{title:"Safari 浏览器",width:1060,height:690,minWidth:660,minHeight:440},notes:{title:"备忘录",width:860,height:570,minWidth:580,minHeight:380},calculator:{title:"计算器",width:320,height:486,minWidth:300,minHeight:460},photos:{title:"照片",width:960,height:640,minWidth:640,minHeight:440},settings:{title:"系统设置",width:880,height:610,minWidth:660,minHeight:460},terminal:{title:"终端 — creator@MacBook-Pro",width:780,height:500,minWidth:500,minHeight:340},activity:{title:"活动监视器（模拟）",width:820,height:540,minWidth:580,minHeight:400}};class X0{prefs;windows=[];activeWindowId=null;notes;photos;notifications;spotlightOpen=!1;controlCenterOpen=!1;notificationCenterOpen=!1;launchpadOpen=!1;appleMenuOpen=!1;activeSettingsPane="about";finderFolderId="desktop";finderViewMode="icons";zCounter=10;listeners=new Set;constructor(){const t=us(we.MACOS_PREFS,null);this.prefs={...Wl,...t??{}};const e=us(we.MACOS_NOTES,null);this.notes=Array.isArray(e)&&e.length>0?e:structuredClone(Xl);const n=zl(),s=us(we.MACOS_PHOTOS,null);this.photos=[...n,...Array.isArray(s)?s:[]],this.notifications=[{id:"notif-1",app:"系统提示",title:"MacBook Pro (16 英寸，2024)",body:"当前正运行于 MAC//PRO 三维融合模拟体验环境，支持实体键盘与三维触控板联动。",time:"刚刚"},{id:"notif-2",app:"Liquid Retina XDR",title:"ProMotion 自适应刷新率已就绪",body:"3456 × 2234 · 254 ppi · P3 广色域。可在「系统设置」切换壁纸与亮度。",time:"2 分钟前"}],this.syncWallpaperDominantColor(),this.openApp("finder")}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(){this.listeners.forEach(t=>t())}syncWallpaperDominantColor(){const t=Vi.find(e=>e.id===this.prefs.wallpaper)??Vi[0];K.setScreenDominantColor(t.dominantHex)}setPrefs(t){this.prefs={...this.prefs,...t},li(we.MACOS_PREFS,this.prefs),t.wallpaper&&this.syncWallpaperDominantColor(),this.emit()}setAppearance(t){this.setPrefs({appearance:t})}setWallpaper(t){this.setPrefs({wallpaper:t})}closeAllOverlays(){!this.spotlightOpen&&!this.controlCenterOpen&&!this.notificationCenterOpen&&!this.launchpadOpen&&!this.appleMenuOpen||(this.spotlightOpen=!1,this.controlCenterOpen=!1,this.notificationCenterOpen=!1,this.launchpadOpen=!1,this.appleMenuOpen=!1,this.emit())}toggleOverlay(t){const e={spotlight:"spotlightOpen",controlCenter:"controlCenterOpen",notificationCenter:"notificationCenterOpen",launchpad:"launchpadOpen",appleMenu:"appleMenuOpen"},n=!this[e[t]];this.spotlightOpen=!1,this.controlCenterOpen=!1,this.notificationCenterOpen=!1,this.launchpadOpen=!1,this.appleMenuOpen=!1,this[e[t]]=n,this.emit()}openApp(t,e){e?.settingsPane&&(this.activeSettingsPane=e.settingsPane),e?.folderId&&(this.finderFolderId=e.folderId),this.closeAllOverlays();const n=this.windows.find(l=>l.appId===t);if(n)return n.minimized=!1,n.zIndex=++this.zCounter,this.activeWindowId=n.id,this.emit(),n;const s=$l[t],r=this.windows.length%5*34,a=Math.min(I.MACOS_LOGICAL_W-s.width-40,Math.max(48,Math.round((I.MACOS_LOGICAL_W-s.width)/2-40+r))),o=Math.min(I.MACOS_LOGICAL_H-s.height-110,Math.max(54,Math.round((I.MACOS_LOGICAL_H-s.height)/2-48+r))),c={id:`win_${t}_${Date.now()}`,appId:t,title:s.title,x:a,y:o,width:s.width,height:s.height,minWidth:s.minWidth,minHeight:s.minHeight,zIndex:++this.zCounter,minimized:!1,maximized:!1};return this.windows.push(c),this.activeWindowId=c.id,this.emit(),c}focusWindow(t){const e=this.windows.find(n=>n.id===t);e&&(e.minimized=!1,e.zIndex=++this.zCounter,this.activeWindowId=e.id,this.emit())}closeWindow(t){if(this.windows=this.windows.filter(e=>e.id!==t),this.activeWindowId===t){const e=[...this.windows].filter(n=>!n.minimized).sort((n,s)=>s.zIndex-n.zIndex)[0];this.activeWindowId=e?.id??null}this.emit()}minimizeWindow(t){const e=this.windows.find(n=>n.id===t);if(e){if(e.minimized=!0,this.activeWindowId===t){const n=[...this.windows].filter(s=>!s.minimized).sort((s,r)=>r.zIndex-s.zIndex)[0];this.activeWindowId=n?.id??null}this.emit()}}toggleMaximizeWindow(t){const e=this.windows.find(n=>n.id===t);e&&(e.maximized&&e.prevRect?(e.x=e.prevRect.x,e.y=e.prevRect.y,e.width=e.prevRect.width,e.height=e.prevRect.height,e.maximized=!1):(e.prevRect={x:e.x,y:e.y,width:e.width,height:e.height},e.x=12,e.y=42,e.width=I.MACOS_LOGICAL_W-24,e.height=I.MACOS_LOGICAL_H-(this.prefs.dockAutoHide?56:132),e.maximized=!0),e.zIndex=++this.zCounter,this.activeWindowId=e.id,this.emit())}moveResizeWindow(t,e,n,s,r){const a=this.windows.find(d=>d.id===t);if(!a)return;const o=Math.min(I.MACOS_LOGICAL_W-16,Math.max(a.minWidth,s)),c=Math.min(I.MACOS_LOGICAL_H-52,Math.max(a.minHeight,r)),l=Math.min(I.MACOS_LOGICAL_W-120,Math.max(-o+120,e)),h=Math.min(I.MACOS_LOGICAL_H-96,Math.max(38,n));a.x=Math.round(l),a.y=Math.round(h),a.width=Math.round(o),a.height=Math.round(c),a.maximized=!1}getActiveAppTitle(){const t=this.windows.find(e=>e.id===this.activeWindowId&&!e.minimized);return t?$l[t.appId].title.split(" ")[0]:"访达"}createNote(){const t={id:`note_${Date.now()}`,title:"新建备忘录",body:"",updatedAt:Date.now()};return this.notes.unshift(t),li(we.MACOS_NOTES,this.notes),this.emit(),t}updateNote(t,e,n){const s=this.notes.find(r=>r.id===t);s&&(s.title=e,s.body=n,s.updatedAt=Date.now(),li(we.MACOS_NOTES,this.notes))}deleteNote(t){this.notes=this.notes.filter(e=>e.id!==t),this.notes.length===0&&this.notes.push({id:`note_${Date.now()}`,title:"新建备忘录",body:"",updatedAt:Date.now()}),li(we.MACOS_NOTES,this.notes),this.emit()}addImportedPhoto(t,e){const n={id:`photo_user_${Date.now()}`,title:t,subtitle:"本地导入图片（仅保存在浏览器沙箱）",date:new Date().toLocaleDateString("zh-CN"),resolution:"导入图像",dataUrl:e,userImported:!0};this.photos.push(n);const s=this.photos.filter(r=>r.userImported);return li(we.MACOS_PHOTOS,s),this.emit(),n}dismissNotification(t){this.notifications=this.notifications.filter(e=>e.id!==t),this.emit()}pushNotification(t,e,n){this.notifications.unshift({id:`notif_${Date.now()}`,app:t,title:e,body:n,time:"刚刚"}),this.notifications.length>8&&this.notifications.pop(),this.emit()}resetSystemPreferences(){fr(we.MACOS_PREFS),this.prefs={...Wl},this.syncWallpaperDominantColor(),this.emit()}clearSimulatedUserData(){$c([we.MACOS_VFS,we.MACOS_NOTES,we.MACOS_PHOTOS]),Vt.resetToDefaults(),this.notes=structuredClone(Xl),this.photos=zl(),this.windows=[],this.activeWindowId=null,this.openApp("finder"),this.emit()}}const Y=new X0,ql=[{id:"desktop",label:"桌面",icon:"🖥️"},{id:"documents",label:"文稿",icon:"📄"},{id:"downloads",label:"下载",icon:"⬇️"},{id:"pictures",label:"图片",icon:"🖼️"},{id:"home",label:"主目录",icon:"🏠"},{id:"trash",label:"废纸篓",icon:"🗑️"}];function $0(){const i=document.createElement("div");i.className="mac-app-finder";let t=null,e=null,n="";const s=c=>{Y.finderFolderId=c,t=null,e=null,a()},r=c=>c.type==="folder"?'<svg viewBox="0 0 64 52" class="finder-svg-icon"><defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#69c4ff"/><stop offset="100%" stop-color="#2c8ae8"/></linearGradient></defs><path d="M4 10c0-3 2.5-5.5 5.5-5.5h14l4.5 5H54.5c3 0 5.5 2.5 5.5 5.5v27c0 3-2.5 5.5-5.5 5.5h-45C6.5 47.5 4 45 4 42V10z" fill="url(#fg)"/><rect x="4" y="15" width="56" height="32.5" rx="5.5" fill="rgba(255,255,255,0.12)"/></svg>':c.imageDataUrl?`<img class="finder-img-thumb" src="${c.imageDataUrl}" alt="${zn(c.name)}" />`:'<svg viewBox="0 0 52 64" class="finder-svg-icon"><path d="M8 4h24l12 12v42a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z" fill="#f3f6fa" stroke="#c5ccd6" stroke-width="1.5"/><path d="M32 4v12h12" fill="#dde3ec"/><line x1="12" y1="26" x2="38" y2="26" stroke="#9aa4b2" stroke-width="2.5" stroke-linecap="round"/><line x1="12" y1="35" x2="36" y2="35" stroke="#b0b8c5" stroke-width="2.5" stroke-linecap="round"/><line x1="12" y1="44" x2="30" y2="44" stroke="#b0b8c5" stroke-width="2.5" stroke-linecap="round"/></svg>',a=()=>{const c=Y.finderFolderId,l=c==="trash",h=l?Vt.getTrash():n.trim()?Vt.searchAll(n):Vt.getChildren(c),d=t?Vt.getNode(t):null,u=l?null:Vt.getNode(c),f=l?"废纸篓":ql.find(g=>g.id===c)?.label??u?.name??"访达";i.innerHTML=`
      <aside class="finder-sidebar">
        <div class="finder-sidebar-group">个人收藏</div>
        ${ql.map(g=>`
          <button class="finder-side-btn ${c===g.id?"active":""}" data-folder="${g.id}">
            <span class="finder-side-ico">${g.icon}</span>
            <span>${g.label}</span>
          </button>`).join("")}
        <div class="finder-sidebar-group" style="margin-top:14px;">位置</div>
        <button class="finder-side-btn ${c==="root"?"active":""}" data-folder="root">
          <span class="finder-side-ico">💾</span>
          <span>Macintosh HD</span>
        </button>
      </aside>

      <section class="finder-main">
        <header class="finder-toolbar">
          <div class="finder-toolbar-left">
            <button class="mac-tool-btn" data-action="up" title="上级目录" ${l||!u?.parentId?"disabled":""}>◀</button>
            <span class="finder-path-title">${zn(f)}</span>
          </div>
          <div class="finder-toolbar-actions">
            <div class="finder-view-seg">
              <button class="${Y.finderViewMode==="icons"?"active":""}" data-view="icons" title="图标视图">▦</button>
              <button class="${Y.finderViewMode==="list"?"active":""}" data-view="list" title="列表视图">☰</button>
            </div>
            ${l?`<button class="mac-tool-btn danger" data-action="empty-trash" ${h.length===0?"disabled":""}>清倒废纸篓</button>`:`
                <button class="mac-tool-btn" data-action="new-folder">+ 文件夹</button>
                <button class="mac-tool-btn" data-action="new-file">+ 文稿</button>
                <label class="mac-tool-btn" style="cursor:pointer;">导入本地<input type="file" data-action="import-file" hidden /></label>
                `}
            <input class="finder-search" type="search" placeholder="搜索" value="${zn(n)}" />
          </div>
        </header>

        <div class="finder-workspace">
          <div class="finder-items ${Y.finderViewMode==="list"?"list-mode":"icon-mode"}">
            ${h.length===0?`<div class="finder-empty">${l?"废纸篓为空":"此文件夹为空"}</div>`:h.map(g=>{const _=g.id===t?"selected":"",m=new Date(g.updatedAt).toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}),p=g.type==="folder"?"文件夹":g.imageDataUrl?"图像":"文本文稿";return`
                        <div class="finder-item ${_}" data-id="${g.id}" data-type="${g.type}">
                          <div class="finder-item-icon">${r(g)}</div>
                          <div class="finder-item-name">${zn(g.name)}</div>
                          ${Y.finderViewMode==="list"?`<div class="finder-item-meta">${p}</div><div class="finder-item-meta">${m}</div>`:""}
                        </div>
                      `}).join("")}
          </div>

          <aside class="finder-preview ${d?"has-item":""}">
            ${d?`
                <div class="finder-preview-head">
                  <div class="finder-preview-title">${zn(d.name)}</div>
                  <div class="finder-preview-sub">${d.type==="folder"?"文件夹":"虚拟沙箱文件"} · ${Vt.getPath(d.id)}</div>
                </div>
                <div class="finder-preview-body">
                  ${d.imageDataUrl?`<img class="finder-preview-img" src="${d.imageDataUrl}" alt="${zn(d.name)}" />`:d.type==="file"?e===d.id?`<textarea class="finder-editor" data-edit-id="${d.id}">${zn(d.content??"")}</textarea>`:`<pre class="finder-text-preview">${zn(d.content||"（空文稿）")}</pre>`:`<div class="finder-folder-summary">包含 ${Vt.getChildren(d.id).length} 个项目 · 双击打开</div>`}
                </div>
                <div class="finder-preview-actions">
                  ${l?'<button class="mac-tool-btn primary" data-action="restore">放回原处</button>':`
                      ${d.type==="file"&&!d.imageDataUrl?`<button class="mac-tool-btn" data-action="toggle-edit">${e===d.id?"完成保存":"编辑内容"}</button>`:""}
                      <button class="mac-tool-btn" data-action="rename">重命名</button>
                      <button class="mac-tool-btn danger" data-action="trash">移到废纸篓</button>
                      `}
                </div>
              `:'<div class="finder-preview-empty">选中任意项目以预览或编辑</div>'}
          </aside>
        </div>

        <footer class="finder-statusbar">
          <span>${h.length} 个项目</span>
          <span>路径：${l?"/.Trash":Vt.getPath(c)}</span>
        </footer>
      </section>
    `,i.querySelectorAll("[data-folder]").forEach(g=>{g.addEventListener("click",()=>{n="",s(g.dataset.folder)})}),i.querySelectorAll("[data-view]").forEach(g=>{g.addEventListener("click",()=>{Y.finderViewMode=g.dataset.view,a()})}),i.querySelector(".finder-search")?.addEventListener("input",g=>{n=g.target.value,a()}),i.querySelector('[data-action="up"]')?.addEventListener("click",()=>{u?.parentId&&s(u.parentId)}),i.querySelector('[data-action="new-folder"]')?.addEventListener("click",()=>{if(l)return;t=Vt.createFolder(c,"未命名文件夹").id,Xt.playTrackpadClick(),a()}),i.querySelector('[data-action="new-file"]')?.addEventListener("click",()=>{if(l)return;const g=Vt.createFile(c,"新建文稿.txt",`在 macOS 模拟环境中创建的沙箱文稿。
`);t=g.id,e=g.id,Xt.playTrackpadClick(),a()}),i.querySelector('[data-action="import-file"]')?.addEventListener("change",g=>{const _=g.target.files?.[0];if(!_||l)return;const m=new FileReader;_.type.startsWith("image/")?(m.onload=()=>{t=Vt.createFile(c,_.name,"",_.type,String(m.result)).id,a()},m.readAsDataURL(_)):(m.onload=()=>{t=Vt.createFile(c,_.name,String(m.result).slice(0,6e4),"text/plain").id,a()},m.readAsText(_))}),i.querySelector('[data-action="empty-trash"]')?.addEventListener("click",()=>{Vt.emptyTrash(),t=null,Xt.playSystemAlert(),a()}),i.querySelector('[data-action="restore"]')?.addEventListener("click",()=>{t&&(Vt.restoreFromTrash(t),t=null,a())}),i.querySelector('[data-action="trash"]')?.addEventListener("click",()=>{t&&(Vt.moveToTrash(t),t=null,e=null,a())}),i.querySelector('[data-action="rename"]')?.addEventListener("click",()=>{if(!t)return;const g=Vt.getNode(t);if(!g)return;const _=window.prompt("输入新名称：",g.name);_&&_.trim()&&(Vt.rename(t,_.trim()),a())}),i.querySelector('[data-action="toggle-edit"]')?.addEventListener("click",()=>{if(t){if(e===t){const g=i.querySelector(".finder-editor");g&&Vt.updateFileContent(t,g.value),e=null}else e=t;a()}}),i.querySelector(".finder-editor")?.addEventListener("input",g=>{t&&Vt.updateFileContent(t,g.target.value)}),i.querySelectorAll(".finder-item").forEach(g=>{g.addEventListener("click",()=>{t=g.dataset.id,e=null,a()}),g.addEventListener("dblclick",()=>{const _=g.dataset.id,m=Vt.getNode(_);m&&(m.type==="folder"&&!l?s(m.id):m.type==="file"&&!m.imageDataUrl&&(t=m.id,e=m.id,a()))})})},o=Vt.subscribe(a);return a(),{element:i,refresh:a,onNewAction:()=>{Y.finderFolderId!=="trash"&&(t=Vt.createFolder(Y.finderFolderId,"未命名文件夹").id,a())},dispose:()=>o()}}function zn(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const Yl=[{title:"Apple · MacBook Pro",url:"apple.com/macbook-pro"},{title:"M4 Pro 技术规格",url:"macpro.local/specs"},{title:"芯片与接口架构",url:"macpro.local/architecture"},{title:"快捷键与交互指南",url:"macpro.local/guide"}];function q0(){const i=document.createElement("div");i.className="mac-app-safari";const t=(l="apple.com/macbook-pro")=>({id:`tab_${Date.now()}_${Math.random().toString(36).slice(2,5)}`,title:s(l),url:l,history:[l],historyIdx:0}),e=[t("apple.com/macbook-pro"),t("macpro.local/specs")];let n=e[0].id;function s(l){return l.includes("apple.com/macbook-pro")?"MacBook Pro 16 英寸 (M4 Pro) - Apple":l.includes("macpro.local/specs")?"官方技术规格 · A3403":l.includes("macpro.local/architecture")?"M4 Pro 与 Thunderbolt 5":l.includes("macpro.local/guide")?"MAC//PRO 体验指南":l.replace(/^https?:\/\//i,"").slice(0,26)||"起始页"}function r(l){const h=l.trim();return h?h.startsWith("apple.com")||h.startsWith("macpro.local")||/^https?:\/\//i.test(h)?h:h.includes(".")&&!h.includes(" ")?`https://${h}`:`macpro.local/search?q=${encodeURIComponent(h)}`:"apple.com/macbook-pro"}function a(l){const h=e.find(u=>u.id===n);if(!h)return;const d=r(l);h.history=h.history.slice(0,h.historyIdx+1),h.history.push(d),h.historyIdx=h.history.length-1,h.url=d,h.title=s(d),c()}function o(l){const h=K.getState().config,d=h.finish==="space-black"?"深空黑色":"银色",u=h.displayGlass==="nano-texture"?"纳米纹理显示屏":"标准显示屏玻璃";if(l.includes("apple.com/macbook-pro"))return`
        <article class="saf-page saf-apple-hero">
          <div class="saf-apple-kicker">MacBook Pro · 2024 年款 · 16 英寸</div>
          <h1 class="saf-apple-h1">超强实力，浑然一体。</h1>
          <p class="saf-apple-lead">搭载 Apple M4 Pro 芯片（14 核中央处理器 · 20 核图形处理器），配备 Liquid Retina XDR 显示屏与三个 Thunderbolt 5 端口。</p>
          <div class="saf-apple-pills">
            <span class="saf-pill">当前外观：${d}</span>
            <span class="saf-pill">${h.memoryGB}GB 统一内存</span>
            <span class="saf-pill">${ji(h.storageGB)} SSD</span>
            <span class="saf-pill">${u}</span>
          </div>
          <div class="saf-apple-grid">
            <div class="saf-card">
              <div class="saf-card-eyebrow">Apple 芯片</div>
              <div class="saf-card-val">14 核 CPU / 20 核 GPU</div>
              <p>10 颗性能核心与 4 颗能效核心，配合 273GB/s 内存带宽与硬件加速光线追踪。</p>
            </div>
            <div class="saf-card">
              <div class="saf-card-eyebrow">Liquid Retina XDR</div>
              <div class="saf-card-val">3456 × 2234 · 120Hz</div>
              <p>XDR 持续亮度 1000 尼特、HDR 峰值 1600 尼特，户外 SDR 最高 1000 尼特，支持选配纳米纹理玻璃。</p>
            </div>
            <div class="saf-card">
              <div class="saf-card-eyebrow">高速连接</div>
              <div class="saf-card-val">Thunderbolt 5</div>
              <p>最高 120Gb/s 传输速率，搭配 MagSafe 3、HDMI（最高 8K@60Hz）、SDXC 卡槽与高阻抗耳机孔。</p>
            </div>
          </div>
          <div class="saf-cta-row">
            <button class="saf-btn" data-nav="macpro.local/specs">查看完整技术规格 →</button>
            <button class="saf-btn ghost" data-nav="macpro.local/architecture">了解接口与芯片架构</button>
          </div>
        </article>
      `;if(l.includes("macpro.local/specs"))return`
        <article class="saf-page saf-doc">
          <h1>MacBook Pro（16 英寸，2024）官方技术规格</h1>
          <p class="saf-doc-note">数据核对自 Apple Support 官方技术规格档案（Model ${ge.modelNumber} / ${ge.modelIdentifier}）。</p>
          <table class="saf-spec-table">
            <tr><th>芯片</th><td>${ge.chipName} · ${ge.chipDetail}</td></tr>
            <tr><th>统一内存</th><td>当前选配 ${h.memoryGB}GB（M4 Pro 支持 24GB / 48GB · ${ge.memoryBandwidth}）</td></tr>
            <tr><th>固态硬盘</th><td>当前选配 ${ji(h.storageGB)}（M4 Pro 支持 512GB / 1TB / 2TB / 4TB）</td></tr>
            <tr><th>显示屏</th><td>${ge.displaySummary} · ${u}</td></tr>
            <tr><th>亮度</th><td>${ge.displayBrightness}</td></tr>
            <tr><th>摄像头</th><td>${ge.camera}</td></tr>
            <tr><th>音频</th><td>${ge.audio}</td></tr>
            <tr><th>接口</th><td>${ge.ports}</td></tr>
            <tr><th>尺寸与重量</th><td>${ge.dimensions} · ${ge.weight}</td></tr>
            <tr><th>无线网络</th><td>${ge.wireless}</td></tr>
            <tr><th>电源</th><td>${ge.powerAdapter}</td></tr>
          </table>
        </article>
      `;if(l.includes("macpro.local/architecture"))return`
        <article class="saf-page saf-doc">
          <h1>M4 Pro 机身接口与工业设计解析</h1>
          <div class="saf-two-col">
            <div class="saf-card">
              <h3>机身左侧（由后向前）</h3>
              <ul>
                <li><strong>MagSafe 3</strong>：磁吸充电口（含 5 枚镀金触点，支持 140W 快充）</li>
                <li><strong>2× Thunderbolt 5 (USB-C)</strong>：最高 120Gb/s 双向带宽、DisplayPort 2.1</li>
                <li><strong>3.5 mm 耳机插孔</strong>：支持高阻抗专业监听耳机</li>
                <li><strong>底部侧沿进风槽</strong>：与双风扇散热通道联动</li>
              </ul>
            </div>
            <div class="saf-card">
              <h3>机身右侧（由后向前）</h3>
              <ul>
                <li><strong>HDMI 端口</strong>：支持单台 8K@60Hz 或 4K@240Hz 外接显示</li>
                <li><strong>1× Thunderbolt 5 (USB-C)</strong>：第三组高速雷雳端口</li>
                <li><strong>SDXC 卡插槽</strong>：影像工作流高速素材直读</li>
                <li><strong>底部侧沿进风槽</strong>：对称隐藏式进风开口</li>
              </ul>
            </div>
          </div>
          <div class="saf-card" style="margin-top:16px;">
            <h3>后部转轴与六扬声器声学结构</h3>
            <p>键盘槽两侧的宽幅微孔阵列服务于四个振动抵消低音单元与两个高音单元；热风则通过转轴后部隐藏散热开口排出。</p>
          </div>
        </article>
      `;if(l.includes("macpro.local/guide"))return`
        <article class="saf-page saf-doc">
          <h1>MAC//PRO · 交互与快捷键指南</h1>
          <div class="saf-card">
            <h3>三维交互方式</h3>
            <ul>
              <li><strong>拖动旋转 / 滚轮缩放</strong>：在产品展示模式下 360° 自由观察机身、接口与底部细节</li>
              <li><strong>直接拖动屏幕上盖边缘</strong>：沿屏幕顶部边框上下拖动，连续调节 0°–135° 开合角度</li>
              <li><strong>点击三维 Touch ID 电源键</strong>：体验休眠、锁屏、启动进度条与唤醒演示</li>
              <li><strong>三维 Force Touch 触控板</strong>：指针滑过三维触控板即可在屏幕中操控光标并轻点交互</li>
              <li><strong>全屏系统模式</strong>：与三维屏幕共享完全一致的窗口、文件与备忘录实时状态</li>
            </ul>
          </div>
          <div class="saf-card" style="margin-top:14px;">
            <h3>模拟系统快捷键（聚焦模拟系统时生效）</h3>
            <ul>
              <li><code>Ctrl / ⌘ + Space</code>：打开 Spotlight 聚焦搜索</li>
              <li><code>Ctrl / ⌘ + W</code>：关闭当前活动窗口</li>
              <li><code>Ctrl / ⌘ + M</code>：最小化当前活动窗口</li>
              <li><code>Ctrl / ⌘ + N</code>：新建文档 / 笔记 / 标签页</li>
            </ul>
          </div>
        </article>
      `;if(l.startsWith("macpro.local/search")){const g=decodeURIComponent(l.split("q=")[1]??"");return`
        <article class="saf-page saf-doc">
          <h1>离线本地检索：“${cs(g)}”</h1>
          <p class="saf-doc-note">当前处于内置演示网页沙箱，已为你匹配以下内置文档：</p>
          <div class="saf-search-results">
            ${Yl.map(_=>`
              <button class="saf-result-card" data-nav="${_.url}">
                <div class="saf-result-title">${_.title}</div>
                <div class="saf-result-url">https://${_.url}</div>
              </button>`).join("")}
          </div>
        </article>
      `}const f=/^https?:\/\//i.test(l)?l:`https://${l}`;return`
      <article class="saf-page saf-external">
        <div class="saf-ext-badge">安全沙箱提示</div>
        <h2>外部网页受浏览器安全策略保护</h2>
        <p>由于现代网站普遍启用 <code>X-Frame-Options</code> / <code>CSP frame-ancestors</code> 跨域隔离策略，模拟 Safari 不会伪造或尝试绕过站点安全限制。</p>
        <div class="saf-ext-url">${cs(f)}</div>
        <div class="saf-cta-row">
          <a class="saf-btn" href="${cs(f)}" target="_blank" rel="noopener noreferrer">在真实浏览器中打开 ↗</a>
          <button class="saf-btn ghost" data-nav="apple.com/macbook-pro">返回 Apple 内置演示页</button>
        </div>
      </article>
    `}const c=()=>{const l=e.find(u=>u.id===n)??e[0],h=l.historyIdx>0,d=l.historyIdx<l.history.length-1;i.innerHTML=`
      <div class="saf-chrome">
        <div class="saf-toolbar">
          <div class="saf-nav-btns">
            <button class="mac-tool-btn" data-act="back" ${h?"":"disabled"}>◀</button>
            <button class="mac-tool-btn" data-act="fwd" ${d?"":"disabled"}>▶</button>
          </div>
          <form class="saf-address-form">
            <span class="saf-lock">🔒</span>
            <input class="saf-address-input" type="text" value="${cs(l.url)}" aria-label="地址栏" />
            <button type="button" class="saf-reload" data-act="reload" title="刷新">↻</button>
          </form>
          <button class="mac-tool-btn" data-act="new-tab" title="新建标签页">＋</button>
        </div>

        <div class="saf-tabs">
          ${e.map(u=>`
            <div class="saf-tab ${u.id===l.id?"active":""}" data-tab="${u.id}">
              <span class="saf-tab-title">${cs(u.title)}</span>
              ${e.length>1?`<button class="saf-tab-close" data-close-tab="${u.id}">×</button>`:""}
            </div>`).join("")}
        </div>

        <div class="saf-bookmarks">
          ${Yl.map(u=>`<button class="saf-bm-btn" data-nav="${u.url}">${u.title}</button>`).join("")}
        </div>
      </div>

      <div class="saf-viewport">
        ${o(l.url)}
      </div>
    `,i.querySelector('[data-act="back"]')?.addEventListener("click",()=>{l.historyIdx>0&&(l.historyIdx--,l.url=l.history[l.historyIdx],l.title=s(l.url),c())}),i.querySelector('[data-act="fwd"]')?.addEventListener("click",()=>{l.historyIdx<l.history.length-1&&(l.historyIdx++,l.url=l.history[l.historyIdx],l.title=s(l.url),c())}),i.querySelector('[data-act="reload"]')?.addEventListener("click",()=>c()),i.querySelector('[data-act="new-tab"]')?.addEventListener("click",()=>{const u=t("apple.com/macbook-pro");e.push(u),n=u.id,c()}),i.querySelector(".saf-address-form")?.addEventListener("submit",u=>{u.preventDefault();const f=i.querySelector(".saf-address-input");f&&a(f.value)}),i.querySelectorAll("[data-tab]").forEach(u=>{u.addEventListener("click",f=>{f.target.closest("[data-close-tab]")||(n=u.dataset.tab,c())})}),i.querySelectorAll("[data-close-tab]").forEach(u=>{u.addEventListener("click",f=>{f.stopPropagation();const g=u.dataset.closeTab,_=e.findIndex(m=>m.id===g);_>=0&&e.length>1&&(e.splice(_,1),n===g&&(n=e[Math.max(0,_-1)].id),c())})}),i.querySelectorAll("[data-nav]").forEach(u=>{u.addEventListener("click",()=>a(u.dataset.nav))})};return c(),{element:i,refresh:c,onNewAction:()=>{const l=t("apple.com/macbook-pro");e.push(l),n=l.id,c()}}}function cs(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Y0(){const i=document.createElement("div");i.className="mac-app-notes";let t=Y.notes[0]?.id??"",e="",n="已自动保存";const s=()=>{const a=i.querySelector(".notes-list-items");if(!a)return;const o=Y.notes.filter(c=>!e.trim()||c.title.toLowerCase().includes(e.toLowerCase())||c.body.toLowerCase().includes(e.toLowerCase()));a.innerHTML=o.map(c=>{const l=new Date(c.updatedAt).toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}),h=c.body.replace(/\s+/g," ").slice(0,44)||"无附加文本";return`
          <button class="notes-item ${c.id===t?"active":""}" data-note-id="${c.id}">
            <div class="notes-item-title">${hs(c.title||"无标题备忘录")}</div>
            <div class="notes-item-meta"><span>${l}</span> · ${hs(h)}</div>
          </button>
        `}).join(""),a.querySelectorAll("[data-note-id]").forEach(c=>{c.addEventListener("click",()=>{t=c.dataset.noteId,r()})})},r=()=>{Y.notes.some(u=>u.id===t)||(t=Y.notes[0]?.id??"");const a=Y.notes.find(u=>u.id===t),o=a?new Date(a.updatedAt).toLocaleString("zh-CN",{year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"}):"";i.innerHTML=`
      <aside class="notes-sidebar">
        <div class="notes-side-top">
          <input class="notes-search" type="search" placeholder="搜索备忘录" value="${hs(e)}" />
          <button class="mac-tool-btn" data-act="new" title="新建备忘录">＋</button>
        </div>
        <div class="notes-list-items"></div>
      </aside>
      <section class="notes-editor-pane">
        <div class="notes-editor-bar">
          <span class="notes-date">${o}</span>
          <div class="notes-bar-right">
            <span class="notes-save-badge">${n}</span>
            <button class="mac-tool-btn danger" data-act="delete" title="删除备忘录">删除</button>
          </div>
        </div>
        ${a?`
          <input class="notes-title-input" type="text" value="${hs(a.title)}" placeholder="标题" />
          <textarea class="notes-body-input" placeholder="开始记录...">${hs(a.body)}</textarea>
        `:'<div class="finder-empty">点击「＋」新建备忘录</div>'}
      </section>
    `,s(),i.querySelector(".notes-search")?.addEventListener("input",u=>{e=u.target.value,s()}),i.querySelector('[data-act="new"]')?.addEventListener("click",()=>{t=Y.createNote().id,Xt.playTrackpadClick(),r(),i.querySelector(".notes-title-input")?.focus()}),i.querySelector('[data-act="delete"]')?.addEventListener("click",()=>{t&&(Y.deleteNote(t),t=Y.notes[0]?.id??"",Xt.playTrackpadClick(),r())});const c=i.querySelector(".notes-title-input"),l=i.querySelector(".notes-body-input"),h=i.querySelector(".notes-save-badge"),d=()=>{!a||!c||!l||(Y.updateNote(a.id,c.value,l.value),n=`已自动保存 ${new Date().toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",second:"2-digit"})}`,h&&(h.textContent=n),s())};c?.addEventListener("input",d),l?.addEventListener("input",d)};return r(),{element:i,refresh:r,onNewAction:()=>{t=Y.createNote().id,r()}}}function hs(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function K0(){const i=document.createElement("div");i.className="mac-app-calc";let t="0",e="",n=null,s=null,r=!1;const a=u=>{if(!Number.isFinite(u))return"错误";const f=Number(u.toPrecision(12)),g=String(f);return g.length>13?u.toExponential(6):g},o=(u,f,g)=>{switch(g){case"+":return u+f;case"-":return u-f;case"*":return u*f;case"/":return f===0?NaN:u/f;default:return f}},c=u=>u==="*"?"×":u==="/"?"÷":u==="-"?"−":u??"",l=u=>{if(Xt.playKeyTap((Math.random()-.5)*.5),u==="AC"){t="0",e="",n=null,s=null,r=!1,d();return}if(u==="neg"){const f=parseFloat(t);Number.isFinite(f)&&(t=a(-f)),d();return}if(u==="%"){const f=parseFloat(t);Number.isFinite(f)&&(t=a(f/100)),d();return}if(u==="back"){r||t==="错误"?(t="0",r=!1):t=t.length>1?t.slice(0,-1):"0",d();return}if(/^[0-9]$/.test(u)){r||t==="0"||t==="错误"?(t=u,r=!1):t.length<13&&(t+=u),d();return}if(u==="."){r||t==="错误"?(t="0.",r=!1):t.includes(".")||(t+="."),d();return}if(u==="+"||u==="-"||u==="*"||u==="/"){const f=parseFloat(t);n===null?n=f:s&&!r&&(n=o(n,f,s),t=a(n)),s=u,e=`${a(n??0)} ${c(u)}`,r=!0,d();return}if(u==="="&&s&&n!==null){const f=parseFloat(t),g=o(n,f,s);e=`${a(n)} ${c(s)} ${a(f)} =`,t=a(g),n=null,s=null,r=!0,d()}},h=[{label:"AC",token:"AC",cls:"fn"},{label:"±",token:"neg",cls:"fn"},{label:"%",token:"%",cls:"fn"},{label:"÷",token:"/",cls:"op"},{label:"7",token:"7",cls:"num"},{label:"8",token:"8",cls:"num"},{label:"9",token:"9",cls:"num"},{label:"×",token:"*",cls:"op"},{label:"4",token:"4",cls:"num"},{label:"5",token:"5",cls:"num"},{label:"6",token:"6",cls:"num"},{label:"−",token:"-",cls:"op"},{label:"1",token:"1",cls:"num"},{label:"2",token:"2",cls:"num"},{label:"3",token:"3",cls:"num"},{label:"+",token:"+",cls:"op"},{label:"0",token:"0",cls:"num wide"},{label:".",token:".",cls:"num"},{label:"=",token:"=",cls:"op"}],d=()=>{const u=t==="0"&&n===null?"AC":"C";i.innerHTML=`
      <div class="calc-display">
        <div class="calc-expr">${e}</div>
        <div class="calc-value ${t.length>9?"compact":""}">${t}</div>
      </div>
      <div class="calc-grid">
        ${h.map(f=>{const g=f.token==="AC"?u:f.label,_=f.token===s&&r?"active-op":"";return`<button class="calc-btn ${f.cls} ${_}" data-token="${f.token}">${g}</button>`}).join("")}
      </div>
    `,i.querySelectorAll(".calc-btn").forEach(f=>{f.addEventListener("click",()=>l(f.dataset.token))})};return d(),{element:i,refresh:d,onKeyDown:u=>/^[0-9]$/.test(u.key)?(l(u.key),!0):u.key==="."?(l("."),!0):u.key==="+"||u.key==="-"||u.key==="*"||u.key==="/"?(l(u.key),!0):u.key==="Enter"||u.key==="="?(l("="),!0):u.key==="Backspace"?(l("back"),!0):u.key==="Escape"?(l("AC"),!0):u.key==="%"?(l("%"),!0):!1}}function Z0(){const i=document.createElement("div");i.className="mac-app-photos";let t=null,e=!1;const n=()=>{const s=Y.photos;if(t!==null&&(t<0||t>=s.length)&&(t=null),t!==null){const r=s[t];i.innerHTML=`
        <div class="photos-viewer ${e?"expanded":""}">
          <header class="photos-bar">
            <button class="mac-tool-btn" data-act="back">◀ 图库</button>
            <div class="photos-title-meta">
              <strong>${Vn(r.title)}</strong>
              <span>${Vn(r.subtitle)} · ${Vn(r.resolution)}</span>
            </div>
            <div class="photos-bar-right">
              <button class="mac-tool-btn" data-act="prev">← 上一张</button>
              <button class="mac-tool-btn" data-act="next">下一张 →</button>
              <button class="mac-tool-btn" data-act="expand">${e?"退出全屏视图":"铺满查看"}</button>
            </div>
          </header>
          <div class="photos-stage">
            <img src="${r.dataUrl}" alt="${Vn(r.title)}" />
          </div>
          <footer class="photos-strip">
            ${s.map((a,o)=>`
              <button class="photos-thumb-mini ${o===t?"active":""}" data-open="${o}">
                <img src="${a.dataUrl}" alt="${Vn(a.title)}" />
              </button>`).join("")}
          </footer>
        </div>
      `,i.querySelector('[data-act="back"]')?.addEventListener("click",()=>{t=null,e=!1,n()}),i.querySelector('[data-act="prev"]')?.addEventListener("click",()=>{t=(t-1+s.length)%s.length,n()}),i.querySelector('[data-act="next"]')?.addEventListener("click",()=>{t=(t+1)%s.length,n()}),i.querySelector('[data-act="expand"]')?.addEventListener("click",()=>{e=!e,n()}),i.querySelectorAll("[data-open]").forEach(a=>{a.addEventListener("click",()=>{t=Number(a.dataset.open),n()})});return}i.innerHTML=`
      <header class="photos-bar">
        <div class="photos-title-meta">
          <strong>所有照片</strong>
          <span>${s.length} 张 P3 样张与导入照片</span>
        </div>
        <div class="photos-bar-right">
          <label class="mac-tool-btn primary" style="cursor:pointer;">
            + 导入本地图片
            <input type="file" accept="image/*" data-act="import" hidden />
          </label>
        </div>
      </header>
      <div class="photos-grid">
        ${s.map((r,a)=>`
          <button class="photos-card" data-open="${a}">
            <div class="photos-card-img"><img src="${r.dataUrl}" alt="${Vn(r.title)}" /></div>
            <div class="photos-card-info">
              <div class="photos-card-title">${Vn(r.title)}</div>
              <div class="photos-card-sub">${Vn(r.date)}</div>
            </div>
          </button>`).join("")}
      </div>
    `,i.querySelectorAll("[data-open]").forEach(r=>{r.addEventListener("click",()=>{t=Number(r.dataset.open),Xt.playTrackpadClick(),n()})}),i.querySelector('[data-act="import"]')?.addEventListener("change",r=>{const a=r.target.files?.[0];if(!a)return;const o=new FileReader;o.onload=()=>{Y.addImportedPhoto(a.name.replace(/\.[^.]+$/,""),String(o.result)),t=Y.photos.length-1,Xt.playSystemAlert(),n()},o.readAsDataURL(a)})};return n(),{element:i,refresh:n,onKeyDown:s=>{if(t===null)return!1;const r=Y.photos.length;return s.key==="ArrowRight"?(t=(t+1)%r,n(),!0):s.key==="ArrowLeft"?(t=(t-1+r)%r,n(),!0):s.key==="Escape"?(t=null,e=!1,n(),!0):!1}}}function Vn(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const j0=[{id:"about",label:"关于本机",icon:"💻"},{id:"appearance",label:"外观",icon:"🎨"},{id:"wallpaper",label:"墙纸",icon:"🌄"},{id:"display",label:"显示器",icon:"☀️"},{id:"keyboard",label:"键盘",icon:"⌨️"},{id:"sound",label:"声音",icon:"🔊"},{id:"dock",label:"桌面与程序坞",icon:"🧭"}];function J0(){const i=document.createElement("div");i.className="mac-app-settings";const t=()=>{const n=Y.activeSettingsPane,s=Y.prefs,r=K.getState(),a=Es[r.config.finish],o=r.config.displayGlass==="nano-texture"?"纳米纹理显示屏":"标准显示屏玻璃";let c="";n==="about"?c=`
        <div class="set-about-hero">
          <div class="set-about-badge">模拟展示</div>
          <div class="set-about-icon">
            <div class="set-mini-laptop ${r.config.finish}"></div>
          </div>
          <h2>MacBook Pro</h2>
          <p class="set-about-sub">16 英寸，2024 年款 · ${a.name}（${a.en}）</p>
        </div>
        <div class="set-card">
          <div class="set-row"><span>芯片</span><strong>${ge.chipName}（14 核 CPU · 20 核 GPU）</strong></div>
          <div class="set-row"><span>统一内存</span><strong>${r.config.memoryGB} GB（273 GB/s 内存带宽）</strong></div>
          <div class="set-row"><span>固态硬盘</span><strong>${ji(r.config.storageGB)} Apple SSD</strong></div>
          <div class="set-row"><span>显示屏</span><strong>16.2 英寸 Liquid Retina XDR · ${o}</strong></div>
          <div class="set-row"><span>原生分辨率</span><strong>3456 × 2234（254 ppi · ProMotion 120Hz）</strong></div>
          <div class="set-row"><span>机型标识 / 型号</span><strong>${ge.modelIdentifier} / ${ge.modelNumber}</strong></div>
          <div class="set-row"><span>操作系统</span><strong>${ge.osName}</strong></div>
        </div>
        <p class="set-footnote">以上硬件规格已对照 Apple 2024 年款 16 英寸 M4 Pro 官方技术规格核实，并与右侧产品选配器实时同步；本界面为网页端交互模拟展示，不代表真实本机硬件参数。</p>
      `:n==="appearance"?c=`
        <h3 class="set-heading">外观</h3>
        <div class="set-card">
          <div class="set-row">
            <span>系统界面外观</span>
            <div class="set-seg">
              <button class="${s.appearance==="light"?"active":""}" data-appearance="light">浅色</button>
              <button class="${s.appearance==="dark"?"active":""}" data-appearance="dark">深色</button>
            </div>
          </div>
        </div>
        <div class="set-card">
          <div class="set-row">
            <span>三维机身外观联动</span>
            <div class="set-seg">
              <button class="${r.config.finish==="space-black"?"active":""}" data-finish="space-black">深空黑色</button>
              <button class="${r.config.finish==="silver"?"active":""}" data-finish="silver">银色</button>
            </div>
          </div>
        </div>
      `:n==="wallpaper"?c=`
        <h3 class="set-heading">桌面墙纸</h3>
        <p class="set-subnote">切换壁纸会实时更新桌面背景，并同步调整三维键盘与掌托表面的微弱屏幕环境光反射色相。</p>
        <div class="set-wp-grid">
          ${Vi.map(l=>`
            <button class="set-wp-card ${s.wallpaper===l.id?"active":""}" data-wp="${l.id}">
              <div class="set-wp-swatch" style="background:${l.previewGradient};"></div>
              <div class="set-wp-name">${l.name}</div>
              <div class="set-wp-en">${l.subtitle}</div>
            </button>`).join("")}
        </div>
      `:n==="display"?c=`
        <h3 class="set-heading">Liquid Retina XDR 显示器</h3>
        <div class="set-card">
          <div class="set-row">
            <span>显示屏亮度（联动三维屏幕）</span>
            <span class="set-val">${Math.round(r.screenBrightness*100)}%</span>
          </div>
          <input class="set-range" type="range" min="15" max="100" value="${Math.round(r.screenBrightness*100)}" data-range="brightness" />
        </div>
        <div class="set-card">
          <div class="set-row">
            <span>显示屏表面玻璃</span>
            <div class="set-seg">
              <button class="${r.config.displayGlass==="standard"?"active":""}" data-glass="standard">标准玻璃</button>
              <button class="${r.config.displayGlass==="nano-texture"?"active":""}" data-glass="nano-texture">纳米纹理</button>
            </div>
          </div>
          <div class="set-row"><span>刷新率</span><strong>ProMotion（最高 120Hz）</strong></div>
          <div class="set-row"><span>分辨率</span><strong>3456 × 2234（默认缩放 1728 × 1117）</strong></div>
        </div>
      `:n==="keyboard"?c=`
        <h3 class="set-heading">背光妙控键盘</h3>
        <div class="set-card">
          <div class="set-row">
            <span>三维键盘白色背光亮度</span>
            <span class="set-val">${Math.round(r.keyboardBacklight*100)}%</span>
          </div>
          <input class="set-range" type="range" min="0" max="100" value="${Math.round(r.keyboardBacklight*100)}" data-range="kb-backlight" />
          <p class="set-subnote" style="margin-top:8px;">背光仅通过键帽字符及细微键隙呈现克制的白色照明效果，实时联动三维模型。</p>
        </div>
      `:n==="sound"?c=`
        <h3 class="set-heading">六扬声器音响与提示音</h3>
        <div class="set-card">
          <div class="set-row">
            <span>模拟输出音量</span>
            <span class="set-val">${r.muted?"静音":`${Math.round(r.volume*100)}%`}</span>
          </div>
          <input class="set-range" type="range" min="0" max="100" value="${r.muted?0:Math.round(r.volume*100)}" data-range="volume" />
          <div class="set-row" style="margin-top:12px;">
            <span>全局静音</span>
            <label class="set-switch">
              <input type="checkbox" ${r.muted?"checked":""} data-toggle="muted" />
              <span></span>
            </label>
          </div>
          <div class="set-row">
            <span>提示音效测试</span>
            <button class="mac-tool-btn" data-act="test-sound">播放提示音</button>
          </div>
        </div>
      `:n==="dock"&&(c=`
        <h3 class="set-heading">桌面与程序坞</h3>
        <div class="set-card">
          <div class="set-row">
            <span>程序坞图标大小</span>
            <span class="set-val">${s.dockSize} px</span>
          </div>
          <input class="set-range" type="range" min="44" max="70" value="${s.dockSize}" data-range="dock-size" />
          <div class="set-row" style="margin-top:12px;">
            <span>悬停图标放大效果</span>
            <label class="set-switch">
              <input type="checkbox" ${s.dockMagnification?"checked":""} data-toggle="dock-mag" />
              <span></span>
            </label>
          </div>
          <div class="set-row">
            <span>自动隐藏和显示程序坞</span>
            <label class="set-switch">
              <input type="checkbox" ${s.dockAutoHide?"checked":""} data-toggle="dock-autohide" />
              <span></span>
            </label>
          </div>
        </div>
      `),i.innerHTML=`
      <aside class="set-sidebar">
        <div class="set-user-card">
          <div class="set-avatar">M4</div>
          <div>
            <div class="set-user-name">M4 Pro 创作者</div>
            <div class="set-user-sub">Apple 账户（本地模拟）</div>
          </div>
        </div>
        ${j0.map(l=>`
          <button class="set-side-btn ${n===l.id?"active":""}" data-pane="${l.id}">
            <span>${l.icon}</span>
            <span>${l.label}</span>
          </button>`).join("")}
      </aside>
      <section class="set-content">${c}</section>
    `,i.querySelectorAll("[data-pane]").forEach(l=>{l.addEventListener("click",()=>{Y.activeSettingsPane=l.dataset.pane,t()})}),i.querySelectorAll("[data-appearance]").forEach(l=>{l.addEventListener("click",()=>Y.setAppearance(l.dataset.appearance))}),i.querySelectorAll("[data-finish]").forEach(l=>{l.addEventListener("click",()=>K.setConfig({finish:l.dataset.finish}))}),i.querySelectorAll("[data-glass]").forEach(l=>{l.addEventListener("click",()=>K.setConfig({displayGlass:l.dataset.glass}))}),i.querySelectorAll("[data-wp]").forEach(l=>{l.addEventListener("click",()=>{Y.setWallpaper(l.dataset.wp),Xt.playTrackpadClick()})}),i.querySelector('[data-range="brightness"]')?.addEventListener("input",l=>{K.setScreenBrightness(Number(l.target.value)/100)}),i.querySelector('[data-range="kb-backlight"]')?.addEventListener("input",l=>{K.setKeyboardBacklight(Number(l.target.value)/100)}),i.querySelector('[data-range="volume"]')?.addEventListener("input",l=>{K.setVolume(Number(l.target.value)/100)}),i.querySelector('[data-toggle="muted"]')?.addEventListener("change",l=>{K.setMuted(l.target.checked)}),i.querySelector('[data-act="test-sound"]')?.addEventListener("click",()=>{Xt.playSystemAlert()}),i.querySelector('[data-range="dock-size"]')?.addEventListener("input",l=>{Y.setPrefs({dockSize:Number(l.target.value)})}),i.querySelector('[data-toggle="dock-mag"]')?.addEventListener("change",l=>{Y.setPrefs({dockMagnification:l.target.checked})}),i.querySelector('[data-toggle="dock-autohide"]')?.addEventListener("change",l=>{Y.setPrefs({dockAutoHide:l.target.checked})})},e=K.subscribe(()=>t());return t(),{element:i,refresh:t,dispose:()=>e()}}function Q0(){const i=document.createElement("div");i.className="mac-app-terminal";let t="home";const e=[];let n=0;const s=[{type:"sys",text:`Last login: ${new Date().toLocaleString("en-US",{weekday:"short",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"})} on ttys000`},{type:"sys",text:"MAC//PRO 沙箱终端（与模拟 Finder 虚拟文件系统实时联动，不执行宿主机命令）· 输入 help 查看命令"}],r=()=>{const h=Vt.getPath(t);return h==="/Users/creator"?"~":h.startsWith("/Users/creator/")?"~/"+h.slice(15):h},a=(h,d)=>{s.push({type:h,text:d}),s.length>260&&s.splice(0,s.length-260)},o=(h,d="")=>{const u=Vt.getChildren(h),f=[];return u.forEach((g,_)=>{const m=_===u.length-1,p=m?"└── ":"├── ";f.push(`${d}${p}${g.name}${g.type==="folder"?"/":""}`),g.type==="folder"&&f.push(...o(g.id,d+(m?"    ":"│   ")))}),f},c=h=>{const d=h.trim();if(a("cmd",`creator@MacBook-Pro ${r()} % ${d}`),!d){l();return}e.push(d),n=e.length;const u=d.match(/^echo\s+([\s\S]+?)\s*>\s*([^\s]+)$/);if(u){const m=u[1].replace(/^["']|["']$/g,""),p=u[2];Vt.createFile(t,p,m+`
`),a("out",`已写入虚拟文件：${p}`),l();return}const f=(d.match(/"[^"]*"|'[^']*'|[^\s]+/g)??[]).map(m=>m.replace(/^["']|["']$/g,"")),g=f[0],_=f.slice(1);switch(g){case"help":a("out",["可用沙箱命令：","  help               显示帮助列表","  clear              清空终端屏幕","  ls [-l] [path]     列出目录内容","  pwd                显示当前路径","  cd [path]          切换目录（支持 ~, .., /）","  mkdir <name>       在当前目录创建文件夹（同步至 Finder）","  touch <name>       创建空文本文件（同步至 Finder）","  cat <file>         读取文本文件内容","  echo <text> [> f]  输出文本或重定向写入文件","  rm <name>          将文件/文件夹移入模拟废纸篓","  tree               以树形结构列出当前目录","  date               显示当前日期时间","  whoami             显示当前模拟用户名","  uname [-a]         显示系统内核标识（模拟）",'  neofetch           查看 MacBook Pro 16" M4 Pro 硬件摘要'].join(`
`));break;case"clear":s.length=0;break;case"pwd":a("out",Vt.getPath(t));break;case"whoami":a("out","creator");break;case"date":a("out",new Date().toString());break;case"uname":a("out",_.includes("-a")?"Darwin MacBook-Pro.local 24.1.0 Darwin Kernel Version 24.1.0 (Simulated Sandbox) arm64":"Darwin");break;case"echo":a("out",_.join(" "));break;case"ls":{const m=_.some(b=>b.startsWith("-")&&b.includes("l")),p=_.find(b=>!b.startsWith("-")),E=p?Vt.resolvePath(t,p):Vt.getNode(t);if(!E)a("err",`ls: ${p}: No such file or directory`);else if(E.type==="file")a("out",E.name);else{const b=Vt.getChildren(E.id);b.length===0?a("out","(empty)"):m?a("out",b.map(v=>{const P=v.type==="folder"?"drwxr-xr-x":"-rw-r--r--",A=v.type==="folder"?"128":String((v.content??"").length);return`${P}  1 creator  staff  ${A.padStart(5," ")}  ${v.name}${v.type==="folder"?"/":""}`}).join(`
`)):a("out",b.map(v=>v.type==="folder"?`${v.name}/`:v.name).join("   "))}break}case"cd":{const m=_[0]??"~",p=Vt.resolvePath(t,m);p?p.type!=="folder"?a("err",`cd: not a directory: ${m}`):t=p.id:a("err",`cd: no such file or directory: ${m}`);break}case"mkdir":{if(!_[0])a("err","usage: mkdir <directory_name>");else{const m=Vt.createFolder(t,_[0]);a("out",`created directory '${m.name}'`)}break}case"touch":{if(!_[0])a("err","usage: touch <file_name>");else{const m=Vt.createFile(t,_[0],"");a("out",`touched '${m.name}'`)}break}case"cat":{if(!_[0])a("err","usage: cat <file>");else{const m=Vt.resolvePath(t,_[0]);m?m.type==="folder"?a("err",`cat: ${_[0]}: Is a directory`):a("out",m.content||""):a("err",`cat: ${_[0]}: No such file or directory`)}break}case"rm":{const m=_.find(p=>!p.startsWith("-"));if(!m)a("err","usage: rm <file_or_folder>");else{const p=Vt.resolvePath(t,m);p?Vt.moveToTrash(p.id)?a("out",`moved '${p.name}' to Trash`):a("err",`rm: cannot remove system directory '${m}'`):a("err",`rm: ${m}: No such file or directory`)}break}case"tree":{const m=Vt.getNode(t);a("out",[m?.name??"/",...o(t)].join(`
`));break}case"neofetch":{const m=K.getState().config;a("out",["       .:'        creator@MacBook-Pro","   __ :'__        -------------------",`.'\`__\`-'__\`\`.     OS: ${ge.osName}`,`:________.-'      Host: MacBook Pro 16-inch (2024) · ${ge.modelIdentifier}`,":_________:       Chip: Apple M4 Pro (14-core CPU / 20-core GPU)",` :_________\`-;    Memory: ${m.memoryGB}GB Unified (273 GB/s)`,`  \`.__.-.__.'     Storage: ${ji(m.storageGB)} SSD`,`                  Finish: ${Es[m.finish].name} (${Es[m.finish].en})`,'                  Display: 16.2" Liquid Retina XDR (3456x2234 @ 120Hz)'].join(`
`));break}default:a("err",`zsh: command not found: ${g}（输入 help 查看支持的命令）`)}l()},l=()=>{i.innerHTML=`
      <div class="term-scroll">
        ${s.map(f=>`<pre class="term-line ${f.type}">${Kl(f.text)}</pre>`).join("")}
        <form class="term-input-row">
          <span class="term-prompt">creator@MacBook-Pro ${Kl(r())} %</span>
          <input class="term-input" type="text" autocomplete="off" spellcheck="false" aria-label="终端输入" />
        </form>
      </div>
    `;const h=i.querySelector(".term-scroll"),d=i.querySelector(".term-input"),u=i.querySelector(".term-input-row");h.scrollTop=h.scrollHeight,i.onclick=()=>d.focus(),u.addEventListener("submit",f=>{f.preventDefault(),c(d.value)}),d.addEventListener("keydown",f=>{f.key==="ArrowUp"?(f.preventDefault(),e.length>0&&(n=Math.max(0,n-1),d.value=e[n]??"")):f.key==="ArrowDown"&&(f.preventDefault(),e.length>0&&(n=Math.min(e.length,n+1),d.value=e[n]??""))}),setTimeout(()=>d.focus(),0)};return l(),{element:i,refresh:()=>{}}}function Kl(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function t_(){const i=document.createElement("div");i.className="mac-app-activity";const t=Array.from({length:14},(r,a)=>a<10?18+Math.random()*24:8+Math.random()*14);let e=16;const n=()=>{const r=K.getState().config,a=Math.round(t.reduce((l,h)=>l+h,0)/t.length),o=r.memoryGB===48?11.8+Math.sin(Date.now()*7e-4)*.6:8.4+Math.sin(Date.now()*7e-4)*.4,c=Math.round(o/r.memoryGB*100);i.innerHTML=`
      <div class="act-header">
        <div>
          <strong>Apple M4 Pro · 实时资源监视（模拟展示）</strong>
          <div class="act-sub">14 核中央处理器（10P + 4E）· 20 核图形处理器 · ${r.memoryGB}GB 统一内存（273GB/s）</div>
        </div>
        <span class="act-badge">沙箱模拟数据</span>
      </div>

      <div class="act-metrics">
        <div class="act-card">
          <div class="act-card-title">CPU 总占用</div>
          <div class="act-big">${a}%</div>
          <div class="act-bars">
            ${t.map((l,h)=>`
              <div class="act-bar-col" title="${h<10?`性能核心 P${h+1}`:`能效核心 E${h-9}`}: ${Math.round(l)}%">
                <div class="act-bar-fill ${h<10?"perf":"eff"}" style="height:${Math.round(l)}%"></div>
              </div>`).join("")}
          </div>
          <div class="act-legend"><span>蓝：10 颗性能核心</span><span>青：4 颗能效核心</span></div>
        </div>

        <div class="act-card">
          <div class="act-card-title">20 核 GPU 负载</div>
          <div class="act-big">${Math.round(e)}%</div>
          <div class="act-meter"><div class="act-meter-fill gpu" style="width:${Math.round(e)}%"></div></div>
          <div class="act-kv"><span>硬件光线追踪引擎</span><strong>就绪</strong></div>
          <div class="act-kv"><span>ProRes 媒体引擎</span><strong>空闲</strong></div>
        </div>

        <div class="act-card">
          <div class="act-card-title">统一内存压力</div>
          <div class="act-big">${o.toFixed(1)} GB</div>
          <div class="act-meter"><div class="act-meter-fill mem" style="width:${c}%"></div></div>
          <div class="act-kv"><span>总物理统一内存</span><strong>${r.memoryGB}.00 GB</strong></div>
          <div class="act-kv"><span>内存压力状态</span><strong style="color:#34d399;">极低（绿色）</strong></div>
        </div>
      </div>

      <div class="act-procs">
        <div class="act-proc-head"><span>模拟进程名称</span><span>CPU %</span><span>内存</span><span>架构</span></div>
        <div class="act-proc-row"><span>WindowServer (Liquid Retina XDR)</span><span>${(a*.42).toFixed(1)}%</span><span>1.42 GB</span><span>Apple</span></div>
        <div class="act-proc-row"><span>MAC//PRO WebGL Showcase</span><span>${(a*.35).toFixed(1)}%</span><span>1.18 GB</span><span>Apple</span></div>
        <div class="act-proc-row"><span>Finder & Virtual FileSystem</span><span>1.8%</span><span>312 MB</span><span>Apple</span></div>
        <div class="act-proc-row"><span>Safari Web Content</span><span>2.4%</span><span>684 MB</span><span>Apple</span></div>
        <div class="act-proc-row"><span>CoreAudio (Six-Speaker Array)</span><span>0.6%</span><span>94 MB</span><span>Apple</span></div>
      </div>
    `};n();const s=window.setInterval(()=>{for(let r=0;r<t.length;r++){const a=r<10?12+Math.random()*32:5+Math.random()*18;t[r]=t[r]*.65+a*.35}e=e*.7+(10+Math.random()*24)*.3,n()},1400);return{element:i,refresh:n,dispose:()=>clearInterval(s)}}const na=[{id:"finder",label:"访达",svg:'<svg viewBox="0 0 64 64"><defs><linearGradient id="icF" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#58b9ff"/><stop offset="100%" stop-color="#1c74e6"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#icF)"/><path d="M32 6h22c5.5 0 10 4.5 10 10v32c0 5.5-4.5 10-10 10H32V6z" fill="#e6f2ff" opacity=".95"/><path d="M35 16c-5 11-5 20-2 27h6" stroke="#1c74e6" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="21" cy="25" r="2.6" fill="#0d2b5c"/><circle cx="44" cy="25" r="2.6" fill="#0d2b5c"/><path d="M18 40c6 7 22 7 28 0" stroke="#0d2b5c" stroke-width="3.2" fill="none" stroke-linecap="round"/></svg>'},{id:"launchpad",label:"启动台",svg:'<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#2c313c"/><rect x="12" y="12" width="11" height="11" rx="3" fill="#ff5f57"/><rect x="26.5" y="12" width="11" height="11" rx="3" fill="#febc2e"/><rect x="41" y="12" width="11" height="11" rx="3" fill="#28c840"/><rect x="12" y="26.5" width="11" height="11" rx="3" fill="#38bdf8"/><rect x="26.5" y="26.5" width="11" height="11" rx="3" fill="#818cf8"/><rect x="41" y="26.5" width="11" height="11" rx="3" fill="#f472b6"/><rect x="12" y="41" width="11" height="11" rx="3" fill="#fb923c"/><rect x="26.5" y="41" width="11" height="11" rx="3" fill="#2dd4bf"/><rect x="41" y="41" width="11" height="11" rx="3" fill="#e2e8f0"/></svg>'},{id:"safari",label:"Safari 浏览器",svg:'<svg viewBox="0 0 64 64"><defs><linearGradient id="icS" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3bc5ff"/><stop offset="100%" stop-color="#166ce8"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="#f6f8fb"/><circle cx="32" cy="32" r="24" fill="url(#icS)"/><polygon points="32,14 37,32 32,37 27,32" fill="#ff453a" transform="rotate(38 32 32)"/><polygon points="32,50 27,32 32,27 37,32" fill="#ffffff" transform="rotate(38 32 32)"/><circle cx="32" cy="32" r="2.5" fill="#d9e2ec"/></svg>'},{id:"notes",label:"备忘录",svg:'<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#fcfbf7"/><path d="M0 15C0 6.7 6.7 0 15 0h34c8.3 0 15 6.7 15 15v5H0v-5z" fill="#f5c23b"/><line x1="8" y1="30" x2="56" y2="30" stroke="#e4e0d5" stroke-width="2"/><line x1="8" y1="41" x2="56" y2="41" stroke="#e4e0d5" stroke-width="2"/><line x1="8" y1="52" x2="44" y2="52" stroke="#e4e0d5" stroke-width="2"/></svg>'},{id:"photos",label:"照片",svg:'<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#ffffff"/><ellipse cx="32" cy="18" rx="6.5" ry="11" fill="#ff6b35" opacity=".88"/><ellipse cx="44" cy="24" rx="6.5" ry="11" fill="#f7c948" opacity=".88" transform="rotate(45 44 24)"/><ellipse cx="46" cy="36" rx="6.5" ry="11" fill="#52c41a" opacity=".85" transform="rotate(90 46 36)"/><ellipse cx="40" cy="46" rx="6.5" ry="11" fill="#13c2c2" opacity=".85" transform="rotate(135 40 46)"/><ellipse cx="32" cy="46" rx="6.5" ry="11" fill="#1890ff" opacity=".85"/><ellipse cx="20" cy="40" rx="6.5" ry="11" fill="#722ed1" opacity=".85" transform="rotate(45 20 40)"/><ellipse cx="18" cy="28" rx="6.5" ry="11" fill="#eb2f96" opacity=".85" transform="rotate(90 18 28)"/><ellipse cx="24" cy="20" rx="6.5" ry="11" fill="#f5222d" opacity=".85" transform="rotate(135 24 20)"/></svg>'},{id:"calculator",label:"计算器",svg:'<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#23252a"/><rect x="10" y="10" width="44" height="14" rx="4" fill="#15161a"/><circle cx="17" cy="34" r="5" fill="#50535b"/><circle cx="32" cy="34" r="5" fill="#50535b"/><circle cx="47" cy="34" r="5" fill="#ff9f0a"/><circle cx="17" cy="48" r="5" fill="#50535b"/><circle cx="32" cy="48" r="5" fill="#50535b"/><circle cx="47" cy="48" r="5" fill="#ff9f0a"/></svg>'},{id:"terminal",label:"终端",svg:'<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#16181d" stroke="#3c404a" stroke-width="2"/><path d="M16 23l11 9-11 9" stroke="#e2e8f0" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><line x1="31" y1="41" x2="47" y2="41" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/></svg>'},{id:"activity",label:"活动监视器",svg:'<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#14191f" stroke="#2c3540" stroke-width="2"/><path d="M8 36h12l6-16 8 28 6-18 5 6h11" stroke="#34d399" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'},{id:"settings",label:"系统设置",svg:'<svg viewBox="0 0 64 64"><defs><linearGradient id="icSt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#c9ced6"/><stop offset="100%" stop-color="#7c828c"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#icSt)"/><circle cx="32" cy="32" r="16" fill="none" stroke="#2b2e34" stroke-width="7" stroke-dasharray="6.5 4.2"/><circle cx="32" cy="32" r="8" fill="#e6e9ef" stroke="#2b2e34" stroke-width="3"/></svg>'}],e_='<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="rgba(255,255,255,0.12)"/><path d="M18 18h28l-3 34a4 4 0 0 1-4 3.5H25a4 4 0 0 1-4-3.5L18 18z" fill="#cbd2dc" stroke="#8b94a2" stroke-width="2"/><line x1="26" y1="24" x2="27" y2="49" stroke="#7d8694" stroke-width="2"/><line x1="32" y1="24" x2="32" y2="49" stroke="#7d8694" stroke-width="2"/><line x1="38" y1="24" x2="37" y2="49" stroke="#7d8694" stroke-width="2"/><rect x="15" y="13" width="34" height="5" rx="2.5" fill="#dde3ec"/></svg>',ia='<svg viewBox="0 0 100 100" class="mac-sym-apple" aria-hidden="true"><path fill="currentColor" d="M76.5 53.5c-.1-11.7 9.6-17.4 10-17.7-5.5-8-14-9.1-17-9.3-7.2-.7-14.1 4.3-17.8 4.3-3.7 0-9.4-4.2-15.5-4.1-7.9.1-15.2 4.6-19.2 11.6-8.2 14.3-2.1 35.4 5.8 46.9 3.9 5.6 8.5 11.9 14.6 11.7 5.9-.2 8.1-3.8 15.2-3.8 7.1 0 9.1 3.8 15.3 3.7 6.4-.1 10.4-5.8 14.2-11.4 4.5-6.6 6.4-13 6.5-13.3-.2-.1-12-4.6-12.1-18.6zM64.8 19.6c3.3-4 5.5-9.6 4.9-15.2-4.8.2-10.6 3.2-14 7.2-3 3.5-5.6 9.2-4.9 14.6 5.3.4 10.7-2.7 14-6.6z"/></svg>',n_='<svg viewBox="0 0 28 14" class="mac-sym-bat" aria-hidden="true"><rect x="1" y="1.5" width="22" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.88"/><rect x="3" y="3.5" width="18" height="7" rx="1.4" fill="currentColor"/><path d="M24.8 4.6v4.8a1.4 1.4 0 0 0 1.2-1.4V6a1.4 1.4 0 0 0-1.2-1.4z" fill="currentColor" opacity="0.72"/></svg>',Zl='<svg viewBox="0 0 20 16" class="mac-sym-ico" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" d="M2.2 5.4a11.5 11.5 0 0 1 15.6 0M5 8.4a7.5 7.5 0 0 1 10 0M7.8 11.4a3.6 3.6 0 0 1 4.4 0"/><circle cx="10" cy="14" r="1.25" fill="currentColor"/></svg>',i_='<svg viewBox="0 0 20 16" class="mac-sym-ico" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity="0.45" d="M2.2 5.4a11.5 11.5 0 0 1 15.6 0M5 8.4a7.5 7.5 0 0 1 10 0"/><line x1="3" y1="2" x2="17" y2="14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',s_='<svg viewBox="0 0 18 18" class="mac-sym-ico" aria-hidden="true"><circle cx="7.8" cy="7.8" r="5.2" fill="none" stroke="currentColor" stroke-width="1.7"/><line x1="11.7" y1="11.7" x2="15.8" y2="15.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',r_='<svg viewBox="0 0 20 18" class="mac-sym-ico" aria-hidden="true"><rect x="2" y="2.5" width="16" height="5.2" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="14.4" cy="5.1" r="1.6" fill="currentColor"/><rect x="2" y="10.3" width="16" height="5.2" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="5.6" cy="12.9" r="1.6" fill="currentColor"/></svg>';class a_{element;appInstances=new Map;windowNodes=new Map;wallpaperLayer;menuBarEl;desktopIconsEl;windowsLayerEl;dockWrapEl;overlayLayerEl;powerOverlayEl;contextMenuEl;virtualCursorEl;clockTimer=0;bootTimer=0;virtualCursorPos={x:I.MACOS_LOGICAL_W/2,y:I.MACOS_LOGICAL_H/2};constructor(){this.element=document.createElement("div"),this.element.id="macos-root",this.element.className="macos-root theme-dark",this.element.tabIndex=0,this.wallpaperLayer=document.createElement("div"),this.wallpaperLayer.className="mac-wallpaper",this.menuBarEl=document.createElement("header"),this.menuBarEl.className="mac-menubar",this.desktopIconsEl=document.createElement("div"),this.desktopIconsEl.className="mac-desktop-icons",this.windowsLayerEl=document.createElement("div"),this.windowsLayerEl.className="mac-windows-layer",this.dockWrapEl=document.createElement("div"),this.dockWrapEl.className="mac-dock-wrap",this.overlayLayerEl=document.createElement("div"),this.overlayLayerEl.className="mac-overlay-layer",this.contextMenuEl=document.createElement("div"),this.contextMenuEl.className="mac-context-menu hidden",this.powerOverlayEl=document.createElement("div"),this.powerOverlayEl.className="mac-power-overlay hidden",this.virtualCursorEl=document.createElement("div"),this.virtualCursorEl.className="mac-virtual-cursor hidden",this.virtualCursorEl.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24"><path d="M4 2l14 11.5-6.1 1.1 3.3 6.2-2.6 1.4-3.3-6.2L4 20.5V2z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>',this.element.append(this.wallpaperLayer,this.desktopIconsEl,this.windowsLayerEl,this.menuBarEl,this.dockWrapEl,this.overlayLayerEl,this.contextMenuEl,this.powerOverlayEl,this.virtualCursorEl),this.element.addEventListener("pointerdown",t=>{const e=t.target;e.closest(".mac-context-menu")||this.hideContextMenu(),!e.closest(".mac-overlay-panel")&&!e.closest(".mac-menubar")&&!e.closest(".mac-dock-item")&&Y.closeAllOverlays()}),this.element.addEventListener("contextmenu",t=>{const e=t.target;e.closest(".mac-window")||e.closest(".mac-menubar")||e.closest(".mac-dock")||(t.preventDefault(),this.showContextMenu(t.clientX,t.clientY))}),Y.subscribe(()=>this.syncAll()),Vt.subscribe(()=>this.renderDesktopIcons()),K.subscribe((t,e)=>{e.has("powerState")&&this.renderPowerOverlay(),(e.has("screenBrightness")||e.has("keyboardBacklight")||e.has("volume")||e.has("muted")||e.has("mode"))&&(this.renderMenuBar(),Y.controlCenterOpen&&this.renderOverlays())}),this.syncAll(),this.renderPowerOverlay(),this.clockTimer=window.setInterval(()=>{this.updateLiveClocks()},15e3)}triggerBootSequence(){window.clearTimeout(this.bootTimer),K.setPowerState("booting"),Xt.playStartupChime(),this.renderPowerOverlay(),this.bootTimer=window.setTimeout(()=>{K.getState().powerState==="booting"&&K.setPowerState("locked")},1750)}handleTouchIdPress(){const t=K.getState();Xt.playTrackpadClick(),t.lidAngle<20&&K.setTargetLidAngle(108),t.powerState==="off"?this.triggerBootSequence():t.powerState==="sleeping"?(K.setPowerState("locked"),Xt.playSystemAlert()):t.powerState==="locked"?(K.setPowerState("desktop"),Xt.playSystemAlert()):t.powerState==="desktop"&&K.setPowerState("locked")}handleKeyDown(t){const e=K.getState();if(e.powerState==="locked")return t.key==="Enter"||t.key===" "?(t.preventDefault(),K.setPowerState("desktop"),Xt.playSystemAlert(),!0):!1;if(e.powerState!=="desktop")return!1;const n=t.metaKey||t.ctrlKey;if(t.key==="Escape"&&(Y.spotlightOpen||Y.controlCenterOpen||Y.notificationCenterOpen||Y.launchpadOpen||Y.appleMenuOpen))return t.preventDefault(),Y.closeAllOverlays(),!0;if(n&&t.code==="Space")return t.preventDefault(),Y.toggleOverlay("spotlight"),!0;if(n&&t.key.toLowerCase()==="w"&&e.mode!=="showcase"&&Y.activeWindowId)return t.preventDefault(),Y.closeWindow(Y.activeWindowId),!0;if(n&&t.key.toLowerCase()==="m"&&Y.activeWindowId)return t.preventDefault(),Y.minimizeWindow(Y.activeWindowId),!0;if(n&&t.key.toLowerCase()==="n"&&e.mode!=="showcase"){const a=Y.windows.find(o=>o.id===Y.activeWindowId&&!o.minimized);if(a){const o=this.appInstances.get(a.id);if(o?.onNewAction)return t.preventDefault(),o.onNewAction(),!0}}const s=(document.activeElement?.tagName??"").toLowerCase();if(!(s==="input"||s==="textarea")&&Y.activeWindowId){const a=this.appInstances.get(Y.activeWindowId);if(a?.onKeyDown&&a.onKeyDown(t))return t.preventDefault(),!0}return!1}moveTrackpadCursor(t,e){this.virtualCursorPos.x=Math.round(t*I.MACOS_LOGICAL_W),this.virtualCursorPos.y=Math.round(e*I.MACOS_LOGICAL_H),this.virtualCursorEl.classList.remove("hidden"),this.virtualCursorEl.style.transform=`translate3d(${this.virtualCursorPos.x}px, ${this.virtualCursorPos.y}px, 0)`}hideTrackpadCursor(){this.virtualCursorEl.classList.add("hidden")}clickTrackpadCursor(t,e){this.moveTrackpadCursor(t,e),Xt.playTrackpadClick();const n=this.virtualCursorEl.getBoundingClientRect(),s=n.left+2,r=n.top+2,a=document.elementsFromPoint(s,r);for(const o of a)if(o instanceof HTMLElement&&o!==this.virtualCursorEl&&!this.virtualCursorEl.contains(o)&&this.element.contains(o)){o.dispatchEvent(new PointerEvent("pointerdown",{bubbles:!0,clientX:s,clientY:r})),o.click(),(o instanceof HTMLInputElement||o instanceof HTMLTextAreaElement)&&o.focus();break}}scrollTrackpadCursor(t){const e=this.virtualCursorEl.getBoundingClientRect(),n=document.elementsFromPoint(e.left+2,e.top+2);for(const s of n)if(s instanceof HTMLElement&&this.element.contains(s)&&s.scrollHeight>s.clientHeight+4){s.scrollTop+=t*.7;break}}getLogicalScale(){const t=this.element.getBoundingClientRect();return{sx:t.width>10?I.MACOS_LOGICAL_W/t.width:1,sy:t.height>10?I.MACOS_LOGICAL_H/t.height:1,rect:t}}createAppInstance(t){switch(t){case"finder":return $0();case"safari":return q0();case"notes":return Y0();case"calculator":return K0();case"photos":return Z0();case"settings":return J0();case"terminal":return Q0();case"activity":return t_()}}syncAll(){this.element.classList.toggle("theme-dark",Y.prefs.appearance==="dark"),this.element.classList.toggle("theme-light",Y.prefs.appearance==="light"),this.wallpaperLayer.style.backgroundImage=`url("${ki(Y.prefs.wallpaper)}")`,this.renderMenuBar(),this.renderDesktopIcons(),this.syncWindows(),this.renderDock(),this.renderOverlays()}formatMenuClock(){const t=new Date,e=["周日","周一","周二","周三","周四","周五","周六"],n=t.getMonth()+1,s=t.getDate(),r=String(t.getHours()).padStart(2,"0"),a=String(t.getMinutes()).padStart(2,"0");return`${n}月${s}日 ${e[t.getDay()]} ${r}:${a}`}updateLiveClocks(){const t=this.menuBarEl.querySelector(".mac-clock-text");t&&(t.textContent=this.formatMenuClock());const e=this.powerOverlayEl.querySelector(".lock-clock-time");if(e){const n=new Date;e.textContent=`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`}}renderMenuBar(){const t=Y.getActiveAppTitle(),e=K.getState().mode==="fullscreen",n=Y.prefs.wifiEnabled;this.menuBarEl.innerHTML=`
      <div class="mac-mb-left">
        <button class="mac-mb-btn apple-btn ${Y.appleMenuOpen?"active":""}" data-mb="apple" title="Apple 菜单">${ia}</button>
        <span class="mac-mb-app">${t}</span>
        <button class="mac-mb-btn" data-mb-act="new">文件</button>
        <button class="mac-mb-btn" data-mb-act="finder">前往</button>
        <button class="mac-mb-btn" data-mb-act="settings">设置</button>
        <button class="mac-mb-btn" data-mb-act="about">关于</button>
      </div>

      <!-- Exact 210px clear safe zone aligned behind the physical 185px camera notch! -->
      <div class="mac-mb-notch-spacer" aria-hidden="true"></div>

      <div class="mac-mb-right">
        ${e?'<button class="mac-mb-exit-fs" data-mb-act="exit-fs">返回三维视图</button>':""}
        <span class="mac-mb-status" title="电池 100%（电源已连接模拟）"><span>100%</span>${n_}</span>
        <button class="mac-mb-btn icon-only" data-mb="control" title="Wi-Fi 6E">${n?Zl:i_}</button>
        <button class="mac-mb-btn icon-only ${Y.spotlightOpen?"active":""}" data-mb="spotlight" title="Spotlight 聚焦搜索 (⌘Space)">${s_}</button>
        <button class="mac-mb-btn icon-only ${Y.controlCenterOpen?"active":""}" data-mb="control" title="控制中心">${r_}</button>
        <button class="mac-mb-btn mac-clock-btn ${Y.notificationCenterOpen?"active":""}" data-mb="notif" title="通知中心">
          <span class="mac-clock-text">${this.formatMenuClock()}</span>
        </button>
      </div>
    `,this.menuBarEl.querySelector('[data-mb="apple"]')?.addEventListener("click",s=>{s.stopPropagation(),Y.toggleOverlay("appleMenu")}),this.menuBarEl.querySelector('[data-mb="spotlight"]')?.addEventListener("click",s=>{s.stopPropagation(),Y.toggleOverlay("spotlight")}),this.menuBarEl.querySelectorAll('[data-mb="control"]').forEach(s=>s.addEventListener("click",r=>{r.stopPropagation(),Y.toggleOverlay("controlCenter")})),this.menuBarEl.querySelector('[data-mb="notif"]')?.addEventListener("click",s=>{s.stopPropagation(),Y.toggleOverlay("notificationCenter")}),this.menuBarEl.querySelector('[data-mb-act="new"]')?.addEventListener("click",()=>{const s=Y.windows.find(a=>a.id===Y.activeWindowId&&!a.minimized),r=s?this.appInstances.get(s.id):null;r?.onNewAction?r.onNewAction():Y.openApp("finder")}),this.menuBarEl.querySelector('[data-mb-act="finder"]')?.addEventListener("click",()=>Y.openApp("finder")),this.menuBarEl.querySelector('[data-mb-act="settings"]')?.addEventListener("click",()=>Y.openApp("settings",{settingsPane:"appearance"})),this.menuBarEl.querySelector('[data-mb-act="about"]')?.addEventListener("click",()=>Y.openApp("settings",{settingsPane:"about"})),this.menuBarEl.querySelector('[data-mb-act="exit-fs"]')?.addEventListener("click",()=>{K.setMode("macos")})}renderDesktopIcons(){const t=Vt.getChildren("desktop");this.desktopIconsEl.innerHTML=t.map(e=>`
      <button class="mac-desk-icon" data-desk-id="${e.id}" title="双击打开 ${e.name}">
        <div class="mac-desk-glyph">${e.type==="folder"?"📁":e.imageDataUrl?"🖼️":"📄"}</div>
        <span class="mac-desk-label">${Wn(e.name)}</span>
      </button>`).join(""),this.desktopIconsEl.querySelectorAll("[data-desk-id]").forEach(e=>{e.addEventListener("dblclick",()=>{const n=Vt.getNode(e.dataset.deskId);n&&(n.type==="folder"?Y.openApp("finder",{folderId:n.id}):Y.openApp("finder",{folderId:"desktop"}))})})}syncWindows(){const t=new Set(Y.windows.map(e=>e.id));for(const[e,n]of this.windowNodes.entries())t.has(e)||(n.remove(),this.windowNodes.delete(e),this.appInstances.get(e)?.dispose?.(),this.appInstances.delete(e));for(const e of Y.windows){let n=this.windowNodes.get(e.id);if(!n){n=document.createElement("div"),n.className="mac-window opening",n.dataset.winId=e.id;const s=document.createElement("div");s.className="mac-win-titlebar",s.innerHTML=`
          <div class="mac-traffic-lights">
            <button class="tl red" data-tl="close" title="关闭"><span>×</span></button>
            <button class="tl yellow" data-tl="min" title="最小化"><span>−</span></button>
            <button class="tl green" data-tl="max" title="全屏/还原"><span>⤢</span></button>
          </div>
          <div class="mac-win-title">${Wn(e.title)}</div>
          <div class="mac-win-spacer"></div>
        `;const r=document.createElement("div");r.className="mac-win-body";const a=this.createAppInstance(e.appId);this.appInstances.set(e.id,a),r.appendChild(a.element);const o=document.createElement("div");o.className="mac-win-resize se",n.append(s,r,o),this.windowsLayerEl.appendChild(n),this.windowNodes.set(e.id,n),requestAnimationFrame(()=>n?.classList.remove("opening")),n.addEventListener("pointerdown",()=>{Y.activeWindowId!==e.id&&Y.focusWindow(e.id)}),s.querySelector('[data-tl="close"]')?.addEventListener("click",c=>{c.stopPropagation(),Y.closeWindow(e.id)}),s.querySelector('[data-tl="min"]')?.addEventListener("click",c=>{c.stopPropagation(),Y.minimizeWindow(e.id)}),s.querySelector('[data-tl="max"]')?.addEventListener("click",c=>{c.stopPropagation(),Y.toggleMaximizeWindow(e.id)}),s.addEventListener("dblclick",c=>{c.target.closest(".mac-traffic-lights")||Y.toggleMaximizeWindow(e.id)}),s.addEventListener("pointerdown",c=>{if(c.button!==0||c.target.closest(".mac-traffic-lights"))return;c.preventDefault(),Y.focusWindow(e.id);const{sx:l,sy:h}=this.getLogicalScale(),d=c.clientX,u=c.clientY,f=e.x,g=e.y,_=p=>{const E=(p.clientX-d)*l,b=(p.clientY-u)*h;Y.moveResizeWindow(e.id,f+E,g+b,e.width,e.height),n.style.left=`${e.x}px`,n.style.top=`${e.y}px`},m=()=>{window.removeEventListener("pointermove",_),window.removeEventListener("pointerup",m)};window.addEventListener("pointermove",_),window.addEventListener("pointerup",m)}),o.addEventListener("pointerdown",c=>{if(c.button!==0)return;c.preventDefault(),c.stopPropagation(),Y.focusWindow(e.id);const{sx:l,sy:h}=this.getLogicalScale(),d=c.clientX,u=c.clientY,f=e.width,g=e.height,_=p=>{const E=(p.clientX-d)*l,b=(p.clientY-u)*h;Y.moveResizeWindow(e.id,e.x,e.y,f+E,g+b),n.style.width=`${e.width}px`,n.style.height=`${e.height}px`},m=()=>{window.removeEventListener("pointermove",_),window.removeEventListener("pointerup",m)};window.addEventListener("pointermove",_),window.addEventListener("pointerup",m)})}n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.width=`${e.width}px`,n.style.height=`${e.height}px`,n.style.zIndex=String(e.zIndex),n.classList.toggle("minimized",e.minimized),n.classList.toggle("active",Y.activeWindowId===e.id&&!e.minimized)}}renderDock(){const t=Y.prefs.dockSize,e=Y.prefs.dockAutoHide,n=new Set(Y.windows.map(a=>a.appId));this.dockWrapEl.classList.toggle("auto-hide",e),this.dockWrapEl.innerHTML=`
      <nav class="mac-dock" style="--dock-size:${t}px" aria-label="程序坞">
        ${na.map(a=>{const o=a.id!=="launchpad"&&n.has(a.id);return`
            <button class="mac-dock-item" data-dock="${a.id}" title="${a.label}">
              <span class="mac-dock-tooltip">${a.label}</span>
              <span class="mac-dock-icon">${a.svg}</span>
              <span class="mac-dock-dot ${o?"on":""}"></span>
            </button>`}).join("")}
        <div class="mac-dock-sep"></div>
        <button class="mac-dock-item" data-dock="trash" title="废纸篓">
          <span class="mac-dock-tooltip">废纸篓 (${Vt.getTrash().length})</span>
          <span class="mac-dock-icon">${e_}</span>
          <span class="mac-dock-dot"></span>
        </button>
      </nav>
    `;const s=this.dockWrapEl.querySelector(".mac-dock"),r=Array.from(s.querySelectorAll(".mac-dock-item"));r.forEach(a=>{a.addEventListener("click",()=>{const o=a.dataset.dock;Xt.playTrackpadClick(),o==="launchpad"?Y.toggleOverlay("launchpad"):o==="trash"?Y.openApp("finder",{folderId:"trash"}):Y.openApp(o)})}),Y.prefs.dockMagnification&&(s.addEventListener("pointermove",a=>{for(const o of r){const c=o.getBoundingClientRect(),l=c.left+c.width/2,h=Math.abs(a.clientX-l),d=Math.max(0,1-h/(c.width*2.4)),u=1+d*d*.42;o.style.transform=`translateY(${-d*10}px) scale(${u.toFixed(3)})`}}),s.addEventListener("pointerleave",()=>{for(const a of r)a.style.transform=""}))}renderOverlays(){if(this.overlayLayerEl.innerHTML="",Y.appleMenuOpen){const t=document.createElement("div");t.className="mac-overlay-panel mac-apple-menu",t.innerHTML=`
        <button data-am="about">关于本机</button>
        <div class="mac-menu-sep"></div>
        <button data-am="settings">系统设置...</button>
        <button data-am="activity">活动监视器（模拟）</button>
        <div class="mac-menu-sep"></div>
        <button data-am="fullscreen">${K.getState().mode==="fullscreen"?"退出全屏系统模式":"进入全屏系统模式"}</button>
        <div class="mac-menu-sep"></div>
        <button data-am="sleep">睡眠（演示）</button>
        <button data-am="restart">重新启动（开机动画）</button>
        <button data-am="lock">锁定屏幕</button>
      `,t.querySelector('[data-am="about"]')?.addEventListener("click",()=>Y.openApp("settings",{settingsPane:"about"})),t.querySelector('[data-am="settings"]')?.addEventListener("click",()=>Y.openApp("settings",{settingsPane:"appearance"})),t.querySelector('[data-am="activity"]')?.addEventListener("click",()=>Y.openApp("activity")),t.querySelector('[data-am="fullscreen"]')?.addEventListener("click",()=>{Y.closeAllOverlays(),K.setMode(K.getState().mode==="fullscreen"?"macos":"fullscreen")}),t.querySelector('[data-am="sleep"]')?.addEventListener("click",()=>{Y.closeAllOverlays(),K.setPowerState("sleeping")}),t.querySelector('[data-am="restart"]')?.addEventListener("click",()=>{Y.closeAllOverlays(),this.triggerBootSequence()}),t.querySelector('[data-am="lock"]')?.addEventListener("click",()=>{Y.closeAllOverlays(),K.setPowerState("locked")}),this.overlayLayerEl.appendChild(t)}if(Y.spotlightOpen){const t=document.createElement("div");t.className="mac-overlay-panel mac-spotlight",t.innerHTML=`
        <div class="spot-input-row">
          <span class="spot-ico">🔍</span>
          <input class="spot-input" type="text" placeholder="聚焦搜索：应用、文稿、备忘录或算式（如 24*1024）..." autocomplete="off" />
        </div>
        <div class="spot-results"></div>
      `;const e=t.querySelector(".spot-input"),n=t.querySelector(".spot-results"),s=r=>{const a=r.trim().toLowerCase(),o=[];if(/^[0-9+\-*/().\s]+$/.test(a)&&/[+\-*/]/.test(a))try{const c=Function(`"use strict"; return (${a});`)();typeof c=="number"&&Number.isFinite(c)&&o.push({icon:"🧮",title:`= ${Number(c.toPrecision(12))}`,sub:"计算器即时结果",run:()=>Y.openApp("calculator")})}catch{}for(const c of na)c.id!=="launchpad"&&(!a||c.label.toLowerCase().includes(a)||c.id.includes(a))&&o.push({icon:"⚡",title:c.label,sub:"应用程序",run:()=>Y.openApp(c.id)});if(a){for(const c of Vt.searchAll(a).slice(0,5))o.push({icon:c.type==="folder"?"📁":"📄",title:c.name,sub:Vt.getPath(c.id),run:()=>Y.openApp("finder",{folderId:c.type==="folder"?c.id:c.parentId??"desktop"})});for(const c of Y.notes.filter(l=>l.title.toLowerCase().includes(a)).slice(0,3))o.push({icon:"📝",title:c.title,sub:"备忘录",run:()=>Y.openApp("notes")})}n.innerHTML=o.slice(0,8).map((c,l)=>`
          <button class="spot-row ${l===0?"first":""}" data-sidx="${l}">
            <span class="spot-row-ico">${c.icon}</span>
            <span class="spot-row-title">${Wn(c.title)}</span>
            <span class="spot-row-sub">${Wn(c.sub)}</span>
          </button>`).join(""),n.querySelectorAll("[data-sidx]").forEach(c=>{c.addEventListener("click",()=>{o[Number(c.dataset.sidx)].run(),Xt.playTrackpadClick()})}),e.onkeydown=c=>{c.key==="Enter"&&o[0]&&(c.preventDefault(),o[0].run())}};e.addEventListener("input",()=>s(e.value)),s(""),this.overlayLayerEl.appendChild(t),setTimeout(()=>e.focus(),10)}if(Y.controlCenterOpen){const t=K.getState(),e=Y.prefs,n=document.createElement("div");n.className="mac-overlay-panel mac-control-center",n.innerHTML=`
        <div class="cc-grid">
          <button class="cc-tile ${e.wifiEnabled?"on":""}" data-cc="wifi">
            <span class="cc-ico">${Zl}</span>
            <div><strong>Wi-Fi 6E</strong><small>${e.wifiEnabled?"Studio-5G":"已关闭"}</small></div>
          </button>
          <button class="cc-tile ${e.bluetoothEnabled?"on":""}" data-cc="bt">
            <span class="cc-ico">ᛒ</span>
            <div><strong>蓝牙 5.3</strong><small>${e.bluetoothEnabled?"已开启":"已关闭"}</small></div>
          </button>
          <button class="cc-tile ${e.focusMode?"on":""}" data-cc="focus">
            <span class="cc-ico">🌙</span>
            <div><strong>专注模式</strong><small>${e.focusMode?"勿扰中":"关闭"}</small></div>
          </button>
          <button class="cc-tile ${e.appearance==="dark"?"on":""}" data-cc="theme">
            <span class="cc-ico">${e.appearance==="dark"?"🌒":"☀️"}</span>
            <div><strong>外观</strong><small>${e.appearance==="dark"?"深色模式":"浅色模式"}</small></div>
          </button>
        </div>

        <div class="cc-slider-card">
          <div class="cc-slider-head"><span>显示器亮度</span><span>${Math.round(t.screenBrightness*100)}%</span></div>
          <input type="range" min="15" max="100" value="${Math.round(t.screenBrightness*100)}" data-cc-r="bright" />
        </div>

        <div class="cc-slider-card">
          <div class="cc-slider-head"><span>键盘背光（三维联动）</span><span>${Math.round(t.keyboardBacklight*100)}%</span></div>
          <input type="range" min="0" max="100" value="${Math.round(t.keyboardBacklight*100)}" data-cc-r="kb" />
        </div>

        <div class="cc-slider-card">
          <div class="cc-slider-head"><span>声音输出</span><span>${t.muted?"静音":`${Math.round(t.volume*100)}%`}</span></div>
          <input type="range" min="0" max="100" value="${t.muted?0:Math.round(t.volume*100)}" data-cc-r="vol" />
        </div>
      `,n.querySelector('[data-cc="wifi"]')?.addEventListener("click",()=>Y.setPrefs({wifiEnabled:!e.wifiEnabled})),n.querySelector('[data-cc="bt"]')?.addEventListener("click",()=>Y.setPrefs({bluetoothEnabled:!e.bluetoothEnabled})),n.querySelector('[data-cc="focus"]')?.addEventListener("click",()=>Y.setPrefs({focusMode:!e.focusMode})),n.querySelector('[data-cc="theme"]')?.addEventListener("click",()=>Y.setAppearance(e.appearance==="dark"?"light":"dark")),n.querySelector('[data-cc-r="bright"]')?.addEventListener("input",s=>K.setScreenBrightness(Number(s.target.value)/100)),n.querySelector('[data-cc-r="kb"]')?.addEventListener("input",s=>K.setKeyboardBacklight(Number(s.target.value)/100)),n.querySelector('[data-cc-r="vol"]')?.addEventListener("input",s=>K.setVolume(Number(s.target.value)/100)),this.overlayLayerEl.appendChild(n)}if(Y.notificationCenterOpen){const t=new Date,e=document.createElement("div");e.className="mac-overlay-panel mac-notif-center",e.innerHTML=`
        <div class="nc-widget-cal">
          <div class="nc-cal-month">${t.getMonth()+1} 月 · ${t.getFullYear()}</div>
          <div class="nc-cal-day">${t.getDate()}</div>
          <div class="nc-cal-sub">MacBook Pro 16" · M4 Pro</div>
        </div>
        <div class="nc-section-title">通知中心</div>
        ${Y.notifications.length===0?'<div class="nc-empty">暂无未读通知</div>':Y.notifications.map(n=>`
              <div class="nc-card">
                <div class="nc-card-top">
                  <strong>${Wn(n.app)}</strong>
                  <span>${Wn(n.time)}</span>
                  <button class="nc-dismiss" data-dismiss="${n.id}" title="关闭">×</button>
                </div>
                <div class="nc-card-title">${Wn(n.title)}</div>
                <div class="nc-card-body">${Wn(n.body)}</div>
              </div>`).join("")}
      `,e.querySelectorAll("[data-dismiss]").forEach(n=>n.addEventListener("click",()=>Y.dismissNotification(n.dataset.dismiss))),this.overlayLayerEl.appendChild(e)}if(Y.launchpadOpen){const t=document.createElement("div");t.className="mac-overlay-panel mac-launchpad",t.innerHTML=`
        <input class="lp-search" type="search" placeholder="搜索应用程序" />
        <div class="lp-grid">
          ${na.filter(n=>n.id!=="launchpad").map(n=>`
            <button class="lp-item" data-lp="${n.id}">
              <span class="lp-icon">${n.svg}</span>
              <span class="lp-label">${n.label}</span>
            </button>`).join("")}
        </div>
      `;const e=t.querySelector(".lp-search");e.addEventListener("input",()=>{const n=e.value.trim().toLowerCase();t.querySelectorAll(".lp-item").forEach(s=>{const r=!n||s.textContent.toLowerCase().includes(n)||s.dataset.lp.includes(n);s.style.display=r?"":"none"})}),t.querySelectorAll(".lp-item").forEach(n=>n.addEventListener("click",()=>{Y.openApp(n.dataset.lp),Xt.playTrackpadClick()})),t.addEventListener("click",n=>{n.target===t&&Y.closeAllOverlays()}),this.overlayLayerEl.appendChild(t)}}renderPowerOverlay(){const t=K.getState().powerState;if(t==="desktop"){this.powerOverlayEl.classList.add("hidden"),this.powerOverlayEl.innerHTML="";return}if(this.powerOverlayEl.classList.remove("hidden"),t==="off"||t==="sleeping"){this.powerOverlayEl.style.backgroundImage="",this.powerOverlayEl.className="mac-power-overlay dark-sleep",this.powerOverlayEl.innerHTML=`
        <div class="sleep-hint">
          <div class="sleep-logo">${ia}</div>
          <p>${t==="sleeping"?"模拟休眠中 · 轻点屏幕、Touch ID 或打开上盖以唤醒":"已关机 · 轻点 Touch ID 或此处开机演示"}</p>
        </div>
      `,this.powerOverlayEl.onclick=()=>{t==="off"?this.triggerBootSequence():(K.setPowerState("locked"),Xt.playSystemAlert())};return}if(t==="booting"){this.powerOverlayEl.style.backgroundImage="",this.powerOverlayEl.className="mac-power-overlay booting",this.powerOverlayEl.onclick=null,this.powerOverlayEl.innerHTML=`
        <div class="boot-apple">${ia}</div>
        <div class="boot-bar"><div class="boot-bar-fill"></div></div>
        <div class="boot-sub">macOS Sequoia · 模拟开机演示</div>
      `;return}const e=new Date,n=String(e.getHours()).padStart(2,"0"),s=String(e.getMinutes()).padStart(2,"0"),r=e.toLocaleDateString("zh-CN",{month:"long",day:"numeric",weekday:"long"});this.powerOverlayEl.className="mac-power-overlay lock-screen",this.powerOverlayEl.onclick=null,this.powerOverlayEl.style.backgroundImage=`url("${ki(Y.prefs.wallpaper)}")`,this.powerOverlayEl.innerHTML=`
      <div class="lock-top">
        <div class="lock-clock-date">${r}</div>
        <div class="lock-clock-time">${n}:${s}</div>
      </div>
      <div class="lock-user">
        <div class="lock-avatar">M4</div>
        <div class="lock-name">M4 Pro 创作者</div>
        <button class="lock-unlock-btn" data-lock="unlock">轻触 Touch ID 或点击进入桌面</button>
        <div class="lock-actions">
          <button data-lock="sleep">睡眠</button>
          <button data-lock="restart">重新启动</button>
        </div>
      </div>
    `,this.powerOverlayEl.querySelector('[data-lock="unlock"]')?.addEventListener("click",()=>{K.setPowerState("desktop"),Xt.playSystemAlert()}),this.powerOverlayEl.querySelector('[data-lock="sleep"]')?.addEventListener("click",()=>{K.setPowerState("sleeping")}),this.powerOverlayEl.querySelector('[data-lock="restart"]')?.addEventListener("click",()=>{this.triggerBootSequence()})}showContextMenu(t,e){const{sx:n,sy:s,rect:r}=this.getLogicalScale(),a=Math.min(I.MACOS_LOGICAL_W-210,Math.max(12,(t-r.left)*n)),o=Math.min(I.MACOS_LOGICAL_H-220,Math.max(44,(e-r.top)*s));this.contextMenuEl.style.left=`${a}px`,this.contextMenuEl.style.top=`${o}px`,this.contextMenuEl.classList.remove("hidden"),this.contextMenuEl.innerHTML=`
      <button data-cm="new-folder">新建文件夹</button>
      <button data-cm="new-file">新建文本文稿</button>
      <div class="mac-menu-sep"></div>
      <button data-cm="wallpaper">更改墙纸...</button>
      <button data-cm="next-wp">切换下一张壁纸</button>
      <div class="mac-menu-sep"></div>
      <button data-cm="about">关于本机</button>
      <button data-cm="lock">锁定屏幕</button>
    `,this.contextMenuEl.querySelector('[data-cm="new-folder"]')?.addEventListener("click",()=>{Vt.createFolder("desktop","新建文件夹"),this.hideContextMenu()}),this.contextMenuEl.querySelector('[data-cm="new-file"]')?.addEventListener("click",()=>{Vt.createFile("desktop","桌面笔记.txt",`通过桌面右键菜单新建的虚拟文稿。
`),this.hideContextMenu()}),this.contextMenuEl.querySelector('[data-cm="wallpaper"]')?.addEventListener("click",()=>{Y.openApp("settings",{settingsPane:"wallpaper"}),this.hideContextMenu()}),this.contextMenuEl.querySelector('[data-cm="next-wp"]')?.addEventListener("click",()=>{const c=Vi.findIndex(l=>l.id===Y.prefs.wallpaper);Y.setWallpaper(Vi[(c+1)%Vi.length].id),this.hideContextMenu()}),this.contextMenuEl.querySelector('[data-cm="about"]')?.addEventListener("click",()=>{Y.openApp("settings",{settingsPane:"about"}),this.hideContextMenu()}),this.contextMenuEl.querySelector('[data-cm="lock"]')?.addEventListener("click",()=>{K.setPowerState("locked"),this.hideContextMenu()})}hideContextMenu(){this.contextMenuEl.classList.add("hidden")}dispose(){window.clearInterval(this.clockTimer),window.clearTimeout(this.bootTimer),this.appInstances.forEach(t=>t.dispose?.())}}function Wn(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}class o_{constructor(t,e,n){this.uiRoot=t,this.hotspotOverlay=e,this.handlers=n,window.innerWidth<1120&&K.setConfigPanelOpen(!1),this.hotspotCardEl=document.createElement("div"),this.hotspotCardEl.className="hotspot-card hidden",this.hotspotOverlay.appendChild(this.hotspotCardEl);for(const s of ur){const r=document.createElement("button");r.className="hotspot-pin hidden",r.dataset.hsId=s.id,r.innerHTML=`<span class="hotspot-dot"></span><span class="hotspot-tag">${s.title}</span>`,r.addEventListener("click",a=>{a.stopPropagation();const o=K.getState().activeHotspotId===s.id;K.setActiveHotspot(o?null:s.id),o||this.handlers.onSelectCameraPreset(s.cameraPreset),Xt.playTrackpadClick()}),this.hotspotOverlay.appendChild(r),this.hotspotNodes.set(s.id,r)}this.render(),K.subscribe((s,r)=>{if(r.size===1&&r.has("lidAngle")){this.updateLidAngleDisplay();return}this.render(),this.updateHotspotCard()})}hotspotNodes=new Map;hotspotCardEl;updateLidAngleDisplay(){const t=K.getState(),e=this.uiRoot.querySelector('[data-live="lid-deg"]');e&&(e.textContent=`${Math.round(t.lidAngle)}°`);const n=this.uiRoot.querySelector('[data-input="lid-slider"]');n&&document.activeElement!==n&&(n.value=String(Math.round(t.targetLidAngle)))}updateHotspotProjections(t){const e=new Set,n=K.getState().activeHotspotId;for(const s of t){const r=this.hotspotNodes.get(s.id);r&&(s.visible?(e.add(s.id),r.classList.remove("hidden"),r.classList.toggle("active",n===s.id),r.style.transform=`translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0)`):r.classList.add("hidden"))}for(const[s,r]of this.hotspotNodes.entries())e.has(s)||r.classList.add("hidden")}updateHotspotCard(){const t=K.getState(),e=t.showHotspots?ur.find(n=>n.id===t.activeHotspotId):void 0;if(!e||t.mode!=="showcase"){this.hotspotCardEl.classList.add("hidden");return}this.hotspotCardEl.classList.remove("hidden"),this.hotspotCardEl.innerHTML=`
      <div class="hs-card-top">
        <div>
          <div class="hs-card-title">${e.title}</div>
          <div class="hs-card-sub">${e.subtitle}</div>
        </div>
        <button class="hs-card-close" data-hs-close title="关闭">×</button>
      </div>
      <p class="hs-card-desc">${e.description}</p>
    `,this.hotspotCardEl.querySelector("[data-hs-close]")?.addEventListener("click",()=>{K.setActiveHotspot(null)})}render(){const t=K.getState(),e=Es[t.config.finish],n=Ul.find(s=>s.value===t.config.displayGlass);if(t.mode==="fullscreen"){this.uiRoot.innerHTML="";return}if(t.mode==="macos"){this.uiRoot.innerHTML=`
        <div class="macos-mode-bar">
          <button class="pill-btn primary" data-act="mode-showcase">← 返回产品展示</button>
          <span class="mode-bar-sep"></span>
          <span class="mode-bar-label">macOS 交互模式 · 可直接点按屏幕、使用实体键盘或三维触控板</span>
          <span class="mode-bar-sep"></span>
          <button class="pill-btn" data-act="mode-fullscreen">⛶ 全屏系统</button>
          <button class="pill-btn" data-act="touch-id">🔒 锁屏/唤醒</button>
        </div>
      `,this.uiRoot.querySelector('[data-act="mode-showcase"]')?.addEventListener("click",()=>{K.setMode("showcase"),Xt.playTrackpadClick()}),this.uiRoot.querySelector('[data-act="mode-fullscreen"]')?.addEventListener("click",()=>{K.setMode("fullscreen"),Xt.playTrackpadClick()}),this.uiRoot.querySelector('[data-act="touch-id"]')?.addEventListener("click",()=>{this.handlers.onTouchIdAction()});return}if(t.hudImmersive){this.uiRoot.innerHTML=`
        <button class="immersive-restore-btn" data-act="exit-immersive">显示控制面板</button>
      `,this.uiRoot.querySelector('[data-act="exit-immersive"]')?.addEventListener("click",()=>{K.setHudImmersive(!1)});return}this.uiRoot.innerHTML=`
      ${t.storageWarning?'<div class="storage-banner">本地存储当前不可用，配置与模拟系统更改将在本次会话内生效但无法持久化保存。</div>':""}

      <!-- Top Left Brand & Product Hero Title -->
      <header class="hero-brand">
        <div class="brand-mark">MAC//PRO <span class="brand-dot">·</span> 性能之境</div>
        <h1 class="hero-title">${ge.productName}</h1>
        <div class="hero-model">${ge.modelLine}</div>
        <p class="hero-tagline">14 核中央处理器 · 20 核图形处理器 · 16.2 英寸 Liquid Retina XDR · 3× Thunderbolt 5</p>
        <div class="hero-summary-pill">
          <span class="swatch-mini" style="background:${e.swatch}; border-color:${e.ring};"></span>
          <span>${e.name}</span>
          <span class="dot">·</span>
          <span>${t.config.memoryGB}GB</span>
          <span class="dot">·</span>
          <span>${ji(t.config.storageGB)}</span>
          <span class="dot">·</span>
          <span>${n.value==="nano-texture"?"纳米纹理":"标准玻璃"}</span>
        </div>
      </header>

      <!-- Top Center / Right Mode & Utility Controls -->
      <div class="top-actions">
        <div class="mode-switch-group">
          <button class="pill-btn active" data-act="mode-showcase">产品展示</button>
          <button class="pill-btn accent" data-act="mode-macos">使用 macOS</button>
          <button class="pill-btn" data-act="mode-fullscreen">全屏系统</button>
        </div>
        <div class="util-group">
          <button class="icon-pill ${t.showHotspots?"active":""}" data-act="toggle-hotspots" title="产品结构热点">热点</button>
          <button class="icon-pill ${t.autoRotate?"active":""}" data-act="toggle-rotate" title="自动转台展示">旋转</button>
          <button class="icon-pill ${t.muted?"":"active"}" data-act="toggle-mute" title="音效开关">${t.muted?"静音":"音效"}</button>
          <button class="icon-pill" data-act="enter-immersive" title="隐藏全部控制面板">纯净</button>
          <button class="icon-pill ${t.configPanelOpen?"active":""}" data-act="toggle-drawer" title="展开/收起配置与光影面板">配置</button>
        </div>
      </div>

      <!-- Right Floating Glass Configurator & Studio Controls -->
      <aside class="config-drawer ${t.configPanelOpen?"open":"collapsed"}" aria-label="产品配置与展示控制">
        <div class="drawer-scroll">
          <!-- Section 1: Finish & Hardware Config -->
          <section class="panel-sec">
            <div class="sec-head">
              <span>外观配色</span>
              <span class="sec-val">${e.name}</span>
            </div>
            <div class="finish-row">
              {FINISHES}
            </div>
          </section>

          <section class="panel-sec">
            <div class="sec-head">
              <span>屏幕开合角度</span>
              <span class="sec-val" data-live="lid-deg">${Math.round(t.lidAngle)}°</span>
            </div>
            <input
              class="studio-range"
              type="range"
              min="0"
              max="135"
              step="1"
              value="${Math.round(t.targetLidAngle)}"
              data-input="lid-slider"
              aria-label="屏幕开合角度"
            />
            <div class="quick-4">
              <button class="mini-btn ${Math.round(t.targetLidAngle)===0?"active":""}" data-lid="0">闭合 0°</button>
              <button class="mini-btn ${Math.round(t.targetLidAngle)===45?"active":""}" data-lid="45">半开 45°</button>
              <button class="mini-btn ${Math.round(t.targetLidAngle)===108?"active":""}" data-lid="108">办公 108°</button>
              <button class="mini-btn ${Math.round(t.targetLidAngle)===135?"active":""}" data-lid="135">最大 ~135°</button>
            </div>
            <div class="sec-hint">可上下拖动三维屏幕上盖边缘连续开合（135° 为展示近似角）</div>
            <div class="quick-3" style="margin-top:8px;">
              <button class="mini-btn" data-power="boot">开机演示</button>
              <button class="mini-btn" data-power="lock">锁屏</button>
              <button class="mini-btn" data-power="sleep">休眠</button>
            </div>
          </section>

          <section class="panel-sec">
            <div class="sec-head">
              <span>摄影棚光照</span>
              <span class="sec-val">${lr[t.studio].label}</span>
            </div>
            <div class="quick-2">
              ${Object.keys(lr).map(s=>`
                <button class="mini-btn ${t.studio===s?"active":""}" data-studio="${s}">${lr[s].label}</button>`).join("")}
            </div>

            <div class="slider-pair">
              <div class="sec-head" style="margin-top:10px;">
                <span>屏幕亮度</span>
                <span class="sec-val">${Math.round(t.screenBrightness*100)}%</span>
              </div>
              <input class="studio-range" type="range" min="15" max="100" value="${Math.round(t.screenBrightness*100)}" data-input="screen-bright" />

              <div class="sec-head" style="margin-top:8px;">
                <span>键盘白色背光</span>
                <span class="sec-val">${Math.round(t.keyboardBacklight*100)}%</span>
              </div>
              <input class="studio-range" type="range" min="0" max="100" value="${Math.round(t.keyboardBacklight*100)}" data-input="kb-bright" />
            </div>
          </section>

          <section class="panel-sec">
            <div class="sec-head">
              <span>M4 Pro 官方配置</span>
              <span class="sec-val">14核 CPU · 20核 GPU</span>
            </div>

            <div class="sub-label">统一内存（273GB/s 带宽）</div>
            <div class="quick-2">
              ${a0.map(s=>`
                <button class="mini-btn ${t.config.memoryGB===s.value?"active":""}" data-mem="${s.value}">${s.value}GB</button>`).join("")}
            </div>

            <div class="sub-label">固态硬盘容量</div>
            <div class="quick-4">
              ${o0.map(s=>`
                <button class="mini-btn ${t.config.storageGB===s.value?"active":""}" data-ssd="${s.value}">${ji(s.value)}</button>`).join("")}
            </div>

            <div class="sub-label">显示屏玻璃</div>
            <div class="quick-2">
              ${Ul.map(s=>`
                <button class="mini-btn ${t.config.displayGlass===s.value?"active":""}" data-glass="${s.value}">${s.value==="nano-texture"?"纳米纹理":"标准玻璃"}</button>`).join("")}
            </div>
            <div class="sec-hint">${n.note} · 配置更改实时同步至「关于本机」</div>
          </section>

          <section class="panel-sec">
            <div class="sec-head">
              <span>画质与数据管理</span>
              <span class="sec-val">${t.quality==="high"?"高保真":"均衡"}</span>
            </div>
            <div class="quick-2">
              <button class="mini-btn ${t.quality==="high"?"active":""}" data-quality="high">高保真画质</button>
              <button class="mini-btn ${t.quality==="balanced"?"active":""}" data-quality="balanced">均衡性能</button>
            </div>
            <div class="reset-stack">
              <button class="link-btn" data-reset="showcase">恢复产品展示默认设置</button>
              <button class="link-btn" data-reset="macos-prefs">恢复模拟系统默认偏好</button>
              <button class="link-btn danger" data-reset="user-data">清除模拟系统用户数据…</button>
            </div>
          </section>
        </div>
      </aside>

      <!-- Bottom Camera Viewpoints Bar -->
      <nav class="camera-bar" aria-label="快捷观察视角">
        <div class="camera-bar-scroll">
          ${ja.map(s=>`
            <button class="cam-pill ${t.activeCameraPreset===s.id?"active":""}" data-cam="${s.id}">${s.label}</button>`).join("")}
          <button class="cam-pill reset" data-cam="hero" title="复位至经典视角">↺ 复位</button>
        </div>
      </nav>
    `.replace("{FINISHES}",["space-black","silver"].map(s=>{const r=Es[s];return`
            <button class="finish-chip ${t.config.finish===s?"active":""}" data-finish="${s}">
              <span class="finish-swatch" style="background:${r.swatch}; border-color:${r.ring};"></span>
              <span>${r.name}</span>
            </button>`}).join("")),this.bindEvents()}bindEvents(){this.uiRoot.querySelector('[data-act="mode-macos"]')?.addEventListener("click",()=>{K.setMode("macos"),Xt.playTrackpadClick()}),this.uiRoot.querySelector('[data-act="mode-fullscreen"]')?.addEventListener("click",()=>{K.setMode("fullscreen"),Xt.playTrackpadClick()}),this.uiRoot.querySelector('[data-act="toggle-hotspots"]')?.addEventListener("click",()=>{K.setShowHotspots(!K.getState().showHotspots),Xt.playTrackpadClick()}),this.uiRoot.querySelector('[data-act="toggle-rotate"]')?.addEventListener("click",()=>{K.setAutoRotate(!K.getState().autoRotate),Xt.playTrackpadClick()}),this.uiRoot.querySelector('[data-act="toggle-mute"]')?.addEventListener("click",()=>{K.setMuted(!K.getState().muted)}),this.uiRoot.querySelector('[data-act="enter-immersive"]')?.addEventListener("click",()=>{K.setHudImmersive(!0)}),this.uiRoot.querySelector('[data-act="toggle-drawer"]')?.addEventListener("click",()=>{K.setConfigPanelOpen(!K.getState().configPanelOpen)}),this.uiRoot.querySelectorAll("[data-finish]").forEach(t=>{t.addEventListener("click",()=>{K.setConfig({finish:t.dataset.finish}),Xt.playTrackpadClick()})}),this.uiRoot.querySelector('[data-input="lid-slider"]')?.addEventListener("input",t=>{K.setTargetLidAngle(Number(t.target.value))}),this.uiRoot.querySelectorAll("[data-lid]").forEach(t=>{t.addEventListener("click",()=>{K.setTargetLidAngle(Number(t.dataset.lid)),Xt.playTrackpadClick()})}),this.uiRoot.querySelector('[data-power="boot"]')?.addEventListener("click",()=>{K.getState().targetLidAngle<35&&K.setTargetLidAngle(108),this.handlers.onTriggerBoot()}),this.uiRoot.querySelector('[data-power="lock"]')?.addEventListener("click",()=>{K.getState().targetLidAngle<35&&K.setTargetLidAngle(108),K.setPowerState("locked"),Xt.playTrackpadClick()}),this.uiRoot.querySelector('[data-power="sleep"]')?.addEventListener("click",()=>{K.setPowerState("sleeping"),Xt.playTrackpadClick()}),this.uiRoot.querySelectorAll("[data-studio]").forEach(t=>{t.addEventListener("click",()=>{K.setStudio(t.dataset.studio),Xt.playTrackpadClick()})}),this.uiRoot.querySelector('[data-input="screen-bright"]')?.addEventListener("input",t=>{K.setScreenBrightness(Number(t.target.value)/100)}),this.uiRoot.querySelector('[data-input="kb-bright"]')?.addEventListener("input",t=>{K.setKeyboardBacklight(Number(t.target.value)/100)}),this.uiRoot.querySelectorAll("[data-mem]").forEach(t=>{t.addEventListener("click",()=>{K.setConfig({memoryGB:Number(t.dataset.mem)}),Xt.playTrackpadClick()})}),this.uiRoot.querySelectorAll("[data-ssd]").forEach(t=>{t.addEventListener("click",()=>{K.setConfig({storageGB:Number(t.dataset.ssd)}),Xt.playTrackpadClick()})}),this.uiRoot.querySelectorAll("[data-glass]").forEach(t=>{t.addEventListener("click",()=>{K.setConfig({displayGlass:t.dataset.glass}),Xt.playTrackpadClick()})}),this.uiRoot.querySelectorAll("[data-quality]").forEach(t=>{t.addEventListener("click",()=>{K.setQuality(t.dataset.quality)})}),this.uiRoot.querySelector('[data-reset="showcase"]')?.addEventListener("click",()=>{K.resetShowcaseDefaults(),this.handlers.onSelectCameraPreset("hero"),Xt.playSystemAlert()}),this.uiRoot.querySelector('[data-reset="macos-prefs"]')?.addEventListener("click",()=>{Y.resetSystemPreferences(),Xt.playSystemAlert()}),this.uiRoot.querySelector('[data-reset="user-data"]')?.addEventListener("click",()=>{window.confirm(`确定要清除本项目模拟系统中的所有虚拟文件、自建备忘录与导入图片吗？
（仅清除 MAC//PRO 专属命名空间数据，不影响其他网站数据）`)&&(Y.clearSimulatedUserData(),Xt.playSystemAlert())}),this.uiRoot.querySelectorAll("[data-cam]").forEach(t=>{t.addEventListener("click",()=>{this.handlers.onSelectCameraPreset(t.dataset.cam),Xt.playTrackpadClick()})})}}function l_(){try{const i=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(i.getContext("webgl2")||i.getContext("webgl")))}catch{return!1}}function sa(i,t){const e=document.getElementById("fatal-error");e&&(e.classList.remove("hidden"),e.innerHTML=`
    <div class="fatal-card">
      <div class="fatal-kicker">MAC//PRO · 性能之境</div>
      <h2>${i}</h2>
      <p>${t}</p>
      <button onclick="location.reload()">重新加载页面</button>
    </div>
  `)}function jl(){const i=document.getElementById("stage-container"),t=document.getElementById("webgl-layer"),e=document.getElementById("css3d-layer"),n=document.getElementById("hotspot-overlay"),s=document.getElementById("macos-fullscreen-host"),r=document.getElementById("ui-overlay");if(!i||!t||!e||!n||!s||!r){sa("页面容器初始化异常","未能找到完整的展示画布容器节点，请重新加载。");return}if(!l_()){sa("当前浏览器环境不支持 WebGL 三维渲染","请确认浏览器已启用硬件加速与 WebGL，或使用最新版 Safari、Chrome、Edge 打开本页面。");return}try{const a=new a_,o=new V0(i,t,e,a.element,{onMove:(f,g)=>a.moveTrackpadCursor(f,g),onClick:(f,g)=>a.clickTrackpadCursor(f,g),onWheel:f=>a.scrollTrackpadCursor(f),onLeave:()=>a.hideTrackpadCursor(),onTouchIdClick:()=>{o.model.keyboard.pulseKey("TouchID"),a.handleTouchIdPress()},onScreenTap:()=>{K.setMode("macos"),Xt.playTrackpadClick()}}),c=new o_(r,n,{onSelectCameraPreset:f=>o.cameraCtrl.goToPreset(f),onTriggerBoot:()=>a.triggerBootSequence(),onTouchIdAction:()=>{o.model.keyboard.pulseKey("TouchID"),a.handleTouchIdPress()}});o.setHotspotProjector(f=>c.updateHotspotProjections(f));const l=document.createElement("div");l.className="macos-fs-frame";const h=document.createElement("div");h.className="macos-fs-notch",h.innerHTML='<span class="fs-cam-lens"></span>';const d=document.createElement("div");d.className="macos-fs-stage",l.append(d,h),s.appendChild(l);const u=()=>{if(K.getState().mode!=="fullscreen")return;const f=window.innerWidth<720?10:28,g=Math.max(320,window.innerWidth-f*2),_=Math.max(240,window.innerHeight-f*2),m=Math.min(g/I.MACOS_LOGICAL_W,_/I.MACOS_LOGICAL_H);l.style.width=`${Math.round(I.MACOS_LOGICAL_W*m)}px`,l.style.height=`${Math.round(I.MACOS_LOGICAL_H*m)}px`,a.element.style.transform=`scale(${m})`,a.element.style.transformOrigin="top left",h.style.width=`${Math.round(185*m)}px`,h.style.height=`${Math.round(32*m)}px`};K.subscribe((f,g)=>{g.has("mode")&&(f.mode==="fullscreen"?(s.classList.remove("hidden"),d.appendChild(a.element),u()):(s.classList.add("hidden"),a.element.style.transform="",a.element.style.transformOrigin="",o.getCssMountWrapper().appendChild(a.element)))}),window.addEventListener("resize",u),window.addEventListener("keydown",f=>{o.model.keyboard.pressKey(f.code,!0),f.getModifierState&&o.model.keyboard.setCapsLockLed(f.getModifierState("CapsLock")),f.repeat||Xt.playKeyTap((Math.random()-.5)*.8);const g=K.getState().mode,_=g==="fullscreen"||g==="macos"||document.activeElement instanceof HTMLElement&&a.element.contains(document.activeElement);f.code==="F1"?K.setScreenBrightness(K.getState().screenBrightness-.08):f.code==="F2"?K.setScreenBrightness(K.getState().screenBrightness+.08):f.code==="F10"?K.setMuted(!K.getState().muted):f.code==="F11"?K.setVolume(K.getState().volume-.1):f.code==="F12"&&K.setVolume(K.getState().volume+.1),_&&a.handleKeyDown(f)}),window.addEventListener("keyup",f=>{o.model.keyboard.pressKey(f.code,!1),f.getModifierState&&o.model.keyboard.setCapsLockLed(f.getModifierState("CapsLock"))}),window.addEventListener("beforeunload",()=>{o.dispose(),a.dispose()})}catch(a){console.error("[MAC//PRO] Fatal initialization error:",a),sa("三维场景初始化失败",a instanceof Error?a.message:"未知渲染错误，请尝试刷新页面或检查浏览器 WebGL 支持。")}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",jl):jl();
