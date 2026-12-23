(()=>{var Q$=2;var p7=1,v5=2,$$=0;var j5=2;var W$=1,Y$=2,K$=3,g7=4;var X$=6,H$=7;var q$=1000;var r5=1016;var G$="srgb",U$="srgb-linear";var V$="srgb";var oJ=35048;class N6{addEventListener(J,Z){if(this._listeners===void 0)this._listeners={};let Q=this._listeners;if(Q[J]===void 0)Q[J]=[];if(Q[J].indexOf(Z)===-1)Q[J].push(Z)}hasEventListener(J,Z){if(this._listeners===void 0)return!1;let Q=this._listeners;return Q[J]!==void 0&&Q[J].indexOf(Z)!==-1}removeEventListener(J,Z){if(this._listeners===void 0)return;let $=this._listeners[J];if($!==void 0){let W=$.indexOf(Z);if(W!==-1)$.splice(W,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let Q=this._listeners[J.type];if(Q!==void 0){J.target=this;let $=Q.slice(0);for(let W=0,Y=$.length;W<Y;W++)$[W].call(this,J);J.target=null}}}var f8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sZ=1234567,k9=Math.PI/180,S9=180/Math.PI;function M5(){let J=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(f8[J&255]+f8[J>>8&255]+f8[J>>16&255]+f8[J>>24&255]+"-"+f8[Z&255]+f8[Z>>8&255]+"-"+f8[Z>>16&15|64]+f8[Z>>24&255]+"-"+f8[Q&63|128]+f8[Q>>8&255]+"-"+f8[Q>>16&255]+f8[Q>>24&255]+f8[$&255]+f8[$>>8&255]+f8[$>>16&255]+f8[$>>24&255]).toLowerCase()}function T8(J,Z,Q){return Math.max(Z,Math.min(Q,J))}function aJ(J,Z){return(J%Z+Z)%Z}function dW(J,Z,Q,$,W){return $+(J-Z)*(W-$)/(Q-Z)}function cW(J,Z,Q){if(J!==Z)return(Q-J)/(Z-J);else return 0}function P9(J,Z,Q){return(1-Q)*J+Q*Z}function nW(J,Z,Q,$){return P9(J,Z,1-Math.exp(-Q*$))}function sW(J,Z=1){return Z-Math.abs(aJ(J,Z*2)-Z)}function iW(J,Z,Q){if(J<=Z)return 0;if(J>=Q)return 1;return J=(J-Z)/(Q-Z),J*J*(3-2*J)}function oW(J,Z,Q){if(J<=Z)return 0;if(J>=Q)return 1;return J=(J-Z)/(Q-Z),J*J*J*(J*(J*6-15)+10)}function aW(J,Z){return J+Math.floor(Math.random()*(Z-J+1))}function rW(J,Z){return J+Math.random()*(Z-J)}function tW(J){return J*(0.5-Math.random())}function eW(J){if(J!==void 0)sZ=J;let Z=sZ+=1831565813;return Z=Math.imul(Z^Z>>>15,Z|1),Z^=Z+Math.imul(Z^Z>>>7,Z|61),((Z^Z>>>14)>>>0)/4294967296}function J4(J){return J*k9}function Z4(J){return J*S9}function Q4(J){return(J&J-1)===0&&J!==0}function $4(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function W4(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function Y4(J,Z,Q,$,W){let{cos:Y,sin:K}=Math,X=Y(Q/2),H=K(Q/2),q=Y((Z+$)/2),G=K((Z+$)/2),V=Y((Z-$)/2),U=K((Z-$)/2),F=Y(($-Z)/2),N=K(($-Z)/2);switch(W){case"XYX":J.set(X*G,H*V,H*U,X*q);break;case"YZY":J.set(H*U,X*G,H*V,X*q);break;case"ZXZ":J.set(H*V,H*U,X*G,X*q);break;case"XZX":J.set(X*G,H*N,H*F,X*q);break;case"YXY":J.set(H*F,X*G,H*N,X*q);break;case"ZYZ":J.set(H*N,H*F,X*G,X*q);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+W)}}function G5(J,Z){switch(Z.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("Invalid component type.")}}function K8(J,Z){switch(Z.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("Invalid component type.")}}var u7={DEG2RAD:k9,RAD2DEG:S9,generateUUID:M5,clamp:T8,euclideanModulo:aJ,mapLinear:dW,inverseLerp:cW,lerp:P9,damp:nW,pingpong:sW,smoothstep:iW,smootherstep:oW,randInt:aW,randFloat:rW,randFloatSpread:tW,seededRandom:eW,degToRad:J4,radToDeg:Z4,isPowerOfTwo:Q4,ceilPowerOfTwo:$4,floorPowerOfTwo:W4,setQuaternionFromProperEuler:Y4,normalize:K8,denormalize:G5};class t{constructor(J=0,Z=0){t.prototype.isVector2=!0,this.x=J,this.y=Z}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Z){return this.x=J,this.y=Z,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Z=this.x,Q=this.y,$=J.elements;return this.x=$[0]*Z+$[3]*Q+$[6],this.y=$[1]*Z+$[4]*Q+$[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let Q=this.dot(J)/Z;return Math.acos(T8(Q,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,Q=this.y-J.y;return Z*Z+Q*Q}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this}rotateAround(J,Z){let Q=Math.cos(Z),$=Math.sin(Z),W=this.x-J.x,Y=this.y-J.y;return this.x=W*Q-Y*$+J.x,this.y=W*$+Y*Q+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class s0{constructor(J,Z,Q,$,W,Y,K,X,H){if(s0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Z,Q,$,W,Y,K,X,H)}set(J,Z,Q,$,W,Y,K,X,H){let q=this.elements;return q[0]=J,q[1]=$,q[2]=K,q[3]=Z,q[4]=W,q[5]=X,q[6]=Q,q[7]=Y,q[8]=H,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Z=this.elements,Q=J.elements;return Z[0]=Q[0],Z[1]=Q[1],Z[2]=Q[2],Z[3]=Q[3],Z[4]=Q[4],Z[5]=Q[5],Z[6]=Q[6],Z[7]=Q[7],Z[8]=Q[8],this}extractBasis(J,Z,Q){return J.setFromMatrix3Column(this,0),Z.setFromMatrix3Column(this,1),Q.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Z=J.elements;return this.set(Z[0],Z[4],Z[8],Z[1],Z[5],Z[9],Z[2],Z[6],Z[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let Q=J.elements,$=Z.elements,W=this.elements,Y=Q[0],K=Q[3],X=Q[6],H=Q[1],q=Q[4],G=Q[7],V=Q[2],U=Q[5],F=Q[8],N=$[0],R=$[3],E=$[6],D=$[1],M=$[4],O=$[7],C=$[2],A=$[5],k=$[8];return W[0]=Y*N+K*D+X*C,W[3]=Y*R+K*M+X*A,W[6]=Y*E+K*O+X*k,W[1]=H*N+q*D+G*C,W[4]=H*R+q*M+G*A,W[7]=H*E+q*O+G*k,W[2]=V*N+U*D+F*C,W[5]=V*R+U*M+F*A,W[8]=V*E+U*O+F*k,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[3]*=J,Z[6]*=J,Z[1]*=J,Z[4]*=J,Z[7]*=J,Z[2]*=J,Z[5]*=J,Z[8]*=J,this}determinant(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],K=J[5],X=J[6],H=J[7],q=J[8];return Z*Y*q-Z*K*H-Q*W*q+Q*K*X+$*W*H-$*Y*X}invert(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],K=J[5],X=J[6],H=J[7],q=J[8],G=q*Y-K*H,V=K*X-q*W,U=H*W-Y*X,F=Z*G+Q*V+$*U;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let N=1/F;return J[0]=G*N,J[1]=($*H-q*Q)*N,J[2]=(K*Q-$*Y)*N,J[3]=V*N,J[4]=(q*Z-$*X)*N,J[5]=($*W-K*Z)*N,J[6]=U*N,J[7]=(Q*X-H*Z)*N,J[8]=(Y*Z-Q*W)*N,this}transpose(){let J,Z=this.elements;return J=Z[1],Z[1]=Z[3],Z[3]=J,J=Z[2],Z[2]=Z[6],Z[6]=J,J=Z[5],Z[5]=Z[7],Z[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Z=this.elements;return J[0]=Z[0],J[1]=Z[3],J[2]=Z[6],J[3]=Z[1],J[4]=Z[4],J[5]=Z[7],J[6]=Z[2],J[7]=Z[5],J[8]=Z[8],this}setUvTransform(J,Z,Q,$,W,Y,K){let X=Math.cos(W),H=Math.sin(W);return this.set(Q*X,Q*H,-Q*(X*Y+H*K)+Y+J,-$*H,$*X,-$*(-H*Y+X*K)+K+Z,0,0,1),this}scale(J,Z){return this.premultiply(UJ.makeScale(J,Z)),this}rotate(J){return this.premultiply(UJ.makeRotation(-J)),this}translate(J,Z){return this.premultiply(UJ.makeTranslation(J,Z)),this}makeTranslation(J,Z){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Z,0,0,1);return this}makeRotation(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,-Q,0,Q,Z,0,0,0,1),this}makeScale(J,Z){return this.set(J,0,0,0,Z,0,0,0,1),this}equals(J){let Z=this.elements,Q=J.elements;for(let $=0;$<9;$++)if(Z[$]!==Q[$])return!1;return!0}fromArray(J,Z=0){for(let Q=0;Q<9;Q++)this.elements[Q]=J[Q+Z];return this}toArray(J=[],Z=0){let Q=this.elements;return J[Z]=Q[0],J[Z+1]=Q[1],J[Z+2]=Q[2],J[Z+3]=Q[3],J[Z+4]=Q[4],J[Z+5]=Q[5],J[Z+6]=Q[6],J[Z+7]=Q[7],J[Z+8]=Q[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var UJ=new s0;function F$(J){for(let Z=J.length-1;Z>=0;--Z)if(J[Z]>=65535)return!0;return!1}function f7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function K4(){let J=f7("canvas");return J.style.display="block",J}var iZ={};function L9(J){if(J in iZ)return;iZ[J]=!0,console.warn(J)}function X4(J,Z,Q){return new Promise(function($,W){function Y(){switch(J.clientWaitSync(Z,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout(Y,Q);break;default:$()}}setTimeout(Y,Q)})}function H4(J){let Z=J.elements;Z[2]=0.5*Z[2]+0.5*Z[3],Z[6]=0.5*Z[6]+0.5*Z[7],Z[10]=0.5*Z[10]+0.5*Z[11],Z[14]=0.5*Z[14]+0.5*Z[15]}function q4(J){let Z=J.elements;if(Z[11]===-1)Z[10]=-Z[10]-1,Z[14]=-Z[14];else Z[10]=-Z[10],Z[14]=-Z[14]+1}var t0={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(J,Z,Q){if(this.enabled===!1||Z===Q||!Z||!Q)return J;if(this.spaces[Z].transfer==="srgb")J.r=S5(J.r),J.g=S5(J.g),J.b=S5(J.b);if(this.spaces[Z].primaries!==this.spaces[Q].primaries)J.applyMatrix3(this.spaces[Z].toXYZ),J.applyMatrix3(this.spaces[Q].fromXYZ);if(this.spaces[Q].transfer==="srgb")J.r=i6(J.r),J.g=i6(J.g),J.b=i6(J.b);return J},fromWorkingColorSpace:function(J,Z){return this.convert(J,this.workingColorSpace,Z)},toWorkingColorSpace:function(J,Z){return this.convert(J,Z,this.workingColorSpace)},getPrimaries:function(J){return this.spaces[J].primaries},getTransfer:function(J){if(J==="")return"linear";return this.spaces[J].transfer},getLuminanceCoefficients:function(J,Z=this.workingColorSpace){return J.fromArray(this.spaces[Z].luminanceCoefficients)},define:function(J){Object.assign(this.spaces,J)},_getMatrix:function(J,Z,Q){return J.copy(this.spaces[Z].toXYZ).multiply(this.spaces[Q].fromXYZ)},_getDrawingBufferColorSpace:function(J){return this.spaces[J].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(J=this.workingColorSpace){return this.spaces[J].workingColorSpaceConfig.unpackColorSpace}};function S5(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function i6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var oZ=[0.64,0.33,0.3,0.6,0.15,0.06],aZ=[0.2126,0.7152,0.0722],rZ=[0.3127,0.329],tZ=new s0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),eZ=new s0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);t0.define({["srgb-linear"]:{primaries:oZ,whitePoint:rZ,transfer:"linear",toXYZ:tZ,fromXYZ:eZ,luminanceCoefficients:aZ,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:oZ,whitePoint:rZ,transfer:"srgb",toXYZ:tZ,fromXYZ:eZ,luminanceCoefficients:aZ,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var w6;class E${static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(w6===void 0)w6=f7("canvas");w6.width=J.width,w6.height=J.height;let Q=w6.getContext("2d");if(J instanceof ImageData)Q.putImageData(J,0,0);else Q.drawImage(J,0,0,J.width,J.height);Z=w6}if(Z.width>2048||Z.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Z.toDataURL("image/jpeg",0.6);else return Z.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Z=f7("canvas");Z.width=J.width,Z.height=J.height;let Q=Z.getContext("2d");Q.drawImage(J,0,0,J.width,J.height);let $=Q.getImageData(0,0,J.width,J.height),W=$.data;for(let Y=0;Y<W.length;Y++)W[Y]=S5(W[Y]/255)*255;return Q.putImageData($,0,0),Z}else if(J.data){let Z=J.data.slice(0);for(let Q=0;Q<Z.length;Q++)if(Z instanceof Uint8Array||Z instanceof Uint8ClampedArray)Z[Q]=Math.floor(S5(Z[Q]/255)*255);else Z[Q]=S5(Z[Q]);return{data:Z,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var G4=0;class rJ{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:G4++}),this.uuid=M5(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Q={uuid:this.uuid,url:""},$=this.data;if($!==null){let W;if(Array.isArray($)){W=[];for(let Y=0,K=$.length;Y<K;Y++)if($[Y].isDataTexture)W.push(VJ($[Y].image));else W.push(VJ($[Y]))}else W=VJ($);Q.url=W}if(!Z)J.images[this.uuid]=Q;return Q}}function VJ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return E$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var U4=0;class x8 extends N6{constructor(J=x8.DEFAULT_IMAGE,Z=x8.DEFAULT_MAPPING,Q=1001,$=1001,W=1006,Y=1008,K=1023,X=1009,H=x8.DEFAULT_ANISOTROPY,q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:U4++}),this.uuid=M5(),this.name="",this.source=new rJ(J),this.mipmaps=[],this.mapping=Z,this.channel=0,this.wrapS=Q,this.wrapT=$,this.magFilter=W,this.minFilter=Y,this.anisotropy=H,this.format=K,this.internalFormat=null,this.type=X,this.offset=new t(0,0),this.repeat=new t(1,1),this.center=new t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new s0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=q,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Q={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Q.userData=this.userData;if(!Z)J.textures[this.uuid]=Q;return Q}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}x8.DEFAULT_IMAGE=null;x8.DEFAULT_MAPPING=300;x8.DEFAULT_ANISOTROPY=1;class H8{constructor(J=0,Z=0,Q=0,$=1){H8.prototype.isVector4=!0,this.x=J,this.y=Z,this.z=Q,this.w=$}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Z,Q,$){return this.x=J,this.y=Z,this.z=Q,this.w=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;case 3:this.w=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this.w=J.w+Z.w,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this.w+=J.w*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this.w=J.w-Z.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Z=this.x,Q=this.y,$=this.z,W=this.w,Y=J.elements;return this.x=Y[0]*Z+Y[4]*Q+Y[8]*$+Y[12]*W,this.y=Y[1]*Z+Y[5]*Q+Y[9]*$+Y[13]*W,this.z=Y[2]*Z+Y[6]*Q+Y[10]*$+Y[14]*W,this.w=Y[3]*Z+Y[7]*Q+Y[11]*$+Y[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Z=Math.sqrt(1-J.w*J.w);if(Z<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Z,this.y=J.y/Z,this.z=J.z/Z;return this}setAxisAngleFromRotationMatrix(J){let Z,Q,$,W,Y=0.01,K=0.1,X=J.elements,H=X[0],q=X[4],G=X[8],V=X[1],U=X[5],F=X[9],N=X[2],R=X[6],E=X[10];if(Math.abs(q-V)<0.01&&Math.abs(G-N)<0.01&&Math.abs(F-R)<0.01){if(Math.abs(q+V)<0.1&&Math.abs(G+N)<0.1&&Math.abs(F+R)<0.1&&Math.abs(H+U+E-3)<0.1)return this.set(1,0,0,0),this;Z=Math.PI;let M=(H+1)/2,O=(U+1)/2,C=(E+1)/2,A=(q+V)/4,k=(G+N)/4,L=(F+R)/4;if(M>O&&M>C)if(M<0.01)Q=0,$=0.707106781,W=0.707106781;else Q=Math.sqrt(M),$=A/Q,W=k/Q;else if(O>C)if(O<0.01)Q=0.707106781,$=0,W=0.707106781;else $=Math.sqrt(O),Q=A/$,W=L/$;else if(C<0.01)Q=0.707106781,$=0.707106781,W=0;else W=Math.sqrt(C),Q=k/W,$=L/W;return this.set(Q,$,W,Z),this}let D=Math.sqrt((R-F)*(R-F)+(G-N)*(G-N)+(V-q)*(V-q));if(Math.abs(D)<0.001)D=1;return this.x=(R-F)/D,this.y=(G-N)/D,this.z=(V-q)/D,this.w=Math.acos((H+U+E-1)/2),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this.w=Z[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this.z=Math.max(J.z,Math.min(Z.z,this.z)),this.w=Math.max(J.w,Math.min(Z.w,this.w)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this.z=Math.max(J,Math.min(Z,this.z)),this.w=Math.max(J,Math.min(Z,this.w)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this.w+=(J.w-this.w)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this.z=J.z+(Z.z-J.z)*Q,this.w=J.w+(Z.w-J.w)*Q,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this.w=J[Z+3],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J[Z+3]=this.w,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this.w=J.getW(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class D$ extends N6{constructor(J=1,Z=1,Q={}){super();this.isRenderTarget=!0,this.width=J,this.height=Z,this.depth=1,this.scissor=new H8(0,0,J,Z),this.scissorTest=!1,this.viewport=new H8(0,0,J,Z);let $={width:J,height:Z,depth:1};Q=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},Q);let W=new x8($,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace);W.flipY=!1,W.generateMipmaps=Q.generateMipmaps,W.internalFormat=Q.internalFormat,this.textures=[];let Y=Q.count;for(let K=0;K<Y;K++)this.textures[K]=W.clone(),this.textures[K].isRenderTargetTexture=!0;this.depthBuffer=Q.depthBuffer,this.stencilBuffer=Q.stencilBuffer,this.resolveDepthBuffer=Q.resolveDepthBuffer,this.resolveStencilBuffer=Q.resolveStencilBuffer,this.depthTexture=Q.depthTexture,this.samples=Q.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}setSize(J,Z,Q=1){if(this.width!==J||this.height!==Z||this.depth!==Q){this.width=J,this.height=Z,this.depth=Q;for(let $=0,W=this.textures.length;$<W;$++)this.textures[$].image.width=J,this.textures[$].image.height=Z,this.textures[$].image.depth=Q;this.dispose()}this.viewport.set(0,0,J,Z),this.scissor.set(0,0,J,Z)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++)this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0;let Z=Object.assign({},J.texture.image);if(this.texture.source=new rJ(Z),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class h8 extends D${constructor(J=1,Z=1,Q={}){super(J,Z,Q);this.isWebGLRenderTarget=!0}}class tJ extends x8{constructor(J=null,Z=1,Q=1,$=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Z,height:Q,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class N$ extends x8{constructor(J=null,Z=1,Q=1,$=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Z,height:Q,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class O6{constructor(J=0,Z=0,Q=0,$=1){this.isQuaternion=!0,this._x=J,this._y=Z,this._z=Q,this._w=$}static slerpFlat(J,Z,Q,$,W,Y,K){let X=Q[$+0],H=Q[$+1],q=Q[$+2],G=Q[$+3],V=W[Y+0],U=W[Y+1],F=W[Y+2],N=W[Y+3];if(K===0){J[Z+0]=X,J[Z+1]=H,J[Z+2]=q,J[Z+3]=G;return}if(K===1){J[Z+0]=V,J[Z+1]=U,J[Z+2]=F,J[Z+3]=N;return}if(G!==N||X!==V||H!==U||q!==F){let R=1-K,E=X*V+H*U+q*F+G*N,D=E>=0?1:-1,M=1-E*E;if(M>Number.EPSILON){let C=Math.sqrt(M),A=Math.atan2(C,E*D);R=Math.sin(R*A)/C,K=Math.sin(K*A)/C}let O=K*D;if(X=X*R+V*O,H=H*R+U*O,q=q*R+F*O,G=G*R+N*O,R===1-K){let C=1/Math.sqrt(X*X+H*H+q*q+G*G);X*=C,H*=C,q*=C,G*=C}}J[Z]=X,J[Z+1]=H,J[Z+2]=q,J[Z+3]=G}static multiplyQuaternionsFlat(J,Z,Q,$,W,Y){let K=Q[$],X=Q[$+1],H=Q[$+2],q=Q[$+3],G=W[Y],V=W[Y+1],U=W[Y+2],F=W[Y+3];return J[Z]=K*F+q*G+X*U-H*V,J[Z+1]=X*F+q*V+H*G-K*U,J[Z+2]=H*F+q*U+K*V-X*G,J[Z+3]=q*F-K*G-X*V-H*U,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Z,Q,$){return this._x=J,this._y=Z,this._z=Q,this._w=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Z=!0){let{_x:Q,_y:$,_z:W,_order:Y}=J,K=Math.cos,X=Math.sin,H=K(Q/2),q=K($/2),G=K(W/2),V=X(Q/2),U=X($/2),F=X(W/2);switch(Y){case"XYZ":this._x=V*q*G+H*U*F,this._y=H*U*G-V*q*F,this._z=H*q*F+V*U*G,this._w=H*q*G-V*U*F;break;case"YXZ":this._x=V*q*G+H*U*F,this._y=H*U*G-V*q*F,this._z=H*q*F-V*U*G,this._w=H*q*G+V*U*F;break;case"ZXY":this._x=V*q*G-H*U*F,this._y=H*U*G+V*q*F,this._z=H*q*F+V*U*G,this._w=H*q*G-V*U*F;break;case"ZYX":this._x=V*q*G-H*U*F,this._y=H*U*G+V*q*F,this._z=H*q*F-V*U*G,this._w=H*q*G+V*U*F;break;case"YZX":this._x=V*q*G+H*U*F,this._y=H*U*G+V*q*F,this._z=H*q*F-V*U*G,this._w=H*q*G-V*U*F;break;case"XZY":this._x=V*q*G-H*U*F,this._y=H*U*G-V*q*F,this._z=H*q*F+V*U*G,this._w=H*q*G+V*U*F;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+Y)}if(Z===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Z){let Q=Z/2,$=Math.sin(Q);return this._x=J.x*$,this._y=J.y*$,this._z=J.z*$,this._w=Math.cos(Q),this._onChangeCallback(),this}setFromRotationMatrix(J){let Z=J.elements,Q=Z[0],$=Z[4],W=Z[8],Y=Z[1],K=Z[5],X=Z[9],H=Z[2],q=Z[6],G=Z[10],V=Q+K+G;if(V>0){let U=0.5/Math.sqrt(V+1);this._w=0.25/U,this._x=(q-X)*U,this._y=(W-H)*U,this._z=(Y-$)*U}else if(Q>K&&Q>G){let U=2*Math.sqrt(1+Q-K-G);this._w=(q-X)/U,this._x=0.25*U,this._y=($+Y)/U,this._z=(W+H)/U}else if(K>G){let U=2*Math.sqrt(1+K-Q-G);this._w=(W-H)/U,this._x=($+Y)/U,this._y=0.25*U,this._z=(X+q)/U}else{let U=2*Math.sqrt(1+G-Q-K);this._w=(Y-$)/U,this._x=(W+H)/U,this._y=(X+q)/U,this._z=0.25*U}return this._onChangeCallback(),this}setFromUnitVectors(J,Z){let Q=J.dot(Z)+1;if(Q<Number.EPSILON)if(Q=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Q;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Q;else this._x=J.y*Z.z-J.z*Z.y,this._y=J.z*Z.x-J.x*Z.z,this._z=J.x*Z.y-J.y*Z.x,this._w=Q;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(T8(this.dot(J),-1,1)))}rotateTowards(J,Z){let Q=this.angleTo(J);if(Q===0)return this;let $=Math.min(1,Z/Q);return this.slerp(J,$),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Z){let{_x:Q,_y:$,_z:W,_w:Y}=J,K=Z._x,X=Z._y,H=Z._z,q=Z._w;return this._x=Q*q+Y*K+$*H-W*X,this._y=$*q+Y*X+W*K-Q*H,this._z=W*q+Y*H+Q*X-$*K,this._w=Y*q-Q*K-$*X-W*H,this._onChangeCallback(),this}slerp(J,Z){if(Z===0)return this;if(Z===1)return this.copy(J);let Q=this._x,$=this._y,W=this._z,Y=this._w,K=Y*J._w+Q*J._x+$*J._y+W*J._z;if(K<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,K=-K;else this.copy(J);if(K>=1)return this._w=Y,this._x=Q,this._y=$,this._z=W,this;let X=1-K*K;if(X<=Number.EPSILON){let U=1-Z;return this._w=U*Y+Z*this._w,this._x=U*Q+Z*this._x,this._y=U*$+Z*this._y,this._z=U*W+Z*this._z,this.normalize(),this}let H=Math.sqrt(X),q=Math.atan2(H,K),G=Math.sin((1-Z)*q)/H,V=Math.sin(Z*q)/H;return this._w=Y*G+this._w*V,this._x=Q*G+this._x*V,this._y=$*G+this._y*V,this._z=W*G+this._z*V,this._onChangeCallback(),this}slerpQuaternions(J,Z,Q){return this.copy(J).slerp(Z,Q)}random(){let J=2*Math.PI*Math.random(),Z=2*Math.PI*Math.random(),Q=Math.random(),$=Math.sqrt(1-Q),W=Math.sqrt(Q);return this.set($*Math.sin(J),$*Math.cos(J),W*Math.sin(Z),W*Math.cos(Z))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Z=0){return this._x=J[Z],this._y=J[Z+1],this._z=J[Z+2],this._w=J[Z+3],this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._w,J}fromBufferAttribute(J,Z){return this._x=J.getX(Z),this._y=J.getY(Z),this._z=J.getZ(Z),this._w=J.getW(Z),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(J=0,Z=0,Q=0){w.prototype.isVector3=!0,this.x=J,this.y=Z,this.z=Q}set(J,Z,Q){if(Q===void 0)Q=this.z;return this.x=J,this.y=Z,this.z=Q,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Z){return this.x=J.x*Z.x,this.y=J.y*Z.y,this.z=J.z*Z.z,this}applyEuler(J){return this.applyQuaternion(JQ.setFromEuler(J))}applyAxisAngle(J,Z){return this.applyQuaternion(JQ.setFromAxisAngle(J,Z))}applyMatrix3(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements;return this.x=W[0]*Z+W[3]*Q+W[6]*$,this.y=W[1]*Z+W[4]*Q+W[7]*$,this.z=W[2]*Z+W[5]*Q+W[8]*$,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements,Y=1/(W[3]*Z+W[7]*Q+W[11]*$+W[15]);return this.x=(W[0]*Z+W[4]*Q+W[8]*$+W[12])*Y,this.y=(W[1]*Z+W[5]*Q+W[9]*$+W[13])*Y,this.z=(W[2]*Z+W[6]*Q+W[10]*$+W[14])*Y,this}applyQuaternion(J){let Z=this.x,Q=this.y,$=this.z,W=J.x,Y=J.y,K=J.z,X=J.w,H=2*(Y*$-K*Q),q=2*(K*Z-W*$),G=2*(W*Q-Y*Z);return this.x=Z+X*H+Y*G-K*q,this.y=Q+X*q+K*H-W*G,this.z=$+X*G+W*q-Y*H,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements;return this.x=W[0]*Z+W[4]*Q+W[8]*$,this.y=W[1]*Z+W[5]*Q+W[9]*$,this.z=W[2]*Z+W[6]*Q+W[10]*$,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this.z=Math.max(J.z,Math.min(Z.z,this.z)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this.z=Math.max(J,Math.min(Z,this.z)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this.z=J.z+(Z.z-J.z)*Q,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Z){let{x:Q,y:$,z:W}=J,Y=Z.x,K=Z.y,X=Z.z;return this.x=$*X-W*K,this.y=W*Y-Q*X,this.z=Q*K-$*Y,this}projectOnVector(J){let Z=J.lengthSq();if(Z===0)return this.set(0,0,0);let Q=J.dot(this)/Z;return this.copy(J).multiplyScalar(Q)}projectOnPlane(J){return FJ.copy(this).projectOnVector(J),this.sub(FJ)}reflect(J){return this.sub(FJ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let Q=this.dot(J)/Z;return Math.acos(T8(Q,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,Q=this.y-J.y,$=this.z-J.z;return Z*Z+Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Z,Q){let $=Math.sin(Z)*J;return this.x=$*Math.sin(Q),this.y=Math.cos(Z)*J,this.z=$*Math.cos(Q),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Z,Q){return this.x=J*Math.sin(Z),this.y=Q,this.z=J*Math.cos(Z),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this}setFromMatrixScale(J){let Z=this.setFromMatrixColumn(J,0).length(),Q=this.setFromMatrixColumn(J,1).length(),$=this.setFromMatrixColumn(J,2).length();return this.x=Z,this.y=Q,this.z=$,this}setFromMatrixColumn(J,Z){return this.fromArray(J.elements,Z*4)}setFromMatrix3Column(J,Z){return this.fromArray(J.elements,Z*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Z=Math.random()*2-1,Q=Math.sqrt(1-Z*Z);return this.x=Q*Math.cos(J),this.y=Z,this.z=Q*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var FJ=new w,JQ=new O6;class t5{constructor(J=new w(1/0,1/0,1/0),Z=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Z}set(J,Z){return this.min.copy(J),this.max.copy(Z),this}setFromArray(J){this.makeEmpty();for(let Z=0,Q=J.length;Z<Q;Z+=3)this.expandByPoint(X5.fromArray(J,Z));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Z=0,Q=J.count;Z<Q;Z++)this.expandByPoint(X5.fromBufferAttribute(J,Z));return this}setFromPoints(J){this.makeEmpty();for(let Z=0,Q=J.length;Z<Q;Z++)this.expandByPoint(J[Z]);return this}setFromCenterAndSize(J,Z){let Q=X5.copy(Z).multiplyScalar(0.5);return this.min.copy(J).sub(Q),this.max.copy(J).add(Q),this}setFromObject(J,Z=!1){return this.makeEmpty(),this.expandByObject(J,Z)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Z=!1){J.updateWorldMatrix(!1,!1);let Q=J.geometry;if(Q!==void 0){let W=Q.getAttribute("position");if(Z===!0&&W!==void 0&&J.isInstancedMesh!==!0)for(let Y=0,K=W.count;Y<K;Y++){if(J.isMesh===!0)J.getVertexPosition(Y,X5);else X5.fromBufferAttribute(W,Y);X5.applyMatrix4(J.matrixWorld),this.expandByPoint(X5)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();Z7.copy(J.boundingBox)}else{if(Q.boundingBox===null)Q.computeBoundingBox();Z7.copy(Q.boundingBox)}Z7.applyMatrix4(J.matrixWorld),this.union(Z7)}}let $=J.children;for(let W=0,Y=$.length;W<Y;W++)this.expandByObject($[W],Z);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Z){return Z.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,X5),X5.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Z,Q;if(J.normal.x>0)Z=J.normal.x*this.min.x,Q=J.normal.x*this.max.x;else Z=J.normal.x*this.max.x,Q=J.normal.x*this.min.x;if(J.normal.y>0)Z+=J.normal.y*this.min.y,Q+=J.normal.y*this.max.y;else Z+=J.normal.y*this.max.y,Q+=J.normal.y*this.min.y;if(J.normal.z>0)Z+=J.normal.z*this.min.z,Q+=J.normal.z*this.max.z;else Z+=J.normal.z*this.max.z,Q+=J.normal.z*this.min.z;return Z<=-J.constant&&Q>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(V9),Q7.subVectors(this.max,V9),I6.subVectors(J.a,V9),T6.subVectors(J.b,V9),S6.subVectors(J.c,V9),d5.subVectors(T6,I6),c5.subVectors(S6,T6),X6.subVectors(I6,S6);let Z=[0,-d5.z,d5.y,0,-c5.z,c5.y,0,-X6.z,X6.y,d5.z,0,-d5.x,c5.z,0,-c5.x,X6.z,0,-X6.x,-d5.y,d5.x,0,-c5.y,c5.x,0,-X6.y,X6.x,0];if(!EJ(Z,I6,T6,S6,Q7))return!1;if(Z=[1,0,0,0,1,0,0,0,1],!EJ(Z,I6,T6,S6,Q7))return!1;return $7.crossVectors(d5,c5),Z=[$7.x,$7.y,$7.z],EJ(Z,I6,T6,S6,Q7)}clampPoint(J,Z){return Z.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,X5).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(X5).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return P5[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),P5[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),P5[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),P5[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),P5[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),P5[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),P5[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),P5[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(P5),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var P5=[new w,new w,new w,new w,new w,new w,new w,new w],X5=new w,Z7=new t5,I6=new w,T6=new w,S6=new w,d5=new w,c5=new w,X6=new w,V9=new w,Q7=new w,$7=new w,H6=new w;function EJ(J,Z,Q,$,W){for(let Y=0,K=J.length-3;Y<=K;Y+=3){H6.fromArray(J,Y);let X=W.x*Math.abs(H6.x)+W.y*Math.abs(H6.y)+W.z*Math.abs(H6.z),H=Z.dot(H6),q=Q.dot(H6),G=$.dot(H6);if(Math.max(-Math.max(H,q,G),Math.min(H,q,G))>X)return!1}return!0}var V4=new t5,F9=new w,DJ=new w;class e5{constructor(J=new w,Z=-1){this.isSphere=!0,this.center=J,this.radius=Z}set(J,Z){return this.center.copy(J),this.radius=Z,this}setFromPoints(J,Z){let Q=this.center;if(Z!==void 0)Q.copy(Z);else V4.setFromPoints(J).getCenter(Q);let $=0;for(let W=0,Y=J.length;W<Y;W++)$=Math.max($,Q.distanceToSquared(J[W]));return this.radius=Math.sqrt($),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Z=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Z*Z}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Z){let Q=this.center.distanceToSquared(J);if(Z.copy(J),Q>this.radius*this.radius)Z.sub(this.center).normalize(),Z.multiplyScalar(this.radius).add(this.center);return Z}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;F9.subVectors(J,this.center);let Z=F9.lengthSq();if(Z>this.radius*this.radius){let Q=Math.sqrt(Z),$=(Q-this.radius)*0.5;this.center.addScaledVector(F9,$/Q),this.radius+=$}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else DJ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(F9.copy(J.center).add(DJ)),this.expandByPoint(F9.copy(J.center).sub(DJ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var A5=new w,NJ=new w,W7=new w,n5=new w,OJ=new w,Y7=new w,RJ=new w;class m7{constructor(J=new w,Z=new w(0,0,-1)){this.origin=J,this.direction=Z}set(J,Z){return this.origin.copy(J),this.direction.copy(Z),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Z){return Z.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,A5)),this}closestPointToPoint(J,Z){Z.subVectors(J,this.origin);let Q=Z.dot(this.direction);if(Q<0)return Z.copy(this.origin);return Z.copy(this.origin).addScaledVector(this.direction,Q)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Z=A5.subVectors(J,this.origin).dot(this.direction);if(Z<0)return this.origin.distanceToSquared(J);return A5.copy(this.origin).addScaledVector(this.direction,Z),A5.distanceToSquared(J)}distanceSqToSegment(J,Z,Q,$){NJ.copy(J).add(Z).multiplyScalar(0.5),W7.copy(Z).sub(J).normalize(),n5.copy(this.origin).sub(NJ);let W=J.distanceTo(Z)*0.5,Y=-this.direction.dot(W7),K=n5.dot(this.direction),X=-n5.dot(W7),H=n5.lengthSq(),q=Math.abs(1-Y*Y),G,V,U,F;if(q>0)if(G=Y*X-K,V=Y*K-X,F=W*q,G>=0)if(V>=-F)if(V<=F){let N=1/q;G*=N,V*=N,U=G*(G+Y*V+2*K)+V*(Y*G+V+2*X)+H}else V=W,G=Math.max(0,-(Y*V+K)),U=-G*G+V*(V+2*X)+H;else V=-W,G=Math.max(0,-(Y*V+K)),U=-G*G+V*(V+2*X)+H;else if(V<=-F)G=Math.max(0,-(-Y*W+K)),V=G>0?-W:Math.min(Math.max(-W,-X),W),U=-G*G+V*(V+2*X)+H;else if(V<=F)G=0,V=Math.min(Math.max(-W,-X),W),U=V*(V+2*X)+H;else G=Math.max(0,-(Y*W+K)),V=G>0?W:Math.min(Math.max(-W,-X),W),U=-G*G+V*(V+2*X)+H;else V=Y>0?-W:W,G=Math.max(0,-(Y*V+K)),U=-G*G+V*(V+2*X)+H;if(Q)Q.copy(this.origin).addScaledVector(this.direction,G);if($)$.copy(NJ).addScaledVector(W7,V);return U}intersectSphere(J,Z){A5.subVectors(J.center,this.origin);let Q=A5.dot(this.direction),$=A5.dot(A5)-Q*Q,W=J.radius*J.radius;if($>W)return null;let Y=Math.sqrt(W-$),K=Q-Y,X=Q+Y;if(X<0)return null;if(K<0)return this.at(X,Z);return this.at(K,Z)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Z=J.normal.dot(this.direction);if(Z===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Q=-(this.origin.dot(J.normal)+J.constant)/Z;return Q>=0?Q:null}intersectPlane(J,Z){let Q=this.distanceToPlane(J);if(Q===null)return null;return this.at(Q,Z)}intersectsPlane(J){let Z=J.distanceToPoint(this.origin);if(Z===0)return!0;if(J.normal.dot(this.direction)*Z<0)return!0;return!1}intersectBox(J,Z){let Q,$,W,Y,K,X,H=1/this.direction.x,q=1/this.direction.y,G=1/this.direction.z,V=this.origin;if(H>=0)Q=(J.min.x-V.x)*H,$=(J.max.x-V.x)*H;else Q=(J.max.x-V.x)*H,$=(J.min.x-V.x)*H;if(q>=0)W=(J.min.y-V.y)*q,Y=(J.max.y-V.y)*q;else W=(J.max.y-V.y)*q,Y=(J.min.y-V.y)*q;if(Q>Y||W>$)return null;if(W>Q||isNaN(Q))Q=W;if(Y<$||isNaN($))$=Y;if(G>=0)K=(J.min.z-V.z)*G,X=(J.max.z-V.z)*G;else K=(J.max.z-V.z)*G,X=(J.min.z-V.z)*G;if(Q>X||K>$)return null;if(K>Q||Q!==Q)Q=K;if(X<$||$!==$)$=X;if($<0)return null;return this.at(Q>=0?Q:$,Z)}intersectsBox(J){return this.intersectBox(J,A5)!==null}intersectTriangle(J,Z,Q,$,W){OJ.subVectors(Z,J),Y7.subVectors(Q,J),RJ.crossVectors(OJ,Y7);let Y=this.direction.dot(RJ),K;if(Y>0){if($)return null;K=1}else if(Y<0)K=-1,Y=-Y;else return null;n5.subVectors(this.origin,J);let X=K*this.direction.dot(Y7.crossVectors(n5,Y7));if(X<0)return null;let H=K*this.direction.dot(OJ.cross(n5));if(H<0)return null;if(X+H>Y)return null;let q=-K*n5.dot(RJ);if(q<0)return null;return this.at(q/Y,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Y8{constructor(J,Z,Q,$,W,Y,K,X,H,q,G,V,U,F,N,R){if(Y8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Z,Q,$,W,Y,K,X,H,q,G,V,U,F,N,R)}set(J,Z,Q,$,W,Y,K,X,H,q,G,V,U,F,N,R){let E=this.elements;return E[0]=J,E[4]=Z,E[8]=Q,E[12]=$,E[1]=W,E[5]=Y,E[9]=K,E[13]=X,E[2]=H,E[6]=q,E[10]=G,E[14]=V,E[3]=U,E[7]=F,E[11]=N,E[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Y8().fromArray(this.elements)}copy(J){let Z=this.elements,Q=J.elements;return Z[0]=Q[0],Z[1]=Q[1],Z[2]=Q[2],Z[3]=Q[3],Z[4]=Q[4],Z[5]=Q[5],Z[6]=Q[6],Z[7]=Q[7],Z[8]=Q[8],Z[9]=Q[9],Z[10]=Q[10],Z[11]=Q[11],Z[12]=Q[12],Z[13]=Q[13],Z[14]=Q[14],Z[15]=Q[15],this}copyPosition(J){let Z=this.elements,Q=J.elements;return Z[12]=Q[12],Z[13]=Q[13],Z[14]=Q[14],this}setFromMatrix3(J){let Z=J.elements;return this.set(Z[0],Z[3],Z[6],0,Z[1],Z[4],Z[7],0,Z[2],Z[5],Z[8],0,0,0,0,1),this}extractBasis(J,Z,Q){return J.setFromMatrixColumn(this,0),Z.setFromMatrixColumn(this,1),Q.setFromMatrixColumn(this,2),this}makeBasis(J,Z,Q){return this.set(J.x,Z.x,Q.x,0,J.y,Z.y,Q.y,0,J.z,Z.z,Q.z,0,0,0,0,1),this}extractRotation(J){let Z=this.elements,Q=J.elements,$=1/v6.setFromMatrixColumn(J,0).length(),W=1/v6.setFromMatrixColumn(J,1).length(),Y=1/v6.setFromMatrixColumn(J,2).length();return Z[0]=Q[0]*$,Z[1]=Q[1]*$,Z[2]=Q[2]*$,Z[3]=0,Z[4]=Q[4]*W,Z[5]=Q[5]*W,Z[6]=Q[6]*W,Z[7]=0,Z[8]=Q[8]*Y,Z[9]=Q[9]*Y,Z[10]=Q[10]*Y,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromEuler(J){let Z=this.elements,Q=J.x,$=J.y,W=J.z,Y=Math.cos(Q),K=Math.sin(Q),X=Math.cos($),H=Math.sin($),q=Math.cos(W),G=Math.sin(W);if(J.order==="XYZ"){let V=Y*q,U=Y*G,F=K*q,N=K*G;Z[0]=X*q,Z[4]=-X*G,Z[8]=H,Z[1]=U+F*H,Z[5]=V-N*H,Z[9]=-K*X,Z[2]=N-V*H,Z[6]=F+U*H,Z[10]=Y*X}else if(J.order==="YXZ"){let V=X*q,U=X*G,F=H*q,N=H*G;Z[0]=V+N*K,Z[4]=F*K-U,Z[8]=Y*H,Z[1]=Y*G,Z[5]=Y*q,Z[9]=-K,Z[2]=U*K-F,Z[6]=N+V*K,Z[10]=Y*X}else if(J.order==="ZXY"){let V=X*q,U=X*G,F=H*q,N=H*G;Z[0]=V-N*K,Z[4]=-Y*G,Z[8]=F+U*K,Z[1]=U+F*K,Z[5]=Y*q,Z[9]=N-V*K,Z[2]=-Y*H,Z[6]=K,Z[10]=Y*X}else if(J.order==="ZYX"){let V=Y*q,U=Y*G,F=K*q,N=K*G;Z[0]=X*q,Z[4]=F*H-U,Z[8]=V*H+N,Z[1]=X*G,Z[5]=N*H+V,Z[9]=U*H-F,Z[2]=-H,Z[6]=K*X,Z[10]=Y*X}else if(J.order==="YZX"){let V=Y*X,U=Y*H,F=K*X,N=K*H;Z[0]=X*q,Z[4]=N-V*G,Z[8]=F*G+U,Z[1]=G,Z[5]=Y*q,Z[9]=-K*q,Z[2]=-H*q,Z[6]=U*G+F,Z[10]=V-N*G}else if(J.order==="XZY"){let V=Y*X,U=Y*H,F=K*X,N=K*H;Z[0]=X*q,Z[4]=-G,Z[8]=H*q,Z[1]=V*G+N,Z[5]=Y*q,Z[9]=U*G-F,Z[2]=F*G-U,Z[6]=K*q,Z[10]=N*G+V}return Z[3]=0,Z[7]=0,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromQuaternion(J){return this.compose(F4,J,E4)}lookAt(J,Z,Q){let $=this.elements;if(i8.subVectors(J,Z),i8.lengthSq()===0)i8.z=1;if(i8.normalize(),s5.crossVectors(Q,i8),s5.lengthSq()===0){if(Math.abs(Q.z)===1)i8.x+=0.0001;else i8.z+=0.0001;i8.normalize(),s5.crossVectors(Q,i8)}return s5.normalize(),K7.crossVectors(i8,s5),$[0]=s5.x,$[4]=K7.x,$[8]=i8.x,$[1]=s5.y,$[5]=K7.y,$[9]=i8.y,$[2]=s5.z,$[6]=K7.z,$[10]=i8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let Q=J.elements,$=Z.elements,W=this.elements,Y=Q[0],K=Q[4],X=Q[8],H=Q[12],q=Q[1],G=Q[5],V=Q[9],U=Q[13],F=Q[2],N=Q[6],R=Q[10],E=Q[14],D=Q[3],M=Q[7],O=Q[11],C=Q[15],A=$[0],k=$[4],L=$[8],v=$[12],z=$[1],B=$[5],S=$[9],x=$[13],h=$[2],p=$[6],n=$[10],m=$[14],a=$[3],l=$[7],E0=$[11],D0=$[15];return W[0]=Y*A+K*z+X*h+H*a,W[4]=Y*k+K*B+X*p+H*l,W[8]=Y*L+K*S+X*n+H*E0,W[12]=Y*v+K*x+X*m+H*D0,W[1]=q*A+G*z+V*h+U*a,W[5]=q*k+G*B+V*p+U*l,W[9]=q*L+G*S+V*n+U*E0,W[13]=q*v+G*x+V*m+U*D0,W[2]=F*A+N*z+R*h+E*a,W[6]=F*k+N*B+R*p+E*l,W[10]=F*L+N*S+R*n+E*E0,W[14]=F*v+N*x+R*m+E*D0,W[3]=D*A+M*z+O*h+C*a,W[7]=D*k+M*B+O*p+C*l,W[11]=D*L+M*S+O*n+C*E0,W[15]=D*v+M*x+O*m+C*D0,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[4]*=J,Z[8]*=J,Z[12]*=J,Z[1]*=J,Z[5]*=J,Z[9]*=J,Z[13]*=J,Z[2]*=J,Z[6]*=J,Z[10]*=J,Z[14]*=J,Z[3]*=J,Z[7]*=J,Z[11]*=J,Z[15]*=J,this}determinant(){let J=this.elements,Z=J[0],Q=J[4],$=J[8],W=J[12],Y=J[1],K=J[5],X=J[9],H=J[13],q=J[2],G=J[6],V=J[10],U=J[14],F=J[3],N=J[7],R=J[11],E=J[15];return F*(+W*X*G-$*H*G-W*K*V+Q*H*V+$*K*U-Q*X*U)+N*(+Z*X*U-Z*H*V+W*Y*V-$*Y*U+$*H*q-W*X*q)+R*(+Z*H*G-Z*K*U-W*Y*G+Q*Y*U+W*K*q-Q*H*q)+E*(-$*K*q-Z*X*G+Z*K*V+$*Y*G-Q*Y*V+Q*X*q)}transpose(){let J=this.elements,Z;return Z=J[1],J[1]=J[4],J[4]=Z,Z=J[2],J[2]=J[8],J[8]=Z,Z=J[6],J[6]=J[9],J[9]=Z,Z=J[3],J[3]=J[12],J[12]=Z,Z=J[7],J[7]=J[13],J[13]=Z,Z=J[11],J[11]=J[14],J[14]=Z,this}setPosition(J,Z,Q){let $=this.elements;if(J.isVector3)$[12]=J.x,$[13]=J.y,$[14]=J.z;else $[12]=J,$[13]=Z,$[14]=Q;return this}invert(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],K=J[5],X=J[6],H=J[7],q=J[8],G=J[9],V=J[10],U=J[11],F=J[12],N=J[13],R=J[14],E=J[15],D=G*R*H-N*V*H+N*X*U-K*R*U-G*X*E+K*V*E,M=F*V*H-q*R*H-F*X*U+Y*R*U+q*X*E-Y*V*E,O=q*N*H-F*G*H+F*K*U-Y*N*U-q*K*E+Y*G*E,C=F*G*X-q*N*X-F*K*V+Y*N*V+q*K*R-Y*G*R,A=Z*D+Q*M+$*O+W*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/A;return J[0]=D*k,J[1]=(N*V*W-G*R*W-N*$*U+Q*R*U+G*$*E-Q*V*E)*k,J[2]=(K*R*W-N*X*W+N*$*H-Q*R*H-K*$*E+Q*X*E)*k,J[3]=(G*X*W-K*V*W-G*$*H+Q*V*H+K*$*U-Q*X*U)*k,J[4]=M*k,J[5]=(q*R*W-F*V*W+F*$*U-Z*R*U-q*$*E+Z*V*E)*k,J[6]=(F*X*W-Y*R*W-F*$*H+Z*R*H+Y*$*E-Z*X*E)*k,J[7]=(Y*V*W-q*X*W+q*$*H-Z*V*H-Y*$*U+Z*X*U)*k,J[8]=O*k,J[9]=(F*G*W-q*N*W-F*Q*U+Z*N*U+q*Q*E-Z*G*E)*k,J[10]=(Y*N*W-F*K*W+F*Q*H-Z*N*H-Y*Q*E+Z*K*E)*k,J[11]=(q*K*W-Y*G*W-q*Q*H+Z*G*H+Y*Q*U-Z*K*U)*k,J[12]=C*k,J[13]=(q*N*$-F*G*$+F*Q*V-Z*N*V-q*Q*R+Z*G*R)*k,J[14]=(F*K*$-Y*N*$-F*Q*X+Z*N*X+Y*Q*R-Z*K*R)*k,J[15]=(Y*G*$-q*K*$+q*Q*X-Z*G*X-Y*Q*V+Z*K*V)*k,this}scale(J){let Z=this.elements,Q=J.x,$=J.y,W=J.z;return Z[0]*=Q,Z[4]*=$,Z[8]*=W,Z[1]*=Q,Z[5]*=$,Z[9]*=W,Z[2]*=Q,Z[6]*=$,Z[10]*=W,Z[3]*=Q,Z[7]*=$,Z[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Z=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Q=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],$=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Z,Q,$))}makeTranslation(J,Z,Q){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Z,0,0,1,Q,0,0,0,1);return this}makeRotationX(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(1,0,0,0,0,Z,-Q,0,0,Q,Z,0,0,0,0,1),this}makeRotationY(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,0,Q,0,0,1,0,0,-Q,0,Z,0,0,0,0,1),this}makeRotationZ(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,-Q,0,0,Q,Z,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Z){let Q=Math.cos(Z),$=Math.sin(Z),W=1-Q,Y=J.x,K=J.y,X=J.z,H=W*Y,q=W*K;return this.set(H*Y+Q,H*K-$*X,H*X+$*K,0,H*K+$*X,q*K+Q,q*X-$*Y,0,H*X-$*K,q*X+$*Y,W*X*X+Q,0,0,0,0,1),this}makeScale(J,Z,Q){return this.set(J,0,0,0,0,Z,0,0,0,0,Q,0,0,0,0,1),this}makeShear(J,Z,Q,$,W,Y){return this.set(1,Q,W,0,J,1,Y,0,Z,$,1,0,0,0,0,1),this}compose(J,Z,Q){let $=this.elements,W=Z._x,Y=Z._y,K=Z._z,X=Z._w,H=W+W,q=Y+Y,G=K+K,V=W*H,U=W*q,F=W*G,N=Y*q,R=Y*G,E=K*G,D=X*H,M=X*q,O=X*G,C=Q.x,A=Q.y,k=Q.z;return $[0]=(1-(N+E))*C,$[1]=(U+O)*C,$[2]=(F-M)*C,$[3]=0,$[4]=(U-O)*A,$[5]=(1-(V+E))*A,$[6]=(R+D)*A,$[7]=0,$[8]=(F+M)*k,$[9]=(R-D)*k,$[10]=(1-(V+N))*k,$[11]=0,$[12]=J.x,$[13]=J.y,$[14]=J.z,$[15]=1,this}decompose(J,Z,Q){let $=this.elements,W=v6.set($[0],$[1],$[2]).length(),Y=v6.set($[4],$[5],$[6]).length(),K=v6.set($[8],$[9],$[10]).length();if(this.determinant()<0)W=-W;J.x=$[12],J.y=$[13],J.z=$[14],H5.copy(this);let H=1/W,q=1/Y,G=1/K;return H5.elements[0]*=H,H5.elements[1]*=H,H5.elements[2]*=H,H5.elements[4]*=q,H5.elements[5]*=q,H5.elements[6]*=q,H5.elements[8]*=G,H5.elements[9]*=G,H5.elements[10]*=G,Z.setFromRotationMatrix(H5),Q.x=W,Q.y=Y,Q.z=K,this}makePerspective(J,Z,Q,$,W,Y,K=2000){let X=this.elements,H=2*W/(Z-J),q=2*W/(Q-$),G=(Z+J)/(Z-J),V=(Q+$)/(Q-$),U,F;if(K===2000)U=-(Y+W)/(Y-W),F=-2*Y*W/(Y-W);else if(K===2001)U=-Y/(Y-W),F=-Y*W/(Y-W);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+K);return X[0]=H,X[4]=0,X[8]=G,X[12]=0,X[1]=0,X[5]=q,X[9]=V,X[13]=0,X[2]=0,X[6]=0,X[10]=U,X[14]=F,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Z,Q,$,W,Y,K=2000){let X=this.elements,H=1/(Z-J),q=1/(Q-$),G=1/(Y-W),V=(Z+J)*H,U=(Q+$)*q,F,N;if(K===2000)F=(Y+W)*G,N=-2*G;else if(K===2001)F=W*G,N=-1*G;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+K);return X[0]=2*H,X[4]=0,X[8]=0,X[12]=-V,X[1]=0,X[5]=2*q,X[9]=0,X[13]=-U,X[2]=0,X[6]=0,X[10]=N,X[14]=-F,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Z=this.elements,Q=J.elements;for(let $=0;$<16;$++)if(Z[$]!==Q[$])return!1;return!0}fromArray(J,Z=0){for(let Q=0;Q<16;Q++)this.elements[Q]=J[Q+Z];return this}toArray(J=[],Z=0){let Q=this.elements;return J[Z]=Q[0],J[Z+1]=Q[1],J[Z+2]=Q[2],J[Z+3]=Q[3],J[Z+4]=Q[4],J[Z+5]=Q[5],J[Z+6]=Q[6],J[Z+7]=Q[7],J[Z+8]=Q[8],J[Z+9]=Q[9],J[Z+10]=Q[10],J[Z+11]=Q[11],J[Z+12]=Q[12],J[Z+13]=Q[13],J[Z+14]=Q[14],J[Z+15]=Q[15],J}}var v6=new w,H5=new Y8,F4=new w(0,0,0),E4=new w(1,1,1),s5=new w,K7=new w,i8=new w,ZQ=new Y8,QQ=new O6;class z5{constructor(J=0,Z=0,Q=0,$=z5.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Z,this._z=Q,this._order=$}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Z,Q,$=this._order){return this._x=J,this._y=Z,this._z=Q,this._order=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Z=this._order,Q=!0){let $=J.elements,W=$[0],Y=$[4],K=$[8],X=$[1],H=$[5],q=$[9],G=$[2],V=$[6],U=$[10];switch(Z){case"XYZ":if(this._y=Math.asin(T8(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(-q,U),this._z=Math.atan2(-Y,W);else this._x=Math.atan2(V,H),this._z=0;break;case"YXZ":if(this._x=Math.asin(-T8(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(K,U),this._z=Math.atan2(X,H);else this._y=Math.atan2(-G,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(T8(V,-1,1)),Math.abs(V)<0.9999999)this._y=Math.atan2(-G,U),this._z=Math.atan2(-Y,H);else this._y=0,this._z=Math.atan2(X,W);break;case"ZYX":if(this._y=Math.asin(-T8(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(V,U),this._z=Math.atan2(X,W);else this._x=0,this._z=Math.atan2(-Y,H);break;case"YZX":if(this._z=Math.asin(T8(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-q,H),this._y=Math.atan2(-G,W);else this._x=0,this._y=Math.atan2(K,U);break;case"XZY":if(this._z=Math.asin(-T8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(V,H),this._y=Math.atan2(K,W);else this._x=Math.atan2(-q,U),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Z)}if(this._order=Z,Q===!0)this._onChangeCallback();return this}setFromQuaternion(J,Z,Q){return ZQ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(ZQ,Z,Q)}setFromVector3(J,Z=this._order){return this.set(J.x,J.y,J.z,Z)}reorder(J){return QQ.setFromEuler(this),this.setFromQuaternion(QQ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}z5.DEFAULT_ORDER="XYZ";class eJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var D4=0,$Q=new w,j6=new O6,w5=new Y8,X7=new w,E9=new w,N4=new w,O4=new O6,WQ=new w(1,0,0),YQ=new w(0,1,0),KQ=new w(0,0,1),XQ={type:"added"},R4={type:"removed"},f6={type:"childadded",child:null},MJ={type:"childremoved",child:null};class D8 extends N6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:D4++}),this.uuid=M5(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=D8.DEFAULT_UP.clone();let J=new w,Z=new z5,Q=new O6,$=new w(1,1,1);function W(){Q.setFromEuler(Z,!1)}function Y(){Z.setFromQuaternion(Q,void 0,!1)}Z._onChange(W),Q._onChange(Y),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Z},quaternion:{configurable:!0,enumerable:!0,value:Q},scale:{configurable:!0,enumerable:!0,value:$},modelViewMatrix:{value:new Y8},normalMatrix:{value:new s0}}),this.matrix=new Y8,this.matrixWorld=new Y8,this.matrixAutoUpdate=D8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=D8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Z){this.quaternion.setFromAxisAngle(J,Z)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Z){return j6.setFromAxisAngle(J,Z),this.quaternion.multiply(j6),this}rotateOnWorldAxis(J,Z){return j6.setFromAxisAngle(J,Z),this.quaternion.premultiply(j6),this}rotateX(J){return this.rotateOnAxis(WQ,J)}rotateY(J){return this.rotateOnAxis(YQ,J)}rotateZ(J){return this.rotateOnAxis(KQ,J)}translateOnAxis(J,Z){return $Q.copy(J).applyQuaternion(this.quaternion),this.position.add($Q.multiplyScalar(Z)),this}translateX(J){return this.translateOnAxis(WQ,J)}translateY(J){return this.translateOnAxis(YQ,J)}translateZ(J){return this.translateOnAxis(KQ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(w5.copy(this.matrixWorld).invert())}lookAt(J,Z,Q){if(J.isVector3)X7.copy(J);else X7.set(J,Z,Q);let $=this.parent;if(this.updateWorldMatrix(!0,!1),E9.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)w5.lookAt(E9,X7,this.up);else w5.lookAt(X7,E9,this.up);if(this.quaternion.setFromRotationMatrix(w5),$)w5.extractRotation($.matrixWorld),j6.setFromRotationMatrix(w5),this.quaternion.premultiply(j6.invert())}add(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.add(arguments[Z]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(XQ),f6.child=J,this.dispatchEvent(f6),f6.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.remove(arguments[Q]);return this}let Z=this.children.indexOf(J);if(Z!==-1)J.parent=null,this.children.splice(Z,1),J.dispatchEvent(R4),MJ.child=J,this.dispatchEvent(MJ),MJ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),w5.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),w5.multiply(J.parent.matrixWorld);return J.applyMatrix4(w5),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(XQ),f6.child=J,this.dispatchEvent(f6),f6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Z){if(this[J]===Z)return this;for(let Q=0,$=this.children.length;Q<$;Q++){let Y=this.children[Q].getObjectByProperty(J,Z);if(Y!==void 0)return Y}return}getObjectsByProperty(J,Z,Q=[]){if(this[J]===Z)Q.push(this);let $=this.children;for(let W=0,Y=$.length;W<Y;W++)$[W].getObjectsByProperty(J,Z,Q);return Q}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(E9,J,N4),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(E9,O4,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Z=this.matrixWorld.elements;return J.set(Z[8],Z[9],Z[10]).normalize()}raycast(){}traverse(J){J(this);let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].traverseVisible(J)}traverseAncestors(J){let Z=this.parent;if(Z!==null)J(Z),Z.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].updateMatrixWorld(J)}updateWorldMatrix(J,Z){let Q=this.parent;if(J===!0&&Q!==null)Q.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Z===!0){let $=this.children;for(let W=0,Y=$.length;W<Y;W++)$[W].updateWorldMatrix(!1,!0)}}toJSON(J){let Z=J===void 0||typeof J==="string",Q={};if(Z)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Q.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let $={};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.castShadow===!0)$.castShadow=!0;if(this.receiveShadow===!0)$.receiveShadow=!0;if(this.visible===!1)$.visible=!1;if(this.frustumCulled===!1)$.frustumCulled=!1;if(this.renderOrder!==0)$.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)$.userData=this.userData;if($.layers=this.layers.mask,$.matrix=this.matrix.toArray(),$.up=this.up.toArray(),this.matrixAutoUpdate===!1)$.matrixAutoUpdate=!1;if(this.isInstancedMesh){if($.type="InstancedMesh",$.count=this.count,$.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)$.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if($.type="BatchedMesh",$.perObjectFrustumCulled=this.perObjectFrustumCulled,$.sortObjects=this.sortObjects,$.drawRanges=this._drawRanges,$.reservedRanges=this._reservedRanges,$.visibility=this._visibility,$.active=this._active,$.bounds=this._bounds.map((K)=>({boxInitialized:K.boxInitialized,boxMin:K.box.min.toArray(),boxMax:K.box.max.toArray(),sphereInitialized:K.sphereInitialized,sphereRadius:K.sphere.radius,sphereCenter:K.sphere.center.toArray()})),$.maxInstanceCount=this._maxInstanceCount,$.maxVertexCount=this._maxVertexCount,$.maxIndexCount=this._maxIndexCount,$.geometryInitialized=this._geometryInitialized,$.geometryCount=this._geometryCount,$.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)$.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)$.boundingSphere={center:$.boundingSphere.center.toArray(),radius:$.boundingSphere.radius};if(this.boundingBox!==null)$.boundingBox={min:$.boundingBox.min.toArray(),max:$.boundingBox.max.toArray()}}function W(K,X){if(K[X.uuid]===void 0)K[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)$.background=this.background.toJSON();else if(this.background.isTexture)$.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)$.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){$.geometry=W(J.geometries,this.geometry);let K=this.geometry.parameters;if(K!==void 0&&K.shapes!==void 0){let X=K.shapes;if(Array.isArray(X))for(let H=0,q=X.length;H<q;H++){let G=X[H];W(J.shapes,G)}else W(J.shapes,X)}}if(this.isSkinnedMesh){if($.bindMode=this.bindMode,$.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),$.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let K=[];for(let X=0,H=this.material.length;X<H;X++)K.push(W(J.materials,this.material[X]));$.material=K}else $.material=W(J.materials,this.material);if(this.children.length>0){$.children=[];for(let K=0;K<this.children.length;K++)$.children.push(this.children[K].toJSON(J).object)}if(this.animations.length>0){$.animations=[];for(let K=0;K<this.animations.length;K++){let X=this.animations[K];$.animations.push(W(J.animations,X))}}if(Z){let K=Y(J.geometries),X=Y(J.materials),H=Y(J.textures),q=Y(J.images),G=Y(J.shapes),V=Y(J.skeletons),U=Y(J.animations),F=Y(J.nodes);if(K.length>0)Q.geometries=K;if(X.length>0)Q.materials=X;if(H.length>0)Q.textures=H;if(q.length>0)Q.images=q;if(G.length>0)Q.shapes=G;if(V.length>0)Q.skeletons=V;if(U.length>0)Q.animations=U;if(F.length>0)Q.nodes=F}return Q.object=$,Q;function Y(K){let X=[];for(let H in K){let q=K[H];delete q.metadata,X.push(q)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Z=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Z===!0)for(let Q=0;Q<J.children.length;Q++){let $=J.children[Q];this.add($.clone())}return this}}D8.DEFAULT_UP=new w(0,1,0);D8.DEFAULT_MATRIX_AUTO_UPDATE=!0;D8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var q5=new w,I5=new w,zJ=new w,T5=new w,y6=new w,x6=new w,HQ=new w,BJ=new w,_J=new w,LJ=new w,CJ=new H8,kJ=new H8,PJ=new H8;class Q5{constructor(J=new w,Z=new w,Q=new w){this.a=J,this.b=Z,this.c=Q}static getNormal(J,Z,Q,$){$.subVectors(Q,Z),q5.subVectors(J,Z),$.cross(q5);let W=$.lengthSq();if(W>0)return $.multiplyScalar(1/Math.sqrt(W));return $.set(0,0,0)}static getBarycoord(J,Z,Q,$,W){q5.subVectors($,Z),I5.subVectors(Q,Z),zJ.subVectors(J,Z);let Y=q5.dot(q5),K=q5.dot(I5),X=q5.dot(zJ),H=I5.dot(I5),q=I5.dot(zJ),G=Y*H-K*K;if(G===0)return W.set(0,0,0),null;let V=1/G,U=(H*X-K*q)*V,F=(Y*q-K*X)*V;return W.set(1-U-F,F,U)}static containsPoint(J,Z,Q,$){if(this.getBarycoord(J,Z,Q,$,T5)===null)return!1;return T5.x>=0&&T5.y>=0&&T5.x+T5.y<=1}static getInterpolation(J,Z,Q,$,W,Y,K,X){if(this.getBarycoord(J,Z,Q,$,T5)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(W,T5.x),X.addScaledVector(Y,T5.y),X.addScaledVector(K,T5.z),X}static getInterpolatedAttribute(J,Z,Q,$,W,Y){return CJ.setScalar(0),kJ.setScalar(0),PJ.setScalar(0),CJ.fromBufferAttribute(J,Z),kJ.fromBufferAttribute(J,Q),PJ.fromBufferAttribute(J,$),Y.setScalar(0),Y.addScaledVector(CJ,W.x),Y.addScaledVector(kJ,W.y),Y.addScaledVector(PJ,W.z),Y}static isFrontFacing(J,Z,Q,$){return q5.subVectors(Q,Z),I5.subVectors(J,Z),q5.cross(I5).dot($)<0?!0:!1}set(J,Z,Q){return this.a.copy(J),this.b.copy(Z),this.c.copy(Q),this}setFromPointsAndIndices(J,Z,Q,$){return this.a.copy(J[Z]),this.b.copy(J[Q]),this.c.copy(J[$]),this}setFromAttributeAndIndices(J,Z,Q,$){return this.a.fromBufferAttribute(J,Z),this.b.fromBufferAttribute(J,Q),this.c.fromBufferAttribute(J,$),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return q5.subVectors(this.c,this.b),I5.subVectors(this.a,this.b),q5.cross(I5).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return Q5.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Z){return Q5.getBarycoord(J,this.a,this.b,this.c,Z)}getInterpolation(J,Z,Q,$,W){return Q5.getInterpolation(J,this.a,this.b,this.c,Z,Q,$,W)}containsPoint(J){return Q5.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return Q5.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Z){let Q=this.a,$=this.b,W=this.c,Y,K;y6.subVectors($,Q),x6.subVectors(W,Q),BJ.subVectors(J,Q);let X=y6.dot(BJ),H=x6.dot(BJ);if(X<=0&&H<=0)return Z.copy(Q);_J.subVectors(J,$);let q=y6.dot(_J),G=x6.dot(_J);if(q>=0&&G<=q)return Z.copy($);let V=X*G-q*H;if(V<=0&&X>=0&&q<=0)return Y=X/(X-q),Z.copy(Q).addScaledVector(y6,Y);LJ.subVectors(J,W);let U=y6.dot(LJ),F=x6.dot(LJ);if(F>=0&&U<=F)return Z.copy(W);let N=U*H-X*F;if(N<=0&&H>=0&&F<=0)return K=H/(H-F),Z.copy(Q).addScaledVector(x6,K);let R=q*F-U*G;if(R<=0&&G-q>=0&&U-F>=0)return HQ.subVectors(W,$),K=(G-q)/(G-q+(U-F)),Z.copy($).addScaledVector(HQ,K);let E=1/(R+N+V);return Y=N*E,K=V*E,Z.copy(Q).addScaledVector(y6,Y).addScaledVector(x6,K)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var O$={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},i5={h:0,s:0,l:0},H7={h:0,s:0,l:0};function AJ(J,Z,Q){if(Q<0)Q+=1;if(Q>1)Q-=1;if(Q<0.16666666666666666)return J+(Z-J)*6*Q;if(Q<0.5)return Z;if(Q<0.6666666666666666)return J+(Z-J)*6*(0.6666666666666666-Q);return J}class P0{constructor(J,Z,Q){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Z,Q)}set(J,Z,Q){if(Z===void 0&&Q===void 0){let $=J;if($&&$.isColor)this.copy($);else if(typeof $==="number")this.setHex($);else if(typeof $==="string")this.setStyle($)}else this.setRGB(J,Z,Q);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Z="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,t0.toWorkingColorSpace(this,Z),this}setRGB(J,Z,Q,$=t0.workingColorSpace){return this.r=J,this.g=Z,this.b=Q,t0.toWorkingColorSpace(this,$),this}setHSL(J,Z,Q,$=t0.workingColorSpace){if(J=aJ(J,1),Z=T8(Z,0,1),Q=T8(Q,0,1),Z===0)this.r=this.g=this.b=Q;else{let W=Q<=0.5?Q*(1+Z):Q+Z-Q*Z,Y=2*Q-W;this.r=AJ(Y,W,J+0.3333333333333333),this.g=AJ(Y,W,J),this.b=AJ(Y,W,J-0.3333333333333333)}return t0.toWorkingColorSpace(this,$),this}setStyle(J,Z="srgb"){function Q(W){if(W===void 0)return;if(parseFloat(W)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let $;if($=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,Y=$[1],K=$[2];switch(Y){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Q(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Z);if(W=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Q(W[4]),this.setRGB(Math.min(100,parseInt(W[1],10))/100,Math.min(100,parseInt(W[2],10))/100,Math.min(100,parseInt(W[3],10))/100,Z);break;case"hsl":case"hsla":if(W=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Q(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Z);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if($=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=$[1],Y=W.length;if(Y===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Z);else if(Y===6)return this.setHex(parseInt(W,16),Z);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Z);return this}setColorName(J,Z="srgb"){let Q=O$[J.toLowerCase()];if(Q!==void 0)this.setHex(Q,Z);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=S5(J.r),this.g=S5(J.g),this.b=S5(J.b),this}copyLinearToSRGB(J){return this.r=i6(J.r),this.g=i6(J.g),this.b=i6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return t0.fromWorkingColorSpace(y8.copy(this),J),Math.round(T8(y8.r*255,0,255))*65536+Math.round(T8(y8.g*255,0,255))*256+Math.round(T8(y8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Z=t0.workingColorSpace){t0.fromWorkingColorSpace(y8.copy(this),Z);let{r:Q,g:$,b:W}=y8,Y=Math.max(Q,$,W),K=Math.min(Q,$,W),X,H,q=(K+Y)/2;if(K===Y)X=0,H=0;else{let G=Y-K;switch(H=q<=0.5?G/(Y+K):G/(2-Y-K),Y){case Q:X=($-W)/G+($<W?6:0);break;case $:X=(W-Q)/G+2;break;case W:X=(Q-$)/G+4;break}X/=6}return J.h=X,J.s=H,J.l=q,J}getRGB(J,Z=t0.workingColorSpace){return t0.fromWorkingColorSpace(y8.copy(this),Z),J.r=y8.r,J.g=y8.g,J.b=y8.b,J}getStyle(J="srgb"){t0.fromWorkingColorSpace(y8.copy(this),J);let{r:Z,g:Q,b:$}=y8;if(J!=="srgb")return`color(${J} ${Z.toFixed(3)} ${Q.toFixed(3)} ${$.toFixed(3)})`;return`rgb(${Math.round(Z*255)},${Math.round(Q*255)},${Math.round($*255)})`}offsetHSL(J,Z,Q){return this.getHSL(i5),this.setHSL(i5.h+J,i5.s+Z,i5.l+Q)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Z){return this.r=J.r+Z.r,this.g=J.g+Z.g,this.b=J.b+Z.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Z){return this.r+=(J.r-this.r)*Z,this.g+=(J.g-this.g)*Z,this.b+=(J.b-this.b)*Z,this}lerpColors(J,Z,Q){return this.r=J.r+(Z.r-J.r)*Q,this.g=J.g+(Z.g-J.g)*Q,this.b=J.b+(Z.b-J.b)*Q,this}lerpHSL(J,Z){this.getHSL(i5),J.getHSL(H7);let Q=P9(i5.h,H7.h,Z),$=P9(i5.s,H7.s,Z),W=P9(i5.l,H7.l,Z);return this.setHSL(Q,$,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Z=this.r,Q=this.g,$=this.b,W=J.elements;return this.r=W[0]*Z+W[3]*Q+W[6]*$,this.g=W[1]*Z+W[4]*Q+W[7]*$,this.b=W[2]*Z+W[5]*Q+W[8]*$,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Z=0){return this.r=J[Z],this.g=J[Z+1],this.b=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.r,J[Z+1]=this.g,J[Z+2]=this.b,J}fromBufferAttribute(J,Z){return this.r=J.getX(Z),this.g=J.getY(Z),this.b=J.getZ(Z),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var y8=new P0;P0.NAMES=O$;var M4=0;class f5 extends N6{static get type(){return"Material"}get type(){return this.constructor.type}set type(J){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:M4++}),this.uuid=M5(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new P0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Z in J){let Q=J[Z];if(Q===void 0){console.warn(`THREE.Material: parameter '${Z}' has value of undefined.`);continue}let $=this[Z];if($===void 0){console.warn(`THREE.Material: '${Z}' is not a property of THREE.${this.type}.`);continue}if($&&$.isColor)$.set(Q);else if($&&$.isVector3&&(Q&&Q.isVector3))$.copy(Q);else this[Z]=Q}}toJSON(J){let Z=J===void 0||typeof J==="string";if(Z)J={textures:{},images:{}};let Q={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(Q.uuid=this.uuid,Q.type=this.type,this.name!=="")Q.name=this.name;if(this.color&&this.color.isColor)Q.color=this.color.getHex();if(this.roughness!==void 0)Q.roughness=this.roughness;if(this.metalness!==void 0)Q.metalness=this.metalness;if(this.sheen!==void 0)Q.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Q.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Q.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Q.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Q.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Q.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Q.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Q.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Q.shininess=this.shininess;if(this.clearcoat!==void 0)Q.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Q.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Q.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Q.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Q.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Q.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)Q.dispersion=this.dispersion;if(this.iridescence!==void 0)Q.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Q.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Q.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Q.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Q.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Q.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Q.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Q.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Q.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Q.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Q.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Q.lightMap=this.lightMap.toJSON(J).uuid,Q.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Q.aoMap=this.aoMap.toJSON(J).uuid,Q.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Q.bumpMap=this.bumpMap.toJSON(J).uuid,Q.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Q.normalMap=this.normalMap.toJSON(J).uuid,Q.normalMapType=this.normalMapType,Q.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Q.displacementMap=this.displacementMap.toJSON(J).uuid,Q.displacementScale=this.displacementScale,Q.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Q.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Q.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Q.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Q.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Q.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Q.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Q.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Q.combine=this.combine}if(this.envMapRotation!==void 0)Q.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Q.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Q.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Q.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Q.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Q.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Q.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Q.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Q.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Q.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Q.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Q.size=this.size;if(this.shadowSide!==null)Q.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Q.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Q.blending=this.blending;if(this.side!==0)Q.side=this.side;if(this.vertexColors===!0)Q.vertexColors=!0;if(this.opacity<1)Q.opacity=this.opacity;if(this.transparent===!0)Q.transparent=!0;if(this.blendSrc!==204)Q.blendSrc=this.blendSrc;if(this.blendDst!==205)Q.blendDst=this.blendDst;if(this.blendEquation!==100)Q.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Q.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Q.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Q.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Q.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Q.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Q.depthFunc=this.depthFunc;if(this.depthTest===!1)Q.depthTest=this.depthTest;if(this.depthWrite===!1)Q.depthWrite=this.depthWrite;if(this.colorWrite===!1)Q.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Q.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Q.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Q.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Q.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Q.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Q.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Q.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Q.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Q.rotation=this.rotation;if(this.polygonOffset===!0)Q.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Q.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Q.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Q.linewidth=this.linewidth;if(this.dashSize!==void 0)Q.dashSize=this.dashSize;if(this.gapSize!==void 0)Q.gapSize=this.gapSize;if(this.scale!==void 0)Q.scale=this.scale;if(this.dithering===!0)Q.dithering=!0;if(this.alphaTest>0)Q.alphaTest=this.alphaTest;if(this.alphaHash===!0)Q.alphaHash=!0;if(this.alphaToCoverage===!0)Q.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Q.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Q.forceSinglePass=!0;if(this.wireframe===!0)Q.wireframe=!0;if(this.wireframeLinewidth>1)Q.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Q.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Q.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Q.flatShading=!0;if(this.visible===!1)Q.visible=!1;if(this.toneMapped===!1)Q.toneMapped=!1;if(this.fog===!1)Q.fog=!1;if(Object.keys(this.userData).length>0)Q.userData=this.userData;function $(W){let Y=[];for(let K in W){let X=W[K];delete X.metadata,Y.push(X)}return Y}if(Z){let W=$(J.textures),Y=$(J.images);if(W.length>0)Q.textures=W;if(Y.length>0)Q.images=Y}return Q}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Z=J.clippingPlanes,Q=null;if(Z!==null){let $=Z.length;Q=Array($);for(let W=0;W!==$;++W)Q[W]=Z[W].clone()}return this.clippingPlanes=Q,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class a8 extends f5{static get type(){return"MeshBasicMaterial"}constructor(J){super();this.isMeshBasicMaterial=!0,this.color=new P0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new z5,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var L8=new w,q7=new t;class O8{constructor(J,Z,Q=!1){if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Z,this.count=J!==void 0?J.length/Z:0,this.normalized=Q,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Z,Q){J*=this.itemSize,Q*=Z.itemSize;for(let $=0,W=this.itemSize;$<W;$++)this.array[J+$]=Z.array[Q+$];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Z=0,Q=this.count;Z<Q;Z++)q7.fromBufferAttribute(this,Z),q7.applyMatrix3(J),this.setXY(Z,q7.x,q7.y);else if(this.itemSize===3)for(let Z=0,Q=this.count;Z<Q;Z++)L8.fromBufferAttribute(this,Z),L8.applyMatrix3(J),this.setXYZ(Z,L8.x,L8.y,L8.z);return this}applyMatrix4(J){for(let Z=0,Q=this.count;Z<Q;Z++)L8.fromBufferAttribute(this,Z),L8.applyMatrix4(J),this.setXYZ(Z,L8.x,L8.y,L8.z);return this}applyNormalMatrix(J){for(let Z=0,Q=this.count;Z<Q;Z++)L8.fromBufferAttribute(this,Z),L8.applyNormalMatrix(J),this.setXYZ(Z,L8.x,L8.y,L8.z);return this}transformDirection(J){for(let Z=0,Q=this.count;Z<Q;Z++)L8.fromBufferAttribute(this,Z),L8.transformDirection(J),this.setXYZ(Z,L8.x,L8.y,L8.z);return this}set(J,Z=0){return this.array.set(J,Z),this}getComponent(J,Z){let Q=this.array[J*this.itemSize+Z];if(this.normalized)Q=G5(Q,this.array);return Q}setComponent(J,Z,Q){if(this.normalized)Q=K8(Q,this.array);return this.array[J*this.itemSize+Z]=Q,this}getX(J){let Z=this.array[J*this.itemSize];if(this.normalized)Z=G5(Z,this.array);return Z}setX(J,Z){if(this.normalized)Z=K8(Z,this.array);return this.array[J*this.itemSize]=Z,this}getY(J){let Z=this.array[J*this.itemSize+1];if(this.normalized)Z=G5(Z,this.array);return Z}setY(J,Z){if(this.normalized)Z=K8(Z,this.array);return this.array[J*this.itemSize+1]=Z,this}getZ(J){let Z=this.array[J*this.itemSize+2];if(this.normalized)Z=G5(Z,this.array);return Z}setZ(J,Z){if(this.normalized)Z=K8(Z,this.array);return this.array[J*this.itemSize+2]=Z,this}getW(J){let Z=this.array[J*this.itemSize+3];if(this.normalized)Z=G5(Z,this.array);return Z}setW(J,Z){if(this.normalized)Z=K8(Z,this.array);return this.array[J*this.itemSize+3]=Z,this}setXY(J,Z,Q){if(J*=this.itemSize,this.normalized)Z=K8(Z,this.array),Q=K8(Q,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this}setXYZ(J,Z,Q,$){if(J*=this.itemSize,this.normalized)Z=K8(Z,this.array),Q=K8(Q,this.array),$=K8($,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this.array[J+2]=$,this}setXYZW(J,Z,Q,$,W){if(J*=this.itemSize,this.normalized)Z=K8(Z,this.array),Q=K8(Q,this.array),$=K8($,this.array),W=K8(W,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this.array[J+2]=$,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class JZ extends O8{constructor(J,Z,Q){super(new Uint16Array(J),Z,Q)}}class ZZ extends O8{constructor(J,Z,Q){super(new Uint32Array(J),Z,Q)}}class e0 extends O8{constructor(J,Z,Q){super(new Float32Array(J),Z,Q)}}var z4=0,Z5=new Y8,wJ=new D8,h6=new w,o8=new t5,D9=new t5,I8=new w;class V8 extends N6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z4++}),this.uuid=M5(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((F$(J))?ZZ:JZ)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Z){return this.attributes[J]=Z,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Z,Q=0){this.groups.push({start:J,count:Z,materialIndex:Q})}clearGroups(){this.groups=[]}setDrawRange(J,Z){this.drawRange.start=J,this.drawRange.count=Z}applyMatrix4(J){let Z=this.attributes.position;if(Z!==void 0)Z.applyMatrix4(J),Z.needsUpdate=!0;let Q=this.attributes.normal;if(Q!==void 0){let W=new s0().getNormalMatrix(J);Q.applyNormalMatrix(W),Q.needsUpdate=!0}let $=this.attributes.tangent;if($!==void 0)$.transformDirection(J),$.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return Z5.makeRotationFromQuaternion(J),this.applyMatrix4(Z5),this}rotateX(J){return Z5.makeRotationX(J),this.applyMatrix4(Z5),this}rotateY(J){return Z5.makeRotationY(J),this.applyMatrix4(Z5),this}rotateZ(J){return Z5.makeRotationZ(J),this.applyMatrix4(Z5),this}translate(J,Z,Q){return Z5.makeTranslation(J,Z,Q),this.applyMatrix4(Z5),this}scale(J,Z,Q){return Z5.makeScale(J,Z,Q),this.applyMatrix4(Z5),this}lookAt(J){return wJ.lookAt(J),wJ.updateMatrix(),this.applyMatrix4(wJ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(h6).negate(),this.translate(h6.x,h6.y,h6.z),this}setFromPoints(J){let Z=this.getAttribute("position");if(Z===void 0){let Q=[];for(let $=0,W=J.length;$<W;$++){let Y=J[$];Q.push(Y.x,Y.y,Y.z||0)}this.setAttribute("position",new e0(Q,3))}else{for(let Q=0,$=Z.count;Q<$;Q++){let W=J[Q];Z.setXYZ(Q,W.x,W.y,W.z||0)}if(J.length>Z.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Z.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new t5;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Z)for(let Q=0,$=Z.length;Q<$;Q++){let W=Z[Q];if(o8.setFromBufferAttribute(W),this.morphTargetsRelative)I8.addVectors(this.boundingBox.min,o8.min),this.boundingBox.expandByPoint(I8),I8.addVectors(this.boundingBox.max,o8.max),this.boundingBox.expandByPoint(I8);else this.boundingBox.expandByPoint(o8.min),this.boundingBox.expandByPoint(o8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new e5;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(J){let Q=this.boundingSphere.center;if(o8.setFromBufferAttribute(J),Z)for(let W=0,Y=Z.length;W<Y;W++){let K=Z[W];if(D9.setFromBufferAttribute(K),this.morphTargetsRelative)I8.addVectors(o8.min,D9.min),o8.expandByPoint(I8),I8.addVectors(o8.max,D9.max),o8.expandByPoint(I8);else o8.expandByPoint(D9.min),o8.expandByPoint(D9.max)}o8.getCenter(Q);let $=0;for(let W=0,Y=J.count;W<Y;W++)I8.fromBufferAttribute(J,W),$=Math.max($,Q.distanceToSquared(I8));if(Z)for(let W=0,Y=Z.length;W<Y;W++){let K=Z[W],X=this.morphTargetsRelative;for(let H=0,q=K.count;H<q;H++){if(I8.fromBufferAttribute(K,H),X)h6.fromBufferAttribute(J,H),I8.add(h6);$=Math.max($,Q.distanceToSquared(I8))}}if(this.boundingSphere.radius=Math.sqrt($),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Z=this.attributes;if(J===null||Z.position===void 0||Z.normal===void 0||Z.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Q,normal:$,uv:W}=Z;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new O8(new Float32Array(4*Q.count),4));let Y=this.getAttribute("tangent"),K=[],X=[];for(let L=0;L<Q.count;L++)K[L]=new w,X[L]=new w;let H=new w,q=new w,G=new w,V=new t,U=new t,F=new t,N=new w,R=new w;function E(L,v,z){H.fromBufferAttribute(Q,L),q.fromBufferAttribute(Q,v),G.fromBufferAttribute(Q,z),V.fromBufferAttribute(W,L),U.fromBufferAttribute(W,v),F.fromBufferAttribute(W,z),q.sub(H),G.sub(H),U.sub(V),F.sub(V);let B=1/(U.x*F.y-F.x*U.y);if(!isFinite(B))return;N.copy(q).multiplyScalar(F.y).addScaledVector(G,-U.y).multiplyScalar(B),R.copy(G).multiplyScalar(U.x).addScaledVector(q,-F.x).multiplyScalar(B),K[L].add(N),K[v].add(N),K[z].add(N),X[L].add(R),X[v].add(R),X[z].add(R)}let D=this.groups;if(D.length===0)D=[{start:0,count:J.count}];for(let L=0,v=D.length;L<v;++L){let z=D[L],B=z.start,S=z.count;for(let x=B,h=B+S;x<h;x+=3)E(J.getX(x+0),J.getX(x+1),J.getX(x+2))}let M=new w,O=new w,C=new w,A=new w;function k(L){C.fromBufferAttribute($,L),A.copy(C);let v=K[L];M.copy(v),M.sub(C.multiplyScalar(C.dot(v))).normalize(),O.crossVectors(A,v);let B=O.dot(X[L])<0?-1:1;Y.setXYZW(L,M.x,M.y,M.z,B)}for(let L=0,v=D.length;L<v;++L){let z=D[L],B=z.start,S=z.count;for(let x=B,h=B+S;x<h;x+=3)k(J.getX(x+0)),k(J.getX(x+1)),k(J.getX(x+2))}}computeVertexNormals(){let J=this.index,Z=this.getAttribute("position");if(Z!==void 0){let Q=this.getAttribute("normal");if(Q===void 0)Q=new O8(new Float32Array(Z.count*3),3),this.setAttribute("normal",Q);else for(let V=0,U=Q.count;V<U;V++)Q.setXYZ(V,0,0,0);let $=new w,W=new w,Y=new w,K=new w,X=new w,H=new w,q=new w,G=new w;if(J)for(let V=0,U=J.count;V<U;V+=3){let F=J.getX(V+0),N=J.getX(V+1),R=J.getX(V+2);$.fromBufferAttribute(Z,F),W.fromBufferAttribute(Z,N),Y.fromBufferAttribute(Z,R),q.subVectors(Y,W),G.subVectors($,W),q.cross(G),K.fromBufferAttribute(Q,F),X.fromBufferAttribute(Q,N),H.fromBufferAttribute(Q,R),K.add(q),X.add(q),H.add(q),Q.setXYZ(F,K.x,K.y,K.z),Q.setXYZ(N,X.x,X.y,X.z),Q.setXYZ(R,H.x,H.y,H.z)}else for(let V=0,U=Z.count;V<U;V+=3)$.fromBufferAttribute(Z,V+0),W.fromBufferAttribute(Z,V+1),Y.fromBufferAttribute(Z,V+2),q.subVectors(Y,W),G.subVectors($,W),q.cross(G),Q.setXYZ(V+0,q.x,q.y,q.z),Q.setXYZ(V+1,q.x,q.y,q.z),Q.setXYZ(V+2,q.x,q.y,q.z);this.normalizeNormals(),Q.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Z=0,Q=J.count;Z<Q;Z++)I8.fromBufferAttribute(J,Z),I8.normalize(),J.setXYZ(Z,I8.x,I8.y,I8.z)}toNonIndexed(){function J(K,X){let{array:H,itemSize:q,normalized:G}=K,V=new H.constructor(X.length*q),U=0,F=0;for(let N=0,R=X.length;N<R;N++){if(K.isInterleavedBufferAttribute)U=X[N]*K.data.stride+K.offset;else U=X[N]*q;for(let E=0;E<q;E++)V[F++]=H[U++]}return new O8(V,q,G)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Z=new V8,Q=this.index.array,$=this.attributes;for(let K in $){let X=$[K],H=J(X,Q);Z.setAttribute(K,H)}let W=this.morphAttributes;for(let K in W){let X=[],H=W[K];for(let q=0,G=H.length;q<G;q++){let V=H[q],U=J(V,Q);X.push(U)}Z.morphAttributes[K]=X}Z.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;for(let K=0,X=Y.length;K<X;K++){let H=Y[K];Z.addGroup(H.start,H.count,H.materialIndex)}return Z}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let X=this.parameters;for(let H in X)if(X[H]!==void 0)J[H]=X[H];return J}J.data={attributes:{}};let Z=this.index;if(Z!==null)J.data.index={type:Z.array.constructor.name,array:Array.prototype.slice.call(Z.array)};let Q=this.attributes;for(let X in Q){let H=Q[X];J.data.attributes[X]=H.toJSON(J.data)}let $={},W=!1;for(let X in this.morphAttributes){let H=this.morphAttributes[X],q=[];for(let G=0,V=H.length;G<V;G++){let U=H[G];q.push(U.toJSON(J.data))}if(q.length>0)$[X]=q,W=!0}if(W)J.data.morphAttributes=$,J.data.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;if(Y.length>0)J.data.groups=JSON.parse(JSON.stringify(Y));let K=this.boundingSphere;if(K!==null)J.data.boundingSphere={center:K.center.toArray(),radius:K.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Z={};this.name=J.name;let Q=J.index;if(Q!==null)this.setIndex(Q.clone(Z));let $=J.attributes;for(let H in $){let q=$[H];this.setAttribute(H,q.clone(Z))}let W=J.morphAttributes;for(let H in W){let q=[],G=W[H];for(let V=0,U=G.length;V<U;V++)q.push(G[V].clone(Z));this.morphAttributes[H]=q}this.morphTargetsRelative=J.morphTargetsRelative;let Y=J.groups;for(let H=0,q=Y.length;H<q;H++){let G=Y[H];this.addGroup(G.start,G.count,G.materialIndex)}let K=J.boundingBox;if(K!==null)this.boundingBox=K.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var qQ=new Y8,q6=new m7,G7=new e5,GQ=new w,U7=new w,V7=new w,F7=new w,IJ=new w,E7=new w,UQ=new w,D7=new w;class U0 extends D8{constructor(J=new V8,Z=new a8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){if(super.copy(J,Z),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let K=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=W}}}}getVertexPosition(J,Z){let Q=this.geometry,$=Q.attributes.position,W=Q.morphAttributes.position,Y=Q.morphTargetsRelative;Z.fromBufferAttribute($,J);let K=this.morphTargetInfluences;if(W&&K){E7.set(0,0,0);for(let X=0,H=W.length;X<H;X++){let q=K[X],G=W[X];if(q===0)continue;if(IJ.fromBufferAttribute(G,J),Y)E7.addScaledVector(IJ,q);else E7.addScaledVector(IJ.sub(Z),q)}Z.add(E7)}return Z}raycast(J,Z){let Q=this.geometry,$=this.material,W=this.matrixWorld;if($===void 0)return;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(G7.copy(Q.boundingSphere),G7.applyMatrix4(W),q6.copy(J.ray).recast(J.near),G7.containsPoint(q6.origin)===!1){if(q6.intersectSphere(G7,GQ)===null)return;if(q6.origin.distanceToSquared(GQ)>(J.far-J.near)**2)return}if(qQ.copy(W).invert(),q6.copy(J.ray).applyMatrix4(qQ),Q.boundingBox!==null){if(q6.intersectsBox(Q.boundingBox)===!1)return}this._computeIntersections(J,Z,q6)}_computeIntersections(J,Z,Q){let $,W=this.geometry,Y=this.material,K=W.index,X=W.attributes.position,H=W.attributes.uv,q=W.attributes.uv1,G=W.attributes.normal,V=W.groups,U=W.drawRange;if(K!==null)if(Array.isArray(Y))for(let F=0,N=V.length;F<N;F++){let R=V[F],E=Y[R.materialIndex],D=Math.max(R.start,U.start),M=Math.min(K.count,Math.min(R.start+R.count,U.start+U.count));for(let O=D,C=M;O<C;O+=3){let A=K.getX(O),k=K.getX(O+1),L=K.getX(O+2);if($=N7(this,E,J,Q,H,q,G,A,k,L),$)$.faceIndex=Math.floor(O/3),$.face.materialIndex=R.materialIndex,Z.push($)}}else{let F=Math.max(0,U.start),N=Math.min(K.count,U.start+U.count);for(let R=F,E=N;R<E;R+=3){let D=K.getX(R),M=K.getX(R+1),O=K.getX(R+2);if($=N7(this,Y,J,Q,H,q,G,D,M,O),$)$.faceIndex=Math.floor(R/3),Z.push($)}}else if(X!==void 0)if(Array.isArray(Y))for(let F=0,N=V.length;F<N;F++){let R=V[F],E=Y[R.materialIndex],D=Math.max(R.start,U.start),M=Math.min(X.count,Math.min(R.start+R.count,U.start+U.count));for(let O=D,C=M;O<C;O+=3){let A=O,k=O+1,L=O+2;if($=N7(this,E,J,Q,H,q,G,A,k,L),$)$.faceIndex=Math.floor(O/3),$.face.materialIndex=R.materialIndex,Z.push($)}}else{let F=Math.max(0,U.start),N=Math.min(X.count,U.start+U.count);for(let R=F,E=N;R<E;R+=3){let D=R,M=R+1,O=R+2;if($=N7(this,Y,J,Q,H,q,G,D,M,O),$)$.faceIndex=Math.floor(R/3),Z.push($)}}}}function B4(J,Z,Q,$,W,Y,K,X){let H;if(Z.side===1)H=$.intersectTriangle(K,Y,W,!0,X);else H=$.intersectTriangle(W,Y,K,Z.side===0,X);if(H===null)return null;D7.copy(X),D7.applyMatrix4(J.matrixWorld);let q=Q.ray.origin.distanceTo(D7);if(q<Q.near||q>Q.far)return null;return{distance:q,point:D7.clone(),object:J}}function N7(J,Z,Q,$,W,Y,K,X,H,q){J.getVertexPosition(X,U7),J.getVertexPosition(H,V7),J.getVertexPosition(q,F7);let G=B4(J,Z,Q,$,U7,V7,F7,UQ);if(G){let V=new w;if(Q5.getBarycoord(UQ,U7,V7,F7,V),W)G.uv=Q5.getInterpolatedAttribute(W,X,H,q,V,new t);if(Y)G.uv1=Q5.getInterpolatedAttribute(Y,X,H,q,V,new t);if(K){if(G.normal=Q5.getInterpolatedAttribute(K,X,H,q,V,new w),G.normal.dot($.direction)>0)G.normal.multiplyScalar(-1)}let U={a:X,b:H,c:q,normal:new w,materialIndex:0};Q5.getNormal(U7,V7,F7,U.normal),G.face=U,G.barycoord=V}return G}class b8 extends V8{constructor(J=1,Z=1,Q=1,$=1,W=1,Y=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Z,depth:Q,widthSegments:$,heightSegments:W,depthSegments:Y};let K=this;$=Math.floor($),W=Math.floor(W),Y=Math.floor(Y);let X=[],H=[],q=[],G=[],V=0,U=0;F("z","y","x",-1,-1,Q,Z,J,Y,W,0),F("z","y","x",1,-1,Q,Z,-J,Y,W,1),F("x","z","y",1,1,J,Q,Z,$,Y,2),F("x","z","y",1,-1,J,Q,-Z,$,Y,3),F("x","y","z",1,-1,J,Z,Q,$,W,4),F("x","y","z",-1,-1,J,Z,-Q,$,W,5),this.setIndex(X),this.setAttribute("position",new e0(H,3)),this.setAttribute("normal",new e0(q,3)),this.setAttribute("uv",new e0(G,2));function F(N,R,E,D,M,O,C,A,k,L,v){let z=O/k,B=C/L,S=O/2,x=C/2,h=A/2,p=k+1,n=L+1,m=0,a=0,l=new w;for(let E0=0;E0<n;E0++){let D0=E0*B-x;for(let f0=0;f0<p;f0++){let d0=f0*z-S;l[N]=d0*D,l[R]=D0*M,l[E]=h,H.push(l.x,l.y,l.z),l[N]=0,l[R]=0,l[E]=A>0?1:-1,q.push(l.x,l.y,l.z),G.push(f0/k),G.push(1-E0/L),m+=1}}for(let E0=0;E0<L;E0++)for(let D0=0;D0<k;D0++){let f0=V+D0+p*E0,d0=V+D0+p*(E0+1),o=V+(D0+1)+p*(E0+1),X0=V+(D0+1)+p*E0;X.push(f0,d0,X0),X.push(d0,o,X0),a+=6}K.addGroup(U,a,v),U+=a,V+=m}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new b8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function o6(J){let Z={};for(let Q in J){Z[Q]={};for(let $ in J[Q]){let W=J[Q][$];if(W&&(W.isColor||W.isMatrix3||W.isMatrix4||W.isVector2||W.isVector3||W.isVector4||W.isTexture||W.isQuaternion))if(W.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Z[Q][$]=null;else Z[Q][$]=W.clone();else if(Array.isArray(W))Z[Q][$]=W.slice();else Z[Q][$]=W}}return Z}function l8(J){let Z={};for(let Q=0;Q<J.length;Q++){let $=o6(J[Q]);for(let W in $)Z[W]=$[W]}return Z}function _4(J){let Z=[];for(let Q=0;Q<J.length;Q++)Z.push(J[Q].clone());return Z}function R$(J){let Z=J.getRenderTarget();if(Z===null)return J.outputColorSpace;if(Z.isXRRenderTarget===!0)return Z.texture.colorSpace;return t0.workingColorSpace}var J6={clone:o6,merge:l8},L4=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C4=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _8 extends f5{static get type(){return"ShaderMaterial"}constructor(J){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L4,this.fragmentShader=C4,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=o6(J.uniforms),this.uniformsGroups=_4(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Z=super.toJSON(J);Z.glslVersion=this.glslVersion,Z.uniforms={};for(let $ in this.uniforms){let Y=this.uniforms[$].value;if(Y&&Y.isTexture)Z.uniforms[$]={type:"t",value:Y.toJSON(J).uuid};else if(Y&&Y.isColor)Z.uniforms[$]={type:"c",value:Y.getHex()};else if(Y&&Y.isVector2)Z.uniforms[$]={type:"v2",value:Y.toArray()};else if(Y&&Y.isVector3)Z.uniforms[$]={type:"v3",value:Y.toArray()};else if(Y&&Y.isVector4)Z.uniforms[$]={type:"v4",value:Y.toArray()};else if(Y&&Y.isMatrix3)Z.uniforms[$]={type:"m3",value:Y.toArray()};else if(Y&&Y.isMatrix4)Z.uniforms[$]={type:"m4",value:Y.toArray()};else Z.uniforms[$]={value:Y}}if(Object.keys(this.defines).length>0)Z.defines=this.defines;Z.vertexShader=this.vertexShader,Z.fragmentShader=this.fragmentShader,Z.lights=this.lights,Z.clipping=this.clipping;let Q={};for(let $ in this.extensions)if(this.extensions[$]===!0)Q[$]=!0;if(Object.keys(Q).length>0)Z.extensions=Q;return Z}}class QZ extends D8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Y8,this.projectionMatrix=new Y8,this.projectionMatrixInverse=new Y8,this.coordinateSystem=2000}copy(J,Z){return super.copy(J,Z),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Z){super.updateWorldMatrix(J,Z),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var o5=new w,VQ=new t,FQ=new t;class d8 extends QZ{constructor(J=50,Z=1,Q=0.1,$=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Q,this.far=$,this.focus=10,this.aspect=Z,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Z=0.5*this.getFilmHeight()/J;this.fov=S9*2*Math.atan(Z),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(k9*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return S9*2*Math.atan(Math.tan(k9*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Z,Q){o5.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(o5.x,o5.y).multiplyScalar(-J/o5.z),o5.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(o5.x,o5.y).multiplyScalar(-J/o5.z)}getViewSize(J,Z){return this.getViewBounds(J,VQ,FQ),Z.subVectors(FQ,VQ)}setViewOffset(J,Z,Q,$,W,Y){if(this.aspect=J/Z,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=Q,this.view.offsetY=$,this.view.width=W,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Z=J*Math.tan(k9*0.5*this.fov)/this.zoom,Q=2*Z,$=this.aspect*Q,W=-0.5*$,Y=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:H}=Y;W+=Y.offsetX*$/X,Z-=Y.offsetY*Q/H,$*=Y.width/X,Q*=Y.height/H}let K=this.filmOffset;if(K!==0)W+=J*K/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+$,Z,Z-Q,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.fov=this.fov,Z.object.zoom=this.zoom,Z.object.near=this.near,Z.object.far=this.far,Z.object.focus=this.focus,Z.object.aspect=this.aspect,this.view!==null)Z.object.view=Object.assign({},this.view);return Z.object.filmGauge=this.filmGauge,Z.object.filmOffset=this.filmOffset,Z}}var b6=-90,p6=1;class M$ extends D8{constructor(J,Z,Q){super();this.type="CubeCamera",this.renderTarget=Q,this.coordinateSystem=null,this.activeMipmapLevel=0;let $=new d8(b6,p6,J,Z);$.layers=this.layers,this.add($);let W=new d8(b6,p6,J,Z);W.layers=this.layers,this.add(W);let Y=new d8(b6,p6,J,Z);Y.layers=this.layers,this.add(Y);let K=new d8(b6,p6,J,Z);K.layers=this.layers,this.add(K);let X=new d8(b6,p6,J,Z);X.layers=this.layers,this.add(X);let H=new d8(b6,p6,J,Z);H.layers=this.layers,this.add(H)}updateCoordinateSystem(){let J=this.coordinateSystem,Z=this.children.concat(),[Q,$,W,Y,K,X]=Z;for(let H of Z)this.remove(H);if(J===2000)Q.up.set(0,1,0),Q.lookAt(1,0,0),$.up.set(0,1,0),$.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),Y.up.set(0,0,1),Y.lookAt(0,-1,0),K.up.set(0,1,0),K.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)Q.up.set(0,-1,0),Q.lookAt(-1,0,0),$.up.set(0,-1,0),$.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),Y.up.set(0,0,-1),Y.lookAt(0,-1,0),K.up.set(0,-1,0),K.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let H of Z)this.add(H),H.updateMatrixWorld()}update(J,Z){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Q,activeMipmapLevel:$}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,Y,K,X,H,q]=this.children,G=J.getRenderTarget(),V=J.getActiveCubeFace(),U=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let N=Q.texture.generateMipmaps;Q.texture.generateMipmaps=!1,J.setRenderTarget(Q,0,$),J.render(Z,W),J.setRenderTarget(Q,1,$),J.render(Z,Y),J.setRenderTarget(Q,2,$),J.render(Z,K),J.setRenderTarget(Q,3,$),J.render(Z,X),J.setRenderTarget(Q,4,$),J.render(Z,H),Q.texture.generateMipmaps=N,J.setRenderTarget(Q,5,$),J.render(Z,q),J.setRenderTarget(G,V,U),J.xr.enabled=F,Q.texture.needsPMREMUpdate=!0}}class $Z extends x8{constructor(J,Z,Q,$,W,Y,K,X,H,q){J=J!==void 0?J:[],Z=Z!==void 0?Z:301;super(J,Z,Q,$,W,Y,K,X,H,q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class z$ extends h8{constructor(J=1,Z={}){super(J,J,Z);this.isWebGLCubeRenderTarget=!0;let Q={width:J,height:J,depth:1},$=[Q,Q,Q,Q,Q,Q];this.texture=new $Z($,Z.mapping,Z.wrapS,Z.wrapT,Z.magFilter,Z.minFilter,Z.format,Z.type,Z.anisotropy,Z.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Z.generateMipmaps!==void 0?Z.generateMipmaps:!1,this.texture.minFilter=Z.minFilter!==void 0?Z.minFilter:1006}fromEquirectangularTexture(J,Z){this.texture.type=Z.type,this.texture.colorSpace=Z.colorSpace,this.texture.generateMipmaps=Z.generateMipmaps,this.texture.minFilter=Z.minFilter,this.texture.magFilter=Z.magFilter;let Q={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},$=new b8(5,5,5),W=new _8({name:"CubemapFromEquirect",uniforms:o6(Q.uniforms),vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader,side:1,blending:0});W.uniforms.tEquirect.value=Z;let Y=new U0($,W),K=Z.minFilter;if(Z.minFilter===1008)Z.minFilter=1006;return new M$(1,10,this).update(J,Y),Z.minFilter=K,Y.geometry.dispose(),Y.material.dispose(),this}clear(J,Z,Q,$){let W=J.getRenderTarget();for(let Y=0;Y<6;Y++)J.setRenderTarget(this,Y),J.clear(Z,Q,$);J.setRenderTarget(W)}}var TJ=new w,k4=new w,P4=new s0;class a5{constructor(J=new w(1,0,0),Z=0){this.isPlane=!0,this.normal=J,this.constant=Z}set(J,Z){return this.normal.copy(J),this.constant=Z,this}setComponents(J,Z,Q,$){return this.normal.set(J,Z,Q),this.constant=$,this}setFromNormalAndCoplanarPoint(J,Z){return this.normal.copy(J),this.constant=-Z.dot(this.normal),this}setFromCoplanarPoints(J,Z,Q){let $=TJ.subVectors(Q,Z).cross(k4.subVectors(J,Z)).normalize();return this.setFromNormalAndCoplanarPoint($,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Z){return Z.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Z){let Q=J.delta(TJ),$=this.normal.dot(Q);if($===0){if(this.distanceToPoint(J.start)===0)return Z.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/$;if(W<0||W>1)return null;return Z.copy(J.start).addScaledVector(Q,W)}intersectsLine(J){let Z=this.distanceToPoint(J.start),Q=this.distanceToPoint(J.end);return Z<0&&Q>0||Q<0&&Z>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Z){let Q=Z||P4.getNormalMatrix(J),$=this.coplanarPoint(TJ).applyMatrix4(J),W=this.normal.applyMatrix3(Q).normalize();return this.constant=-$.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var G6=new e5,O7=new w;class l7{constructor(J=new a5,Z=new a5,Q=new a5,$=new a5,W=new a5,Y=new a5){this.planes=[J,Z,Q,$,W,Y]}set(J,Z,Q,$,W,Y){let K=this.planes;return K[0].copy(J),K[1].copy(Z),K[2].copy(Q),K[3].copy($),K[4].copy(W),K[5].copy(Y),this}copy(J){let Z=this.planes;for(let Q=0;Q<6;Q++)Z[Q].copy(J.planes[Q]);return this}setFromProjectionMatrix(J,Z=2000){let Q=this.planes,$=J.elements,W=$[0],Y=$[1],K=$[2],X=$[3],H=$[4],q=$[5],G=$[6],V=$[7],U=$[8],F=$[9],N=$[10],R=$[11],E=$[12],D=$[13],M=$[14],O=$[15];if(Q[0].setComponents(X-W,V-H,R-U,O-E).normalize(),Q[1].setComponents(X+W,V+H,R+U,O+E).normalize(),Q[2].setComponents(X+Y,V+q,R+F,O+D).normalize(),Q[3].setComponents(X-Y,V-q,R-F,O-D).normalize(),Q[4].setComponents(X-K,V-G,R-N,O-M).normalize(),Z===2000)Q[5].setComponents(X+K,V+G,R+N,O+M).normalize();else if(Z===2001)Q[5].setComponents(K,G,N,M).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Z);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();G6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Z=J.geometry;if(Z.boundingSphere===null)Z.computeBoundingSphere();G6.copy(Z.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(G6)}intersectsSprite(J){return G6.center.set(0,0,0),G6.radius=0.7071067811865476,G6.applyMatrix4(J.matrixWorld),this.intersectsSphere(G6)}intersectsSphere(J){let Z=this.planes,Q=J.center,$=-J.radius;for(let W=0;W<6;W++)if(Z[W].distanceToPoint(Q)<$)return!1;return!0}intersectsBox(J){let Z=this.planes;for(let Q=0;Q<6;Q++){let $=Z[Q];if(O7.x=$.normal.x>0?J.max.x:J.min.x,O7.y=$.normal.y>0?J.max.y:J.min.y,O7.z=$.normal.z>0?J.max.z:J.min.z,$.distanceToPoint(O7)<0)return!1}return!0}containsPoint(J){let Z=this.planes;for(let Q=0;Q<6;Q++)if(Z[Q].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function B$(){let J=null,Z=!1,Q=null,$=null;function W(Y,K){Q(Y,K),$=J.requestAnimationFrame(W)}return{start:function(){if(Z===!0)return;if(Q===null)return;$=J.requestAnimationFrame(W),Z=!0},stop:function(){J.cancelAnimationFrame($),Z=!1},setAnimationLoop:function(Y){Q=Y},setContext:function(Y){J=Y}}}function A4(J){let Z=new WeakMap;function Q(X,H){let{array:q,usage:G}=X,V=q.byteLength,U=J.createBuffer();J.bindBuffer(H,U),J.bufferData(H,q,G),X.onUploadCallback();let F;if(q instanceof Float32Array)F=J.FLOAT;else if(q instanceof Uint16Array)if(X.isFloat16BufferAttribute)F=J.HALF_FLOAT;else F=J.UNSIGNED_SHORT;else if(q instanceof Int16Array)F=J.SHORT;else if(q instanceof Uint32Array)F=J.UNSIGNED_INT;else if(q instanceof Int32Array)F=J.INT;else if(q instanceof Int8Array)F=J.BYTE;else if(q instanceof Uint8Array)F=J.UNSIGNED_BYTE;else if(q instanceof Uint8ClampedArray)F=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+q);return{buffer:U,type:F,bytesPerElement:q.BYTES_PER_ELEMENT,version:X.version,size:V}}function $(X,H,q){let{array:G,updateRanges:V}=H;if(J.bindBuffer(q,X),V.length===0)J.bufferSubData(q,0,G);else{V.sort((F,N)=>F.start-N.start);let U=0;for(let F=1;F<V.length;F++){let N=V[U],R=V[F];if(R.start<=N.start+N.count+1)N.count=Math.max(N.count,R.start+R.count-N.start);else++U,V[U]=R}V.length=U+1;for(let F=0,N=V.length;F<N;F++){let R=V[F];J.bufferSubData(q,R.start*G.BYTES_PER_ELEMENT,G,R.start,R.count)}H.clearUpdateRanges()}H.onUploadCallback()}function W(X){if(X.isInterleavedBufferAttribute)X=X.data;return Z.get(X)}function Y(X){if(X.isInterleavedBufferAttribute)X=X.data;let H=Z.get(X);if(H)J.deleteBuffer(H.buffer),Z.delete(X)}function K(X,H){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let G=Z.get(X);if(!G||G.version<X.version)Z.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let q=Z.get(X);if(q===void 0)Z.set(X,Q(X,H));else if(q.version<X.version){if(q.size!==X.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(q.buffer,X,H),q.version=X.version}}return{get:W,remove:Y,update:K}}class y5 extends V8{constructor(J=1,Z=1,Q=1,$=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Z,widthSegments:Q,heightSegments:$};let W=J/2,Y=Z/2,K=Math.floor(Q),X=Math.floor($),H=K+1,q=X+1,G=J/K,V=Z/X,U=[],F=[],N=[],R=[];for(let E=0;E<q;E++){let D=E*V-Y;for(let M=0;M<H;M++){let O=M*G-W;F.push(O,-D,0),N.push(0,0,1),R.push(M/K),R.push(1-E/X)}}for(let E=0;E<X;E++)for(let D=0;D<K;D++){let M=D+H*E,O=D+H*(E+1),C=D+1+H*(E+1),A=D+1+H*E;U.push(M,O,A),U.push(O,C,A)}this.setIndex(U),this.setAttribute("position",new e0(F,3)),this.setAttribute("normal",new e0(N,3)),this.setAttribute("uv",new e0(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new y5(J.width,J.height,J.widthSegments,J.heightSegments)}}var w4=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I4=`#ifdef USE_ALPHAHASH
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
#endif`,T4=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S4=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v4=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j4=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f4=`#ifdef USE_AOMAP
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
#endif`,y4=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x4=`#ifdef USE_BATCHING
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
#endif`,h4=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b4=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p4=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g4=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u4=`#ifdef USE_IRIDESCENCE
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
#endif`,m4=`#ifdef USE_BUMPMAP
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
#endif`,l4=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n4=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s4=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,i4=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,o4=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a4=`#if defined( USE_COLOR_ALPHA )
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
#endif`,r4=`#define PI 3.141592653589793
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
} // validated`,t4=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,e4=`vec3 transformedNormal = objectNormal;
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
#endif`,J1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K1=`#ifdef USE_ENVMAP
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
#endif`,X1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,q1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D1=`#ifdef USE_GRADIENTMAP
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
}`,N1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M1=`uniform bool receiveShadow;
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
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,B1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k1=`PhysicalMaterial material;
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
#endif`,P1=`struct PhysicalMaterial {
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
}`,A1=`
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
#endif`,w1=`#if defined( RE_IndirectDiffuse )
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
#endif`,I1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h1=`#if defined( USE_POINTS_UV )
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
#endif`,b1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`#ifdef USE_MORPHTARGETS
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
#endif`,d1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a1=`#ifdef USE_NORMALMAP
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
#endif`,r1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,JY=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ZY=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,QY=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$Y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,WY=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,YY=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,KY=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,XY=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,HY=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,GY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UY=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,VY=`float getShadowMask() {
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
}`,FY=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,EY=`#ifdef USE_SKINNING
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
#endif`,DY=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NY=`#ifdef USE_SKINNING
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
#endif`,OY=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,RY=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,MY=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zY=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,BY=`#ifdef USE_TRANSMISSION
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
#endif`,_Y=`#ifdef USE_TRANSMISSION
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
#endif`,LY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PY=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,AY=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wY=`uniform sampler2D t2D;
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
}`,IY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TY=`#ifdef ENVMAP_TYPE_CUBE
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
}`,SY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vY=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jY=`#include <common>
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
}`,fY=`#if DEPTH_PACKING == 3200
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
}`,yY=`#define DISTANCE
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
}`,xY=`#define DISTANCE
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
}`,hY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bY=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pY=`uniform float scale;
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
}`,gY=`uniform vec3 diffuse;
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
}`,uY=`#include <common>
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
}`,mY=`uniform vec3 diffuse;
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
}`,lY=`#define LAMBERT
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
}`,dY=`#define LAMBERT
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
}`,cY=`#define MATCAP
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
}`,nY=`#define MATCAP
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
}`,sY=`#define NORMAL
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
}`,iY=`#define NORMAL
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
}`,oY=`#define PHONG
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
}`,aY=`#define PHONG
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
}`,rY=`#define STANDARD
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
}`,tY=`#define STANDARD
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
}`,eY=`#define TOON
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
}`,JK=`#define TOON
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
}`,ZK=`uniform float size;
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
}`,QK=`uniform vec3 diffuse;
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
}`,$K=`#include <common>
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
}`,WK=`uniform vec3 color;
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
}`,YK=`uniform float rotation;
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
}`,KK=`uniform vec3 diffuse;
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
}`,o0={alphahash_fragment:w4,alphahash_pars_fragment:I4,alphamap_fragment:T4,alphamap_pars_fragment:S4,alphatest_fragment:v4,alphatest_pars_fragment:j4,aomap_fragment:f4,aomap_pars_fragment:y4,batching_pars_vertex:x4,batching_vertex:h4,begin_vertex:b4,beginnormal_vertex:p4,bsdfs:g4,iridescence_fragment:u4,bumpmap_pars_fragment:m4,clipping_planes_fragment:l4,clipping_planes_pars_fragment:d4,clipping_planes_pars_vertex:c4,clipping_planes_vertex:n4,color_fragment:s4,color_pars_fragment:i4,color_pars_vertex:o4,color_vertex:a4,common:r4,cube_uv_reflection_fragment:t4,defaultnormal_vertex:e4,displacementmap_pars_vertex:J1,displacementmap_vertex:Z1,emissivemap_fragment:Q1,emissivemap_pars_fragment:$1,colorspace_fragment:W1,colorspace_pars_fragment:Y1,envmap_fragment:K1,envmap_common_pars_fragment:X1,envmap_pars_fragment:H1,envmap_pars_vertex:q1,envmap_physical_pars_fragment:z1,envmap_vertex:G1,fog_vertex:U1,fog_pars_vertex:V1,fog_fragment:F1,fog_pars_fragment:E1,gradientmap_pars_fragment:D1,lightmap_pars_fragment:N1,lights_lambert_fragment:O1,lights_lambert_pars_fragment:R1,lights_pars_begin:M1,lights_toon_fragment:B1,lights_toon_pars_fragment:_1,lights_phong_fragment:L1,lights_phong_pars_fragment:C1,lights_physical_fragment:k1,lights_physical_pars_fragment:P1,lights_fragment_begin:A1,lights_fragment_maps:w1,lights_fragment_end:I1,logdepthbuf_fragment:T1,logdepthbuf_pars_fragment:S1,logdepthbuf_pars_vertex:v1,logdepthbuf_vertex:j1,map_fragment:f1,map_pars_fragment:y1,map_particle_fragment:x1,map_particle_pars_fragment:h1,metalnessmap_fragment:b1,metalnessmap_pars_fragment:p1,morphinstance_vertex:g1,morphcolor_vertex:u1,morphnormal_vertex:m1,morphtarget_pars_vertex:l1,morphtarget_vertex:d1,normal_fragment_begin:c1,normal_fragment_maps:n1,normal_pars_fragment:s1,normal_pars_vertex:i1,normal_vertex:o1,normalmap_pars_fragment:a1,clearcoat_normal_fragment_begin:r1,clearcoat_normal_fragment_maps:t1,clearcoat_pars_fragment:e1,iridescence_pars_fragment:JY,opaque_fragment:ZY,packing:QY,premultiplied_alpha_fragment:$Y,project_vertex:WY,dithering_fragment:YY,dithering_pars_fragment:KY,roughnessmap_fragment:XY,roughnessmap_pars_fragment:HY,shadowmap_pars_fragment:qY,shadowmap_pars_vertex:GY,shadowmap_vertex:UY,shadowmask_pars_fragment:VY,skinbase_vertex:FY,skinning_pars_vertex:EY,skinning_vertex:DY,skinnormal_vertex:NY,specularmap_fragment:OY,specularmap_pars_fragment:RY,tonemapping_fragment:MY,tonemapping_pars_fragment:zY,transmission_fragment:BY,transmission_pars_fragment:_Y,uv_pars_fragment:LY,uv_pars_vertex:CY,uv_vertex:kY,worldpos_vertex:PY,background_vert:AY,background_frag:wY,backgroundCube_vert:IY,backgroundCube_frag:TY,cube_vert:SY,cube_frag:vY,depth_vert:jY,depth_frag:fY,distanceRGBA_vert:yY,distanceRGBA_frag:xY,equirect_vert:hY,equirect_frag:bY,linedashed_vert:pY,linedashed_frag:gY,meshbasic_vert:uY,meshbasic_frag:mY,meshlambert_vert:lY,meshlambert_frag:dY,meshmatcap_vert:cY,meshmatcap_frag:nY,meshnormal_vert:sY,meshnormal_frag:iY,meshphong_vert:oY,meshphong_frag:aY,meshphysical_vert:rY,meshphysical_frag:tY,meshtoon_vert:eY,meshtoon_frag:JK,points_vert:ZK,points_frag:QK,shadow_vert:$K,shadow_frag:WK,sprite_vert:YK,sprite_frag:KK},N0={common:{diffuse:{value:new P0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new s0},alphaMap:{value:null},alphaMapTransform:{value:new s0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new s0}},envmap:{envMap:{value:null},envMapRotation:{value:new s0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new s0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new s0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new s0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new s0},normalScale:{value:new t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new s0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new s0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new s0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new s0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new P0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new P0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new s0},alphaTest:{value:0},uvTransform:{value:new s0}},sprite:{diffuse:{value:new P0(16777215)},opacity:{value:1},center:{value:new t(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new s0},alphaMap:{value:null},alphaMapTransform:{value:new s0},alphaTest:{value:0}}},R5={basic:{uniforms:l8([N0.common,N0.specularmap,N0.envmap,N0.aomap,N0.lightmap,N0.fog]),vertexShader:o0.meshbasic_vert,fragmentShader:o0.meshbasic_frag},lambert:{uniforms:l8([N0.common,N0.specularmap,N0.envmap,N0.aomap,N0.lightmap,N0.emissivemap,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.fog,N0.lights,{emissive:{value:new P0(0)}}]),vertexShader:o0.meshlambert_vert,fragmentShader:o0.meshlambert_frag},phong:{uniforms:l8([N0.common,N0.specularmap,N0.envmap,N0.aomap,N0.lightmap,N0.emissivemap,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.fog,N0.lights,{emissive:{value:new P0(0)},specular:{value:new P0(1118481)},shininess:{value:30}}]),vertexShader:o0.meshphong_vert,fragmentShader:o0.meshphong_frag},standard:{uniforms:l8([N0.common,N0.envmap,N0.aomap,N0.lightmap,N0.emissivemap,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.roughnessmap,N0.metalnessmap,N0.fog,N0.lights,{emissive:{value:new P0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:o0.meshphysical_vert,fragmentShader:o0.meshphysical_frag},toon:{uniforms:l8([N0.common,N0.aomap,N0.lightmap,N0.emissivemap,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.gradientmap,N0.fog,N0.lights,{emissive:{value:new P0(0)}}]),vertexShader:o0.meshtoon_vert,fragmentShader:o0.meshtoon_frag},matcap:{uniforms:l8([N0.common,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.fog,{matcap:{value:null}}]),vertexShader:o0.meshmatcap_vert,fragmentShader:o0.meshmatcap_frag},points:{uniforms:l8([N0.points,N0.fog]),vertexShader:o0.points_vert,fragmentShader:o0.points_frag},dashed:{uniforms:l8([N0.common,N0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:o0.linedashed_vert,fragmentShader:o0.linedashed_frag},depth:{uniforms:l8([N0.common,N0.displacementmap]),vertexShader:o0.depth_vert,fragmentShader:o0.depth_frag},normal:{uniforms:l8([N0.common,N0.bumpmap,N0.normalmap,N0.displacementmap,{opacity:{value:1}}]),vertexShader:o0.meshnormal_vert,fragmentShader:o0.meshnormal_frag},sprite:{uniforms:l8([N0.sprite,N0.fog]),vertexShader:o0.sprite_vert,fragmentShader:o0.sprite_frag},background:{uniforms:{uvTransform:{value:new s0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:o0.background_vert,fragmentShader:o0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new s0}},vertexShader:o0.backgroundCube_vert,fragmentShader:o0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:o0.cube_vert,fragmentShader:o0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:o0.equirect_vert,fragmentShader:o0.equirect_frag},distanceRGBA:{uniforms:l8([N0.common,N0.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:o0.distanceRGBA_vert,fragmentShader:o0.distanceRGBA_frag},shadow:{uniforms:l8([N0.lights,N0.fog,{color:{value:new P0(0)},opacity:{value:1}}]),vertexShader:o0.shadow_vert,fragmentShader:o0.shadow_frag}};R5.physical={uniforms:l8([R5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new s0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new s0},clearcoatNormalScale:{value:new t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new s0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new s0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new s0},sheen:{value:0},sheenColor:{value:new P0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new s0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new s0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new s0},transmissionSamplerSize:{value:new t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new s0},attenuationDistance:{value:0},attenuationColor:{value:new P0(0)},specularColor:{value:new P0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new s0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new s0},anisotropyVector:{value:new t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new s0}}]),vertexShader:o0.meshphysical_vert,fragmentShader:o0.meshphysical_frag};var R7={r:0,b:0,g:0},U6=new z5,XK=new Y8;function HK(J,Z,Q,$,W,Y,K){let X=new P0(0),H=Y===!0?0:1,q,G,V=null,U=0,F=null;function N(M){let O=M.isScene===!0?M.background:null;if(O&&O.isTexture)O=(M.backgroundBlurriness>0?Q:Z).get(O);return O}function R(M){let O=!1,C=N(M);if(C===null)D(X,H);else if(C&&C.isColor)D(C,1),O=!0;let A=J.xr.getEnvironmentBlendMode();if(A==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(A==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||O)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function E(M,O){let C=N(O);if(C&&(C.isCubeTexture||C.mapping===306)){if(G===void 0)G=new U0(new b8(1,1,1),new _8({name:"BackgroundCubeMaterial",uniforms:o6(R5.backgroundCube.uniforms),vertexShader:R5.backgroundCube.vertexShader,fragmentShader:R5.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),G.geometry.deleteAttribute("normal"),G.geometry.deleteAttribute("uv"),G.onBeforeRender=function(A,k,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(G.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(G);if(U6.copy(O.backgroundRotation),U6.x*=-1,U6.y*=-1,U6.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1)U6.y*=-1,U6.z*=-1;if(G.material.uniforms.envMap.value=C,G.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,G.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,G.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,G.material.uniforms.backgroundRotation.value.setFromMatrix4(XK.makeRotationFromEuler(U6)),G.material.toneMapped=t0.getTransfer(C.colorSpace)!=="srgb",V!==C||U!==C.version||F!==J.toneMapping)G.material.needsUpdate=!0,V=C,U=C.version,F=J.toneMapping;G.layers.enableAll(),M.unshift(G,G.geometry,G.material,0,0,null)}else if(C&&C.isTexture){if(q===void 0)q=new U0(new y5(2,2),new _8({name:"BackgroundMaterial",uniforms:o6(R5.background.uniforms),vertexShader:R5.background.vertexShader,fragmentShader:R5.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),q.geometry.deleteAttribute("normal"),Object.defineProperty(q.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(q);if(q.material.uniforms.t2D.value=C,q.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,q.material.toneMapped=t0.getTransfer(C.colorSpace)!=="srgb",C.matrixAutoUpdate===!0)C.updateMatrix();if(q.material.uniforms.uvTransform.value.copy(C.matrix),V!==C||U!==C.version||F!==J.toneMapping)q.material.needsUpdate=!0,V=C,U=C.version,F=J.toneMapping;q.layers.enableAll(),M.unshift(q,q.geometry,q.material,0,0,null)}}function D(M,O){M.getRGB(R7,R$(J)),$.buffers.color.setClear(R7.r,R7.g,R7.b,O,K)}return{getClearColor:function(){return X},setClearColor:function(M,O=1){X.set(M),H=O,D(X,H)},getClearAlpha:function(){return H},setClearAlpha:function(M){H=M,D(X,H)},render:R,addToRenderList:E}}function qK(J,Z){let Q=J.getParameter(J.MAX_VERTEX_ATTRIBS),$={},W=U(null),Y=W,K=!1;function X(B,S,x,h,p){let n=!1,m=V(h,x,S);if(Y!==m)Y=m,q(Y.object);if(n=F(B,h,x,p),n)N(B,h,x,p);if(p!==null)Z.update(p,J.ELEMENT_ARRAY_BUFFER);if(n||K){if(K=!1,C(B,S,x,h),p!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Z.get(p).buffer)}}function H(){return J.createVertexArray()}function q(B){return J.bindVertexArray(B)}function G(B){return J.deleteVertexArray(B)}function V(B,S,x){let h=x.wireframe===!0,p=$[B.id];if(p===void 0)p={},$[B.id]=p;let n=p[S.id];if(n===void 0)n={},p[S.id]=n;let m=n[h];if(m===void 0)m=U(H()),n[h]=m;return m}function U(B){let S=[],x=[],h=[];for(let p=0;p<Q;p++)S[p]=0,x[p]=0,h[p]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:x,attributeDivisors:h,object:B,attributes:{},index:null}}function F(B,S,x,h){let p=Y.attributes,n=S.attributes,m=0,a=x.getAttributes();for(let l in a)if(a[l].location>=0){let D0=p[l],f0=n[l];if(f0===void 0){if(l==="instanceMatrix"&&B.instanceMatrix)f0=B.instanceMatrix;if(l==="instanceColor"&&B.instanceColor)f0=B.instanceColor}if(D0===void 0)return!0;if(D0.attribute!==f0)return!0;if(f0&&D0.data!==f0.data)return!0;m++}if(Y.attributesNum!==m)return!0;if(Y.index!==h)return!0;return!1}function N(B,S,x,h){let p={},n=S.attributes,m=0,a=x.getAttributes();for(let l in a)if(a[l].location>=0){let D0=n[l];if(D0===void 0){if(l==="instanceMatrix"&&B.instanceMatrix)D0=B.instanceMatrix;if(l==="instanceColor"&&B.instanceColor)D0=B.instanceColor}let f0={};if(f0.attribute=D0,D0&&D0.data)f0.data=D0.data;p[l]=f0,m++}Y.attributes=p,Y.attributesNum=m,Y.index=h}function R(){let B=Y.newAttributes;for(let S=0,x=B.length;S<x;S++)B[S]=0}function E(B){D(B,0)}function D(B,S){let{newAttributes:x,enabledAttributes:h,attributeDivisors:p}=Y;if(x[B]=1,h[B]===0)J.enableVertexAttribArray(B),h[B]=1;if(p[B]!==S)J.vertexAttribDivisor(B,S),p[B]=S}function M(){let{newAttributes:B,enabledAttributes:S}=Y;for(let x=0,h=S.length;x<h;x++)if(S[x]!==B[x])J.disableVertexAttribArray(x),S[x]=0}function O(B,S,x,h,p,n,m){if(m===!0)J.vertexAttribIPointer(B,S,x,p,n);else J.vertexAttribPointer(B,S,x,h,p,n)}function C(B,S,x,h){R();let p=h.attributes,n=x.getAttributes(),m=S.defaultAttributeValues;for(let a in n){let l=n[a];if(l.location>=0){let E0=p[a];if(E0===void 0){if(a==="instanceMatrix"&&B.instanceMatrix)E0=B.instanceMatrix;if(a==="instanceColor"&&B.instanceColor)E0=B.instanceColor}if(E0!==void 0){let{normalized:D0,itemSize:f0}=E0,d0=Z.get(E0);if(d0===void 0)continue;let{buffer:o,type:X0,bytesPerElement:c}=d0,$0=X0===J.INT||X0===J.UNSIGNED_INT||E0.gpuType===1013;if(E0.isInterleavedBufferAttribute){let d=E0.data,K0=d.stride,W0=E0.offset;if(d.isInstancedInterleavedBuffer){for(let w0=0;w0<l.locationSize;w0++)D(l.location+w0,d.meshPerAttribute);if(B.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=d.meshPerAttribute*d.count}else for(let w0=0;w0<l.locationSize;w0++)E(l.location+w0);J.bindBuffer(J.ARRAY_BUFFER,o);for(let w0=0;w0<l.locationSize;w0++)O(l.location+w0,f0/l.locationSize,X0,D0,K0*c,(W0+f0/l.locationSize*w0)*c,$0)}else{if(E0.isInstancedBufferAttribute){for(let d=0;d<l.locationSize;d++)D(l.location+d,E0.meshPerAttribute);if(B.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=E0.meshPerAttribute*E0.count}else for(let d=0;d<l.locationSize;d++)E(l.location+d);J.bindBuffer(J.ARRAY_BUFFER,o);for(let d=0;d<l.locationSize;d++)O(l.location+d,f0/l.locationSize,X0,D0,f0*c,f0/l.locationSize*d*c,$0)}}else if(m!==void 0){let D0=m[a];if(D0!==void 0)switch(D0.length){case 2:J.vertexAttrib2fv(l.location,D0);break;case 3:J.vertexAttrib3fv(l.location,D0);break;case 4:J.vertexAttrib4fv(l.location,D0);break;default:J.vertexAttrib1fv(l.location,D0)}}}}M()}function A(){v();for(let B in $){let S=$[B];for(let x in S){let h=S[x];for(let p in h)G(h[p].object),delete h[p];delete S[x]}delete $[B]}}function k(B){if($[B.id]===void 0)return;let S=$[B.id];for(let x in S){let h=S[x];for(let p in h)G(h[p].object),delete h[p];delete S[x]}delete $[B.id]}function L(B){for(let S in $){let x=$[S];if(x[B.id]===void 0)continue;let h=x[B.id];for(let p in h)G(h[p].object),delete h[p];delete x[B.id]}}function v(){if(z(),K=!0,Y===W)return;Y=W,q(Y.object)}function z(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:X,reset:v,resetDefaultState:z,dispose:A,releaseStatesOfGeometry:k,releaseStatesOfProgram:L,initAttributes:R,enableAttribute:E,disableUnusedAttributes:M}}function GK(J,Z,Q){let $;function W(q){$=q}function Y(q,G){J.drawArrays($,q,G),Q.update(G,$,1)}function K(q,G,V){if(V===0)return;J.drawArraysInstanced($,q,G,V),Q.update(G,$,V)}function X(q,G,V){if(V===0)return;Z.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,q,0,G,0,V);let F=0;for(let N=0;N<V;N++)F+=G[N];Q.update(F,$,1)}function H(q,G,V,U){if(V===0)return;let F=Z.get("WEBGL_multi_draw");if(F===null)for(let N=0;N<q.length;N++)K(q[N],G[N],U[N]);else{F.multiDrawArraysInstancedWEBGL($,q,0,G,0,U,0,V);let N=0;for(let R=0;R<V;R++)N+=G[R]*U[R];Q.update(N,$,1)}}this.setMode=W,this.render=Y,this.renderInstances=K,this.renderMultiDraw=X,this.renderMultiDrawInstances=H}function UK(J,Z,Q,$){let W;function Y(){if(W!==void 0)return W;if(Z.has("EXT_texture_filter_anisotropic")===!0){let L=Z.get("EXT_texture_filter_anisotropic");W=J.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function K(L){if(L!==1023&&$.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(L){let v=L===1016&&(Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float"));if(L!==1009&&$.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==1015&&!v)return!1;return!0}function H(L){if(L==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";L="mediump"}if(L==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let q=Q.precision!==void 0?Q.precision:"highp",G=H(q);if(G!==q)console.warn("THREE.WebGLRenderer:",q,"not supported, using",G,"instead."),q=G;let V=Q.logarithmicDepthBuffer===!0,U=Q.reverseDepthBuffer===!0&&Z.has("EXT_clip_control"),F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),N=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),E=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),M=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),O=J.getParameter(J.MAX_VARYING_VECTORS),C=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),A=N>0,k=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Y,getMaxPrecision:H,textureFormatReadable:K,textureTypeReadable:X,precision:q,logarithmicDepthBuffer:V,reverseDepthBuffer:U,maxTextures:F,maxVertexTextures:N,maxTextureSize:R,maxCubemapSize:E,maxAttributes:D,maxVertexUniforms:M,maxVaryings:O,maxFragmentUniforms:C,vertexTextures:A,maxSamples:k}}function VK(J){let Z=this,Q=null,$=0,W=!1,Y=!1,K=new a5,X=new s0,H={value:null,needsUpdate:!1};this.uniform=H,this.numPlanes=0,this.numIntersection=0,this.init=function(V,U){let F=V.length!==0||U||$!==0||W;return W=U,$=V.length,F},this.beginShadows=function(){Y=!0,G(null)},this.endShadows=function(){Y=!1},this.setGlobalState=function(V,U){Q=G(V,U,0)},this.setState=function(V,U,F){let{clippingPlanes:N,clipIntersection:R,clipShadows:E}=V,D=J.get(V);if(!W||N===null||N.length===0||Y&&!E)if(Y)G(null);else q();else{let M=Y?0:$,O=M*4,C=D.clippingState||null;H.value=C,C=G(N,U,O,F);for(let A=0;A!==O;++A)C[A]=Q[A];D.clippingState=C,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=M}};function q(){if(H.value!==Q)H.value=Q,H.needsUpdate=$>0;Z.numPlanes=$,Z.numIntersection=0}function G(V,U,F,N){let R=V!==null?V.length:0,E=null;if(R!==0){if(E=H.value,N!==!0||E===null){let D=F+R*4,M=U.matrixWorldInverse;if(X.getNormalMatrix(M),E===null||E.length<D)E=new Float32Array(D);for(let O=0,C=F;O!==R;++O,C+=4)K.copy(V[O]).applyMatrix4(M,X),K.normal.toArray(E,C),E[C+3]=K.constant}H.value=E,H.needsUpdate=!0}return Z.numPlanes=R,Z.numIntersection=0,E}}function FK(J){let Z=new WeakMap;function Q(K,X){if(X===303)K.mapping=301;else if(X===304)K.mapping=302;return K}function $(K){if(K&&K.isTexture){let X=K.mapping;if(X===303||X===304)if(Z.has(K)){let H=Z.get(K).texture;return Q(H,K.mapping)}else{let H=K.image;if(H&&H.height>0){let q=new z$(H.height);return q.fromEquirectangularTexture(J,K),Z.set(K,q),K.addEventListener("dispose",W),Q(q.texture,K.mapping)}else return null}}return K}function W(K){let X=K.target;X.removeEventListener("dispose",W);let H=Z.get(X);if(H!==void 0)Z.delete(X),H.dispose()}function Y(){Z=new WeakMap}return{get:$,dispose:Y}}class h9 extends QZ{constructor(J=-1,Z=1,Q=1,$=-1,W=0.1,Y=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Z,this.top=Q,this.bottom=$,this.near=W,this.far=Y,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Z,Q,$,W,Y){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=Q,this.view.offsetY=$,this.view.width=W,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Z=(this.top-this.bottom)/(2*this.zoom),Q=(this.right+this.left)/2,$=(this.top+this.bottom)/2,W=Q-J,Y=Q+J,K=$+Z,X=$-Z;if(this.view!==null&&this.view.enabled){let H=(this.right-this.left)/this.view.fullWidth/this.zoom,q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=H*this.view.offsetX,Y=W+H*this.view.width,K-=q*this.view.offsetY,X=K-q*this.view.height}this.projectionMatrix.makeOrthographic(W,Y,K,X,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.zoom=this.zoom,Z.object.left=this.left,Z.object.right=this.right,Z.object.top=this.top,Z.object.bottom=this.bottom,Z.object.near=this.near,Z.object.far=this.far,this.view!==null)Z.object.view=Object.assign({},this.view);return Z}}var n6=4,EQ=[0.125,0.215,0.35,0.446,0.526,0.582],E6=20,SJ=new h9,DQ=new P0,vJ=null,jJ=0,fJ=0,yJ=!1,F6=(1+Math.sqrt(5))/2,g6=1/F6,NQ=[new w(-F6,g6,0),new w(F6,g6,0),new w(-g6,0,F6),new w(g6,0,F6),new w(0,F6,-g6),new w(0,F6,g6),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];class v9{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Z=0,Q=0.1,$=100){vJ=this._renderer.getRenderTarget(),jJ=this._renderer.getActiveCubeFace(),fJ=this._renderer.getActiveMipmapLevel(),yJ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let W=this._allocateTargets();if(W.depthBuffer=!0,this._sceneToCubeUV(J,Q,$,W),Z>0)this._blur(W,0,0,Z);return this._applyPMREM(W),this._cleanup(W),W}fromEquirectangular(J,Z=null){return this._fromTexture(J,Z)}fromCubemap(J,Z=null){return this._fromTexture(J,Z)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=MQ(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=RQ(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(vJ,jJ,fJ),this._renderer.xr.enabled=yJ,J.scissorTest=!1,M7(J,0,0,J.width,J.height)}_fromTexture(J,Z){if(J.mapping===301||J.mapping===302)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);vJ=this._renderer.getRenderTarget(),jJ=this._renderer.getActiveCubeFace(),fJ=this._renderer.getActiveMipmapLevel(),yJ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Q=Z||this._allocateTargets();return this._textureToCubeUV(J,Q),this._applyPMREM(Q),this._cleanup(Q),Q}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Z=4*this._cubeSize,Q={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},$=OQ(J,Z,Q);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Z){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=OQ(J,Z,Q);let{_lodMax:W}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=EK(W)),this._blurMaterial=DK(W,J,Z)}return $}_compileMaterial(J){let Z=new U0(this._lodPlanes[0],J);this._renderer.compile(Z,SJ)}_sceneToCubeUV(J,Z,Q,$){let K=new d8(90,1,Z,Q),X=[1,-1,1,1,1,1],H=[1,1,1,-1,-1,-1],q=this._renderer,G=q.autoClear,V=q.toneMapping;q.getClearColor(DQ),q.toneMapping=0,q.autoClear=!1;let U=new a8({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),F=new U0(new b8,U),N=!1,R=J.background;if(R){if(R.isColor)U.color.copy(R),J.background=null,N=!0}else U.color.copy(DQ),N=!0;for(let E=0;E<6;E++){let D=E%3;if(D===0)K.up.set(0,X[E],0),K.lookAt(H[E],0,0);else if(D===1)K.up.set(0,0,X[E]),K.lookAt(0,H[E],0);else K.up.set(0,X[E],0),K.lookAt(0,0,H[E]);let M=this._cubeSize;if(M7($,D*M,E>2?M:0,M,M),q.setRenderTarget($),N)q.render(F,K);q.render(J,K)}F.geometry.dispose(),F.material.dispose(),q.toneMapping=V,q.autoClear=G,J.background=R}_textureToCubeUV(J,Z){let Q=this._renderer,$=J.mapping===301||J.mapping===302;if($){if(this._cubemapMaterial===null)this._cubemapMaterial=MQ();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=RQ();let W=$?this._cubemapMaterial:this._equirectMaterial,Y=new U0(this._lodPlanes[0],W),K=W.uniforms;K.envMap.value=J;let X=this._cubeSize;M7(Z,0,0,3*X,2*X),Q.setRenderTarget(Z),Q.render(Y,SJ)}_applyPMREM(J){let Z=this._renderer,Q=Z.autoClear;Z.autoClear=!1;let $=this._lodPlanes.length;for(let W=1;W<$;W++){let Y=Math.sqrt(this._sigmas[W]*this._sigmas[W]-this._sigmas[W-1]*this._sigmas[W-1]),K=NQ[($-W-1)%NQ.length];this._blur(J,W-1,W,Y,K)}Z.autoClear=Q}_blur(J,Z,Q,$,W){let Y=this._pingPongRenderTarget;this._halfBlur(J,Y,Z,Q,$,"latitudinal",W),this._halfBlur(Y,J,Q,Q,$,"longitudinal",W)}_halfBlur(J,Z,Q,$,W,Y,K){let X=this._renderer,H=this._blurMaterial;if(Y!=="latitudinal"&&Y!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let q=3,G=new U0(this._lodPlanes[$],H),V=H.uniforms,U=this._sizeLods[Q]-1,F=isFinite(W)?Math.PI/(2*U):2*Math.PI/(2*E6-1),N=W/F,R=isFinite(W)?1+Math.floor(q*N):E6;if(R>E6)console.warn(`sigmaRadians, ${W}, is too large and will clip, as it requested ${R} samples when the maximum is set to ${E6}`);let E=[],D=0;for(let k=0;k<E6;++k){let L=k/N,v=Math.exp(-L*L/2);if(E.push(v),k===0)D+=v;else if(k<R)D+=2*v}for(let k=0;k<E.length;k++)E[k]=E[k]/D;if(V.envMap.value=J.texture,V.samples.value=R,V.weights.value=E,V.latitudinal.value=Y==="latitudinal",K)V.poleAxis.value=K;let{_lodMax:M}=this;V.dTheta.value=F,V.mipInt.value=M-Q;let O=this._sizeLods[$],C=3*O*($>M-n6?$-M+n6:0),A=4*(this._cubeSize-O);M7(Z,C,A,3*O,2*O),X.setRenderTarget(Z),X.render(G,SJ)}}function EK(J){let Z=[],Q=[],$=[],W=J,Y=J-n6+1+EQ.length;for(let K=0;K<Y;K++){let X=Math.pow(2,W);Q.push(X);let H=1/X;if(K>J-n6)H=EQ[K-J+n6-1];else if(K===0)H=0;$.push(H);let q=1/(X-2),G=-q,V=1+q,U=[G,G,V,G,V,V,G,G,V,V,G,V],F=6,N=6,R=3,E=2,D=1,M=new Float32Array(R*N*F),O=new Float32Array(E*N*F),C=new Float32Array(D*N*F);for(let k=0;k<F;k++){let L=k%3*2/3-1,v=k>2?0:-1,z=[L,v,0,L+0.6666666666666666,v,0,L+0.6666666666666666,v+1,0,L,v,0,L+0.6666666666666666,v+1,0,L,v+1,0];M.set(z,R*N*k),O.set(U,E*N*k);let B=[k,k,k,k,k,k];C.set(B,D*N*k)}let A=new V8;if(A.setAttribute("position",new O8(M,R)),A.setAttribute("uv",new O8(O,E)),A.setAttribute("faceIndex",new O8(C,D)),Z.push(A),W>n6)W--}return{lodPlanes:Z,sizeLods:Q,sigmas:$}}function OQ(J,Z,Q){let $=new h8(J,Z,Q);return $.texture.mapping=306,$.texture.name="PMREM.cubeUv",$.scissorTest=!0,$}function M7(J,Z,Q,$,W){J.viewport.set(Z,Q,$,W),J.scissor.set(Z,Q,$,W)}function DK(J,Z,Q){let $=new Float32Array(E6),W=new w(0,1,0);return new _8({name:"SphericalGaussianBlur",defines:{n:E6,CUBEUV_TEXEL_WIDTH:1/Z,CUBEUV_TEXEL_HEIGHT:1/Q,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:$},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:W}},vertexShader:WZ(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function RQ(){return new _8({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:WZ(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function MQ(){return new _8({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:WZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function WZ(){return`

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
	`}function NK(J){let Z=new WeakMap,Q=null;function $(X){if(X&&X.isTexture){let H=X.mapping,q=H===303||H===304,G=H===301||H===302;if(q||G){let V=Z.get(X),U=V!==void 0?V.texture.pmremVersion:0;if(X.isRenderTargetTexture&&X.pmremVersion!==U){if(Q===null)Q=new v9(J);return V=q?Q.fromEquirectangular(X,V):Q.fromCubemap(X,V),V.texture.pmremVersion=X.pmremVersion,Z.set(X,V),V.texture}else if(V!==void 0)return V.texture;else{let F=X.image;if(q&&F&&F.height>0||G&&F&&W(F)){if(Q===null)Q=new v9(J);return V=q?Q.fromEquirectangular(X):Q.fromCubemap(X),V.texture.pmremVersion=X.pmremVersion,Z.set(X,V),X.addEventListener("dispose",Y),V.texture}else return null}}}return X}function W(X){let H=0,q=6;for(let G=0;G<q;G++)if(X[G]!==void 0)H++;return H===q}function Y(X){let H=X.target;H.removeEventListener("dispose",Y);let q=Z.get(H);if(q!==void 0)Z.delete(H),q.dispose()}function K(){if(Z=new WeakMap,Q!==null)Q.dispose(),Q=null}return{get:$,dispose:K}}function OK(J){let Z={};function Q($){if(Z[$]!==void 0)return Z[$];let W;switch($){case"WEBGL_depth_texture":W=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":W=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":W=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":W=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:W=J.getExtension($)}return Z[$]=W,W}return{has:function($){return Q($)!==null},init:function(){Q("EXT_color_buffer_float"),Q("WEBGL_clip_cull_distance"),Q("OES_texture_float_linear"),Q("EXT_color_buffer_half_float"),Q("WEBGL_multisampled_render_to_texture"),Q("WEBGL_render_shared_exponent")},get:function($){let W=Q($);if(W===null)L9("THREE.WebGLRenderer: "+$+" extension not supported.");return W}}}function RK(J,Z,Q,$){let W={},Y=new WeakMap;function K(V){let U=V.target;if(U.index!==null)Z.remove(U.index);for(let N in U.attributes)Z.remove(U.attributes[N]);for(let N in U.morphAttributes){let R=U.morphAttributes[N];for(let E=0,D=R.length;E<D;E++)Z.remove(R[E])}U.removeEventListener("dispose",K),delete W[U.id];let F=Y.get(U);if(F)Z.remove(F),Y.delete(U);if($.releaseStatesOfGeometry(U),U.isInstancedBufferGeometry===!0)delete U._maxInstanceCount;Q.memory.geometries--}function X(V,U){if(W[U.id]===!0)return U;return U.addEventListener("dispose",K),W[U.id]=!0,Q.memory.geometries++,U}function H(V){let U=V.attributes;for(let N in U)Z.update(U[N],J.ARRAY_BUFFER);let F=V.morphAttributes;for(let N in F){let R=F[N];for(let E=0,D=R.length;E<D;E++)Z.update(R[E],J.ARRAY_BUFFER)}}function q(V){let U=[],F=V.index,N=V.attributes.position,R=0;if(F!==null){let M=F.array;R=F.version;for(let O=0,C=M.length;O<C;O+=3){let A=M[O+0],k=M[O+1],L=M[O+2];U.push(A,k,k,L,L,A)}}else if(N!==void 0){let M=N.array;R=N.version;for(let O=0,C=M.length/3-1;O<C;O+=3){let A=O+0,k=O+1,L=O+2;U.push(A,k,k,L,L,A)}}else return;let E=new((F$(U))?ZZ:JZ)(U,1);E.version=R;let D=Y.get(V);if(D)Z.remove(D);Y.set(V,E)}function G(V){let U=Y.get(V);if(U){let F=V.index;if(F!==null){if(U.version<F.version)q(V)}}else q(V);return Y.get(V)}return{get:X,update:H,getWireframeAttribute:G}}function MK(J,Z,Q){let $;function W(U){$=U}let Y,K;function X(U){Y=U.type,K=U.bytesPerElement}function H(U,F){J.drawElements($,F,Y,U*K),Q.update(F,$,1)}function q(U,F,N){if(N===0)return;J.drawElementsInstanced($,F,Y,U*K,N),Q.update(F,$,N)}function G(U,F,N){if(N===0)return;Z.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,F,0,Y,U,0,N);let E=0;for(let D=0;D<N;D++)E+=F[D];Q.update(E,$,1)}function V(U,F,N,R){if(N===0)return;let E=Z.get("WEBGL_multi_draw");if(E===null)for(let D=0;D<U.length;D++)q(U[D]/K,F[D],R[D]);else{E.multiDrawElementsInstancedWEBGL($,F,0,Y,U,0,R,0,N);let D=0;for(let M=0;M<N;M++)D+=F[M]*R[M];Q.update(D,$,1)}}this.setMode=W,this.setIndex=X,this.render=H,this.renderInstances=q,this.renderMultiDraw=G,this.renderMultiDrawInstances=V}function zK(J){let Z={geometries:0,textures:0},Q={frame:0,calls:0,triangles:0,points:0,lines:0};function $(Y,K,X){switch(Q.calls++,K){case J.TRIANGLES:Q.triangles+=X*(Y/3);break;case J.LINES:Q.lines+=X*(Y/2);break;case J.LINE_STRIP:Q.lines+=X*(Y-1);break;case J.LINE_LOOP:Q.lines+=X*Y;break;case J.POINTS:Q.points+=X*Y;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",K);break}}function W(){Q.calls=0,Q.triangles=0,Q.points=0,Q.lines=0}return{memory:Z,render:Q,programs:null,autoReset:!0,reset:W,update:$}}function BK(J,Z,Q){let $=new WeakMap,W=new H8;function Y(K,X,H){let q=K.morphTargetInfluences,G=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,V=G!==void 0?G.length:0,U=$.get(X);if(U===void 0||U.count!==V){let z=function(){L.dispose(),$.delete(X),X.removeEventListener("dispose",z)};if(U!==void 0)U.texture.dispose();let F=X.morphAttributes.position!==void 0,N=X.morphAttributes.normal!==void 0,R=X.morphAttributes.color!==void 0,E=X.morphAttributes.position||[],D=X.morphAttributes.normal||[],M=X.morphAttributes.color||[],O=0;if(F===!0)O=1;if(N===!0)O=2;if(R===!0)O=3;let C=X.attributes.position.count*O,A=1;if(C>Z.maxTextureSize)A=Math.ceil(C/Z.maxTextureSize),C=Z.maxTextureSize;let k=new Float32Array(C*A*4*V),L=new tJ(k,C,A,V);L.type=1015,L.needsUpdate=!0;let v=O*4;for(let B=0;B<V;B++){let S=E[B],x=D[B],h=M[B],p=C*A*4*B;for(let n=0;n<S.count;n++){let m=n*v;if(F===!0)W.fromBufferAttribute(S,n),k[p+m+0]=W.x,k[p+m+1]=W.y,k[p+m+2]=W.z,k[p+m+3]=0;if(N===!0)W.fromBufferAttribute(x,n),k[p+m+4]=W.x,k[p+m+5]=W.y,k[p+m+6]=W.z,k[p+m+7]=0;if(R===!0)W.fromBufferAttribute(h,n),k[p+m+8]=W.x,k[p+m+9]=W.y,k[p+m+10]=W.z,k[p+m+11]=h.itemSize===4?W.w:1}}U={count:V,texture:L,size:new t(C,A)},$.set(X,U),X.addEventListener("dispose",z)}if(K.isInstancedMesh===!0&&K.morphTexture!==null)H.getUniforms().setValue(J,"morphTexture",K.morphTexture,Q);else{let F=0;for(let R=0;R<q.length;R++)F+=q[R];let N=X.morphTargetsRelative?1:1-F;H.getUniforms().setValue(J,"morphTargetBaseInfluence",N),H.getUniforms().setValue(J,"morphTargetInfluences",q)}H.getUniforms().setValue(J,"morphTargetsTexture",U.texture,Q),H.getUniforms().setValue(J,"morphTargetsTextureSize",U.size)}return{update:Y}}function _K(J,Z,Q,$){let W=new WeakMap;function Y(H){let q=$.render.frame,G=H.geometry,V=Z.get(H,G);if(W.get(V)!==q)Z.update(V),W.set(V,q);if(H.isInstancedMesh){if(H.hasEventListener("dispose",X)===!1)H.addEventListener("dispose",X);if(W.get(H)!==q){if(Q.update(H.instanceMatrix,J.ARRAY_BUFFER),H.instanceColor!==null)Q.update(H.instanceColor,J.ARRAY_BUFFER);W.set(H,q)}}if(H.isSkinnedMesh){let U=H.skeleton;if(W.get(U)!==q)U.update(),W.set(U,q)}return V}function K(){W=new WeakMap}function X(H){let q=H.target;if(q.removeEventListener("dispose",X),Q.remove(q.instanceMatrix),q.instanceColor!==null)Q.remove(q.instanceColor)}return{update:Y,dispose:K}}class YZ extends x8{constructor(J,Z,Q,$,W,Y,K,X,H,q=1026){if(q!==1026&&q!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(Q===void 0&&q===1026)Q=1014;if(Q===void 0&&q===1027)Q=1020;super(null,$,W,Y,K,X,q,Q,H);this.isDepthTexture=!0,this.image={width:J,height:Z},this.magFilter=K!==void 0?K:1003,this.minFilter=X!==void 0?X:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Z=super.toJSON(J);if(this.compareFunction!==null)Z.compareFunction=this.compareFunction;return Z}}var _$=new x8,zQ=new YZ(1,1),L$=new tJ,C$=new N$,k$=new $Z,BQ=[],_Q=[],LQ=new Float32Array(16),CQ=new Float32Array(9),kQ=new Float32Array(4);function a6(J,Z,Q){let $=J[0];if($<=0||$>0)return J;let W=Z*Q,Y=BQ[W];if(Y===void 0)Y=new Float32Array(W),BQ[W]=Y;if(Z!==0){$.toArray(Y,0);for(let K=1,X=0;K!==Z;++K)X+=Q,J[K].toArray(Y,X)}return Y}function C8(J,Z){if(J.length!==Z.length)return!1;for(let Q=0,$=J.length;Q<$;Q++)if(J[Q]!==Z[Q])return!1;return!0}function k8(J,Z){for(let Q=0,$=Z.length;Q<$;Q++)J[Q]=Z[Q]}function d7(J,Z){let Q=_Q[Z];if(Q===void 0)Q=new Int32Array(Z),_Q[Z]=Q;for(let $=0;$!==Z;++$)Q[$]=J.allocateTextureUnit();return Q}function LK(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1f(this.addr,Z),Q[0]=Z}function CK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2f(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(C8(Q,Z))return;J.uniform2fv(this.addr,Z),k8(Q,Z)}}function kK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3f(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else if(Z.r!==void 0){if(Q[0]!==Z.r||Q[1]!==Z.g||Q[2]!==Z.b)J.uniform3f(this.addr,Z.r,Z.g,Z.b),Q[0]=Z.r,Q[1]=Z.g,Q[2]=Z.b}else{if(C8(Q,Z))return;J.uniform3fv(this.addr,Z),k8(Q,Z)}}function PK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4f(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(C8(Q,Z))return;J.uniform4fv(this.addr,Z),k8(Q,Z)}}function AK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(C8(Q,Z))return;J.uniformMatrix2fv(this.addr,!1,Z),k8(Q,Z)}else{if(C8(Q,$))return;kQ.set($),J.uniformMatrix2fv(this.addr,!1,kQ),k8(Q,$)}}function wK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(C8(Q,Z))return;J.uniformMatrix3fv(this.addr,!1,Z),k8(Q,Z)}else{if(C8(Q,$))return;CQ.set($),J.uniformMatrix3fv(this.addr,!1,CQ),k8(Q,$)}}function IK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(C8(Q,Z))return;J.uniformMatrix4fv(this.addr,!1,Z),k8(Q,Z)}else{if(C8(Q,$))return;LQ.set($),J.uniformMatrix4fv(this.addr,!1,LQ),k8(Q,$)}}function TK(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1i(this.addr,Z),Q[0]=Z}function SK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2i(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(C8(Q,Z))return;J.uniform2iv(this.addr,Z),k8(Q,Z)}}function vK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3i(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else{if(C8(Q,Z))return;J.uniform3iv(this.addr,Z),k8(Q,Z)}}function jK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4i(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(C8(Q,Z))return;J.uniform4iv(this.addr,Z),k8(Q,Z)}}function fK(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1ui(this.addr,Z),Q[0]=Z}function yK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2ui(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(C8(Q,Z))return;J.uniform2uiv(this.addr,Z),k8(Q,Z)}}function xK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3ui(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else{if(C8(Q,Z))return;J.uniform3uiv(this.addr,Z),k8(Q,Z)}}function hK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4ui(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(C8(Q,Z))return;J.uniform4uiv(this.addr,Z),k8(Q,Z)}}function bK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;let Y;if(this.type===J.SAMPLER_2D_SHADOW)zQ.compareFunction=515,Y=zQ;else Y=_$;Q.setTexture2D(Z||Y,W)}function pK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTexture3D(Z||C$,W)}function gK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTextureCube(Z||k$,W)}function uK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTexture2DArray(Z||L$,W)}function mK(J){switch(J){case 5126:return LK;case 35664:return CK;case 35665:return kK;case 35666:return PK;case 35674:return AK;case 35675:return wK;case 35676:return IK;case 5124:case 35670:return TK;case 35667:case 35671:return SK;case 35668:case 35672:return vK;case 35669:case 35673:return jK;case 5125:return fK;case 36294:return yK;case 36295:return xK;case 36296:return hK;case 35678:case 36198:case 36298:case 36306:case 35682:return bK;case 35679:case 36299:case 36307:return pK;case 35680:case 36300:case 36308:case 36293:return gK;case 36289:case 36303:case 36311:case 36292:return uK}}function lK(J,Z){J.uniform1fv(this.addr,Z)}function dK(J,Z){let Q=a6(Z,this.size,2);J.uniform2fv(this.addr,Q)}function cK(J,Z){let Q=a6(Z,this.size,3);J.uniform3fv(this.addr,Q)}function nK(J,Z){let Q=a6(Z,this.size,4);J.uniform4fv(this.addr,Q)}function sK(J,Z){let Q=a6(Z,this.size,4);J.uniformMatrix2fv(this.addr,!1,Q)}function iK(J,Z){let Q=a6(Z,this.size,9);J.uniformMatrix3fv(this.addr,!1,Q)}function oK(J,Z){let Q=a6(Z,this.size,16);J.uniformMatrix4fv(this.addr,!1,Q)}function aK(J,Z){J.uniform1iv(this.addr,Z)}function rK(J,Z){J.uniform2iv(this.addr,Z)}function tK(J,Z){J.uniform3iv(this.addr,Z)}function eK(J,Z){J.uniform4iv(this.addr,Z)}function JX(J,Z){J.uniform1uiv(this.addr,Z)}function ZX(J,Z){J.uniform2uiv(this.addr,Z)}function QX(J,Z){J.uniform3uiv(this.addr,Z)}function $X(J,Z){J.uniform4uiv(this.addr,Z)}function WX(J,Z,Q){let $=this.cache,W=Z.length,Y=d7(Q,W);if(!C8($,Y))J.uniform1iv(this.addr,Y),k8($,Y);for(let K=0;K!==W;++K)Q.setTexture2D(Z[K]||_$,Y[K])}function YX(J,Z,Q){let $=this.cache,W=Z.length,Y=d7(Q,W);if(!C8($,Y))J.uniform1iv(this.addr,Y),k8($,Y);for(let K=0;K!==W;++K)Q.setTexture3D(Z[K]||C$,Y[K])}function KX(J,Z,Q){let $=this.cache,W=Z.length,Y=d7(Q,W);if(!C8($,Y))J.uniform1iv(this.addr,Y),k8($,Y);for(let K=0;K!==W;++K)Q.setTextureCube(Z[K]||k$,Y[K])}function XX(J,Z,Q){let $=this.cache,W=Z.length,Y=d7(Q,W);if(!C8($,Y))J.uniform1iv(this.addr,Y),k8($,Y);for(let K=0;K!==W;++K)Q.setTexture2DArray(Z[K]||L$,Y[K])}function HX(J){switch(J){case 5126:return lK;case 35664:return dK;case 35665:return cK;case 35666:return nK;case 35674:return sK;case 35675:return iK;case 35676:return oK;case 5124:case 35670:return aK;case 35667:case 35671:return rK;case 35668:case 35672:return tK;case 35669:case 35673:return eK;case 5125:return JX;case 36294:return ZX;case 36295:return QX;case 36296:return $X;case 35678:case 36198:case 36298:case 36306:case 35682:return WX;case 35679:case 36299:case 36307:return YX;case 35680:case 36300:case 36308:case 36293:return KX;case 36289:case 36303:case 36311:case 36292:return XX}}class P${constructor(J,Z,Q){this.id=J,this.addr=Q,this.cache=[],this.type=Z.type,this.setValue=mK(Z.type)}}class A${constructor(J,Z,Q){this.id=J,this.addr=Q,this.cache=[],this.type=Z.type,this.size=Z.size,this.setValue=HX(Z.type)}}class w${constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Z,Q){let $=this.seq;for(let W=0,Y=$.length;W!==Y;++W){let K=$[W];K.setValue(J,Z[K.id],Q)}}}var xJ=/(\w+)(\])?(\[|\.)?/g;function PQ(J,Z){J.seq.push(Z),J.map[Z.id]=Z}function qX(J,Z,Q){let $=J.name,W=$.length;xJ.lastIndex=0;while(!0){let Y=xJ.exec($),K=xJ.lastIndex,X=Y[1],H=Y[2]==="]",q=Y[3];if(H)X=X|0;if(q===void 0||q==="["&&K+2===W){PQ(Q,q===void 0?new P$(X,J,Z):new A$(X,J,Z));break}else{let V=Q.map[X];if(V===void 0)V=new w$(X),PQ(Q,V);Q=V}}}class A9{constructor(J,Z){this.seq=[],this.map={};let Q=J.getProgramParameter(Z,J.ACTIVE_UNIFORMS);for(let $=0;$<Q;++$){let W=J.getActiveUniform(Z,$),Y=J.getUniformLocation(Z,W.name);qX(W,Y,this)}}setValue(J,Z,Q,$){let W=this.map[Z];if(W!==void 0)W.setValue(J,Q,$)}setOptional(J,Z,Q){let $=Z[Q];if($!==void 0)this.setValue(J,Q,$)}static upload(J,Z,Q,$){for(let W=0,Y=Z.length;W!==Y;++W){let K=Z[W],X=Q[K.id];if(X.needsUpdate!==!1)K.setValue(J,X.value,$)}}static seqWithValue(J,Z){let Q=[];for(let $=0,W=J.length;$!==W;++$){let Y=J[$];if(Y.id in Z)Q.push(Y)}return Q}}function AQ(J,Z,Q){let $=J.createShader(Z);return J.shaderSource($,Q),J.compileShader($),$}var GX=37297,UX=0;function VX(J,Z){let Q=J.split(`
`),$=[],W=Math.max(Z-6,0),Y=Math.min(Z+6,Q.length);for(let K=W;K<Y;K++){let X=K+1;$.push(`${X===Z?">":" "} ${X}: ${Q[K]}`)}return $.join(`
`)}var wQ=new s0;function FX(J){t0._getMatrix(wQ,t0.workingColorSpace,J);let Z=`mat3( ${wQ.elements.map((Q)=>Q.toFixed(4))} )`;switch(t0.getTransfer(J)){case"linear":return[Z,"LinearTransferOETF"];case"srgb":return[Z,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Z,"LinearTransferOETF"]}}function IQ(J,Z,Q){let $=J.getShaderParameter(Z,J.COMPILE_STATUS),W=J.getShaderInfoLog(Z).trim();if($&&W==="")return"";let Y=/ERROR: 0:(\d+)/.exec(W);if(Y){let K=parseInt(Y[1]);return Q.toUpperCase()+`

`+W+`

`+VX(J.getShaderSource(Z),K)}else return W}function EX(J,Z){let Q=FX(Z);return[`vec4 ${J}( vec4 value ) {`,`	return ${Q[1]}( vec4( value.rgb * ${Q[0]}, value.a ) );`,"}"].join(`
`)}function DX(J,Z){let Q;switch(Z){case 1:Q="Linear";break;case 2:Q="Reinhard";break;case 3:Q="Cineon";break;case 4:Q="ACESFilmic";break;case 6:Q="AgX";break;case 7:Q="Neutral";break;case 5:Q="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Z),Q="Linear"}return"vec3 "+J+"( vec3 color ) { return "+Q+"ToneMapping( color ); }"}var z7=new w;function NX(){t0.getLuminanceCoefficients(z7);let J=z7.x.toFixed(4),Z=z7.y.toFixed(4),Q=z7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Z}, ${Q} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function OX(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(C9).join(`
`)}function RX(J){let Z=[];for(let Q in J){let $=J[Q];if($===!1)continue;Z.push("#define "+Q+" "+$)}return Z.join(`
`)}function MX(J,Z){let Q={},$=J.getProgramParameter(Z,J.ACTIVE_ATTRIBUTES);for(let W=0;W<$;W++){let Y=J.getActiveAttrib(Z,W),K=Y.name,X=1;if(Y.type===J.FLOAT_MAT2)X=2;if(Y.type===J.FLOAT_MAT3)X=3;if(Y.type===J.FLOAT_MAT4)X=4;Q[K]={type:Y.type,location:J.getAttribLocation(Z,K),locationSize:X}}return Q}function C9(J){return J!==""}function TQ(J,Z){let Q=Z.numSpotLightShadows+Z.numSpotLightMaps-Z.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Z.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Z.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Z.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Q).replace(/NUM_RECT_AREA_LIGHTS/g,Z.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Z.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Z.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Z.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Z.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Z.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Z.numPointLightShadows)}function SQ(J,Z){return J.replace(/NUM_CLIPPING_PLANES/g,Z.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Z.numClippingPlanes-Z.numClipIntersection)}var zX=/^[ \t]*#include +<([\w\d./]+)>/gm;function dJ(J){return J.replace(zX,_X)}var BX=new Map;function _X(J,Z){let Q=o0[Z];if(Q===void 0){let $=BX.get(Z);if($!==void 0)Q=o0[$],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Z,$);else throw Error("Can not resolve #include <"+Z+">")}return dJ(Q)}var LX=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vQ(J){return J.replace(LX,CX)}function CX(J,Z,Q,$){let W="";for(let Y=parseInt(Z);Y<parseInt(Q);Y++)W+=$.replace(/\[\s*i\s*\]/g,"[ "+Y+" ]").replace(/UNROLLED_LOOP_INDEX/g,Y);return W}function jQ(J){let Z=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Z+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Z+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Z+=`
#define LOW_PRECISION`;return Z}function kX(J){let Z="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===1)Z="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===2)Z="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===3)Z="SHADOWMAP_TYPE_VSM";return Z}function PX(J){let Z="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case 301:case 302:Z="ENVMAP_TYPE_CUBE";break;case 306:Z="ENVMAP_TYPE_CUBE_UV";break}return Z}function AX(J){let Z="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case 302:Z="ENVMAP_MODE_REFRACTION";break}return Z}function wX(J){let Z="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case 0:Z="ENVMAP_BLENDING_MULTIPLY";break;case 1:Z="ENVMAP_BLENDING_MIX";break;case 2:Z="ENVMAP_BLENDING_ADD";break}return Z}function IX(J){let Z=J.envMapCubeUVHeight;if(Z===null)return null;let Q=Math.log2(Z)-2,$=1/Z;return{texelWidth:1/(3*Math.max(Math.pow(2,Q),112)),texelHeight:$,maxMip:Q}}function TX(J,Z,Q,$){let W=J.getContext(),Y=Q.defines,K=Q.vertexShader,X=Q.fragmentShader,H=kX(Q),q=PX(Q),G=AX(Q),V=wX(Q),U=IX(Q),F=OX(Q),N=RX(Y),R=W.createProgram(),E,D,M=Q.glslVersion?"#version "+Q.glslVersion+`
`:"";if(Q.isRawShaderMaterial){if(E=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N].filter(C9).join(`
`),E.length>0)E+=`
`;if(D=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N].filter(C9).join(`
`),D.length>0)D+=`
`}else E=[jQ(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N,Q.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Q.batching?"#define USE_BATCHING":"",Q.batchingColor?"#define USE_BATCHING_COLOR":"",Q.instancing?"#define USE_INSTANCING":"",Q.instancingColor?"#define USE_INSTANCING_COLOR":"",Q.instancingMorph?"#define USE_INSTANCING_MORPH":"",Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.map?"#define USE_MAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+G:"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.displacementMap?"#define USE_DISPLACEMENTMAP":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.mapUv?"#define MAP_UV "+Q.mapUv:"",Q.alphaMapUv?"#define ALPHAMAP_UV "+Q.alphaMapUv:"",Q.lightMapUv?"#define LIGHTMAP_UV "+Q.lightMapUv:"",Q.aoMapUv?"#define AOMAP_UV "+Q.aoMapUv:"",Q.emissiveMapUv?"#define EMISSIVEMAP_UV "+Q.emissiveMapUv:"",Q.bumpMapUv?"#define BUMPMAP_UV "+Q.bumpMapUv:"",Q.normalMapUv?"#define NORMALMAP_UV "+Q.normalMapUv:"",Q.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Q.displacementMapUv:"",Q.metalnessMapUv?"#define METALNESSMAP_UV "+Q.metalnessMapUv:"",Q.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Q.roughnessMapUv:"",Q.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Q.anisotropyMapUv:"",Q.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Q.clearcoatMapUv:"",Q.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Q.clearcoatNormalMapUv:"",Q.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Q.clearcoatRoughnessMapUv:"",Q.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Q.iridescenceMapUv:"",Q.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Q.iridescenceThicknessMapUv:"",Q.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Q.sheenColorMapUv:"",Q.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Q.sheenRoughnessMapUv:"",Q.specularMapUv?"#define SPECULARMAP_UV "+Q.specularMapUv:"",Q.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Q.specularColorMapUv:"",Q.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Q.specularIntensityMapUv:"",Q.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Q.transmissionMapUv:"",Q.thicknessMapUv?"#define THICKNESSMAP_UV "+Q.thicknessMapUv:"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.flatShading?"#define FLAT_SHADED":"",Q.skinning?"#define USE_SKINNING":"",Q.morphTargets?"#define USE_MORPHTARGETS":"",Q.morphNormals&&Q.flatShading===!1?"#define USE_MORPHNORMALS":"",Q.morphColors?"#define USE_MORPHCOLORS":"",Q.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Q.morphTextureStride:"",Q.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Q.morphTargetsCount:"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+H:"",Q.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(C9).join(`
`),D=[jQ(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N,Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Q.map?"#define USE_MAP":"",Q.matcap?"#define USE_MATCAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+q:"",Q.envMap?"#define "+G:"",Q.envMap?"#define "+V:"",U?"#define CUBEUV_TEXEL_WIDTH "+U.texelWidth:"",U?"#define CUBEUV_TEXEL_HEIGHT "+U.texelHeight:"",U?"#define CUBEUV_MAX_MIP "+U.maxMip+".0":"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoat?"#define USE_CLEARCOAT":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.dispersion?"#define USE_DISPERSION":"",Q.iridescence?"#define USE_IRIDESCENCE":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaTest?"#define USE_ALPHATEST":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.sheen?"#define USE_SHEEN":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors||Q.instancingColor||Q.batchingColor?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.gradientMap?"#define USE_GRADIENTMAP":"",Q.flatShading?"#define FLAT_SHADED":"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+H:"",Q.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Q.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Q.toneMapping!==0?"#define TONE_MAPPING":"",Q.toneMapping!==0?o0.tonemapping_pars_fragment:"",Q.toneMapping!==0?DX("toneMapping",Q.toneMapping):"",Q.dithering?"#define DITHERING":"",Q.opaque?"#define OPAQUE":"",o0.colorspace_pars_fragment,EX("linearToOutputTexel",Q.outputColorSpace),NX(),Q.useDepthPacking?"#define DEPTH_PACKING "+Q.depthPacking:"",`
`].filter(C9).join(`
`);if(K=dJ(K),K=TQ(K,Q),K=SQ(K,Q),X=dJ(X),X=TQ(X,Q),X=SQ(X,Q),K=vQ(K),X=vQ(X),Q.isRawShaderMaterial!==!0)M=`#version 300 es
`,E=[F,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,D=["#define varying in",Q.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",Q.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let O=M+E+K,C=M+D+X,A=AQ(W,W.VERTEX_SHADER,O),k=AQ(W,W.FRAGMENT_SHADER,C);if(W.attachShader(R,A),W.attachShader(R,k),Q.index0AttributeName!==void 0)W.bindAttribLocation(R,0,Q.index0AttributeName);else if(Q.morphTargets===!0)W.bindAttribLocation(R,0,"position");W.linkProgram(R);function L(S){if(J.debug.checkShaderErrors){let x=W.getProgramInfoLog(R).trim(),h=W.getShaderInfoLog(A).trim(),p=W.getShaderInfoLog(k).trim(),n=!0,m=!0;if(W.getProgramParameter(R,W.LINK_STATUS)===!1)if(n=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,R,A,k);else{let a=IQ(W,A,"vertex"),l=IQ(W,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(R,W.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+x+`
`+a+`
`+l)}else if(x!=="")console.warn("THREE.WebGLProgram: Program Info Log:",x);else if(h===""||p==="")m=!1;if(m)S.diagnostics={runnable:n,programLog:x,vertexShader:{log:h,prefix:E},fragmentShader:{log:p,prefix:D}}}W.deleteShader(A),W.deleteShader(k),v=new A9(W,R),z=MX(W,R)}let v;this.getUniforms=function(){if(v===void 0)L(this);return v};let z;this.getAttributes=function(){if(z===void 0)L(this);return z};let B=Q.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(B===!1)B=W.getProgramParameter(R,GX);return B},this.destroy=function(){$.releaseStatesOfProgram(this),W.deleteProgram(R),this.program=void 0},this.type=Q.shaderType,this.name=Q.shaderName,this.id=UX++,this.cacheKey=Z,this.usedTimes=1,this.program=R,this.vertexShader=A,this.fragmentShader=k,this}var SX=0;class I${constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Z,fragmentShader:Q}=J,$=this._getShaderStage(Z),W=this._getShaderStage(Q),Y=this._getShaderCacheForMaterial(J);if(Y.has($)===!1)Y.add($),$.usedTimes++;if(Y.has(W)===!1)Y.add(W),W.usedTimes++;return this}remove(J){let Z=this.materialCache.get(J);for(let Q of Z)if(Q.usedTimes--,Q.usedTimes===0)this.shaderCache.delete(Q.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Z=this.materialCache,Q=Z.get(J);if(Q===void 0)Q=new Set,Z.set(J,Q);return Q}_getShaderStage(J){let Z=this.shaderCache,Q=Z.get(J);if(Q===void 0)Q=new T$(J),Z.set(J,Q);return Q}}class T${constructor(J){this.id=SX++,this.code=J,this.usedTimes=0}}function vX(J,Z,Q,$,W,Y,K){let X=new eJ,H=new I$,q=new Set,G=[],V=W.logarithmicDepthBuffer,U=W.vertexTextures,F=W.precision,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(z){if(q.add(z),z===0)return"uv";return`uv${z}`}function E(z,B,S,x,h){let p=x.fog,n=h.geometry,m=z.isMeshStandardMaterial?x.environment:null,a=(z.isMeshStandardMaterial?Q:Z).get(z.envMap||m),l=!!a&&a.mapping===306?a.image.height:null,E0=N[z.type];if(z.precision!==null){if(F=W.getMaxPrecision(z.precision),F!==z.precision)console.warn("THREE.WebGLProgram.getParameters:",z.precision,"not supported, using",F,"instead.")}let D0=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,f0=D0!==void 0?D0.length:0,d0=0;if(n.morphAttributes.position!==void 0)d0=1;if(n.morphAttributes.normal!==void 0)d0=2;if(n.morphAttributes.color!==void 0)d0=3;let o,X0,c,$0;if(E0){let Q8=R5[E0];o=Q8.vertexShader,X0=Q8.fragmentShader}else o=z.vertexShader,X0=z.fragmentShader,H.update(z),c=H.getVertexShaderID(z),$0=H.getFragmentShaderID(z);let d=J.getRenderTarget(),K0=J.state.buffers.depth.getReversed(),W0=h.isInstancedMesh===!0,w0=h.isBatchedMesh===!0,s=!!z.map,Z0=!!z.matcap,I=!!a,R0=!!z.aoMap,G0=!!z.lightMap,I0=!!z.bumpMap,Y0=!!z.normalMap,p0=!!z.displacementMap,L0=!!z.emissiveMap,A0=!!z.metalnessMap,T=!!z.roughnessMap,_=z.anisotropy>0,b=z.clearcoat>0,e=z.dispersion>0,Q0=z.iridescence>0,i=z.sheen>0,h0=z.transmission>0,O0=_&&!!z.anisotropyMap,_0=b&&!!z.clearcoatMap,u0=b&&!!z.clearcoatNormalMap,V0=b&&!!z.clearcoatRoughnessMap,C0=Q0&&!!z.iridescenceMap,r0=Q0&&!!z.iridescenceThicknessMap,g0=i&&!!z.sheenColorMap,k0=i&&!!z.sheenRoughnessMap,c0=!!z.specularMap,a0=!!z.specularColorMap,R8=!!z.specularIntensityMap,j=h0&&!!z.transmissionMap,H0=h0&&!!z.thicknessMap,r=!!z.gradientMap,J0=!!z.alphaMap,B0=z.alphaTest>0,M0=!!z.alphaHash,i0=!!z.extensions,B8=0;if(z.toneMapped){if(d===null||d.isXRRenderTarget===!0)B8=J.toneMapping}let j8={shaderID:E0,shaderType:z.type,shaderName:z.name,vertexShader:o,fragmentShader:X0,defines:z.defines,customVertexShaderID:c,customFragmentShaderID:$0,isRawShaderMaterial:z.isRawShaderMaterial===!0,glslVersion:z.glslVersion,precision:F,batching:w0,batchingColor:w0&&h._colorsTexture!==null,instancing:W0,instancingColor:W0&&h.instanceColor!==null,instancingMorph:W0&&h.morphTexture!==null,supportsVertexTextures:U,outputColorSpace:d===null?J.outputColorSpace:d.isXRRenderTarget===!0?d.texture.colorSpace:"srgb-linear",alphaToCoverage:!!z.alphaToCoverage,map:s,matcap:Z0,envMap:I,envMapMode:I&&a.mapping,envMapCubeUVHeight:l,aoMap:R0,lightMap:G0,bumpMap:I0,normalMap:Y0,displacementMap:U&&p0,emissiveMap:L0,normalMapObjectSpace:Y0&&z.normalMapType===1,normalMapTangentSpace:Y0&&z.normalMapType===0,metalnessMap:A0,roughnessMap:T,anisotropy:_,anisotropyMap:O0,clearcoat:b,clearcoatMap:_0,clearcoatNormalMap:u0,clearcoatRoughnessMap:V0,dispersion:e,iridescence:Q0,iridescenceMap:C0,iridescenceThicknessMap:r0,sheen:i,sheenColorMap:g0,sheenRoughnessMap:k0,specularMap:c0,specularColorMap:a0,specularIntensityMap:R8,transmission:h0,transmissionMap:j,thicknessMap:H0,gradientMap:r,opaque:z.transparent===!1&&z.blending===1&&z.alphaToCoverage===!1,alphaMap:J0,alphaTest:B0,alphaHash:M0,combine:z.combine,mapUv:s&&R(z.map.channel),aoMapUv:R0&&R(z.aoMap.channel),lightMapUv:G0&&R(z.lightMap.channel),bumpMapUv:I0&&R(z.bumpMap.channel),normalMapUv:Y0&&R(z.normalMap.channel),displacementMapUv:p0&&R(z.displacementMap.channel),emissiveMapUv:L0&&R(z.emissiveMap.channel),metalnessMapUv:A0&&R(z.metalnessMap.channel),roughnessMapUv:T&&R(z.roughnessMap.channel),anisotropyMapUv:O0&&R(z.anisotropyMap.channel),clearcoatMapUv:_0&&R(z.clearcoatMap.channel),clearcoatNormalMapUv:u0&&R(z.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V0&&R(z.clearcoatRoughnessMap.channel),iridescenceMapUv:C0&&R(z.iridescenceMap.channel),iridescenceThicknessMapUv:r0&&R(z.iridescenceThicknessMap.channel),sheenColorMapUv:g0&&R(z.sheenColorMap.channel),sheenRoughnessMapUv:k0&&R(z.sheenRoughnessMap.channel),specularMapUv:c0&&R(z.specularMap.channel),specularColorMapUv:a0&&R(z.specularColorMap.channel),specularIntensityMapUv:R8&&R(z.specularIntensityMap.channel),transmissionMapUv:j&&R(z.transmissionMap.channel),thicknessMapUv:H0&&R(z.thicknessMap.channel),alphaMapUv:J0&&R(z.alphaMap.channel),vertexTangents:!!n.attributes.tangent&&(Y0||_),vertexColors:z.vertexColors,vertexAlphas:z.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!n.attributes.uv&&(s||J0),fog:!!p,useFog:z.fog===!0,fogExp2:!!p&&p.isFogExp2,flatShading:z.flatShading===!0,sizeAttenuation:z.sizeAttenuation===!0,logarithmicDepthBuffer:V,reverseDepthBuffer:K0,skinning:h.isSkinnedMesh===!0,morphTargets:n.morphAttributes.position!==void 0,morphNormals:n.morphAttributes.normal!==void 0,morphColors:n.morphAttributes.color!==void 0,morphTargetsCount:f0,morphTextureStride:d0,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbes:B.numLightProbes,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:z.dithering,shadowMapEnabled:J.shadowMap.enabled&&S.length>0,shadowMapType:J.shadowMap.type,toneMapping:B8,decodeVideoTexture:s&&z.map.isVideoTexture===!0&&t0.getTransfer(z.map.colorSpace)==="srgb",decodeVideoTextureEmissive:L0&&z.emissiveMap.isVideoTexture===!0&&t0.getTransfer(z.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:z.premultipliedAlpha,doubleSided:z.side===2,flipSided:z.side===1,useDepthPacking:z.depthPacking>=0,depthPacking:z.depthPacking||0,index0AttributeName:z.index0AttributeName,extensionClipCullDistance:i0&&z.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(i0&&z.extensions.multiDraw===!0||w0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:z.customProgramCacheKey()};return j8.vertexUv1s=q.has(1),j8.vertexUv2s=q.has(2),j8.vertexUv3s=q.has(3),q.clear(),j8}function D(z){let B=[];if(z.shaderID)B.push(z.shaderID);else B.push(z.customVertexShaderID),B.push(z.customFragmentShaderID);if(z.defines!==void 0)for(let S in z.defines)B.push(S),B.push(z.defines[S]);if(z.isRawShaderMaterial===!1)M(B,z),O(B,z),B.push(J.outputColorSpace);return B.push(z.customProgramCacheKey),B.join()}function M(z,B){z.push(B.precision),z.push(B.outputColorSpace),z.push(B.envMapMode),z.push(B.envMapCubeUVHeight),z.push(B.mapUv),z.push(B.alphaMapUv),z.push(B.lightMapUv),z.push(B.aoMapUv),z.push(B.bumpMapUv),z.push(B.normalMapUv),z.push(B.displacementMapUv),z.push(B.emissiveMapUv),z.push(B.metalnessMapUv),z.push(B.roughnessMapUv),z.push(B.anisotropyMapUv),z.push(B.clearcoatMapUv),z.push(B.clearcoatNormalMapUv),z.push(B.clearcoatRoughnessMapUv),z.push(B.iridescenceMapUv),z.push(B.iridescenceThicknessMapUv),z.push(B.sheenColorMapUv),z.push(B.sheenRoughnessMapUv),z.push(B.specularMapUv),z.push(B.specularColorMapUv),z.push(B.specularIntensityMapUv),z.push(B.transmissionMapUv),z.push(B.thicknessMapUv),z.push(B.combine),z.push(B.fogExp2),z.push(B.sizeAttenuation),z.push(B.morphTargetsCount),z.push(B.morphAttributeCount),z.push(B.numDirLights),z.push(B.numPointLights),z.push(B.numSpotLights),z.push(B.numSpotLightMaps),z.push(B.numHemiLights),z.push(B.numRectAreaLights),z.push(B.numDirLightShadows),z.push(B.numPointLightShadows),z.push(B.numSpotLightShadows),z.push(B.numSpotLightShadowsWithMaps),z.push(B.numLightProbes),z.push(B.shadowMapType),z.push(B.toneMapping),z.push(B.numClippingPlanes),z.push(B.numClipIntersection),z.push(B.depthPacking)}function O(z,B){if(X.disableAll(),B.supportsVertexTextures)X.enable(0);if(B.instancing)X.enable(1);if(B.instancingColor)X.enable(2);if(B.instancingMorph)X.enable(3);if(B.matcap)X.enable(4);if(B.envMap)X.enable(5);if(B.normalMapObjectSpace)X.enable(6);if(B.normalMapTangentSpace)X.enable(7);if(B.clearcoat)X.enable(8);if(B.iridescence)X.enable(9);if(B.alphaTest)X.enable(10);if(B.vertexColors)X.enable(11);if(B.vertexAlphas)X.enable(12);if(B.vertexUv1s)X.enable(13);if(B.vertexUv2s)X.enable(14);if(B.vertexUv3s)X.enable(15);if(B.vertexTangents)X.enable(16);if(B.anisotropy)X.enable(17);if(B.alphaHash)X.enable(18);if(B.batching)X.enable(19);if(B.dispersion)X.enable(20);if(B.batchingColor)X.enable(21);if(z.push(X.mask),X.disableAll(),B.fog)X.enable(0);if(B.useFog)X.enable(1);if(B.flatShading)X.enable(2);if(B.logarithmicDepthBuffer)X.enable(3);if(B.reverseDepthBuffer)X.enable(4);if(B.skinning)X.enable(5);if(B.morphTargets)X.enable(6);if(B.morphNormals)X.enable(7);if(B.morphColors)X.enable(8);if(B.premultipliedAlpha)X.enable(9);if(B.shadowMapEnabled)X.enable(10);if(B.doubleSided)X.enable(11);if(B.flipSided)X.enable(12);if(B.useDepthPacking)X.enable(13);if(B.dithering)X.enable(14);if(B.transmission)X.enable(15);if(B.sheen)X.enable(16);if(B.opaque)X.enable(17);if(B.pointsUvs)X.enable(18);if(B.decodeVideoTexture)X.enable(19);if(B.decodeVideoTextureEmissive)X.enable(20);if(B.alphaToCoverage)X.enable(21);z.push(X.mask)}function C(z){let B=N[z.type],S;if(B){let x=R5[B];S=J6.clone(x.uniforms)}else S=z.uniforms;return S}function A(z,B){let S;for(let x=0,h=G.length;x<h;x++){let p=G[x];if(p.cacheKey===B){S=p,++S.usedTimes;break}}if(S===void 0)S=new TX(J,B,z,Y),G.push(S);return S}function k(z){if(--z.usedTimes===0){let B=G.indexOf(z);G[B]=G[G.length-1],G.pop(),z.destroy()}}function L(z){H.remove(z)}function v(){H.dispose()}return{getParameters:E,getProgramCacheKey:D,getUniforms:C,acquireProgram:A,releaseProgram:k,releaseShaderCache:L,programs:G,dispose:v}}function jX(){let J=new WeakMap;function Z(K){return J.has(K)}function Q(K){let X=J.get(K);if(X===void 0)X={},J.set(K,X);return X}function $(K){J.delete(K)}function W(K,X,H){J.get(K)[X]=H}function Y(){J=new WeakMap}return{has:Z,get:Q,remove:$,update:W,dispose:Y}}function fX(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.material.id!==Z.material.id)return J.material.id-Z.material.id;else if(J.z!==Z.z)return J.z-Z.z;else return J.id-Z.id}function fQ(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.z!==Z.z)return Z.z-J.z;else return J.id-Z.id}function yQ(){let J=[],Z=0,Q=[],$=[],W=[];function Y(){Z=0,Q.length=0,$.length=0,W.length=0}function K(V,U,F,N,R,E){let D=J[Z];if(D===void 0)D={id:V.id,object:V,geometry:U,material:F,groupOrder:N,renderOrder:V.renderOrder,z:R,group:E},J[Z]=D;else D.id=V.id,D.object=V,D.geometry=U,D.material=F,D.groupOrder=N,D.renderOrder=V.renderOrder,D.z=R,D.group=E;return Z++,D}function X(V,U,F,N,R,E){let D=K(V,U,F,N,R,E);if(F.transmission>0)$.push(D);else if(F.transparent===!0)W.push(D);else Q.push(D)}function H(V,U,F,N,R,E){let D=K(V,U,F,N,R,E);if(F.transmission>0)$.unshift(D);else if(F.transparent===!0)W.unshift(D);else Q.unshift(D)}function q(V,U){if(Q.length>1)Q.sort(V||fX);if($.length>1)$.sort(U||fQ);if(W.length>1)W.sort(U||fQ)}function G(){for(let V=Z,U=J.length;V<U;V++){let F=J[V];if(F.id===null)break;F.id=null,F.object=null,F.geometry=null,F.material=null,F.group=null}}return{opaque:Q,transmissive:$,transparent:W,init:Y,push:X,unshift:H,finish:G,sort:q}}function yX(){let J=new WeakMap;function Z($,W){let Y=J.get($),K;if(Y===void 0)K=new yQ,J.set($,[K]);else if(W>=Y.length)K=new yQ,Y.push(K);else K=Y[W];return K}function Q(){J=new WeakMap}return{get:Z,dispose:Q}}function xX(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let Q;switch(Z.type){case"DirectionalLight":Q={direction:new w,color:new P0};break;case"SpotLight":Q={position:new w,direction:new w,color:new P0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Q={position:new w,color:new P0,distance:0,decay:0};break;case"HemisphereLight":Q={direction:new w,skyColor:new P0,groundColor:new P0};break;case"RectAreaLight":Q={color:new P0,position:new w,halfWidth:new w,halfHeight:new w};break}return J[Z.id]=Q,Q}}}function hX(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let Q;switch(Z.type){case"DirectionalLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new t};break;case"SpotLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new t};break;case"PointLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new t,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Z.id]=Q,Q}}}var bX=0;function pX(J,Z){return(Z.castShadow?2:0)-(J.castShadow?2:0)+(Z.map?1:0)-(J.map?1:0)}function gX(J){let Z=new xX,Q=hX(),$={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let q=0;q<9;q++)$.probe.push(new w);let W=new w,Y=new Y8,K=new Y8;function X(q){let G=0,V=0,U=0;for(let z=0;z<9;z++)$.probe[z].set(0,0,0);let F=0,N=0,R=0,E=0,D=0,M=0,O=0,C=0,A=0,k=0,L=0;q.sort(pX);for(let z=0,B=q.length;z<B;z++){let S=q[z],x=S.color,h=S.intensity,p=S.distance,n=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)G+=x.r*h,V+=x.g*h,U+=x.b*h;else if(S.isLightProbe){for(let m=0;m<9;m++)$.probe[m].addScaledVector(S.sh.coefficients[m],h);L++}else if(S.isDirectionalLight){let m=Z.get(S);if(m.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let a=S.shadow,l=Q.get(S);l.shadowIntensity=a.intensity,l.shadowBias=a.bias,l.shadowNormalBias=a.normalBias,l.shadowRadius=a.radius,l.shadowMapSize=a.mapSize,$.directionalShadow[F]=l,$.directionalShadowMap[F]=n,$.directionalShadowMatrix[F]=S.shadow.matrix,M++}$.directional[F]=m,F++}else if(S.isSpotLight){let m=Z.get(S);m.position.setFromMatrixPosition(S.matrixWorld),m.color.copy(x).multiplyScalar(h),m.distance=p,m.coneCos=Math.cos(S.angle),m.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),m.decay=S.decay,$.spot[R]=m;let a=S.shadow;if(S.map){if($.spotLightMap[A]=S.map,A++,a.updateMatrices(S),S.castShadow)k++}if($.spotLightMatrix[R]=a.matrix,S.castShadow){let l=Q.get(S);l.shadowIntensity=a.intensity,l.shadowBias=a.bias,l.shadowNormalBias=a.normalBias,l.shadowRadius=a.radius,l.shadowMapSize=a.mapSize,$.spotShadow[R]=l,$.spotShadowMap[R]=n,C++}R++}else if(S.isRectAreaLight){let m=Z.get(S);m.color.copy(x).multiplyScalar(h),m.halfWidth.set(S.width*0.5,0,0),m.halfHeight.set(0,S.height*0.5,0),$.rectArea[E]=m,E++}else if(S.isPointLight){let m=Z.get(S);if(m.color.copy(S.color).multiplyScalar(S.intensity),m.distance=S.distance,m.decay=S.decay,S.castShadow){let a=S.shadow,l=Q.get(S);l.shadowIntensity=a.intensity,l.shadowBias=a.bias,l.shadowNormalBias=a.normalBias,l.shadowRadius=a.radius,l.shadowMapSize=a.mapSize,l.shadowCameraNear=a.camera.near,l.shadowCameraFar=a.camera.far,$.pointShadow[N]=l,$.pointShadowMap[N]=n,$.pointShadowMatrix[N]=S.shadow.matrix,O++}$.point[N]=m,N++}else if(S.isHemisphereLight){let m=Z.get(S);m.skyColor.copy(S.color).multiplyScalar(h),m.groundColor.copy(S.groundColor).multiplyScalar(h),$.hemi[D]=m,D++}}if(E>0)if(J.has("OES_texture_float_linear")===!0)$.rectAreaLTC1=N0.LTC_FLOAT_1,$.rectAreaLTC2=N0.LTC_FLOAT_2;else $.rectAreaLTC1=N0.LTC_HALF_1,$.rectAreaLTC2=N0.LTC_HALF_2;$.ambient[0]=G,$.ambient[1]=V,$.ambient[2]=U;let v=$.hash;if(v.directionalLength!==F||v.pointLength!==N||v.spotLength!==R||v.rectAreaLength!==E||v.hemiLength!==D||v.numDirectionalShadows!==M||v.numPointShadows!==O||v.numSpotShadows!==C||v.numSpotMaps!==A||v.numLightProbes!==L)$.directional.length=F,$.spot.length=R,$.rectArea.length=E,$.point.length=N,$.hemi.length=D,$.directionalShadow.length=M,$.directionalShadowMap.length=M,$.pointShadow.length=O,$.pointShadowMap.length=O,$.spotShadow.length=C,$.spotShadowMap.length=C,$.directionalShadowMatrix.length=M,$.pointShadowMatrix.length=O,$.spotLightMatrix.length=C+A-k,$.spotLightMap.length=A,$.numSpotLightShadowsWithMaps=k,$.numLightProbes=L,v.directionalLength=F,v.pointLength=N,v.spotLength=R,v.rectAreaLength=E,v.hemiLength=D,v.numDirectionalShadows=M,v.numPointShadows=O,v.numSpotShadows=C,v.numSpotMaps=A,v.numLightProbes=L,$.version=bX++}function H(q,G){let V=0,U=0,F=0,N=0,R=0,E=G.matrixWorldInverse;for(let D=0,M=q.length;D<M;D++){let O=q[D];if(O.isDirectionalLight){let C=$.directional[V];C.direction.setFromMatrixPosition(O.matrixWorld),W.setFromMatrixPosition(O.target.matrixWorld),C.direction.sub(W),C.direction.transformDirection(E),V++}else if(O.isSpotLight){let C=$.spot[F];C.position.setFromMatrixPosition(O.matrixWorld),C.position.applyMatrix4(E),C.direction.setFromMatrixPosition(O.matrixWorld),W.setFromMatrixPosition(O.target.matrixWorld),C.direction.sub(W),C.direction.transformDirection(E),F++}else if(O.isRectAreaLight){let C=$.rectArea[N];C.position.setFromMatrixPosition(O.matrixWorld),C.position.applyMatrix4(E),K.identity(),Y.copy(O.matrixWorld),Y.premultiply(E),K.extractRotation(Y),C.halfWidth.set(O.width*0.5,0,0),C.halfHeight.set(0,O.height*0.5,0),C.halfWidth.applyMatrix4(K),C.halfHeight.applyMatrix4(K),N++}else if(O.isPointLight){let C=$.point[U];C.position.setFromMatrixPosition(O.matrixWorld),C.position.applyMatrix4(E),U++}else if(O.isHemisphereLight){let C=$.hemi[R];C.direction.setFromMatrixPosition(O.matrixWorld),C.direction.transformDirection(E),R++}}}return{setup:X,setupView:H,state:$}}function xQ(J){let Z=new gX(J),Q=[],$=[];function W(G){q.camera=G,Q.length=0,$.length=0}function Y(G){Q.push(G)}function K(G){$.push(G)}function X(){Z.setup(Q)}function H(G){Z.setupView(Q,G)}let q={lightsArray:Q,shadowsArray:$,camera:null,lights:Z,transmissionRenderTarget:{}};return{init:W,state:q,setupLights:X,setupLightsView:H,pushLight:Y,pushShadow:K}}function uX(J){let Z=new WeakMap;function Q(W,Y=0){let K=Z.get(W),X;if(K===void 0)X=new xQ(J),Z.set(W,[X]);else if(Y>=K.length)X=new xQ(J),K.push(X);else X=K[Y];return X}function $(){Z=new WeakMap}return{get:Q,dispose:$}}class S$ extends f5{static get type(){return"MeshDepthMaterial"}constructor(J){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class v$ extends f5{static get type(){return"MeshDistanceMaterial"}constructor(J){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}var mX=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lX=`uniform sampler2D shadow_pass;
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
}`;function dX(J,Z,Q){let $=new l7,W=new t,Y=new t,K=new H8,X=new S$({depthPacking:3201}),H=new v$,q={},G=Q.maxTextureSize,V={[0]:1,[1]:0,[2]:2},U=new _8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new t},radius:{value:4}},vertexShader:mX,fragmentShader:lX}),F=U.clone();F.defines.HORIZONTAL_PASS=1;let N=new V8;N.setAttribute("position",new O8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new U0(N,U),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let D=this.type;this.render=function(k,L,v){if(E.enabled===!1)return;if(E.autoUpdate===!1&&E.needsUpdate===!1)return;if(k.length===0)return;let z=J.getRenderTarget(),B=J.getActiveCubeFace(),S=J.getActiveMipmapLevel(),x=J.state;x.setBlending(0),x.buffers.color.setClear(1,1,1,1),x.buffers.depth.setTest(!0),x.setScissorTest(!1);let h=D!==3&&this.type===3,p=D===3&&this.type!==3;for(let n=0,m=k.length;n<m;n++){let a=k[n],l=a.shadow;if(l===void 0){console.warn("THREE.WebGLShadowMap:",a,"has no shadow.");continue}if(l.autoUpdate===!1&&l.needsUpdate===!1)continue;W.copy(l.mapSize);let E0=l.getFrameExtents();if(W.multiply(E0),Y.copy(l.mapSize),W.x>G||W.y>G){if(W.x>G)Y.x=Math.floor(G/E0.x),W.x=Y.x*E0.x,l.mapSize.x=Y.x;if(W.y>G)Y.y=Math.floor(G/E0.y),W.y=Y.y*E0.y,l.mapSize.y=Y.y}if(l.map===null||h===!0||p===!0){let f0=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(l.map!==null)l.map.dispose();l.map=new h8(W.x,W.y,f0),l.map.texture.name=a.name+".shadowMap",l.camera.updateProjectionMatrix()}J.setRenderTarget(l.map),J.clear();let D0=l.getViewportCount();for(let f0=0;f0<D0;f0++){let d0=l.getViewport(f0);K.set(Y.x*d0.x,Y.y*d0.y,Y.x*d0.z,Y.y*d0.w),x.viewport(K),l.updateMatrices(a,f0),$=l.getFrustum(),C(L,v,l.camera,a,this.type)}if(l.isPointLightShadow!==!0&&this.type===3)M(l,v);l.needsUpdate=!1}D=this.type,E.needsUpdate=!1,J.setRenderTarget(z,B,S)};function M(k,L){let v=Z.update(R);if(U.defines.VSM_SAMPLES!==k.blurSamples)U.defines.VSM_SAMPLES=k.blurSamples,F.defines.VSM_SAMPLES=k.blurSamples,U.needsUpdate=!0,F.needsUpdate=!0;if(k.mapPass===null)k.mapPass=new h8(W.x,W.y);U.uniforms.shadow_pass.value=k.map.texture,U.uniforms.resolution.value=k.mapSize,U.uniforms.radius.value=k.radius,J.setRenderTarget(k.mapPass),J.clear(),J.renderBufferDirect(L,null,v,U,R,null),F.uniforms.shadow_pass.value=k.mapPass.texture,F.uniforms.resolution.value=k.mapSize,F.uniforms.radius.value=k.radius,J.setRenderTarget(k.map),J.clear(),J.renderBufferDirect(L,null,v,F,R,null)}function O(k,L,v,z){let B=null,S=v.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(S!==void 0)B=S;else if(B=v.isPointLight===!0?H:X,J.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let x=B.uuid,h=L.uuid,p=q[x];if(p===void 0)p={},q[x]=p;let n=p[h];if(n===void 0)n=B.clone(),p[h]=n,L.addEventListener("dispose",A);B=n}if(B.visible=L.visible,B.wireframe=L.wireframe,z===3)B.side=L.shadowSide!==null?L.shadowSide:L.side;else B.side=L.shadowSide!==null?L.shadowSide:V[L.side];if(B.alphaMap=L.alphaMap,B.alphaTest=L.alphaTest,B.map=L.map,B.clipShadows=L.clipShadows,B.clippingPlanes=L.clippingPlanes,B.clipIntersection=L.clipIntersection,B.displacementMap=L.displacementMap,B.displacementScale=L.displacementScale,B.displacementBias=L.displacementBias,B.wireframeLinewidth=L.wireframeLinewidth,B.linewidth=L.linewidth,v.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let x=J.properties.get(B);x.light=v}return B}function C(k,L,v,z,B){if(k.visible===!1)return;if(k.layers.test(L.layers)&&(k.isMesh||k.isLine||k.isPoints)){if((k.castShadow||k.receiveShadow&&B===3)&&(!k.frustumCulled||$.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,k.matrixWorld);let h=Z.update(k),p=k.material;if(Array.isArray(p)){let n=h.groups;for(let m=0,a=n.length;m<a;m++){let l=n[m],E0=p[l.materialIndex];if(E0&&E0.visible){let D0=O(k,E0,z,B);k.onBeforeShadow(J,k,L,v,h,D0,l),J.renderBufferDirect(v,null,h,D0,k,l),k.onAfterShadow(J,k,L,v,h,D0,l)}}}else if(p.visible){let n=O(k,p,z,B);k.onBeforeShadow(J,k,L,v,h,n,null),J.renderBufferDirect(v,null,h,n,k,null),k.onAfterShadow(J,k,L,v,h,n,null)}}}let x=k.children;for(let h=0,p=x.length;h<p;h++)C(x[h],L,v,z,B)}function A(k){k.target.removeEventListener("dispose",A);for(let v in q){let z=q[v],B=k.target.uuid;if(B in z)z[B].dispose(),delete z[B]}}}var cX={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function nX(J,Z){function Q(){let j=!1,H0=new H8,r=null,J0=new H8(0,0,0,0);return{setMask:function(B0){if(r!==B0&&!j)J.colorMask(B0,B0,B0,B0),r=B0},setLocked:function(B0){j=B0},setClear:function(B0,M0,i0,B8,j8){if(j8===!0)B0*=B8,M0*=B8,i0*=B8;if(H0.set(B0,M0,i0,B8),J0.equals(H0)===!1)J.clearColor(B0,M0,i0,B8),J0.copy(H0)},reset:function(){j=!1,r=null,J0.set(-1,0,0,0)}}}function $(){let j=!1,H0=!1,r=null,J0=null,B0=null;return{setReversed:function(M0){if(H0!==M0){let i0=Z.get("EXT_clip_control");if(H0)i0.clipControlEXT(i0.LOWER_LEFT_EXT,i0.ZERO_TO_ONE_EXT);else i0.clipControlEXT(i0.LOWER_LEFT_EXT,i0.NEGATIVE_ONE_TO_ONE_EXT);let B8=B0;B0=null,this.setClear(B8)}H0=M0},getReversed:function(){return H0},setTest:function(M0){if(M0)d(J.DEPTH_TEST);else K0(J.DEPTH_TEST)},setMask:function(M0){if(r!==M0&&!j)J.depthMask(M0),r=M0},setFunc:function(M0){if(H0)M0=cX[M0];if(J0!==M0){switch(M0){case 0:J.depthFunc(J.NEVER);break;case 1:J.depthFunc(J.ALWAYS);break;case 2:J.depthFunc(J.LESS);break;case 3:J.depthFunc(J.LEQUAL);break;case 4:J.depthFunc(J.EQUAL);break;case 5:J.depthFunc(J.GEQUAL);break;case 6:J.depthFunc(J.GREATER);break;case 7:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}J0=M0}},setLocked:function(M0){j=M0},setClear:function(M0){if(B0!==M0){if(H0)M0=1-M0;J.clearDepth(M0),B0=M0}},reset:function(){j=!1,r=null,J0=null,B0=null,H0=!1}}}function W(){let j=!1,H0=null,r=null,J0=null,B0=null,M0=null,i0=null,B8=null,j8=null;return{setTest:function(Q8){if(!j)if(Q8)d(J.STENCIL_TEST);else K0(J.STENCIL_TEST)},setMask:function(Q8){if(H0!==Q8&&!j)J.stencilMask(Q8),H0=Q8},setFunc:function(Q8,C5,N5){if(r!==Q8||J0!==C5||B0!==N5)J.stencilFunc(Q8,C5,N5),r=Q8,J0=C5,B0=N5},setOp:function(Q8,C5,N5){if(M0!==Q8||i0!==C5||B8!==N5)J.stencilOp(Q8,C5,N5),M0=Q8,i0=C5,B8=N5},setLocked:function(Q8){j=Q8},setClear:function(Q8){if(j8!==Q8)J.clearStencil(Q8),j8=Q8},reset:function(){j=!1,H0=null,r=null,J0=null,B0=null,M0=null,i0=null,B8=null,j8=null}}}let Y=new Q,K=new $,X=new W,H=new WeakMap,q=new WeakMap,G={},V={},U=new WeakMap,F=[],N=null,R=!1,E=null,D=null,M=null,O=null,C=null,A=null,k=null,L=new P0(0,0,0),v=0,z=!1,B=null,S=null,x=null,h=null,p=null,n=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),m=!1,a=0,l=J.getParameter(J.VERSION);if(l.indexOf("WebGL")!==-1)a=parseFloat(/^WebGL (\d)/.exec(l)[1]),m=a>=1;else if(l.indexOf("OpenGL ES")!==-1)a=parseFloat(/^OpenGL ES (\d)/.exec(l)[1]),m=a>=2;let E0=null,D0={},f0=J.getParameter(J.SCISSOR_BOX),d0=J.getParameter(J.VIEWPORT),o=new H8().fromArray(f0),X0=new H8().fromArray(d0);function c(j,H0,r,J0){let B0=new Uint8Array(4),M0=J.createTexture();J.bindTexture(j,M0),J.texParameteri(j,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(j,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let i0=0;i0<r;i0++)if(j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texImage3D(H0,0,J.RGBA,1,1,J0,0,J.RGBA,J.UNSIGNED_BYTE,B0);else J.texImage2D(H0+i0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,B0);return M0}let $0={};$0[J.TEXTURE_2D]=c(J.TEXTURE_2D,J.TEXTURE_2D,1),$0[J.TEXTURE_CUBE_MAP]=c(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),$0[J.TEXTURE_2D_ARRAY]=c(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),$0[J.TEXTURE_3D]=c(J.TEXTURE_3D,J.TEXTURE_3D,1,1),Y.setClear(0,0,0,1),K.setClear(1),X.setClear(0),d(J.DEPTH_TEST),K.setFunc(3),I0(!1),Y0(1),d(J.CULL_FACE),R0(0);function d(j){if(G[j]!==!0)J.enable(j),G[j]=!0}function K0(j){if(G[j]!==!1)J.disable(j),G[j]=!1}function W0(j,H0){if(V[j]!==H0){if(J.bindFramebuffer(j,H0),V[j]=H0,j===J.DRAW_FRAMEBUFFER)V[J.FRAMEBUFFER]=H0;if(j===J.FRAMEBUFFER)V[J.DRAW_FRAMEBUFFER]=H0;return!0}return!1}function w0(j,H0){let r=F,J0=!1;if(j){if(r=U.get(H0),r===void 0)r=[],U.set(H0,r);let B0=j.textures;if(r.length!==B0.length||r[0]!==J.COLOR_ATTACHMENT0){for(let M0=0,i0=B0.length;M0<i0;M0++)r[M0]=J.COLOR_ATTACHMENT0+M0;r.length=B0.length,J0=!0}}else if(r[0]!==J.BACK)r[0]=J.BACK,J0=!0;if(J0)J.drawBuffers(r)}function s(j){if(N!==j)return J.useProgram(j),N=j,!0;return!1}let Z0={[100]:J.FUNC_ADD,[101]:J.FUNC_SUBTRACT,[102]:J.FUNC_REVERSE_SUBTRACT};Z0[103]=J.MIN,Z0[104]=J.MAX;let I={[200]:J.ZERO,[201]:J.ONE,[202]:J.SRC_COLOR,[204]:J.SRC_ALPHA,[210]:J.SRC_ALPHA_SATURATE,[208]:J.DST_COLOR,[206]:J.DST_ALPHA,[203]:J.ONE_MINUS_SRC_COLOR,[205]:J.ONE_MINUS_SRC_ALPHA,[209]:J.ONE_MINUS_DST_COLOR,[207]:J.ONE_MINUS_DST_ALPHA,[211]:J.CONSTANT_COLOR,[212]:J.ONE_MINUS_CONSTANT_COLOR,[213]:J.CONSTANT_ALPHA,[214]:J.ONE_MINUS_CONSTANT_ALPHA};function R0(j,H0,r,J0,B0,M0,i0,B8,j8,Q8){if(j===0){if(R===!0)K0(J.BLEND),R=!1;return}if(R===!1)d(J.BLEND),R=!0;if(j!==5){if(j!==E||Q8!==z){if(D!==100||C!==100)J.blendEquation(J.FUNC_ADD),D=100,C=100;if(Q8)switch(j){case 1:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.ONE,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case 1:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}M=null,O=null,A=null,k=null,L.set(0,0,0),v=0,E=j,z=Q8}return}if(B0=B0||H0,M0=M0||r,i0=i0||J0,H0!==D||B0!==C)J.blendEquationSeparate(Z0[H0],Z0[B0]),D=H0,C=B0;if(r!==M||J0!==O||M0!==A||i0!==k)J.blendFuncSeparate(I[r],I[J0],I[M0],I[i0]),M=r,O=J0,A=M0,k=i0;if(B8.equals(L)===!1||j8!==v)J.blendColor(B8.r,B8.g,B8.b,j8),L.copy(B8),v=j8;E=j,z=!1}function G0(j,H0){j.side===2?K0(J.CULL_FACE):d(J.CULL_FACE);let r=j.side===1;if(H0)r=!r;I0(r),j.blending===1&&j.transparent===!1?R0(0):R0(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),K.setFunc(j.depthFunc),K.setTest(j.depthTest),K.setMask(j.depthWrite),Y.setMask(j.colorWrite);let J0=j.stencilWrite;if(X.setTest(J0),J0)X.setMask(j.stencilWriteMask),X.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),X.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass);L0(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?d(J.SAMPLE_ALPHA_TO_COVERAGE):K0(J.SAMPLE_ALPHA_TO_COVERAGE)}function I0(j){if(B!==j){if(j)J.frontFace(J.CW);else J.frontFace(J.CCW);B=j}}function Y0(j){if(j!==0){if(d(J.CULL_FACE),j!==S)if(j===1)J.cullFace(J.BACK);else if(j===2)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else K0(J.CULL_FACE);S=j}function p0(j){if(j!==x){if(m)J.lineWidth(j);x=j}}function L0(j,H0,r){if(j){if(d(J.POLYGON_OFFSET_FILL),h!==H0||p!==r)J.polygonOffset(H0,r),h=H0,p=r}else K0(J.POLYGON_OFFSET_FILL)}function A0(j){if(j)d(J.SCISSOR_TEST);else K0(J.SCISSOR_TEST)}function T(j){if(j===void 0)j=J.TEXTURE0+n-1;if(E0!==j)J.activeTexture(j),E0=j}function _(j,H0,r){if(r===void 0)if(E0===null)r=J.TEXTURE0+n-1;else r=E0;let J0=D0[r];if(J0===void 0)J0={type:void 0,texture:void 0},D0[r]=J0;if(J0.type!==j||J0.texture!==H0){if(E0!==r)J.activeTexture(r),E0=r;J.bindTexture(j,H0||$0[j]),J0.type=j,J0.texture=H0}}function b(){let j=D0[E0];if(j!==void 0&&j.type!==void 0)J.bindTexture(j.type,null),j.type=void 0,j.texture=void 0}function e(){try{J.compressedTexImage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Q0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function i(){try{J.texSubImage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function h0(){try{J.texSubImage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function O0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function u0(){try{J.texStorage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function V0(){try{J.texStorage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function C0(){try{J.texImage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function r0(){try{J.texImage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function g0(j){if(o.equals(j)===!1)J.scissor(j.x,j.y,j.z,j.w),o.copy(j)}function k0(j){if(X0.equals(j)===!1)J.viewport(j.x,j.y,j.z,j.w),X0.copy(j)}function c0(j,H0){let r=q.get(H0);if(r===void 0)r=new WeakMap,q.set(H0,r);let J0=r.get(j);if(J0===void 0)J0=J.getUniformBlockIndex(H0,j.name),r.set(j,J0)}function a0(j,H0){let J0=q.get(H0).get(j);if(H.get(H0)!==J0)J.uniformBlockBinding(H0,J0,j.__bindingPointIndex),H.set(H0,J0)}function R8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),K.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),G={},E0=null,D0={},V={},U=new WeakMap,F=[],N=null,R=!1,E=null,D=null,M=null,O=null,C=null,A=null,k=null,L=new P0(0,0,0),v=0,z=!1,B=null,S=null,x=null,h=null,p=null,o.set(0,0,J.canvas.width,J.canvas.height),X0.set(0,0,J.canvas.width,J.canvas.height),Y.reset(),K.reset(),X.reset()}return{buffers:{color:Y,depth:K,stencil:X},enable:d,disable:K0,bindFramebuffer:W0,drawBuffers:w0,useProgram:s,setBlending:R0,setMaterial:G0,setFlipSided:I0,setCullFace:Y0,setLineWidth:p0,setPolygonOffset:L0,setScissorTest:A0,activeTexture:T,bindTexture:_,unbindTexture:b,compressedTexImage2D:e,compressedTexImage3D:Q0,texImage2D:C0,texImage3D:r0,updateUBOMapping:c0,uniformBlockBinding:a0,texStorage2D:u0,texStorage3D:V0,texSubImage2D:i,texSubImage3D:h0,compressedTexSubImage2D:O0,compressedTexSubImage3D:_0,scissor:g0,viewport:k0,reset:R8}}function hQ(J,Z,Q,$){let W=sX($);switch(Q){case 1021:return J*Z;case 1024:return J*Z;case 1025:return J*Z*2;case 1028:return J*Z/W.components*W.byteLength;case 1029:return J*Z/W.components*W.byteLength;case 1030:return J*Z*2/W.components*W.byteLength;case 1031:return J*Z*2/W.components*W.byteLength;case 1022:return J*Z*3/W.components*W.byteLength;case 1023:return J*Z*4/W.components*W.byteLength;case 1033:return J*Z*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Z,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Z,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Z+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Z+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Z+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Z+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Z+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Z+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Z+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Z+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Z+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Z+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Z+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Z+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Z+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Z/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Z/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Z/4)*16}throw Error(`Unable to determine texture byte length for ${Q} format.`)}function sX(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${J}.`)}function iX(J,Z,Q,$,W,Y,K){let X=Z.has("WEBGL_multisampled_render_to_texture")?Z.get("WEBGL_multisampled_render_to_texture"):null,H=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new t,G=new WeakMap,V,U=new WeakMap,F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function N(T,_){return F?new OffscreenCanvas(T,_):f7("canvas")}function R(T,_,b){let e=1,Q0=A0(T);if(Q0.width>b||Q0.height>b)e=b/Math.max(Q0.width,Q0.height);if(e<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let i=Math.floor(e*Q0.width),h0=Math.floor(e*Q0.height);if(V===void 0)V=N(i,h0);let O0=_?N(i,h0):V;return O0.width=i,O0.height=h0,O0.getContext("2d").drawImage(T,0,0,i,h0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q0.width+"x"+Q0.height+") to ("+i+"x"+h0+")."),O0}else{if("data"in T)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q0.width+"x"+Q0.height+").");return T}return T}function E(T){return T.generateMipmaps}function D(T){J.generateMipmap(T)}function M(T){if(T.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function O(T,_,b,e,Q0=!1){if(T!==null){if(J[T]!==void 0)return J[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let i=_;if(_===J.RED){if(b===J.FLOAT)i=J.R32F;if(b===J.HALF_FLOAT)i=J.R16F;if(b===J.UNSIGNED_BYTE)i=J.R8}if(_===J.RED_INTEGER){if(b===J.UNSIGNED_BYTE)i=J.R8UI;if(b===J.UNSIGNED_SHORT)i=J.R16UI;if(b===J.UNSIGNED_INT)i=J.R32UI;if(b===J.BYTE)i=J.R8I;if(b===J.SHORT)i=J.R16I;if(b===J.INT)i=J.R32I}if(_===J.RG){if(b===J.FLOAT)i=J.RG32F;if(b===J.HALF_FLOAT)i=J.RG16F;if(b===J.UNSIGNED_BYTE)i=J.RG8}if(_===J.RG_INTEGER){if(b===J.UNSIGNED_BYTE)i=J.RG8UI;if(b===J.UNSIGNED_SHORT)i=J.RG16UI;if(b===J.UNSIGNED_INT)i=J.RG32UI;if(b===J.BYTE)i=J.RG8I;if(b===J.SHORT)i=J.RG16I;if(b===J.INT)i=J.RG32I}if(_===J.RGB_INTEGER){if(b===J.UNSIGNED_BYTE)i=J.RGB8UI;if(b===J.UNSIGNED_SHORT)i=J.RGB16UI;if(b===J.UNSIGNED_INT)i=J.RGB32UI;if(b===J.BYTE)i=J.RGB8I;if(b===J.SHORT)i=J.RGB16I;if(b===J.INT)i=J.RGB32I}if(_===J.RGBA_INTEGER){if(b===J.UNSIGNED_BYTE)i=J.RGBA8UI;if(b===J.UNSIGNED_SHORT)i=J.RGBA16UI;if(b===J.UNSIGNED_INT)i=J.RGBA32UI;if(b===J.BYTE)i=J.RGBA8I;if(b===J.SHORT)i=J.RGBA16I;if(b===J.INT)i=J.RGBA32I}if(_===J.RGB){if(b===J.UNSIGNED_INT_5_9_9_9_REV)i=J.RGB9_E5}if(_===J.RGBA){let h0=Q0?"linear":t0.getTransfer(e);if(b===J.FLOAT)i=J.RGBA32F;if(b===J.HALF_FLOAT)i=J.RGBA16F;if(b===J.UNSIGNED_BYTE)i=h0==="srgb"?J.SRGB8_ALPHA8:J.RGBA8;if(b===J.UNSIGNED_SHORT_4_4_4_4)i=J.RGBA4;if(b===J.UNSIGNED_SHORT_5_5_5_1)i=J.RGB5_A1}if(i===J.R16F||i===J.R32F||i===J.RG16F||i===J.RG32F||i===J.RGBA16F||i===J.RGBA32F)Z.get("EXT_color_buffer_float");return i}function C(T,_){let b;if(T){if(_===null||_===1014||_===1020)b=J.DEPTH24_STENCIL8;else if(_===1015)b=J.DEPTH32F_STENCIL8;else if(_===1012)b=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(_===null||_===1014||_===1020)b=J.DEPTH_COMPONENT24;else if(_===1015)b=J.DEPTH_COMPONENT32F;else if(_===1012)b=J.DEPTH_COMPONENT16;return b}function A(T,_){if(E(T)===!0||T.isFramebufferTexture&&T.minFilter!==1003&&T.minFilter!==1006)return Math.log2(Math.max(_.width,_.height))+1;else if(T.mipmaps!==void 0&&T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return _.mipmaps.length;else return 1}function k(T){let _=T.target;if(_.removeEventListener("dispose",k),v(_),_.isVideoTexture)G.delete(_)}function L(T){let _=T.target;_.removeEventListener("dispose",L),B(_)}function v(T){let _=$.get(T);if(_.__webglInit===void 0)return;let b=T.source,e=U.get(b);if(e){let Q0=e[_.__cacheKey];if(Q0.usedTimes--,Q0.usedTimes===0)z(T);if(Object.keys(e).length===0)U.delete(b)}$.remove(T)}function z(T){let _=$.get(T);J.deleteTexture(_.__webglTexture);let b=T.source,e=U.get(b);delete e[_.__cacheKey],K.memory.textures--}function B(T){let _=$.get(T);if(T.depthTexture)T.depthTexture.dispose(),$.remove(T.depthTexture);if(T.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(_.__webglFramebuffer[e]))for(let Q0=0;Q0<_.__webglFramebuffer[e].length;Q0++)J.deleteFramebuffer(_.__webglFramebuffer[e][Q0]);else J.deleteFramebuffer(_.__webglFramebuffer[e]);if(_.__webglDepthbuffer)J.deleteRenderbuffer(_.__webglDepthbuffer[e])}else{if(Array.isArray(_.__webglFramebuffer))for(let e=0;e<_.__webglFramebuffer.length;e++)J.deleteFramebuffer(_.__webglFramebuffer[e]);else J.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer)J.deleteRenderbuffer(_.__webglDepthbuffer);if(_.__webglMultisampledFramebuffer)J.deleteFramebuffer(_.__webglMultisampledFramebuffer);if(_.__webglColorRenderbuffer){for(let e=0;e<_.__webglColorRenderbuffer.length;e++)if(_.__webglColorRenderbuffer[e])J.deleteRenderbuffer(_.__webglColorRenderbuffer[e])}if(_.__webglDepthRenderbuffer)J.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let b=T.textures;for(let e=0,Q0=b.length;e<Q0;e++){let i=$.get(b[e]);if(i.__webglTexture)J.deleteTexture(i.__webglTexture),K.memory.textures--;$.remove(b[e])}$.remove(T)}let S=0;function x(){S=0}function h(){let T=S;if(T>=W.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+W.maxTextures);return S+=1,T}function p(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function n(T,_){let b=$.get(T);if(T.isVideoTexture)p0(T);if(T.isRenderTargetTexture===!1&&T.version>0&&b.__version!==T.version){let e=T.image;if(e===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(e.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X0(b,T,_);return}}Q.bindTexture(J.TEXTURE_2D,b.__webglTexture,J.TEXTURE0+_)}function m(T,_){let b=$.get(T);if(T.version>0&&b.__version!==T.version){X0(b,T,_);return}Q.bindTexture(J.TEXTURE_2D_ARRAY,b.__webglTexture,J.TEXTURE0+_)}function a(T,_){let b=$.get(T);if(T.version>0&&b.__version!==T.version){X0(b,T,_);return}Q.bindTexture(J.TEXTURE_3D,b.__webglTexture,J.TEXTURE0+_)}function l(T,_){let b=$.get(T);if(T.version>0&&b.__version!==T.version){c(b,T,_);return}Q.bindTexture(J.TEXTURE_CUBE_MAP,b.__webglTexture,J.TEXTURE0+_)}let E0={[1000]:J.REPEAT,[1001]:J.CLAMP_TO_EDGE,[1002]:J.MIRRORED_REPEAT},D0={[1003]:J.NEAREST,[1004]:J.NEAREST_MIPMAP_NEAREST,[1005]:J.NEAREST_MIPMAP_LINEAR,[1006]:J.LINEAR,[1007]:J.LINEAR_MIPMAP_NEAREST,[1008]:J.LINEAR_MIPMAP_LINEAR},f0={[512]:J.NEVER,[519]:J.ALWAYS,[513]:J.LESS,[515]:J.LEQUAL,[514]:J.EQUAL,[518]:J.GEQUAL,[516]:J.GREATER,[517]:J.NOTEQUAL};function d0(T,_){if(_.type===1015&&Z.has("OES_texture_float_linear")===!1&&(_.magFilter===1006||_.magFilter===1007||_.magFilter===1005||_.magFilter===1008||_.minFilter===1006||_.minFilter===1007||_.minFilter===1005||_.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(T,J.TEXTURE_WRAP_S,E0[_.wrapS]),J.texParameteri(T,J.TEXTURE_WRAP_T,E0[_.wrapT]),T===J.TEXTURE_3D||T===J.TEXTURE_2D_ARRAY)J.texParameteri(T,J.TEXTURE_WRAP_R,E0[_.wrapR]);if(J.texParameteri(T,J.TEXTURE_MAG_FILTER,D0[_.magFilter]),J.texParameteri(T,J.TEXTURE_MIN_FILTER,D0[_.minFilter]),_.compareFunction)J.texParameteri(T,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(T,J.TEXTURE_COMPARE_FUNC,f0[_.compareFunction]);if(Z.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===1003)return;if(_.minFilter!==1005&&_.minFilter!==1008)return;if(_.type===1015&&Z.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||$.get(_).__currentAnisotropy){let b=Z.get("EXT_texture_filter_anisotropic");J.texParameterf(T,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,W.getMaxAnisotropy())),$.get(_).__currentAnisotropy=_.anisotropy}}}function o(T,_){let b=!1;if(T.__webglInit===void 0)T.__webglInit=!0,_.addEventListener("dispose",k);let e=_.source,Q0=U.get(e);if(Q0===void 0)Q0={},U.set(e,Q0);let i=p(_);if(i!==T.__cacheKey){if(Q0[i]===void 0)Q0[i]={texture:J.createTexture(),usedTimes:0},K.memory.textures++,b=!0;Q0[i].usedTimes++;let h0=Q0[T.__cacheKey];if(h0!==void 0){if(Q0[T.__cacheKey].usedTimes--,h0.usedTimes===0)z(_)}T.__cacheKey=i,T.__webglTexture=Q0[i].texture}return b}function X0(T,_,b){let e=J.TEXTURE_2D;if(_.isDataArrayTexture||_.isCompressedArrayTexture)e=J.TEXTURE_2D_ARRAY;if(_.isData3DTexture)e=J.TEXTURE_3D;let Q0=o(T,_),i=_.source;Q.bindTexture(e,T.__webglTexture,J.TEXTURE0+b);let h0=$.get(i);if(i.version!==h0.__version||Q0===!0){Q.activeTexture(J.TEXTURE0+b);let O0=t0.getPrimaries(t0.workingColorSpace),_0=_.colorSpace===""?null:t0.getPrimaries(_.colorSpace),u0=_.colorSpace===""||O0===_0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,_.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,_.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,u0);let V0=R(_.image,!1,W.maxTextureSize);V0=L0(_,V0);let C0=Y.convert(_.format,_.colorSpace),r0=Y.convert(_.type),g0=O(_.internalFormat,C0,r0,_.colorSpace,_.isVideoTexture);d0(e,_);let k0,c0=_.mipmaps,a0=_.isVideoTexture!==!0,R8=h0.__version===void 0||Q0===!0,j=i.dataReady,H0=A(_,V0);if(_.isDepthTexture){if(g0=C(_.format===1027,_.type),R8)if(a0)Q.texStorage2D(J.TEXTURE_2D,1,g0,V0.width,V0.height);else Q.texImage2D(J.TEXTURE_2D,0,g0,V0.width,V0.height,0,C0,r0,null)}else if(_.isDataTexture)if(c0.length>0){if(a0&&R8)Q.texStorage2D(J.TEXTURE_2D,H0,g0,c0[0].width,c0[0].height);for(let r=0,J0=c0.length;r<J0;r++)if(k0=c0[r],a0){if(j)Q.texSubImage2D(J.TEXTURE_2D,r,0,0,k0.width,k0.height,C0,r0,k0.data)}else Q.texImage2D(J.TEXTURE_2D,r,g0,k0.width,k0.height,0,C0,r0,k0.data);_.generateMipmaps=!1}else if(a0){if(R8)Q.texStorage2D(J.TEXTURE_2D,H0,g0,V0.width,V0.height);if(j)Q.texSubImage2D(J.TEXTURE_2D,0,0,0,V0.width,V0.height,C0,r0,V0.data)}else Q.texImage2D(J.TEXTURE_2D,0,g0,V0.width,V0.height,0,C0,r0,V0.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){if(a0&&R8)Q.texStorage3D(J.TEXTURE_2D_ARRAY,H0,g0,c0[0].width,c0[0].height,V0.depth);for(let r=0,J0=c0.length;r<J0;r++)if(k0=c0[r],_.format!==1023)if(C0!==null)if(a0){if(j)if(_.layerUpdates.size>0){let B0=hQ(k0.width,k0.height,_.format,_.type);for(let M0 of _.layerUpdates){let i0=k0.data.subarray(M0*B0/k0.data.BYTES_PER_ELEMENT,(M0+1)*B0/k0.data.BYTES_PER_ELEMENT);Q.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,r,0,0,M0,k0.width,k0.height,1,C0,i0)}_.clearLayerUpdates()}else Q.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,r,0,0,0,k0.width,k0.height,V0.depth,C0,k0.data)}else Q.compressedTexImage3D(J.TEXTURE_2D_ARRAY,r,g0,k0.width,k0.height,V0.depth,0,k0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(a0){if(j)Q.texSubImage3D(J.TEXTURE_2D_ARRAY,r,0,0,0,k0.width,k0.height,V0.depth,C0,r0,k0.data)}else Q.texImage3D(J.TEXTURE_2D_ARRAY,r,g0,k0.width,k0.height,V0.depth,0,C0,r0,k0.data)}else{if(a0&&R8)Q.texStorage2D(J.TEXTURE_2D,H0,g0,c0[0].width,c0[0].height);for(let r=0,J0=c0.length;r<J0;r++)if(k0=c0[r],_.format!==1023)if(C0!==null)if(a0){if(j)Q.compressedTexSubImage2D(J.TEXTURE_2D,r,0,0,k0.width,k0.height,C0,k0.data)}else Q.compressedTexImage2D(J.TEXTURE_2D,r,g0,k0.width,k0.height,0,k0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(a0){if(j)Q.texSubImage2D(J.TEXTURE_2D,r,0,0,k0.width,k0.height,C0,r0,k0.data)}else Q.texImage2D(J.TEXTURE_2D,r,g0,k0.width,k0.height,0,C0,r0,k0.data)}else if(_.isDataArrayTexture)if(a0){if(R8)Q.texStorage3D(J.TEXTURE_2D_ARRAY,H0,g0,V0.width,V0.height,V0.depth);if(j)if(_.layerUpdates.size>0){let r=hQ(V0.width,V0.height,_.format,_.type);for(let J0 of _.layerUpdates){let B0=V0.data.subarray(J0*r/V0.data.BYTES_PER_ELEMENT,(J0+1)*r/V0.data.BYTES_PER_ELEMENT);Q.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,J0,V0.width,V0.height,1,C0,r0,B0)}_.clearLayerUpdates()}else Q.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,V0.width,V0.height,V0.depth,C0,r0,V0.data)}else Q.texImage3D(J.TEXTURE_2D_ARRAY,0,g0,V0.width,V0.height,V0.depth,0,C0,r0,V0.data);else if(_.isData3DTexture)if(a0){if(R8)Q.texStorage3D(J.TEXTURE_3D,H0,g0,V0.width,V0.height,V0.depth);if(j)Q.texSubImage3D(J.TEXTURE_3D,0,0,0,0,V0.width,V0.height,V0.depth,C0,r0,V0.data)}else Q.texImage3D(J.TEXTURE_3D,0,g0,V0.width,V0.height,V0.depth,0,C0,r0,V0.data);else if(_.isFramebufferTexture){if(R8)if(a0)Q.texStorage2D(J.TEXTURE_2D,H0,g0,V0.width,V0.height);else{let{width:r,height:J0}=V0;for(let B0=0;B0<H0;B0++)Q.texImage2D(J.TEXTURE_2D,B0,g0,r,J0,0,C0,r0,null),r>>=1,J0>>=1}}else if(c0.length>0){if(a0&&R8){let r=A0(c0[0]);Q.texStorage2D(J.TEXTURE_2D,H0,g0,r.width,r.height)}for(let r=0,J0=c0.length;r<J0;r++)if(k0=c0[r],a0){if(j)Q.texSubImage2D(J.TEXTURE_2D,r,0,0,C0,r0,k0)}else Q.texImage2D(J.TEXTURE_2D,r,g0,C0,r0,k0);_.generateMipmaps=!1}else if(a0){if(R8){let r=A0(V0);Q.texStorage2D(J.TEXTURE_2D,H0,g0,r.width,r.height)}if(j)Q.texSubImage2D(J.TEXTURE_2D,0,0,0,C0,r0,V0)}else Q.texImage2D(J.TEXTURE_2D,0,g0,C0,r0,V0);if(E(_))D(e);if(h0.__version=i.version,_.onUpdate)_.onUpdate(_)}T.__version=_.version}function c(T,_,b){if(_.image.length!==6)return;let e=o(T,_),Q0=_.source;Q.bindTexture(J.TEXTURE_CUBE_MAP,T.__webglTexture,J.TEXTURE0+b);let i=$.get(Q0);if(Q0.version!==i.__version||e===!0){Q.activeTexture(J.TEXTURE0+b);let h0=t0.getPrimaries(t0.workingColorSpace),O0=_.colorSpace===""?null:t0.getPrimaries(_.colorSpace),_0=_.colorSpace===""||h0===O0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,_.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,_.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,_0);let u0=_.isCompressedTexture||_.image[0].isCompressedTexture,V0=_.image[0]&&_.image[0].isDataTexture,C0=[];for(let J0=0;J0<6;J0++){if(!u0&&!V0)C0[J0]=R(_.image[J0],!0,W.maxCubemapSize);else C0[J0]=V0?_.image[J0].image:_.image[J0];C0[J0]=L0(_,C0[J0])}let r0=C0[0],g0=Y.convert(_.format,_.colorSpace),k0=Y.convert(_.type),c0=O(_.internalFormat,g0,k0,_.colorSpace),a0=_.isVideoTexture!==!0,R8=i.__version===void 0||e===!0,j=Q0.dataReady,H0=A(_,r0);d0(J.TEXTURE_CUBE_MAP,_);let r;if(u0){if(a0&&R8)Q.texStorage2D(J.TEXTURE_CUBE_MAP,H0,c0,r0.width,r0.height);for(let J0=0;J0<6;J0++){r=C0[J0].mipmaps;for(let B0=0;B0<r.length;B0++){let M0=r[B0];if(_.format!==1023)if(g0!==null)if(a0){if(j)Q.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,B0,0,0,M0.width,M0.height,g0,M0.data)}else Q.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,B0,c0,M0.width,M0.height,0,M0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(a0){if(j)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,B0,0,0,M0.width,M0.height,g0,k0,M0.data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,B0,c0,M0.width,M0.height,0,g0,k0,M0.data)}}}else{if(r=_.mipmaps,a0&&R8){if(r.length>0)H0++;let J0=A0(C0[0]);Q.texStorage2D(J.TEXTURE_CUBE_MAP,H0,c0,J0.width,J0.height)}for(let J0=0;J0<6;J0++)if(V0){if(a0){if(j)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,0,0,0,C0[J0].width,C0[J0].height,g0,k0,C0[J0].data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,0,c0,C0[J0].width,C0[J0].height,0,g0,k0,C0[J0].data);for(let B0=0;B0<r.length;B0++){let i0=r[B0].image[J0].image;if(a0){if(j)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,B0+1,0,0,i0.width,i0.height,g0,k0,i0.data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,B0+1,c0,i0.width,i0.height,0,g0,k0,i0.data)}}else{if(a0){if(j)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,0,0,0,g0,k0,C0[J0])}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,0,c0,g0,k0,C0[J0]);for(let B0=0;B0<r.length;B0++){let M0=r[B0];if(a0){if(j)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,B0+1,0,0,g0,k0,M0.image[J0])}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,B0+1,c0,g0,k0,M0.image[J0])}}}if(E(_))D(J.TEXTURE_CUBE_MAP);if(i.__version=Q0.version,_.onUpdate)_.onUpdate(_)}T.__version=_.version}function $0(T,_,b,e,Q0,i){let h0=Y.convert(b.format,b.colorSpace),O0=Y.convert(b.type),_0=O(b.internalFormat,h0,O0,b.colorSpace),u0=$.get(_),V0=$.get(b);if(V0.__renderTarget=_,!u0.__hasExternalTextures){let C0=Math.max(1,_.width>>i),r0=Math.max(1,_.height>>i);if(Q0===J.TEXTURE_3D||Q0===J.TEXTURE_2D_ARRAY)Q.texImage3D(Q0,i,_0,C0,r0,_.depth,0,h0,O0,null);else Q.texImage2D(Q0,i,_0,C0,r0,0,h0,O0,null)}if(Q.bindFramebuffer(J.FRAMEBUFFER,T),Y0(_))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,e,Q0,V0.__webglTexture,0,I0(_));else if(Q0===J.TEXTURE_2D||Q0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&Q0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,e,Q0,V0.__webglTexture,i);Q.bindFramebuffer(J.FRAMEBUFFER,null)}function d(T,_,b){if(J.bindRenderbuffer(J.RENDERBUFFER,T),_.depthBuffer){let e=_.depthTexture,Q0=e&&e.isDepthTexture?e.type:null,i=C(_.stencilBuffer,Q0),h0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,O0=I0(_);if(Y0(_))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,O0,i,_.width,_.height);else if(b)J.renderbufferStorageMultisample(J.RENDERBUFFER,O0,i,_.width,_.height);else J.renderbufferStorage(J.RENDERBUFFER,i,_.width,_.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,h0,J.RENDERBUFFER,T)}else{let e=_.textures;for(let Q0=0;Q0<e.length;Q0++){let i=e[Q0],h0=Y.convert(i.format,i.colorSpace),O0=Y.convert(i.type),_0=O(i.internalFormat,h0,O0,i.colorSpace),u0=I0(_);if(b&&Y0(_)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,u0,_0,_.width,_.height);else if(Y0(_))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,u0,_0,_.width,_.height);else J.renderbufferStorage(J.RENDERBUFFER,_0,_.width,_.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function K0(T,_){if(_&&_.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Q.bindFramebuffer(J.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let e=$.get(_.depthTexture);if(e.__renderTarget=_,!e.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0;n(_.depthTexture,0);let Q0=e.__webglTexture,i=I0(_);if(_.depthTexture.format===1026)if(Y0(_))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,Q0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,Q0,0);else if(_.depthTexture.format===1027)if(Y0(_))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,Q0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,Q0,0);else throw Error("Unknown depthTexture format")}function W0(T){let _=$.get(T),b=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let e=T.depthTexture;if(_.__depthDisposeCallback)_.__depthDisposeCallback();if(e){let Q0=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,e.removeEventListener("dispose",Q0)};e.addEventListener("dispose",Q0),_.__depthDisposeCallback=Q0}_.__boundDepthTexture=e}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(b)throw Error("target.depthTexture not supported in Cube render targets");K0(_.__webglFramebuffer,T)}else if(b){_.__webglDepthbuffer=[];for(let e=0;e<6;e++)if(Q.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer[e]),_.__webglDepthbuffer[e]===void 0)_.__webglDepthbuffer[e]=J.createRenderbuffer(),d(_.__webglDepthbuffer[e],T,!1);else{let Q0=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,i=_.__webglDepthbuffer[e];J.bindRenderbuffer(J.RENDERBUFFER,i),J.framebufferRenderbuffer(J.FRAMEBUFFER,Q0,J.RENDERBUFFER,i)}}else if(Q.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=J.createRenderbuffer(),d(_.__webglDepthbuffer,T,!1);else{let e=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Q0=_.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,Q0),J.framebufferRenderbuffer(J.FRAMEBUFFER,e,J.RENDERBUFFER,Q0)}Q.bindFramebuffer(J.FRAMEBUFFER,null)}function w0(T,_,b){let e=$.get(T);if(_!==void 0)$0(e.__webglFramebuffer,T,T.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(b!==void 0)W0(T)}function s(T){let _=T.texture,b=$.get(T),e=$.get(_);T.addEventListener("dispose",L);let Q0=T.textures,i=T.isWebGLCubeRenderTarget===!0,h0=Q0.length>1;if(!h0){if(e.__webglTexture===void 0)e.__webglTexture=J.createTexture();e.__version=_.version,K.memory.textures++}if(i){b.__webglFramebuffer=[];for(let O0=0;O0<6;O0++)if(_.mipmaps&&_.mipmaps.length>0){b.__webglFramebuffer[O0]=[];for(let _0=0;_0<_.mipmaps.length;_0++)b.__webglFramebuffer[O0][_0]=J.createFramebuffer()}else b.__webglFramebuffer[O0]=J.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){b.__webglFramebuffer=[];for(let O0=0;O0<_.mipmaps.length;O0++)b.__webglFramebuffer[O0]=J.createFramebuffer()}else b.__webglFramebuffer=J.createFramebuffer();if(h0)for(let O0=0,_0=Q0.length;O0<_0;O0++){let u0=$.get(Q0[O0]);if(u0.__webglTexture===void 0)u0.__webglTexture=J.createTexture(),K.memory.textures++}if(T.samples>0&&Y0(T)===!1){b.__webglMultisampledFramebuffer=J.createFramebuffer(),b.__webglColorRenderbuffer=[],Q.bindFramebuffer(J.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let O0=0;O0<Q0.length;O0++){let _0=Q0[O0];b.__webglColorRenderbuffer[O0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,b.__webglColorRenderbuffer[O0]);let u0=Y.convert(_0.format,_0.colorSpace),V0=Y.convert(_0.type),C0=O(_0.internalFormat,u0,V0,_0.colorSpace,T.isXRRenderTarget===!0),r0=I0(T);J.renderbufferStorageMultisample(J.RENDERBUFFER,r0,C0,T.width,T.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.RENDERBUFFER,b.__webglColorRenderbuffer[O0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),T.depthBuffer)b.__webglDepthRenderbuffer=J.createRenderbuffer(),d(b.__webglDepthRenderbuffer,T,!0);Q.bindFramebuffer(J.FRAMEBUFFER,null)}}if(i){Q.bindTexture(J.TEXTURE_CUBE_MAP,e.__webglTexture),d0(J.TEXTURE_CUBE_MAP,_);for(let O0=0;O0<6;O0++)if(_.mipmaps&&_.mipmaps.length>0)for(let _0=0;_0<_.mipmaps.length;_0++)$0(b.__webglFramebuffer[O0][_0],T,_,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,_0);else $0(b.__webglFramebuffer[O0],T,_,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0);if(E(_))D(J.TEXTURE_CUBE_MAP);Q.unbindTexture()}else if(h0){for(let O0=0,_0=Q0.length;O0<_0;O0++){let u0=Q0[O0],V0=$.get(u0);if(Q.bindTexture(J.TEXTURE_2D,V0.__webglTexture),d0(J.TEXTURE_2D,u0),$0(b.__webglFramebuffer,T,u0,J.COLOR_ATTACHMENT0+O0,J.TEXTURE_2D,0),E(u0))D(J.TEXTURE_2D)}Q.unbindTexture()}else{let O0=J.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)O0=T.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Q.bindTexture(O0,e.__webglTexture),d0(O0,_),_.mipmaps&&_.mipmaps.length>0)for(let _0=0;_0<_.mipmaps.length;_0++)$0(b.__webglFramebuffer[_0],T,_,J.COLOR_ATTACHMENT0,O0,_0);else $0(b.__webglFramebuffer,T,_,J.COLOR_ATTACHMENT0,O0,0);if(E(_))D(O0);Q.unbindTexture()}if(T.depthBuffer)W0(T)}function Z0(T){let _=T.textures;for(let b=0,e=_.length;b<e;b++){let Q0=_[b];if(E(Q0)){let i=M(T),h0=$.get(Q0).__webglTexture;Q.bindTexture(i,h0),D(i),Q.unbindTexture()}}}let I=[],R0=[];function G0(T){if(T.samples>0){if(Y0(T)===!1){let{textures:_,width:b,height:e}=T,Q0=J.COLOR_BUFFER_BIT,i=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,h0=$.get(T),O0=_.length>1;if(O0)for(let _0=0;_0<_.length;_0++)Q.bindFramebuffer(J.FRAMEBUFFER,h0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+_0,J.RENDERBUFFER,null),Q.bindFramebuffer(J.FRAMEBUFFER,h0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+_0,J.TEXTURE_2D,null,0);Q.bindFramebuffer(J.READ_FRAMEBUFFER,h0.__webglMultisampledFramebuffer),Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,h0.__webglFramebuffer);for(let _0=0;_0<_.length;_0++){if(T.resolveDepthBuffer){if(T.depthBuffer)Q0|=J.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)Q0|=J.STENCIL_BUFFER_BIT}if(O0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,h0.__webglColorRenderbuffer[_0]);let u0=$.get(_[_0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,u0,0)}if(J.blitFramebuffer(0,0,b,e,0,0,b,e,Q0,J.NEAREST),H===!0){if(I.length=0,R0.length=0,I.push(J.COLOR_ATTACHMENT0+_0),T.depthBuffer&&T.resolveDepthBuffer===!1)I.push(i),R0.push(i),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,R0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,I)}}if(Q.bindFramebuffer(J.READ_FRAMEBUFFER,null),Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),O0)for(let _0=0;_0<_.length;_0++){Q.bindFramebuffer(J.FRAMEBUFFER,h0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+_0,J.RENDERBUFFER,h0.__webglColorRenderbuffer[_0]);let u0=$.get(_[_0]).__webglTexture;Q.bindFramebuffer(J.FRAMEBUFFER,h0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+_0,J.TEXTURE_2D,u0,0)}Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,h0.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&H){let _=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[_])}}}function I0(T){return Math.min(W.maxSamples,T.samples)}function Y0(T){let _=$.get(T);return T.samples>0&&Z.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function p0(T){let _=K.render.frame;if(G.get(T)!==_)G.set(T,_),T.update()}function L0(T,_){let{colorSpace:b,format:e,type:Q0}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return _;if(b!=="srgb-linear"&&b!=="")if(t0.getTransfer(b)==="srgb"){if(e!==1023||Q0!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",b);return _}function A0(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)q.width=T.naturalWidth||T.width,q.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)q.width=T.displayWidth,q.height=T.displayHeight;else q.width=T.width,q.height=T.height;return q}this.allocateTextureUnit=h,this.resetTextureUnits=x,this.setTexture2D=n,this.setTexture2DArray=m,this.setTexture3D=a,this.setTextureCube=l,this.rebindTextures=w0,this.setupRenderTarget=s,this.updateRenderTargetMipmap=Z0,this.updateMultisampleRenderTarget=G0,this.setupDepthRenderbuffer=W0,this.setupFrameBufferTexture=$0,this.useMultisampledRTT=Y0}function oX(J,Z){function Q($,W=""){let Y,K=t0.getTransfer(W);if($===1009)return J.UNSIGNED_BYTE;if($===1017)return J.UNSIGNED_SHORT_4_4_4_4;if($===1018)return J.UNSIGNED_SHORT_5_5_5_1;if($===35902)return J.UNSIGNED_INT_5_9_9_9_REV;if($===1010)return J.BYTE;if($===1011)return J.SHORT;if($===1012)return J.UNSIGNED_SHORT;if($===1013)return J.INT;if($===1014)return J.UNSIGNED_INT;if($===1015)return J.FLOAT;if($===1016)return J.HALF_FLOAT;if($===1021)return J.ALPHA;if($===1022)return J.RGB;if($===1023)return J.RGBA;if($===1024)return J.LUMINANCE;if($===1025)return J.LUMINANCE_ALPHA;if($===1026)return J.DEPTH_COMPONENT;if($===1027)return J.DEPTH_STENCIL;if($===1028)return J.RED;if($===1029)return J.RED_INTEGER;if($===1030)return J.RG;if($===1031)return J.RG_INTEGER;if($===1033)return J.RGBA_INTEGER;if($===33776||$===33777||$===33778||$===33779)if(K==="srgb")if(Y=Z.get("WEBGL_compressed_texture_s3tc_srgb"),Y!==null){if($===33776)return Y.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===33777)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===33778)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===33779)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Y=Z.get("WEBGL_compressed_texture_s3tc"),Y!==null){if($===33776)return Y.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===33777)return Y.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===33778)return Y.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===33779)return Y.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===35840||$===35841||$===35842||$===35843)if(Y=Z.get("WEBGL_compressed_texture_pvrtc"),Y!==null){if($===35840)return Y.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===35841)return Y.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===35842)return Y.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===35843)return Y.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===36196||$===37492||$===37496)if(Y=Z.get("WEBGL_compressed_texture_etc"),Y!==null){if($===36196||$===37492)return K==="srgb"?Y.COMPRESSED_SRGB8_ETC2:Y.COMPRESSED_RGB8_ETC2;if($===37496)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Y.COMPRESSED_RGBA8_ETC2_EAC}else return null;if($===37808||$===37809||$===37810||$===37811||$===37812||$===37813||$===37814||$===37815||$===37816||$===37817||$===37818||$===37819||$===37820||$===37821)if(Y=Z.get("WEBGL_compressed_texture_astc"),Y!==null){if($===37808)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Y.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===37809)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Y.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===37810)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Y.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===37811)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Y.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===37812)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Y.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===37813)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Y.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===37814)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Y.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===37815)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Y.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===37816)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Y.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===37817)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Y.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===37818)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Y.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===37819)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Y.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===37820)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Y.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===37821)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Y.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===36492||$===36494||$===36495)if(Y=Z.get("EXT_texture_compression_bptc"),Y!==null){if($===36492)return K==="srgb"?Y.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Y.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===36494)return Y.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===36495)return Y.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===36283||$===36284||$===36285||$===36286)if(Y=Z.get("EXT_texture_compression_rgtc"),Y!==null){if($===36492)return Y.COMPRESSED_RED_RGTC1_EXT;if($===36284)return Y.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===36285)return Y.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===36286)return Y.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if($===1020)return J.UNSIGNED_INT_24_8;return J[$]!==void 0?J[$]:null}return{convert:Q}}class j$ extends d8{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}class l0 extends D8{constructor(){super();this.isGroup=!0,this.type="Group"}}var aX={type:"move"};class j7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new l0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new l0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new l0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Z=this._hand;if(Z)for(let Q of J.hand.values())this._getHandJoint(Z,Q)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Z,Q){let $=null,W=null,Y=null,K=this._targetRay,X=this._grip,H=this._hand;if(J&&Z.session.visibilityState!=="visible-blurred"){if(H&&J.hand){Y=!0;for(let N of J.hand.values()){let R=Z.getJointPose(N,Q),E=this._getHandJoint(H,N);if(R!==null)E.matrix.fromArray(R.transform.matrix),E.matrix.decompose(E.position,E.rotation,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=R.radius;E.visible=R!==null}let q=H.joints["index-finger-tip"],G=H.joints["thumb-tip"],V=q.position.distanceTo(G.position),U=0.02,F=0.005;if(H.inputState.pinching&&V>U+F)H.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!H.inputState.pinching&&V<=U-F)H.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(W=Z.getPose(J.gripSpace,Q),W!==null){if(X.matrix.fromArray(W.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,W.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(W.linearVelocity);else X.hasLinearVelocity=!1;if(W.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(W.angularVelocity);else X.hasAngularVelocity=!1}}if(K!==null){if($=Z.getPose(J.targetRaySpace,Q),$===null&&W!==null)$=W;if($!==null){if(K.matrix.fromArray($.transform.matrix),K.matrix.decompose(K.position,K.rotation,K.scale),K.matrixWorldNeedsUpdate=!0,$.linearVelocity)K.hasLinearVelocity=!0,K.linearVelocity.copy($.linearVelocity);else K.hasLinearVelocity=!1;if($.angularVelocity)K.hasAngularVelocity=!0,K.angularVelocity.copy($.angularVelocity);else K.hasAngularVelocity=!1;this.dispatchEvent(aX)}}}if(K!==null)K.visible=$!==null;if(X!==null)X.visible=W!==null;if(H!==null)H.visible=Y!==null;return this}_getHandJoint(J,Z){if(J.joints[Z.jointName]===void 0){let Q=new l0;Q.matrixAutoUpdate=!1,Q.visible=!1,J.joints[Z.jointName]=Q,J.add(Q)}return J.joints[Z.jointName]}}var rX=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tX=`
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

}`;class f${constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Z,Q){if(this.texture===null){let $=new x8,W=J.properties.get($);if(W.__webglTexture=Z.texture,Z.depthNear!=Q.depthNear||Z.depthFar!=Q.depthFar)this.depthNear=Z.depthNear,this.depthFar=Z.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Z=J.cameras[0].viewport,Q=new _8({vertexShader:rX,fragmentShader:tX,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Z.z},depthHeight:{value:Z.w}}});this.mesh=new U0(new y5(20,20),Q)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class y$ extends N6{constructor(J,Z){super();let Q=this,$=null,W=1,Y=null,K="local-floor",X=1,H=null,q=null,G=null,V=null,U=null,F=null,N=new f$,R=Z.getContextAttributes(),E=null,D=null,M=[],O=[],C=new t,A=null,k=new d8;k.viewport=new H8;let L=new d8;L.viewport=new H8;let v=[k,L],z=new j$,B=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(o){let X0=M[o];if(X0===void 0)X0=new j7,M[o]=X0;return X0.getTargetRaySpace()},this.getControllerGrip=function(o){let X0=M[o];if(X0===void 0)X0=new j7,M[o]=X0;return X0.getGripSpace()},this.getHand=function(o){let X0=M[o];if(X0===void 0)X0=new j7,M[o]=X0;return X0.getHandSpace()};function x(o){let X0=O.indexOf(o.inputSource);if(X0===-1)return;let c=M[X0];if(c!==void 0)c.update(o.inputSource,o.frame,H||Y),c.dispatchEvent({type:o.type,data:o.inputSource})}function h(){$.removeEventListener("select",x),$.removeEventListener("selectstart",x),$.removeEventListener("selectend",x),$.removeEventListener("squeeze",x),$.removeEventListener("squeezestart",x),$.removeEventListener("squeezeend",x),$.removeEventListener("end",h),$.removeEventListener("inputsourceschange",p);for(let o=0;o<M.length;o++){let X0=O[o];if(X0===null)continue;O[o]=null,M[o].disconnect(X0)}B=null,S=null,N.reset(),J.setRenderTarget(E),U=null,V=null,G=null,$=null,D=null,d0.stop(),Q.isPresenting=!1,J.setPixelRatio(A),J.setSize(C.width,C.height,!1),Q.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(o){if(W=o,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(o){if(K=o,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return H||Y},this.setReferenceSpace=function(o){H=o},this.getBaseLayer=function(){return V!==null?V:U},this.getBinding=function(){return G},this.getFrame=function(){return F},this.getSession=function(){return $},this.setSession=async function(o){if($=o,$!==null){if(E=J.getRenderTarget(),$.addEventListener("select",x),$.addEventListener("selectstart",x),$.addEventListener("selectend",x),$.addEventListener("squeeze",x),$.addEventListener("squeezestart",x),$.addEventListener("squeezeend",x),$.addEventListener("end",h),$.addEventListener("inputsourceschange",p),R.xrCompatible!==!0)await Z.makeXRCompatible();if(A=J.getPixelRatio(),J.getSize(C),$.renderState.layers===void 0){let X0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:W};U=new XRWebGLLayer($,Z,X0),$.updateRenderState({baseLayer:U}),J.setPixelRatio(1),J.setSize(U.framebufferWidth,U.framebufferHeight,!1),D=new h8(U.framebufferWidth,U.framebufferHeight,{format:1023,type:1009,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil})}else{let X0=null,c=null,$0=null;if(R.depth)$0=R.stencil?Z.DEPTH24_STENCIL8:Z.DEPTH_COMPONENT24,X0=R.stencil?1027:1026,c=R.stencil?1020:1014;let d={colorFormat:Z.RGBA8,depthFormat:$0,scaleFactor:W};G=new XRWebGLBinding($,Z),V=G.createProjectionLayer(d),$.updateRenderState({layers:[V]}),J.setPixelRatio(1),J.setSize(V.textureWidth,V.textureHeight,!1),D=new h8(V.textureWidth,V.textureHeight,{format:1023,type:1009,depthTexture:new YZ(V.textureWidth,V.textureHeight,c,void 0,void 0,void 0,void 0,void 0,void 0,X0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:V.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(X),H=null,Y=await $.requestReferenceSpace(K),d0.setContext($),d0.start(),Q.isPresenting=!0,Q.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if($!==null)return $.environmentBlendMode},this.getDepthTexture=function(){return N.getDepthTexture()};function p(o){for(let X0=0;X0<o.removed.length;X0++){let c=o.removed[X0],$0=O.indexOf(c);if($0>=0)O[$0]=null,M[$0].disconnect(c)}for(let X0=0;X0<o.added.length;X0++){let c=o.added[X0],$0=O.indexOf(c);if($0===-1){for(let K0=0;K0<M.length;K0++)if(K0>=O.length){O.push(c),$0=K0;break}else if(O[K0]===null){O[K0]=c,$0=K0;break}if($0===-1)break}let d=M[$0];if(d)d.connect(c)}}let n=new w,m=new w;function a(o,X0,c){n.setFromMatrixPosition(X0.matrixWorld),m.setFromMatrixPosition(c.matrixWorld);let $0=n.distanceTo(m),d=X0.projectionMatrix.elements,K0=c.projectionMatrix.elements,W0=d[14]/(d[10]-1),w0=d[14]/(d[10]+1),s=(d[9]+1)/d[5],Z0=(d[9]-1)/d[5],I=(d[8]-1)/d[0],R0=(K0[8]+1)/K0[0],G0=W0*I,I0=W0*R0,Y0=$0/(-I+R0),p0=Y0*-I;if(X0.matrixWorld.decompose(o.position,o.quaternion,o.scale),o.translateX(p0),o.translateZ(Y0),o.matrixWorld.compose(o.position,o.quaternion,o.scale),o.matrixWorldInverse.copy(o.matrixWorld).invert(),d[10]===-1)o.projectionMatrix.copy(X0.projectionMatrix),o.projectionMatrixInverse.copy(X0.projectionMatrixInverse);else{let L0=W0+Y0,A0=w0+Y0,T=G0-p0,_=I0+($0-p0),b=s*w0/A0*L0,e=Z0*w0/A0*L0;o.projectionMatrix.makePerspective(T,_,b,e,L0,A0),o.projectionMatrixInverse.copy(o.projectionMatrix).invert()}}function l(o,X0){if(X0===null)o.matrixWorld.copy(o.matrix);else o.matrixWorld.multiplyMatrices(X0.matrixWorld,o.matrix);o.matrixWorldInverse.copy(o.matrixWorld).invert()}this.updateCamera=function(o){if($===null)return;let{near:X0,far:c}=o;if(N.texture!==null){if(N.depthNear>0)X0=N.depthNear;if(N.depthFar>0)c=N.depthFar}if(z.near=L.near=k.near=X0,z.far=L.far=k.far=c,B!==z.near||S!==z.far)$.updateRenderState({depthNear:z.near,depthFar:z.far}),B=z.near,S=z.far;k.layers.mask=o.layers.mask|2,L.layers.mask=o.layers.mask|4,z.layers.mask=k.layers.mask|L.layers.mask;let $0=o.parent,d=z.cameras;l(z,$0);for(let K0=0;K0<d.length;K0++)l(d[K0],$0);if(d.length===2)a(z,k,L);else z.projectionMatrix.copy(k.projectionMatrix);E0(o,z,$0)};function E0(o,X0,c){if(c===null)o.matrix.copy(X0.matrixWorld);else o.matrix.copy(c.matrixWorld),o.matrix.invert(),o.matrix.multiply(X0.matrixWorld);if(o.matrix.decompose(o.position,o.quaternion,o.scale),o.updateMatrixWorld(!0),o.projectionMatrix.copy(X0.projectionMatrix),o.projectionMatrixInverse.copy(X0.projectionMatrixInverse),o.isPerspectiveCamera)o.fov=S9*2*Math.atan(1/o.projectionMatrix.elements[5]),o.zoom=1}this.getCamera=function(){return z},this.getFoveation=function(){if(V===null&&U===null)return;return X},this.setFoveation=function(o){if(X=o,V!==null)V.fixedFoveation=o;if(U!==null&&U.fixedFoveation!==void 0)U.fixedFoveation=o},this.hasDepthSensing=function(){return N.texture!==null},this.getDepthSensingMesh=function(){return N.getMesh(z)};let D0=null;function f0(o,X0){if(q=X0.getViewerPose(H||Y),F=X0,q!==null){let c=q.views;if(U!==null)J.setRenderTargetFramebuffer(D,U.framebuffer),J.setRenderTarget(D);let $0=!1;if(c.length!==z.cameras.length)z.cameras.length=0,$0=!0;for(let K0=0;K0<c.length;K0++){let W0=c[K0],w0=null;if(U!==null)w0=U.getViewport(W0);else{let Z0=G.getViewSubImage(V,W0);if(w0=Z0.viewport,K0===0)J.setRenderTargetTextures(D,Z0.colorTexture,V.ignoreDepthValues?void 0:Z0.depthStencilTexture),J.setRenderTarget(D)}let s=v[K0];if(s===void 0)s=new d8,s.layers.enable(K0),s.viewport=new H8,v[K0]=s;if(s.matrix.fromArray(W0.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.projectionMatrix.fromArray(W0.projectionMatrix),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.viewport.set(w0.x,w0.y,w0.width,w0.height),K0===0)z.matrix.copy(s.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale);if($0===!0)z.cameras.push(s)}let d=$.enabledFeatures;if(d&&d.includes("depth-sensing")){let K0=G.getDepthInformation(c[0]);if(K0&&K0.isValid&&K0.texture)N.init(J,K0,$.renderState)}}for(let c=0;c<M.length;c++){let $0=O[c],d=M[c];if($0!==null&&d!==void 0)d.update($0,X0,H||Y)}if(D0)D0(o,X0);if(X0.detectedPlanes)Q.dispatchEvent({type:"planesdetected",data:X0});F=null}let d0=new B$;d0.setAnimationLoop(f0),this.setAnimationLoop=function(o){D0=o},this.dispose=function(){}}}var V6=new z5,eX=new Y8;function JH(J,Z){function Q(E,D){if(E.matrixAutoUpdate===!0)E.updateMatrix();D.value.copy(E.matrix)}function $(E,D){if(D.color.getRGB(E.fogColor.value,R$(J)),D.isFog)E.fogNear.value=D.near,E.fogFar.value=D.far;else if(D.isFogExp2)E.fogDensity.value=D.density}function W(E,D,M,O,C){if(D.isMeshBasicMaterial)Y(E,D);else if(D.isMeshLambertMaterial)Y(E,D);else if(D.isMeshToonMaterial)Y(E,D),V(E,D);else if(D.isMeshPhongMaterial)Y(E,D),G(E,D);else if(D.isMeshStandardMaterial){if(Y(E,D),U(E,D),D.isMeshPhysicalMaterial)F(E,D,C)}else if(D.isMeshMatcapMaterial)Y(E,D),N(E,D);else if(D.isMeshDepthMaterial)Y(E,D);else if(D.isMeshDistanceMaterial)Y(E,D),R(E,D);else if(D.isMeshNormalMaterial)Y(E,D);else if(D.isLineBasicMaterial){if(K(E,D),D.isLineDashedMaterial)X(E,D)}else if(D.isPointsMaterial)H(E,D,M,O);else if(D.isSpriteMaterial)q(E,D);else if(D.isShadowMaterial)E.color.value.copy(D.color),E.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function Y(E,D){if(E.opacity.value=D.opacity,D.color)E.diffuse.value.copy(D.color);if(D.emissive)E.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)E.map.value=D.map,Q(D.map,E.mapTransform);if(D.alphaMap)E.alphaMap.value=D.alphaMap,Q(D.alphaMap,E.alphaMapTransform);if(D.bumpMap){if(E.bumpMap.value=D.bumpMap,Q(D.bumpMap,E.bumpMapTransform),E.bumpScale.value=D.bumpScale,D.side===1)E.bumpScale.value*=-1}if(D.normalMap){if(E.normalMap.value=D.normalMap,Q(D.normalMap,E.normalMapTransform),E.normalScale.value.copy(D.normalScale),D.side===1)E.normalScale.value.negate()}if(D.displacementMap)E.displacementMap.value=D.displacementMap,Q(D.displacementMap,E.displacementMapTransform),E.displacementScale.value=D.displacementScale,E.displacementBias.value=D.displacementBias;if(D.emissiveMap)E.emissiveMap.value=D.emissiveMap,Q(D.emissiveMap,E.emissiveMapTransform);if(D.specularMap)E.specularMap.value=D.specularMap,Q(D.specularMap,E.specularMapTransform);if(D.alphaTest>0)E.alphaTest.value=D.alphaTest;let M=Z.get(D),O=M.envMap,C=M.envMapRotation;if(O){if(E.envMap.value=O,V6.copy(C),V6.x*=-1,V6.y*=-1,V6.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1)V6.y*=-1,V6.z*=-1;E.envMapRotation.value.setFromMatrix4(eX.makeRotationFromEuler(V6)),E.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,E.reflectivity.value=D.reflectivity,E.ior.value=D.ior,E.refractionRatio.value=D.refractionRatio}if(D.lightMap)E.lightMap.value=D.lightMap,E.lightMapIntensity.value=D.lightMapIntensity,Q(D.lightMap,E.lightMapTransform);if(D.aoMap)E.aoMap.value=D.aoMap,E.aoMapIntensity.value=D.aoMapIntensity,Q(D.aoMap,E.aoMapTransform)}function K(E,D){if(E.diffuse.value.copy(D.color),E.opacity.value=D.opacity,D.map)E.map.value=D.map,Q(D.map,E.mapTransform)}function X(E,D){E.dashSize.value=D.dashSize,E.totalSize.value=D.dashSize+D.gapSize,E.scale.value=D.scale}function H(E,D,M,O){if(E.diffuse.value.copy(D.color),E.opacity.value=D.opacity,E.size.value=D.size*M,E.scale.value=O*0.5,D.map)E.map.value=D.map,Q(D.map,E.uvTransform);if(D.alphaMap)E.alphaMap.value=D.alphaMap,Q(D.alphaMap,E.alphaMapTransform);if(D.alphaTest>0)E.alphaTest.value=D.alphaTest}function q(E,D){if(E.diffuse.value.copy(D.color),E.opacity.value=D.opacity,E.rotation.value=D.rotation,D.map)E.map.value=D.map,Q(D.map,E.mapTransform);if(D.alphaMap)E.alphaMap.value=D.alphaMap,Q(D.alphaMap,E.alphaMapTransform);if(D.alphaTest>0)E.alphaTest.value=D.alphaTest}function G(E,D){E.specular.value.copy(D.specular),E.shininess.value=Math.max(D.shininess,0.0001)}function V(E,D){if(D.gradientMap)E.gradientMap.value=D.gradientMap}function U(E,D){if(E.metalness.value=D.metalness,D.metalnessMap)E.metalnessMap.value=D.metalnessMap,Q(D.metalnessMap,E.metalnessMapTransform);if(E.roughness.value=D.roughness,D.roughnessMap)E.roughnessMap.value=D.roughnessMap,Q(D.roughnessMap,E.roughnessMapTransform);if(D.envMap)E.envMapIntensity.value=D.envMapIntensity}function F(E,D,M){if(E.ior.value=D.ior,D.sheen>0){if(E.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),E.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)E.sheenColorMap.value=D.sheenColorMap,Q(D.sheenColorMap,E.sheenColorMapTransform);if(D.sheenRoughnessMap)E.sheenRoughnessMap.value=D.sheenRoughnessMap,Q(D.sheenRoughnessMap,E.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(E.clearcoat.value=D.clearcoat,E.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)E.clearcoatMap.value=D.clearcoatMap,Q(D.clearcoatMap,E.clearcoatMapTransform);if(D.clearcoatRoughnessMap)E.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,Q(D.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(E.clearcoatNormalMap.value=D.clearcoatNormalMap,Q(D.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===1)E.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)E.dispersion.value=D.dispersion;if(D.iridescence>0){if(E.iridescence.value=D.iridescence,E.iridescenceIOR.value=D.iridescenceIOR,E.iridescenceThicknessMinimum.value=D.iridescenceThicknessRange[0],E.iridescenceThicknessMaximum.value=D.iridescenceThicknessRange[1],D.iridescenceMap)E.iridescenceMap.value=D.iridescenceMap,Q(D.iridescenceMap,E.iridescenceMapTransform);if(D.iridescenceThicknessMap)E.iridescenceThicknessMap.value=D.iridescenceThicknessMap,Q(D.iridescenceThicknessMap,E.iridescenceThicknessMapTransform)}if(D.transmission>0){if(E.transmission.value=D.transmission,E.transmissionSamplerMap.value=M.texture,E.transmissionSamplerSize.value.set(M.width,M.height),D.transmissionMap)E.transmissionMap.value=D.transmissionMap,Q(D.transmissionMap,E.transmissionMapTransform);if(E.thickness.value=D.thickness,D.thicknessMap)E.thicknessMap.value=D.thicknessMap,Q(D.thicknessMap,E.thicknessMapTransform);E.attenuationDistance.value=D.attenuationDistance,E.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(E.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)E.anisotropyMap.value=D.anisotropyMap,Q(D.anisotropyMap,E.anisotropyMapTransform)}if(E.specularIntensity.value=D.specularIntensity,E.specularColor.value.copy(D.specularColor),D.specularColorMap)E.specularColorMap.value=D.specularColorMap,Q(D.specularColorMap,E.specularColorMapTransform);if(D.specularIntensityMap)E.specularIntensityMap.value=D.specularIntensityMap,Q(D.specularIntensityMap,E.specularIntensityMapTransform)}function N(E,D){if(D.matcap)E.matcap.value=D.matcap}function R(E,D){let M=Z.get(D).light;E.referencePosition.value.setFromMatrixPosition(M.matrixWorld),E.nearDistance.value=M.shadow.camera.near,E.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:W}}function ZH(J,Z,Q,$){let W={},Y={},K=[],X=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function H(M,O){let C=O.program;$.uniformBlockBinding(M,C)}function q(M,O){let C=W[M.id];if(C===void 0)N(M),C=G(M),W[M.id]=C,M.addEventListener("dispose",E);let A=O.program;$.updateUBOMapping(M,A);let k=Z.render.frame;if(Y[M.id]!==k)U(M),Y[M.id]=k}function G(M){let O=V();M.__bindingPointIndex=O;let C=J.createBuffer(),A=M.__size,k=M.usage;return J.bindBuffer(J.UNIFORM_BUFFER,C),J.bufferData(J.UNIFORM_BUFFER,A,k),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,O,C),C}function V(){for(let M=0;M<X;M++)if(K.indexOf(M)===-1)return K.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function U(M){let O=W[M.id],C=M.uniforms,A=M.__cache;J.bindBuffer(J.UNIFORM_BUFFER,O);for(let k=0,L=C.length;k<L;k++){let v=Array.isArray(C[k])?C[k]:[C[k]];for(let z=0,B=v.length;z<B;z++){let S=v[z];if(F(S,k,z,A)===!0){let x=S.__offset,h=Array.isArray(S.value)?S.value:[S.value],p=0;for(let n=0;n<h.length;n++){let m=h[n],a=R(m);if(typeof m==="number"||typeof m==="boolean")S.__data[0]=m,J.bufferSubData(J.UNIFORM_BUFFER,x+p,S.__data);else if(m.isMatrix3)S.__data[0]=m.elements[0],S.__data[1]=m.elements[1],S.__data[2]=m.elements[2],S.__data[3]=0,S.__data[4]=m.elements[3],S.__data[5]=m.elements[4],S.__data[6]=m.elements[5],S.__data[7]=0,S.__data[8]=m.elements[6],S.__data[9]=m.elements[7],S.__data[10]=m.elements[8],S.__data[11]=0;else m.toArray(S.__data,p),p+=a.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,x,S.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function F(M,O,C,A){let k=M.value,L=O+"_"+C;if(A[L]===void 0){if(typeof k==="number"||typeof k==="boolean")A[L]=k;else A[L]=k.clone();return!0}else{let v=A[L];if(typeof k==="number"||typeof k==="boolean"){if(v!==k)return A[L]=k,!0}else if(v.equals(k)===!1)return v.copy(k),!0}return!1}function N(M){let O=M.uniforms,C=0,A=16;for(let L=0,v=O.length;L<v;L++){let z=Array.isArray(O[L])?O[L]:[O[L]];for(let B=0,S=z.length;B<S;B++){let x=z[B],h=Array.isArray(x.value)?x.value:[x.value];for(let p=0,n=h.length;p<n;p++){let m=h[p],a=R(m),l=C%A,E0=l%a.boundary,D0=l+E0;if(C+=E0,D0!==0&&A-D0<a.storage)C+=A-D0;x.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),x.__offset=C,C+=a.storage}}}let k=C%A;if(k>0)C+=A-k;return M.__size=C,M.__cache={},this}function R(M){let O={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")O.boundary=4,O.storage=4;else if(M.isVector2)O.boundary=8,O.storage=8;else if(M.isVector3||M.isColor)O.boundary=16,O.storage=12;else if(M.isVector4)O.boundary=16,O.storage=16;else if(M.isMatrix3)O.boundary=48,O.storage=48;else if(M.isMatrix4)O.boundary=64,O.storage=64;else if(M.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M);return O}function E(M){let O=M.target;O.removeEventListener("dispose",E);let C=K.indexOf(O.__bindingPointIndex);K.splice(C,1),J.deleteBuffer(W[O.id]),delete W[O.id],delete Y[O.id]}function D(){for(let M in W)J.deleteBuffer(W[M]);K=[],W={},Y={}}return{bind:H,update:q,dispose:D}}class KZ{constructor(J={}){let{canvas:Z=K4(),context:Q=null,depth:$=!0,stencil:W=!1,alpha:Y=!1,antialias:K=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:H=!1,powerPreference:q="default",failIfMajorPerformanceCaveat:G=!1,reverseDepthBuffer:V=!1}=J;this.isWebGLRenderer=!0;let U;if(Q!==null){if(typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");U=Q.getContextAttributes().alpha}else U=Y;let F=new Uint32Array(4),N=new Int32Array(4),R=null,E=null,D=[],M=[];this.domElement=Z,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let O=this,C=!1,A=0,k=0,L=null,v=-1,z=null,B=new H8,S=new H8,x=null,h=new P0(0),p=0,n=Z.width,m=Z.height,a=1,l=null,E0=null,D0=new H8(0,0,n,m),f0=new H8(0,0,n,m),d0=!1,o=new l7,X0=!1,c=!1,$0=new Y8,d=new Y8,K0=new w,W0=new H8,w0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},s=!1;function Z0(){return L===null?a:1}let I=Q;function R0(P,y){return Z.getContext(P,y)}try{let P={alpha:!0,depth:$,stencil:W,antialias:K,premultipliedAlpha:X,preserveDrawingBuffer:H,powerPreference:q,failIfMajorPerformanceCaveat:G};if("setAttribute"in Z)Z.setAttribute("data-engine","three.js r170");if(Z.addEventListener("webglcontextlost",r,!1),Z.addEventListener("webglcontextrestored",J0,!1),Z.addEventListener("webglcontextcreationerror",B0,!1),I===null){if(I=R0("webgl2",P),I===null)if(R0("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let G0,I0,Y0,p0,L0,A0,T,_,b,e,Q0,i,h0,O0,_0,u0,V0,C0,r0,g0,k0,c0,a0,R8;function j(){if(G0=new OK(I),G0.init(),c0=new oX(I,G0),I0=new UK(I,G0,J,c0),Y0=new nX(I,G0),I0.reverseDepthBuffer&&V)Y0.buffers.depth.setReversed(!0);p0=new zK(I),L0=new jX,A0=new iX(I,G0,Y0,L0,I0,c0,p0),T=new FK(O),_=new NK(O),b=new A4(I),a0=new qK(I,b),e=new RK(I,b,p0,a0),Q0=new _K(I,e,b,p0),r0=new BK(I,I0,A0),u0=new VK(L0),i=new vX(O,T,_,G0,I0,a0,u0),h0=new JH(O,L0),O0=new yX,_0=new uX(G0),C0=new HK(O,T,_,Y0,Q0,U,X),V0=new dX(O,Q0,I0),R8=new ZH(I,p0,I0,Y0),g0=new GK(I,G0,p0),k0=new MK(I,G0,p0),p0.programs=i.programs,O.capabilities=I0,O.extensions=G0,O.properties=L0,O.renderLists=O0,O.shadowMap=V0,O.state=Y0,O.info=p0}j();let H0=new y$(O,I);this.xr=H0,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let P=G0.get("WEBGL_lose_context");if(P)P.loseContext()},this.forceContextRestore=function(){let P=G0.get("WEBGL_lose_context");if(P)P.restoreContext()},this.getPixelRatio=function(){return a},this.setPixelRatio=function(P){if(P===void 0)return;a=P,this.setSize(n,m,!1)},this.getSize=function(P){return P.set(n,m)},this.setSize=function(P,y,g=!0){if(H0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(n=P,m=y,Z.width=Math.floor(P*a),Z.height=Math.floor(y*a),g===!0)Z.style.width=P+"px",Z.style.height=y+"px";this.setViewport(0,0,P,y)},this.getDrawingBufferSize=function(P){return P.set(n*a,m*a).floor()},this.setDrawingBufferSize=function(P,y,g){n=P,m=y,a=g,Z.width=Math.floor(P*g),Z.height=Math.floor(y*g),this.setViewport(0,0,P,y)},this.getCurrentViewport=function(P){return P.copy(B)},this.getViewport=function(P){return P.copy(D0)},this.setViewport=function(P,y,g,u){if(P.isVector4)D0.set(P.x,P.y,P.z,P.w);else D0.set(P,y,g,u);Y0.viewport(B.copy(D0).multiplyScalar(a).round())},this.getScissor=function(P){return P.copy(f0)},this.setScissor=function(P,y,g,u){if(P.isVector4)f0.set(P.x,P.y,P.z,P.w);else f0.set(P,y,g,u);Y0.scissor(S.copy(f0).multiplyScalar(a).round())},this.getScissorTest=function(){return d0},this.setScissorTest=function(P){Y0.setScissorTest(d0=P)},this.setOpaqueSort=function(P){l=P},this.setTransparentSort=function(P){E0=P},this.getClearColor=function(P){return P.copy(C0.getClearColor())},this.setClearColor=function(){C0.setClearColor.apply(C0,arguments)},this.getClearAlpha=function(){return C0.getClearAlpha()},this.setClearAlpha=function(){C0.setClearAlpha.apply(C0,arguments)},this.clear=function(P=!0,y=!0,g=!0){let u=0;if(P){let f=!1;if(L!==null){let F0=L.texture.format;f=F0===1033||F0===1031||F0===1029}if(f){let F0=L.texture.type,z0=F0===1009||F0===1014||F0===1012||F0===1020||F0===1017||F0===1018,S0=C0.getClearColor(),v0=C0.getClearAlpha(),m0=S0.r,n0=S0.g,j0=S0.b;if(z0)F[0]=m0,F[1]=n0,F[2]=j0,F[3]=v0,I.clearBufferuiv(I.COLOR,0,F);else N[0]=m0,N[1]=n0,N[2]=j0,N[3]=v0,I.clearBufferiv(I.COLOR,0,N)}else u|=I.COLOR_BUFFER_BIT}if(y)u|=I.DEPTH_BUFFER_BIT;if(g)u|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);I.clear(u)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Z.removeEventListener("webglcontextlost",r,!1),Z.removeEventListener("webglcontextrestored",J0,!1),Z.removeEventListener("webglcontextcreationerror",B0,!1),O0.dispose(),_0.dispose(),L0.dispose(),T.dispose(),_.dispose(),Q0.dispose(),a0.dispose(),R8.dispose(),i.dispose(),H0.dispose(),H0.removeEventListener("sessionstart",N5),H0.removeEventListener("sessionend",gZ),K6.stop()};function r(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function J0(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let P=p0.autoReset,y=V0.enabled,g=V0.autoUpdate,u=V0.needsUpdate,f=V0.type;j(),p0.autoReset=P,V0.enabled=y,V0.autoUpdate=g,V0.needsUpdate=u,V0.type=f}function B0(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function M0(P){let y=P.target;y.removeEventListener("dispose",M0),i0(y)}function i0(P){B8(P),L0.remove(P)}function B8(P){let y=L0.get(P).programs;if(y!==void 0){if(y.forEach(function(g){i.releaseProgram(g)}),P.isShaderMaterial)i.releaseShaderCache(P)}}this.renderBufferDirect=function(P,y,g,u,f,F0){if(y===null)y=w0;let z0=f.isMesh&&f.matrixWorld.determinant()<0,S0=uW(P,y,g,u,f);Y0.setMaterial(u,z0);let v0=g.index,m0=1;if(u.wireframe===!0){if(v0=e.getWireframeAttribute(g),v0===void 0)return;m0=2}let n0=g.drawRange,j0=g.attributes.position,J8=n0.start*m0,U8=(n0.start+n0.count)*m0;if(F0!==null)J8=Math.max(J8,F0.start*m0),U8=Math.min(U8,(F0.start+F0.count)*m0);if(v0!==null)J8=Math.max(J8,0),U8=Math.min(U8,v0.count);else if(j0!==void 0&&j0!==null)J8=Math.max(J8,0),U8=Math.min(U8,j0.count);let F8=U8-J8;if(F8<0||F8===1/0)return;a0.setup(f,u,S0,g,v0);let c8,$8=g0;if(v0!==null)c8=b.get(v0),$8=k0,$8.setIndex(c8);if(f.isMesh)if(u.wireframe===!0)Y0.setLineWidth(u.wireframeLinewidth*Z0()),$8.setMode(I.LINES);else $8.setMode(I.TRIANGLES);else if(f.isLine){let y0=u.linewidth;if(y0===void 0)y0=1;if(Y0.setLineWidth(y0*Z0()),f.isLineSegments)$8.setMode(I.LINES);else if(f.isLineLoop)$8.setMode(I.LINE_LOOP);else $8.setMode(I.LINE_STRIP)}else if(f.isPoints)$8.setMode(I.POINTS);else if(f.isSprite)$8.setMode(I.TRIANGLES);if(f.isBatchedMesh)if(f._multiDrawInstances!==null)$8.renderMultiDrawInstances(f._multiDrawStarts,f._multiDrawCounts,f._multiDrawCount,f._multiDrawInstances);else if(!G0.get("WEBGL_multi_draw")){let{_multiDrawStarts:y0,_multiDrawCounts:k5,_multiDrawCount:W8}=f,K5=v0?b.get(v0).bytesPerElement:1,A6=L0.get(u).currentProgram.getUniforms();for(let s8=0;s8<W8;s8++)A6.setValue(I,"_gl_DrawID",s8),$8.render(y0[s8]/K5,k5[s8])}else $8.renderMultiDraw(f._multiDrawStarts,f._multiDrawCounts,f._multiDrawCount);else if(f.isInstancedMesh)$8.renderInstances(J8,F8,f.count);else if(g.isInstancedBufferGeometry){let y0=g._maxInstanceCount!==void 0?g._maxInstanceCount:1/0,k5=Math.min(g.instanceCount,y0);$8.renderInstances(J8,F8,k5)}else $8.render(J8,F8)};function j8(P,y,g){if(P.transparent===!0&&P.side===2&&P.forceSinglePass===!1)P.side=1,P.needsUpdate=!0,J7(P,y,g),P.side=0,P.needsUpdate=!0,J7(P,y,g),P.side=2;else J7(P,y,g)}this.compile=function(P,y,g=null){if(g===null)g=P;if(E=_0.get(g),E.init(y),M.push(E),g.traverseVisible(function(f){if(f.isLight&&f.layers.test(y.layers)){if(E.pushLight(f),f.castShadow)E.pushShadow(f)}}),P!==g)P.traverseVisible(function(f){if(f.isLight&&f.layers.test(y.layers)){if(E.pushLight(f),f.castShadow)E.pushShadow(f)}});E.setupLights();let u=new Set;return P.traverse(function(f){if(!(f.isMesh||f.isPoints||f.isLine||f.isSprite))return;let F0=f.material;if(F0)if(Array.isArray(F0))for(let z0=0;z0<F0.length;z0++){let S0=F0[z0];j8(S0,g,f),u.add(S0)}else j8(F0,g,f),u.add(F0)}),M.pop(),E=null,u},this.compileAsync=function(P,y,g=null){let u=this.compile(P,y,g);return new Promise((f)=>{function F0(){if(u.forEach(function(z0){if(L0.get(z0).currentProgram.isReady())u.delete(z0)}),u.size===0){f(P);return}setTimeout(F0,10)}if(G0.get("KHR_parallel_shader_compile")!==null)F0();else setTimeout(F0,10)})};let Q8=null;function C5(P){if(Q8)Q8(P)}function N5(){K6.stop()}function gZ(){K6.start()}let K6=new B$;if(K6.setAnimationLoop(C5),typeof self<"u")K6.setContext(self);this.setAnimationLoop=function(P){Q8=P,H0.setAnimationLoop(P),P===null?K6.stop():K6.start()},H0.addEventListener("sessionstart",N5),H0.addEventListener("sessionend",gZ),this.render=function(P,y){if(y!==void 0&&y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(P.matrixWorldAutoUpdate===!0)P.updateMatrixWorld();if(y.parent===null&&y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(H0.enabled===!0&&H0.isPresenting===!0){if(H0.cameraAutoUpdate===!0)H0.updateCamera(y);y=H0.getCamera()}if(P.isScene===!0)P.onBeforeRender(O,P,y,L);if(E=_0.get(P,M.length),E.init(y),M.push(E),d.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),o.setFromProjectionMatrix(d),c=this.localClippingEnabled,X0=u0.init(this.clippingPlanes,c),R=O0.get(P,D.length),R.init(),D.push(R),H0.enabled===!0&&H0.isPresenting===!0){let F0=O.xr.getDepthSensingMesh();if(F0!==null)GJ(F0,y,-1/0,O.sortObjects)}if(GJ(P,y,0,O.sortObjects),R.finish(),O.sortObjects===!0)R.sort(l,E0);if(s=H0.enabled===!1||H0.isPresenting===!1||H0.hasDepthSensing()===!1,s)C0.addToRenderList(R,P);if(this.info.render.frame++,X0===!0)u0.beginShadows();let g=E.state.shadowsArray;if(V0.render(g,P,y),X0===!0)u0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:u,transmissive:f}=R;if(E.setupLights(),y.isArrayCamera){let F0=y.cameras;if(f.length>0)for(let z0=0,S0=F0.length;z0<S0;z0++){let v0=F0[z0];mZ(u,f,P,v0)}if(s)C0.render(P);for(let z0=0,S0=F0.length;z0<S0;z0++){let v0=F0[z0];uZ(R,P,v0,v0.viewport)}}else{if(f.length>0)mZ(u,f,P,y);if(s)C0.render(P);uZ(R,P,y)}if(L!==null)A0.updateMultisampleRenderTarget(L),A0.updateRenderTargetMipmap(L);if(P.isScene===!0)P.onAfterRender(O,P,y);if(a0.resetDefaultState(),v=-1,z=null,M.pop(),M.length>0){if(E=M[M.length-1],X0===!0)u0.setGlobalState(O.clippingPlanes,E.state.camera)}else E=null;if(D.pop(),D.length>0)R=D[D.length-1];else R=null};function GJ(P,y,g,u){if(P.visible===!1)return;if(P.layers.test(y.layers)){if(P.isGroup)g=P.renderOrder;else if(P.isLOD){if(P.autoUpdate===!0)P.update(y)}else if(P.isLight){if(E.pushLight(P),P.castShadow)E.pushShadow(P)}else if(P.isSprite){if(!P.frustumCulled||o.intersectsSprite(P)){if(u)W0.setFromMatrixPosition(P.matrixWorld).applyMatrix4(d);let z0=Q0.update(P),S0=P.material;if(S0.visible)R.push(P,z0,S0,g,W0.z,null)}}else if(P.isMesh||P.isLine||P.isPoints){if(!P.frustumCulled||o.intersectsObject(P)){let z0=Q0.update(P),S0=P.material;if(u){if(P.boundingSphere!==void 0){if(P.boundingSphere===null)P.computeBoundingSphere();W0.copy(P.boundingSphere.center)}else{if(z0.boundingSphere===null)z0.computeBoundingSphere();W0.copy(z0.boundingSphere.center)}W0.applyMatrix4(P.matrixWorld).applyMatrix4(d)}if(Array.isArray(S0)){let v0=z0.groups;for(let m0=0,n0=v0.length;m0<n0;m0++){let j0=v0[m0],J8=S0[j0.materialIndex];if(J8&&J8.visible)R.push(P,z0,J8,g,W0.z,j0)}}else if(S0.visible)R.push(P,z0,S0,g,W0.z,null)}}}let F0=P.children;for(let z0=0,S0=F0.length;z0<S0;z0++)GJ(F0[z0],y,g,u)}function uZ(P,y,g,u){let{opaque:f,transmissive:F0,transparent:z0}=P;if(E.setupLightsView(g),X0===!0)u0.setGlobalState(O.clippingPlanes,g);if(u)Y0.viewport(B.copy(u));if(f.length>0)e9(f,y,g);if(F0.length>0)e9(F0,y,g);if(z0.length>0)e9(z0,y,g);Y0.buffers.depth.setTest(!0),Y0.buffers.depth.setMask(!0),Y0.buffers.color.setMask(!0),Y0.setPolygonOffset(!1)}function mZ(P,y,g,u){if((g.isScene===!0?g.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[u.id]===void 0)E.state.transmissionRenderTarget[u.id]=new h8(1,1,{generateMipmaps:!0,type:G0.has("EXT_color_buffer_half_float")||G0.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:t0.workingColorSpace});let F0=E.state.transmissionRenderTarget[u.id],z0=u.viewport||B;F0.setSize(z0.z,z0.w);let S0=O.getRenderTarget();if(O.setRenderTarget(F0),O.getClearColor(h),p=O.getClearAlpha(),p<1)O.setClearColor(16777215,0.5);if(O.clear(),s)C0.render(g);let v0=O.toneMapping;O.toneMapping=0;let m0=u.viewport;if(u.viewport!==void 0)u.viewport=void 0;if(E.setupLightsView(u),X0===!0)u0.setGlobalState(O.clippingPlanes,u);if(e9(P,g,u),A0.updateMultisampleRenderTarget(F0),A0.updateRenderTargetMipmap(F0),G0.has("WEBGL_multisampled_render_to_texture")===!1){let n0=!1;for(let j0=0,J8=y.length;j0<J8;j0++){let U8=y[j0],F8=U8.object,c8=U8.geometry,$8=U8.material,y0=U8.group;if($8.side===2&&F8.layers.test(u.layers)){let k5=$8.side;$8.side=1,$8.needsUpdate=!0,lZ(F8,g,u,c8,$8,y0),$8.side=k5,$8.needsUpdate=!0,n0=!0}}if(n0===!0)A0.updateMultisampleRenderTarget(F0),A0.updateRenderTargetMipmap(F0)}if(O.setRenderTarget(S0),O.setClearColor(h,p),m0!==void 0)u.viewport=m0;O.toneMapping=v0}function e9(P,y,g){let u=y.isScene===!0?y.overrideMaterial:null;for(let f=0,F0=P.length;f<F0;f++){let z0=P[f],S0=z0.object,v0=z0.geometry,m0=u===null?z0.material:u,n0=z0.group;if(S0.layers.test(g.layers))lZ(S0,y,g,v0,m0,n0)}}function lZ(P,y,g,u,f,F0){if(P.onBeforeRender(O,y,g,u,f,F0),P.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),f.onBeforeRender(O,y,g,u,P,F0),f.transparent===!0&&f.side===2&&f.forceSinglePass===!1)f.side=1,f.needsUpdate=!0,O.renderBufferDirect(g,y,u,f,P,F0),f.side=0,f.needsUpdate=!0,O.renderBufferDirect(g,y,u,f,P,F0),f.side=2;else O.renderBufferDirect(g,y,u,f,P,F0);P.onAfterRender(O,y,g,u,f,F0)}function J7(P,y,g){if(y.isScene!==!0)y=w0;let u=L0.get(P),f=E.state.lights,F0=E.state.shadowsArray,z0=f.state.version,S0=i.getParameters(P,f.state,F0,y,g),v0=i.getProgramCacheKey(S0),m0=u.programs;if(u.environment=P.isMeshStandardMaterial?y.environment:null,u.fog=y.fog,u.envMap=(P.isMeshStandardMaterial?_:T).get(P.envMap||u.environment),u.envMapRotation=u.environment!==null&&P.envMap===null?y.environmentRotation:P.envMapRotation,m0===void 0)P.addEventListener("dispose",M0),m0=new Map,u.programs=m0;let n0=m0.get(v0);if(n0!==void 0){if(u.currentProgram===n0&&u.lightsStateVersion===z0)return cZ(P,S0),n0}else S0.uniforms=i.getUniforms(P),P.onBeforeCompile(S0,O),n0=i.acquireProgram(S0,v0),m0.set(v0,n0),u.uniforms=S0.uniforms;let j0=u.uniforms;if(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)j0.clippingPlanes=u0.uniform;if(cZ(P,S0),u.needsLights=lW(P),u.lightsStateVersion=z0,u.needsLights)j0.ambientLightColor.value=f.state.ambient,j0.lightProbe.value=f.state.probe,j0.directionalLights.value=f.state.directional,j0.directionalLightShadows.value=f.state.directionalShadow,j0.spotLights.value=f.state.spot,j0.spotLightShadows.value=f.state.spotShadow,j0.rectAreaLights.value=f.state.rectArea,j0.ltc_1.value=f.state.rectAreaLTC1,j0.ltc_2.value=f.state.rectAreaLTC2,j0.pointLights.value=f.state.point,j0.pointLightShadows.value=f.state.pointShadow,j0.hemisphereLights.value=f.state.hemi,j0.directionalShadowMap.value=f.state.directionalShadowMap,j0.directionalShadowMatrix.value=f.state.directionalShadowMatrix,j0.spotShadowMap.value=f.state.spotShadowMap,j0.spotLightMatrix.value=f.state.spotLightMatrix,j0.spotLightMap.value=f.state.spotLightMap,j0.pointShadowMap.value=f.state.pointShadowMap,j0.pointShadowMatrix.value=f.state.pointShadowMatrix;return u.currentProgram=n0,u.uniformsList=null,n0}function dZ(P){if(P.uniformsList===null){let y=P.currentProgram.getUniforms();P.uniformsList=A9.seqWithValue(y.seq,P.uniforms)}return P.uniformsList}function cZ(P,y){let g=L0.get(P);g.outputColorSpace=y.outputColorSpace,g.batching=y.batching,g.batchingColor=y.batchingColor,g.instancing=y.instancing,g.instancingColor=y.instancingColor,g.instancingMorph=y.instancingMorph,g.skinning=y.skinning,g.morphTargets=y.morphTargets,g.morphNormals=y.morphNormals,g.morphColors=y.morphColors,g.morphTargetsCount=y.morphTargetsCount,g.numClippingPlanes=y.numClippingPlanes,g.numIntersection=y.numClipIntersection,g.vertexAlphas=y.vertexAlphas,g.vertexTangents=y.vertexTangents,g.toneMapping=y.toneMapping}function uW(P,y,g,u,f){if(y.isScene!==!0)y=w0;A0.resetTextureUnits();let F0=y.fog,z0=u.isMeshStandardMaterial?y.environment:null,S0=L===null?O.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:"srgb-linear",v0=(u.isMeshStandardMaterial?_:T).get(u.envMap||z0),m0=u.vertexColors===!0&&!!g.attributes.color&&g.attributes.color.itemSize===4,n0=!!g.attributes.tangent&&(!!u.normalMap||u.anisotropy>0),j0=!!g.morphAttributes.position,J8=!!g.morphAttributes.normal,U8=!!g.morphAttributes.color,F8=0;if(u.toneMapped){if(L===null||L.isXRRenderTarget===!0)F8=O.toneMapping}let c8=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,$8=c8!==void 0?c8.length:0,y0=L0.get(u),k5=E.state.lights;if(X0===!0){if(c===!0||P!==z){let J5=P===z&&u.id===v;u0.setState(u,P,J5)}}let W8=!1;if(u.version===y0.__version){if(y0.needsLights&&y0.lightsStateVersion!==k5.state.version)W8=!0;else if(y0.outputColorSpace!==S0)W8=!0;else if(f.isBatchedMesh&&y0.batching===!1)W8=!0;else if(!f.isBatchedMesh&&y0.batching===!0)W8=!0;else if(f.isBatchedMesh&&y0.batchingColor===!0&&f.colorTexture===null)W8=!0;else if(f.isBatchedMesh&&y0.batchingColor===!1&&f.colorTexture!==null)W8=!0;else if(f.isInstancedMesh&&y0.instancing===!1)W8=!0;else if(!f.isInstancedMesh&&y0.instancing===!0)W8=!0;else if(f.isSkinnedMesh&&y0.skinning===!1)W8=!0;else if(!f.isSkinnedMesh&&y0.skinning===!0)W8=!0;else if(f.isInstancedMesh&&y0.instancingColor===!0&&f.instanceColor===null)W8=!0;else if(f.isInstancedMesh&&y0.instancingColor===!1&&f.instanceColor!==null)W8=!0;else if(f.isInstancedMesh&&y0.instancingMorph===!0&&f.morphTexture===null)W8=!0;else if(f.isInstancedMesh&&y0.instancingMorph===!1&&f.morphTexture!==null)W8=!0;else if(y0.envMap!==v0)W8=!0;else if(u.fog===!0&&y0.fog!==F0)W8=!0;else if(y0.numClippingPlanes!==void 0&&(y0.numClippingPlanes!==u0.numPlanes||y0.numIntersection!==u0.numIntersection))W8=!0;else if(y0.vertexAlphas!==m0)W8=!0;else if(y0.vertexTangents!==n0)W8=!0;else if(y0.morphTargets!==j0)W8=!0;else if(y0.morphNormals!==J8)W8=!0;else if(y0.morphColors!==U8)W8=!0;else if(y0.toneMapping!==F8)W8=!0;else if(y0.morphTargetsCount!==$8)W8=!0}else W8=!0,y0.__version=u.version;let K5=y0.currentProgram;if(W8===!0)K5=J7(u,y,f);let A6=!1,s8=!1,G9=!1,E8=K5.getUniforms(),O5=y0.uniforms;if(Y0.useProgram(K5.program))A6=!0,s8=!0,G9=!0;if(u.id!==v)v=u.id,s8=!0;if(A6||z!==P){if(Y0.buffers.depth.getReversed())$0.copy(P.projectionMatrix),H4($0),q4($0),E8.setValue(I,"projectionMatrix",$0);else E8.setValue(I,"projectionMatrix",P.projectionMatrix);E8.setValue(I,"viewMatrix",P.matrixWorldInverse);let m5=E8.map.cameraPosition;if(m5!==void 0)m5.setValue(I,K0.setFromMatrixPosition(P.matrixWorld));if(I0.logarithmicDepthBuffer)E8.setValue(I,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2));if(u.isMeshPhongMaterial||u.isMeshToonMaterial||u.isMeshLambertMaterial||u.isMeshBasicMaterial||u.isMeshStandardMaterial||u.isShaderMaterial)E8.setValue(I,"isOrthographic",P.isOrthographicCamera===!0);if(z!==P)z=P,s8=!0,G9=!0}if(f.isSkinnedMesh){E8.setOptional(I,f,"bindMatrix"),E8.setOptional(I,f,"bindMatrixInverse");let J5=f.skeleton;if(J5){if(J5.boneTexture===null)J5.computeBoneTexture();E8.setValue(I,"boneTexture",J5.boneTexture,A0)}}if(f.isBatchedMesh){if(E8.setOptional(I,f,"batchingTexture"),E8.setValue(I,"batchingTexture",f._matricesTexture,A0),E8.setOptional(I,f,"batchingIdTexture"),E8.setValue(I,"batchingIdTexture",f._indirectTexture,A0),E8.setOptional(I,f,"batchingColorTexture"),f._colorsTexture!==null)E8.setValue(I,"batchingColorTexture",f._colorsTexture,A0)}let U9=g.morphAttributes;if(U9.position!==void 0||U9.normal!==void 0||U9.color!==void 0)r0.update(f,g,K5);if(s8||y0.receiveShadow!==f.receiveShadow)y0.receiveShadow=f.receiveShadow,E8.setValue(I,"receiveShadow",f.receiveShadow);if(u.isMeshGouraudMaterial&&u.envMap!==null)O5.envMap.value=v0,O5.flipEnvMap.value=v0.isCubeTexture&&v0.isRenderTargetTexture===!1?-1:1;if(u.isMeshStandardMaterial&&u.envMap===null&&y.environment!==null)O5.envMapIntensity.value=y.environmentIntensity;if(s8){if(E8.setValue(I,"toneMappingExposure",O.toneMappingExposure),y0.needsLights)mW(O5,G9);if(F0&&u.fog===!0)h0.refreshFogUniforms(O5,F0);h0.refreshMaterialUniforms(O5,u,a,m,E.state.transmissionRenderTarget[P.id]),A9.upload(I,dZ(y0),O5,A0)}if(u.isShaderMaterial&&u.uniformsNeedUpdate===!0)A9.upload(I,dZ(y0),O5,A0),u.uniformsNeedUpdate=!1;if(u.isSpriteMaterial)E8.setValue(I,"center",f.center);if(E8.setValue(I,"modelViewMatrix",f.modelViewMatrix),E8.setValue(I,"normalMatrix",f.normalMatrix),E8.setValue(I,"modelMatrix",f.matrixWorld),u.isShaderMaterial||u.isRawShaderMaterial){let J5=u.uniformsGroups;for(let m5=0,l5=J5.length;m5<l5;m5++){let nZ=J5[m5];R8.update(nZ,K5),R8.bind(nZ,K5)}}return K5}function mW(P,y){P.ambientLightColor.needsUpdate=y,P.lightProbe.needsUpdate=y,P.directionalLights.needsUpdate=y,P.directionalLightShadows.needsUpdate=y,P.pointLights.needsUpdate=y,P.pointLightShadows.needsUpdate=y,P.spotLights.needsUpdate=y,P.spotLightShadows.needsUpdate=y,P.rectAreaLights.needsUpdate=y,P.hemisphereLights.needsUpdate=y}function lW(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}if(this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(P,y,g){L0.get(P.texture).__webglTexture=y,L0.get(P.depthTexture).__webglTexture=g;let u=L0.get(P);if(u.__hasExternalTextures=!0,u.__autoAllocateDepthBuffer=g===void 0,!u.__autoAllocateDepthBuffer){if(G0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),u.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(P,y){let g=L0.get(P);g.__webglFramebuffer=y,g.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(P,y=0,g=0){L=P,A=y,k=g;let u=!0,f=null,F0=!1,z0=!1;if(P){let v0=L0.get(P);if(v0.__useDefaultFramebuffer!==void 0)Y0.bindFramebuffer(I.FRAMEBUFFER,null),u=!1;else if(v0.__webglFramebuffer===void 0)A0.setupRenderTarget(P);else if(v0.__hasExternalTextures)A0.rebindTextures(P,L0.get(P.texture).__webglTexture,L0.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let j0=P.depthTexture;if(v0.__boundDepthTexture!==j0){if(j0!==null&&L0.has(j0)&&(P.width!==j0.image.width||P.height!==j0.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A0.setupDepthRenderbuffer(P)}}let m0=P.texture;if(m0.isData3DTexture||m0.isDataArrayTexture||m0.isCompressedArrayTexture)z0=!0;let n0=L0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget){if(Array.isArray(n0[y]))f=n0[y][g];else f=n0[y];F0=!0}else if(P.samples>0&&A0.useMultisampledRTT(P)===!1)f=L0.get(P).__webglMultisampledFramebuffer;else if(Array.isArray(n0))f=n0[g];else f=n0;B.copy(P.viewport),S.copy(P.scissor),x=P.scissorTest}else B.copy(D0).multiplyScalar(a).floor(),S.copy(f0).multiplyScalar(a).floor(),x=d0;if(Y0.bindFramebuffer(I.FRAMEBUFFER,f)&&u)Y0.drawBuffers(P,f);if(Y0.viewport(B),Y0.scissor(S),Y0.setScissorTest(x),F0){let v0=L0.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+y,v0.__webglTexture,g)}else if(z0){let v0=L0.get(P.texture),m0=y||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,v0.__webglTexture,g||0,m0)}v=-1},this.readRenderTargetPixels=function(P,y,g,u,f,F0,z0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let S0=L0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&z0!==void 0)S0=S0[z0];if(S0){Y0.bindFramebuffer(I.FRAMEBUFFER,S0);try{let v0=P.texture,m0=v0.format,n0=v0.type;if(!I0.textureFormatReadable(m0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!I0.textureTypeReadable(n0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(y>=0&&y<=P.width-u&&(g>=0&&g<=P.height-f))I.readPixels(y,g,u,f,c0.convert(m0),c0.convert(n0),F0)}finally{let v0=L!==null?L0.get(L).__webglFramebuffer:null;Y0.bindFramebuffer(I.FRAMEBUFFER,v0)}}},this.readRenderTargetPixelsAsync=async function(P,y,g,u,f,F0,z0){if(!(P&&P.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let S0=L0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&z0!==void 0)S0=S0[z0];if(S0){let v0=P.texture,m0=v0.format,n0=v0.type;if(!I0.textureFormatReadable(m0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!I0.textureTypeReadable(n0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(y>=0&&y<=P.width-u&&(g>=0&&g<=P.height-f)){Y0.bindFramebuffer(I.FRAMEBUFFER,S0);let j0=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,j0),I.bufferData(I.PIXEL_PACK_BUFFER,F0.byteLength,I.STREAM_READ),I.readPixels(y,g,u,f,c0.convert(m0),c0.convert(n0),0);let J8=L!==null?L0.get(L).__webglFramebuffer:null;Y0.bindFramebuffer(I.FRAMEBUFFER,J8);let U8=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await X4(I,U8,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,j0),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,F0),I.deleteBuffer(j0),I.deleteSync(U8),F0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,y=null,g=0){if(P.isTexture!==!0)L9("WebGLRenderer: copyFramebufferToTexture function signature has changed."),y=arguments[0]||null,P=arguments[1];let u=Math.pow(2,-g),f=Math.floor(P.image.width*u),F0=Math.floor(P.image.height*u),z0=y!==null?y.x:0,S0=y!==null?y.y:0;A0.setTexture2D(P,0),I.copyTexSubImage2D(I.TEXTURE_2D,g,0,0,z0,S0,f,F0),Y0.unbindTexture()},this.copyTextureToTexture=function(P,y,g=null,u=null,f=0){if(P.isTexture!==!0)L9("WebGLRenderer: copyTextureToTexture function signature has changed."),u=arguments[0]||null,P=arguments[1],y=arguments[2],f=arguments[3]||0,g=null;let F0,z0,S0,v0,m0,n0,j0,J8,U8,F8=P.isCompressedTexture?P.mipmaps[f]:P.image;if(g!==null)F0=g.max.x-g.min.x,z0=g.max.y-g.min.y,S0=g.isBox3?g.max.z-g.min.z:1,v0=g.min.x,m0=g.min.y,n0=g.isBox3?g.min.z:0;else F0=F8.width,z0=F8.height,S0=F8.depth||1,v0=0,m0=0,n0=0;if(u!==null)j0=u.x,J8=u.y,U8=u.z;else j0=0,J8=0,U8=0;let c8=c0.convert(y.format),$8=c0.convert(y.type),y0;if(y.isData3DTexture)A0.setTexture3D(y,0),y0=I.TEXTURE_3D;else if(y.isDataArrayTexture||y.isCompressedArrayTexture)A0.setTexture2DArray(y,0),y0=I.TEXTURE_2D_ARRAY;else A0.setTexture2D(y,0),y0=I.TEXTURE_2D;I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,y.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,y.unpackAlignment);let k5=I.getParameter(I.UNPACK_ROW_LENGTH),W8=I.getParameter(I.UNPACK_IMAGE_HEIGHT),K5=I.getParameter(I.UNPACK_SKIP_PIXELS),A6=I.getParameter(I.UNPACK_SKIP_ROWS),s8=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,F8.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,F8.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,v0),I.pixelStorei(I.UNPACK_SKIP_ROWS,m0),I.pixelStorei(I.UNPACK_SKIP_IMAGES,n0);let G9=P.isDataArrayTexture||P.isData3DTexture,E8=y.isDataArrayTexture||y.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let O5=L0.get(P),U9=L0.get(y),J5=L0.get(O5.__renderTarget),m5=L0.get(U9.__renderTarget);Y0.bindFramebuffer(I.READ_FRAMEBUFFER,J5.__webglFramebuffer),Y0.bindFramebuffer(I.DRAW_FRAMEBUFFER,m5.__webglFramebuffer);for(let l5=0;l5<S0;l5++){if(G9)I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,L0.get(P).__webglTexture,f,n0+l5);if(P.isDepthTexture){if(E8)I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,L0.get(y).__webglTexture,f,U8+l5);I.blitFramebuffer(v0,m0,F0,z0,j0,J8,F0,z0,I.DEPTH_BUFFER_BIT,I.NEAREST)}else if(E8)I.copyTexSubImage3D(y0,f,j0,J8,U8+l5,v0,m0,F0,z0);else I.copyTexSubImage2D(y0,f,j0,J8,U8+l5,v0,m0,F0,z0)}Y0.bindFramebuffer(I.READ_FRAMEBUFFER,null),Y0.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(E8)if(P.isDataTexture||P.isData3DTexture)I.texSubImage3D(y0,f,j0,J8,U8,F0,z0,S0,c8,$8,F8.data);else if(y.isCompressedArrayTexture)I.compressedTexSubImage3D(y0,f,j0,J8,U8,F0,z0,S0,c8,F8.data);else I.texSubImage3D(y0,f,j0,J8,U8,F0,z0,S0,c8,$8,F8);else if(P.isDataTexture)I.texSubImage2D(I.TEXTURE_2D,f,j0,J8,F0,z0,c8,$8,F8.data);else if(P.isCompressedTexture)I.compressedTexSubImage2D(I.TEXTURE_2D,f,j0,J8,F8.width,F8.height,c8,F8.data);else I.texSubImage2D(I.TEXTURE_2D,f,j0,J8,F0,z0,c8,$8,F8);if(I.pixelStorei(I.UNPACK_ROW_LENGTH,k5),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,W8),I.pixelStorei(I.UNPACK_SKIP_PIXELS,K5),I.pixelStorei(I.UNPACK_SKIP_ROWS,A6),I.pixelStorei(I.UNPACK_SKIP_IMAGES,s8),f===0&&y.generateMipmaps)I.generateMipmap(y0);Y0.unbindTexture()},this.copyTextureToTexture3D=function(P,y,g=null,u=null,f=0){if(P.isTexture!==!0)L9("WebGLRenderer: copyTextureToTexture3D function signature has changed."),g=arguments[0]||null,u=arguments[1]||null,P=arguments[2],y=arguments[3],f=arguments[4]||0;return L9('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,y,g,u,f)},this.initRenderTarget=function(P){if(L0.get(P).__webglFramebuffer===void 0)A0.setupRenderTarget(P)},this.initTexture=function(P){if(P.isCubeTexture)A0.setTextureCube(P,0);else if(P.isData3DTexture)A0.setTexture3D(P,0);else if(P.isDataArrayTexture||P.isCompressedArrayTexture)A0.setTexture2DArray(P,0);else A0.setTexture2D(P,0);Y0.unbindTexture()},this.resetState=function(){A=0,k=0,L=null,Y0.reset(),a0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Z=this.getContext();Z.drawingBufferColorspace=t0._getDrawingBufferColorSpace(J),Z.unpackColorSpace=t0._getUnpackColorSpace()}}class c7{constructor(J,Z=0.00025){this.isFogExp2=!0,this.name="",this.color=new P0(J),this.density=Z}clone(){return new c7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class b9 extends D8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new z5,this.environmentIntensity=1,this.environmentRotation=new z5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Z){if(super.copy(J,Z),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Z=super.toJSON(J);if(this.fog!==null)Z.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Z.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Z.object.backgroundIntensity=this.backgroundIntensity;if(Z.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Z.object.environmentIntensity=this.environmentIntensity;return Z.object.environmentRotation=this.environmentRotation.toArray(),Z}}class XZ{constructor(J,Z){this.isInterleavedBuffer=!0,this.array=J,this.stride=Z,this.count=J!==void 0?J.length/Z:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=M5()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Z,Q){J*=this.stride,Q*=Z.stride;for(let $=0,W=this.stride;$<W;$++)this.array[J+$]=Z.array[Q+$];return this}set(J,Z=0){return this.array.set(J,Z),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=M5();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let Z=new this.array.constructor(J.arrayBuffers[this.array.buffer._uuid]),Q=new this.constructor(Z,this.stride);return Q.setUsage(this.usage),Q}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=M5();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var m8=new w;class j9{constructor(J,Z,Q,$=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Z,this.offset=Q,this.normalized=$}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Z=0,Q=this.data.count;Z<Q;Z++)m8.fromBufferAttribute(this,Z),m8.applyMatrix4(J),this.setXYZ(Z,m8.x,m8.y,m8.z);return this}applyNormalMatrix(J){for(let Z=0,Q=this.count;Z<Q;Z++)m8.fromBufferAttribute(this,Z),m8.applyNormalMatrix(J),this.setXYZ(Z,m8.x,m8.y,m8.z);return this}transformDirection(J){for(let Z=0,Q=this.count;Z<Q;Z++)m8.fromBufferAttribute(this,Z),m8.transformDirection(J),this.setXYZ(Z,m8.x,m8.y,m8.z);return this}getComponent(J,Z){let Q=this.array[J*this.data.stride+this.offset+Z];if(this.normalized)Q=G5(Q,this.array);return Q}setComponent(J,Z,Q){if(this.normalized)Q=K8(Q,this.array);return this.data.array[J*this.data.stride+this.offset+Z]=Q,this}setX(J,Z){if(this.normalized)Z=K8(Z,this.array);return this.data.array[J*this.data.stride+this.offset]=Z,this}setY(J,Z){if(this.normalized)Z=K8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+1]=Z,this}setZ(J,Z){if(this.normalized)Z=K8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+2]=Z,this}setW(J,Z){if(this.normalized)Z=K8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+3]=Z,this}getX(J){let Z=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Z=G5(Z,this.array);return Z}getY(J){let Z=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Z=G5(Z,this.array);return Z}getZ(J){let Z=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Z=G5(Z,this.array);return Z}getW(J){let Z=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Z=G5(Z,this.array);return Z}setXY(J,Z,Q){if(J=J*this.data.stride+this.offset,this.normalized)Z=K8(Z,this.array),Q=K8(Q,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this}setXYZ(J,Z,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Z=K8(Z,this.array),Q=K8(Q,this.array),$=K8($,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this.data.array[J+2]=$,this}setXYZW(J,Z,Q,$,W){if(J=J*this.data.stride+this.offset,this.normalized)Z=K8(Z,this.array),Q=K8(Q,this.array),$=K8($,this.array),W=K8(W,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this.data.array[J+2]=$,this.data.array[J+3]=W,this}clone(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Z=[];for(let Q=0;Q<this.count;Q++){let $=Q*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Z.push(this.data.array[$+W])}return new O8(new this.array.constructor(Z),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new j9(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Z=[];for(let Q=0;Q<this.count;Q++){let $=Q*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Z.push(this.data.array[$+W])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Z,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class R6 extends f5{static get type(){return"SpriteMaterial"}constructor(J){super();this.isSpriteMaterial=!0,this.color=new P0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var u6,N9=new w,m6=new w,l6=new w,d6=new t,O9=new t,x$=new Y8,B7=new w,R9=new w,_7=new w,bQ=new t,hJ=new t,pQ=new t;class r6 extends D8{constructor(J=new R6){super();if(this.isSprite=!0,this.type="Sprite",u6===void 0){u6=new V8;let Z=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),Q=new XZ(Z,5);u6.setIndex([0,1,2,0,2,3]),u6.setAttribute("position",new j9(Q,3,0,!1)),u6.setAttribute("uv",new j9(Q,2,3,!1))}this.geometry=u6,this.material=J,this.center=new t(0.5,0.5)}raycast(J,Z){if(J.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(m6.setFromMatrixScale(this.matrixWorld),x$.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),l6.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)m6.multiplyScalar(-l6.z);let Q=this.material.rotation,$,W;if(Q!==0)W=Math.cos(Q),$=Math.sin(Q);let Y=this.center;L7(B7.set(-0.5,-0.5,0),l6,Y,m6,$,W),L7(R9.set(0.5,-0.5,0),l6,Y,m6,$,W),L7(_7.set(0.5,0.5,0),l6,Y,m6,$,W),bQ.set(0,0),hJ.set(1,0),pQ.set(1,1);let K=J.ray.intersectTriangle(B7,R9,_7,!1,N9);if(K===null){if(L7(R9.set(-0.5,0.5,0),l6,Y,m6,$,W),hJ.set(0,1),K=J.ray.intersectTriangle(B7,_7,R9,!1,N9),K===null)return}let X=J.ray.origin.distanceTo(N9);if(X<J.near||X>J.far)return;Z.push({distance:X,point:N9.clone(),uv:Q5.getInterpolation(N9,B7,R9,_7,bQ,hJ,pQ,new t),face:null,object:this})}copy(J,Z){if(super.copy(J,Z),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}}function L7(J,Z,Q,$,W,Y){if(d6.subVectors(J,Q).addScalar(0.5).multiply($),W!==void 0)O9.x=Y*d6.x-W*d6.y,O9.y=W*d6.x+Y*d6.y;else O9.copy(d6);J.copy(Z),J.x+=O9.x,J.y+=O9.y,J.applyMatrix4(x$)}class h$ extends x8{constructor(J=null,Z=1,Q=1,$,W,Y,K,X,H=1003,q=1003,G,V){super(null,Y,K,X,H,q,$,W,G,V);this.isDataTexture=!0,this.image={data:J,width:Z,height:Q},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class y7 extends O8{constructor(J,Z,Q,$=1){super(J,Z,Q);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=$}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var c6=new Y8,gQ=new Y8,C7=[],uQ=new t5,QH=new Y8,M9=new U0,z9=new e5;class t6 extends U0{constructor(J,Z,Q){super(J,Z);this.isInstancedMesh=!0,this.instanceMatrix=new y7(new Float32Array(Q*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Q,this.boundingBox=null,this.boundingSphere=null;for(let $=0;$<Q;$++)this.setMatrixAt($,QH)}computeBoundingBox(){let J=this.geometry,Z=this.count;if(this.boundingBox===null)this.boundingBox=new t5;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let Q=0;Q<Z;Q++)this.getMatrixAt(Q,c6),uQ.copy(J.boundingBox).applyMatrix4(c6),this.boundingBox.union(uQ)}computeBoundingSphere(){let J=this.geometry,Z=this.count;if(this.boundingSphere===null)this.boundingSphere=new e5;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Q=0;Q<Z;Q++)this.getMatrixAt(Q,c6),z9.copy(J.boundingSphere).applyMatrix4(c6),this.boundingSphere.union(z9)}copy(J,Z){if(super.copy(J,Z),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Z){Z.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Z){Z.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Z){let Q=Z.morphTargetInfluences,$=this.morphTexture.source.data.data,W=Q.length+1,Y=J*W+1;for(let K=0;K<Q.length;K++)Q[K]=$[Y+K]}raycast(J,Z){let Q=this.matrixWorld,$=this.count;if(M9.geometry=this.geometry,M9.material=this.material,M9.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(z9.copy(this.boundingSphere),z9.applyMatrix4(Q),J.ray.intersectsSphere(z9)===!1)return;for(let W=0;W<$;W++){this.getMatrixAt(W,c6),gQ.multiplyMatrices(Q,c6),M9.matrixWorld=gQ,M9.raycast(J,C7);for(let Y=0,K=C7.length;Y<K;Y++){let X=C7[Y];X.instanceId=W,X.object=this,Z.push(X)}C7.length=0}}setColorAt(J,Z){if(this.instanceColor===null)this.instanceColor=new y7(new Float32Array(this.instanceMatrix.count*3).fill(1),3);Z.toArray(this.instanceColor.array,J*3)}setMatrixAt(J,Z){Z.toArray(this.instanceMatrix.array,J*16)}setMorphAt(J,Z){let Q=Z.morphTargetInfluences,$=Q.length+1;if(this.morphTexture===null)this.morphTexture=new h$(new Float32Array($*this.count),$,this.count,1028,1015);let W=this.morphTexture.source.data.data,Y=0;for(let H=0;H<Q.length;H++)Y+=Q[H];let K=this.geometry.morphTargetsRelative?1:1-Y,X=$*J;W[X]=K,W.set(Q,X+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class n7 extends f5{static get type(){return"LineBasicMaterial"}constructor(J){super();this.isLineBasicMaterial=!0,this.color=new P0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var x7=new w,h7=new w,mQ=new Y8,B9=new m7,k7=new e5,bJ=new w,lQ=new w;class b$ extends D8{constructor(J=new V8,Z=new n7){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){return super.copy(J,Z),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Z=J.attributes.position,Q=[0];for(let $=1,W=Z.count;$<W;$++)x7.fromBufferAttribute(Z,$-1),h7.fromBufferAttribute(Z,$),Q[$]=Q[$-1],Q[$]+=x7.distanceTo(h7);J.setAttribute("lineDistance",new e0(Q,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(J,Z){let Q=this.geometry,$=this.matrixWorld,W=J.params.Line.threshold,Y=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(k7.copy(Q.boundingSphere),k7.applyMatrix4($),k7.radius+=W,J.ray.intersectsSphere(k7)===!1)return;mQ.copy($).invert(),B9.copy(J.ray).applyMatrix4(mQ);let K=W/((this.scale.x+this.scale.y+this.scale.z)/3),X=K*K,H=this.isLineSegments?2:1,q=Q.index,V=Q.attributes.position;if(q!==null){let U=Math.max(0,Y.start),F=Math.min(q.count,Y.start+Y.count);for(let N=U,R=F-1;N<R;N+=H){let E=q.getX(N),D=q.getX(N+1),M=P7(this,J,B9,X,E,D);if(M)Z.push(M)}if(this.isLineLoop){let N=q.getX(F-1),R=q.getX(U),E=P7(this,J,B9,X,N,R);if(E)Z.push(E)}}else{let U=Math.max(0,Y.start),F=Math.min(V.count,Y.start+Y.count);for(let N=U,R=F-1;N<R;N+=H){let E=P7(this,J,B9,X,N,N+1);if(E)Z.push(E)}if(this.isLineLoop){let N=P7(this,J,B9,X,F-1,U);if(N)Z.push(N)}}}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let K=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=W}}}}}function P7(J,Z,Q,$,W,Y){let K=J.geometry.attributes.position;if(x7.fromBufferAttribute(K,W),h7.fromBufferAttribute(K,Y),Q.distanceSqToSegment(x7,h7,bJ,lQ)>$)return;bJ.applyMatrix4(J.matrixWorld);let H=Z.ray.origin.distanceTo(bJ);if(H<Z.near||H>Z.far)return;return{distance:H,point:lQ.clone().applyMatrix4(J.matrixWorld),index:W,face:null,faceIndex:null,barycoord:null,object:J}}var dQ=new w,cQ=new w;class HZ extends b${constructor(J,Z){super(J,Z);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Z=J.attributes.position,Q=[];for(let $=0,W=Z.count;$<W;$+=2)dQ.fromBufferAttribute(Z,$),cQ.fromBufferAttribute(Z,$+1),Q[$]=$===0?0:Q[$-1],Q[$+1]=Q[$]+dQ.distanceTo(cQ);J.setAttribute("lineDistance",new e0(Q,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class s7 extends f5{static get type(){return"PointsMaterial"}constructor(J){super();this.isPointsMaterial=!0,this.color=new P0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var nQ=new Y8,cJ=new m7,A7=new e5,w7=new w;class p9 extends D8{constructor(J=new V8,Z=new s7){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){return super.copy(J,Z),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}raycast(J,Z){let Q=this.geometry,$=this.matrixWorld,W=J.params.Points.threshold,Y=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(A7.copy(Q.boundingSphere),A7.applyMatrix4($),A7.radius+=W,J.ray.intersectsSphere(A7)===!1)return;nQ.copy($).invert(),cJ.copy(J.ray).applyMatrix4(nQ);let K=W/((this.scale.x+this.scale.y+this.scale.z)/3),X=K*K,H=Q.index,G=Q.attributes.position;if(H!==null){let V=Math.max(0,Y.start),U=Math.min(H.count,Y.start+Y.count);for(let F=V,N=U;F<N;F++){let R=H.getX(F);w7.fromBufferAttribute(G,R),sQ(w7,R,X,$,J,Z,this)}}else{let V=Math.max(0,Y.start),U=Math.min(G.count,Y.start+Y.count);for(let F=V,N=U;F<N;F++)w7.fromBufferAttribute(G,F),sQ(w7,F,X,$,J,Z,this)}}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let K=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=W}}}}}function sQ(J,Z,Q,$,W,Y,K){let X=cJ.distanceSqToPoint(J);if(X<Q){let H=new w;cJ.closestPointToPoint(J,H),H.applyMatrix4($);let q=W.ray.origin.distanceTo(H);if(q<W.near||q>W.far)return;Y.push({distance:q,distanceToRay:Math.sqrt(X),point:H,index:Z,face:null,faceIndex:null,barycoord:null,object:K})}}class qZ extends x8{constructor(J,Z,Q,$,W,Y,K,X,H){super(J,Z,Q,$,W,Y,K,X,H);this.isCanvasTexture=!0,this.needsUpdate=!0}}class U5{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Z){let Q=this.getUtoTmapping(J);return this.getPoint(Q,Z)}getPoints(J=5){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPoint(Q/J));return Z}getSpacedPoints(J=5){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPointAt(Q/J));return Z}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Z=[],Q,$=this.getPoint(0),W=0;Z.push(0);for(let Y=1;Y<=J;Y++)Q=this.getPoint(Y/J),W+=Q.distanceTo($),Z.push(W),$=Q;return this.cacheArcLengths=Z,Z}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Z){let Q=this.getLengths(),$=0,W=Q.length,Y;if(Z)Y=Z;else Y=J*Q[W-1];let K=0,X=W-1,H;while(K<=X)if($=Math.floor(K+(X-K)/2),H=Q[$]-Y,H<0)K=$+1;else if(H>0)X=$-1;else{X=$;break}if($=X,Q[$]===Y)return $/(W-1);let q=Q[$],V=Q[$+1]-q,U=(Y-q)/V;return($+U)/(W-1)}getTangent(J,Z){let $=J-0.0001,W=J+0.0001;if($<0)$=0;if(W>1)W=1;let Y=this.getPoint($),K=this.getPoint(W),X=Z||(Y.isVector2?new t:new w);return X.copy(K).sub(Y).normalize(),X}getTangentAt(J,Z){let Q=this.getUtoTmapping(J);return this.getTangent(Q,Z)}computeFrenetFrames(J,Z){let Q=new w,$=[],W=[],Y=[],K=new w,X=new Y8;for(let U=0;U<=J;U++){let F=U/J;$[U]=this.getTangentAt(F,new w)}W[0]=new w,Y[0]=new w;let H=Number.MAX_VALUE,q=Math.abs($[0].x),G=Math.abs($[0].y),V=Math.abs($[0].z);if(q<=H)H=q,Q.set(1,0,0);if(G<=H)H=G,Q.set(0,1,0);if(V<=H)Q.set(0,0,1);K.crossVectors($[0],Q).normalize(),W[0].crossVectors($[0],K),Y[0].crossVectors($[0],W[0]);for(let U=1;U<=J;U++){if(W[U]=W[U-1].clone(),Y[U]=Y[U-1].clone(),K.crossVectors($[U-1],$[U]),K.length()>Number.EPSILON){K.normalize();let F=Math.acos(T8($[U-1].dot($[U]),-1,1));W[U].applyMatrix4(X.makeRotationAxis(K,F))}Y[U].crossVectors($[U],W[U])}if(Z===!0){let U=Math.acos(T8(W[0].dot(W[J]),-1,1));if(U/=J,$[0].dot(K.crossVectors(W[0],W[J]))>0)U=-U;for(let F=1;F<=J;F++)W[F].applyMatrix4(X.makeRotationAxis($[F],U*F)),Y[F].crossVectors($[F],W[F])}return{tangents:$,normals:W,binormals:Y}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class i7 extends U5{constructor(J=0,Z=0,Q=1,$=1,W=0,Y=Math.PI*2,K=!1,X=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Z,this.xRadius=Q,this.yRadius=$,this.aStartAngle=W,this.aEndAngle=Y,this.aClockwise=K,this.aRotation=X}getPoint(J,Z=new t){let Q=Z,$=Math.PI*2,W=this.aEndAngle-this.aStartAngle,Y=Math.abs(W)<Number.EPSILON;while(W<0)W+=$;while(W>$)W-=$;if(W<Number.EPSILON)if(Y)W=0;else W=$;if(this.aClockwise===!0&&!Y)if(W===$)W=-$;else W=W-$;let K=this.aStartAngle+J*W,X=this.aX+this.xRadius*Math.cos(K),H=this.aY+this.yRadius*Math.sin(K);if(this.aRotation!==0){let q=Math.cos(this.aRotation),G=Math.sin(this.aRotation),V=X-this.aX,U=H-this.aY;X=V*q-U*G+this.aX,H=V*G+U*q+this.aY}return Q.set(X,H)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class p$ extends i7{constructor(J,Z,Q,$,W,Y){super(J,Z,Q,Q,$,W,Y);this.isArcCurve=!0,this.type="ArcCurve"}}function GZ(){let J=0,Z=0,Q=0,$=0;function W(Y,K,X,H){J=Y,Z=X,Q=-3*Y+3*K-2*X-H,$=2*Y-2*K+X+H}return{initCatmullRom:function(Y,K,X,H,q){W(K,X,q*(X-Y),q*(H-K))},initNonuniformCatmullRom:function(Y,K,X,H,q,G,V){let U=(K-Y)/q-(X-Y)/(q+G)+(X-K)/G,F=(X-K)/G-(H-K)/(G+V)+(H-X)/V;U*=G,F*=G,W(K,X,U,F)},calc:function(Y){let K=Y*Y,X=K*Y;return J+Z*Y+Q*K+$*X}}}var I7=new w,pJ=new GZ,gJ=new GZ,uJ=new GZ;class g$ extends U5{constructor(J=[],Z=!1,Q="centripetal",$=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Z,this.curveType=Q,this.tension=$}getPoint(J,Z=new w){let Q=Z,$=this.points,W=$.length,Y=(W-(this.closed?0:1))*J,K=Math.floor(Y),X=Y-K;if(this.closed)K+=K>0?0:(Math.floor(Math.abs(K)/W)+1)*W;else if(X===0&&K===W-1)K=W-2,X=1;let H,q;if(this.closed||K>0)H=$[(K-1)%W];else I7.subVectors($[0],$[1]).add($[0]),H=I7;let G=$[K%W],V=$[(K+1)%W];if(this.closed||K+2<W)q=$[(K+2)%W];else I7.subVectors($[W-1],$[W-2]).add($[W-1]),q=I7;if(this.curveType==="centripetal"||this.curveType==="chordal"){let U=this.curveType==="chordal"?0.5:0.25,F=Math.pow(H.distanceToSquared(G),U),N=Math.pow(G.distanceToSquared(V),U),R=Math.pow(V.distanceToSquared(q),U);if(N<0.0001)N=1;if(F<0.0001)F=N;if(R<0.0001)R=N;pJ.initNonuniformCatmullRom(H.x,G.x,V.x,q.x,F,N,R),gJ.initNonuniformCatmullRom(H.y,G.y,V.y,q.y,F,N,R),uJ.initNonuniformCatmullRom(H.z,G.z,V.z,q.z,F,N,R)}else if(this.curveType==="catmullrom")pJ.initCatmullRom(H.x,G.x,V.x,q.x,this.tension),gJ.initCatmullRom(H.y,G.y,V.y,q.y,this.tension),uJ.initCatmullRom(H.z,G.z,V.z,q.z,this.tension);return Q.set(pJ.calc(X),gJ.calc(X),uJ.calc(X)),Q}copy(J){super.copy(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push($.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,Q=this.points.length;Z<Q;Z++){let $=this.points[Z];J.points.push($.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push(new w().fromArray($))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function iQ(J,Z,Q,$,W){let Y=($-Z)*0.5,K=(W-Q)*0.5,X=J*J,H=J*X;return(2*Q-2*$+Y+K)*H+(-3*Q+3*$-2*Y-K)*X+Y*J+Q}function $H(J,Z){let Q=1-J;return Q*Q*Z}function WH(J,Z){return 2*(1-J)*J*Z}function YH(J,Z){return J*J*Z}function w9(J,Z,Q,$){return $H(J,Z)+WH(J,Q)+YH(J,$)}function KH(J,Z){let Q=1-J;return Q*Q*Q*Z}function XH(J,Z){let Q=1-J;return 3*Q*Q*J*Z}function HH(J,Z){return 3*(1-J)*J*J*Z}function qH(J,Z){return J*J*J*Z}function I9(J,Z,Q,$,W){return KH(J,Z)+XH(J,Q)+HH(J,$)+qH(J,W)}class UZ extends U5{constructor(J=new t,Z=new t,Q=new t,$=new t){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Z,this.v2=Q,this.v3=$}getPoint(J,Z=new t){let Q=Z,$=this.v0,W=this.v1,Y=this.v2,K=this.v3;return Q.set(I9(J,$.x,W.x,Y.x,K.x),I9(J,$.y,W.y,Y.y,K.y)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class u$ extends U5{constructor(J=new w,Z=new w,Q=new w,$=new w){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Z,this.v2=Q,this.v3=$}getPoint(J,Z=new w){let Q=Z,$=this.v0,W=this.v1,Y=this.v2,K=this.v3;return Q.set(I9(J,$.x,W.x,Y.x,K.x),I9(J,$.y,W.y,Y.y,K.y),I9(J,$.z,W.z,Y.z,K.z)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class VZ extends U5{constructor(J=new t,Z=new t){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Z}getPoint(J,Z=new t){let Q=Z;if(J===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar(J).add(this.v1);return Q}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new t){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class m$ extends U5{constructor(J=new w,Z=new w){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Z}getPoint(J,Z=new w){let Q=Z;if(J===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar(J).add(this.v1);return Q}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new w){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class FZ extends U5{constructor(J=new t,Z=new t,Q=new t){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Z,this.v2=Q}getPoint(J,Z=new t){let Q=Z,$=this.v0,W=this.v1,Y=this.v2;return Q.set(w9(J,$.x,W.x,Y.x),w9(J,$.y,W.y,Y.y)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class l$ extends U5{constructor(J=new w,Z=new w,Q=new w){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Z,this.v2=Q}getPoint(J,Z=new w){let Q=Z,$=this.v0,W=this.v1,Y=this.v2;return Q.set(w9(J,$.x,W.x,Y.x),w9(J,$.y,W.y,Y.y),w9(J,$.z,W.z,Y.z)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class EZ extends U5{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Z=new t){let Q=Z,$=this.points,W=($.length-1)*J,Y=Math.floor(W),K=W-Y,X=$[Y===0?Y:Y-1],H=$[Y],q=$[Y>$.length-2?$.length-1:Y+1],G=$[Y>$.length-3?$.length-1:Y+2];return Q.set(iQ(K,X.x,H.x,q.x,G.x),iQ(K,X.y,H.y,q.y,G.y)),Q}copy(J){super.copy(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push($.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,Q=this.points.length;Z<Q;Z++){let $=this.points[Z];J.points.push($.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push(new t().fromArray($))}return this}}var nJ=Object.freeze({__proto__:null,ArcCurve:p$,CatmullRomCurve3:g$,CubicBezierCurve:UZ,CubicBezierCurve3:u$,EllipseCurve:i7,LineCurve:VZ,LineCurve3:m$,QuadraticBezierCurve:FZ,QuadraticBezierCurve3:l$,SplineCurve:EZ});class d$ extends U5{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Z=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Z)){let Q=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nJ[Q](Z,J))}return this}getPoint(J,Z){let Q=J*this.getLength(),$=this.getCurveLengths(),W=0;while(W<$.length){if($[W]>=Q){let Y=$[W]-Q,K=this.curves[W],X=K.getLength(),H=X===0?0:1-Y/X;return K.getPointAt(H,Z)}W++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Z=0;for(let Q=0,$=this.curves.length;Q<$;Q++)Z+=this.curves[Q].getLength(),J.push(Z);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPoint(Q/J));if(this.autoClose)Z.push(Z[0]);return Z}getPoints(J=12){let Z=[],Q;for(let $=0,W=this.curves;$<W.length;$++){let Y=W[$],K=Y.isEllipseCurve?J*2:Y.isLineCurve||Y.isLineCurve3?1:Y.isSplineCurve?J*Y.points.length:J,X=Y.getPoints(K);for(let H=0;H<X.length;H++){let q=X[H];if(Q&&Q.equals(q))continue;Z.push(q),Q=q}}if(this.autoClose&&Z.length>1&&!Z[Z.length-1].equals(Z[0]))Z.push(Z[0]);return Z}copy(J){super.copy(J),this.curves=[];for(let Z=0,Q=J.curves.length;Z<Q;Z++){let $=J.curves[Z];this.curves.push($.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Z=0,Q=this.curves.length;Z<Q;Z++){let $=this.curves[Z];J.curves.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Z=0,Q=J.curves.length;Z<Q;Z++){let $=J.curves[Z];this.curves.push(new nJ[$.type]().fromJSON($))}return this}}class b7 extends d${constructor(J){super();if(this.type="Path",this.currentPoint=new t,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Z=1,Q=J.length;Z<Q;Z++)this.lineTo(J[Z].x,J[Z].y);return this}moveTo(J,Z){return this.currentPoint.set(J,Z),this}lineTo(J,Z){let Q=new VZ(this.currentPoint.clone(),new t(J,Z));return this.curves.push(Q),this.currentPoint.set(J,Z),this}quadraticCurveTo(J,Z,Q,$){let W=new FZ(this.currentPoint.clone(),new t(J,Z),new t(Q,$));return this.curves.push(W),this.currentPoint.set(Q,$),this}bezierCurveTo(J,Z,Q,$,W,Y){let K=new UZ(this.currentPoint.clone(),new t(J,Z),new t(Q,$),new t(W,Y));return this.curves.push(K),this.currentPoint.set(W,Y),this}splineThru(J){let Z=[this.currentPoint.clone()].concat(J),Q=new EZ(Z);return this.curves.push(Q),this.currentPoint.copy(J[J.length-1]),this}arc(J,Z,Q,$,W,Y){let K=this.currentPoint.x,X=this.currentPoint.y;return this.absarc(J+K,Z+X,Q,$,W,Y),this}absarc(J,Z,Q,$,W,Y){return this.absellipse(J,Z,Q,Q,$,W,Y),this}ellipse(J,Z,Q,$,W,Y,K,X){let H=this.currentPoint.x,q=this.currentPoint.y;return this.absellipse(J+H,Z+q,Q,$,W,Y,K,X),this}absellipse(J,Z,Q,$,W,Y,K,X){let H=new i7(J,Z,Q,$,W,Y,K,X);if(this.curves.length>0){let G=H.getPoint(0);if(!G.equals(this.currentPoint))this.lineTo(G.x,G.y)}this.curves.push(H);let q=H.getPoint(1);return this.currentPoint.copy(q),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class M6 extends V8{constructor(J=[new t(0,-0.5),new t(0.5,0),new t(0,0.5)],Z=12,Q=0,$=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Z,phiStart:Q,phiLength:$},Z=Math.floor(Z),$=T8($,0,Math.PI*2);let W=[],Y=[],K=[],X=[],H=[],q=1/Z,G=new w,V=new t,U=new w,F=new w,N=new w,R=0,E=0;for(let D=0;D<=J.length-1;D++)switch(D){case 0:R=J[D+1].x-J[D].x,E=J[D+1].y-J[D].y,U.x=E*1,U.y=-R,U.z=E*0,N.copy(U),U.normalize(),X.push(U.x,U.y,U.z);break;case J.length-1:X.push(N.x,N.y,N.z);break;default:R=J[D+1].x-J[D].x,E=J[D+1].y-J[D].y,U.x=E*1,U.y=-R,U.z=E*0,F.copy(U),U.x+=N.x,U.y+=N.y,U.z+=N.z,U.normalize(),X.push(U.x,U.y,U.z),N.copy(F)}for(let D=0;D<=Z;D++){let M=Q+D*q*$,O=Math.sin(M),C=Math.cos(M);for(let A=0;A<=J.length-1;A++){G.x=J[A].x*O,G.y=J[A].y,G.z=J[A].x*C,Y.push(G.x,G.y,G.z),V.x=D/Z,V.y=A/(J.length-1),K.push(V.x,V.y);let k=X[3*A+0]*O,L=X[3*A+1],v=X[3*A+0]*C;H.push(k,L,v)}}for(let D=0;D<Z;D++)for(let M=0;M<J.length-1;M++){let O=M+D*J.length,C=O,A=O+J.length,k=O+J.length+1,L=O+1;W.push(C,A,L),W.push(k,L,A)}this.setIndex(W),this.setAttribute("position",new e0(Y,3)),this.setAttribute("uv",new e0(K,2)),this.setAttribute("normal",new e0(H,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M6(J.points,J.segments,J.phiStart,J.phiLength)}}class x5 extends M6{constructor(J=1,Z=1,Q=4,$=8){let W=new b7;W.absarc(0,-Z/2,J,Math.PI*1.5,0),W.absarc(0,Z/2,J,0,Math.PI*0.5);super(W.getPoints(Q),$);this.type="CapsuleGeometry",this.parameters={radius:J,length:Z,capSegments:Q,radialSegments:$}}static fromJSON(J){return new x5(J.radius,J.length,J.capSegments,J.radialSegments)}}class Z6 extends V8{constructor(J=1,Z=32,Q=0,$=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Z,thetaStart:Q,thetaLength:$},Z=Math.max(3,Z);let W=[],Y=[],K=[],X=[],H=new w,q=new t;Y.push(0,0,0),K.push(0,0,1),X.push(0.5,0.5);for(let G=0,V=3;G<=Z;G++,V+=3){let U=Q+G/Z*$;H.x=J*Math.cos(U),H.y=J*Math.sin(U),Y.push(H.x,H.y,H.z),K.push(0,0,1),q.x=(Y[V]/J+1)/2,q.y=(Y[V+1]/J+1)/2,X.push(q.x,q.y)}for(let G=1;G<=Z;G++)W.push(G,G+1,0);this.setIndex(W),this.setAttribute("position",new e0(Y,3)),this.setAttribute("normal",new e0(K,3)),this.setAttribute("uv",new e0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Z6(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class p8 extends V8{constructor(J=1,Z=1,Q=1,$=32,W=1,Y=!1,K=0,X=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Z,height:Q,radialSegments:$,heightSegments:W,openEnded:Y,thetaStart:K,thetaLength:X};let H=this;$=Math.floor($),W=Math.floor(W);let q=[],G=[],V=[],U=[],F=0,N=[],R=Q/2,E=0;if(D(),Y===!1){if(J>0)M(!0);if(Z>0)M(!1)}this.setIndex(q),this.setAttribute("position",new e0(G,3)),this.setAttribute("normal",new e0(V,3)),this.setAttribute("uv",new e0(U,2));function D(){let O=new w,C=new w,A=0,k=(Z-J)/Q;for(let L=0;L<=W;L++){let v=[],z=L/W,B=z*(Z-J)+J;for(let S=0;S<=$;S++){let x=S/$,h=x*X+K,p=Math.sin(h),n=Math.cos(h);C.x=B*p,C.y=-z*Q+R,C.z=B*n,G.push(C.x,C.y,C.z),O.set(p,k,n).normalize(),V.push(O.x,O.y,O.z),U.push(x,1-z),v.push(F++)}N.push(v)}for(let L=0;L<$;L++)for(let v=0;v<W;v++){let z=N[v][L],B=N[v+1][L],S=N[v+1][L+1],x=N[v][L+1];if(J>0||v!==0)q.push(z,B,x),A+=3;if(Z>0||v!==W-1)q.push(B,S,x),A+=3}H.addGroup(E,A,0),E+=A}function M(O){let C=F,A=new t,k=new w,L=0,v=O===!0?J:Z,z=O===!0?1:-1;for(let S=1;S<=$;S++)G.push(0,R*z,0),V.push(0,z,0),U.push(0.5,0.5),F++;let B=F;for(let S=0;S<=$;S++){let h=S/$*X+K,p=Math.cos(h),n=Math.sin(h);k.x=v*n,k.y=R*z,k.z=v*p,G.push(k.x,k.y,k.z),V.push(0,z,0),A.x=p*0.5+0.5,A.y=n*0.5*z+0.5,U.push(A.x,A.y),F++}for(let S=0;S<$;S++){let x=C+S,h=B+S;if(O===!0)q.push(h,h+1,x);else q.push(h+1,h,x);L+=3}H.addGroup(E,L,O===!0?1:2),E+=L}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new p8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class S8 extends p8{constructor(J=1,Z=1,Q=32,$=1,W=!1,Y=0,K=Math.PI*2){super(0,J,Z,Q,$,W,Y,K);this.type="ConeGeometry",this.parameters={radius:J,height:Z,radialSegments:Q,heightSegments:$,openEnded:W,thetaStart:Y,thetaLength:K}}static fromJSON(J){return new S8(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class g9 extends b7{constructor(J){super(J);this.uuid=M5(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Z=[];for(let Q=0,$=this.holes.length;Q<$;Q++)Z[Q]=this.holes[Q].getPoints(J);return Z}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Z=0,Q=J.holes.length;Z<Q;Z++){let $=J.holes[Z];this.holes.push($.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Z=0,Q=this.holes.length;Z<Q;Z++){let $=this.holes[Z];J.holes.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Z=0,Q=J.holes.length;Z<Q;Z++){let $=J.holes[Z];this.holes.push(new b7().fromJSON($))}return this}}var GH={triangulate:function(J,Z,Q=2){let $=Z&&Z.length,W=$?Z[0]*Q:J.length,Y=c$(J,0,W,Q,!0),K=[];if(!Y||Y.next===Y.prev)return K;let X,H,q,G,V,U,F;if($)Y=DH(J,Z,Y,Q);if(J.length>80*Q){X=q=J[0],H=G=J[1];for(let N=Q;N<W;N+=Q){if(V=J[N],U=J[N+1],V<X)X=V;if(U<H)H=U;if(V>q)q=V;if(U>G)G=U}F=Math.max(q-X,G-H),F=F!==0?32767/F:0}return f9(Y,K,Q,X,H,F,0),K}};function c$(J,Z,Q,$,W){let Y,K;if(W===PH(J,Z,Q,$)>0)for(Y=Z;Y<Q;Y+=$)K=oQ(Y,J[Y],J[Y+1],K);else for(Y=Q-$;Y>=Z;Y-=$)K=oQ(Y,J[Y],J[Y+1],K);if(K&&o7(K,K.next))x9(K),K=K.next;return K}function D6(J,Z){if(!J)return J;if(!Z)Z=J;let Q=J,$;do if($=!1,!Q.steiner&&(o7(Q,Q.next)||M8(Q.prev,Q,Q.next)===0)){if(x9(Q),Q=Z=Q.prev,Q===Q.next)break;$=!0}else Q=Q.next;while($||Q!==Z);return Z}function f9(J,Z,Q,$,W,Y,K){if(!J)return;if(!K&&Y)zH(J,$,W,Y);let X=J,H,q;while(J.prev!==J.next){if(H=J.prev,q=J.next,Y?VH(J,$,W,Y):UH(J)){Z.push(H.i/Q|0),Z.push(J.i/Q|0),Z.push(q.i/Q|0),x9(J),J=q.next,X=q.next;continue}if(J=q,J===X){if(!K)f9(D6(J),Z,Q,$,W,Y,1);else if(K===1)J=FH(D6(J),Z,Q),f9(J,Z,Q,$,W,Y,2);else if(K===2)EH(J,Z,Q,$,W,Y);break}}}function UH(J){let Z=J.prev,Q=J,$=J.next;if(M8(Z,Q,$)>=0)return!1;let W=Z.x,Y=Q.x,K=$.x,X=Z.y,H=Q.y,q=$.y,G=W<Y?W<K?W:K:Y<K?Y:K,V=X<H?X<q?X:q:H<q?H:q,U=W>Y?W>K?W:K:Y>K?Y:K,F=X>H?X>q?X:q:H>q?H:q,N=$.next;while(N!==Z){if(N.x>=G&&N.x<=U&&N.y>=V&&N.y<=F&&s6(W,X,Y,H,K,q,N.x,N.y)&&M8(N.prev,N,N.next)>=0)return!1;N=N.next}return!0}function VH(J,Z,Q,$){let W=J.prev,Y=J,K=J.next;if(M8(W,Y,K)>=0)return!1;let X=W.x,H=Y.x,q=K.x,G=W.y,V=Y.y,U=K.y,F=X<H?X<q?X:q:H<q?H:q,N=G<V?G<U?G:U:V<U?V:U,R=X>H?X>q?X:q:H>q?H:q,E=G>V?G>U?G:U:V>U?V:U,D=sJ(F,N,Z,Q,$),M=sJ(R,E,Z,Q,$),O=J.prevZ,C=J.nextZ;while(O&&O.z>=D&&C&&C.z<=M){if(O.x>=F&&O.x<=R&&O.y>=N&&O.y<=E&&O!==W&&O!==K&&s6(X,G,H,V,q,U,O.x,O.y)&&M8(O.prev,O,O.next)>=0)return!1;if(O=O.prevZ,C.x>=F&&C.x<=R&&C.y>=N&&C.y<=E&&C!==W&&C!==K&&s6(X,G,H,V,q,U,C.x,C.y)&&M8(C.prev,C,C.next)>=0)return!1;C=C.nextZ}while(O&&O.z>=D){if(O.x>=F&&O.x<=R&&O.y>=N&&O.y<=E&&O!==W&&O!==K&&s6(X,G,H,V,q,U,O.x,O.y)&&M8(O.prev,O,O.next)>=0)return!1;O=O.prevZ}while(C&&C.z<=M){if(C.x>=F&&C.x<=R&&C.y>=N&&C.y<=E&&C!==W&&C!==K&&s6(X,G,H,V,q,U,C.x,C.y)&&M8(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function FH(J,Z,Q){let $=J;do{let W=$.prev,Y=$.next.next;if(!o7(W,Y)&&n$(W,$,$.next,Y)&&y9(W,Y)&&y9(Y,W))Z.push(W.i/Q|0),Z.push($.i/Q|0),Z.push(Y.i/Q|0),x9($),x9($.next),$=J=Y;$=$.next}while($!==J);return D6($)}function EH(J,Z,Q,$,W,Y){let K=J;do{let X=K.next.next;while(X!==K.prev){if(K.i!==X.i&&LH(K,X)){let H=s$(K,X);K=D6(K,K.next),H=D6(H,H.next),f9(K,Z,Q,$,W,Y,0),f9(H,Z,Q,$,W,Y,0);return}X=X.next}K=K.next}while(K!==J)}function DH(J,Z,Q,$){let W=[],Y,K,X,H,q;for(Y=0,K=Z.length;Y<K;Y++){if(X=Z[Y]*$,H=Y<K-1?Z[Y+1]*$:J.length,q=c$(J,X,H,$,!1),q===q.next)q.steiner=!0;W.push(_H(q))}W.sort(NH);for(Y=0;Y<W.length;Y++)Q=OH(W[Y],Q);return Q}function NH(J,Z){return J.x-Z.x}function OH(J,Z){let Q=RH(J,Z);if(!Q)return Z;let $=s$(Q,J);return D6($,$.next),D6(Q,Q.next)}function RH(J,Z){let Q=Z,$=-1/0,W,Y=J.x,K=J.y;do{if(K<=Q.y&&K>=Q.next.y&&Q.next.y!==Q.y){let U=Q.x+(K-Q.y)*(Q.next.x-Q.x)/(Q.next.y-Q.y);if(U<=Y&&U>$){if($=U,W=Q.x<Q.next.x?Q:Q.next,U===Y)return W}}Q=Q.next}while(Q!==Z);if(!W)return null;let X=W,H=W.x,q=W.y,G=1/0,V;Q=W;do{if(Y>=Q.x&&Q.x>=H&&Y!==Q.x&&s6(K<q?Y:$,K,H,q,K<q?$:Y,K,Q.x,Q.y)){if(V=Math.abs(K-Q.y)/(Y-Q.x),y9(Q,J)&&(V<G||V===G&&(Q.x>W.x||Q.x===W.x&&MH(W,Q))))W=Q,G=V}Q=Q.next}while(Q!==X);return W}function MH(J,Z){return M8(J.prev,J,Z.prev)<0&&M8(Z.next,J,J.next)<0}function zH(J,Z,Q,$){let W=J;do{if(W.z===0)W.z=sJ(W.x,W.y,Z,Q,$);W.prevZ=W.prev,W.nextZ=W.next,W=W.next}while(W!==J);W.prevZ.nextZ=null,W.prevZ=null,BH(W)}function BH(J){let Z,Q,$,W,Y,K,X,H,q=1;do{Q=J,J=null,Y=null,K=0;while(Q){K++,$=Q,X=0;for(Z=0;Z<q;Z++)if(X++,$=$.nextZ,!$)break;H=q;while(X>0||H>0&&$){if(X!==0&&(H===0||!$||Q.z<=$.z))W=Q,Q=Q.nextZ,X--;else W=$,$=$.nextZ,H--;if(Y)Y.nextZ=W;else J=W;W.prevZ=Y,Y=W}Q=$}Y.nextZ=null,q*=2}while(K>1);return J}function sJ(J,Z,Q,$,W){return J=(J-Q)*W|0,Z=(Z-$)*W|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Z=(Z|Z<<8)&16711935,Z=(Z|Z<<4)&252645135,Z=(Z|Z<<2)&858993459,Z=(Z|Z<<1)&1431655765,J|Z<<1}function _H(J){let Z=J,Q=J;do{if(Z.x<Q.x||Z.x===Q.x&&Z.y<Q.y)Q=Z;Z=Z.next}while(Z!==J);return Q}function s6(J,Z,Q,$,W,Y,K,X){return(W-K)*(Z-X)>=(J-K)*(Y-X)&&(J-K)*($-X)>=(Q-K)*(Z-X)&&(Q-K)*(Y-X)>=(W-K)*($-X)}function LH(J,Z){return J.next.i!==Z.i&&J.prev.i!==Z.i&&!CH(J,Z)&&(y9(J,Z)&&y9(Z,J)&&kH(J,Z)&&(M8(J.prev,J,Z.prev)||M8(J,Z.prev,Z))||o7(J,Z)&&M8(J.prev,J,J.next)>0&&M8(Z.prev,Z,Z.next)>0)}function M8(J,Z,Q){return(Z.y-J.y)*(Q.x-Z.x)-(Z.x-J.x)*(Q.y-Z.y)}function o7(J,Z){return J.x===Z.x&&J.y===Z.y}function n$(J,Z,Q,$){let W=S7(M8(J,Z,Q)),Y=S7(M8(J,Z,$)),K=S7(M8(Q,$,J)),X=S7(M8(Q,$,Z));if(W!==Y&&K!==X)return!0;if(W===0&&T7(J,Q,Z))return!0;if(Y===0&&T7(J,$,Z))return!0;if(K===0&&T7(Q,J,$))return!0;if(X===0&&T7(Q,Z,$))return!0;return!1}function T7(J,Z,Q){return Z.x<=Math.max(J.x,Q.x)&&Z.x>=Math.min(J.x,Q.x)&&Z.y<=Math.max(J.y,Q.y)&&Z.y>=Math.min(J.y,Q.y)}function S7(J){return J>0?1:J<0?-1:0}function CH(J,Z){let Q=J;do{if(Q.i!==J.i&&Q.next.i!==J.i&&Q.i!==Z.i&&Q.next.i!==Z.i&&n$(Q,Q.next,J,Z))return!0;Q=Q.next}while(Q!==J);return!1}function y9(J,Z){return M8(J.prev,J,J.next)<0?M8(J,Z,J.next)>=0&&M8(J,J.prev,Z)>=0:M8(J,Z,J.prev)<0||M8(J,J.next,Z)<0}function kH(J,Z){let Q=J,$=!1,W=(J.x+Z.x)/2,Y=(J.y+Z.y)/2;do{if(Q.y>Y!==Q.next.y>Y&&Q.next.y!==Q.y&&W<(Q.next.x-Q.x)*(Y-Q.y)/(Q.next.y-Q.y)+Q.x)$=!$;Q=Q.next}while(Q!==J);return $}function s$(J,Z){let Q=new iJ(J.i,J.x,J.y),$=new iJ(Z.i,Z.x,Z.y),W=J.next,Y=Z.prev;return J.next=Z,Z.prev=J,Q.next=W,W.prev=Q,$.next=Q,Q.prev=$,Y.next=$,$.prev=Y,$}function oQ(J,Z,Q,$){let W=new iJ(J,Z,Q);if(!$)W.prev=W,W.next=W;else W.next=$.next,W.prev=$,$.next.prev=W,$.next=W;return W}function x9(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function iJ(J,Z,Q){this.i=J,this.x=Z,this.y=Q,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function PH(J,Z,Q,$){let W=0;for(let Y=Z,K=Q-$;Y<Q;Y+=$)W+=(J[K]-J[Y])*(J[Y+1]+J[K+1]),K=Y;return W}class T9{static area(J){let Z=J.length,Q=0;for(let $=Z-1,W=0;W<Z;$=W++)Q+=J[$].x*J[W].y-J[W].x*J[$].y;return Q*0.5}static isClockWise(J){return T9.area(J)<0}static triangulateShape(J,Z){let Q=[],$=[],W=[];aQ(J),rQ(Q,J);let Y=J.length;Z.forEach(aQ);for(let X=0;X<Z.length;X++)$.push(Y),Y+=Z[X].length,rQ(Q,Z[X]);let K=GH.triangulate(Q,$);for(let X=0;X<K.length;X+=3)W.push(K.slice(X,X+3));return W}}function aQ(J){let Z=J.length;if(Z>2&&J[Z-1].equals(J[0]))J.pop()}function rQ(J,Z){for(let Q=0;Q<Z.length;Q++)J.push(Z[Q].x),J.push(Z[Q].y)}class u9 extends V8{constructor(J=new g9([new t(0.5,0.5),new t(-0.5,0.5),new t(-0.5,-0.5),new t(0.5,-0.5)]),Z={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Z},J=Array.isArray(J)?J:[J];let Q=this,$=[],W=[];for(let K=0,X=J.length;K<X;K++){let H=J[K];Y(H)}this.setAttribute("position",new e0($,3)),this.setAttribute("uv",new e0(W,2)),this.computeVertexNormals();function Y(K){let X=[],H=Z.curveSegments!==void 0?Z.curveSegments:12,q=Z.steps!==void 0?Z.steps:1,G=Z.depth!==void 0?Z.depth:1,V=Z.bevelEnabled!==void 0?Z.bevelEnabled:!0,U=Z.bevelThickness!==void 0?Z.bevelThickness:0.2,F=Z.bevelSize!==void 0?Z.bevelSize:U-0.1,N=Z.bevelOffset!==void 0?Z.bevelOffset:0,R=Z.bevelSegments!==void 0?Z.bevelSegments:3,E=Z.extrudePath,D=Z.UVGenerator!==void 0?Z.UVGenerator:AH,M,O=!1,C,A,k,L;if(E)M=E.getSpacedPoints(q),O=!0,V=!1,C=E.computeFrenetFrames(q,!1),A=new w,k=new w,L=new w;if(!V)R=0,U=0,F=0,N=0;let v=K.extractPoints(H),z=v.shape,B=v.holes;if(!T9.isClockWise(z)){z=z.reverse();for(let s=0,Z0=B.length;s<Z0;s++){let I=B[s];if(T9.isClockWise(I))B[s]=I.reverse()}}let x=T9.triangulateShape(z,B),h=z;for(let s=0,Z0=B.length;s<Z0;s++){let I=B[s];z=z.concat(I)}function p(s,Z0,I){if(!Z0)console.error("THREE.ExtrudeGeometry: vec does not exist");return s.clone().addScaledVector(Z0,I)}let n=z.length,m=x.length;function a(s,Z0,I){let R0,G0,I0,Y0=s.x-Z0.x,p0=s.y-Z0.y,L0=I.x-s.x,A0=I.y-s.y,T=Y0*Y0+p0*p0,_=Y0*A0-p0*L0;if(Math.abs(_)>Number.EPSILON){let b=Math.sqrt(T),e=Math.sqrt(L0*L0+A0*A0),Q0=Z0.x-p0/b,i=Z0.y+Y0/b,h0=I.x-A0/e,O0=I.y+L0/e,_0=((h0-Q0)*A0-(O0-i)*L0)/(Y0*A0-p0*L0);R0=Q0+Y0*_0-s.x,G0=i+p0*_0-s.y;let u0=R0*R0+G0*G0;if(u0<=2)return new t(R0,G0);else I0=Math.sqrt(u0/2)}else{let b=!1;if(Y0>Number.EPSILON){if(L0>Number.EPSILON)b=!0}else if(Y0<-Number.EPSILON){if(L0<-Number.EPSILON)b=!0}else if(Math.sign(p0)===Math.sign(A0))b=!0;if(b)R0=-p0,G0=Y0,I0=Math.sqrt(T);else R0=Y0,G0=p0,I0=Math.sqrt(T/2)}return new t(R0/I0,G0/I0)}let l=[];for(let s=0,Z0=h.length,I=Z0-1,R0=s+1;s<Z0;s++,I++,R0++){if(I===Z0)I=0;if(R0===Z0)R0=0;l[s]=a(h[s],h[I],h[R0])}let E0=[],D0,f0=l.concat();for(let s=0,Z0=B.length;s<Z0;s++){let I=B[s];D0=[];for(let R0=0,G0=I.length,I0=G0-1,Y0=R0+1;R0<G0;R0++,I0++,Y0++){if(I0===G0)I0=0;if(Y0===G0)Y0=0;D0[R0]=a(I[R0],I[I0],I[Y0])}E0.push(D0),f0=f0.concat(D0)}for(let s=0;s<R;s++){let Z0=s/R,I=U*Math.cos(Z0*Math.PI/2),R0=F*Math.sin(Z0*Math.PI/2)+N;for(let G0=0,I0=h.length;G0<I0;G0++){let Y0=p(h[G0],l[G0],R0);$0(Y0.x,Y0.y,-I)}for(let G0=0,I0=B.length;G0<I0;G0++){let Y0=B[G0];D0=E0[G0];for(let p0=0,L0=Y0.length;p0<L0;p0++){let A0=p(Y0[p0],D0[p0],R0);$0(A0.x,A0.y,-I)}}}let d0=F+N;for(let s=0;s<n;s++){let Z0=V?p(z[s],f0[s],d0):z[s];if(!O)$0(Z0.x,Z0.y,0);else k.copy(C.normals[0]).multiplyScalar(Z0.x),A.copy(C.binormals[0]).multiplyScalar(Z0.y),L.copy(M[0]).add(k).add(A),$0(L.x,L.y,L.z)}for(let s=1;s<=q;s++)for(let Z0=0;Z0<n;Z0++){let I=V?p(z[Z0],f0[Z0],d0):z[Z0];if(!O)$0(I.x,I.y,G/q*s);else k.copy(C.normals[s]).multiplyScalar(I.x),A.copy(C.binormals[s]).multiplyScalar(I.y),L.copy(M[s]).add(k).add(A),$0(L.x,L.y,L.z)}for(let s=R-1;s>=0;s--){let Z0=s/R,I=U*Math.cos(Z0*Math.PI/2),R0=F*Math.sin(Z0*Math.PI/2)+N;for(let G0=0,I0=h.length;G0<I0;G0++){let Y0=p(h[G0],l[G0],R0);$0(Y0.x,Y0.y,G+I)}for(let G0=0,I0=B.length;G0<I0;G0++){let Y0=B[G0];D0=E0[G0];for(let p0=0,L0=Y0.length;p0<L0;p0++){let A0=p(Y0[p0],D0[p0],R0);if(!O)$0(A0.x,A0.y,G+I);else $0(A0.x,A0.y+M[q-1].y,M[q-1].x+I)}}}o(),X0();function o(){let s=$.length/3;if(V){let Z0=0,I=n*Z0;for(let R0=0;R0<m;R0++){let G0=x[R0];d(G0[2]+I,G0[1]+I,G0[0]+I)}Z0=q+R*2,I=n*Z0;for(let R0=0;R0<m;R0++){let G0=x[R0];d(G0[0]+I,G0[1]+I,G0[2]+I)}}else{for(let Z0=0;Z0<m;Z0++){let I=x[Z0];d(I[2],I[1],I[0])}for(let Z0=0;Z0<m;Z0++){let I=x[Z0];d(I[0]+n*q,I[1]+n*q,I[2]+n*q)}}Q.addGroup(s,$.length/3-s,0)}function X0(){let s=$.length/3,Z0=0;c(h,Z0),Z0+=h.length;for(let I=0,R0=B.length;I<R0;I++){let G0=B[I];c(G0,Z0),Z0+=G0.length}Q.addGroup(s,$.length/3-s,1)}function c(s,Z0){let I=s.length;while(--I>=0){let R0=I,G0=I-1;if(G0<0)G0=s.length-1;for(let I0=0,Y0=q+R*2;I0<Y0;I0++){let p0=n*I0,L0=n*(I0+1),A0=Z0+R0+p0,T=Z0+G0+p0,_=Z0+G0+L0,b=Z0+R0+L0;K0(A0,T,_,b)}}}function $0(s,Z0,I){X.push(s),X.push(Z0),X.push(I)}function d(s,Z0,I){W0(s),W0(Z0),W0(I);let R0=$.length/3,G0=D.generateTopUV(Q,$,R0-3,R0-2,R0-1);w0(G0[0]),w0(G0[1]),w0(G0[2])}function K0(s,Z0,I,R0){W0(s),W0(Z0),W0(R0),W0(Z0),W0(I),W0(R0);let G0=$.length/3,I0=D.generateSideWallUV(Q,$,G0-6,G0-3,G0-2,G0-1);w0(I0[0]),w0(I0[1]),w0(I0[3]),w0(I0[1]),w0(I0[2]),w0(I0[3])}function W0(s){$.push(X[s*3+0]),$.push(X[s*3+1]),$.push(X[s*3+2])}function w0(s){W.push(s.x),W.push(s.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Z=this.parameters.shapes,Q=this.parameters.options;return wH(Z,Q,J)}static fromJSON(J,Z){let Q=[];for(let W=0,Y=J.shapes.length;W<Y;W++){let K=Z[J.shapes[W]];Q.push(K)}let $=J.options.extrudePath;if($!==void 0)J.options.extrudePath=new nJ[$.type]().fromJSON($);return new u9(Q,J.options)}}var AH={generateTopUV:function(J,Z,Q,$,W){let Y=Z[Q*3],K=Z[Q*3+1],X=Z[$*3],H=Z[$*3+1],q=Z[W*3],G=Z[W*3+1];return[new t(Y,K),new t(X,H),new t(q,G)]},generateSideWallUV:function(J,Z,Q,$,W,Y){let K=Z[Q*3],X=Z[Q*3+1],H=Z[Q*3+2],q=Z[$*3],G=Z[$*3+1],V=Z[$*3+2],U=Z[W*3],F=Z[W*3+1],N=Z[W*3+2],R=Z[Y*3],E=Z[Y*3+1],D=Z[Y*3+2];if(Math.abs(X-G)<Math.abs(K-q))return[new t(K,1-H),new t(q,1-V),new t(U,1-N),new t(R,1-D)];else return[new t(X,1-H),new t(G,1-V),new t(F,1-N),new t(E,1-D)]}};function wH(J,Z,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,W=J.length;$<W;$++){let Y=J[$];Q.shapes.push(Y.uuid)}else Q.shapes.push(J.uuid);if(Q.options=Object.assign({},Z),Z.extrudePath!==void 0)Q.options.extrudePath=Z.extrudePath.toJSON();return Q}class N8 extends V8{constructor(J=1,Z=32,Q=16,$=0,W=Math.PI*2,Y=0,K=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Z,heightSegments:Q,phiStart:$,phiLength:W,thetaStart:Y,thetaLength:K},Z=Math.max(3,Math.floor(Z)),Q=Math.max(2,Math.floor(Q));let X=Math.min(Y+K,Math.PI),H=0,q=[],G=new w,V=new w,U=[],F=[],N=[],R=[];for(let E=0;E<=Q;E++){let D=[],M=E/Q,O=0;if(E===0&&Y===0)O=0.5/Z;else if(E===Q&&X===Math.PI)O=-0.5/Z;for(let C=0;C<=Z;C++){let A=C/Z;G.x=-J*Math.cos($+A*W)*Math.sin(Y+M*K),G.y=J*Math.cos(Y+M*K),G.z=J*Math.sin($+A*W)*Math.sin(Y+M*K),F.push(G.x,G.y,G.z),V.copy(G).normalize(),N.push(V.x,V.y,V.z),R.push(A+O,1-M),D.push(H++)}q.push(D)}for(let E=0;E<Q;E++)for(let D=0;D<Z;D++){let M=q[E][D+1],O=q[E][D],C=q[E+1][D],A=q[E+1][D+1];if(E!==0||Y>0)U.push(M,O,A);if(E!==Q-1||X<Math.PI)U.push(O,C,A)}this.setIndex(U),this.setAttribute("position",new e0(F,3)),this.setAttribute("normal",new e0(N,3)),this.setAttribute("uv",new e0(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new N8(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class P8 extends V8{constructor(J=1,Z=0.4,Q=12,$=48,W=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Z,radialSegments:Q,tubularSegments:$,arc:W},Q=Math.floor(Q),$=Math.floor($);let Y=[],K=[],X=[],H=[],q=new w,G=new w,V=new w;for(let U=0;U<=Q;U++)for(let F=0;F<=$;F++){let N=F/$*W,R=U/Q*Math.PI*2;G.x=(J+Z*Math.cos(R))*Math.cos(N),G.y=(J+Z*Math.cos(R))*Math.sin(N),G.z=Z*Math.sin(R),K.push(G.x,G.y,G.z),q.x=J*Math.cos(N),q.y=J*Math.sin(N),V.subVectors(G,q).normalize(),X.push(V.x,V.y,V.z),H.push(F/$),H.push(U/Q)}for(let U=1;U<=Q;U++)for(let F=1;F<=$;F++){let N=($+1)*U+F-1,R=($+1)*(U-1)+F-1,E=($+1)*(U-1)+F,D=($+1)*U+F;Y.push(N,R,D),Y.push(R,E,D)}this.setIndex(Y),this.setAttribute("position",new e0(K,3)),this.setAttribute("normal",new e0(X,3)),this.setAttribute("uv",new e0(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new P8(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class DZ extends _8{static get type(){return"RawShaderMaterial"}constructor(J){super(J);this.isRawShaderMaterial=!0}}class q8 extends f5{static get type(){return"MeshStandardMaterial"}constructor(J){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new P0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new P0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new z5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}function v7(J,Z,Q){if(!J||!Q&&J.constructor===Z)return J;if(typeof Z.BYTES_PER_ELEMENT==="number")return new Z(J);return Array.prototype.slice.call(J)}function IH(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class m9{constructor(J,Z,Q,$){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=$!==void 0?$:new Z.constructor(Q),this.sampleValues=Z,this.valueSize=Q,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Z=this.parameterPositions,Q=this._cachedIndex,$=Z[Q],W=Z[Q-1];Q:{J:{let Y;Z:{$:if(!(J<$)){for(let K=Q+2;;){if($===void 0){if(J<W)break $;return Q=Z.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}if(Q===K)break;if(W=$,$=Z[++Q],J<$)break J}Y=Z.length;break Z}if(!(J>=W)){let K=Z[1];if(J<K)Q=2,W=K;for(let X=Q-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Q===X)break;if($=W,W=Z[--Q-1],J>=W)break J}Y=Q,Q=0;break Z}break Q}while(Q<Y){let K=Q+Y>>>1;if(J<Z[K])Y=K;else Q=K+1}if($=Z[Q],W=Z[Q-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===void 0)return Q=Z.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}this._cachedIndex=Q,this.intervalChanged_(Q,W,$)}return this.interpolate_(Q,W,J,$)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Z=this.resultBuffer,Q=this.sampleValues,$=this.valueSize,W=J*$;for(let Y=0;Y!==$;++Y)Z[Y]=Q[W+Y];return Z}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class i$ extends m9{constructor(J,Z,Q,$){super(J,Z,Q,$);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Z,Q){let $=this.parameterPositions,W=J-2,Y=J+1,K=$[W],X=$[Y];if(K===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,K=2*Z-Q;break;case 2402:W=$.length-2,K=Z+$[W]-$[W+1];break;default:W=J,K=Q}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:Y=J,X=2*Q-Z;break;case 2402:Y=1,X=Q+$[1]-$[0];break;default:Y=J-1,X=Z}let H=(Q-Z)*0.5,q=this.valueSize;this._weightPrev=H/(Z-K),this._weightNext=H/(X-Q),this._offsetPrev=W*q,this._offsetNext=Y*q}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,K=this.valueSize,X=J*K,H=X-K,q=this._offsetPrev,G=this._offsetNext,V=this._weightPrev,U=this._weightNext,F=(Q-Z)/($-Z),N=F*F,R=N*F,E=-V*R+2*V*N-V*F,D=(1+V)*R+(-1.5-2*V)*N+(-0.5+V)*F+1,M=(-1-U)*R+(1.5+U)*N+0.5*F,O=U*R-U*N;for(let C=0;C!==K;++C)W[C]=E*Y[q+C]+D*Y[H+C]+M*Y[X+C]+O*Y[G+C];return W}}class o$ extends m9{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,K=this.valueSize,X=J*K,H=X-K,q=(Q-Z)/($-Z),G=1-q;for(let V=0;V!==K;++V)W[V]=Y[H+V]*G+Y[X+V]*q;return W}}class a$ extends m9{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J){return this.copySampleValue_(J-1)}}class B5{constructor(J,Z,Q,$){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Z===void 0||Z.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=v7(Z,this.TimeBufferType),this.values=v7(Q,this.ValueBufferType),this.setInterpolation($||this.DefaultInterpolation)}static toJSON(J){let Z=J.constructor,Q;if(Z.toJSON!==this.toJSON)Q=Z.toJSON(J);else{Q={name:J.name,times:v7(J.times,Array),values:v7(J.values,Array)};let $=J.getInterpolation();if($!==J.DefaultInterpolation)Q.interpolation=$}return Q.type=J.ValueTypeName,Q}InterpolantFactoryMethodDiscrete(J){return new a$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new o$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new i$(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Z;switch(J){case 2300:Z=this.InterpolantFactoryMethodDiscrete;break;case 2301:Z=this.InterpolantFactoryMethodLinear;break;case 2302:Z=this.InterpolantFactoryMethodSmooth;break}if(Z===void 0){let Q="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Q);return console.warn("THREE.KeyframeTrack:",Q),this}return this.createInterpolant=Z,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Z=this.times;for(let Q=0,$=Z.length;Q!==$;++Q)Z[Q]+=J}return this}scale(J){if(J!==1){let Z=this.times;for(let Q=0,$=Z.length;Q!==$;++Q)Z[Q]*=J}return this}trim(J,Z){let Q=this.times,$=Q.length,W=0,Y=$-1;while(W!==$&&Q[W]<J)++W;while(Y!==-1&&Q[Y]>Z)--Y;if(++Y,W!==0||Y!==$){if(W>=Y)Y=Math.max(Y,1),W=Y-1;let K=this.getValueSize();this.times=Q.slice(W,Y),this.values=this.values.slice(W*K,Y*K)}return this}validate(){let J=!0,Z=this.getValueSize();if(Z-Math.floor(Z)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let Q=this.times,$=this.values,W=Q.length;if(W===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let Y=null;for(let K=0;K!==W;K++){let X=Q[K];if(typeof X==="number"&&isNaN(X)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,K,X),J=!1;break}if(Y!==null&&Y>X){console.error("THREE.KeyframeTrack: Out of order keys.",this,K,X,Y),J=!1;break}Y=X}if($!==void 0){if(IH($))for(let K=0,X=$.length;K!==X;++K){let H=$[K];if(isNaN(H)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,K,H),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Z=this.values.slice(),Q=this.getValueSize(),$=this.getInterpolation()===2302,W=J.length-1,Y=1;for(let K=1;K<W;++K){let X=!1,H=J[K],q=J[K+1];if(H!==q&&(K!==1||H!==J[0]))if(!$){let G=K*Q,V=G-Q,U=G+Q;for(let F=0;F!==Q;++F){let N=Z[G+F];if(N!==Z[V+F]||N!==Z[U+F]){X=!0;break}}}else X=!0;if(X){if(K!==Y){J[Y]=J[K];let G=K*Q,V=Y*Q;for(let U=0;U!==Q;++U)Z[V+U]=Z[G+U]}++Y}}if(W>0){J[Y]=J[W];for(let K=W*Q,X=Y*Q,H=0;H!==Q;++H)Z[X+H]=Z[K+H];++Y}if(Y!==J.length)this.times=J.slice(0,Y),this.values=Z.slice(0,Y*Q);else this.times=J,this.values=Z;return this}clone(){let J=this.times.slice(),Z=this.values.slice(),$=new this.constructor(this.name,J,Z);return $.createInterpolant=this.createInterpolant,$}}B5.prototype.TimeBufferType=Float32Array;B5.prototype.ValueBufferType=Float32Array;B5.prototype.DefaultInterpolation=2301;class e6 extends B5{constructor(J,Z,Q){super(J,Z,Q)}}e6.prototype.ValueTypeName="bool";e6.prototype.ValueBufferType=Array;e6.prototype.DefaultInterpolation=2300;e6.prototype.InterpolantFactoryMethodLinear=void 0;e6.prototype.InterpolantFactoryMethodSmooth=void 0;class r$ extends B5{}r$.prototype.ValueTypeName="color";class t$ extends B5{}t$.prototype.ValueTypeName="number";class e$ extends m9{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,K=this.valueSize,X=(Q-Z)/($-Z),H=J*K;for(let q=H+K;H!==q;H+=4)O6.slerpFlat(W,0,Y,H-K,Y,H,X);return W}}class NZ extends B5{InterpolantFactoryMethodLinear(J){return new e$(this.times,this.values,this.getValueSize(),J)}}NZ.prototype.ValueTypeName="quaternion";NZ.prototype.InterpolantFactoryMethodSmooth=void 0;class J9 extends B5{constructor(J,Z,Q){super(J,Z,Q)}}J9.prototype.ValueTypeName="string";J9.prototype.ValueBufferType=Array;J9.prototype.DefaultInterpolation=2300;J9.prototype.InterpolantFactoryMethodLinear=void 0;J9.prototype.InterpolantFactoryMethodSmooth=void 0;class JW extends B5{}JW.prototype.ValueTypeName="vector";class ZW{constructor(J,Z,Q){let $=this,W=!1,Y=0,K=0,X=void 0,H=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Z,this.onError=Q,this.itemStart=function(q){if(K++,W===!1){if($.onStart!==void 0)$.onStart(q,Y,K)}W=!0},this.itemEnd=function(q){if(Y++,$.onProgress!==void 0)$.onProgress(q,Y,K);if(Y===K){if(W=!1,$.onLoad!==void 0)$.onLoad()}},this.itemError=function(q){if($.onError!==void 0)$.onError(q)},this.resolveURL=function(q){if(X)return X(q);return q},this.setURLModifier=function(q){return X=q,this},this.addHandler=function(q,G){return H.push(q,G),this},this.removeHandler=function(q){let G=H.indexOf(q);if(G!==-1)H.splice(G,2);return this},this.getHandler=function(q){for(let G=0,V=H.length;G<V;G+=2){let U=H[G],F=H[G+1];if(U.global)U.lastIndex=0;if(U.test(q))return F}return null}}}var TH=new ZW;class QW{constructor(J){this.manager=J!==void 0?J:TH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Z){let Q=this;return new Promise(function($,W){Q.load(J,$,Z,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}QW.DEFAULT_MATERIAL_NAME="__DEFAULT";class a7 extends D8{constructor(J,Z=1){super();this.isLight=!0,this.type="Light",this.color=new P0(J),this.intensity=Z}dispose(){}copy(J,Z){return super.copy(J,Z),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Z=super.toJSON(J);if(Z.object.color=this.color.getHex(),Z.object.intensity=this.intensity,this.groundColor!==void 0)Z.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Z.object.distance=this.distance;if(this.angle!==void 0)Z.object.angle=this.angle;if(this.decay!==void 0)Z.object.decay=this.decay;if(this.penumbra!==void 0)Z.object.penumbra=this.penumbra;if(this.shadow!==void 0)Z.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Z.object.target=this.target.uuid;return Z}}class OZ extends a7{constructor(J,Z,Q){super(J,Q);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(D8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new P0(Z)}copy(J,Z){return super.copy(J,Z),this.groundColor.copy(J.groundColor),this}}var mJ=new Y8,tQ=new w,eQ=new w;class RZ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new t(512,512),this.map=null,this.mapPass=null,this.matrix=new Y8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new l7,this._frameExtents=new t(1,1),this._viewportCount=1,this._viewports=[new H8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Z=this.camera,Q=this.matrix;tQ.setFromMatrixPosition(J.matrixWorld),Z.position.copy(tQ),eQ.setFromMatrixPosition(J.target.matrixWorld),Z.lookAt(eQ),Z.updateMatrixWorld(),mJ.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mJ),Q.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),Q.multiply(mJ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var J$=new Y8,_9=new w,lJ=new w;class $W extends RZ{constructor(){super(new d8(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new t(4,2),this._viewportCount=6,this._viewports=[new H8(2,1,1,1),new H8(0,1,1,1),new H8(3,1,1,1),new H8(1,1,1,1),new H8(3,0,1,1),new H8(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(J,Z=0){let Q=this.camera,$=this.matrix,W=J.distance||Q.far;if(W!==Q.far)Q.far=W,Q.updateProjectionMatrix();_9.setFromMatrixPosition(J.matrixWorld),Q.position.copy(_9),lJ.copy(Q.position),lJ.add(this._cubeDirections[Z]),Q.up.copy(this._cubeUps[Z]),Q.lookAt(lJ),Q.updateMatrixWorld(),$.makeTranslation(-_9.x,-_9.y,-_9.z),J$.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(J$)}}class h5 extends a7{constructor(J,Z,Q=0,$=2){super(J,Z);this.isPointLight=!0,this.type="PointLight",this.distance=Q,this.decay=$,this.shadow=new $W}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Z){return super.copy(J,Z),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class WW extends RZ{constructor(){super(new h9(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class MZ extends a7{constructor(J,Z){super(J,Z);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(D8.DEFAULT_UP),this.updateMatrix(),this.target=new D8,this.shadow=new WW}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class l9{constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Z$(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Z=Z$();J=(Z-this.oldTime)/1000,this.oldTime=Z,this.elapsedTime+=J}return J}}function Z$(){return performance.now()}var zZ="\\[\\]\\.:\\/",SH=new RegExp("["+zZ+"]","g"),BZ="[^"+zZ+"]",vH="[^"+zZ.replace("\\.","")+"]",jH=/((?:WC+[\/:])*)/.source.replace("WC",BZ),fH=/(WCOD+)?/.source.replace("WCOD",vH),yH=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",BZ),xH=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",BZ),hH=new RegExp("^"+jH+fH+yH+xH+"$"),bH=["material","materials","bones","map"];class YW{constructor(J,Z,Q){let $=Q||X8.parseTrackName(Z);this._targetGroup=J,this._bindings=J.subscribe_(Z,$)}getValue(J,Z){this.bind();let Q=this._targetGroup.nCachedObjects_,$=this._bindings[Q];if($!==void 0)$.getValue(J,Z)}setValue(J,Z){let Q=this._bindings;for(let $=this._targetGroup.nCachedObjects_,W=Q.length;$!==W;++$)Q[$].setValue(J,Z)}bind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,Q=J.length;Z!==Q;++Z)J[Z].bind()}unbind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,Q=J.length;Z!==Q;++Z)J[Z].unbind()}}class X8{constructor(J,Z,Q){this.path=Z,this.parsedPath=Q||X8.parseTrackName(Z),this.node=X8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Z,Q){if(!(J&&J.isAnimationObjectGroup))return new X8(J,Z,Q);else return new X8.Composite(J,Z,Q)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(SH,"")}static parseTrackName(J){let Z=hH.exec(J);if(Z===null)throw Error("PropertyBinding: Cannot parse trackName: "+J);let Q={nodeName:Z[2],objectName:Z[3],objectIndex:Z[4],propertyName:Z[5],propertyIndex:Z[6]},$=Q.nodeName&&Q.nodeName.lastIndexOf(".");if($!==void 0&&$!==-1){let W=Q.nodeName.substring($+1);if(bH.indexOf(W)!==-1)Q.nodeName=Q.nodeName.substring(0,$),Q.objectName=W}if(Q.propertyName===null||Q.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+J);return Q}static findNode(J,Z){if(Z===void 0||Z===""||Z==="."||Z===-1||Z===J.name||Z===J.uuid)return J;if(J.skeleton){let Q=J.skeleton.getBoneByName(Z);if(Q!==void 0)return Q}if(J.children){let Q=function(W){for(let Y=0;Y<W.length;Y++){let K=W[Y];if(K.name===Z||K.uuid===Z)return K;let X=Q(K.children);if(X)return X}return null},$=Q(J.children);if($)return $}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Z){J[Z]=this.targetObject[this.propertyName]}_getValue_array(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)J[Z++]=Q[$]}_getValue_arrayElement(J,Z){J[Z]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Z){this.resolvedProperty.toArray(J,Z)}_setValue_direct(J,Z){this.targetObject[this.propertyName]=J[Z]}_setValue_direct_setNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++]}_setValue_array_setNeedsUpdate(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z]}_setValue_arrayElement_setNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Z){this.resolvedProperty.fromArray(J,Z)}_setValue_fromArray_setNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Z){this.bind(),this.getValue(J,Z)}_setValue_unbound(J,Z){this.bind(),this.setValue(J,Z)}bind(){let J=this.node,Z=this.parsedPath,Q=Z.objectName,$=Z.propertyName,W=Z.propertyIndex;if(!J)J=X8.findNode(this.rootNode,Z.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Q){let H=Z.objectIndex;switch(Q){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let q=0;q<J.length;q++)if(J[q].name===H){H=q;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Q]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Q]}if(H!==void 0){if(J[H]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[H]}}let Y=J[$];if(Y===void 0){let H=Z.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+H+"."+$+" but it wasn't found.",J);return}let K=this.Versioning.None;if(this.targetObject=J,J.needsUpdate!==void 0)K=this.Versioning.NeedsUpdate;else if(J.matrixWorldNeedsUpdate!==void 0)K=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(W!==void 0){if($==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}X=this.BindingType.ArrayElement,this.resolvedProperty=Y,this.propertyIndex=W}else if(Y.fromArray!==void 0&&Y.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=Y;else if(Array.isArray(Y))X=this.BindingType.EntireArray,this.resolvedProperty=Y;else this.propertyName=$;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][K]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}X8.Composite=YW;X8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};X8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};X8.prototype.GetterByBindingType=[X8.prototype._getValue_direct,X8.prototype._getValue_array,X8.prototype._getValue_arrayElement,X8.prototype._getValue_toArray];X8.prototype.SetterByBindingTypeAndVersioning=[[X8.prototype._setValue_direct,X8.prototype._setValue_direct_setNeedsUpdate,X8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[X8.prototype._setValue_array,X8.prototype._setValue_array_setNeedsUpdate,X8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[X8.prototype._setValue_arrayElement,X8.prototype._setValue_arrayElement_setNeedsUpdate,X8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[X8.prototype._setValue_fromArray,X8.prototype._setValue_fromArray_setNeedsUpdate,X8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tq=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";var r7={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class $5{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var pH=new h9(-1,1,1,-1,0,1);class KW extends V8{constructor(){super();this.setAttribute("position",new e0([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new e0([0,2,0,0,2,0],2))}}var gH=new KW;class z6{constructor(J){this._mesh=new U0(gH,J)}dispose(){this._mesh.geometry.dispose()}render(J){J.render(this._mesh,pH)}get material(){return this._mesh.material}set material(J){this._mesh.material=J}}class d9 extends $5{constructor(J,Z){super();if(this.textureID=Z!==void 0?Z:"tDiffuse",J instanceof _8)this.uniforms=J.uniforms,this.material=J;else if(J)this.uniforms=J6.clone(J.uniforms),this.material=new _8({name:J.name!==void 0?J.name:"unspecified",defines:Object.assign({},J.defines),uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader});this.fsQuad=new z6(this.material)}render(J,Z,Q){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=Q.texture;if(this.fsQuad.material=this.material,this.renderToScreen)J.setRenderTarget(null),this.fsQuad.render(J);else{if(J.setRenderTarget(Z),this.clear)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);this.fsQuad.render(J)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class t7 extends $5{constructor(J,Z){super();this.scene=J,this.camera=Z,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(J,Z,Q){let $=J.getContext(),W=J.state;W.buffers.color.setMask(!1),W.buffers.depth.setMask(!1),W.buffers.color.setLocked(!0),W.buffers.depth.setLocked(!0);let Y,K;if(this.inverse)Y=0,K=1;else Y=1,K=0;if(W.buffers.stencil.setTest(!0),W.buffers.stencil.setOp($.REPLACE,$.REPLACE,$.REPLACE),W.buffers.stencil.setFunc($.ALWAYS,Y,4294967295),W.buffers.stencil.setClear(K),W.buffers.stencil.setLocked(!0),J.setRenderTarget(Q),this.clear)J.clear();if(J.render(this.scene,this.camera),J.setRenderTarget(Z),this.clear)J.clear();J.render(this.scene,this.camera),W.buffers.color.setLocked(!1),W.buffers.depth.setLocked(!1),W.buffers.color.setMask(!0),W.buffers.depth.setMask(!0),W.buffers.stencil.setLocked(!1),W.buffers.stencil.setFunc($.EQUAL,1,4294967295),W.buffers.stencil.setOp($.KEEP,$.KEEP,$.KEEP),W.buffers.stencil.setLocked(!0)}}class _Z extends $5{constructor(){super();this.needsSwap=!1}render(J){J.state.buffers.stencil.setLocked(!1),J.state.buffers.stencil.setTest(!1)}}class LZ{constructor(J,Z){if(this.renderer=J,this._pixelRatio=J.getPixelRatio(),Z===void 0){let Q=J.getSize(new t);this._width=Q.width,this._height=Q.height,Z=new h8(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:r5}),Z.texture.name="EffectComposer.rt1"}else this._width=Z.width,this._height=Z.height;this.renderTarget1=Z,this.renderTarget2=Z.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new d9(r7),this.copyPass.material.blending=$$,this.clock=new l9}swapBuffers(){let J=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=J}addPass(J){this.passes.push(J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(J,Z){this.passes.splice(Z,0,J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(J){let Z=this.passes.indexOf(J);if(Z!==-1)this.passes.splice(Z,1)}isLastEnabledPass(J){for(let Z=J+1;Z<this.passes.length;Z++)if(this.passes[Z].enabled)return!1;return!0}render(J){if(J===void 0)J=this.clock.getDelta();let Z=this.renderer.getRenderTarget(),Q=!1;for(let $=0,W=this.passes.length;$<W;$++){let Y=this.passes[$];if(Y.enabled===!1)continue;if(Y.renderToScreen=this.renderToScreen&&this.isLastEnabledPass($),Y.render(this.renderer,this.writeBuffer,this.readBuffer,J,Q),Y.needsSwap){if(Q){let K=this.renderer.getContext(),X=this.renderer.state.buffers.stencil;X.setFunc(K.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,J),X.setFunc(K.EQUAL,1,4294967295)}this.swapBuffers()}if(t7!==void 0){if(Y instanceof t7)Q=!0;else if(Y instanceof _Z)Q=!1}}this.renderer.setRenderTarget(Z)}reset(J){if(J===void 0){let Z=this.renderer.getSize(new t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=Z.width,this._height=Z.height,J=this.renderTarget1.clone(),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=J,this.renderTarget2=J.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(J,Z){this._width=J,this._height=Z;let Q=this._width*this._pixelRatio,$=this._height*this._pixelRatio;this.renderTarget1.setSize(Q,$),this.renderTarget2.setSize(Q,$);for(let W=0;W<this.passes.length;W++)this.passes[W].setSize(Q,$)}setPixelRatio(J){this._pixelRatio=J,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class CZ extends $5{constructor(J,Z,Q=null,$=null,W=null){super();this.scene=J,this.camera=Z,this.overrideMaterial=Q,this.clearColor=$,this.clearAlpha=W,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new P0}render(J,Z,Q){let $=J.autoClear;J.autoClear=!1;let W,Y;if(this.overrideMaterial!==null)Y=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)J.getClearColor(this._oldClearColor),J.setClearColor(this.clearColor,J.getClearAlpha());if(this.clearAlpha!==null)W=J.getClearAlpha(),J.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)J.clearDepth();if(J.setRenderTarget(this.renderToScreen?null:Q),this.clear===!0)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);if(J.render(this.scene,this.camera),this.clearColor!==null)J.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)J.setClearAlpha(W);if(this.overrideMaterial!==null)this.scene.overrideMaterial=Y;J.autoClear=$}}var XW={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new P0(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class B6 extends $5{constructor(J,Z,Q,$){super();this.strength=Z!==void 0?Z:1,this.radius=Q,this.threshold=$,this.resolution=J!==void 0?new t(J.x,J.y):new t(256,256),this.clearColor=new P0(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let W=Math.round(this.resolution.x/2),Y=Math.round(this.resolution.y/2);this.renderTargetBright=new h8(W,Y,{type:r5}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let G=0;G<this.nMips;G++){let V=new h8(W,Y,{type:r5});V.texture.name="UnrealBloomPass.h"+G,V.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(V);let U=new h8(W,Y,{type:r5});U.texture.name="UnrealBloomPass.v"+G,U.texture.generateMipmaps=!1,this.renderTargetsVertical.push(U),W=Math.round(W/2),Y=Math.round(Y/2)}let K=XW;this.highPassUniforms=J6.clone(K.uniforms),this.highPassUniforms.luminosityThreshold.value=$,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new _8({uniforms:this.highPassUniforms,vertexShader:K.vertexShader,fragmentShader:K.fragmentShader}),this.separableBlurMaterials=[];let X=[3,5,7,9,11];W=Math.round(this.resolution.x/2),Y=Math.round(this.resolution.y/2);for(let G=0;G<this.nMips;G++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(X[G])),this.separableBlurMaterials[G].uniforms.invSize.value=new t(1/W,1/Y),W=Math.round(W/2),Y=Math.round(Y/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=Z,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let H=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=H,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let q=r7;this.copyUniforms=J6.clone(q.uniforms),this.blendMaterial=new _8({uniforms:this.copyUniforms,vertexShader:q.vertexShader,fragmentShader:q.fragmentShader,blending:j5,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new P0,this.oldClearAlpha=1,this.basic=new a8,this.fsQuad=new z6(null)}dispose(){for(let J=0;J<this.renderTargetsHorizontal.length;J++)this.renderTargetsHorizontal[J].dispose();for(let J=0;J<this.renderTargetsVertical.length;J++)this.renderTargetsVertical[J].dispose();this.renderTargetBright.dispose();for(let J=0;J<this.separableBlurMaterials.length;J++)this.separableBlurMaterials[J].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(J,Z){let Q=Math.round(J/2),$=Math.round(Z/2);this.renderTargetBright.setSize(Q,$);for(let W=0;W<this.nMips;W++)this.renderTargetsHorizontal[W].setSize(Q,$),this.renderTargetsVertical[W].setSize(Q,$),this.separableBlurMaterials[W].uniforms.invSize.value=new t(1/Q,1/$),Q=Math.round(Q/2),$=Math.round($/2)}render(J,Z,Q,$,W){J.getClearColor(this._oldClearColor),this.oldClearAlpha=J.getClearAlpha();let Y=J.autoClear;if(J.autoClear=!1,J.setClearColor(this.clearColor,0),W)J.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this.fsQuad.material=this.basic,this.basic.map=Q.texture,J.setRenderTarget(null),J.clear(),this.fsQuad.render(J);this.highPassUniforms.tDiffuse.value=Q.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,J.setRenderTarget(this.renderTargetBright),J.clear(),this.fsQuad.render(J);let K=this.renderTargetBright;for(let X=0;X<this.nMips;X++)this.fsQuad.material=this.separableBlurMaterials[X],this.separableBlurMaterials[X].uniforms.colorTexture.value=K.texture,this.separableBlurMaterials[X].uniforms.direction.value=B6.BlurDirectionX,J.setRenderTarget(this.renderTargetsHorizontal[X]),J.clear(),this.fsQuad.render(J),this.separableBlurMaterials[X].uniforms.colorTexture.value=this.renderTargetsHorizontal[X].texture,this.separableBlurMaterials[X].uniforms.direction.value=B6.BlurDirectionY,J.setRenderTarget(this.renderTargetsVertical[X]),J.clear(),this.fsQuad.render(J),K=this.renderTargetsVertical[X];if(this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,J.setRenderTarget(this.renderTargetsHorizontal[0]),J.clear(),this.fsQuad.render(J),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,W)J.state.buffers.stencil.setTest(!0);if(this.renderToScreen)J.setRenderTarget(null),this.fsQuad.render(J);else J.setRenderTarget(Q),this.fsQuad.render(J);J.setClearColor(this._oldClearColor,this.oldClearAlpha),J.autoClear=Y}getSeperableBlurMaterial(J){let Z=[];for(let Q=0;Q<J;Q++)Z.push(0.39894*Math.exp(-0.5*Q*Q/(J*J))/J);return new _8({defines:{KERNEL_RADIUS:J},uniforms:{colorTexture:{value:null},invSize:{value:new t(0.5,0.5)},direction:{value:new t(0.5,0.5)},gaussianCoefficients:{value:Z}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(J){return new _8({defines:{NUM_MIPS:J},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}B6.BlurDirectionX=new t(1,0);B6.BlurDirectionY=new t(0,1);var HW={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class kZ extends $5{constructor(){super();let J=HW;this.uniforms=J6.clone(J.uniforms),this.material=new DZ({name:J.name,uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader}),this.fsQuad=new z6(this.material),this._outputColorSpace=null,this._toneMapping=null}render(J,Z,Q){if(this.uniforms.tDiffuse.value=Q.texture,this.uniforms.toneMappingExposure.value=J.toneMappingExposure,this._outputColorSpace!==J.outputColorSpace||this._toneMapping!==J.toneMapping){if(this._outputColorSpace=J.outputColorSpace,this._toneMapping=J.toneMapping,this.material.defines={},t0.getTransfer(this._outputColorSpace)===V$)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===W$)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===Y$)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===K$)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===g7)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===X$)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===H$)this.material.defines.NEUTRAL_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)J.setRenderTarget(null),this.fsQuad.render(J);else{if(J.setRenderTarget(Z),this.clear)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);this.fsQuad.render(J)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class PZ extends b9{constructor(){super();let J=new b8;J.deleteAttribute("uv");let Z=new q8({side:p7}),Q=new q8,$=new h5(16777215,900,28,2);$.position.set(0.418,16.199,0.3),this.add($);let W=new U0(J,Z);W.position.set(-0.757,13.219,0.717),W.scale.set(31.713,28.305,28.591),this.add(W);let Y=new U0(J,Q);Y.position.set(-10.906,2.009,1.846),Y.rotation.set(0,-0.195,0),Y.scale.set(2.328,7.905,4.651),this.add(Y);let K=new U0(J,Q);K.position.set(-5.607,-0.754,-0.758),K.rotation.set(0,0.994,0),K.scale.set(1.97,1.534,3.955),this.add(K);let X=new U0(J,Q);X.position.set(6.167,0.857,7.803),X.rotation.set(0,0.561,0),X.scale.set(3.927,6.285,3.687),this.add(X);let H=new U0(J,Q);H.position.set(-2.017,0.018,6.124),H.rotation.set(0,0.333,0),H.scale.set(2.002,4.566,2.064),this.add(H);let q=new U0(J,Q);q.position.set(2.291,-0.756,-2.621),q.rotation.set(0,-0.286,0),q.scale.set(1.546,1.552,1.496),this.add(q);let G=new U0(J,Q);G.position.set(-2.193,-0.369,-5.547),G.rotation.set(0,0.516,0),G.scale.set(3.875,3.487,2.986),this.add(G);let V=new U0(J,Q9(50));V.position.set(-16.116,14.37,8.208),V.scale.set(0.1,2.428,2.739),this.add(V);let U=new U0(J,Q9(50));U.position.set(-16.109,18.021,-8.207),U.scale.set(0.1,2.425,2.751),this.add(U);let F=new U0(J,Q9(17));F.position.set(14.904,12.198,-1.832),F.scale.set(0.15,4.265,6.331),this.add(F);let N=new U0(J,Q9(43));N.position.set(-0.462,8.89,14.52),N.scale.set(4.38,5.441,0.088),this.add(N);let R=new U0(J,Q9(20));R.position.set(3.235,11.486,-12.541),R.scale.set(2.5,2,0.1),this.add(R);let E=new U0(J,Q9(100));E.position.set(0,20,0),E.scale.set(1,0.1,1),this.add(E)}dispose(){let J=new Set;this.traverse((Z)=>{if(Z.isMesh)J.add(Z.geometry),J.add(Z.material)});for(let Z of J)Z.dispose()}}function Q9(J){let Z=new a8;return Z.color.setScalar(J),Z}function AZ(J,Z=!1){let Q=J[0].index!==null,$=new Set(Object.keys(J[0].attributes)),W=new Set(Object.keys(J[0].morphAttributes)),Y={},K={},X=J[0].morphTargetsRelative,H=new V8,q=0;for(let G=0;G<J.length;++G){let V=J[G],U=0;if(Q!==(V.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let F in V.attributes){if(!$.has(F))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+F+'" attribute exists among all geometries, or in none of them.'),null;if(Y[F]===void 0)Y[F]=[];Y[F].push(V.attributes[F]),U++}if(U!==$.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(X!==V.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let F in V.morphAttributes){if(!W.has(F))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(K[F]===void 0)K[F]=[];K[F].push(V.morphAttributes[F])}if(Z){let F;if(Q)F=V.index.count;else if(V.attributes.position!==void 0)F=V.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;H.addGroup(q,F,G),q+=F}}if(Q){let G=0,V=[];for(let U=0;U<J.length;++U){let F=J[U].index;for(let N=0;N<F.count;++N)V.push(F.getX(N)+G);G+=J[U].attributes.position.count}H.setIndex(V)}for(let G in Y){let V=qW(Y[G]);if(!V)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;H.setAttribute(G,V)}for(let G in K){let V=K[G][0].length;if(V===0)break;H.morphAttributes=H.morphAttributes||{},H.morphAttributes[G]=[];for(let U=0;U<V;++U){let F=[];for(let R=0;R<K[G].length;++R)F.push(K[G][R][U]);let N=qW(F);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;H.morphAttributes[G].push(N)}}return H}function qW(J){let Z,Q,$,W=-1,Y=0;for(let q=0;q<J.length;++q){let G=J[q];if(Z===void 0)Z=G.array.constructor;if(Z!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(Q===void 0)Q=G.itemSize;if(Q!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if($===void 0)$=G.normalized;if($!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(W===-1)W=G.gpuType;if(W!==G.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Y+=G.count*Q}let K=new Z(Y),X=new O8(K,Q,$),H=0;for(let q=0;q<J.length;++q){let G=J[q];if(G.isInterleavedBufferAttribute){let V=H/Q;for(let U=0,F=G.count;U<F;U++)for(let N=0;N<Q;N++){let R=G.getComponent(U,N);X.setComponent(U+V,N,R)}}else K.set(G.array,H);H+=G.count*Q}if(W!==void 0)X.gpuType=W;return X}var uH=(J,Z,Q)=>{let $=Math.min(1,Math.max(0,(Q-J)/(Z-J)));return $*$*(3-2*$)};function b5(J,Z){let Q=Math.hypot(J,Z),$=uH(48,95,Q);if($===0)return 0;return(Math.sin(J*0.035)*Math.cos(Z*0.03)*4+Math.sin(J*0.012+1.3)*Math.sin(Z*0.017+0.4)*8+Math.sin((J+Z)*0.08)*0.7+6)*$}function p5(J){let Z=J>>>0;return()=>{Z=Z+1831565813>>>0;let Q=Z;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}}function V5(J,Z,Q,{repeat:$,srgb:W=!0}={}){let Y=document.createElement("canvas");Y.width=J,Y.height=Z,Q(Y.getContext("2d"),J,Z);let K=new qZ(Y);if(W)K.colorSpace=G$;if(K.anisotropy=8,$)K.wrapS=K.wrapT=q$,K.repeat.set($,$);return K}var wZ="'Jua', 'Gowun Dodum', sans-serif";function c9(J,{color:Z="#fff",bg:Q="rgba(10,14,40,0.78)",accent:$="#ffd36b",scale:W=1}={}){let K=document.createElement("canvas").getContext("2d");K.font=`64px ${wZ}`;let H=Math.ceil(K.measureText(J).width)+72,q=112,G=V5(H,q,(N)=>{N.fillStyle=Q,N.strokeStyle=$,N.lineWidth=5,N.beginPath(),N.roundRect(4,4,H-8,q-8,(q-8)/2),N.fill(),N.stroke(),N.font=`64px ${wZ}`,N.fillStyle=Z,N.textAlign="center",N.textBaseline="middle",N.fillText(J,H/2,q/2+4)}),V=new R6({map:G,color:new P0(0.78,0.78,0.78),transparent:!0,depthWrite:!1,toneMapped:!1}),U=new r6(V),F=0.0078*W;return U.scale.set(H*F,q*F,1),U.renderOrder=10,U}function GW(J,Z="#5b3a22",Q="#ffe7b0"){return V5(512,128,($,W,Y)=>{let K=$.createLinearGradient(0,0,0,Y);K.addColorStop(0,Z),K.addColorStop(1,JJ(Z,-0.35)),$.fillStyle=K,$.fillRect(0,0,W,Y),$.strokeStyle="rgba(0,0,0,0.25)";for(let X=0;X<6;X++)$.beginPath(),$.moveTo(0,20+X*18),$.bezierCurveTo(W*0.3,14+X*18,W*0.6,28+X*18,W,18+X*18),$.stroke();$.strokeStyle="#e8c27a",$.lineWidth=6,$.strokeRect(6,6,W-12,Y-12),$.font=`58px ${wZ}`,$.textAlign="center",$.textBaseline="middle",$.fillStyle=Q,$.shadowColor="rgba(255,200,100,0.8)",$.shadowBlur=14,$.fillText(J,W/2,Y/2+4,W-40)})}function JJ(J,Z){let Q=new P0(J);return Q.offsetHSL(0,0,Z*0.5),"#"+Q.getHexString()}var e7;function _6(){if(e7)return e7;return e7=V5(64,64,(J)=>{let Z=J.createRadialGradient(32,32,0,32,32,32);Z.addColorStop(0,"rgba(255,255,255,1)"),Z.addColorStop(0.35,"rgba(255,255,255,0.8)"),Z.addColorStop(1,"rgba(255,255,255,0)"),J.fillStyle=Z,J.fillRect(0,0,64,64)},{srgb:!1}),e7}var v8=Math.PI*2,s9=Math.PI/180,Q6=(J,Z)=>new w(Math.cos(J*s9)*Z,0,Math.sin(J*s9)*Z),TZ=(J,Z,Q)=>{let $=Math.sin(J*12.9898+Z*78.233+Q*37.719)*43758.5453;return $-Math.floor($)},IZ=new Map;function q0(J,Z={}){let Q=J+JSON.stringify(Z,($,W)=>W&&W.isTexture?W.uuid:W);if(!IZ.has(Q))IZ.set(Q,new q8({color:J,roughness:0.85,...Z}));return IZ.get(Q)}var G8={};function mH(){G8.plank=V5(256,256,(J,Z,Q)=>{J.fillStyle="#e8e2d8",J.fillRect(0,0,Z,Q);let $=p5(3);for(let W=0;W<8;W++){let Y=200+Math.floor($()*40);J.fillStyle=`rgb(${Y},${Y-6},${Y-14})`,J.fillRect(W*32+1,0,30,Q),J.strokeStyle="rgba(80,50,30,0.18)";for(let K=0;K<4;K++){J.beginPath();let X=W*32+5+$()*22;J.moveTo(X,0),J.bezierCurveTo(X+4,Q*0.3,X-4,Q*0.6,X+2,Q),J.stroke()}J.fillStyle="rgba(40,25,10,0.55)",J.fillRect(W*32,0,2,Q)}}),G8.brick=V5(256,256,(J,Z,Q)=>{J.fillStyle="#d8d0c8",J.fillRect(0,0,Z,Q);let $=p5(11);for(let W=0;W<8;W++)for(let Y=-1;Y<5;Y++){let K=Y*64+W%2*32,X=150+Math.floor($()*70);J.fillStyle=`rgb(${X},${X-8},${X-12})`,J.beginPath(),J.roundRect(K+3,W*32+3,58,26,6),J.fill()}}),G8.cobble=V5(512,512,(J,Z,Q)=>{J.fillStyle="#3d4152",J.fillRect(0,0,Z,Q);let $=p5(5);for(let W=0;W<12;W++){let Y=-$()*30;while(Y<Z){let K=30+$()*26,X=105+Math.floor($()*50);J.fillStyle=`rgb(${X-10},${X-4},${X+12})`,J.beginPath(),J.roundRect(Y+3,W*42.6+3,K-6,36,12),J.fill(),Y+=K}}for(let W=0;W<160;W++){let Y=$()*Z,K=$()*Q,X=10+$()*46,H=J.createRadialGradient(Y,K,0,Y,K,X);H.addColorStop(0,`rgba(235,242,255,${0.55+$()*0.4})`),H.addColorStop(1,"rgba(235,242,255,0)"),J.fillStyle=H,J.fillRect(Y-X,K-X,X*2,X*2)}},{repeat:9}),G8.snowBump=V5(256,256,(J,Z,Q)=>{let $=J.createImageData(Z,Q),W=p5(9),Y=[];for(let X=0;X<289;X++)Y.push(W());let K=(X,H)=>Y[H%16*17+X%16];for(let X=0;X<Q;X++)for(let H=0;H<Z;H++){let q=H/Z*16,G=X/Q*16,V=Math.floor(q),U=Math.floor(G),F=q-V,N=G-U,R=F*F*(3-2*F),E=N*N*(3-2*N),D=(K(V,U)*(1-R)+K(V+1,U)*R)*(1-E)+(K(V,U+1)*(1-R)+K(V+1,U+1)*R)*E,M=Math.floor((D*0.8+W()*0.2)*255),O=(X*Z+H)*4;$.data[O]=$.data[O+1]=$.data[O+2]=M,$.data[O+3]=255}J.putImageData($,0,0)},{repeat:70,srgb:!1})}class i9{constructor(J=0.09){this.size=J,this.pos=[],this.base=[],this.phase=[],this.tmp=new P0}add(J,Z){this.pos.push(J.clone()),this.base.push(new P0(Z)),this.phase.push(Math.random()*v8)}build(J,Z=5){if(!this.pos.length)return null;let Q=new N8(this.size,10,8),$=new t6(Q,new a8({color:16777215}),this.pos.length),W=new D8;return this.pos.forEach((Y,K)=>{W.position.copy(Y),W.updateMatrix(),$.setMatrixAt(K,W.matrix),$.setColorAt(K,this.base[K].clone().multiplyScalar(Z))}),$.instanceMatrix.needsUpdate=!0,$.computeBoundingSphere(),this.mesh=$,this.intensity=Z,J.add($),$}update(J){if(!this.mesh)return;for(let Z=0;Z<this.pos.length;Z++)J(Z,this.tmp,this.base[Z],this.phase[Z]),this.tmp.multiplyScalar(this.intensity),this.mesh.setColorAt(Z,this.tmp);this.mesh.instanceColor.needsUpdate=!0}}var $6=["#ffc46b","#ff5a4f","#ffd36b","#5bd38a","#6fa8ff","#ff9bd2"];function T0(J,Z,Q,$,W=0,Y=0,K=0,X){let H=new U0(new b8(J,Z,Q),$);return H.position.set(W,Y,K),X?.add(H),H}function Z8(J,Z,Q,$,W,Y=0,K=0,X=0,H){let q=new U0(new p8(J,Z,Q,$),W);return q.position.set(Y,K,X),H?.add(q),q}function A8(J,Z,Q=0,$=0,W=0,Y,K=16){let X=new U0(new N8(J,K,Math.max(8,K*0.75)),Z);return X.position.set(Q,$,W),Y?.add(X),X}function lH(){let J={uTime:{value:0}},Z=new _8({uniforms:J,side:p7,depthWrite:!1,fog:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww;
      }`,fragmentShader:`
      uniform float uTime;
      varying vec3 vDir;
      float hash3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash2(i), hash2(i + vec2(1, 0)), f.x), mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), f.x), f.y);
      }
      float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
      void main() {
        vec3 d = normalize(vDir);
        float y = d.y;
        vec3 col = mix(vec3(0.075, 0.09, 0.20), vec3(0.008, 0.012, 0.045), smoothstep(-0.02, 0.55, y));
        col += vec3(0.16, 0.10, 0.20) * exp(-max(y, 0.0) * 9.0) * 0.8;
        // 별
        vec3 sd = d * 260.0;
        vec3 cell = floor(sd);
        float s = hash3(cell);
        float star = step(0.9965, s) * smoothstep(0.02, 0.2, y);
        star *= smoothstep(0.42, 0.0, length(fract(sd) - 0.5));
        star *= 0.55 + 0.45 * sin(uTime * (1.5 + s * 3.0) + s * 80.0);
        col += vec3(0.95, 0.95, 1.1) * star * 2.2;
        // 은하수 띠
        float band = exp(-pow(dot(d, normalize(vec3(0.4, 0.5, 0.75))) * 3.2, 2.0));
        col += vec3(0.10, 0.10, 0.18) * band * fbm(d.xz * 6.0 + d.y * 3.0) * smoothstep(0.0, 0.3, y);
        // 오로라
        if (y > 0.02) {
          vec2 uv = d.xz / (y + 0.25);
          float a = 0.0;
          vec3 ac = vec3(0.0);
          for (int i = 0; i < 3; i++) {
            float fi = float(i);
            vec2 q = uv * (0.55 + fi * 0.12) + vec2(fi * 4.3, uTime * 0.015 * (fi + 1.0));
            float n = fbm(q * vec2(0.6, 1.8) + vec2(0.0, uTime * 0.02));
            float ridge = 1.0 - abs(sin(q.x * 1.3 + n * 5.0 + uTime * 0.05));
            ridge = pow(ridge, 5.0);
            float curtain = ridge * smoothstep(0.08, 0.3, y) * smoothstep(0.85, 0.35, y);
            a += curtain;
            ac += curtain * mix(vec3(0.15, 1.0, 0.65), vec3(0.55, 0.3, 1.0), smoothstep(0.25, 0.7, y + fi * 0.08));
          }
          col += ac * 0.55;
        }
        gl_FragColor = vec4(col, 1.0);
      }`}),Q=new U0(new N8(900,48,24),Z);return Q.frustumCulled=!1,Q.renderOrder=-10,{mesh:Q,uniforms:J}}function dH(J){let Z=new y5(700,700,220,220);Z.rotateX(-Math.PI/2);let Q=Z.attributes.position;for(let Y=0;Y<Q.count;Y++)Q.setY(Y,b5(Q.getX(Y),Q.getZ(Y)));Z.computeVertexNormals();let $=new q8({color:"#dfe7f6",roughness:0.92,bumpMap:G8.snowBump,bumpScale:1.2});$.onBeforeCompile=(Y)=>{Y.uniforms.uTime=J,Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <project_vertex>",`#include <project_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWPos;
        uniform float uTime;
        float gh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
        {
          vec2 cell = floor(vWPos.xz * 14.0);
          float rnd = gh(cell);
          vec3 vd = normalize(cameraPosition - vWPos);
          float tw = gh(cell + floor(vd.xz * 9.0 + uTime * 0.2));
          float sp = step(0.982, rnd) * step(0.55, tw);
          sp *= smoothstep(0.22, 0.0, length(fract(vWPos.xz * 14.0) - 0.5));
          sp *= smoothstep(38.0, 4.0, length(cameraPosition - vWPos));
          gl_FragColor.rgb += vec3(0.85, 0.92, 1.0) * sp * 2.2;
        }`)};let W=new U0(Z,$);return W.receiveShadow=!0,W}function cH(){let J=V5(256,256,($)=>{let W=$.createRadialGradient(128,128,0,128,128,128);W.addColorStop(0,"#fff"),W.addColorStop(0.82,"#fff"),W.addColorStop(1,"#000"),$.fillStyle=W,$.fillRect(0,0,256,256)},{srgb:!1}),Z=new q8({map:G8.cobble,alphaMap:J,transparent:!0,roughness:0.75,metalness:0.05,polygonOffset:!0,polygonOffsetFactor:-2}),Q=new U0(new Z6(31,96),Z);return Q.rotation.x=-Math.PI/2,Q.position.y=0.02,Q.receiveShadow=!0,Q}function ZJ(J,Z,Q,$,W=0.28){let Y=new S8(J,Z,30,4),K=Y.attributes.position;for(let F=0;F<K.count;F++){let N=K.getX(F),R=K.getY(F),E=K.getZ(F);if(Math.hypot(N,E)<0.0001)continue;let D=TZ(Math.round(N*100)/100+Q,Math.round(R*100)/100,Math.round(E*100)/100),M=1+(D-0.5)*0.2;if(R<-Z/2+0.001)M+=0.1,R-=D*Z*0.16;K.setXYZ(F,N*M,R,E*M)}let X=Y.toNonIndexed(),H=X.attributes.position.count,q=new Float32Array(H*3),G=["#123f24","#18532f","#1f663a","#2a7444"].map((F)=>new P0(F)),V=new P0("#e4ecf8"),U=X.attributes.position;for(let F=0;F<H/3;F++){let R=((U.getY(F*3)+U.getY(F*3+1)+U.getY(F*3+2))/3+Z/2)/Z,E=$()<W*(0.5+R)?V:G[Math.floor($()*G.length)];for(let D=0;D<3;D++)q.set([E.r,E.g,E.b],(F*3+D)*3)}return X.setAttribute("color",new O8(q,3)),X.computeVertexNormals(),X}function nH(J,Z){let Q=J.index?J.toNonIndexed():J,$=new P0(Z),W=new Float32Array(Q.attributes.position.count*3);for(let Y=0;Y<W.length;Y+=3)W.set([$.r,$.g,$.b],Y);return Q.setAttribute("color",new O8(W,3)),Q}function sH(J){let Z=new l0,Q=p5(7),$=new q8({vertexColors:!0,flatShading:!0,roughness:0.8});Z8(0.7,1,3,14,q0("#4a2f1d",{map:G8.plank}),0,1.5,0,Z),Z8(2.2,2.5,1.2,24,q0("#8a1c24",{roughness:0.5}),0,0.6,0,Z);let W=new U0(new P8(2.25,0.12,8,40),q0("#e8b64a",{metalness:0.9,roughness:0.3}));W.rotation.x=Math.PI/2,W.position.y=1.2,Z.add(W);let Y=[];for(let O=0;O<7;O++){let C=6.6-O*0.84,A=4.4-O*0.24,k=2.2+O*2.25,L=new U0(ZJ(C,A,O*3.1,Q),$);L.position.y=k+A/2,Z.add(L),Y.push({R:C,H:A,yb:k})}let K=Y[6].yb+Y[6].H,X=new N8(0.3,20,14),H=new q8({metalness:0.85,roughness:0.16}),q=["#c8102e","#e8b64a","#d9dde8","#2559c9","#b3166b","#c8102e"],G=new t6(X,H,150),V=new D8;for(let O=0;O<G.count;O++){let C=Y[Math.floor(Q()*Y.length)],A=0.06+Q()*0.6,k=Q()*v8,L=C.R*(1-A)*1.05+0.12;V.position.set(Math.cos(k)*L,C.yb+A*C.H-0.15,Math.sin(k)*L),V.scale.setScalar(0.75+Q()*0.6),V.updateMatrix(),G.setMatrixAt(O,V.matrix),G.setColorAt(O,new P0(q[O%q.length]))}G.castShadow=!0,Z.add(G);let U=360;for(let O=0;O<U;O++){let C=O/U,A=2.6+C*(K-3.2),k=Y.reduce((B,S)=>A>=S.yb?S:B,Y[0]),L=Math.min(0.95,(A-k.yb)/k.H),v=k.R*(1-L)*1.06+0.2,z=C*v8*8.5;J.add(new w(Math.cos(z)*v,A,Math.sin(z)*v),$6[O%$6.length])}let F=new g9;for(let O=0;O<10;O++){let C=O%2?0.55:1.35,A=O/10*v8+Math.PI/2;O?F.lineTo(Math.cos(A)*C,Math.sin(A)*C):F.moveTo(Math.cos(A)*C,Math.sin(A)*C)}let N=new u9(F,{depth:0.3,bevelEnabled:!0,bevelThickness:0.12,bevelSize:0.08,bevelSegments:2});N.center();let R=new U0(N,new q8({color:"#ffd36b",emissive:"#ffb21e",emissiveIntensity:2.2,metalness:0.4,roughness:0.3}));R.position.y=K+0.9,R.userData.dynamic=!0,Z.add(R);let E=new r6(new R6({map:_6(),color:new P0(0.9,0.65,0.3),blending:j5,depthWrite:!1,transparent:!0}));E.scale.setScalar(4.5),E.position.y=K+0.9,Z.add(E);let D=["#c8102e","#2d7d46","#2559c9","#e8b64a","#f2f2f2","#9b2fae"];for(let O=0;O<14;O++){let C=O/14*v8+Q()*0.3,A=3+Q()*1.6,k=0.55+Q()*0.55,L=new l0,v=D[O%D.length];T0(k,k*0.85,k,q0(v,{roughness:0.55}),0,k*0.425,0,L);let z=q0(v==="#e8b64a"?"#c8102e":"#ffd36b",{metalness:0.5,roughness:0.35});T0(k+0.02,k*0.86,0.1,z,0,k*0.425,0,L),T0(0.1,k*0.86,k+0.02,z,0,k*0.425,0,L);let B=new U0(new P8(0.13,0.05,6,12),z);if(B.position.y=k*0.85+0.08,L.add(B),L.position.set(Math.cos(C)*A,1.2,Math.sin(C)*A),A>4)L.position.y=0;L.rotation.y=Q()*v8,Z.add(L)}let M=new h5("#ffb867",90,34,2);return M.position.set(0,7,0),Z.add(M),{group:Z,star:R,top:K}}function SZ({len:J,half:Z,pitch:Q,eaveY:$,roofMat:W,gableMat:Y,wallHalf:K,wallLen:X}){let H=new l0,q=Math.tan(Q),G=Z/Math.cos(Q),V=$;$=K?V-(Z-K)*q:V;let U=q0("#eef3fb",{roughness:1});for(let F of[1,-1]){let N=new l0;N.position.set(0,$+Z/2*q,F*Z/2),N.rotation.x=F*Q,T0(J,0.14,G+0.05,W,0,0,0,N),T0(J+0.06,0.2,G+0.1,U,0,0.16,0,N);let R=new U0(new p8(0.14,0.14,J+0.06,10),U);R.rotation.z=Math.PI/2,R.position.set(0,0.1,F*G/2),N.add(R),H.add(N)}if(Y){let F=new g9;F.moveTo(-K,0),F.lineTo(K,0),F.lineTo(0,K*q),F.closePath();let N=new u9(F,{depth:0.14,bevelEnabled:!1});for(let R of[1,-1]){let E=new U0(N,Y);E.rotation.y=Math.PI/2,E.position.set(R>0?X/2-0.14:-X/2,V,0),H.add(E)}}return{group:H,ridgeY:$+Z*q,eave:$}}var iH=[["눈꽃 베이커리","#b8432f"],["루돌프 핫초코","#7a3b26"],["별빛 오너먼트","#2b4a8b"],["털실 뜨개 공방","#7d2f6b"],["캔디케인 상점","#c42036"],["호두까기 장난감","#2f6b4a"],["은방울 종 가게","#8a6a1f"],["촛불 공방","#a0522d"],["진저 쿠키","#9c5a2c"],["겨울 모자점","#3b5f8a"],["리본 포장소","#b3245a"],["군밤 군고구마","#6b4423"]];function oH(J){return V5(512,96,(Z,Q,$)=>{let Y=Q/10;for(let K=0;K<10;K++)Z.fillStyle=K%2?"#f6efe2":J,Z.fillRect(K*Y,0,Y,$*0.6),Z.beginPath(),Z.arc(K*Y+Y/2,$*0.6,Y/2,0,Math.PI),Z.fill()})}function aH(J,Z,Q){let $=new l0,W=4.6,Y=3,K=2.8,X=q0("#6b4428",{map:G8.plank}),H=q0(JJ(Z,0.05),{map:G8.plank}),q=q0("#3b2616",{map:G8.plank});T0(4.6,0.2,3,q,0,0.1,0,$),T0(4.6,2.8,0.15,H,0,1.4,-1.425,$);for(let k of[1,-1])T0(0.15,2.8,3,H,k*2.2249999999999996,1.4,0,$);T0(4.3,1.05,0.7,X,0,0.525,1.15,$),T0(4.5,0.08,0.86,q,0,1.09,1.15,$);for(let k of[1.5,2.1])T0(3.9999999999999996,0.06,0.35,q,0,k,-1.2,$);let G=["#c8102e","#ffd36b","#2d7d46","#f2f2f2","#2559c9","#e86a92","#8b5a2b"];for(let k=0;k<18;k++){let L=q0(G[Math.floor(Q()*G.length)],{roughness:0.5,metalness:Q()<0.3?0.6:0}),v=k>=7,z=-1.6999999999999997+Q()*3.3999999999999995,B=v?k%2?1.53:2.13:1.13,S=v?-1.2:1.15+(Q()-0.5)*0.4,x=Q(),h=0.12+Q()*0.12;if(x<0.4)T0(h*1.4,h*1.4,h*1.4,L,z,B+h*0.7,S,$);else if(x<0.75)A8(h,L,z,B+h,S,$,12);else Z8(h*0.7,h*0.7,h*2,10,L,z,B+h,S,$)}let V=new U0(new y5(4.1,1.4),q0("#ffb26b",{emissive:"#ff9a3c",emissiveIntensity:0.9}));V.position.set(0,1.8,-1.34),$.add(V),A8(0.14,q0("#fff2c4",{emissive:"#ffcf7a",emissiveIntensity:8}),0,2.55,0.2,$,10);let U=1.95,F=28*s9,N=SZ({len:5.3,half:U,pitch:F,eaveY:2.8,roofMat:q0(JJ(Z,-0.25),{map:G8.plank}),gableMat:H,wallHalf:1.5,wallLen:4.6});$.add(N.group);let R=new U0(new y5(5.199999999999999,0.55),new q8({map:oH(Z),alphaTest:0.5,side:v5,roughness:0.8})),E=N.eave;R.position.set(0,E-0.3,U-0.02),$.add(R);let D=Array(6).fill(q),M=GW(J);D[4]=new q8({map:M,emissive:"#ffffff",emissiveMap:M,emissiveIntensity:0.35,roughness:0.7});let O=new U0(new b8(3.1,0.75,0.1),D);O.position.set(0,N.ridgeY+0.45,0.15),$.add(O);for(let k of[1,-1])T0(0.08,0.5,0.08,q,k*1.2,N.ridgeY+0.05,0.15,$);let C=[],A=[];for(let k=0;k<=14;k++){let L=k/14,v=-2.5999999999999996+L*5.199999999999999;C.push({p:new w(v,E-0.08-Math.sin(L*Math.PI*3)**2*0.14,U+0.06),c:$6[k%3===0?0:k%$6.length]})}for(let k=0;k<22;k++){let L=-2.5999999999999996+Q()*5.199999999999999;A.push({p:new w(L,E+0.02,-U-0.05),s:0.15+Q()*0.4})}return{group:$,bulbs:C,icicles:A,lamp:new w(0,2.3,0.6)}}var UW=["#b8574a","#d7c19c","#6f86b0","#4f7d63","#c99a3e","#8d5a7a","#a8b8c8","#c4744c"];function n9(J,Z,Q,$,W,Y,K=0){let X=new l0,H=new U0(new y5(J,Z),q0("#ffcf8a",{emissive:"#ffb04a",emissiveIntensity:2.4,roughness:0.4}));X.add(H);let q=q0("#f1ead9",{roughness:0.7});T0(J+0.16,0.08,0.1,q,0,Z/2+0.04,0.02,X),T0(J+0.3,0.1,0.22,q0("#eef3fb",{roughness:1}),0,-Z/2-0.02,0.07,X),T0(0.08,Z,0.1,q,-J/2-0.04,0,0.02,X),T0(0.08,Z,0.1,q,J/2+0.04,0,0.02,X),T0(0.05,Z,0.06,q,0,0,0.02,X),T0(J,0.05,0.06,q,0,0,0.02,X),X.position.set($,W,Y),X.rotation.y=K,Q.add(X)}function rH(J,Z){let Q=new l0,$=4.2+J()*2.4,W=4.2+J()*2,Y=3.4+J()*1.8,K=UW[Z%UW.length],X=q0(K,{map:G8.plank});if(T0($,Y,W,X,0,Y/2,0,Q),T0($+0.3,0.5,W+0.3,q0("#5d5f6e",{map:G8.brick}),0,0.25,0,Q),J()<0.5){let L=q0("#3b2616");T0($+0.04,0.16,0.06,L,0,Y*0.55,W/2+0.03,Q);for(let v of[1,-1])T0(0.16,Y,0.06,L,v*($/2-0.08),Y/2,W/2+0.03,Q)}let H=["#7a2a2a","#3b4a5e","#5b3b2b","#2f4a3a"][Math.floor(J()*4)],q=(34+J()*10)*s9,G=$/2+0.4,V=SZ({len:W+0.6,half:G,pitch:q,eaveY:Y,roofMat:q0(H,{map:G8.plank,roughness:0.7}),gableMat:X,wallHalf:$/2,wallLen:W});V.group.rotation.y=Math.PI/2,Q.add(V.group);let U=["#7a1e24","#2a4f3a","#2b3d66","#5b3418"][Math.floor(J()*4)];T0(1,1.9,0.12,q0(U,{map:G8.plank,roughness:0.6}),0,1.45,W/2+0.04,Q),A8(0.06,q0("#e8b64a",{metalness:1,roughness:0.3}),0.35,1.4,W/2+0.13,Q,8);let F=new U0(new P8(0.28,0.09,8,20),q0("#1d5e33",{roughness:0.9}));F.position.set(0,2.05,W/2+0.14),Q.add(F),T0(0.16,0.12,0.06,q0("#c8102e"),0,1.8,W/2+0.2,Q),A8(0.11,q0("#fff0c0",{emissive:"#ffc670",emissiveIntensity:6}),0,2.55,W/2+0.3,Q,10);let N=Math.min(Y-1,2);if($>4.6)n9(0.85,1,Q,-$/2+0.95,N,W/2+0.01),n9(0.85,1,Q,$/2-0.95,N,W/2+0.01);else n9(0.7,0.9,Q,-$/2+0.75,N,W/2+0.01);if(Y>4.2)n9(0.7,0.8,Q,0,Y+0.5,W/2+0.01);for(let L of[1,-1])n9(0.8,1,Q,L*($/2+0.01),N,0,L*Math.PI/2);let R=(J()-0.5)*$*0.4,E=-W/4,D=V.ridgeY+0.6;T0(0.6,D-Y+0.5,0.6,q0("#7a4a3a",{map:G8.brick}),R,Y-0.5+(D-Y+0.5)/2,E,Q),T0(0.72,0.18,0.72,q0("#eef3fb",{roughness:1}),R,D+0.1,E,Q);let M=[],O=[],C=W/2+0.3+0.02,A=V.ridgeY,k=J()<0.5;for(let L=0;L<=20;L++){let v=L/20,z=-G+v*G*2,B=V.eave+(G-Math.abs(z))*Math.tan(q)+0.22;M.push({p:new w(z,B,C),c:k?"#ffc46b":$6[L%$6.length]})}for(let L of[1,-1])for(let v=0;v<16;v++)O.push({p:new w(L*(G+0.02),V.eave-0.02,-W/2-0.3+J()*(W+0.6)),s:0.15+J()*0.5});return{group:Q,bulbs:M,icicles:O,w:$,d:W,ridge:A}}function tH(){let J=new l0,Z=q0("#1e2230",{metalness:0.6,roughness:0.45});Z8(0.28,0.34,0.4,12,Z,0,0.2,0,J),Z8(0.07,0.11,3.6,10,Z,0,2,0,J),T0(0.42,0.06,0.42,Z,0,3.8,0,J),T0(0.36,0.55,0.36,q0("#ffe2a8",{emissive:"#ffbf5e",emissiveIntensity:4,roughness:0.3}),0,4.1,0,J);for(let[W,Y]of[[1,1],[1,-1],[-1,1],[-1,-1]])T0(0.04,0.56,0.04,Z,W*0.19,4.1,Y*0.19,J);let Q=new U0(new S8(0.34,0.35,4),Z);Q.rotation.y=Math.PI/4,Q.position.y=4.55,J.add(Q),A8(0.07,Z,0,4.78,0,J,8),T0(0.3,0.18,0.06,q0("#c8102e",{roughness:0.5}),0,3,0.1,J);let $=new U0(new P8(0.22,0.07,6,16),q0("#1d5e33"));return $.position.set(0,3.25,0.12),J.add($),J}function eH(J){let Z=new l0,Q=q0("#f2f6fc",{roughness:0.95});A8(0.95,Q,0,0.8,0,Z,24),A8(0.68,Q,0,2,0,Z,24),A8(0.48,Q,0,2.95,0,Z,24);let $=q0("#141414",{roughness:0.4});for(let X of[1,-1])A8(0.06,$,X*0.16,3.05,0.42,Z,8);for(let X=0;X<3;X++)A8(0.07,$,0,1.75+X*0.28,0.66-Math.abs(X-1)*0.04,Z,8);let W=new U0(new S8(0.07,0.45,10),q0("#ff7a1a",{roughness:0.6}));W.rotation.x=Math.PI/2,W.position.set(0,2.95,0.65),Z.add(W);let Y=q0("#1b1b22",{roughness:0.5});Z8(0.5,0.5,0.06,20,Y,0,3.36,0,Z),Z8(0.32,0.34,0.55,20,Y,0,3.65,0,Z),Z8(0.345,0.345,0.1,20,q0("#c8102e"),0,3.45,0,Z);let K=new U0(new P8(0.5,0.12,8,24),q0(J()<0.5?"#c8102e":"#2d7d46",{roughness:0.9}));K.rotation.x=Math.PI/2,K.position.y=2.5,Z.add(K);for(let X of[1,-1]){let H=Z8(0.03,0.04,1.1,6,q0("#4a2f1d"),X*0.9,2.2,0,Z);H.rotation.z=X*-1}return Z}function Jq(){let J=new l0,Z=q0("#c41e2e",{roughness:0.35,metalness:0.2});Z8(0.08,0.1,1,10,q0("#222630",{metalness:0.6,roughness:0.4}),0,0.5,0,J),T0(0.9,1,0.7,Z,0,1.5,0,J);let Q=new U0(new p8(0.45,0.45,0.7,20,1,!1,0,Math.PI),Z);return Q.rotation.z=Math.PI/2,Q.rotation.y=Math.PI/2,Q.position.y=2,J.add(Q),T0(0.5,0.06,0.04,q0("#e8b64a",{metalness:1,roughness:0.25}),0,1.75,0.36,J),T0(0.92,0.12,0.72,q0("#eef3fb",{roughness:1}),0,2.42,0,J).scale.set(0.7,1,0.9),T0(0.42,0.28,0.03,q0("#fff6e4"),0,1.35,0.36,J),J}function Zq(){let J=new l0,Z=q0("#5a361f",{map:G8.plank,roughness:0.6});T0(2.4,0.12,1.1,Z,0,1,0,J);for(let[Y,K]of[[1,1],[1,-1],[-1,1],[-1,-1]])T0(0.1,1,0.1,Z,Y*1.1,0.5,K*0.45,J);T0(2.3,0.5,0.06,Z,0,0.7,-0.5,J);for(let Y=0;Y<8;Y++){let K=T0(0.4,0.03,0.28,q0(Y%3?"#fff6e4":"#f3d9b0"),-0.7+Y%3*0.06,1.08+Y*0.03,-0.1+Y%2*0.05,J);K.rotation.y=Y*0.37%0.6-0.3}Z8(0.08,0.1,0.16,10,q0("#1a2a5a",{roughness:0.2,metalness:0.3}),0.55,1.14,0.1,J);let Q=Z8(0.01,0.05,0.6,6,q0("#f7f2e6"),0.55,1.4,0.1,J);Q.rotation.z=-0.35,Z8(0.12,0.16,0.05,12,q0("#e8b64a",{metalness:1,roughness:0.3}),0.9,1.08,-0.25,J),Z8(0.02,0.02,0.45,6,q0("#e8b64a",{metalness:1,roughness:0.3}),0.9,1.3,-0.25,J);let $=new U0(new S8(0.2,0.22,16,1,!0),q0("#2d7d46",{side:v5,emissive:"#ffcf7a",emissiveIntensity:0.5}));$.position.set(0.9,1.55,-0.25),J.add($),A8(0.07,q0("#fff2c4",{emissive:"#ffcf7a",emissiveIntensity:8}),0.9,1.47,-0.25,J,8),T0(0.7,0.08,0.7,Z,0,0.6,-1,J),T0(0.7,0.9,0.08,Z,0,1.05,-1.32,J);for(let[Y,K]of[[1,1],[1,-1],[-1,1],[-1,-1]])T0(0.06,0.6,0.06,Z,Y*0.3,0.3,-1+K*0.3,J);Z8(0.08,0.1,3.2,8,q0("#f2f2f2"),1.6,1.6,-0.6,J);for(let Y=0;Y<6;Y++){let K=Z8(0.105,0.105,0.2,8,q0("#c8102e"),1.6,0.3+Y*0.5,-0.6,J);K.rotation.y=Y}A8(0.16,q0("#e8b64a",{metalness:1,roughness:0.25}),1.6,3.3,-0.6,J,12);let W=T0(1.3,0.32,0.06,q0("#7a2a2a",{map:G8.plank}),2.1,2.7,-0.6,J);return W.rotation.y=0.2,J}function Qq(){let J=new l0,Z=q0("#8a8fa0",{map:G8.brick,roughness:0.9,side:v5}),Q=new U0(new p8(1.4,1.5,1,28,1,!0),Z);Q.position.y=0.5,J.add(Q);let $=new U0(new P8(1.45,0.16,8,32),q0("#eef3fb",{roughness:1}));$.rotation.x=Math.PI/2,$.position.y=1.02,J.add($);let W=new U0(new Z6(1.35,32),q0("#2e6fb0",{emissive:"#2a6dd8",emissiveIntensity:1.6,roughness:0.1,metalness:0.3}));W.rotation.x=-Math.PI/2,W.position.y=0.7,J.add(W);let Y=q0("#5a361f",{map:G8.plank});for(let X of[1,-1])T0(0.16,2.6,0.16,Y,X*1.3,1.3,0,J);T0(2.9,0.12,0.12,Y,0,2.3,0,J);let K=SZ({len:3.3,half:1.3,pitch:35*s9,eaveY:2.5,roofMat:q0("#7a2a2a",{map:G8.plank})});return J.add(K.group),Z8(0.25,0.2,0.35,12,q0("#6b4428",{map:G8.plank}),0.4,1.6,0,J),J}function $q(){let J=new l0,Z=q0("#5a361f",{map:G8.plank});for(let Y of[1,-1])T0(0.22,3.6,0.22,Z,Y*1,1.8,0,J);T0(2.5,0.25,0.3,Z,0,3.6,0,J);let Q=[];for(let Y=0;Y<=12;Y++){let K=Y/12;Q.push(new t(0.12+Math.pow(K,2.2)*0.62+(K>0.92?0.06:0),0.9-K*0.9))}let $=new U0(new M6(Q,32),q0("#e8b64a",{metalness:1,roughness:0.22,side:v5}));$.position.y=2.45,J.add($),A8(0.12,q0("#c9952e",{metalness:1,roughness:0.3}),0,2.4,0,J,10),T0(0.6,0.2,0.08,q0("#c8102e",{roughness:0.5}),0,3.35,0.15,J);let W=vZ(!1);return W.position.set(1.9,0,0.6),W.rotation.y=-0.6,W.scale.setScalar(1.25),J.add(W),{group:J,bell:$}}function vZ(J){let Z=new l0,Q=q0("#8a5a36",{roughness:0.9}),$=q0("#d9bf9a",{roughness:0.9}),W=new U0(new x5(0.32,0.9,6,12),Q);W.rotation.z=Math.PI/2,W.position.y=1.1,Z.add(W);for(let[H,q]of[[0.45,0.18],[0.45,-0.18],[-0.45,0.18],[-0.45,-0.18]])Z8(0.06,0.05,0.85,8,Q,H,0.45,q,Z);let Y=Z8(0.14,0.18,0.6,10,Q,0.68,1.45,0,Z);Y.rotation.z=-0.6,A8(0.24,Q,0.92,1.75,0,Z,14),A8(0.15,$,1.12,1.7,0,Z,12).scale.set(1.3,0.9,0.9),A8(0.07,J?q0("#ff2a2a",{emissive:"#ff1a1a",emissiveIntensity:9}):q0("#222"),1.3,1.72,0,Z,10);let X=q0("#d9c7a6",{roughness:0.7});for(let H of[1,-1]){let q=Z8(0.03,0.04,0.55,6,X,0.85,2.15,H*0.14,Z);q.rotation.x=H*0.4;let G=Z8(0.025,0.03,0.3,6,X,0.95,2.3,H*0.24,Z);G.rotation.z=-0.8}return A8(0.09,$,-0.75,1.25,0,Z,8),Z}function Wq(){let J=new l0;T0(1.5,0.8,1.1,q0("#6b4428",{map:G8.plank}),0,0.4,0,J),T0(1.56,0.12,1.16,q0("#eef3fb",{roughness:1}),0,0.82,0,J);let Z=["#c8102e","#2559c9","#e8b64a","#2d7d46","#9b2fae"];for(let Q=0;Q<5;Q++){let $=-0.5+Q*0.25,W=Z8(0.09,0.09,1,10,q0(Z[Q],{roughness:0.4}),$,1.3,Q%2*0.2-0.1,J);W.rotation.z=(Q-2)*0.08;let Y=new U0(new S8(0.11,0.25,10),q0("#f2f2f2"));Y.position.set($+(Q-2)*-0.07,1.92,Q%2*0.2-0.1),J.add(Y)}return J}function Yq(){let J=new l0,Z=q0("#e8b64a",{metalness:1,roughness:0.25}),Q=new U0(new P8(0.8,0.09,10,40),Z);Q.scale.set(0.75,1.2,1),Q.position.y=1.9,J.add(Q);let $=new U0(new Z6(0.8,40),new q8({color:"#cfe2ff",metalness:1,roughness:0.04}));$.scale.set(0.75,1.2,1),$.position.set(0,1.9,0.01),J.add($);for(let W of[1,-1]){let Y=T0(0.08,1,0.08,Z,W*0.45,0.5,-0.15,J);Y.rotation.x=0.2}return A8(0.12,Z,0,3,0,J,12),J}function Kq(J){let Z=new l0,Q=new i9(0.08),$=q0("#e8b64a",{metalness:1,roughness:0.25});Z8(5.3,5.5,0.5,40,q0("#8a8fa0",{map:G8.brick}),0,0.25,0,Z);let W=new l0;W.userData.dynamic=!0,Z.add(W),Z8(5,5,0.22,40,q0("#7a1e24",{map:G8.plank,roughness:0.5}),0,0.6,0,W),Z8(0.55,0.55,4,20,q0("#f1ead9",{roughness:0.4}),0,2.6,0,W);let Y=V5(512,64,(V,U,F)=>{for(let N=0;N<16;N++)V.fillStyle=N%2?"#f6efe2":"#c42036",V.fillRect(N*U/16,0,U/16,F)}),K=new U0(new S8(5.8,2.4,32,1,!0),new q8({map:Y,side:v5,roughness:0.7}));K.position.y=5.75,W.add(K);let X=new U0(new p8(5.8,5.8,0.6,40,1,!0),q0("#e8b64a",{metalness:0.8,roughness:0.35,side:v5}));X.position.y=4.55,W.add(X),A8(0.35,$,0,7.1,0,W,16);let H=[],q=["#f4efe6","#e9c6d8","#d8c9a8","#cfdcf0"];for(let V=0;V<10;V++){let U=V/10*v8,F=3.7;Z8(0.05,0.05,4,8,$,Math.cos(U)*3.7,2.6,Math.sin(U)*3.7,W);let N=new l0,R=q0(q[V%q.length],{roughness:0.45}),E=new U0(new x5(0.28,0.8,6,12),R);E.rotation.z=Math.PI/2,N.add(E);let D=Z8(0.13,0.17,0.6,10,R,0.55,0.35,0,N);D.rotation.z=-0.5;let M=T0(0.5,0.25,0.24,R,0.85,0.62,0,N);M.rotation.z=-0.4,T0(0.4,0.08,0.3,q0("#c42036"),0,0.3,0,N);for(let[C,A]of[[0.35,0.12],[0.35,-0.12],[-0.35,0.12],[-0.35,-0.12]]){let k=Z8(0.05,0.04,0.6,6,R,C,-0.4,A,N);k.rotation.z=C>0?0.5:-0.5}let O=Z8(0.03,0.08,0.5,6,q0("#e8b64a",{metalness:0.6,roughness:0.4}),-0.6,0.1,0,N);O.rotation.z=0.9,N.position.set(Math.cos(U)*3.7,1.8,Math.sin(U)*3.7),N.rotation.y=-U-Math.PI,N.userData.phase=J()*v8,W.add(N),H.push(N)}for(let V=0;V<40;V++){let U=V/40*v8;Q.add(new w(Math.cos(U)*5.86,4.3,Math.sin(U)*5.86),V%2?"#ffd36b":"#fff1d6"),Q.add(new w(Math.cos(U)*5.86,4.8,Math.sin(U)*5.86),V%2?"#fff1d6":"#ff5a4f")}Q.build(W,5);let G=new h5("#ffcf8a",40,16,2);return G.position.y=3.5,Z.add(G),{group:Z,update(V){W.rotation.y=V*0.35;for(let U of H)U.position.y=1.8+Math.sin(V*2.2+U.userData.phase)*0.35;Q.update((U,F,N)=>F.copy(N).multiplyScalar((Math.floor(V*4)+U)%4<2?1:0.35))}}}function Xq(){let J=new l0,Z=15,Q=12,$=q0("#d9dde8",{metalness:0.8,roughness:0.35});for(let U of[1.8,-1.8])for(let F of[1,-1]){let N=Math.hypot(6,15),R=T0(0.4,N,0.4,$,F*3,7.5,U,J);R.rotation.z=F*Math.atan2(6,15)}T0(8,0.4,0.4,$,0,2.5,1.8,J),T0(8,0.4,0.4,$,0,2.5,-1.8,J),T0(9,0.4,5,q0("#5d5f6e",{map:G8.brick}),0,0.2,0,J);let W=new l0;W.userData.dynamic=!0,W.position.y=15,J.add(W);let Y=Z8(0.5,0.5,4,16,$,0,0,0,W);Y.rotation.x=Math.PI/2;let K=new i9(0.1),X=16;for(let U of[1,-1]){let F=new U0(new P8(12,0.14,8,120),$);F.position.z=U,W.add(F);let N=new U0(new P8(7.4399999999999995,0.08,6,80),$);N.position.z=U,W.add(N);for(let R=0;R<X;R++){let E=R/X*v8,D=Z8(0.06,0.06,12,6,$,Math.cos(E)*12/2,Math.sin(E)*12/2,U,W);D.rotation.z=E-Math.PI/2;for(let M=1;M<=6;M++){let O=M/6.5*12;K.add(new w(Math.cos(E)*O,Math.sin(E)*O,U*1.08),"#ffffff")}}for(let R=0;R<96;R++){let E=R/96*v8;K.add(new w(Math.cos(E)*12,Math.sin(E)*12,U*1.12),"#ffffff")}}let H=[],q=["#c42036","#2559c9","#e8b64a","#2d7d46","#e86a92","#f2f2f2"];for(let U=0;U<X;U++){let F=U/X*v8,N=new l0;N.position.set(Math.cos(F)*12,Math.sin(F)*12,0);let R=new l0;R.position.y=-1,T0(1.4,1.1,1.3,q0(q[U%q.length],{roughness:0.4,metalness:0.2}),0,0,0,R),T0(1.2,0.5,1.32,q0("#ffe2a8",{emissive:"#ffbf5e",emissiveIntensity:1.6}),0,0.15,0,R);let E=new U0(new p8(0.1,0.85,0.4,4),q0("#eef3fb",{roughness:1}));E.rotation.y=Math.PI/4,E.position.y=0.75,R.add(E),Z8(0.04,0.04,1.6,6,$,0,0.9,0,R),N.add(R),W.add(N),H.push(N)}K.build(W,4);let G=K.pos.map((U)=>Math.atan2(U.y,U.x)/v8+0.5),V=K.pos.map((U)=>Math.hypot(U.x,U.y)/12);return{group:J,update(U){W.rotation.z=U*0.06;for(let N of H)N.rotation.z=-W.rotation.z;let F=Math.floor(U/12)%2;K.update((N,R)=>{if(F===0)R.setHSL((G[N]+U*0.08)%1,0.9,0.6);else R.setHSL((V[N]*0.6-U*0.25+10)%1,0.85,0.6)})}}}function Hq(J,Z,Q){let $=[ZJ(2.4,3.2,1,Z,0.35).translate(0,2.6,0),ZJ(1.85,2.8,2,Z,0.35).translate(0,4.3,0),ZJ(1.25,2.4,3,Z,0.45).translate(0,5.8,0),nH(new p8(0.22,0.32,1.4,8).translate(0,0.7,0),"#3b2616")];$[3].computeVertexNormals();let W=AZ($),Y=new q8({vertexColors:!0,flatShading:!0,roughness:0.85}),K=[...Q],X=0;while(K.length<J+Q.length&&X++<J*20){let G=Z()*v8,V=64+Math.pow(Z(),0.7)*190,U=Math.cos(G)*V,F=Math.sin(G)*V;if(Math.hypot(U-49.5,F+49.5)<18)continue;K.push({x:U,z:F,s:0.9+Z()*1.5})}let H=new t6(W,Y,K.length),q=new D8;return K.forEach((G,V)=>{q.position.set(G.x,b5(G.x,G.z)-0.2,G.z),q.rotation.set((Z()-0.5)*0.06,Z()*v8,(Z()-0.5)*0.06),q.scale.set(G.s*(0.9+Z()*0.2),G.s*(0.85+Z()*0.35),G.s*(0.9+Z()*0.2)),q.updateMatrix(),H.setMatrixAt(V,q.matrix)}),H.castShadow=!0,H.receiveShadow=!0,H.computeBoundingSphere(),H}function qq(J){let Z=new l0,Q=new q8({color:"#c7d3ea",flatShading:!0,roughness:1,fog:!0});for(let $=0;$<26;$++){let W=$/26*v8+J()*0.2,Y=380+J()*120,K=70+J()*110,X=new S8(60+J()*70,K,7,3),H=X.attributes.position;for(let G=0;G<H.count;G++)if(H.getY(G)<K/2-0.1)H.setXYZ(G,H.getX(G)*(0.85+TZ(H.getX(G),H.getY(G),$)*0.4),H.getY(G),H.getZ(G)*(0.85+TZ(H.getZ(G),$,H.getY(G))*0.4));X.computeVertexNormals();let q=new U0(X,Q);q.position.set(Math.cos(W)*Y,K/2-12,Math.sin(W)*Y),Z.add(q)}return Z}function Gq(J){J.updateMatrixWorld(!0);let Z=new Map,Q=[];J.traverse((W)=>{if(!W.isMesh||W.isInstancedMesh||Array.isArray(W.material))return;for(let H=W;H;H=H.parent)if(H.userData.dynamic)return;let Y=W.geometry.index?W.geometry.toNonIndexed():W.geometry.clone();Y.applyMatrix4(W.matrixWorld);let K=["position","normal","uv"];if(W.material.vertexColors)K.push("color");for(let H of Object.keys(Y.attributes))if(!K.includes(H))Y.deleteAttribute(H);if(!Y.attributes.uv)Y.setAttribute("uv",new e0(new Float32Array(Y.attributes.position.count*2),2));if(!Y.attributes.normal)Y.computeVertexNormals();Y.clearGroups();let X=W.material.uuid;if(!Z.has(X))Z.set(X,{mat:W.material,list:[],shadow:W.castShadow!==!1});Z.get(X).list.push(Y),Q.push(W)});let $=new l0;for(let{mat:W,list:Y}of Z.values()){let K=AZ(Y,!1);if(!K)continue;let X=new U0(K,W);X.castShadow=!W.emissiveIntensity||W.emissiveIntensity<1,X.receiveShadow=!0,$.add(X)}return Q.forEach((W)=>W.removeFromParent()),$}function VW(J,{lowQuality:Z}){mH();let Q=p5(2025),$={value:0},W=[],Y=[],K=[],X=[],H=lH();J.add(H.mesh),J.add(dH($)),J.add(cH()),J.add(qq(Q));let q=new w(-0.42,0.5,-0.76).normalize(),G=new U0(new N8(26,32,16),new a8({color:new P0(2.4,2.35,2.1),fog:!1}));G.position.copy(q).multiplyScalar(820),J.add(G);let V=new r6(new R6({map:_6(),color:new P0(0.5,0.55,0.8),blending:j5,depthWrite:!1,fog:!1,transparent:!0}));V.position.copy(G.position),V.scale.setScalar(260),J.add(V),J.add(new OZ("#5468b8","#1a1c34",1.1));let U=new MZ("#b4c6ff",1.4);U.position.copy(q).multiplyScalar(90),U.castShadow=!0,U.shadow.mapSize.setScalar(Z?1024:4096);let F=U.shadow.camera;F.left=F.bottom=-62,F.right=F.top=62,F.near=10,F.far=220,U.shadow.bias=-0.0004,U.shadow.normalBias=0.04,J.add(U);let N=new l0;J.add(N);let R=new i9(0.085),E=new i9(0.1),D=[],M=sH(E);N.add(M.group),W.push({x:0,z:0,r:5.2});let O=[],C=[];for(let c=0;c<12;c++){let $0=15+c*30,d=Q6($0,15),K0=tH();K0.position.copy(d),N.add(K0),W.push({x:d.x,z:d.z,r:0.35}),O.push(new w(d.x,3.75,d.z))}for(let c=0;c<12;c++){let $0=O[c],d=O[(c+1)%12],K0=16,W0=null;for(let Z0=0;Z0<=16;Z0++){let I=Z0/16,R0=$0.clone().lerp(d,I);if(R0.y-=Math.sin(I*Math.PI)*1.1,Z0>0&&Z0<16)R.add(R0.clone().setY(R0.y-0.1),$6[(c+Z0)%$6.length]);if(W0)C.push(W0,R0);W0=R0}let w0=new w(0,M.top-1.5,0),s=$0;for(let Z0=1;Z0<26;Z0++){let I=Z0/26,R0=w0.clone().lerp(s,I);if(R0.y-=Math.sin(I*Math.PI)*2.2,Math.hypot(R0.x,R0.z)>7.5&&Z0%2===0)R.add(R0,c%2?"#fff1d6":"#ffd36b")}}let A=new HZ(new V8().setFromPoints(C),new n7({color:"#15161d"}));J.add(A);let k=[];for(let c=0;c<4;c++)for(let $0 of[22.5,45,67.5])k.push(c*90+$0);let L=Z?4:12;k.forEach((c,$0)=>{let[d,K0]=iH[$0],W0=aH(d,K0,Q),w0=Q6(c,25);if(W0.group.position.copy(w0),W0.group.lookAt(0,0,0),N.add(W0.group),W0.group.updateMatrixWorld(!0),W0.bulbs.forEach((s)=>R.add(W0.group.localToWorld(s.p.clone()),s.c)),W0.icicles.forEach((s)=>D.push({p:W0.group.localToWorld(s.p.clone()),s:s.s})),$0%(12/L)===0){let s=new h5("#ffb867",14,10,2);s.position.copy(W0.group.localToWorld(W0.lamp.clone())),J.add(s)}W.push({x:w0.x,z:w0.z,r:2.7})});let v=[];for(let c=0;c<16;c++){let $0=11.25+c*22.5,d=(K0)=>Math.abs(($0-K0+540)%360-180)<13;if(d(0)||d(90)||d(180)||d(270)||d(135))continue;v.push({a:$0,r:41})}for(let c=0;c<18;c++){let $0=10+c*20;if(((K0,W0)=>Math.abs(($0-K0+540)%360-180)<W0)(315,24))continue;v.push({a:$0,r:54+Q()*3})}v.forEach((c,$0)=>{let d=rH(Q,$0),K0=Q6(c.a,c.r);K0.y=b5(K0.x,K0.z),d.group.position.copy(K0),d.group.lookAt(0,K0.y,0),d.group.rotateY((Q()-0.5)*0.3),N.add(d.group),d.group.updateMatrixWorld(!0),d.bulbs.forEach((W0)=>R.add(d.group.localToWorld(W0.p.clone()),W0.c)),d.icicles.forEach((W0)=>D.push({p:d.group.localToWorld(W0.p.clone()),s:W0.s})),W.push({x:K0.x,z:K0.z,r:Math.max(d.w,d.d)/2+0.6})});let z=Kq(Q),B=Q6(135,37);z.group.position.copy(B),N.add(z.group),W.push({x:B.x,z:B.z,r:5.6}),X.push(z.update);let S=Xq(),x=Q6(315,70);x.y=b5(x.x,x.z),S.group.position.copy(x),S.group.lookAt(0,x.y,0),N.add(S.group),W.push({x:x.x,z:x.z,r:5}),X.push(S.update);for(let[c,$0]of[[160,11],[300,32],[40,33],[205,47]]){let d=eH(Q),K0=Q6(c,$0);K0.y=b5(K0.x,K0.z),d.position.copy(K0),d.lookAt(0,K0.y,0),N.add(d),W.push({x:K0.x,z:K0.z,r:1.1})}let h=[];for(let c=0;c<24;c++){let $0=c*15+7.5,d=(W0,w0)=>Math.abs(($0-W0+540)%360-180)<w0;if(d(0,9)||d(90,9)||d(180,9)||d(270,9)||d(135,14))continue;let K0=Q6($0,32+Q()*2);h.push({x:K0.x,z:K0.z,s:0.55+Q()*0.3}),W.push({x:K0.x,z:K0.z,r:1})}J.add(Hq(Z?380:900,Q,h));let p=new t6(new S8(0.045,1,6).rotateX(Math.PI).translate(0,-0.5,0),new q8({color:"#dff3ff",roughness:0.08,metalness:0.1,transparent:!0,opacity:0.85,emissive:"#7fb6ff",emissiveIntensity:0.15}),D.length),n=new D8;D.forEach((c,$0)=>{n.position.copy(c.p),n.scale.set(1,c.s,1),n.updateMatrix(),p.setMatrixAt($0,n.matrix)}),p.computeBoundingSphere(),J.add(p);let m=(c,$0,d,K0,W0,w0=3.2,s=3.2)=>{let Z0=Q6(K0,W0);d.position.copy(Z0),d.lookAt(0,0,0),N.add(d);let I=c9($0);return I.position.set(Z0.x,s,Z0.z),I.userData.baseY=s,J.add(I),K.push(I),Y.push({id:c,label:$0,pos:Z0,radius:w0,sprite:I}),Z0},a=m("letter","✉️ 산타에게 편지",Zq(),0,19.5,4,3.8);W.push({x:a.x,z:a.z,r:1.4}),a=m("card","\uD83D\uDC8C 크리스마스 카드",Jq(),90,19.5,3.8,3.4),W.push({x:a.x,z:a.z,r:0.7}),a=m("wish","\uD83C\uDFEE 소원 등 날리기",Qq(),180,19.5,4.2,4.2),W.push({x:a.x,z:a.z,r:1.7});let l=$q();a=m("sleigh","\uD83D\uDEF7 산타 썰매 부르기",l.group,270,19.5,4,4.6),W.push({x:a.x,z:a.z,r:1.3}),a=m("fireworks","\uD83C\uDF86 불꽃놀이",Wq(),45,10,3.4,2.9),W.push({x:a.x,z:a.z,r:0.9}),a=m("mirror","\uD83E\uDDDD 요정 꾸미기",Yq(),225,10,3.2,3.7),W.push({x:a.x,z:a.z,r:0.6});{let c=c9("\uD83C\uDF84 트리 불빛 바꾸기");c.position.set(0,4.2,7.3),c.userData.baseY=4.2,J.add(c),K.push(c),Y.push({id:"tree",label:"\uD83C\uDF84 트리 불빛 바꾸기",pos:new w(0,0,0),radius:9,sprite:c,ring:5.2})}R.build(J,5),E.build(M.group,5),N.add(Gq(N));let E0=0,D0=0,f0=E.pos.map((c)=>c.y/M.top),d0=E.pos.map((c)=>Math.atan2(c.z,c.x)/v8+0.5),o=[(c,$0,d,K0,W0)=>$0.copy(d).multiplyScalar(0.55+0.45*Math.sin(W0*2.2+K0)),(c,$0,d,K0,W0)=>$0.setRGB(1,0.78,0.45).multiplyScalar(0.25+0.75*Math.max(0,Math.sin(f0[c]*18-W0*4))**2),(c,$0,d,K0,W0)=>$0.setHSL((f0[c]*0.8+W0*0.15)%1,0.95,0.55),(c,$0,d,K0,W0)=>$0.set((c+Math.floor(W0*2))%2?"#ff2a3a":"#2aff7a").multiplyScalar(0.8),(c,$0,d,K0,W0)=>$0.setRGB(0.75,0.85,1).multiplyScalar(Math.sin(W0*5+K0*3)>0.92?2:0.25+0.2*Math.sin(d0[c]*v8*3+W0))];function X0(c,$0,d){H.uniforms.uTime.value=c,$.value=c,M.star.rotation.y=c*0.6;let K0=o[E0];E.update((W0,w0,s,Z0)=>K0(W0,w0,s,Z0,c)),R.update((W0,w0,s,Z0)=>w0.copy(s).multiplyScalar(0.62+0.38*Math.sin(c*1.6+Z0)));for(let W0 of X)W0(c);for(let W0 of K)W0.position.y=W0.userData.baseY+Math.sin(c*2+W0.position.x)*0.08;if(D0>0)D0=Math.max(0,D0-$0*0.5),l.bell.rotation.z=Math.sin(c*9)*0.35*D0;if(d){let W0=U.target.position;W0.set(d.position.x*0.5,0,d.position.z*0.5),W0.x=Math.max(-40,Math.min(40,W0.x)),W0.z=Math.max(-40,Math.min(40,W0.z)),U.position.copy(W0).addScaledVector(q,90),U.target.updateMatrixWorld()}}return{update:X0,colliders:W,hotspots:Y,moonDir:q,treeTop:M.top,cycleTree(){return E0=(E0+1)%o.length,E0},ringBell(){D0=1},setShadowQuality(c){U.shadow.mapSize.setScalar(c?1024:4096),U.shadow.map?.dispose(),U.shadow.map=null}}}function FW(J){let $=new V8,W=new Float32Array(J*4);for(let H=0;H<J*4;H++)W[H]=Math.random();$.setAttribute("position",new O8(new Float32Array(J*3),3)),$.setAttribute("seed",new O8(W,4));let Y={uTime:{value:0},uCenter:{value:new w},uMap:{value:_6()},uScale:{value:1},uWind:{value:1}},K=new _8({uniforms:Y,transparent:!0,depthWrite:!1,blending:j5,vertexShader:`
      attribute vec4 seed;
      uniform float uTime, uScale, uWind;
      uniform vec3 uCenter;
      varying float vAlpha;
      const float B = ${90 .toFixed(1)};
      const float H = ${45 .toFixed(1)};
      void main() {
        float speed = 1.1 + seed.w * 1.6;
        vec3 p = vec3(seed.x * B, seed.y * H, seed.z * B);
        p.y = mod(p.y - uTime * speed, H);
        float ph = seed.w * 40.0;
        p.x += sin(uTime * 0.7 + ph) * 1.2 + uTime * 0.9 * uWind;
        p.z += cos(uTime * 0.5 + ph * 1.3) * 1.0 + uTime * 0.35 * uWind;
        vec3 origin = uCenter - vec3(B * 0.5, 4.0, B * 0.5);
        vec3 w = origin + vec3(mod(p.x - origin.x, B), p.y, mod(p.z - origin.z, B));
        vec4 mv = viewMatrix * vec4(w, 1.0);
        gl_Position = projectionMatrix * mv;
        float size = (0.06 + seed.w * 0.1) * uScale;
        gl_PointSize = min(size * 900.0 / -mv.z, 7.0 * uScale);
        float dist = -mv.z;
        vAlpha = smoothstep(1.0, 4.0, dist) * (1.0 - smoothstep(30.0, 60.0, dist));
      }`,fragmentShader:`
      uniform sampler2D uMap;
      varying float vAlpha;
      void main() {
        float a = texture2D(uMap, gl_PointCoord).a;
        gl_FragColor = vec4(vec3(0.85, 0.9, 1.0) * 1.1, a * vAlpha * 0.9);
      }`}),X=new p9($,K);return X.frustumCulled=!1,{points:X,update(H,q,G){Y.uTime.value=H,Y.uCenter.value.copy(q),Y.uScale.value=G}}}var W6=[{name:"숲속 초록",body:"#2d8a4e",hat:"#c8102e",legs:"#f2f2f2"},{name:"산타 빨강",body:"#c8102e",hat:"#2d8a4e",legs:"#f2f2f2"},{name:"눈꽃 파랑",body:"#2f6fd0",hat:"#f2f2f2",legs:"#1b2b55"},{name:"라벤더",body:"#8e5bd6",hat:"#ffd36b",legs:"#f2f2f2"},{name:"진저 브라운",body:"#a0612d",hat:"#c8102e",legs:"#f6e3c4"},{name:"핑크 캔디",body:"#e86a92",hat:"#f2f2f2",legs:"#c8102e"},{name:"골드",body:"#d9a433",hat:"#7a1e24",legs:"#f2f2f2"},{name:"한밤 네이비",body:"#1d2a55",hat:"#ffd36b",legs:"#c8102e"}],Y6=["#ffd9c0","#f1c19a","#d79b6e","#a56a43","#7a4a2a"],g5=(J,Z={})=>new q8({color:J,roughness:0.6,...Z});function jZ(J=W6[0],Z=Y6[0]){let Q=new l0,$=new l0;Q.add($);let W={body:g5(J.body,{roughness:0.75}),hat:g5(J.hat,{roughness:0.8}),legs:g5(J.legs,{roughness:0.7}),skin:g5(Z,{roughness:0.55}),white:g5("#f7f7f2",{roughness:0.95}),dark:g5("#1a1414",{roughness:0.4}),gold:g5("#e8b64a",{metalness:1,roughness:0.3}),cheek:g5("#ff8f9a",{roughness:0.6,transparent:!0,opacity:0.55}),shoe:g5("#5b2f1a",{roughness:0.5})},Y=(D,M,O,C,A,k=$)=>{let L=new U0(D,M);return L.position.set(O,C,A),L.castShadow=!0,k.add(L),L},K=[];for(let D of[1,-1]){let M=new l0;M.position.set(D*0.13,0.62,0),$.add(M),Y(new x5(0.1,0.32,4,10),W.legs,0,-0.26,0,M);let O=Y(new x5(0.09,0.16,4,10),W.shoe,0,-0.5,0.06,M);O.rotation.x=Math.PI/2;let C=Y(new S8(0.06,0.18,8),W.shoe,0,-0.44,0.25,M);C.rotation.x=-0.6,K.push(M)}let X=Y(new M6([new t(0,0),new t(0.4,0),new t(0.36,0.2),new t(0.3,0.45),new t(0.26,0.62),new t(0.12,0.7),new t(0,0.7)],20),W.body,0,0.6,0);for(let D=0;D<10;D++){let M=D/10*Math.PI*2,O=Y(new S8(0.09,0.16,4),W.body,Math.sin(M)*0.36,0.56,Math.cos(M)*0.36);O.rotation.x=Math.PI}Y(new p8(0.33,0.33,0.08,20),W.dark,0,0.83,0),Y(new b8(0.14,0.11,0.04),W.gold,0,0.83,0.33);for(let D=0;D<3;D++)Y(new N8(0.03,8,6),W.gold,0,0.98+D*0.1,0.27-D*0.03);let H=Y(new P8(0.15,0.06,8,16),W.white,0,1.28,0);H.rotation.x=Math.PI/2;let q=[];for(let D of[1,-1]){let M=new l0;M.position.set(D*0.3,1.18,0),$.add(M);let O=Y(new x5(0.075,0.3,4,10),W.body,D*0.04,-0.2,0,M);O.rotation.z=D*0.15,Y(new N8(0.08,12,10),W.skin,D*0.07,-0.44,0,M),Y(new P8(0.07,0.03,6,12),W.white,D*0.065,-0.37,0,M).rotation.x=Math.PI/2,q.push(M)}let G=new l0;G.position.y=1.62,$.add(G),Y(new N8(0.32,24,18),W.skin,0,0,0,G);for(let D of[1,-1]){Y(new N8(0.045,10,8),W.dark,D*0.11,0.03,0.28,G),Y(new N8(0.015,6,4),W.white,D*0.1+0.012,0.05,0.32,G);let M=Y(new N8(0.06,10,8),W.cheek,D*0.19,-0.07,0.24,G);M.scale.set(1,0.6,0.4),M.castShadow=!1;let O=Y(new S8(0.08,0.32,10),W.skin,D*0.34,0.06,-0.02,G);O.rotation.z=D*-1.25,O.rotation.x=-0.25}Y(new N8(0.05,10,8),W.skin,0,-0.03,0.31,G);let V=Y(new P8(0.07,0.014,6,16,Math.PI),W.dark,0,-0.1,0.285,G);V.rotation.z=Math.PI;let U=new l0;U.position.y=0.18,G.add(U);let F=Y(new P8(0.3,0.07,10,24),W.white,0,0,0,U);F.rotation.x=Math.PI/2;let N=new l0;U.add(N),Y(new S8(0.3,0.75,20,3),W.hat,0,0.37,0,N);let R=Y(new N8(0.09,12,10),W.white,0,0.76,0,N);N.rotation.x=-0.35;let E=Y(new N8(0.05,10,8),W.gold,0,0.82,0,N);return E.visible=!1,Q.userData={body:$,legs:K,arms:q,head:G,hatTip:N,pom:R,mats:W,phase:Math.random()*10},Q}function EW(J,Z,Q){let $=J.userData.mats;if($.body.color.set(Z.body),$.hat.color.set(Z.hat),$.legs.color.set(Z.legs),Q)$.skin.color.set(Q)}function o9(J,Z,Q,$=!1,W=0){let Y=J.userData;Y.phase+=Z*(4+Q*8)*(Q>0.02?1:0.3);let K=Y.phase,X=Math.sin(K)*0.7*Q;if($)Y.legs[0].rotation.x=-0.5,Y.legs[1].rotation.x=0.3,Y.arms[0].rotation.z=2.4,Y.arms[1].rotation.z=-2.4;else Y.legs[0].rotation.x=X,Y.legs[1].rotation.x=-X,Y.arms[0].rotation.x=-X*0.8,Y.arms[1].rotation.x=X*0.8,Y.arms[0].rotation.z=0.08,Y.arms[1].rotation.z=W>0?-2.6+Math.sin(K*3)*0.35:-0.08;Y.body.position.y=$?0:Math.abs(Math.sin(K))*0.07*Q+Math.sin(K*0.5)*0.01,Y.body.rotation.z=Math.sin(K)*0.04*Q,Y.head.rotation.y=Math.sin(K*0.21)*0.15*(1-Q),Y.hatTip.rotation.z=Math.sin(K)*0.18*Q+Math.sin(K*0.3)*0.05,Y.hatTip.rotation.x=-0.35-Q*0.25}var $9=Math.PI*2;class DW{constructor(J=6000){this.max=J,this.pos=new Float32Array(J*3),this.col=new Float32Array(J*3),this.vel=new Float32Array(J*3),this.base=new Float32Array(J*3),this.life=new Float32Array(J),this.maxLife=new Float32Array(J),this.drag=new Float32Array(J),this.grav=new Float32Array(J),this.next=0;let Z=new V8;Z.setAttribute("position",new O8(this.pos,3).setUsage(oJ)),Z.setAttribute("color",new O8(this.col,3).setUsage(oJ)),this.points=new p9(Z,new s7({size:0.42,map:_6(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:j5,sizeAttenuation:!0})),this.points.frustumCulled=!1}emit(J,Z,Q,$,{drag:W=0,grav:Y=0}={}){let K=this.next;this.next=(this.next+1)%this.max,this.pos.set([J.x,J.y,J.z],K*3),this.vel.set([Z.x,Z.y,Z.z],K*3),this.base.set([Q.r,Q.g,Q.b],K*3),this.life[K]=$,this.maxLife[K]=$,this.drag[K]=W,this.grav[K]=Y}update(J,Z){for(let Q=0;Q<this.max;Q++){if(this.life[Q]<=0){if(this.col[Q*3]!==0)this.col[Q*3]=this.col[Q*3+1]=this.col[Q*3+2]=0;continue}this.life[Q]-=J;let $=Q*3,W=Math.exp(-this.drag[Q]*J);this.vel[$]*=W,this.vel[$+1]=this.vel[$+1]*W-this.grav[Q]*J,this.vel[$+2]*=W,this.pos[$]+=this.vel[$]*J,this.pos[$+1]+=this.vel[$+1]*J,this.pos[$+2]+=this.vel[$+2]*J;let Y=Math.max(0,this.life[Q]/this.maxLife[Q]),K=Y<0.35?Math.sin(Z*40+Q)>0?1:0.2:1,X=Y*Y*K;this.col[$]=this.base[$]*X,this.col[$+1]=this.base[$+1]*X,this.col[$+2]=this.base[$+2]*X}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0}}var QJ=[[2,0.35,0.35],[2,1.5,0.4],[0.4,1.9,0.8],[0.5,1,2.2],[1.8,0.6,1.9],[1.8,1.8,1.8]];function NW(J,Z){let Q=new DW(9000);J.add(Q.points);let $=[],W=new h5("#ffffff",0,140,1.6);W.userData.t=9,J.add(W);let Y=new w,K=new P0;function X(A,k=0){$.push({p:A.clone(),v:new w((Math.random()-0.5)*4,24+Math.random()*8,(Math.random()-0.5)*4),fuse:1.3+Math.random()*0.6,delay:k,col:QJ[Math.floor(Math.random()*QJ.length)],col2:QJ[Math.floor(Math.random()*QJ.length)],type:Math.floor(Math.random()*4),launched:!1})}function H(A){let[L,v,z]=A.col;W.color.setRGB(L,v,z).multiplyScalar(0.3),W.position.copy(A.p),W.userData.t=0;for(let B=0;B<260;B++){let S;if(A.type===1){let p=B/260*$9;S=Y.set(Math.cos(p),Math.sin(p)*0.3+(Math.random()-0.5)*0.08,Math.sin(p)).normalize()}else if(A.type===2){let p=B/260*$9,n=16*Math.sin(p)**3,m=13*Math.cos(p)-5*Math.cos(2*p)-2*Math.cos(3*p)-Math.cos(4*p);S=Y.set(n/17,m/17,(Math.random()-0.5)*0.1)}else{let p=Math.random()*2-1,n=Math.random()*$9,m=Math.sqrt(1-p*p);S=Y.set(m*Math.cos(n),p,m*Math.sin(n))}let x=A.type===2?11:12+Math.random()*3,h=B%3===0?A.col2:A.col;Q.emit(A.p,S.clone().multiplyScalar(x),K.setRGB(h[0],h[1],h[2]),1.8+Math.random()*0.9,{drag:1.6,grav:3.2})}if(A.type===3)for(let B=0;B<140;B++){let S=Math.random()*2-1,x=Math.random()*$9,h=Math.sqrt(1-S*S);Q.emit(A.p,Y.set(h*Math.cos(x),S,h*Math.sin(x)).multiplyScalar(6),K.setRGB(1.8,1.3,0.5),3.2,{drag:1,grav:2.2})}Z?.boom(A.p)}let q=new p8(0.42,0.3,0.85,14,1,!0),G=new q8({color:"#ffb35c",emissive:"#ff8a2a",emissiveIntensity:3.2,side:v5,roughness:0.6}),V=new a8({color:new P0(6,4,1.5)}),U=[];function F(A,k){let L=new l0;L.add(new U0(q,G));let v=new U0(new N8(0.1,8,6),V);if(v.position.y=-0.38,L.add(v),L.position.copy(A),J.add(L),U.push({g:L,rising:k,seed:Math.random()*100,drift:new w((Math.random()-0.5)*0.6,0,(Math.random()-0.5)*0.6),target:38+Math.random()*34}),U.length>80){let z=U.shift();J.remove(z.g)}}let N=new l0;{let A=new q8({color:"#c41e2e",roughness:0.35,metalness:0.25}),k=new q8({color:"#e8b64a",metalness:1,roughness:0.25}),L=new U0(new b8(2.4,1,1.5),A);L.position.y=0.9,N.add(L);let v=new U0(new b8(0.4,1,1.5),A);v.position.set(-1.1,1.6,0),N.add(v);let z=new U0(new p8(0.5,0.5,1.5,16,1,!1,0,Math.PI),A);z.rotation.x=Math.PI/2,z.position.set(1.2,0.9,0),N.add(z);for(let l of[0.6,-0.6]){let E0=new U0(new P8(1.5,0.06,6,30,Math.PI*0.7),k);E0.rotation.z=Math.PI*1.15,E0.position.set(0.2,1.2,l),N.add(E0)}let B=new l0,S=new U0(new N8(0.6,16,12),A);S.scale.set(1,1.15,1),B.add(S);let x=new U0(new N8(0.32,16,12),new q8({color:"#f1c19a"}));x.position.y=0.85,B.add(x);let h=new U0(new N8(0.32,16,12),new q8({color:"#f7f7f2",roughness:1}));h.scale.set(1,1.2,0.8),h.position.set(0.12,0.62,0),B.add(h);let p=new U0(new S8(0.3,0.6,16),A);p.position.y=1.25,p.rotation.z=0.4,B.add(p);let n=new U0(new N8(0.1,8,6),h.material);n.position.set(-0.22,1.5,0),B.add(n),B.position.set(-0.4,1.9,0),N.add(B);let m=new U0(new N8(0.6,14,10),new q8({color:"#7a5a3a",roughness:1}));m.position.set(-0.9,1.9,0.2),N.add(m),[[8.4,0],[5.9,0.75],[5.9,-0.75],[3.4,0.75],[3.4,-0.75]].forEach(([l,E0],D0)=>{let f0=vZ(D0===0);f0.scale.setScalar(0.9),f0.position.set(l,0.2,E0),f0.userData.phase=D0,N.add(f0)}),N.visible=!1,N.scale.setScalar(1.3),J.add(N)}let R=-1,E=26,D=[],M=new b8(0.6,0.4,0.04),O=new q8({color:"#fff6e4",emissive:"#ffe2a8",emissiveIntensity:0.6});function C(A,k){let L=new U0(M,O),v=new U0(new Z6(0.07,12),new a8({color:new P0(2.5,0.2,0.2)}));v.position.z=0.025,L.add(v),L.position.copy(A),J.add(L),D.push({m:L,from:A.clone(),to:k.clone(),t:0})}return{fireworksShow(A){for(let L=0;L<9;L++){let v=A.clone().add(new w((Math.random()-0.5)*30,0,(Math.random()-0.5)*30));X(v,L*0.55+Math.random()*0.3)}},launchLantern(A){F(A.clone().add(new w(0,2.2,0)),!0)},restoreLanterns(A){for(let k=0;k<A;k++){let L=Math.random()*$9,v=10+Math.random()*45;F(new w(Math.cos(L)*v,36+Math.random()*34,Math.sin(L)*v),!1)}},callSleigh(){if(R>=0)return!1;return R=0,N.visible=!0,Z?.sleighBells(E),!0},sendLetter:C,update(A,k){for(let L=$.length-1;L>=0;L--){let v=$[L];if(v.delay>0){v.delay-=A;continue}if(!v.launched)v.launched=!0,Z?.whoosh();if(v.v.y-=9*A,v.p.addScaledVector(v.v,A),v.fuse-=A,Q.emit(v.p,Y.set((Math.random()-0.5)*1.5,-2,(Math.random()-0.5)*1.5),K.setRGB(2.5,1.6,0.7),0.6,{drag:2}),v.fuse<=0)H(v),$.splice(L,1)}W.userData.t+=A,W.intensity=Math.max(0,1-W.userData.t/0.9)*700;for(let L of U){let v=L.g.position.y;if(L.rising&&v<L.target)L.g.position.y+=A*(1+Math.min(1.5,(v-2)*0.05));else L.rising=!1,L.g.position.y+=Math.sin(k*0.3+L.seed)*0.004;L.g.position.x+=(L.drift.x+Math.sin(k*0.4+L.seed)*0.25)*A,L.g.position.z+=(L.drift.z+Math.cos(k*0.35+L.seed)*0.25)*A,L.g.rotation.y+=A*0.2,L.g.children[1].scale.setScalar(0.85+Math.sin(k*12+L.seed)*0.15)}if(R>=0){R+=A;let L=R/E,v=L*$9*1.25-Math.PI/2,z=46-L*10,B=16+Math.sin(L*Math.PI)*14+L*30,S=new w(Math.cos(v)*z,B,Math.sin(v)*z),x=new w(Math.cos(v+0.05)*z,B+0.2,Math.sin(v+0.05)*z);N.position.copy(S),N.lookAt(x),N.rotateY(-Math.PI/2),N.rotation.z+=Math.sin(k*2)*0.03;for(let p of N.children)if(p.userData.phase!==void 0)p.position.y=0.2+Math.sin(k*6+p.userData.phase)*0.25;let h=S.clone().addScaledVector(x.sub(S).normalize(),-2);for(let p=0;p<10;p++)Q.emit(h,Y.set((Math.random()-0.5)*1.5,(Math.random()-0.5)*1.5-1,(Math.random()-0.5)*1.5),K.setRGB(3,2.3,0.9),2.4,{drag:0.6,grav:0.4});if(L>=1)R=-1,N.visible=!1}for(let L=D.length-1;L>=0;L--){let v=D[L];v.t+=A/4;let z=Math.min(1,v.t),B=z*z*(3-2*z);if(v.m.position.lerpVectors(v.from,v.to,B),v.m.position.y+=Math.sin(z*Math.PI)*8,v.m.rotation.set(Math.sin(k*3)*0.3,k*2,Math.cos(k*2)*0.2),Math.random()<0.6)Q.emit(v.m.position,Y.set(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5),K.setRGB(2.4,2.2,1.5),1.2,{drag:1});if(z>=1)J.remove(v.m),D.splice(L,1)}Q.update(A,k)}}}var Uq={C:0,D:2,E:4,F:5,G:7,A:9,B:11},Vq=(J)=>12*(Number(J.at(-1))+1)+Uq[J[0]]+(J[1]==="#"?1:J[1]==="b"?-1:0),fZ=(J)=>440*Math.pow(2,(J-69)/12),Fq={C:{v:[55,60,64],b:36},F:{v:[57,60,65],b:41},G:{v:[55,59,62],b:43},G7:{v:[53,59,62],b:43},D7:{v:[54,57,60],b:38},Am:{v:[57,60,64],b:45}};function OW(J){return J.trim().split(/\s+/).map((Z)=>{let[Q,$]=Z.split(":");return[Q==="R"?null:Vq(Q),Number($)]})}var RW=[{bpm:132,bar:4,oct:12,melody:OW(`
      E4:1 E4:1 E4:2  E4:1 E4:1 E4:2  E4:1 G4:1 C4:1.5 D4:0.5  E4:4
      F4:1 F4:1 F4:1.5 F4:0.5  F4:1 E4:1 E4:1 E4:0.5 E4:0.5  E4:1 D4:1 D4:1 E4:1  D4:2 G4:2
      E4:1 E4:1 E4:2  E4:1 E4:1 E4:2  E4:1 G4:1 C4:1.5 D4:0.5  E4:4
      F4:1 F4:1 F4:1.5 F4:0.5  F4:1 E4:1 E4:1 E4:0.5 E4:0.5  G4:1 G4:1 F4:1 D4:1  C4:4`),chords:"C C C C F C D7 G C C C C F C G7 C".split(" "),jingle:!0},{bpm:84,bar:3,oct:12,melody:OW(`
      G4:1.5 A4:0.5 G4:1 E4:3  G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 B4:3  C5:2 C5:1 G4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1 E4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 F5:1.5 D5:0.5 B4:1  C5:3 E5:3
      C5:1 G4:1 E4:1 G4:1.5 F4:0.5 D4:1  C4:6`),chords:"C C C C G7 G7 C C F F C C F F C C G7 G7 C C C G7 C C".split(" "),jingle:!1}];function MW(){let J=null,Z,Q,$,W,Y,K=!0,X=null,H={song:0,bar:0,time:0,events:null};function q(){if(J)return;let M=window.AudioContext||window.webkitAudioContext;if(!M)return;J=new M,Z=J.createDynamicsCompressor(),Z.threshold.value=-14,Z.ratio.value=4;let O=J.createGain();O.gain.value=0.85,Z.connect(O).connect(J.destination),W=J.createConvolver();let C=J.sampleRate*3,A=J.createBuffer(2,C,J.sampleRate);for(let v=0;v<2;v++){let z=A.getChannelData(v);for(let B=0;B<C;B++)z[B]=(Math.random()*2-1)*Math.pow(1-B/C,3.2)}W.buffer=A;let k=J.createGain();k.gain.value=0.32,W.connect(k).connect(Z),Q=J.createGain(),Q.gain.value=K?0.42:0,Q.connect(Z),Q.connect(W),$=J.createGain(),$.gain.value=0.7,$.connect(Z),$.connect(W),Y=J.createBuffer(1,J.sampleRate*2,J.sampleRate);let L=Y.getChannelData(0);for(let v=0;v<L.length;v++)L[v]=Math.random()*2-1}function G(M,O,C=0.25,A=1.8,k=Q){let L=fZ(O),v=J.createOscillator();v.frequency.value=L;let z=J.createOscillator();z.frequency.value=L*3.5;let B=J.createGain();B.gain.setValueAtTime(L*2.2,M),B.gain.exponentialRampToValueAtTime(L*0.05,M+A*0.7),z.connect(B).connect(v.frequency);let S=J.createGain();S.gain.setValueAtTime(0,M),S.gain.linearRampToValueAtTime(C,M+0.004),S.gain.exponentialRampToValueAtTime(0.0005,M+A),v.connect(S).connect(k);let x=J.createOscillator();x.frequency.value=L*2;let h=J.createGain();h.gain.setValueAtTime(C*0.25,M),h.gain.exponentialRampToValueAtTime(0.0005,M+A*0.4),x.connect(h).connect(k);for(let p of[v,z,x])p.start(M),p.stop(M+A+0.05)}function V(M,O,C){let A=J.createBiquadFilter();A.type="lowpass",A.frequency.value=1100,A.Q.value=0.4;let k=J.createGain();k.gain.setValueAtTime(0,M),k.gain.linearRampToValueAtTime(0.05,M+0.35),k.gain.setValueAtTime(0.05,M+C-0.2),k.gain.linearRampToValueAtTime(0,M+C+0.25),A.connect(k).connect(Q);for(let L of O)for(let v of[-7,7]){let z=J.createOscillator();z.type="sawtooth",z.frequency.value=fZ(L),z.detune.value=v,z.connect(A),z.start(M),z.stop(M+C+0.3)}}function U(M,O,C){let A=J.createOscillator();A.type="triangle",A.frequency.value=fZ(O);let k=J.createGain();k.gain.setValueAtTime(0,M),k.gain.linearRampToValueAtTime(0.22,M+0.01),k.gain.exponentialRampToValueAtTime(0.01,M+C),A.connect(k).connect(Q),A.start(M),A.stop(M+C+0.05)}function F(M,O,{type:C="highpass",freq:A=6000,q:k=0.7,vel:L=0.08,dest:v=Q,sweep:z}={}){let B=J.createBufferSource();B.buffer=Y;let S=J.createBiquadFilter();if(S.type=C,S.frequency.setValueAtTime(A,M),z)S.frequency.exponentialRampToValueAtTime(z,M+O);S.Q.value=k;let x=J.createGain();x.gain.setValueAtTime(L,M),x.gain.exponentialRampToValueAtTime(0.0005,M+O),B.connect(S).connect(x).connect(v),B.start(M,Math.random()*1.5),B.stop(M+O+0.02)}function N(M){let O=[],C=0;for(let[A,k]of M.melody){let L=Math.floor(C/M.bar+0.000001);(O[L]||=[]).push({m:A,at:C-L*M.bar,d:k}),C+=k}return O}function R(){let M=RW[H.song];if(!H.events)H.events=N(M);let O=60/M.bpm,C=H.time,A=Fq[M.chords[H.bar]],k=M.bar*O;if(V(C,A.v,k),M.bar===4)U(C,A.b,O*1.8),U(C+O*2,A.b+7,O*1.8);else U(C,A.b,k*0.9);for(let L of H.events[H.bar]||[]){if(L.m===null)continue;G(C+L.at*O,L.m+M.oct,0.2,Math.max(1.2,L.d*O*2))}if(M.jingle)for(let L=0;L<M.bar;L++)F(C+(L+0.5)*O,0.12,{vel:0.05});if(H.time+=k,H.bar++,H.bar>=M.chords.length)H.song=(H.song+1)%RW.length,H.bar=0,H.events=null,H.time+=O*2}function E(){if(!J)return;while(H.time<J.currentTime+0.6)R()}function D(){if(!J||X)return;H.time=J.currentTime+0.2,X=setInterval(E,120),E()}return{init(){if(q(),J?.state==="suspended")J.resume();D()},get musicOn(){return K},toggleMusic(){if(K=!K,J)Q.gain.setTargetAtTime(K?0.42:0,J.currentTime,0.3);return K},chime(){if(!J)return;let M=J.currentTime;[84,88,91,96].forEach((O,C)=>G(M+C*0.07,O,0.18,1.4,$))},magic(){if(!J)return;let M=J.currentTime;[79,83,86,91,95,98].forEach((O,C)=>G(M+C*0.09,O,0.12,1.6,$)),F(M,1.2,{type:"bandpass",freq:3000,sweep:9000,vel:0.05,dest:$})},whoosh(){if(!J)return;F(J.currentTime,1.1,{type:"bandpass",freq:500,sweep:3500,q:1.2,vel:0.12,dest:$})},boom(){if(!J)return;let M=J.currentTime;F(M,1.6,{type:"lowpass",freq:500,sweep:80,q:0.8,vel:0.5,dest:$});let O=J.createOscillator();O.frequency.setValueAtTime(110,M),O.frequency.exponentialRampToValueAtTime(35,M+0.5);let C=J.createGain();C.gain.setValueAtTime(0.4,M),C.gain.exponentialRampToValueAtTime(0.001,M+0.6),O.connect(C).connect($),O.start(M),O.stop(M+0.65);for(let A=0;A<14;A++)F(M+0.35+Math.random()*1.1,0.03,{freq:4000,vel:0.08,dest:$})},sleighBells(M){if(!J)return;let O=J.currentTime;for(let C=0;C<M*4;C++){let A=O+C*0.25+Math.random()*0.04,k=Math.sin(C/(M*4)*Math.PI);if(F(A,0.14,{freq:6500,vel:0.09*k,dest:$}),C%2===0)G(A,96+(C%4?4:0),0.05*k,0.4,$)}},step(){if(!J)return;F(J.currentTime,0.09,{type:"bandpass",freq:1400+Math.random()*900,q:0.9,vel:0.06,dest:$})},jump(){if(!J)return;G(J.currentTime,91,0.06,0.4,$)}}}var n8=(J)=>document.getElementById(J);function x0(J,Z={},...Q){let $=document.createElement(J);for(let[W,Y]of Object.entries(Z))if(W==="class")$.className=Y;else if(W==="text")$.textContent=Y;else if(W.startsWith("on"))$.addEventListener(W.slice(2),Y);else if(W==="style")$.style.cssText=Y;else $.setAttribute(W,Y);for(let W of Q)if(W!=null)$.append(W);return $}var Eq=null;function W9(...J){let Z=n8("modalBody");Z.replaceChildren(...J),n8("modal").hidden=!1,document.exitPointerLock?.();let Q=Z.querySelector("input, textarea");if(Q&&matchMedia("(pointer: fine)").matches)setTimeout(()=>Q.focus(),50)}function Y9(){n8("modal").hidden=!0,Eq?.()}function WJ(){return!n8("modal").hidden}n8("modalClose").addEventListener("click",Y9);n8("modal").addEventListener("pointerdown",(J)=>{if(J.target.id==="modal")Y9()});var zW;function g8(J,Z=2600){let Q=n8("toast");Q.textContent=J,Q.hidden=!1,clearTimeout(zW),zW=setTimeout(()=>Q.hidden=!0,Z)}var a9=[{id:"night",name:"눈 내리는 밤",css:"design-night"},{id:"red",name:"산타 레드",css:"design-red"},{id:"forest",name:"눈 덮인 숲",css:"design-forest"}],$J={to:20,from:20,msg:300};function Dq(J){let Z=new TextEncoder().encode(JSON.stringify(J)),Q="";return Z.forEach(($)=>Q+=String.fromCharCode($)),btoa(Q).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function yZ(J){try{let Z=J.replace(/-/g,"+").replace(/_/g,"/"),Q=atob(Z+"=".repeat((4-Z.length%4)%4)),$=Uint8Array.from(Q,(X)=>X.charCodeAt(0)),W=JSON.parse(new TextDecoder().decode($)),Y=(X,H)=>typeof X==="string"?X.slice(0,H):"",K={to:Y(W.to,$J.to),from:Y(W.from,$J.from),msg:Y(W.msg,$J.msg),d:Y(W.d,10)};if(!a9.some((X)=>X.id===K.d))K.d="night";return K.msg?K:null}catch{return null}}function BW(J){return`${location.href.split("#")[0]}#card=${Dq(J)}`}function YJ(J,Z){let Q=n8("cardView"),$=n8("card3d");$.classList.remove("open");let W=a9.find((Y)=>Y.id===J.d)||a9[0];n8("ccFront").className=`cc-front ${W.css}`,n8("ciTo").textContent=J.to?`${J.to}에게`:"",n8("ciMsg").textContent=J.msg,n8("ciFrom").textContent=J.from?`— ${J.from}`:"",Q.hidden=!1,$.onclick=()=>$.classList.toggle("open"),setTimeout(()=>$.classList.add("open"),900),n8("cardEnter").onclick=()=>{Q.hidden=!0,Z?.()}}var KJ=$J,F5={get(J,Z){try{let Q=localStorage.getItem("snowglow."+J);return Q==null?Z:JSON.parse(Q)}catch{return Z}},set(J,Z){try{localStorage.setItem("snowglow."+J,JSON.stringify(Z))}catch{}}};var w8=(J)=>document.getElementById(J),xZ=()=>new Promise((J)=>requestAnimationFrame(()=>J())),r9=(J)=>w8("loadBar").style.width=`${Math.round(J*100)}%`,_W=location.hash.startsWith("#card=")?yZ(location.hash.slice(6)):null;if(_W)YJ(_W);addEventListener("hashchange",()=>{let J=location.hash.startsWith("#card=")?yZ(location.hash.slice(6)):null;if(J)Y9(),YJ(J)});var q9=matchMedia("(pointer: coarse)").matches,t8=F5.get("lowQuality",q9),k6=w8("scene"),e8=new KZ({canvas:k6,antialias:!1,powerPreference:"high-performance"});e8.setPixelRatio(Math.min(devicePixelRatio,t8?1.25:2));e8.setSize(innerWidth,innerHeight);e8.toneMapping=g7;e8.toneMappingExposure=1.05;e8.shadowMap.enabled=!0;e8.shadowMap.type=Q$;var _5=new b9;_5.fog=new c7(new P0().setRGB(0.1,0.09,0.21,U$),0.0042);var Nq=new v9(e8);_5.environment=Nq.fromScene(new PZ,0.04).texture;_5.environmentIntensity=0.18;var u8=new d8(55,innerWidth/innerHeight,0.1,3000);u8.position.set(0,30,70);var Oq=new h8(1,1,{type:r5,samples:t8?0:4}),P6=new LZ(e8,Oq);P6.addPass(new CZ(_5,u8));var wW=new B6(new t(innerWidth,innerHeight),0.85,0.55,0.95);P6.addPass(wW);var IW=new d9({uniforms:{tDiffuse:{value:null},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = vUv - 0.5;
      c.rgb *= mix(1.0, 0.55, smoothstep(0.25, 0.85, dot(d, d) * 2.2));
      c.rgb = mix(c.rgb, c.rgb * vec3(1.02, 1.0, 1.06), 0.5);
      c.rgb += (h(vUv * 1000.0 + uTime) - 0.5) * 0.012;
      gl_FragColor = c;
    }`});P6.addPass(IW);P6.addPass(new kZ);function pZ(){let J=Math.min(devicePixelRatio,t8?1.25:2);e8.setPixelRatio(J),e8.setSize(innerWidth,innerHeight),P6.setPixelRatio(J),P6.setSize(innerWidth,innerHeight),u8.aspect=innerWidth/innerHeight,u8.fov=innerWidth<innerHeight?68:55,u8.updateProjectionMatrix()}addEventListener("resize",pZ);pZ();var D5=MW(),Y5,hZ,u5,b0={pos:new w(2,0,12),vel:new w,vy:0,grounded:!0,facing:Math.PI,stepDist:0},z8={yaw:0.15,pitch:0.3,dist:q9?11:9.5,target:new w},K9,TW=[],LW=["루루","토리","모카","보리","하루","솜이","별이","단비","콩이","누리","도토","라온","봉구리","라비나"];async function Rq(){r9(0.05);try{await Promise.race([Promise.all([document.fonts.load("64px Jua"),document.fonts.load('16px "Gowun Dodum"')]),new Promise((W)=>setTimeout(W,2500))])}catch{}r9(0.15),await xZ(),Y5=VW(_5,{lowQuality:t8}),r9(0.55),await xZ(),hZ=FW(t8?4000:12000),_5.add(hZ.points),u5=NW(_5,D5);let J=F5.get("wishes",[]);u5.restoreLanterns(Math.min(40,14+J.length));let Z=F5.get("look",{outfit:0,skin:0});K9=jZ(W6[Z.outfit]||W6[0],Y6[Z.skin]||Y6[0]),_5.add(K9);let Q=p5(77);for(let W=0;W<LW.length;W++){let Y=jZ(W6[W%W6.length],Y6[W%Y6.length]),K=Q()*Math.PI*2,X=9+Q()*12;Y.position.set(Math.cos(K)*X,0,Math.sin(K)*X);let H=c9(`요정 ${LW[W]}`,{scale:0.6,accent:"rgba(255,255,255,0.35)"});H.position.y=2.75,Y.add(H),_5.add(Y),TW.push({elf:Y,tag:H,target:Y.position.clone(),wait:Q()*4,speed:1.3+Q()*0.8})}r9(0.7),await xZ();try{await e8.compileAsync(_5,u8)}catch{}r9(1);let $=w8("enterBtn");$.disabled=!1,$.textContent="마을 입장하기",e8.setAnimationLoop(Iq)}var r8=new Set,W5={x:0,y:0,id:null},t9=!1,C6=0,Mq=(J)=>/^(INPUT|TEXTAREA)$/.test(J.target.tagName);addEventListener("keydown",(J)=>{if(Mq(J)||!t9)return;if(WJ()){if(J.code==="Escape")Y9();return}if(r8.add(J.code),J.code==="Space")J.preventDefault(),yW();if(J.code==="KeyE"||J.code==="Enter")xW();if(J.code==="KeyM")bW()});addEventListener("keyup",(J)=>r8.delete(J.code));addEventListener("blur",()=>r8.clear());var L5=null;k6.addEventListener("pointerdown",(J)=>{if(L5)return;L5={id:J.pointerId,x:J.clientX,y:J.clientY},k6.setPointerCapture(J.pointerId)});k6.addEventListener("pointermove",(J)=>{if(!L5||L5.id!==J.pointerId)return;let Z=q9?0.008:0.005;z8.yaw-=(J.clientX-L5.x)*Z,z8.pitch=u7.clamp(z8.pitch+(J.clientY-L5.y)*Z,0.05,1.25),L5.x=J.clientX,L5.y=J.clientY});var SW=(J)=>{if(L5?.id===J.pointerId)L5=null};k6.addEventListener("pointerup",SW);k6.addEventListener("pointercancel",SW);k6.addEventListener("wheel",(J)=>{z8.dist=u7.clamp(z8.dist+J.deltaY*0.01,4,24)},{passive:!0});var H9=w8("joystick"),vW=w8("joyKnob");function jW(J){let Z=H9.getBoundingClientRect(),Q=J.clientX-(Z.left+Z.width/2),$=J.clientY-(Z.top+Z.height/2),W=Z.width*0.38,Y=Math.hypot(Q,$);if(Y>W)Q*=W/Y,$*=W/Y;vW.style.transform=`translate(${Q}px, ${$}px)`,W5.x=Q/W,W5.y=$/W}H9.addEventListener("pointerdown",(J)=>{W5.id=J.pointerId,H9.setPointerCapture(J.pointerId),jW(J)});H9.addEventListener("pointermove",(J)=>{if(W5.id===J.pointerId)jW(J)});var fW=(J)=>{if(W5.id!==J.pointerId)return;W5.id=null,W5.x=W5.y=0,vW.style.transform=""};H9.addEventListener("pointerup",fW);H9.addEventListener("pointercancel",fW);w8("jumpBtn").addEventListener("pointerdown",(J)=>{J.preventDefault(),yW()});function yW(){if(!b0.grounded)return;b0.vy=7.2,b0.grounded=!1,D5.jump()}var HJ=null,XJ=w8("actionBtn");XJ.addEventListener("click",xW);function zq(J){if(J===HJ)return;if(HJ=J,!J){XJ.hidden=!0;return}XJ.replaceChildren(...q9?[]:[x0("kbd",{text:"E"})],J.label),XJ.hidden=!1}var qJ=0,Bq=["반짝반짝 컬러","따뜻한 물결","무지개","빨강·초록 깜빡이","눈꽃 반짝임"];function xW(){if(!HJ||WJ())return;switch(D5.chime(),HJ.id){case"card":return _q();case"letter":return Lq();case"wish":return Cq();case"mirror":return hW();case"tree":{let J=Y5.cycleTree();return g8(`\uD83C\uDF84 트리 불빛: ${Bq[J]}`)}case"fireworks":{if(qJ>0)return g8("불꽃을 준비하고 있어요. 잠시 후 다시 눌러 주세요!");return qJ=8,u5.fireworksShow(new w(0,0,0)),g8("\uD83C\uDF86 하늘을 올려다보세요!")}case"sleigh":{if(Y5.ringBell(),u5.callSleigh())g8("\uD83D\uDEF7 딸랑딸랑~ 산타 썰매가 마을 위를 날아요!",3500);else g8("산타가 이미 하늘을 날고 있어요!");return}}}function X9(J,Z){return x0("label",{class:"field"},x0("span",{text:J}),Z)}function _q(){let J="night",Z=x0("input",{maxlength:KJ.to,placeholder:"예) 엄마, 지민이"}),Q=x0("input",{maxlength:KJ.from,placeholder:"보내는 사람"}),$=x0("textarea",{rows:5,maxlength:KJ.msg,placeholder:"메리 크리스마스! 올해도 고마웠어요."}),W=x0("div",{class:"designs"});a9.forEach((q)=>{let G=x0("button",{type:"button",class:`${q.css}${q.id===J?" sel":""}`,text:q.name,style:"position:relative;overflow:hidden"});G.addEventListener("click",()=>{J=q.id,W.querySelectorAll("button").forEach((V)=>V.classList.toggle("sel",V===G))}),W.append(G)});let Y=x0("div"),K=()=>({to:Z.value.trim(),from:Q.value.trim(),msg:$.value.trim(),d:J}),X=x0("button",{class:"btn-ghost",type:"button",text:"미리보기"});X.addEventListener("click",()=>{let q=K();if(!q.msg)return g8("카드에 쓸 말을 적어 주세요");Y9(),YJ(q)});let H=x0("button",{class:"btn-primary",type:"button",text:"카드 링크 만들기"});H.addEventListener("click",async()=>{let q=K();if(!q.msg)return g8("카드에 쓸 말을 적어 주세요");let G=BW(q),V=x0("button",{class:"btn-primary",type:"button",text:"링크 복사"});V.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(G),g8("링크를 복사했어요. 친구에게 보내 보세요!")}catch{g8("복사가 막혀 있어요. 아래 링크를 직접 복사해 주세요")}});let U=navigator.share?x0("button",{class:"btn-ghost",type:"button",text:"공유하기"}):null;U?.addEventListener("click",()=>navigator.share({title:"크리스마스 카드가 도착했어요",url:G}).catch(()=>{})),Y.replaceChildren(x0("div",{class:"share-box",text:G}),x0("div",{class:"row end"},U,V));let F=Y5.hotspots.find((N)=>N.id==="card").pos;u5.sendLetter(F.clone().setY(2),F.clone().setY(40).multiplyScalar(1.2)),D5.magic()}),W9(x0("h2",{text:"\uD83D\uDC8C 크리스마스 카드"}),x0("p",{class:"lead",text:"카드를 쓰면 링크가 만들어져요. 받은 사람이 링크를 열면 카드가 입체로 펼쳐져요. 내용은 링크 안에만 담기고 서버에 저장되지 않아요."}),x0("div",{class:"row"},X9("받는 사람",Z),X9("보내는 사람",Q)),X9("메시지",$),x0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"카드 디자인"}),W,x0("div",{class:"row end"},X,H),Y),Z.parentElement.style.flex=Q.parentElement.style.flex="1"}var CW=[(J)=>`${J}, 편지 정말 잘 받았단다! 올해 착하게 지낸 거 산타는 다 알고 있지. 크리스마스 밤에 루돌프와 함께 꼭 들를게. 호호호!`,(J)=>`사랑하는 ${J}에게. 네 편지를 읽고 요정들이 모두 박수를 쳤단다. 따뜻한 코코아 마시면서 기다려 주렴. 메리 크리스마스!`,(J)=>`${J}의 소원을 선물 목록 맨 위에 적어 두었어. 루돌프 코가 반짝이는 밤, 하늘을 한번 올려다보렴!`,(J)=>`고마워요 ${J}! 북극은 오늘도 눈이 펑펑 온단다. 네가 보낸 따뜻한 마음 덕분에 썰매가 더 빨리 날 것 같구나.`];function Lq(){let J=x0("input",{maxlength:20,placeholder:"이름"}),Z=x0("textarea",{rows:6,maxlength:400,placeholder:"산타 할아버지, 저는 올해…"}),Q=x0("div"),$=x0("button",{class:"btn-primary",type:"button",text:"북극으로 보내기"});$.addEventListener("click",()=>{if(!Z.value.trim())return g8("편지 내용을 적어 주세요");$.disabled=!0;let W=Y5.hotspots.find((Y)=>Y.id==="letter").pos;u5.sendLetter(W.clone().setY(1.6),Y5.moonDir.clone().multiplyScalar(160).setY(70)),D5.magic(),F5.set("letters",F5.get("letters",0)+1),Q.replaceChildren(x0("p",{class:"lead",text:"✉️ 편지가 북극으로 날아가는 중…"})),setTimeout(()=>{let Y=J.value.trim()||"친구",K=CW[Math.floor(Math.random()*CW.length)](Y);Q.replaceChildren(x0("div",{class:"reply"},x0("b",{text:"\uD83C\uDF85 산타의 답장"}),x0("br"),K)),D5.chime()},3800)}),W9(x0("h2",{text:"✉️ 산타에게 편지"}),x0("p",{class:"lead",text:"갖고 싶은 선물이나 올해 있었던 일을 적어 보세요. 산타가 답장을 보내 줄 거예요."}),X9("이름",J),X9("편지",Z),x0("div",{class:"row end"},$),Q)}function Cq(){let J=F5.get("wishes",[]),Z=x0("input",{maxlength:60,placeholder:"예) 가족 모두 건강하게"}),Q=x0("ul",{class:"wish-list"}),$=()=>Q.replaceChildren(...J.slice(-6).reverse().map((K)=>x0("li",{text:`\uD83C\uDFEE ${K}`})));$();let W=x0("button",{class:"btn-primary",type:"button",text:"소원 등 날리기"}),Y=()=>{let K=Z.value.trim();if(!K)return g8("소원을 적어 주세요");J.push(K),F5.set("wishes",J.slice(-30)),Z.value="",$();let X=Y5.hotspots.find((H)=>H.id==="wish").pos;u5.launchLantern(X),D5.magic(),g8("\uD83C\uDFEE 소원 등이 하늘로 올라가요")};W.addEventListener("click",Y),Z.addEventListener("keydown",(K)=>{if(K.key==="Enter")Y()}),W9(x0("h2",{text:"\uD83C\uDFEE 소원 빌기"}),x0("p",{class:"lead",text:"소원을 적으면 등불이 되어 밤하늘로 올라가요. 내가 날린 등은 다음에 와도 하늘에 떠 있어요."}),X9("나의 소원",Z),x0("div",{class:"row end"},W),J.length?x0("p",{class:"lead",style:"margin:16px 0 0",text:"내가 빈 소원"}):null,Q)}function hW(){let J=F5.get("look",{outfit:0,skin:0}),Z=()=>{EW(K9,W6[J.outfit],Y6[J.skin]),F5.set("look",J)},Q=x0("div",{class:"swatches"});W6.forEach((W,Y)=>{let K=x0("button",{type:"button",title:W.name,style:`background:linear-gradient(135deg, ${W.hat} 0 45%, ${W.body} 45%)`});if(Y===J.outfit)K.classList.add("sel");K.addEventListener("click",()=>{J.outfit=Y,Q.querySelectorAll("button").forEach((X)=>X.classList.toggle("sel",X===K)),Z()}),Q.append(K)});let $=x0("div",{class:"swatches"});Y6.forEach((W,Y)=>{let K=x0("button",{type:"button",style:`background:${W}`});if(Y===J.skin)K.classList.add("sel");K.addEventListener("click",()=>{J.skin=Y,$.querySelectorAll("button").forEach((X)=>X.classList.toggle("sel",X===K)),Z()}),$.append(K)}),W9(x0("h2",{text:"\uD83E\uDDDD 요정 꾸미기"}),x0("p",{class:"lead",text:"옷과 피부색을 고르면 바로 바뀌어요."}),x0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"옷"}),Q,x0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"피부"}),$)}function kq(){let J=q9?[["이동","왼쪽 조이스틱"],["시점","화면 드래그"],["점프","점프 버튼"],["상호작용","노란 버튼"]]:[["이동","WASD / 방향키 (Shift 달리기)"],["시점","마우스 드래그 · 휠 확대"],["점프","Space"],["상호작용","E / Enter"],["음악","M"]];W9(x0("h2",{text:"❓ 마을 안내"}),x0("div",{class:"help-grid"},...J.flatMap(([Z,Q])=>[x0("b",{text:Z}),x0("span",{text:Q})])),x0("p",{class:"lead",style:"margin-top:16px",text:"광장 곳곳의 빛나는 표지판으로 가면 카드 쓰기, 산타에게 편지, 소원 등, 불꽃놀이, 산타 썰매, 트리 불빛 바꾸기를 할 수 있어요."}))}function bW(){let J=D5.toggleMusic();w8("btnMusic").classList.toggle("off",!J),g8(J?"\uD83C\uDFB5 음악 켜짐":"\uD83D\uDD07 음악 꺼짐",1200)}w8("btnMusic").addEventListener("click",bW);w8("btnElf").addEventListener("click",hW);w8("btnHelp").addEventListener("click",kq);w8("btnQuality").addEventListener("click",()=>{t8=!t8,F5.set("lowQuality",t8),Y5.setShadowQuality(t8),pZ(),wW.strength=t8?0.7:0.85,w8("btnQuality").classList.toggle("off",t8),g8(t8?"그래픽: 가볍게 (빠름)":"그래픽: 최고 품질",1500)});w8("btnQuality").classList.toggle("off",t8);w8("enterBtn").addEventListener("click",()=>{D5.init(),t9=!0,C6=1,w8("splash").classList.add("fade"),w8("hud").hidden=!1,setTimeout(()=>w8("splash").hidden=!0,1000),setTimeout(()=>g8(q9?"조이스틱으로 걸어서 빛나는 표지판을 찾아가 보세요":"WASD로 걸어서 빛나는 표지판을 찾아가 보세요",4200),2600)});var E5=new w,kW=new w,PW=new w,AW=new l9;function pW(J,Z){for(let $ of Y5.colliders){let W=J.x-$.x,Y=J.z-$.z,K=$.r+Z,X=W*W+Y*Y;if(X<K*K&&X>0.00000001){let H=Math.sqrt(X);J.x=$.x+W/H*K,J.z=$.z+Y/H*K}}let Q=Math.hypot(J.x,J.z);if(Q>140)J.multiplyScalar(140/Q)}function bZ(J,Z,Q){let $=(Z-J+Math.PI)%(Math.PI*2)-Math.PI;if($<-Math.PI)$+=Math.PI*2;return J+$*Q}function Pq(J){let Z=0,Q=0;if(t9&&!WJ()){if(r8.has("KeyW")||r8.has("ArrowUp"))Q+=1;if(r8.has("KeyS")||r8.has("ArrowDown"))Q-=1;if(r8.has("KeyA")||r8.has("ArrowLeft"))Z-=1;if(r8.has("KeyD")||r8.has("ArrowRight"))Z+=1;Z+=W5.x,Q-=W5.y}let $=Math.hypot(Z,Q);if($>1)Z/=$,Q/=$;kW.set(-Math.sin(z8.yaw),0,-Math.cos(z8.yaw)),PW.set(Math.cos(z8.yaw),0,-Math.sin(z8.yaw));let W=r8.has("ShiftLeft")||r8.has("ShiftRight")||Math.hypot(W5.x,W5.y)>0.95,Y=W?9:5.2;E5.copy(kW).multiplyScalar(Q).addScaledVector(PW,Z).multiplyScalar(Y);let K=1-Math.exp(-J*(b0.grounded?12:3));b0.vel.x+=(E5.x-b0.vel.x)*K,b0.vel.z+=(E5.z-b0.vel.z)*K;let X=b0.pos.clone();b0.pos.x+=b0.vel.x*J,b0.pos.z+=b0.vel.z*J,pW(b0.pos,0.45);let H=b5(b0.pos.x,b0.pos.z);if(b0.vy-=22*J,b0.pos.y+=b0.vy*J,b0.pos.y<=H){if(!b0.grounded&&b0.vy<-4)D5.step();b0.pos.y=H,b0.vy=0,b0.grounded=!0}let q=Math.hypot(b0.vel.x,b0.vel.z);if(q>0.3)b0.facing=bZ(b0.facing,Math.atan2(b0.vel.x,b0.vel.z),1-Math.exp(-J*12));if(K9.position.copy(b0.pos),K9.rotation.y=b0.facing,o9(K9,J,Math.min(1,q/5.2),!b0.grounded),b0.grounded){if(b0.stepDist+=X.distanceTo(b0.pos),b0.stepDist>(W?1.6:1.1))b0.stepDist=0,D5.step()}let G=null,V=1/0;for(let U of Y5.hotspots){let F=Math.hypot(b0.pos.x-U.pos.x,b0.pos.z-U.pos.z),N=U.ring?F-U.ring:F;if(F<U.radius&&N<V)G=U,V=N}zq(t9?G:null)}function Aq(J,Z){for(let Q of TW){let $=Q.elf,W=$.position.distanceTo(u8.position);if(Q.tag.material.opacity=u7.clamp(Math.min((16-W)/5,(W-3)/2),0,1),Q.tag.visible=Q.tag.material.opacity>0,$.position.distanceTo(b0.pos)<3.5){$.rotation.y=bZ($.rotation.y,Math.atan2(b0.pos.x-$.position.x,b0.pos.z-$.position.z),1-Math.exp(-J*6)),o9($,J,0,!1,1);continue}if(Q.wait>0){if(Q.wait-=J,o9($,J,0),Q.wait<=0){let X=Math.random()*Math.PI*2,H=8+Math.random()*14;Q.target.set(Math.cos(X)*H,0,Math.sin(X)*H)}continue}E5.subVectors(Q.target,$.position).setY(0);let K=E5.length();if(K<0.4){Q.wait=2+Math.random()*5;continue}E5.multiplyScalar(Q.speed/K),$.position.addScaledVector(E5,J),pW($.position,0.4),$.rotation.y=bZ($.rotation.y,Math.atan2(E5.x,E5.z),1-Math.exp(-J*8)),o9($,J,Q.speed/5.2)}}var gW=new w(26,34,62),L6=new w;function wq(J){z8.target.lerp(E5.set(b0.pos.x,b0.pos.y+1.5,b0.pos.z),1-Math.exp(-J*10));let Z=Math.cos(z8.pitch);L6.set(z8.target.x+Math.sin(z8.yaw)*Z*z8.dist,z8.target.y+Math.sin(z8.pitch)*z8.dist,z8.target.z+Math.cos(z8.yaw)*Z*z8.dist);let Q=b5(L6.x,L6.z)+0.6;if(L6.y<Q)L6.y=Q;if(C6>0){C6=Math.max(0,C6-J/3.2);let $=C6*C6*(3-2*C6);u8.position.lerpVectors(L6,gW,$),u8.lookAt(E5.lerpVectors(z8.target,new w(0,8,0),$));return}u8.position.lerp(L6,1-Math.exp(-J*10)),u8.lookAt(z8.target)}function Iq(){let J=Math.min(0.05,AW.getDelta()),Z=AW.elapsedTime;if(qJ>0)qJ-=J;if(Pq(J),Aq(J,Z),t9)wq(J);else{let Q=Z*0.05;u8.position.set(Math.sin(Q)*62,30,Math.cos(Q)*62),u8.lookAt(0,7,0),gW.copy(u8.position)}Y5.update(Z,J,u8),u5.update(J,Z),hZ.update(Z,u8.position,e8.getPixelRatio()),IW.uniforms.uTime.value=Z%100,P6.render(J)}if(new URLSearchParams(location.search).has("debug"))window.__game={player:b0,cam:z8,get effects(){return u5},get world(){return Y5}};Rq().catch((J)=>{console.error(J),w8("enterBtn").textContent="3D를 불러오지 못했어요 (WebGL 확인)"});})();
