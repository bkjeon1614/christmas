(()=>{var k$=2;var t7=1,y8=2,I$=0;var u5=2;var w$=1,T$=2,S$=3,e7=4;var v$=6,j$=7;var JJ=1000;var W6=1016;var ZJ="srgb",f$="srgb-linear";var y$="srgb";var FZ=35048;class C6{addEventListener(J,Z){if(this._listeners===void 0)this._listeners={};let Q=this._listeners;if(Q[J]===void 0)Q[J]=[];if(Q[J].indexOf(Z)===-1)Q[J].push(Z)}hasEventListener(J,Z){if(this._listeners===void 0)return!1;let Q=this._listeners;return Q[J]!==void 0&&Q[J].indexOf(Z)!==-1}removeEventListener(J,Z){if(this._listeners===void 0)return;let $=this._listeners[J];if($!==void 0){let W=$.indexOf(Z);if(W!==-1)$.splice(W,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let Q=this._listeners[J.type];if(Q!==void 0){J.target=this;let $=Q.slice(0);for(let W=0,Y=$.length;W<Y;W++)$[W].call(this,J);J.target=null}}}var g8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],NQ=1234567,j9=Math.PI/180,b9=180/Math.PI;function I5(){let J=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(g8[J&255]+g8[J>>8&255]+g8[J>>16&255]+g8[J>>24&255]+"-"+g8[Z&255]+g8[Z>>8&255]+"-"+g8[Z>>16&15|64]+g8[Z>>24&255]+"-"+g8[Q&63|128]+g8[Q>>8&255]+"-"+g8[Q>>16&255]+g8[Q>>24&255]+g8[$&255]+g8[$>>8&255]+g8[$>>16&255]+g8[$>>24&255]).toLowerCase()}function f8(J,Z,Q){return Math.max(Z,Math.min(Q,J))}function EZ(J,Z){return(J%Z+Z)%Z}function U4(J,Z,Q,$,W){return $+(J-Z)*(W-$)/(Q-Z)}function V4(J,Z,Q){if(J!==Z)return(Q-J)/(Z-J);else return 0}function f9(J,Z,Q){return(1-Q)*J+Q*Z}function F4(J,Z,Q,$){return f9(J,Z,1-Math.exp(-Q*$))}function E4(J,Z=1){return Z-Math.abs(EZ(J,Z*2)-Z)}function D4(J,Z,Q){if(J<=Z)return 0;if(J>=Q)return 1;return J=(J-Z)/(Q-Z),J*J*(3-2*J)}function N4(J,Z,Q){if(J<=Z)return 0;if(J>=Q)return 1;return J=(J-Z)/(Q-Z),J*J*J*(J*(J*6-15)+10)}function O4(J,Z){return J+Math.floor(Math.random()*(Z-J+1))}function R4(J,Z){return J+Math.random()*(Z-J)}function M4(J){return J*(0.5-Math.random())}function z4(J){if(J!==void 0)NQ=J;let Z=NQ+=1831565813;return Z=Math.imul(Z^Z>>>15,Z|1),Z^=Z+Math.imul(Z^Z>>>7,Z|61),((Z^Z>>>14)>>>0)/4294967296}function B4(J){return J*j9}function _4(J){return J*b9}function L4(J){return(J&J-1)===0&&J!==0}function C4(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function P4(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function A4(J,Z,Q,$,W){let{cos:Y,sin:K}=Math,X=Y(Q/2),H=K(Q/2),q=Y((Z+$)/2),G=K((Z+$)/2),V=Y((Z-$)/2),U=K((Z-$)/2),E=Y(($-Z)/2),N=K(($-Z)/2);switch(W){case"XYX":J.set(X*G,H*V,H*U,X*q);break;case"YZY":J.set(H*U,X*G,H*V,X*q);break;case"ZXZ":J.set(H*V,H*U,X*G,X*q);break;case"XZX":J.set(X*G,H*N,H*E,X*q);break;case"YXY":J.set(H*E,X*G,H*N,X*q);break;case"ZYZ":J.set(H*N,H*E,X*G,X*q);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+W)}}function R5(J,Z){switch(Z.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("Invalid component type.")}}function G8(J,Z){switch(Z.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("Invalid component type.")}}var QJ={DEG2RAD:j9,RAD2DEG:b9,generateUUID:I5,clamp:f8,euclideanModulo:EZ,mapLinear:U4,inverseLerp:V4,lerp:f9,damp:F4,pingpong:E4,smoothstep:D4,smootherstep:N4,randInt:O4,randFloat:R4,randFloatSpread:M4,seededRandom:z4,degToRad:B4,radToDeg:_4,isPowerOfTwo:L4,ceilPowerOfTwo:C4,floorPowerOfTwo:P4,setQuaternionFromProperEuler:A4,normalize:G8,denormalize:R5};class r{constructor(J=0,Z=0){r.prototype.isVector2=!0,this.x=J,this.y=Z}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Z){return this.x=J,this.y=Z,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Z=this.x,Q=this.y,$=J.elements;return this.x=$[0]*Z+$[3]*Q+$[6],this.y=$[1]*Z+$[4]*Q+$[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let Q=this.dot(J)/Z;return Math.acos(f8(Q,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,Q=this.y-J.y;return Z*Z+Q*Q}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this}rotateAround(J,Z){let Q=Math.cos(Z),$=Math.sin(Z),W=this.x-J.x,Y=this.y-J.y;return this.x=W*Q-Y*$+J.x,this.y=W*$+Y*Q+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class r0{constructor(J,Z,Q,$,W,Y,K,X,H){if(r0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Z,Q,$,W,Y,K,X,H)}set(J,Z,Q,$,W,Y,K,X,H){let q=this.elements;return q[0]=J,q[1]=$,q[2]=K,q[3]=Z,q[4]=W,q[5]=X,q[6]=Q,q[7]=Y,q[8]=H,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Z=this.elements,Q=J.elements;return Z[0]=Q[0],Z[1]=Q[1],Z[2]=Q[2],Z[3]=Q[3],Z[4]=Q[4],Z[5]=Q[5],Z[6]=Q[6],Z[7]=Q[7],Z[8]=Q[8],this}extractBasis(J,Z,Q){return J.setFromMatrix3Column(this,0),Z.setFromMatrix3Column(this,1),Q.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Z=J.elements;return this.set(Z[0],Z[4],Z[8],Z[1],Z[5],Z[9],Z[2],Z[6],Z[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let Q=J.elements,$=Z.elements,W=this.elements,Y=Q[0],K=Q[3],X=Q[6],H=Q[1],q=Q[4],G=Q[7],V=Q[2],U=Q[5],E=Q[8],N=$[0],R=$[3],D=$[6],F=$[1],M=$[4],O=$[7],B=$[2],k=$[5],C=$[8];return W[0]=Y*N+K*F+X*B,W[3]=Y*R+K*M+X*k,W[6]=Y*D+K*O+X*C,W[1]=H*N+q*F+G*B,W[4]=H*R+q*M+G*k,W[7]=H*D+q*O+G*C,W[2]=V*N+U*F+E*B,W[5]=V*R+U*M+E*k,W[8]=V*D+U*O+E*C,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[3]*=J,Z[6]*=J,Z[1]*=J,Z[4]*=J,Z[7]*=J,Z[2]*=J,Z[5]*=J,Z[8]*=J,this}determinant(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],K=J[5],X=J[6],H=J[7],q=J[8];return Z*Y*q-Z*K*H-Q*W*q+Q*K*X+$*W*H-$*Y*X}invert(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],K=J[5],X=J[6],H=J[7],q=J[8],G=q*Y-K*H,V=K*X-q*W,U=H*W-Y*X,E=Z*G+Q*V+$*U;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let N=1/E;return J[0]=G*N,J[1]=($*H-q*Q)*N,J[2]=(K*Q-$*Y)*N,J[3]=V*N,J[4]=(q*Z-$*X)*N,J[5]=($*W-K*Z)*N,J[6]=U*N,J[7]=(Q*X-H*Z)*N,J[8]=(Y*Z-Q*W)*N,this}transpose(){let J,Z=this.elements;return J=Z[1],Z[1]=Z[3],Z[3]=J,J=Z[2],Z[2]=Z[6],Z[6]=J,J=Z[5],Z[5]=Z[7],Z[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Z=this.elements;return J[0]=Z[0],J[1]=Z[3],J[2]=Z[6],J[3]=Z[1],J[4]=Z[4],J[5]=Z[7],J[6]=Z[2],J[7]=Z[5],J[8]=Z[8],this}setUvTransform(J,Z,Q,$,W,Y,K){let X=Math.cos(W),H=Math.sin(W);return this.set(Q*X,Q*H,-Q*(X*Y+H*K)+Y+J,-$*H,$*X,-$*(-H*Y+X*K)+K+Z,0,0,1),this}scale(J,Z){return this.premultiply(wJ.makeScale(J,Z)),this}rotate(J){return this.premultiply(wJ.makeRotation(-J)),this}translate(J,Z){return this.premultiply(wJ.makeTranslation(J,Z)),this}makeTranslation(J,Z){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Z,0,0,1);return this}makeRotation(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,-Q,0,Q,Z,0,0,0,1),this}makeScale(J,Z){return this.set(J,0,0,0,Z,0,0,0,1),this}equals(J){let Z=this.elements,Q=J.elements;for(let $=0;$<9;$++)if(Z[$]!==Q[$])return!1;return!0}fromArray(J,Z=0){for(let Q=0;Q<9;Q++)this.elements[Q]=J[Q+Z];return this}toArray(J=[],Z=0){let Q=this.elements;return J[Z]=Q[0],J[Z+1]=Q[1],J[Z+2]=Q[2],J[Z+3]=Q[3],J[Z+4]=Q[4],J[Z+5]=Q[5],J[Z+6]=Q[6],J[Z+7]=Q[7],J[Z+8]=Q[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var wJ=new r0;function x$(J){for(let Z=J.length-1;Z>=0;--Z)if(J[Z]>=65535)return!0;return!1}function n7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function k4(){let J=n7("canvas");return J.style.display="block",J}var OQ={};function S9(J){if(J in OQ)return;OQ[J]=!0,console.warn(J)}function I4(J,Z,Q){return new Promise(function($,W){function Y(){switch(J.clientWaitSync(Z,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout(Y,Q);break;default:$()}}setTimeout(Y,Q)})}function w4(J){let Z=J.elements;Z[2]=0.5*Z[2]+0.5*Z[3],Z[6]=0.5*Z[6]+0.5*Z[7],Z[10]=0.5*Z[10]+0.5*Z[11],Z[14]=0.5*Z[14]+0.5*Z[15]}function T4(J){let Z=J.elements;if(Z[11]===-1)Z[10]=-Z[10]-1,Z[14]=-Z[14];else Z[10]=-Z[10],Z[14]=-Z[14]+1}var Q8={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(J,Z,Q){if(this.enabled===!1||Z===Q||!Z||!Q)return J;if(this.spaces[Z].transfer==="srgb")J.r=g5(J.r),J.g=g5(J.g),J.b=g5(J.b);if(this.spaces[Z].primaries!==this.spaces[Q].primaries)J.applyMatrix3(this.spaces[Z].toXYZ),J.applyMatrix3(this.spaces[Q].fromXYZ);if(this.spaces[Q].transfer==="srgb")J.r=W9(J.r),J.g=W9(J.g),J.b=W9(J.b);return J},fromWorkingColorSpace:function(J,Z){return this.convert(J,this.workingColorSpace,Z)},toWorkingColorSpace:function(J,Z){return this.convert(J,Z,this.workingColorSpace)},getPrimaries:function(J){return this.spaces[J].primaries},getTransfer:function(J){if(J==="")return"linear";return this.spaces[J].transfer},getLuminanceCoefficients:function(J,Z=this.workingColorSpace){return J.fromArray(this.spaces[Z].luminanceCoefficients)},define:function(J){Object.assign(this.spaces,J)},_getMatrix:function(J,Z,Q){return J.copy(this.spaces[Z].toXYZ).multiply(this.spaces[Q].fromXYZ)},_getDrawingBufferColorSpace:function(J){return this.spaces[J].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(J=this.workingColorSpace){return this.spaces[J].workingColorSpaceConfig.unpackColorSpace}};function g5(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function W9(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var RQ=[0.64,0.33,0.3,0.6,0.15,0.06],MQ=[0.2126,0.7152,0.0722],zQ=[0.3127,0.329],BQ=new r0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),_Q=new r0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);Q8.define({["srgb-linear"]:{primaries:RQ,whitePoint:zQ,transfer:"linear",toXYZ:BQ,fromXYZ:_Q,luminanceCoefficients:MQ,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:RQ,whitePoint:zQ,transfer:"srgb",toXYZ:BQ,fromXYZ:_Q,luminanceCoefficients:MQ,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var b6;class h${static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(b6===void 0)b6=n7("canvas");b6.width=J.width,b6.height=J.height;let Q=b6.getContext("2d");if(J instanceof ImageData)Q.putImageData(J,0,0);else Q.drawImage(J,0,0,J.width,J.height);Z=b6}if(Z.width>2048||Z.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Z.toDataURL("image/jpeg",0.6);else return Z.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Z=n7("canvas");Z.width=J.width,Z.height=J.height;let Q=Z.getContext("2d");Q.drawImage(J,0,0,J.width,J.height);let $=Q.getImageData(0,0,J.width,J.height),W=$.data;for(let Y=0;Y<W.length;Y++)W[Y]=g5(W[Y]/255)*255;return Q.putImageData($,0,0),Z}else if(J.data){let Z=J.data.slice(0);for(let Q=0;Q<Z.length;Q++)if(Z instanceof Uint8Array||Z instanceof Uint8ClampedArray)Z[Q]=Math.floor(g5(Z[Q]/255)*255);else Z[Q]=g5(Z[Q]);return{data:Z,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var S4=0;class DZ{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:S4++}),this.uuid=I5(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Q={uuid:this.uuid,url:""},$=this.data;if($!==null){let W;if(Array.isArray($)){W=[];for(let Y=0,K=$.length;Y<K;Y++)if($[Y].isDataTexture)W.push(TJ($[Y].image));else W.push(TJ($[Y]))}else W=TJ($);Q.url=W}if(!Z)J.images[this.uuid]=Q;return Q}}function TJ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return h$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var v4=0;class m8 extends C6{constructor(J=m8.DEFAULT_IMAGE,Z=m8.DEFAULT_MAPPING,Q=1001,$=1001,W=1006,Y=1008,K=1023,X=1009,H=m8.DEFAULT_ANISOTROPY,q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:v4++}),this.uuid=I5(),this.name="",this.source=new DZ(J),this.mipmaps=[],this.mapping=Z,this.channel=0,this.wrapS=Q,this.wrapT=$,this.magFilter=W,this.minFilter=Y,this.anisotropy=H,this.format=K,this.internalFormat=null,this.type=X,this.offset=new r(0,0),this.repeat=new r(1,1),this.center=new r(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new r0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=q,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Q={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Q.userData=this.userData;if(!Z)J.textures[this.uuid]=Q;return Q}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}m8.DEFAULT_IMAGE=null;m8.DEFAULT_MAPPING=300;m8.DEFAULT_ANISOTROPY=1;class F8{constructor(J=0,Z=0,Q=0,$=1){F8.prototype.isVector4=!0,this.x=J,this.y=Z,this.z=Q,this.w=$}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Z,Q,$){return this.x=J,this.y=Z,this.z=Q,this.w=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;case 3:this.w=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this.w=J.w+Z.w,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this.w+=J.w*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this.w=J.w-Z.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Z=this.x,Q=this.y,$=this.z,W=this.w,Y=J.elements;return this.x=Y[0]*Z+Y[4]*Q+Y[8]*$+Y[12]*W,this.y=Y[1]*Z+Y[5]*Q+Y[9]*$+Y[13]*W,this.z=Y[2]*Z+Y[6]*Q+Y[10]*$+Y[14]*W,this.w=Y[3]*Z+Y[7]*Q+Y[11]*$+Y[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Z=Math.sqrt(1-J.w*J.w);if(Z<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Z,this.y=J.y/Z,this.z=J.z/Z;return this}setAxisAngleFromRotationMatrix(J){let Z,Q,$,W,Y=0.01,K=0.1,X=J.elements,H=X[0],q=X[4],G=X[8],V=X[1],U=X[5],E=X[9],N=X[2],R=X[6],D=X[10];if(Math.abs(q-V)<0.01&&Math.abs(G-N)<0.01&&Math.abs(E-R)<0.01){if(Math.abs(q+V)<0.1&&Math.abs(G+N)<0.1&&Math.abs(E+R)<0.1&&Math.abs(H+U+D-3)<0.1)return this.set(1,0,0,0),this;Z=Math.PI;let M=(H+1)/2,O=(U+1)/2,B=(D+1)/2,k=(q+V)/4,C=(G+N)/4,_=(E+R)/4;if(M>O&&M>B)if(M<0.01)Q=0,$=0.707106781,W=0.707106781;else Q=Math.sqrt(M),$=k/Q,W=C/Q;else if(O>B)if(O<0.01)Q=0.707106781,$=0,W=0.707106781;else $=Math.sqrt(O),Q=k/$,W=_/$;else if(B<0.01)Q=0.707106781,$=0.707106781,W=0;else W=Math.sqrt(B),Q=C/W,$=_/W;return this.set(Q,$,W,Z),this}let F=Math.sqrt((R-E)*(R-E)+(G-N)*(G-N)+(V-q)*(V-q));if(Math.abs(F)<0.001)F=1;return this.x=(R-E)/F,this.y=(G-N)/F,this.z=(V-q)/F,this.w=Math.acos((H+U+D-1)/2),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this.w=Z[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this.z=Math.max(J.z,Math.min(Z.z,this.z)),this.w=Math.max(J.w,Math.min(Z.w,this.w)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this.z=Math.max(J,Math.min(Z,this.z)),this.w=Math.max(J,Math.min(Z,this.w)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this.w+=(J.w-this.w)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this.z=J.z+(Z.z-J.z)*Q,this.w=J.w+(Z.w-J.w)*Q,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this.w=J[Z+3],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J[Z+3]=this.w,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this.w=J.getW(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class b$ extends C6{constructor(J=1,Z=1,Q={}){super();this.isRenderTarget=!0,this.width=J,this.height=Z,this.depth=1,this.scissor=new F8(0,0,J,Z),this.scissorTest=!1,this.viewport=new F8(0,0,J,Z);let $={width:J,height:Z,depth:1};Q=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},Q);let W=new m8($,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace);W.flipY=!1,W.generateMipmaps=Q.generateMipmaps,W.internalFormat=Q.internalFormat,this.textures=[];let Y=Q.count;for(let K=0;K<Y;K++)this.textures[K]=W.clone(),this.textures[K].isRenderTargetTexture=!0;this.depthBuffer=Q.depthBuffer,this.stencilBuffer=Q.stencilBuffer,this.resolveDepthBuffer=Q.resolveDepthBuffer,this.resolveStencilBuffer=Q.resolveStencilBuffer,this.depthTexture=Q.depthTexture,this.samples=Q.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}setSize(J,Z,Q=1){if(this.width!==J||this.height!==Z||this.depth!==Q){this.width=J,this.height=Z,this.depth=Q;for(let $=0,W=this.textures.length;$<W;$++)this.textures[$].image.width=J,this.textures[$].image.height=Z,this.textures[$].image.depth=Q;this.dispose()}this.viewport.set(0,0,J,Z),this.scissor.set(0,0,J,Z)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++)this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0;let Z=Object.assign({},J.texture.image);if(this.texture.source=new DZ(Z),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class l8 extends b${constructor(J=1,Z=1,Q={}){super(J,Z,Q);this.isWebGLRenderTarget=!0}}class NZ extends m8{constructor(J=null,Z=1,Q=1,$=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Z,height:Q,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class p$ extends m8{constructor(J=null,Z=1,Q=1,$=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Z,height:Q,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class P6{constructor(J=0,Z=0,Q=0,$=1){this.isQuaternion=!0,this._x=J,this._y=Z,this._z=Q,this._w=$}static slerpFlat(J,Z,Q,$,W,Y,K){let X=Q[$+0],H=Q[$+1],q=Q[$+2],G=Q[$+3],V=W[Y+0],U=W[Y+1],E=W[Y+2],N=W[Y+3];if(K===0){J[Z+0]=X,J[Z+1]=H,J[Z+2]=q,J[Z+3]=G;return}if(K===1){J[Z+0]=V,J[Z+1]=U,J[Z+2]=E,J[Z+3]=N;return}if(G!==N||X!==V||H!==U||q!==E){let R=1-K,D=X*V+H*U+q*E+G*N,F=D>=0?1:-1,M=1-D*D;if(M>Number.EPSILON){let B=Math.sqrt(M),k=Math.atan2(B,D*F);R=Math.sin(R*k)/B,K=Math.sin(K*k)/B}let O=K*F;if(X=X*R+V*O,H=H*R+U*O,q=q*R+E*O,G=G*R+N*O,R===1-K){let B=1/Math.sqrt(X*X+H*H+q*q+G*G);X*=B,H*=B,q*=B,G*=B}}J[Z]=X,J[Z+1]=H,J[Z+2]=q,J[Z+3]=G}static multiplyQuaternionsFlat(J,Z,Q,$,W,Y){let K=Q[$],X=Q[$+1],H=Q[$+2],q=Q[$+3],G=W[Y],V=W[Y+1],U=W[Y+2],E=W[Y+3];return J[Z]=K*E+q*G+X*U-H*V,J[Z+1]=X*E+q*V+H*G-K*U,J[Z+2]=H*E+q*U+K*V-X*G,J[Z+3]=q*E-K*G-X*V-H*U,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Z,Q,$){return this._x=J,this._y=Z,this._z=Q,this._w=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Z=!0){let{_x:Q,_y:$,_z:W,_order:Y}=J,K=Math.cos,X=Math.sin,H=K(Q/2),q=K($/2),G=K(W/2),V=X(Q/2),U=X($/2),E=X(W/2);switch(Y){case"XYZ":this._x=V*q*G+H*U*E,this._y=H*U*G-V*q*E,this._z=H*q*E+V*U*G,this._w=H*q*G-V*U*E;break;case"YXZ":this._x=V*q*G+H*U*E,this._y=H*U*G-V*q*E,this._z=H*q*E-V*U*G,this._w=H*q*G+V*U*E;break;case"ZXY":this._x=V*q*G-H*U*E,this._y=H*U*G+V*q*E,this._z=H*q*E+V*U*G,this._w=H*q*G-V*U*E;break;case"ZYX":this._x=V*q*G-H*U*E,this._y=H*U*G+V*q*E,this._z=H*q*E-V*U*G,this._w=H*q*G+V*U*E;break;case"YZX":this._x=V*q*G+H*U*E,this._y=H*U*G+V*q*E,this._z=H*q*E-V*U*G,this._w=H*q*G-V*U*E;break;case"XZY":this._x=V*q*G-H*U*E,this._y=H*U*G-V*q*E,this._z=H*q*E+V*U*G,this._w=H*q*G+V*U*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+Y)}if(Z===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Z){let Q=Z/2,$=Math.sin(Q);return this._x=J.x*$,this._y=J.y*$,this._z=J.z*$,this._w=Math.cos(Q),this._onChangeCallback(),this}setFromRotationMatrix(J){let Z=J.elements,Q=Z[0],$=Z[4],W=Z[8],Y=Z[1],K=Z[5],X=Z[9],H=Z[2],q=Z[6],G=Z[10],V=Q+K+G;if(V>0){let U=0.5/Math.sqrt(V+1);this._w=0.25/U,this._x=(q-X)*U,this._y=(W-H)*U,this._z=(Y-$)*U}else if(Q>K&&Q>G){let U=2*Math.sqrt(1+Q-K-G);this._w=(q-X)/U,this._x=0.25*U,this._y=($+Y)/U,this._z=(W+H)/U}else if(K>G){let U=2*Math.sqrt(1+K-Q-G);this._w=(W-H)/U,this._x=($+Y)/U,this._y=0.25*U,this._z=(X+q)/U}else{let U=2*Math.sqrt(1+G-Q-K);this._w=(Y-$)/U,this._x=(W+H)/U,this._y=(X+q)/U,this._z=0.25*U}return this._onChangeCallback(),this}setFromUnitVectors(J,Z){let Q=J.dot(Z)+1;if(Q<Number.EPSILON)if(Q=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Q;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Q;else this._x=J.y*Z.z-J.z*Z.y,this._y=J.z*Z.x-J.x*Z.z,this._z=J.x*Z.y-J.y*Z.x,this._w=Q;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(f8(this.dot(J),-1,1)))}rotateTowards(J,Z){let Q=this.angleTo(J);if(Q===0)return this;let $=Math.min(1,Z/Q);return this.slerp(J,$),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Z){let{_x:Q,_y:$,_z:W,_w:Y}=J,K=Z._x,X=Z._y,H=Z._z,q=Z._w;return this._x=Q*q+Y*K+$*H-W*X,this._y=$*q+Y*X+W*K-Q*H,this._z=W*q+Y*H+Q*X-$*K,this._w=Y*q-Q*K-$*X-W*H,this._onChangeCallback(),this}slerp(J,Z){if(Z===0)return this;if(Z===1)return this.copy(J);let Q=this._x,$=this._y,W=this._z,Y=this._w,K=Y*J._w+Q*J._x+$*J._y+W*J._z;if(K<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,K=-K;else this.copy(J);if(K>=1)return this._w=Y,this._x=Q,this._y=$,this._z=W,this;let X=1-K*K;if(X<=Number.EPSILON){let U=1-Z;return this._w=U*Y+Z*this._w,this._x=U*Q+Z*this._x,this._y=U*$+Z*this._y,this._z=U*W+Z*this._z,this.normalize(),this}let H=Math.sqrt(X),q=Math.atan2(H,K),G=Math.sin((1-Z)*q)/H,V=Math.sin(Z*q)/H;return this._w=Y*G+this._w*V,this._x=Q*G+this._x*V,this._y=$*G+this._y*V,this._z=W*G+this._z*V,this._onChangeCallback(),this}slerpQuaternions(J,Z,Q){return this.copy(J).slerp(Z,Q)}random(){let J=2*Math.PI*Math.random(),Z=2*Math.PI*Math.random(),Q=Math.random(),$=Math.sqrt(1-Q),W=Math.sqrt(Q);return this.set($*Math.sin(J),$*Math.cos(J),W*Math.sin(Z),W*Math.cos(Z))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Z=0){return this._x=J[Z],this._y=J[Z+1],this._z=J[Z+2],this._w=J[Z+3],this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._w,J}fromBufferAttribute(J,Z){return this._x=J.getX(Z),this._y=J.getY(Z),this._z=J.getZ(Z),this._w=J.getW(Z),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(J=0,Z=0,Q=0){I.prototype.isVector3=!0,this.x=J,this.y=Z,this.z=Q}set(J,Z,Q){if(Q===void 0)Q=this.z;return this.x=J,this.y=Z,this.z=Q,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Z){return this.x=J.x*Z.x,this.y=J.y*Z.y,this.z=J.z*Z.z,this}applyEuler(J){return this.applyQuaternion(LQ.setFromEuler(J))}applyAxisAngle(J,Z){return this.applyQuaternion(LQ.setFromAxisAngle(J,Z))}applyMatrix3(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements;return this.x=W[0]*Z+W[3]*Q+W[6]*$,this.y=W[1]*Z+W[4]*Q+W[7]*$,this.z=W[2]*Z+W[5]*Q+W[8]*$,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements,Y=1/(W[3]*Z+W[7]*Q+W[11]*$+W[15]);return this.x=(W[0]*Z+W[4]*Q+W[8]*$+W[12])*Y,this.y=(W[1]*Z+W[5]*Q+W[9]*$+W[13])*Y,this.z=(W[2]*Z+W[6]*Q+W[10]*$+W[14])*Y,this}applyQuaternion(J){let Z=this.x,Q=this.y,$=this.z,W=J.x,Y=J.y,K=J.z,X=J.w,H=2*(Y*$-K*Q),q=2*(K*Z-W*$),G=2*(W*Q-Y*Z);return this.x=Z+X*H+Y*G-K*q,this.y=Q+X*q+K*H-W*G,this.z=$+X*G+W*q-Y*H,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements;return this.x=W[0]*Z+W[4]*Q+W[8]*$,this.y=W[1]*Z+W[5]*Q+W[9]*$,this.z=W[2]*Z+W[6]*Q+W[10]*$,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this.z=Math.max(J.z,Math.min(Z.z,this.z)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this.z=Math.max(J,Math.min(Z,this.z)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this.z=J.z+(Z.z-J.z)*Q,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Z){let{x:Q,y:$,z:W}=J,Y=Z.x,K=Z.y,X=Z.z;return this.x=$*X-W*K,this.y=W*Y-Q*X,this.z=Q*K-$*Y,this}projectOnVector(J){let Z=J.lengthSq();if(Z===0)return this.set(0,0,0);let Q=J.dot(this)/Z;return this.copy(J).multiplyScalar(Q)}projectOnPlane(J){return SJ.copy(this).projectOnVector(J),this.sub(SJ)}reflect(J){return this.sub(SJ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let Q=this.dot(J)/Z;return Math.acos(f8(Q,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,Q=this.y-J.y,$=this.z-J.z;return Z*Z+Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Z,Q){let $=Math.sin(Z)*J;return this.x=$*Math.sin(Q),this.y=Math.cos(Z)*J,this.z=$*Math.cos(Q),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Z,Q){return this.x=J*Math.sin(Z),this.y=Q,this.z=J*Math.cos(Z),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this}setFromMatrixScale(J){let Z=this.setFromMatrixColumn(J,0).length(),Q=this.setFromMatrixColumn(J,1).length(),$=this.setFromMatrixColumn(J,2).length();return this.x=Z,this.y=Q,this.z=$,this}setFromMatrixColumn(J,Z){return this.fromArray(J.elements,Z*4)}setFromMatrix3Column(J,Z){return this.fromArray(J.elements,Z*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Z=Math.random()*2-1,Q=Math.sqrt(1-Z*Z);return this.x=Q*Math.cos(J),this.y=Z,this.z=Q*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var SJ=new I,LQ=new P6;class Y6{constructor(J=new I(1/0,1/0,1/0),Z=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Z}set(J,Z){return this.min.copy(J),this.max.copy(Z),this}setFromArray(J){this.makeEmpty();for(let Z=0,Q=J.length;Z<Q;Z+=3)this.expandByPoint(D5.fromArray(J,Z));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Z=0,Q=J.count;Z<Q;Z++)this.expandByPoint(D5.fromBufferAttribute(J,Z));return this}setFromPoints(J){this.makeEmpty();for(let Z=0,Q=J.length;Z<Q;Z++)this.expandByPoint(J[Z]);return this}setFromCenterAndSize(J,Z){let Q=D5.copy(Z).multiplyScalar(0.5);return this.min.copy(J).sub(Q),this.max.copy(J).add(Q),this}setFromObject(J,Z=!1){return this.makeEmpty(),this.expandByObject(J,Z)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Z=!1){J.updateWorldMatrix(!1,!1);let Q=J.geometry;if(Q!==void 0){let W=Q.getAttribute("position");if(Z===!0&&W!==void 0&&J.isInstancedMesh!==!0)for(let Y=0,K=W.count;Y<K;Y++){if(J.isMesh===!0)J.getVertexPosition(Y,D5);else D5.fromBufferAttribute(W,Y);D5.applyMatrix4(J.matrixWorld),this.expandByPoint(D5)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();F7.copy(J.boundingBox)}else{if(Q.boundingBox===null)Q.computeBoundingBox();F7.copy(Q.boundingBox)}F7.applyMatrix4(J.matrixWorld),this.union(F7)}}let $=J.children;for(let W=0,Y=$.length;W<Y;W++)this.expandByObject($[W],Z);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Z){return Z.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,D5),D5.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Z,Q;if(J.normal.x>0)Z=J.normal.x*this.min.x,Q=J.normal.x*this.max.x;else Z=J.normal.x*this.max.x,Q=J.normal.x*this.min.x;if(J.normal.y>0)Z+=J.normal.y*this.min.y,Q+=J.normal.y*this.max.y;else Z+=J.normal.y*this.max.y,Q+=J.normal.y*this.min.y;if(J.normal.z>0)Z+=J.normal.z*this.min.z,Q+=J.normal.z*this.max.z;else Z+=J.normal.z*this.max.z,Q+=J.normal.z*this.min.z;return Z<=-J.constant&&Q>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(z9),E7.subVectors(this.max,z9),p6.subVectors(J.a,z9),g6.subVectors(J.b,z9),u6.subVectors(J.c,z9),r5.subVectors(g6,p6),t5.subVectors(u6,g6),D6.subVectors(p6,u6);let Z=[0,-r5.z,r5.y,0,-t5.z,t5.y,0,-D6.z,D6.y,r5.z,0,-r5.x,t5.z,0,-t5.x,D6.z,0,-D6.x,-r5.y,r5.x,0,-t5.y,t5.x,0,-D6.y,D6.x,0];if(!vJ(Z,p6,g6,u6,E7))return!1;if(Z=[1,0,0,0,1,0,0,0,1],!vJ(Z,p6,g6,u6,E7))return!1;return D7.crossVectors(r5,t5),Z=[D7.x,D7.y,D7.z],vJ(Z,p6,g6,u6,E7)}clampPoint(J,Z){return Z.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,D5).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(D5).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return y5[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),y5[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),y5[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),y5[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),y5[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),y5[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),y5[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),y5[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(y5),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var y5=[new I,new I,new I,new I,new I,new I,new I,new I],D5=new I,F7=new Y6,p6=new I,g6=new I,u6=new I,r5=new I,t5=new I,D6=new I,z9=new I,E7=new I,D7=new I,N6=new I;function vJ(J,Z,Q,$,W){for(let Y=0,K=J.length-3;Y<=K;Y+=3){N6.fromArray(J,Y);let X=W.x*Math.abs(N6.x)+W.y*Math.abs(N6.y)+W.z*Math.abs(N6.z),H=Z.dot(N6),q=Q.dot(N6),G=$.dot(N6);if(Math.max(-Math.max(H,q,G),Math.min(H,q,G))>X)return!1}return!0}var j4=new Y6,B9=new I,jJ=new I;class K6{constructor(J=new I,Z=-1){this.isSphere=!0,this.center=J,this.radius=Z}set(J,Z){return this.center.copy(J),this.radius=Z,this}setFromPoints(J,Z){let Q=this.center;if(Z!==void 0)Q.copy(Z);else j4.setFromPoints(J).getCenter(Q);let $=0;for(let W=0,Y=J.length;W<Y;W++)$=Math.max($,Q.distanceToSquared(J[W]));return this.radius=Math.sqrt($),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Z=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Z*Z}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Z){let Q=this.center.distanceToSquared(J);if(Z.copy(J),Q>this.radius*this.radius)Z.sub(this.center).normalize(),Z.multiplyScalar(this.radius).add(this.center);return Z}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;B9.subVectors(J,this.center);let Z=B9.lengthSq();if(Z>this.radius*this.radius){let Q=Math.sqrt(Z),$=(Q-this.radius)*0.5;this.center.addScaledVector(B9,$/Q),this.radius+=$}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else jJ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(B9.copy(J.center).add(jJ)),this.expandByPoint(B9.copy(J.center).sub(jJ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var x5=new I,fJ=new I,N7=new I,e5=new I,yJ=new I,O7=new I,xJ=new I;class d9{constructor(J=new I,Z=new I(0,0,-1)){this.origin=J,this.direction=Z}set(J,Z){return this.origin.copy(J),this.direction.copy(Z),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Z){return Z.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,x5)),this}closestPointToPoint(J,Z){Z.subVectors(J,this.origin);let Q=Z.dot(this.direction);if(Q<0)return Z.copy(this.origin);return Z.copy(this.origin).addScaledVector(this.direction,Q)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Z=x5.subVectors(J,this.origin).dot(this.direction);if(Z<0)return this.origin.distanceToSquared(J);return x5.copy(this.origin).addScaledVector(this.direction,Z),x5.distanceToSquared(J)}distanceSqToSegment(J,Z,Q,$){fJ.copy(J).add(Z).multiplyScalar(0.5),N7.copy(Z).sub(J).normalize(),e5.copy(this.origin).sub(fJ);let W=J.distanceTo(Z)*0.5,Y=-this.direction.dot(N7),K=e5.dot(this.direction),X=-e5.dot(N7),H=e5.lengthSq(),q=Math.abs(1-Y*Y),G,V,U,E;if(q>0)if(G=Y*X-K,V=Y*K-X,E=W*q,G>=0)if(V>=-E)if(V<=E){let N=1/q;G*=N,V*=N,U=G*(G+Y*V+2*K)+V*(Y*G+V+2*X)+H}else V=W,G=Math.max(0,-(Y*V+K)),U=-G*G+V*(V+2*X)+H;else V=-W,G=Math.max(0,-(Y*V+K)),U=-G*G+V*(V+2*X)+H;else if(V<=-E)G=Math.max(0,-(-Y*W+K)),V=G>0?-W:Math.min(Math.max(-W,-X),W),U=-G*G+V*(V+2*X)+H;else if(V<=E)G=0,V=Math.min(Math.max(-W,-X),W),U=V*(V+2*X)+H;else G=Math.max(0,-(Y*W+K)),V=G>0?W:Math.min(Math.max(-W,-X),W),U=-G*G+V*(V+2*X)+H;else V=Y>0?-W:W,G=Math.max(0,-(Y*V+K)),U=-G*G+V*(V+2*X)+H;if(Q)Q.copy(this.origin).addScaledVector(this.direction,G);if($)$.copy(fJ).addScaledVector(N7,V);return U}intersectSphere(J,Z){x5.subVectors(J.center,this.origin);let Q=x5.dot(this.direction),$=x5.dot(x5)-Q*Q,W=J.radius*J.radius;if($>W)return null;let Y=Math.sqrt(W-$),K=Q-Y,X=Q+Y;if(X<0)return null;if(K<0)return this.at(X,Z);return this.at(K,Z)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Z=J.normal.dot(this.direction);if(Z===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Q=-(this.origin.dot(J.normal)+J.constant)/Z;return Q>=0?Q:null}intersectPlane(J,Z){let Q=this.distanceToPlane(J);if(Q===null)return null;return this.at(Q,Z)}intersectsPlane(J){let Z=J.distanceToPoint(this.origin);if(Z===0)return!0;if(J.normal.dot(this.direction)*Z<0)return!0;return!1}intersectBox(J,Z){let Q,$,W,Y,K,X,H=1/this.direction.x,q=1/this.direction.y,G=1/this.direction.z,V=this.origin;if(H>=0)Q=(J.min.x-V.x)*H,$=(J.max.x-V.x)*H;else Q=(J.max.x-V.x)*H,$=(J.min.x-V.x)*H;if(q>=0)W=(J.min.y-V.y)*q,Y=(J.max.y-V.y)*q;else W=(J.max.y-V.y)*q,Y=(J.min.y-V.y)*q;if(Q>Y||W>$)return null;if(W>Q||isNaN(Q))Q=W;if(Y<$||isNaN($))$=Y;if(G>=0)K=(J.min.z-V.z)*G,X=(J.max.z-V.z)*G;else K=(J.max.z-V.z)*G,X=(J.min.z-V.z)*G;if(Q>X||K>$)return null;if(K>Q||Q!==Q)Q=K;if(X<$||$!==$)$=X;if($<0)return null;return this.at(Q>=0?Q:$,Z)}intersectsBox(J){return this.intersectBox(J,x5)!==null}intersectTriangle(J,Z,Q,$,W){yJ.subVectors(Z,J),O7.subVectors(Q,J),xJ.crossVectors(yJ,O7);let Y=this.direction.dot(xJ),K;if(Y>0){if($)return null;K=1}else if(Y<0)K=-1,Y=-Y;else return null;e5.subVectors(this.origin,J);let X=K*this.direction.dot(O7.crossVectors(e5,O7));if(X<0)return null;let H=K*this.direction.dot(yJ.cross(e5));if(H<0)return null;if(X+H>Y)return null;let q=-K*e5.dot(xJ);if(q<0)return null;return this.at(q/Y,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Y8{constructor(J,Z,Q,$,W,Y,K,X,H,q,G,V,U,E,N,R){if(Y8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Z,Q,$,W,Y,K,X,H,q,G,V,U,E,N,R)}set(J,Z,Q,$,W,Y,K,X,H,q,G,V,U,E,N,R){let D=this.elements;return D[0]=J,D[4]=Z,D[8]=Q,D[12]=$,D[1]=W,D[5]=Y,D[9]=K,D[13]=X,D[2]=H,D[6]=q,D[10]=G,D[14]=V,D[3]=U,D[7]=E,D[11]=N,D[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Y8().fromArray(this.elements)}copy(J){let Z=this.elements,Q=J.elements;return Z[0]=Q[0],Z[1]=Q[1],Z[2]=Q[2],Z[3]=Q[3],Z[4]=Q[4],Z[5]=Q[5],Z[6]=Q[6],Z[7]=Q[7],Z[8]=Q[8],Z[9]=Q[9],Z[10]=Q[10],Z[11]=Q[11],Z[12]=Q[12],Z[13]=Q[13],Z[14]=Q[14],Z[15]=Q[15],this}copyPosition(J){let Z=this.elements,Q=J.elements;return Z[12]=Q[12],Z[13]=Q[13],Z[14]=Q[14],this}setFromMatrix3(J){let Z=J.elements;return this.set(Z[0],Z[3],Z[6],0,Z[1],Z[4],Z[7],0,Z[2],Z[5],Z[8],0,0,0,0,1),this}extractBasis(J,Z,Q){return J.setFromMatrixColumn(this,0),Z.setFromMatrixColumn(this,1),Q.setFromMatrixColumn(this,2),this}makeBasis(J,Z,Q){return this.set(J.x,Z.x,Q.x,0,J.y,Z.y,Q.y,0,J.z,Z.z,Q.z,0,0,0,0,1),this}extractRotation(J){let Z=this.elements,Q=J.elements,$=1/m6.setFromMatrixColumn(J,0).length(),W=1/m6.setFromMatrixColumn(J,1).length(),Y=1/m6.setFromMatrixColumn(J,2).length();return Z[0]=Q[0]*$,Z[1]=Q[1]*$,Z[2]=Q[2]*$,Z[3]=0,Z[4]=Q[4]*W,Z[5]=Q[5]*W,Z[6]=Q[6]*W,Z[7]=0,Z[8]=Q[8]*Y,Z[9]=Q[9]*Y,Z[10]=Q[10]*Y,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromEuler(J){let Z=this.elements,Q=J.x,$=J.y,W=J.z,Y=Math.cos(Q),K=Math.sin(Q),X=Math.cos($),H=Math.sin($),q=Math.cos(W),G=Math.sin(W);if(J.order==="XYZ"){let V=Y*q,U=Y*G,E=K*q,N=K*G;Z[0]=X*q,Z[4]=-X*G,Z[8]=H,Z[1]=U+E*H,Z[5]=V-N*H,Z[9]=-K*X,Z[2]=N-V*H,Z[6]=E+U*H,Z[10]=Y*X}else if(J.order==="YXZ"){let V=X*q,U=X*G,E=H*q,N=H*G;Z[0]=V+N*K,Z[4]=E*K-U,Z[8]=Y*H,Z[1]=Y*G,Z[5]=Y*q,Z[9]=-K,Z[2]=U*K-E,Z[6]=N+V*K,Z[10]=Y*X}else if(J.order==="ZXY"){let V=X*q,U=X*G,E=H*q,N=H*G;Z[0]=V-N*K,Z[4]=-Y*G,Z[8]=E+U*K,Z[1]=U+E*K,Z[5]=Y*q,Z[9]=N-V*K,Z[2]=-Y*H,Z[6]=K,Z[10]=Y*X}else if(J.order==="ZYX"){let V=Y*q,U=Y*G,E=K*q,N=K*G;Z[0]=X*q,Z[4]=E*H-U,Z[8]=V*H+N,Z[1]=X*G,Z[5]=N*H+V,Z[9]=U*H-E,Z[2]=-H,Z[6]=K*X,Z[10]=Y*X}else if(J.order==="YZX"){let V=Y*X,U=Y*H,E=K*X,N=K*H;Z[0]=X*q,Z[4]=N-V*G,Z[8]=E*G+U,Z[1]=G,Z[5]=Y*q,Z[9]=-K*q,Z[2]=-H*q,Z[6]=U*G+E,Z[10]=V-N*G}else if(J.order==="XZY"){let V=Y*X,U=Y*H,E=K*X,N=K*H;Z[0]=X*q,Z[4]=-G,Z[8]=H*q,Z[1]=V*G+N,Z[5]=Y*q,Z[9]=U*G-E,Z[2]=E*G-U,Z[6]=K*q,Z[10]=N*G+V}return Z[3]=0,Z[7]=0,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromQuaternion(J){return this.compose(f4,J,y4)}lookAt(J,Z,Q){let $=this.elements;if(J5.subVectors(J,Z),J5.lengthSq()===0)J5.z=1;if(J5.normalize(),J6.crossVectors(Q,J5),J6.lengthSq()===0){if(Math.abs(Q.z)===1)J5.x+=0.0001;else J5.z+=0.0001;J5.normalize(),J6.crossVectors(Q,J5)}return J6.normalize(),R7.crossVectors(J5,J6),$[0]=J6.x,$[4]=R7.x,$[8]=J5.x,$[1]=J6.y,$[5]=R7.y,$[9]=J5.y,$[2]=J6.z,$[6]=R7.z,$[10]=J5.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let Q=J.elements,$=Z.elements,W=this.elements,Y=Q[0],K=Q[4],X=Q[8],H=Q[12],q=Q[1],G=Q[5],V=Q[9],U=Q[13],E=Q[2],N=Q[6],R=Q[10],D=Q[14],F=Q[3],M=Q[7],O=Q[11],B=Q[15],k=$[0],C=$[4],_=$[8],T=$[12],z=$[1],L=$[5],S=$[9],y=$[13],p=$[2],u=$[6],a=$[10],s=$[14],t=$[3],d=$[7],V0=$[11],E0=$[15];return W[0]=Y*k+K*z+X*p+H*t,W[4]=Y*C+K*L+X*u+H*d,W[8]=Y*_+K*S+X*a+H*V0,W[12]=Y*T+K*y+X*s+H*E0,W[1]=q*k+G*z+V*p+U*t,W[5]=q*C+G*L+V*u+U*d,W[9]=q*_+G*S+V*a+U*V0,W[13]=q*T+G*y+V*s+U*E0,W[2]=E*k+N*z+R*p+D*t,W[6]=E*C+N*L+R*u+D*d,W[10]=E*_+N*S+R*a+D*V0,W[14]=E*T+N*y+R*s+D*E0,W[3]=F*k+M*z+O*p+B*t,W[7]=F*C+M*L+O*u+B*d,W[11]=F*_+M*S+O*a+B*V0,W[15]=F*T+M*y+O*s+B*E0,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[4]*=J,Z[8]*=J,Z[12]*=J,Z[1]*=J,Z[5]*=J,Z[9]*=J,Z[13]*=J,Z[2]*=J,Z[6]*=J,Z[10]*=J,Z[14]*=J,Z[3]*=J,Z[7]*=J,Z[11]*=J,Z[15]*=J,this}determinant(){let J=this.elements,Z=J[0],Q=J[4],$=J[8],W=J[12],Y=J[1],K=J[5],X=J[9],H=J[13],q=J[2],G=J[6],V=J[10],U=J[14],E=J[3],N=J[7],R=J[11],D=J[15];return E*(+W*X*G-$*H*G-W*K*V+Q*H*V+$*K*U-Q*X*U)+N*(+Z*X*U-Z*H*V+W*Y*V-$*Y*U+$*H*q-W*X*q)+R*(+Z*H*G-Z*K*U-W*Y*G+Q*Y*U+W*K*q-Q*H*q)+D*(-$*K*q-Z*X*G+Z*K*V+$*Y*G-Q*Y*V+Q*X*q)}transpose(){let J=this.elements,Z;return Z=J[1],J[1]=J[4],J[4]=Z,Z=J[2],J[2]=J[8],J[8]=Z,Z=J[6],J[6]=J[9],J[9]=Z,Z=J[3],J[3]=J[12],J[12]=Z,Z=J[7],J[7]=J[13],J[13]=Z,Z=J[11],J[11]=J[14],J[14]=Z,this}setPosition(J,Z,Q){let $=this.elements;if(J.isVector3)$[12]=J.x,$[13]=J.y,$[14]=J.z;else $[12]=J,$[13]=Z,$[14]=Q;return this}invert(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],K=J[5],X=J[6],H=J[7],q=J[8],G=J[9],V=J[10],U=J[11],E=J[12],N=J[13],R=J[14],D=J[15],F=G*R*H-N*V*H+N*X*U-K*R*U-G*X*D+K*V*D,M=E*V*H-q*R*H-E*X*U+Y*R*U+q*X*D-Y*V*D,O=q*N*H-E*G*H+E*K*U-Y*N*U-q*K*D+Y*G*D,B=E*G*X-q*N*X-E*K*V+Y*N*V+q*K*R-Y*G*R,k=Z*F+Q*M+$*O+W*B;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/k;return J[0]=F*C,J[1]=(N*V*W-G*R*W-N*$*U+Q*R*U+G*$*D-Q*V*D)*C,J[2]=(K*R*W-N*X*W+N*$*H-Q*R*H-K*$*D+Q*X*D)*C,J[3]=(G*X*W-K*V*W-G*$*H+Q*V*H+K*$*U-Q*X*U)*C,J[4]=M*C,J[5]=(q*R*W-E*V*W+E*$*U-Z*R*U-q*$*D+Z*V*D)*C,J[6]=(E*X*W-Y*R*W-E*$*H+Z*R*H+Y*$*D-Z*X*D)*C,J[7]=(Y*V*W-q*X*W+q*$*H-Z*V*H-Y*$*U+Z*X*U)*C,J[8]=O*C,J[9]=(E*G*W-q*N*W-E*Q*U+Z*N*U+q*Q*D-Z*G*D)*C,J[10]=(Y*N*W-E*K*W+E*Q*H-Z*N*H-Y*Q*D+Z*K*D)*C,J[11]=(q*K*W-Y*G*W-q*Q*H+Z*G*H+Y*Q*U-Z*K*U)*C,J[12]=B*C,J[13]=(q*N*$-E*G*$+E*Q*V-Z*N*V-q*Q*R+Z*G*R)*C,J[14]=(E*K*$-Y*N*$-E*Q*X+Z*N*X+Y*Q*R-Z*K*R)*C,J[15]=(Y*G*$-q*K*$+q*Q*X-Z*G*X-Y*Q*V+Z*K*V)*C,this}scale(J){let Z=this.elements,Q=J.x,$=J.y,W=J.z;return Z[0]*=Q,Z[4]*=$,Z[8]*=W,Z[1]*=Q,Z[5]*=$,Z[9]*=W,Z[2]*=Q,Z[6]*=$,Z[10]*=W,Z[3]*=Q,Z[7]*=$,Z[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Z=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Q=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],$=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Z,Q,$))}makeTranslation(J,Z,Q){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Z,0,0,1,Q,0,0,0,1);return this}makeRotationX(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(1,0,0,0,0,Z,-Q,0,0,Q,Z,0,0,0,0,1),this}makeRotationY(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,0,Q,0,0,1,0,0,-Q,0,Z,0,0,0,0,1),this}makeRotationZ(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,-Q,0,0,Q,Z,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Z){let Q=Math.cos(Z),$=Math.sin(Z),W=1-Q,Y=J.x,K=J.y,X=J.z,H=W*Y,q=W*K;return this.set(H*Y+Q,H*K-$*X,H*X+$*K,0,H*K+$*X,q*K+Q,q*X-$*Y,0,H*X-$*K,q*X+$*Y,W*X*X+Q,0,0,0,0,1),this}makeScale(J,Z,Q){return this.set(J,0,0,0,0,Z,0,0,0,0,Q,0,0,0,0,1),this}makeShear(J,Z,Q,$,W,Y){return this.set(1,Q,W,0,J,1,Y,0,Z,$,1,0,0,0,0,1),this}compose(J,Z,Q){let $=this.elements,W=Z._x,Y=Z._y,K=Z._z,X=Z._w,H=W+W,q=Y+Y,G=K+K,V=W*H,U=W*q,E=W*G,N=Y*q,R=Y*G,D=K*G,F=X*H,M=X*q,O=X*G,B=Q.x,k=Q.y,C=Q.z;return $[0]=(1-(N+D))*B,$[1]=(U+O)*B,$[2]=(E-M)*B,$[3]=0,$[4]=(U-O)*k,$[5]=(1-(V+D))*k,$[6]=(R+F)*k,$[7]=0,$[8]=(E+M)*C,$[9]=(R-F)*C,$[10]=(1-(V+N))*C,$[11]=0,$[12]=J.x,$[13]=J.y,$[14]=J.z,$[15]=1,this}decompose(J,Z,Q){let $=this.elements,W=m6.set($[0],$[1],$[2]).length(),Y=m6.set($[4],$[5],$[6]).length(),K=m6.set($[8],$[9],$[10]).length();if(this.determinant()<0)W=-W;J.x=$[12],J.y=$[13],J.z=$[14],N5.copy(this);let H=1/W,q=1/Y,G=1/K;return N5.elements[0]*=H,N5.elements[1]*=H,N5.elements[2]*=H,N5.elements[4]*=q,N5.elements[5]*=q,N5.elements[6]*=q,N5.elements[8]*=G,N5.elements[9]*=G,N5.elements[10]*=G,Z.setFromRotationMatrix(N5),Q.x=W,Q.y=Y,Q.z=K,this}makePerspective(J,Z,Q,$,W,Y,K=2000){let X=this.elements,H=2*W/(Z-J),q=2*W/(Q-$),G=(Z+J)/(Z-J),V=(Q+$)/(Q-$),U,E;if(K===2000)U=-(Y+W)/(Y-W),E=-2*Y*W/(Y-W);else if(K===2001)U=-Y/(Y-W),E=-Y*W/(Y-W);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+K);return X[0]=H,X[4]=0,X[8]=G,X[12]=0,X[1]=0,X[5]=q,X[9]=V,X[13]=0,X[2]=0,X[6]=0,X[10]=U,X[14]=E,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Z,Q,$,W,Y,K=2000){let X=this.elements,H=1/(Z-J),q=1/(Q-$),G=1/(Y-W),V=(Z+J)*H,U=(Q+$)*q,E,N;if(K===2000)E=(Y+W)*G,N=-2*G;else if(K===2001)E=W*G,N=-1*G;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+K);return X[0]=2*H,X[4]=0,X[8]=0,X[12]=-V,X[1]=0,X[5]=2*q,X[9]=0,X[13]=-U,X[2]=0,X[6]=0,X[10]=N,X[14]=-E,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Z=this.elements,Q=J.elements;for(let $=0;$<16;$++)if(Z[$]!==Q[$])return!1;return!0}fromArray(J,Z=0){for(let Q=0;Q<16;Q++)this.elements[Q]=J[Q+Z];return this}toArray(J=[],Z=0){let Q=this.elements;return J[Z]=Q[0],J[Z+1]=Q[1],J[Z+2]=Q[2],J[Z+3]=Q[3],J[Z+4]=Q[4],J[Z+5]=Q[5],J[Z+6]=Q[6],J[Z+7]=Q[7],J[Z+8]=Q[8],J[Z+9]=Q[9],J[Z+10]=Q[10],J[Z+11]=Q[11],J[Z+12]=Q[12],J[Z+13]=Q[13],J[Z+14]=Q[14],J[Z+15]=Q[15],J}}var m6=new I,N5=new Y8,f4=new I(0,0,0),y4=new I(1,1,1),J6=new I,R7=new I,J5=new I,CQ=new Y8,PQ=new P6;class w5{constructor(J=0,Z=0,Q=0,$=w5.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Z,this._z=Q,this._order=$}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Z,Q,$=this._order){return this._x=J,this._y=Z,this._z=Q,this._order=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Z=this._order,Q=!0){let $=J.elements,W=$[0],Y=$[4],K=$[8],X=$[1],H=$[5],q=$[9],G=$[2],V=$[6],U=$[10];switch(Z){case"XYZ":if(this._y=Math.asin(f8(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(-q,U),this._z=Math.atan2(-Y,W);else this._x=Math.atan2(V,H),this._z=0;break;case"YXZ":if(this._x=Math.asin(-f8(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(K,U),this._z=Math.atan2(X,H);else this._y=Math.atan2(-G,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(f8(V,-1,1)),Math.abs(V)<0.9999999)this._y=Math.atan2(-G,U),this._z=Math.atan2(-Y,H);else this._y=0,this._z=Math.atan2(X,W);break;case"ZYX":if(this._y=Math.asin(-f8(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(V,U),this._z=Math.atan2(X,W);else this._x=0,this._z=Math.atan2(-Y,H);break;case"YZX":if(this._z=Math.asin(f8(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-q,H),this._y=Math.atan2(-G,W);else this._x=0,this._y=Math.atan2(K,U);break;case"XZY":if(this._z=Math.asin(-f8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(V,H),this._y=Math.atan2(K,W);else this._x=Math.atan2(-q,U),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Z)}if(this._order=Z,Q===!0)this._onChangeCallback();return this}setFromQuaternion(J,Z,Q){return CQ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(CQ,Z,Q)}setFromVector3(J,Z=this._order){return this.set(J.x,J.y,J.z,Z)}reorder(J){return PQ.setFromEuler(this),this.setFromQuaternion(PQ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}w5.DEFAULT_ORDER="XYZ";class $J{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var x4=0,AQ=new I,l6=new P6,h5=new Y8,M7=new I,_9=new I,h4=new I,b4=new P6,kQ=new I(1,0,0),IQ=new I(0,1,0),wQ=new I(0,0,1),TQ={type:"added"},p4={type:"removed"},d6={type:"childadded",child:null},hJ={type:"childremoved",child:null};class M8 extends C6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:x4++}),this.uuid=I5(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=M8.DEFAULT_UP.clone();let J=new I,Z=new w5,Q=new P6,$=new I(1,1,1);function W(){Q.setFromEuler(Z,!1)}function Y(){Z.setFromQuaternion(Q,void 0,!1)}Z._onChange(W),Q._onChange(Y),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Z},quaternion:{configurable:!0,enumerable:!0,value:Q},scale:{configurable:!0,enumerable:!0,value:$},modelViewMatrix:{value:new Y8},normalMatrix:{value:new r0}}),this.matrix=new Y8,this.matrixWorld=new Y8,this.matrixAutoUpdate=M8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=M8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $J,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Z){this.quaternion.setFromAxisAngle(J,Z)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Z){return l6.setFromAxisAngle(J,Z),this.quaternion.multiply(l6),this}rotateOnWorldAxis(J,Z){return l6.setFromAxisAngle(J,Z),this.quaternion.premultiply(l6),this}rotateX(J){return this.rotateOnAxis(kQ,J)}rotateY(J){return this.rotateOnAxis(IQ,J)}rotateZ(J){return this.rotateOnAxis(wQ,J)}translateOnAxis(J,Z){return AQ.copy(J).applyQuaternion(this.quaternion),this.position.add(AQ.multiplyScalar(Z)),this}translateX(J){return this.translateOnAxis(kQ,J)}translateY(J){return this.translateOnAxis(IQ,J)}translateZ(J){return this.translateOnAxis(wQ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(h5.copy(this.matrixWorld).invert())}lookAt(J,Z,Q){if(J.isVector3)M7.copy(J);else M7.set(J,Z,Q);let $=this.parent;if(this.updateWorldMatrix(!0,!1),_9.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)h5.lookAt(_9,M7,this.up);else h5.lookAt(M7,_9,this.up);if(this.quaternion.setFromRotationMatrix(h5),$)h5.extractRotation($.matrixWorld),l6.setFromRotationMatrix(h5),this.quaternion.premultiply(l6.invert())}add(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.add(arguments[Z]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(TQ),d6.child=J,this.dispatchEvent(d6),d6.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.remove(arguments[Q]);return this}let Z=this.children.indexOf(J);if(Z!==-1)J.parent=null,this.children.splice(Z,1),J.dispatchEvent(p4),hJ.child=J,this.dispatchEvent(hJ),hJ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),h5.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),h5.multiply(J.parent.matrixWorld);return J.applyMatrix4(h5),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(TQ),d6.child=J,this.dispatchEvent(d6),d6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Z){if(this[J]===Z)return this;for(let Q=0,$=this.children.length;Q<$;Q++){let Y=this.children[Q].getObjectByProperty(J,Z);if(Y!==void 0)return Y}return}getObjectsByProperty(J,Z,Q=[]){if(this[J]===Z)Q.push(this);let $=this.children;for(let W=0,Y=$.length;W<Y;W++)$[W].getObjectsByProperty(J,Z,Q);return Q}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_9,J,h4),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_9,b4,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Z=this.matrixWorld.elements;return J.set(Z[8],Z[9],Z[10]).normalize()}raycast(){}traverse(J){J(this);let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].traverseVisible(J)}traverseAncestors(J){let Z=this.parent;if(Z!==null)J(Z),Z.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].updateMatrixWorld(J)}updateWorldMatrix(J,Z){let Q=this.parent;if(J===!0&&Q!==null)Q.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Z===!0){let $=this.children;for(let W=0,Y=$.length;W<Y;W++)$[W].updateWorldMatrix(!1,!0)}}toJSON(J){let Z=J===void 0||typeof J==="string",Q={};if(Z)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Q.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let $={};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.castShadow===!0)$.castShadow=!0;if(this.receiveShadow===!0)$.receiveShadow=!0;if(this.visible===!1)$.visible=!1;if(this.frustumCulled===!1)$.frustumCulled=!1;if(this.renderOrder!==0)$.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)$.userData=this.userData;if($.layers=this.layers.mask,$.matrix=this.matrix.toArray(),$.up=this.up.toArray(),this.matrixAutoUpdate===!1)$.matrixAutoUpdate=!1;if(this.isInstancedMesh){if($.type="InstancedMesh",$.count=this.count,$.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)$.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if($.type="BatchedMesh",$.perObjectFrustumCulled=this.perObjectFrustumCulled,$.sortObjects=this.sortObjects,$.drawRanges=this._drawRanges,$.reservedRanges=this._reservedRanges,$.visibility=this._visibility,$.active=this._active,$.bounds=this._bounds.map((K)=>({boxInitialized:K.boxInitialized,boxMin:K.box.min.toArray(),boxMax:K.box.max.toArray(),sphereInitialized:K.sphereInitialized,sphereRadius:K.sphere.radius,sphereCenter:K.sphere.center.toArray()})),$.maxInstanceCount=this._maxInstanceCount,$.maxVertexCount=this._maxVertexCount,$.maxIndexCount=this._maxIndexCount,$.geometryInitialized=this._geometryInitialized,$.geometryCount=this._geometryCount,$.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)$.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)$.boundingSphere={center:$.boundingSphere.center.toArray(),radius:$.boundingSphere.radius};if(this.boundingBox!==null)$.boundingBox={min:$.boundingBox.min.toArray(),max:$.boundingBox.max.toArray()}}function W(K,X){if(K[X.uuid]===void 0)K[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)$.background=this.background.toJSON();else if(this.background.isTexture)$.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)$.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){$.geometry=W(J.geometries,this.geometry);let K=this.geometry.parameters;if(K!==void 0&&K.shapes!==void 0){let X=K.shapes;if(Array.isArray(X))for(let H=0,q=X.length;H<q;H++){let G=X[H];W(J.shapes,G)}else W(J.shapes,X)}}if(this.isSkinnedMesh){if($.bindMode=this.bindMode,$.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),$.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let K=[];for(let X=0,H=this.material.length;X<H;X++)K.push(W(J.materials,this.material[X]));$.material=K}else $.material=W(J.materials,this.material);if(this.children.length>0){$.children=[];for(let K=0;K<this.children.length;K++)$.children.push(this.children[K].toJSON(J).object)}if(this.animations.length>0){$.animations=[];for(let K=0;K<this.animations.length;K++){let X=this.animations[K];$.animations.push(W(J.animations,X))}}if(Z){let K=Y(J.geometries),X=Y(J.materials),H=Y(J.textures),q=Y(J.images),G=Y(J.shapes),V=Y(J.skeletons),U=Y(J.animations),E=Y(J.nodes);if(K.length>0)Q.geometries=K;if(X.length>0)Q.materials=X;if(H.length>0)Q.textures=H;if(q.length>0)Q.images=q;if(G.length>0)Q.shapes=G;if(V.length>0)Q.skeletons=V;if(U.length>0)Q.animations=U;if(E.length>0)Q.nodes=E}return Q.object=$,Q;function Y(K){let X=[];for(let H in K){let q=K[H];delete q.metadata,X.push(q)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Z=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Z===!0)for(let Q=0;Q<J.children.length;Q++){let $=J.children[Q];this.add($.clone())}return this}}M8.DEFAULT_UP=new I(0,1,0);M8.DEFAULT_MATRIX_AUTO_UPDATE=!0;M8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var O5=new I,b5=new I,bJ=new I,p5=new I,c6=new I,n6=new I,SQ=new I,pJ=new I,gJ=new I,uJ=new I,mJ=new F8,lJ=new F8,dJ=new F8;class q5{constructor(J=new I,Z=new I,Q=new I){this.a=J,this.b=Z,this.c=Q}static getNormal(J,Z,Q,$){$.subVectors(Q,Z),O5.subVectors(J,Z),$.cross(O5);let W=$.lengthSq();if(W>0)return $.multiplyScalar(1/Math.sqrt(W));return $.set(0,0,0)}static getBarycoord(J,Z,Q,$,W){O5.subVectors($,Z),b5.subVectors(Q,Z),bJ.subVectors(J,Z);let Y=O5.dot(O5),K=O5.dot(b5),X=O5.dot(bJ),H=b5.dot(b5),q=b5.dot(bJ),G=Y*H-K*K;if(G===0)return W.set(0,0,0),null;let V=1/G,U=(H*X-K*q)*V,E=(Y*q-K*X)*V;return W.set(1-U-E,E,U)}static containsPoint(J,Z,Q,$){if(this.getBarycoord(J,Z,Q,$,p5)===null)return!1;return p5.x>=0&&p5.y>=0&&p5.x+p5.y<=1}static getInterpolation(J,Z,Q,$,W,Y,K,X){if(this.getBarycoord(J,Z,Q,$,p5)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(W,p5.x),X.addScaledVector(Y,p5.y),X.addScaledVector(K,p5.z),X}static getInterpolatedAttribute(J,Z,Q,$,W,Y){return mJ.setScalar(0),lJ.setScalar(0),dJ.setScalar(0),mJ.fromBufferAttribute(J,Z),lJ.fromBufferAttribute(J,Q),dJ.fromBufferAttribute(J,$),Y.setScalar(0),Y.addScaledVector(mJ,W.x),Y.addScaledVector(lJ,W.y),Y.addScaledVector(dJ,W.z),Y}static isFrontFacing(J,Z,Q,$){return O5.subVectors(Q,Z),b5.subVectors(J,Z),O5.cross(b5).dot($)<0?!0:!1}set(J,Z,Q){return this.a.copy(J),this.b.copy(Z),this.c.copy(Q),this}setFromPointsAndIndices(J,Z,Q,$){return this.a.copy(J[Z]),this.b.copy(J[Q]),this.c.copy(J[$]),this}setFromAttributeAndIndices(J,Z,Q,$){return this.a.fromBufferAttribute(J,Z),this.b.fromBufferAttribute(J,Q),this.c.fromBufferAttribute(J,$),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return O5.subVectors(this.c,this.b),b5.subVectors(this.a,this.b),O5.cross(b5).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return q5.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Z){return q5.getBarycoord(J,this.a,this.b,this.c,Z)}getInterpolation(J,Z,Q,$,W){return q5.getInterpolation(J,this.a,this.b,this.c,Z,Q,$,W)}containsPoint(J){return q5.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return q5.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Z){let Q=this.a,$=this.b,W=this.c,Y,K;c6.subVectors($,Q),n6.subVectors(W,Q),pJ.subVectors(J,Q);let X=c6.dot(pJ),H=n6.dot(pJ);if(X<=0&&H<=0)return Z.copy(Q);gJ.subVectors(J,$);let q=c6.dot(gJ),G=n6.dot(gJ);if(q>=0&&G<=q)return Z.copy($);let V=X*G-q*H;if(V<=0&&X>=0&&q<=0)return Y=X/(X-q),Z.copy(Q).addScaledVector(c6,Y);uJ.subVectors(J,W);let U=c6.dot(uJ),E=n6.dot(uJ);if(E>=0&&U<=E)return Z.copy(W);let N=U*H-X*E;if(N<=0&&H>=0&&E<=0)return K=H/(H-E),Z.copy(Q).addScaledVector(n6,K);let R=q*E-U*G;if(R<=0&&G-q>=0&&U-E>=0)return SQ.subVectors(W,$),K=(G-q)/(G-q+(U-E)),Z.copy($).addScaledVector(SQ,K);let D=1/(R+N+V);return Y=N*D,K=V*D,Z.copy(Q).addScaledVector(c6,Y).addScaledVector(n6,K)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var g$={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Z6={h:0,s:0,l:0},z7={h:0,s:0,l:0};function cJ(J,Z,Q){if(Q<0)Q+=1;if(Q>1)Q-=1;if(Q<0.16666666666666666)return J+(Z-J)*6*Q;if(Q<0.5)return Z;if(Q<0.6666666666666666)return J+(Z-J)*6*(0.6666666666666666-Q);return J}class z0{constructor(J,Z,Q){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Z,Q)}set(J,Z,Q){if(Z===void 0&&Q===void 0){let $=J;if($&&$.isColor)this.copy($);else if(typeof $==="number")this.setHex($);else if(typeof $==="string")this.setStyle($)}else this.setRGB(J,Z,Q);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Z="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,Q8.toWorkingColorSpace(this,Z),this}setRGB(J,Z,Q,$=Q8.workingColorSpace){return this.r=J,this.g=Z,this.b=Q,Q8.toWorkingColorSpace(this,$),this}setHSL(J,Z,Q,$=Q8.workingColorSpace){if(J=EZ(J,1),Z=f8(Z,0,1),Q=f8(Q,0,1),Z===0)this.r=this.g=this.b=Q;else{let W=Q<=0.5?Q*(1+Z):Q+Z-Q*Z,Y=2*Q-W;this.r=cJ(Y,W,J+0.3333333333333333),this.g=cJ(Y,W,J),this.b=cJ(Y,W,J-0.3333333333333333)}return Q8.toWorkingColorSpace(this,$),this}setStyle(J,Z="srgb"){function Q(W){if(W===void 0)return;if(parseFloat(W)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let $;if($=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,Y=$[1],K=$[2];switch(Y){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Q(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Z);if(W=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Q(W[4]),this.setRGB(Math.min(100,parseInt(W[1],10))/100,Math.min(100,parseInt(W[2],10))/100,Math.min(100,parseInt(W[3],10))/100,Z);break;case"hsl":case"hsla":if(W=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Q(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Z);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if($=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=$[1],Y=W.length;if(Y===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Z);else if(Y===6)return this.setHex(parseInt(W,16),Z);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Z);return this}setColorName(J,Z="srgb"){let Q=g$[J.toLowerCase()];if(Q!==void 0)this.setHex(Q,Z);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=g5(J.r),this.g=g5(J.g),this.b=g5(J.b),this}copyLinearToSRGB(J){return this.r=W9(J.r),this.g=W9(J.g),this.b=W9(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return Q8.fromWorkingColorSpace(u8.copy(this),J),Math.round(f8(u8.r*255,0,255))*65536+Math.round(f8(u8.g*255,0,255))*256+Math.round(f8(u8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Z=Q8.workingColorSpace){Q8.fromWorkingColorSpace(u8.copy(this),Z);let{r:Q,g:$,b:W}=u8,Y=Math.max(Q,$,W),K=Math.min(Q,$,W),X,H,q=(K+Y)/2;if(K===Y)X=0,H=0;else{let G=Y-K;switch(H=q<=0.5?G/(Y+K):G/(2-Y-K),Y){case Q:X=($-W)/G+($<W?6:0);break;case $:X=(W-Q)/G+2;break;case W:X=(Q-$)/G+4;break}X/=6}return J.h=X,J.s=H,J.l=q,J}getRGB(J,Z=Q8.workingColorSpace){return Q8.fromWorkingColorSpace(u8.copy(this),Z),J.r=u8.r,J.g=u8.g,J.b=u8.b,J}getStyle(J="srgb"){Q8.fromWorkingColorSpace(u8.copy(this),J);let{r:Z,g:Q,b:$}=u8;if(J!=="srgb")return`color(${J} ${Z.toFixed(3)} ${Q.toFixed(3)} ${$.toFixed(3)})`;return`rgb(${Math.round(Z*255)},${Math.round(Q*255)},${Math.round($*255)})`}offsetHSL(J,Z,Q){return this.getHSL(Z6),this.setHSL(Z6.h+J,Z6.s+Z,Z6.l+Q)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Z){return this.r=J.r+Z.r,this.g=J.g+Z.g,this.b=J.b+Z.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Z){return this.r+=(J.r-this.r)*Z,this.g+=(J.g-this.g)*Z,this.b+=(J.b-this.b)*Z,this}lerpColors(J,Z,Q){return this.r=J.r+(Z.r-J.r)*Q,this.g=J.g+(Z.g-J.g)*Q,this.b=J.b+(Z.b-J.b)*Q,this}lerpHSL(J,Z){this.getHSL(Z6),J.getHSL(z7);let Q=f9(Z6.h,z7.h,Z),$=f9(Z6.s,z7.s,Z),W=f9(Z6.l,z7.l,Z);return this.setHSL(Q,$,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Z=this.r,Q=this.g,$=this.b,W=J.elements;return this.r=W[0]*Z+W[3]*Q+W[6]*$,this.g=W[1]*Z+W[4]*Q+W[7]*$,this.b=W[2]*Z+W[5]*Q+W[8]*$,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Z=0){return this.r=J[Z],this.g=J[Z+1],this.b=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.r,J[Z+1]=this.g,J[Z+2]=this.b,J}fromBufferAttribute(J,Z){return this.r=J.getX(Z),this.g=J.getY(Z),this.b=J.getZ(Z),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var u8=new z0;z0.NAMES=g$;var g4=0;class m5 extends C6{static get type(){return"Material"}get type(){return this.constructor.type}set type(J){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:g4++}),this.uuid=I5(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new z0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Z in J){let Q=J[Z];if(Q===void 0){console.warn(`THREE.Material: parameter '${Z}' has value of undefined.`);continue}let $=this[Z];if($===void 0){console.warn(`THREE.Material: '${Z}' is not a property of THREE.${this.type}.`);continue}if($&&$.isColor)$.set(Q);else if($&&$.isVector3&&(Q&&Q.isVector3))$.copy(Q);else this[Z]=Q}}toJSON(J){let Z=J===void 0||typeof J==="string";if(Z)J={textures:{},images:{}};let Q={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(Q.uuid=this.uuid,Q.type=this.type,this.name!=="")Q.name=this.name;if(this.color&&this.color.isColor)Q.color=this.color.getHex();if(this.roughness!==void 0)Q.roughness=this.roughness;if(this.metalness!==void 0)Q.metalness=this.metalness;if(this.sheen!==void 0)Q.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Q.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Q.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Q.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Q.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Q.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Q.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Q.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Q.shininess=this.shininess;if(this.clearcoat!==void 0)Q.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Q.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Q.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Q.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Q.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Q.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)Q.dispersion=this.dispersion;if(this.iridescence!==void 0)Q.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Q.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Q.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Q.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Q.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Q.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Q.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Q.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Q.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Q.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Q.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Q.lightMap=this.lightMap.toJSON(J).uuid,Q.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Q.aoMap=this.aoMap.toJSON(J).uuid,Q.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Q.bumpMap=this.bumpMap.toJSON(J).uuid,Q.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Q.normalMap=this.normalMap.toJSON(J).uuid,Q.normalMapType=this.normalMapType,Q.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Q.displacementMap=this.displacementMap.toJSON(J).uuid,Q.displacementScale=this.displacementScale,Q.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Q.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Q.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Q.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Q.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Q.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Q.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Q.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Q.combine=this.combine}if(this.envMapRotation!==void 0)Q.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Q.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Q.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Q.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Q.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Q.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Q.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Q.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Q.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Q.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Q.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Q.size=this.size;if(this.shadowSide!==null)Q.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Q.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Q.blending=this.blending;if(this.side!==0)Q.side=this.side;if(this.vertexColors===!0)Q.vertexColors=!0;if(this.opacity<1)Q.opacity=this.opacity;if(this.transparent===!0)Q.transparent=!0;if(this.blendSrc!==204)Q.blendSrc=this.blendSrc;if(this.blendDst!==205)Q.blendDst=this.blendDst;if(this.blendEquation!==100)Q.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Q.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Q.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Q.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Q.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Q.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Q.depthFunc=this.depthFunc;if(this.depthTest===!1)Q.depthTest=this.depthTest;if(this.depthWrite===!1)Q.depthWrite=this.depthWrite;if(this.colorWrite===!1)Q.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Q.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Q.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Q.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Q.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Q.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Q.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Q.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Q.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Q.rotation=this.rotation;if(this.polygonOffset===!0)Q.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Q.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Q.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Q.linewidth=this.linewidth;if(this.dashSize!==void 0)Q.dashSize=this.dashSize;if(this.gapSize!==void 0)Q.gapSize=this.gapSize;if(this.scale!==void 0)Q.scale=this.scale;if(this.dithering===!0)Q.dithering=!0;if(this.alphaTest>0)Q.alphaTest=this.alphaTest;if(this.alphaHash===!0)Q.alphaHash=!0;if(this.alphaToCoverage===!0)Q.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Q.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Q.forceSinglePass=!0;if(this.wireframe===!0)Q.wireframe=!0;if(this.wireframeLinewidth>1)Q.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Q.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Q.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Q.flatShading=!0;if(this.visible===!1)Q.visible=!1;if(this.toneMapped===!1)Q.toneMapped=!1;if(this.fog===!1)Q.fog=!1;if(Object.keys(this.userData).length>0)Q.userData=this.userData;function $(W){let Y=[];for(let K in W){let X=W[K];delete X.metadata,Y.push(X)}return Y}if(Z){let W=$(J.textures),Y=$(J.images);if(W.length>0)Q.textures=W;if(Y.length>0)Q.images=Y}return Q}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Z=J.clippingPlanes,Q=null;if(Z!==null){let $=Z.length;Q=Array($);for(let W=0;W!==$;++W)Q[W]=Z[W].clone()}return this.clippingPlanes=Q,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class x8 extends m5{static get type(){return"MeshBasicMaterial"}constructor(J){super();this.isMeshBasicMaterial=!0,this.color=new z0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new w5,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var I8=new I,B7=new r;class z8{constructor(J,Z,Q=!1){if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Z,this.count=J!==void 0?J.length/Z:0,this.normalized=Q,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Z,Q){J*=this.itemSize,Q*=Z.itemSize;for(let $=0,W=this.itemSize;$<W;$++)this.array[J+$]=Z.array[Q+$];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Z=0,Q=this.count;Z<Q;Z++)B7.fromBufferAttribute(this,Z),B7.applyMatrix3(J),this.setXY(Z,B7.x,B7.y);else if(this.itemSize===3)for(let Z=0,Q=this.count;Z<Q;Z++)I8.fromBufferAttribute(this,Z),I8.applyMatrix3(J),this.setXYZ(Z,I8.x,I8.y,I8.z);return this}applyMatrix4(J){for(let Z=0,Q=this.count;Z<Q;Z++)I8.fromBufferAttribute(this,Z),I8.applyMatrix4(J),this.setXYZ(Z,I8.x,I8.y,I8.z);return this}applyNormalMatrix(J){for(let Z=0,Q=this.count;Z<Q;Z++)I8.fromBufferAttribute(this,Z),I8.applyNormalMatrix(J),this.setXYZ(Z,I8.x,I8.y,I8.z);return this}transformDirection(J){for(let Z=0,Q=this.count;Z<Q;Z++)I8.fromBufferAttribute(this,Z),I8.transformDirection(J),this.setXYZ(Z,I8.x,I8.y,I8.z);return this}set(J,Z=0){return this.array.set(J,Z),this}getComponent(J,Z){let Q=this.array[J*this.itemSize+Z];if(this.normalized)Q=R5(Q,this.array);return Q}setComponent(J,Z,Q){if(this.normalized)Q=G8(Q,this.array);return this.array[J*this.itemSize+Z]=Q,this}getX(J){let Z=this.array[J*this.itemSize];if(this.normalized)Z=R5(Z,this.array);return Z}setX(J,Z){if(this.normalized)Z=G8(Z,this.array);return this.array[J*this.itemSize]=Z,this}getY(J){let Z=this.array[J*this.itemSize+1];if(this.normalized)Z=R5(Z,this.array);return Z}setY(J,Z){if(this.normalized)Z=G8(Z,this.array);return this.array[J*this.itemSize+1]=Z,this}getZ(J){let Z=this.array[J*this.itemSize+2];if(this.normalized)Z=R5(Z,this.array);return Z}setZ(J,Z){if(this.normalized)Z=G8(Z,this.array);return this.array[J*this.itemSize+2]=Z,this}getW(J){let Z=this.array[J*this.itemSize+3];if(this.normalized)Z=R5(Z,this.array);return Z}setW(J,Z){if(this.normalized)Z=G8(Z,this.array);return this.array[J*this.itemSize+3]=Z,this}setXY(J,Z,Q){if(J*=this.itemSize,this.normalized)Z=G8(Z,this.array),Q=G8(Q,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this}setXYZ(J,Z,Q,$){if(J*=this.itemSize,this.normalized)Z=G8(Z,this.array),Q=G8(Q,this.array),$=G8($,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this.array[J+2]=$,this}setXYZW(J,Z,Q,$,W){if(J*=this.itemSize,this.normalized)Z=G8(Z,this.array),Q=G8(Q,this.array),$=G8($,this.array),W=G8(W,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this.array[J+2]=$,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class OZ extends z8{constructor(J,Z,Q){super(new Uint16Array(J),Z,Q)}}class RZ extends z8{constructor(J,Z,Q){super(new Uint32Array(J),Z,Q)}}class d0 extends z8{constructor(J,Z,Q){super(new Float32Array(J),Z,Q)}}var u4=0,H5=new Y8,nJ=new M8,s6=new I,Z5=new Y6,L9=new Y6,j8=new I;class q8 extends C6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u4++}),this.uuid=I5(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((x$(J))?RZ:OZ)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Z){return this.attributes[J]=Z,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Z,Q=0){this.groups.push({start:J,count:Z,materialIndex:Q})}clearGroups(){this.groups=[]}setDrawRange(J,Z){this.drawRange.start=J,this.drawRange.count=Z}applyMatrix4(J){let Z=this.attributes.position;if(Z!==void 0)Z.applyMatrix4(J),Z.needsUpdate=!0;let Q=this.attributes.normal;if(Q!==void 0){let W=new r0().getNormalMatrix(J);Q.applyNormalMatrix(W),Q.needsUpdate=!0}let $=this.attributes.tangent;if($!==void 0)$.transformDirection(J),$.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return H5.makeRotationFromQuaternion(J),this.applyMatrix4(H5),this}rotateX(J){return H5.makeRotationX(J),this.applyMatrix4(H5),this}rotateY(J){return H5.makeRotationY(J),this.applyMatrix4(H5),this}rotateZ(J){return H5.makeRotationZ(J),this.applyMatrix4(H5),this}translate(J,Z,Q){return H5.makeTranslation(J,Z,Q),this.applyMatrix4(H5),this}scale(J,Z,Q){return H5.makeScale(J,Z,Q),this.applyMatrix4(H5),this}lookAt(J){return nJ.lookAt(J),nJ.updateMatrix(),this.applyMatrix4(nJ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(s6).negate(),this.translate(s6.x,s6.y,s6.z),this}setFromPoints(J){let Z=this.getAttribute("position");if(Z===void 0){let Q=[];for(let $=0,W=J.length;$<W;$++){let Y=J[$];Q.push(Y.x,Y.y,Y.z||0)}this.setAttribute("position",new d0(Q,3))}else{for(let Q=0,$=Z.count;Q<$;Q++){let W=J[Q];Z.setXYZ(Q,W.x,W.y,W.z||0)}if(J.length>Z.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Z.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Y6;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Z)for(let Q=0,$=Z.length;Q<$;Q++){let W=Z[Q];if(Z5.setFromBufferAttribute(W),this.morphTargetsRelative)j8.addVectors(this.boundingBox.min,Z5.min),this.boundingBox.expandByPoint(j8),j8.addVectors(this.boundingBox.max,Z5.max),this.boundingBox.expandByPoint(j8);else this.boundingBox.expandByPoint(Z5.min),this.boundingBox.expandByPoint(Z5.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new K6;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(J){let Q=this.boundingSphere.center;if(Z5.setFromBufferAttribute(J),Z)for(let W=0,Y=Z.length;W<Y;W++){let K=Z[W];if(L9.setFromBufferAttribute(K),this.morphTargetsRelative)j8.addVectors(Z5.min,L9.min),Z5.expandByPoint(j8),j8.addVectors(Z5.max,L9.max),Z5.expandByPoint(j8);else Z5.expandByPoint(L9.min),Z5.expandByPoint(L9.max)}Z5.getCenter(Q);let $=0;for(let W=0,Y=J.count;W<Y;W++)j8.fromBufferAttribute(J,W),$=Math.max($,Q.distanceToSquared(j8));if(Z)for(let W=0,Y=Z.length;W<Y;W++){let K=Z[W],X=this.morphTargetsRelative;for(let H=0,q=K.count;H<q;H++){if(j8.fromBufferAttribute(K,H),X)s6.fromBufferAttribute(J,H),j8.add(s6);$=Math.max($,Q.distanceToSquared(j8))}}if(this.boundingSphere.radius=Math.sqrt($),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Z=this.attributes;if(J===null||Z.position===void 0||Z.normal===void 0||Z.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Q,normal:$,uv:W}=Z;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new z8(new Float32Array(4*Q.count),4));let Y=this.getAttribute("tangent"),K=[],X=[];for(let _=0;_<Q.count;_++)K[_]=new I,X[_]=new I;let H=new I,q=new I,G=new I,V=new r,U=new r,E=new r,N=new I,R=new I;function D(_,T,z){H.fromBufferAttribute(Q,_),q.fromBufferAttribute(Q,T),G.fromBufferAttribute(Q,z),V.fromBufferAttribute(W,_),U.fromBufferAttribute(W,T),E.fromBufferAttribute(W,z),q.sub(H),G.sub(H),U.sub(V),E.sub(V);let L=1/(U.x*E.y-E.x*U.y);if(!isFinite(L))return;N.copy(q).multiplyScalar(E.y).addScaledVector(G,-U.y).multiplyScalar(L),R.copy(G).multiplyScalar(U.x).addScaledVector(q,-E.x).multiplyScalar(L),K[_].add(N),K[T].add(N),K[z].add(N),X[_].add(R),X[T].add(R),X[z].add(R)}let F=this.groups;if(F.length===0)F=[{start:0,count:J.count}];for(let _=0,T=F.length;_<T;++_){let z=F[_],L=z.start,S=z.count;for(let y=L,p=L+S;y<p;y+=3)D(J.getX(y+0),J.getX(y+1),J.getX(y+2))}let M=new I,O=new I,B=new I,k=new I;function C(_){B.fromBufferAttribute($,_),k.copy(B);let T=K[_];M.copy(T),M.sub(B.multiplyScalar(B.dot(T))).normalize(),O.crossVectors(k,T);let L=O.dot(X[_])<0?-1:1;Y.setXYZW(_,M.x,M.y,M.z,L)}for(let _=0,T=F.length;_<T;++_){let z=F[_],L=z.start,S=z.count;for(let y=L,p=L+S;y<p;y+=3)C(J.getX(y+0)),C(J.getX(y+1)),C(J.getX(y+2))}}computeVertexNormals(){let J=this.index,Z=this.getAttribute("position");if(Z!==void 0){let Q=this.getAttribute("normal");if(Q===void 0)Q=new z8(new Float32Array(Z.count*3),3),this.setAttribute("normal",Q);else for(let V=0,U=Q.count;V<U;V++)Q.setXYZ(V,0,0,0);let $=new I,W=new I,Y=new I,K=new I,X=new I,H=new I,q=new I,G=new I;if(J)for(let V=0,U=J.count;V<U;V+=3){let E=J.getX(V+0),N=J.getX(V+1),R=J.getX(V+2);$.fromBufferAttribute(Z,E),W.fromBufferAttribute(Z,N),Y.fromBufferAttribute(Z,R),q.subVectors(Y,W),G.subVectors($,W),q.cross(G),K.fromBufferAttribute(Q,E),X.fromBufferAttribute(Q,N),H.fromBufferAttribute(Q,R),K.add(q),X.add(q),H.add(q),Q.setXYZ(E,K.x,K.y,K.z),Q.setXYZ(N,X.x,X.y,X.z),Q.setXYZ(R,H.x,H.y,H.z)}else for(let V=0,U=Z.count;V<U;V+=3)$.fromBufferAttribute(Z,V+0),W.fromBufferAttribute(Z,V+1),Y.fromBufferAttribute(Z,V+2),q.subVectors(Y,W),G.subVectors($,W),q.cross(G),Q.setXYZ(V+0,q.x,q.y,q.z),Q.setXYZ(V+1,q.x,q.y,q.z),Q.setXYZ(V+2,q.x,q.y,q.z);this.normalizeNormals(),Q.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Z=0,Q=J.count;Z<Q;Z++)j8.fromBufferAttribute(J,Z),j8.normalize(),J.setXYZ(Z,j8.x,j8.y,j8.z)}toNonIndexed(){function J(K,X){let{array:H,itemSize:q,normalized:G}=K,V=new H.constructor(X.length*q),U=0,E=0;for(let N=0,R=X.length;N<R;N++){if(K.isInterleavedBufferAttribute)U=X[N]*K.data.stride+K.offset;else U=X[N]*q;for(let D=0;D<q;D++)V[E++]=H[U++]}return new z8(V,q,G)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Z=new q8,Q=this.index.array,$=this.attributes;for(let K in $){let X=$[K],H=J(X,Q);Z.setAttribute(K,H)}let W=this.morphAttributes;for(let K in W){let X=[],H=W[K];for(let q=0,G=H.length;q<G;q++){let V=H[q],U=J(V,Q);X.push(U)}Z.morphAttributes[K]=X}Z.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;for(let K=0,X=Y.length;K<X;K++){let H=Y[K];Z.addGroup(H.start,H.count,H.materialIndex)}return Z}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let X=this.parameters;for(let H in X)if(X[H]!==void 0)J[H]=X[H];return J}J.data={attributes:{}};let Z=this.index;if(Z!==null)J.data.index={type:Z.array.constructor.name,array:Array.prototype.slice.call(Z.array)};let Q=this.attributes;for(let X in Q){let H=Q[X];J.data.attributes[X]=H.toJSON(J.data)}let $={},W=!1;for(let X in this.morphAttributes){let H=this.morphAttributes[X],q=[];for(let G=0,V=H.length;G<V;G++){let U=H[G];q.push(U.toJSON(J.data))}if(q.length>0)$[X]=q,W=!0}if(W)J.data.morphAttributes=$,J.data.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;if(Y.length>0)J.data.groups=JSON.parse(JSON.stringify(Y));let K=this.boundingSphere;if(K!==null)J.data.boundingSphere={center:K.center.toArray(),radius:K.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Z={};this.name=J.name;let Q=J.index;if(Q!==null)this.setIndex(Q.clone(Z));let $=J.attributes;for(let H in $){let q=$[H];this.setAttribute(H,q.clone(Z))}let W=J.morphAttributes;for(let H in W){let q=[],G=W[H];for(let V=0,U=G.length;V<U;V++)q.push(G[V].clone(Z));this.morphAttributes[H]=q}this.morphTargetsRelative=J.morphTargetsRelative;let Y=J.groups;for(let H=0,q=Y.length;H<q;H++){let G=Y[H];this.addGroup(G.start,G.count,G.materialIndex)}let K=J.boundingBox;if(K!==null)this.boundingBox=K.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var vQ=new Y8,O6=new d9,_7=new K6,jQ=new I,L7=new I,C7=new I,P7=new I,sJ=new I,A7=new I,fQ=new I,k7=new I;class W0 extends M8{constructor(J=new q8,Z=new x8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){if(super.copy(J,Z),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let K=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=W}}}}getVertexPosition(J,Z){let Q=this.geometry,$=Q.attributes.position,W=Q.morphAttributes.position,Y=Q.morphTargetsRelative;Z.fromBufferAttribute($,J);let K=this.morphTargetInfluences;if(W&&K){A7.set(0,0,0);for(let X=0,H=W.length;X<H;X++){let q=K[X],G=W[X];if(q===0)continue;if(sJ.fromBufferAttribute(G,J),Y)A7.addScaledVector(sJ,q);else A7.addScaledVector(sJ.sub(Z),q)}Z.add(A7)}return Z}raycast(J,Z){let Q=this.geometry,$=this.material,W=this.matrixWorld;if($===void 0)return;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(_7.copy(Q.boundingSphere),_7.applyMatrix4(W),O6.copy(J.ray).recast(J.near),_7.containsPoint(O6.origin)===!1){if(O6.intersectSphere(_7,jQ)===null)return;if(O6.origin.distanceToSquared(jQ)>(J.far-J.near)**2)return}if(vQ.copy(W).invert(),O6.copy(J.ray).applyMatrix4(vQ),Q.boundingBox!==null){if(O6.intersectsBox(Q.boundingBox)===!1)return}this._computeIntersections(J,Z,O6)}_computeIntersections(J,Z,Q){let $,W=this.geometry,Y=this.material,K=W.index,X=W.attributes.position,H=W.attributes.uv,q=W.attributes.uv1,G=W.attributes.normal,V=W.groups,U=W.drawRange;if(K!==null)if(Array.isArray(Y))for(let E=0,N=V.length;E<N;E++){let R=V[E],D=Y[R.materialIndex],F=Math.max(R.start,U.start),M=Math.min(K.count,Math.min(R.start+R.count,U.start+U.count));for(let O=F,B=M;O<B;O+=3){let k=K.getX(O),C=K.getX(O+1),_=K.getX(O+2);if($=I7(this,D,J,Q,H,q,G,k,C,_),$)$.faceIndex=Math.floor(O/3),$.face.materialIndex=R.materialIndex,Z.push($)}}else{let E=Math.max(0,U.start),N=Math.min(K.count,U.start+U.count);for(let R=E,D=N;R<D;R+=3){let F=K.getX(R),M=K.getX(R+1),O=K.getX(R+2);if($=I7(this,Y,J,Q,H,q,G,F,M,O),$)$.faceIndex=Math.floor(R/3),Z.push($)}}else if(X!==void 0)if(Array.isArray(Y))for(let E=0,N=V.length;E<N;E++){let R=V[E],D=Y[R.materialIndex],F=Math.max(R.start,U.start),M=Math.min(X.count,Math.min(R.start+R.count,U.start+U.count));for(let O=F,B=M;O<B;O+=3){let k=O,C=O+1,_=O+2;if($=I7(this,D,J,Q,H,q,G,k,C,_),$)$.faceIndex=Math.floor(O/3),$.face.materialIndex=R.materialIndex,Z.push($)}}else{let E=Math.max(0,U.start),N=Math.min(X.count,U.start+U.count);for(let R=E,D=N;R<D;R+=3){let F=R,M=R+1,O=R+2;if($=I7(this,Y,J,Q,H,q,G,F,M,O),$)$.faceIndex=Math.floor(R/3),Z.push($)}}}}function m4(J,Z,Q,$,W,Y,K,X){let H;if(Z.side===1)H=$.intersectTriangle(K,Y,W,!0,X);else H=$.intersectTriangle(W,Y,K,Z.side===0,X);if(H===null)return null;k7.copy(X),k7.applyMatrix4(J.matrixWorld);let q=Q.ray.origin.distanceTo(k7);if(q<Q.near||q>Q.far)return null;return{distance:q,point:k7.clone(),object:J}}function I7(J,Z,Q,$,W,Y,K,X,H,q){J.getVertexPosition(X,L7),J.getVertexPosition(H,C7),J.getVertexPosition(q,P7);let G=m4(J,Z,Q,$,L7,C7,P7,fQ);if(G){let V=new I;if(q5.getBarycoord(fQ,L7,C7,P7,V),W)G.uv=q5.getInterpolatedAttribute(W,X,H,q,V,new r);if(Y)G.uv1=q5.getInterpolatedAttribute(Y,X,H,q,V,new r);if(K){if(G.normal=q5.getInterpolatedAttribute(K,X,H,q,V,new I),G.normal.dot($.direction)>0)G.normal.multiplyScalar(-1)}let U={a:X,b:H,c:q,normal:new I,materialIndex:0};q5.getNormal(L7,C7,P7,U.normal),G.face=U,G.barycoord=V}return G}class A8 extends q8{constructor(J=1,Z=1,Q=1,$=1,W=1,Y=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Z,depth:Q,widthSegments:$,heightSegments:W,depthSegments:Y};let K=this;$=Math.floor($),W=Math.floor(W),Y=Math.floor(Y);let X=[],H=[],q=[],G=[],V=0,U=0;E("z","y","x",-1,-1,Q,Z,J,Y,W,0),E("z","y","x",1,-1,Q,Z,-J,Y,W,1),E("x","z","y",1,1,J,Q,Z,$,Y,2),E("x","z","y",1,-1,J,Q,-Z,$,Y,3),E("x","y","z",1,-1,J,Z,Q,$,W,4),E("x","y","z",-1,-1,J,Z,-Q,$,W,5),this.setIndex(X),this.setAttribute("position",new d0(H,3)),this.setAttribute("normal",new d0(q,3)),this.setAttribute("uv",new d0(G,2));function E(N,R,D,F,M,O,B,k,C,_,T){let z=O/C,L=B/_,S=O/2,y=B/2,p=k/2,u=C+1,a=_+1,s=0,t=0,d=new I;for(let V0=0;V0<a;V0++){let E0=V0*L-y;for(let v0=0;v0<u;v0++){let o0=v0*z-S;d[N]=o0*F,d[R]=E0*M,d[D]=p,H.push(d.x,d.y,d.z),d[N]=0,d[R]=0,d[D]=k>0?1:-1,q.push(d.x,d.y,d.z),G.push(v0/C),G.push(1-V0/_),s+=1}}for(let V0=0;V0<_;V0++)for(let E0=0;E0<C;E0++){let v0=V+E0+u*V0,o0=V+E0+u*(V0+1),J0=V+(E0+1)+u*(V0+1),G0=V+(E0+1)+u*V0;X.push(v0,o0,G0),X.push(o0,J0,G0),t+=6}K.addGroup(U,t,T),U+=t,V+=s}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new A8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function Y9(J){let Z={};for(let Q in J){Z[Q]={};for(let $ in J[Q]){let W=J[Q][$];if(W&&(W.isColor||W.isMatrix3||W.isMatrix4||W.isVector2||W.isVector3||W.isVector4||W.isTexture||W.isQuaternion))if(W.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Z[Q][$]=null;else Z[Q][$]=W.clone();else if(Array.isArray(W))Z[Q][$]=W.slice();else Z[Q][$]=W}}return Z}function n8(J){let Z={};for(let Q=0;Q<J.length;Q++){let $=Y9(J[Q]);for(let W in $)Z[W]=$[W]}return Z}function l4(J){let Z=[];for(let Q=0;Q<J.length;Q++)Z.push(J[Q].clone());return Z}function u$(J){let Z=J.getRenderTarget();if(Z===null)return J.outputColorSpace;if(Z.isXRRenderTarget===!0)return Z.texture.colorSpace;return Q8.workingColorSpace}var X6={clone:Y9,merge:n8},d4=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c4=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class P8 extends m5{static get type(){return"ShaderMaterial"}constructor(J){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d4,this.fragmentShader=c4,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=Y9(J.uniforms),this.uniformsGroups=l4(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Z=super.toJSON(J);Z.glslVersion=this.glslVersion,Z.uniforms={};for(let $ in this.uniforms){let Y=this.uniforms[$].value;if(Y&&Y.isTexture)Z.uniforms[$]={type:"t",value:Y.toJSON(J).uuid};else if(Y&&Y.isColor)Z.uniforms[$]={type:"c",value:Y.getHex()};else if(Y&&Y.isVector2)Z.uniforms[$]={type:"v2",value:Y.toArray()};else if(Y&&Y.isVector3)Z.uniforms[$]={type:"v3",value:Y.toArray()};else if(Y&&Y.isVector4)Z.uniforms[$]={type:"v4",value:Y.toArray()};else if(Y&&Y.isMatrix3)Z.uniforms[$]={type:"m3",value:Y.toArray()};else if(Y&&Y.isMatrix4)Z.uniforms[$]={type:"m4",value:Y.toArray()};else Z.uniforms[$]={value:Y}}if(Object.keys(this.defines).length>0)Z.defines=this.defines;Z.vertexShader=this.vertexShader,Z.fragmentShader=this.fragmentShader,Z.lights=this.lights,Z.clipping=this.clipping;let Q={};for(let $ in this.extensions)if(this.extensions[$]===!0)Q[$]=!0;if(Object.keys(Q).length>0)Z.extensions=Q;return Z}}class MZ extends M8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Y8,this.projectionMatrix=new Y8,this.projectionMatrixInverse=new Y8,this.coordinateSystem=2000}copy(J,Z){return super.copy(J,Z),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Z){super.updateWorldMatrix(J,Z),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Q6=new I,yQ=new r,xQ=new r;class s8 extends MZ{constructor(J=50,Z=1,Q=0.1,$=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Q,this.far=$,this.focus=10,this.aspect=Z,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Z=0.5*this.getFilmHeight()/J;this.fov=b9*2*Math.atan(Z),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(j9*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return b9*2*Math.atan(Math.tan(j9*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Z,Q){Q6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(Q6.x,Q6.y).multiplyScalar(-J/Q6.z),Q6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(Q6.x,Q6.y).multiplyScalar(-J/Q6.z)}getViewSize(J,Z){return this.getViewBounds(J,yQ,xQ),Z.subVectors(xQ,yQ)}setViewOffset(J,Z,Q,$,W,Y){if(this.aspect=J/Z,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=Q,this.view.offsetY=$,this.view.width=W,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Z=J*Math.tan(j9*0.5*this.fov)/this.zoom,Q=2*Z,$=this.aspect*Q,W=-0.5*$,Y=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:H}=Y;W+=Y.offsetX*$/X,Z-=Y.offsetY*Q/H,$*=Y.width/X,Q*=Y.height/H}let K=this.filmOffset;if(K!==0)W+=J*K/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+$,Z,Z-Q,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.fov=this.fov,Z.object.zoom=this.zoom,Z.object.near=this.near,Z.object.far=this.far,Z.object.focus=this.focus,Z.object.aspect=this.aspect,this.view!==null)Z.object.view=Object.assign({},this.view);return Z.object.filmGauge=this.filmGauge,Z.object.filmOffset=this.filmOffset,Z}}var o6=-90,i6=1;class m$ extends M8{constructor(J,Z,Q){super();this.type="CubeCamera",this.renderTarget=Q,this.coordinateSystem=null,this.activeMipmapLevel=0;let $=new s8(o6,i6,J,Z);$.layers=this.layers,this.add($);let W=new s8(o6,i6,J,Z);W.layers=this.layers,this.add(W);let Y=new s8(o6,i6,J,Z);Y.layers=this.layers,this.add(Y);let K=new s8(o6,i6,J,Z);K.layers=this.layers,this.add(K);let X=new s8(o6,i6,J,Z);X.layers=this.layers,this.add(X);let H=new s8(o6,i6,J,Z);H.layers=this.layers,this.add(H)}updateCoordinateSystem(){let J=this.coordinateSystem,Z=this.children.concat(),[Q,$,W,Y,K,X]=Z;for(let H of Z)this.remove(H);if(J===2000)Q.up.set(0,1,0),Q.lookAt(1,0,0),$.up.set(0,1,0),$.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),Y.up.set(0,0,1),Y.lookAt(0,-1,0),K.up.set(0,1,0),K.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)Q.up.set(0,-1,0),Q.lookAt(-1,0,0),$.up.set(0,-1,0),$.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),Y.up.set(0,0,-1),Y.lookAt(0,-1,0),K.up.set(0,-1,0),K.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let H of Z)this.add(H),H.updateMatrixWorld()}update(J,Z){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Q,activeMipmapLevel:$}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,Y,K,X,H,q]=this.children,G=J.getRenderTarget(),V=J.getActiveCubeFace(),U=J.getActiveMipmapLevel(),E=J.xr.enabled;J.xr.enabled=!1;let N=Q.texture.generateMipmaps;Q.texture.generateMipmaps=!1,J.setRenderTarget(Q,0,$),J.render(Z,W),J.setRenderTarget(Q,1,$),J.render(Z,Y),J.setRenderTarget(Q,2,$),J.render(Z,K),J.setRenderTarget(Q,3,$),J.render(Z,X),J.setRenderTarget(Q,4,$),J.render(Z,H),Q.texture.generateMipmaps=N,J.setRenderTarget(Q,5,$),J.render(Z,q),J.setRenderTarget(G,V,U),J.xr.enabled=E,Q.texture.needsPMREMUpdate=!0}}class zZ extends m8{constructor(J,Z,Q,$,W,Y,K,X,H,q){J=J!==void 0?J:[],Z=Z!==void 0?Z:301;super(J,Z,Q,$,W,Y,K,X,H,q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class l$ extends l8{constructor(J=1,Z={}){super(J,J,Z);this.isWebGLCubeRenderTarget=!0;let Q={width:J,height:J,depth:1},$=[Q,Q,Q,Q,Q,Q];this.texture=new zZ($,Z.mapping,Z.wrapS,Z.wrapT,Z.magFilter,Z.minFilter,Z.format,Z.type,Z.anisotropy,Z.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Z.generateMipmaps!==void 0?Z.generateMipmaps:!1,this.texture.minFilter=Z.minFilter!==void 0?Z.minFilter:1006}fromEquirectangularTexture(J,Z){this.texture.type=Z.type,this.texture.colorSpace=Z.colorSpace,this.texture.generateMipmaps=Z.generateMipmaps,this.texture.minFilter=Z.minFilter,this.texture.magFilter=Z.magFilter;let Q={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},$=new A8(5,5,5),W=new P8({name:"CubemapFromEquirect",uniforms:Y9(Q.uniforms),vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader,side:1,blending:0});W.uniforms.tEquirect.value=Z;let Y=new W0($,W),K=Z.minFilter;if(Z.minFilter===1008)Z.minFilter=1006;return new m$(1,10,this).update(J,Y),Z.minFilter=K,Y.geometry.dispose(),Y.material.dispose(),this}clear(J,Z,Q,$){let W=J.getRenderTarget();for(let Y=0;Y<6;Y++)J.setRenderTarget(this,Y),J.clear(Z,Q,$);J.setRenderTarget(W)}}var oJ=new I,n4=new I,s4=new r0;class A5{constructor(J=new I(1,0,0),Z=0){this.isPlane=!0,this.normal=J,this.constant=Z}set(J,Z){return this.normal.copy(J),this.constant=Z,this}setComponents(J,Z,Q,$){return this.normal.set(J,Z,Q),this.constant=$,this}setFromNormalAndCoplanarPoint(J,Z){return this.normal.copy(J),this.constant=-Z.dot(this.normal),this}setFromCoplanarPoints(J,Z,Q){let $=oJ.subVectors(Q,Z).cross(n4.subVectors(J,Z)).normalize();return this.setFromNormalAndCoplanarPoint($,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Z){return Z.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Z){let Q=J.delta(oJ),$=this.normal.dot(Q);if($===0){if(this.distanceToPoint(J.start)===0)return Z.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/$;if(W<0||W>1)return null;return Z.copy(J.start).addScaledVector(Q,W)}intersectsLine(J){let Z=this.distanceToPoint(J.start),Q=this.distanceToPoint(J.end);return Z<0&&Q>0||Q<0&&Z>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Z){let Q=Z||s4.getNormalMatrix(J),$=this.coplanarPoint(oJ).applyMatrix4(J),W=this.normal.applyMatrix3(Q).normalize();return this.constant=-$.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var R6=new K6,w7=new I;class WJ{constructor(J=new A5,Z=new A5,Q=new A5,$=new A5,W=new A5,Y=new A5){this.planes=[J,Z,Q,$,W,Y]}set(J,Z,Q,$,W,Y){let K=this.planes;return K[0].copy(J),K[1].copy(Z),K[2].copy(Q),K[3].copy($),K[4].copy(W),K[5].copy(Y),this}copy(J){let Z=this.planes;for(let Q=0;Q<6;Q++)Z[Q].copy(J.planes[Q]);return this}setFromProjectionMatrix(J,Z=2000){let Q=this.planes,$=J.elements,W=$[0],Y=$[1],K=$[2],X=$[3],H=$[4],q=$[5],G=$[6],V=$[7],U=$[8],E=$[9],N=$[10],R=$[11],D=$[12],F=$[13],M=$[14],O=$[15];if(Q[0].setComponents(X-W,V-H,R-U,O-D).normalize(),Q[1].setComponents(X+W,V+H,R+U,O+D).normalize(),Q[2].setComponents(X+Y,V+q,R+E,O+F).normalize(),Q[3].setComponents(X-Y,V-q,R-E,O-F).normalize(),Q[4].setComponents(X-K,V-G,R-N,O-M).normalize(),Z===2000)Q[5].setComponents(X+K,V+G,R+N,O+M).normalize();else if(Z===2001)Q[5].setComponents(K,G,N,M).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Z);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();R6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Z=J.geometry;if(Z.boundingSphere===null)Z.computeBoundingSphere();R6.copy(Z.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(R6)}intersectsSprite(J){return R6.center.set(0,0,0),R6.radius=0.7071067811865476,R6.applyMatrix4(J.matrixWorld),this.intersectsSphere(R6)}intersectsSphere(J){let Z=this.planes,Q=J.center,$=-J.radius;for(let W=0;W<6;W++)if(Z[W].distanceToPoint(Q)<$)return!1;return!0}intersectsBox(J){let Z=this.planes;for(let Q=0;Q<6;Q++){let $=Z[Q];if(w7.x=$.normal.x>0?J.max.x:J.min.x,w7.y=$.normal.y>0?J.max.y:J.min.y,w7.z=$.normal.z>0?J.max.z:J.min.z,$.distanceToPoint(w7)<0)return!1}return!0}containsPoint(J){let Z=this.planes;for(let Q=0;Q<6;Q++)if(Z[Q].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function d$(){let J=null,Z=!1,Q=null,$=null;function W(Y,K){Q(Y,K),$=J.requestAnimationFrame(W)}return{start:function(){if(Z===!0)return;if(Q===null)return;$=J.requestAnimationFrame(W),Z=!0},stop:function(){J.cancelAnimationFrame($),Z=!1},setAnimationLoop:function(Y){Q=Y},setContext:function(Y){J=Y}}}function o4(J){let Z=new WeakMap;function Q(X,H){let{array:q,usage:G}=X,V=q.byteLength,U=J.createBuffer();J.bindBuffer(H,U),J.bufferData(H,q,G),X.onUploadCallback();let E;if(q instanceof Float32Array)E=J.FLOAT;else if(q instanceof Uint16Array)if(X.isFloat16BufferAttribute)E=J.HALF_FLOAT;else E=J.UNSIGNED_SHORT;else if(q instanceof Int16Array)E=J.SHORT;else if(q instanceof Uint32Array)E=J.UNSIGNED_INT;else if(q instanceof Int32Array)E=J.INT;else if(q instanceof Int8Array)E=J.BYTE;else if(q instanceof Uint8Array)E=J.UNSIGNED_BYTE;else if(q instanceof Uint8ClampedArray)E=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+q);return{buffer:U,type:E,bytesPerElement:q.BYTES_PER_ELEMENT,version:X.version,size:V}}function $(X,H,q){let{array:G,updateRanges:V}=H;if(J.bindBuffer(q,X),V.length===0)J.bufferSubData(q,0,G);else{V.sort((E,N)=>E.start-N.start);let U=0;for(let E=1;E<V.length;E++){let N=V[U],R=V[E];if(R.start<=N.start+N.count+1)N.count=Math.max(N.count,R.start+R.count-N.start);else++U,V[U]=R}V.length=U+1;for(let E=0,N=V.length;E<N;E++){let R=V[E];J.bufferSubData(q,R.start*G.BYTES_PER_ELEMENT,G,R.start,R.count)}H.clearUpdateRanges()}H.onUploadCallback()}function W(X){if(X.isInterleavedBufferAttribute)X=X.data;return Z.get(X)}function Y(X){if(X.isInterleavedBufferAttribute)X=X.data;let H=Z.get(X);if(H)J.deleteBuffer(H.buffer),Z.delete(X)}function K(X,H){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let G=Z.get(X);if(!G||G.version<X.version)Z.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let q=Z.get(X);if(q===void 0)Z.set(X,Q(X,H));else if(q.version<X.version){if(q.size!==X.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(q.buffer,X,H),q.version=X.version}}return{get:W,remove:Y,update:K}}class G5 extends q8{constructor(J=1,Z=1,Q=1,$=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Z,widthSegments:Q,heightSegments:$};let W=J/2,Y=Z/2,K=Math.floor(Q),X=Math.floor($),H=K+1,q=X+1,G=J/K,V=Z/X,U=[],E=[],N=[],R=[];for(let D=0;D<q;D++){let F=D*V-Y;for(let M=0;M<H;M++){let O=M*G-W;E.push(O,-F,0),N.push(0,0,1),R.push(M/K),R.push(1-D/X)}}for(let D=0;D<X;D++)for(let F=0;F<K;F++){let M=F+H*D,O=F+H*(D+1),B=F+1+H*(D+1),k=F+1+H*D;U.push(M,O,k),U.push(O,B,k)}this.setIndex(U),this.setAttribute("position",new d0(E,3)),this.setAttribute("normal",new d0(N,3)),this.setAttribute("uv",new d0(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new G5(J.width,J.height,J.widthSegments,J.heightSegments)}}var i4=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a4=`#ifdef USE_ALPHAHASH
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
#endif`,r4=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t4=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e4=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z1=`#ifdef USE_AOMAP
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
#endif`,Q1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$1=`#ifdef USE_BATCHING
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
#endif`,W1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H1=`#ifdef USE_IRIDESCENCE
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
#endif`,q1=`#ifdef USE_BUMPMAP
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
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,N1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,R1=`#define PI 3.141592653589793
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
} // validated`,M1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,z1=`vec3 transformedNormal = objectNormal;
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
#endif`,B1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P1="gl_FragColor = linearToOutputTexel( gl_FragColor );",A1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S1=`#ifdef USE_ENVMAP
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
#endif`,v1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x1=`#ifdef USE_GRADIENTMAP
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
}`,h1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g1=`uniform bool receiveShadow;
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
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,m1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n1=`PhysicalMaterial material;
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
#endif`,s1=`struct PhysicalMaterial {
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
}`,o1=`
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
#endif`,i1=`#if defined( RE_IndirectDiffuse )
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JY=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ZY=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,QY=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$Y=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,WY=`#if defined( USE_POINTS_UV )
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
#endif`,YY=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,KY=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,XY=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HY=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qY=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GY=`#ifdef USE_MORPHTARGETS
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
#endif`,UY=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VY=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,FY=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,EY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NY=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,OY=`#ifdef USE_NORMALMAP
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
#endif`,RY=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,MY=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zY=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,BY=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_Y=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,LY=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,CY=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,PY=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,AY=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kY=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,IY=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wY=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,TY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,SY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vY=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jY=`float getShadowMask() {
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
}`,fY=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yY=`#ifdef USE_SKINNING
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
#endif`,xY=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hY=`#ifdef USE_SKINNING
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
#endif`,bY=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pY=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gY=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uY=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mY=`#ifdef USE_TRANSMISSION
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
#endif`,lY=`#ifdef USE_TRANSMISSION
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
#endif`,dY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sY=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oY=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iY=`uniform sampler2D t2D;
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
}`,aY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rY=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eY=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JK=`#include <common>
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
}`,ZK=`#if DEPTH_PACKING == 3200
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
}`,QK=`#define DISTANCE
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
}`,$K=`#define DISTANCE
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
}`,WK=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,YK=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KK=`uniform float scale;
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
}`,XK=`uniform vec3 diffuse;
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
}`,HK=`#include <common>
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
}`,qK=`uniform vec3 diffuse;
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
}`,GK=`#define LAMBERT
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
}`,UK=`#define LAMBERT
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
}`,VK=`#define MATCAP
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
}`,FK=`#define MATCAP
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
}`,EK=`#define NORMAL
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
}`,DK=`#define NORMAL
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
}`,NK=`#define PHONG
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
}`,OK=`#define PHONG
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
}`,RK=`#define STANDARD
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
}`,MK=`#define STANDARD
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
}`,zK=`#define TOON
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
}`,BK=`#define TOON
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
}`,_K=`uniform float size;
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
}`,LK=`uniform vec3 diffuse;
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
}`,CK=`#include <common>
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
}`,PK=`uniform vec3 color;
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
}`,AK=`uniform float rotation;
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
}`,kK=`uniform vec3 diffuse;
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
}`,e0={alphahash_fragment:i4,alphahash_pars_fragment:a4,alphamap_fragment:r4,alphamap_pars_fragment:t4,alphatest_fragment:e4,alphatest_pars_fragment:J1,aomap_fragment:Z1,aomap_pars_fragment:Q1,batching_pars_vertex:$1,batching_vertex:W1,begin_vertex:Y1,beginnormal_vertex:K1,bsdfs:X1,iridescence_fragment:H1,bumpmap_pars_fragment:q1,clipping_planes_fragment:G1,clipping_planes_pars_fragment:U1,clipping_planes_pars_vertex:V1,clipping_planes_vertex:F1,color_fragment:E1,color_pars_fragment:D1,color_pars_vertex:N1,color_vertex:O1,common:R1,cube_uv_reflection_fragment:M1,defaultnormal_vertex:z1,displacementmap_pars_vertex:B1,displacementmap_vertex:_1,emissivemap_fragment:L1,emissivemap_pars_fragment:C1,colorspace_fragment:P1,colorspace_pars_fragment:A1,envmap_fragment:k1,envmap_common_pars_fragment:I1,envmap_pars_fragment:w1,envmap_pars_vertex:T1,envmap_physical_pars_fragment:u1,envmap_vertex:S1,fog_vertex:v1,fog_pars_vertex:j1,fog_fragment:f1,fog_pars_fragment:y1,gradientmap_pars_fragment:x1,lightmap_pars_fragment:h1,lights_lambert_fragment:b1,lights_lambert_pars_fragment:p1,lights_pars_begin:g1,lights_toon_fragment:m1,lights_toon_pars_fragment:l1,lights_phong_fragment:d1,lights_phong_pars_fragment:c1,lights_physical_fragment:n1,lights_physical_pars_fragment:s1,lights_fragment_begin:o1,lights_fragment_maps:i1,lights_fragment_end:a1,logdepthbuf_fragment:r1,logdepthbuf_pars_fragment:t1,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:JY,map_fragment:ZY,map_pars_fragment:QY,map_particle_fragment:$Y,map_particle_pars_fragment:WY,metalnessmap_fragment:YY,metalnessmap_pars_fragment:KY,morphinstance_vertex:XY,morphcolor_vertex:HY,morphnormal_vertex:qY,morphtarget_pars_vertex:GY,morphtarget_vertex:UY,normal_fragment_begin:VY,normal_fragment_maps:FY,normal_pars_fragment:EY,normal_pars_vertex:DY,normal_vertex:NY,normalmap_pars_fragment:OY,clearcoat_normal_fragment_begin:RY,clearcoat_normal_fragment_maps:MY,clearcoat_pars_fragment:zY,iridescence_pars_fragment:BY,opaque_fragment:_Y,packing:LY,premultiplied_alpha_fragment:CY,project_vertex:PY,dithering_fragment:AY,dithering_pars_fragment:kY,roughnessmap_fragment:IY,roughnessmap_pars_fragment:wY,shadowmap_pars_fragment:TY,shadowmap_pars_vertex:SY,shadowmap_vertex:vY,shadowmask_pars_fragment:jY,skinbase_vertex:fY,skinning_pars_vertex:yY,skinning_vertex:xY,skinnormal_vertex:hY,specularmap_fragment:bY,specularmap_pars_fragment:pY,tonemapping_fragment:gY,tonemapping_pars_fragment:uY,transmission_fragment:mY,transmission_pars_fragment:lY,uv_pars_fragment:dY,uv_pars_vertex:cY,uv_vertex:nY,worldpos_vertex:sY,background_vert:oY,background_frag:iY,backgroundCube_vert:aY,backgroundCube_frag:rY,cube_vert:tY,cube_frag:eY,depth_vert:JK,depth_frag:ZK,distanceRGBA_vert:QK,distanceRGBA_frag:$K,equirect_vert:WK,equirect_frag:YK,linedashed_vert:KK,linedashed_frag:XK,meshbasic_vert:HK,meshbasic_frag:qK,meshlambert_vert:GK,meshlambert_frag:UK,meshmatcap_vert:VK,meshmatcap_frag:FK,meshnormal_vert:EK,meshnormal_frag:DK,meshphong_vert:NK,meshphong_frag:OK,meshphysical_vert:RK,meshphysical_frag:MK,meshtoon_vert:zK,meshtoon_frag:BK,points_vert:_K,points_frag:LK,shadow_vert:CK,shadow_frag:PK,sprite_vert:AK,sprite_frag:kK},R0={common:{diffuse:{value:new z0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new r0},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new r0}},envmap:{envMap:{value:null},envMapRotation:{value:new r0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new r0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new r0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new r0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new r0},normalScale:{value:new r(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new r0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new r0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new r0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new r0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new z0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new z0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0},uvTransform:{value:new r0}},sprite:{diffuse:{value:new z0(16777215)},opacity:{value:1},center:{value:new r(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new r0},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0}}},k5={basic:{uniforms:n8([R0.common,R0.specularmap,R0.envmap,R0.aomap,R0.lightmap,R0.fog]),vertexShader:e0.meshbasic_vert,fragmentShader:e0.meshbasic_frag},lambert:{uniforms:n8([R0.common,R0.specularmap,R0.envmap,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.fog,R0.lights,{emissive:{value:new z0(0)}}]),vertexShader:e0.meshlambert_vert,fragmentShader:e0.meshlambert_frag},phong:{uniforms:n8([R0.common,R0.specularmap,R0.envmap,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.fog,R0.lights,{emissive:{value:new z0(0)},specular:{value:new z0(1118481)},shininess:{value:30}}]),vertexShader:e0.meshphong_vert,fragmentShader:e0.meshphong_frag},standard:{uniforms:n8([R0.common,R0.envmap,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.roughnessmap,R0.metalnessmap,R0.fog,R0.lights,{emissive:{value:new z0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:e0.meshphysical_vert,fragmentShader:e0.meshphysical_frag},toon:{uniforms:n8([R0.common,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.gradientmap,R0.fog,R0.lights,{emissive:{value:new z0(0)}}]),vertexShader:e0.meshtoon_vert,fragmentShader:e0.meshtoon_frag},matcap:{uniforms:n8([R0.common,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.fog,{matcap:{value:null}}]),vertexShader:e0.meshmatcap_vert,fragmentShader:e0.meshmatcap_frag},points:{uniforms:n8([R0.points,R0.fog]),vertexShader:e0.points_vert,fragmentShader:e0.points_frag},dashed:{uniforms:n8([R0.common,R0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:e0.linedashed_vert,fragmentShader:e0.linedashed_frag},depth:{uniforms:n8([R0.common,R0.displacementmap]),vertexShader:e0.depth_vert,fragmentShader:e0.depth_frag},normal:{uniforms:n8([R0.common,R0.bumpmap,R0.normalmap,R0.displacementmap,{opacity:{value:1}}]),vertexShader:e0.meshnormal_vert,fragmentShader:e0.meshnormal_frag},sprite:{uniforms:n8([R0.sprite,R0.fog]),vertexShader:e0.sprite_vert,fragmentShader:e0.sprite_frag},background:{uniforms:{uvTransform:{value:new r0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:e0.background_vert,fragmentShader:e0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new r0}},vertexShader:e0.backgroundCube_vert,fragmentShader:e0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:e0.cube_vert,fragmentShader:e0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:e0.equirect_vert,fragmentShader:e0.equirect_frag},distanceRGBA:{uniforms:n8([R0.common,R0.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:e0.distanceRGBA_vert,fragmentShader:e0.distanceRGBA_frag},shadow:{uniforms:n8([R0.lights,R0.fog,{color:{value:new z0(0)},opacity:{value:1}}]),vertexShader:e0.shadow_vert,fragmentShader:e0.shadow_frag}};k5.physical={uniforms:n8([k5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new r0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new r0},clearcoatNormalScale:{value:new r(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new r0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new r0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new r0},sheen:{value:0},sheenColor:{value:new z0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new r0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new r0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new r0},transmissionSamplerSize:{value:new r},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new r0},attenuationDistance:{value:0},attenuationColor:{value:new z0(0)},specularColor:{value:new z0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new r0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new r0},anisotropyVector:{value:new r},anisotropyMap:{value:null},anisotropyMapTransform:{value:new r0}}]),vertexShader:e0.meshphysical_vert,fragmentShader:e0.meshphysical_frag};var T7={r:0,b:0,g:0},M6=new w5,IK=new Y8;function wK(J,Z,Q,$,W,Y,K){let X=new z0(0),H=Y===!0?0:1,q,G,V=null,U=0,E=null;function N(M){let O=M.isScene===!0?M.background:null;if(O&&O.isTexture)O=(M.backgroundBlurriness>0?Q:Z).get(O);return O}function R(M){let O=!1,B=N(M);if(B===null)F(X,H);else if(B&&B.isColor)F(B,1),O=!0;let k=J.xr.getEnvironmentBlendMode();if(k==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(k==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||O)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function D(M,O){let B=N(O);if(B&&(B.isCubeTexture||B.mapping===306)){if(G===void 0)G=new W0(new A8(1,1,1),new P8({name:"BackgroundCubeMaterial",uniforms:Y9(k5.backgroundCube.uniforms),vertexShader:k5.backgroundCube.vertexShader,fragmentShader:k5.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),G.geometry.deleteAttribute("normal"),G.geometry.deleteAttribute("uv"),G.onBeforeRender=function(k,C,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(G.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(G);if(M6.copy(O.backgroundRotation),M6.x*=-1,M6.y*=-1,M6.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1)M6.y*=-1,M6.z*=-1;if(G.material.uniforms.envMap.value=B,G.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,G.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,G.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,G.material.uniforms.backgroundRotation.value.setFromMatrix4(IK.makeRotationFromEuler(M6)),G.material.toneMapped=Q8.getTransfer(B.colorSpace)!=="srgb",V!==B||U!==B.version||E!==J.toneMapping)G.material.needsUpdate=!0,V=B,U=B.version,E=J.toneMapping;G.layers.enableAll(),M.unshift(G,G.geometry,G.material,0,0,null)}else if(B&&B.isTexture){if(q===void 0)q=new W0(new G5(2,2),new P8({name:"BackgroundMaterial",uniforms:Y9(k5.background.uniforms),vertexShader:k5.background.vertexShader,fragmentShader:k5.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),q.geometry.deleteAttribute("normal"),Object.defineProperty(q.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(q);if(q.material.uniforms.t2D.value=B,q.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,q.material.toneMapped=Q8.getTransfer(B.colorSpace)!=="srgb",B.matrixAutoUpdate===!0)B.updateMatrix();if(q.material.uniforms.uvTransform.value.copy(B.matrix),V!==B||U!==B.version||E!==J.toneMapping)q.material.needsUpdate=!0,V=B,U=B.version,E=J.toneMapping;q.layers.enableAll(),M.unshift(q,q.geometry,q.material,0,0,null)}}function F(M,O){M.getRGB(T7,u$(J)),$.buffers.color.setClear(T7.r,T7.g,T7.b,O,K)}return{getClearColor:function(){return X},setClearColor:function(M,O=1){X.set(M),H=O,F(X,H)},getClearAlpha:function(){return H},setClearAlpha:function(M){H=M,F(X,H)},render:R,addToRenderList:D}}function TK(J,Z){let Q=J.getParameter(J.MAX_VERTEX_ATTRIBS),$={},W=U(null),Y=W,K=!1;function X(L,S,y,p,u){let a=!1,s=V(p,y,S);if(Y!==s)Y=s,q(Y.object);if(a=E(L,p,y,u),a)N(L,p,y,u);if(u!==null)Z.update(u,J.ELEMENT_ARRAY_BUFFER);if(a||K){if(K=!1,B(L,S,y,p),u!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Z.get(u).buffer)}}function H(){return J.createVertexArray()}function q(L){return J.bindVertexArray(L)}function G(L){return J.deleteVertexArray(L)}function V(L,S,y){let p=y.wireframe===!0,u=$[L.id];if(u===void 0)u={},$[L.id]=u;let a=u[S.id];if(a===void 0)a={},u[S.id]=a;let s=a[p];if(s===void 0)s=U(H()),a[p]=s;return s}function U(L){let S=[],y=[],p=[];for(let u=0;u<Q;u++)S[u]=0,y[u]=0,p[u]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:y,attributeDivisors:p,object:L,attributes:{},index:null}}function E(L,S,y,p){let u=Y.attributes,a=S.attributes,s=0,t=y.getAttributes();for(let d in t)if(t[d].location>=0){let E0=u[d],v0=a[d];if(v0===void 0){if(d==="instanceMatrix"&&L.instanceMatrix)v0=L.instanceMatrix;if(d==="instanceColor"&&L.instanceColor)v0=L.instanceColor}if(E0===void 0)return!0;if(E0.attribute!==v0)return!0;if(v0&&E0.data!==v0.data)return!0;s++}if(Y.attributesNum!==s)return!0;if(Y.index!==p)return!0;return!1}function N(L,S,y,p){let u={},a=S.attributes,s=0,t=y.getAttributes();for(let d in t)if(t[d].location>=0){let E0=a[d];if(E0===void 0){if(d==="instanceMatrix"&&L.instanceMatrix)E0=L.instanceMatrix;if(d==="instanceColor"&&L.instanceColor)E0=L.instanceColor}let v0={};if(v0.attribute=E0,E0&&E0.data)v0.data=E0.data;u[d]=v0,s++}Y.attributes=u,Y.attributesNum=s,Y.index=p}function R(){let L=Y.newAttributes;for(let S=0,y=L.length;S<y;S++)L[S]=0}function D(L){F(L,0)}function F(L,S){let{newAttributes:y,enabledAttributes:p,attributeDivisors:u}=Y;if(y[L]=1,p[L]===0)J.enableVertexAttribArray(L),p[L]=1;if(u[L]!==S)J.vertexAttribDivisor(L,S),u[L]=S}function M(){let{newAttributes:L,enabledAttributes:S}=Y;for(let y=0,p=S.length;y<p;y++)if(S[y]!==L[y])J.disableVertexAttribArray(y),S[y]=0}function O(L,S,y,p,u,a,s){if(s===!0)J.vertexAttribIPointer(L,S,y,u,a);else J.vertexAttribPointer(L,S,y,p,u,a)}function B(L,S,y,p){R();let u=p.attributes,a=y.getAttributes(),s=S.defaultAttributeValues;for(let t in a){let d=a[t];if(d.location>=0){let V0=u[t];if(V0===void 0){if(t==="instanceMatrix"&&L.instanceMatrix)V0=L.instanceMatrix;if(t==="instanceColor"&&L.instanceColor)V0=L.instanceColor}if(V0!==void 0){let{normalized:E0,itemSize:v0}=V0,o0=Z.get(V0);if(o0===void 0)continue;let{buffer:J0,type:G0,bytesPerElement:i}=o0,K0=G0===J.INT||G0===J.UNSIGNED_INT||V0.gpuType===1013;if(V0.isInterleavedBufferAttribute){let j=V0.data,g=j.stride,b=V0.offset;if(j.isInstancedInterleavedBuffer){for(let Y0=0;Y0<d.locationSize;Y0++)F(d.location+Y0,j.meshPerAttribute);if(L.isInstancedMesh!==!0&&p._maxInstanceCount===void 0)p._maxInstanceCount=j.meshPerAttribute*j.count}else for(let Y0=0;Y0<d.locationSize;Y0++)D(d.location+Y0);J.bindBuffer(J.ARRAY_BUFFER,J0);for(let Y0=0;Y0<d.locationSize;Y0++)O(d.location+Y0,v0/d.locationSize,G0,E0,g*i,(b+v0/d.locationSize*Y0)*i,K0)}else{if(V0.isInstancedBufferAttribute){for(let j=0;j<d.locationSize;j++)F(d.location+j,V0.meshPerAttribute);if(L.isInstancedMesh!==!0&&p._maxInstanceCount===void 0)p._maxInstanceCount=V0.meshPerAttribute*V0.count}else for(let j=0;j<d.locationSize;j++)D(d.location+j);J.bindBuffer(J.ARRAY_BUFFER,J0);for(let j=0;j<d.locationSize;j++)O(d.location+j,v0/d.locationSize,G0,E0,v0*i,v0/d.locationSize*j*i,K0)}}else if(s!==void 0){let E0=s[t];if(E0!==void 0)switch(E0.length){case 2:J.vertexAttrib2fv(d.location,E0);break;case 3:J.vertexAttrib3fv(d.location,E0);break;case 4:J.vertexAttrib4fv(d.location,E0);break;default:J.vertexAttrib1fv(d.location,E0)}}}}M()}function k(){T();for(let L in $){let S=$[L];for(let y in S){let p=S[y];for(let u in p)G(p[u].object),delete p[u];delete S[y]}delete $[L]}}function C(L){if($[L.id]===void 0)return;let S=$[L.id];for(let y in S){let p=S[y];for(let u in p)G(p[u].object),delete p[u];delete S[y]}delete $[L.id]}function _(L){for(let S in $){let y=$[S];if(y[L.id]===void 0)continue;let p=y[L.id];for(let u in p)G(p[u].object),delete p[u];delete y[L.id]}}function T(){if(z(),K=!0,Y===W)return;Y=W,q(Y.object)}function z(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:X,reset:T,resetDefaultState:z,dispose:k,releaseStatesOfGeometry:C,releaseStatesOfProgram:_,initAttributes:R,enableAttribute:D,disableUnusedAttributes:M}}function SK(J,Z,Q){let $;function W(q){$=q}function Y(q,G){J.drawArrays($,q,G),Q.update(G,$,1)}function K(q,G,V){if(V===0)return;J.drawArraysInstanced($,q,G,V),Q.update(G,$,V)}function X(q,G,V){if(V===0)return;Z.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,q,0,G,0,V);let E=0;for(let N=0;N<V;N++)E+=G[N];Q.update(E,$,1)}function H(q,G,V,U){if(V===0)return;let E=Z.get("WEBGL_multi_draw");if(E===null)for(let N=0;N<q.length;N++)K(q[N],G[N],U[N]);else{E.multiDrawArraysInstancedWEBGL($,q,0,G,0,U,0,V);let N=0;for(let R=0;R<V;R++)N+=G[R]*U[R];Q.update(N,$,1)}}this.setMode=W,this.render=Y,this.renderInstances=K,this.renderMultiDraw=X,this.renderMultiDrawInstances=H}function vK(J,Z,Q,$){let W;function Y(){if(W!==void 0)return W;if(Z.has("EXT_texture_filter_anisotropic")===!0){let _=Z.get("EXT_texture_filter_anisotropic");W=J.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function K(_){if(_!==1023&&$.convert(_)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(_){let T=_===1016&&(Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float"));if(_!==1009&&$.convert(_)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==1015&&!T)return!1;return!0}function H(_){if(_==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";_="mediump"}if(_==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let q=Q.precision!==void 0?Q.precision:"highp",G=H(q);if(G!==q)console.warn("THREE.WebGLRenderer:",q,"not supported, using",G,"instead."),q=G;let V=Q.logarithmicDepthBuffer===!0,U=Q.reverseDepthBuffer===!0&&Z.has("EXT_clip_control"),E=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),N=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),F=J.getParameter(J.MAX_VERTEX_ATTRIBS),M=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),O=J.getParameter(J.MAX_VARYING_VECTORS),B=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),k=N>0,C=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Y,getMaxPrecision:H,textureFormatReadable:K,textureTypeReadable:X,precision:q,logarithmicDepthBuffer:V,reverseDepthBuffer:U,maxTextures:E,maxVertexTextures:N,maxTextureSize:R,maxCubemapSize:D,maxAttributes:F,maxVertexUniforms:M,maxVaryings:O,maxFragmentUniforms:B,vertexTextures:k,maxSamples:C}}function jK(J){let Z=this,Q=null,$=0,W=!1,Y=!1,K=new A5,X=new r0,H={value:null,needsUpdate:!1};this.uniform=H,this.numPlanes=0,this.numIntersection=0,this.init=function(V,U){let E=V.length!==0||U||$!==0||W;return W=U,$=V.length,E},this.beginShadows=function(){Y=!0,G(null)},this.endShadows=function(){Y=!1},this.setGlobalState=function(V,U){Q=G(V,U,0)},this.setState=function(V,U,E){let{clippingPlanes:N,clipIntersection:R,clipShadows:D}=V,F=J.get(V);if(!W||N===null||N.length===0||Y&&!D)if(Y)G(null);else q();else{let M=Y?0:$,O=M*4,B=F.clippingState||null;H.value=B,B=G(N,U,O,E);for(let k=0;k!==O;++k)B[k]=Q[k];F.clippingState=B,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=M}};function q(){if(H.value!==Q)H.value=Q,H.needsUpdate=$>0;Z.numPlanes=$,Z.numIntersection=0}function G(V,U,E,N){let R=V!==null?V.length:0,D=null;if(R!==0){if(D=H.value,N!==!0||D===null){let F=E+R*4,M=U.matrixWorldInverse;if(X.getNormalMatrix(M),D===null||D.length<F)D=new Float32Array(F);for(let O=0,B=E;O!==R;++O,B+=4)K.copy(V[O]).applyMatrix4(M,X),K.normal.toArray(D,B),D[B+3]=K.constant}H.value=D,H.needsUpdate=!0}return Z.numPlanes=R,Z.numIntersection=0,D}}function fK(J){let Z=new WeakMap;function Q(K,X){if(X===303)K.mapping=301;else if(X===304)K.mapping=302;return K}function $(K){if(K&&K.isTexture){let X=K.mapping;if(X===303||X===304)if(Z.has(K)){let H=Z.get(K).texture;return Q(H,K.mapping)}else{let H=K.image;if(H&&H.height>0){let q=new l$(H.height);return q.fromEquirectangularTexture(J,K),Z.set(K,q),K.addEventListener("dispose",W),Q(q.texture,K.mapping)}else return null}}return K}function W(K){let X=K.target;X.removeEventListener("dispose",W);let H=Z.get(X);if(H!==void 0)Z.delete(X),H.dispose()}function Y(){Z=new WeakMap}return{get:$,dispose:Y}}class c9 extends MZ{constructor(J=-1,Z=1,Q=1,$=-1,W=0.1,Y=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Z,this.top=Q,this.bottom=$,this.near=W,this.far=Y,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Z,Q,$,W,Y){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=Q,this.view.offsetY=$,this.view.width=W,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Z=(this.top-this.bottom)/(2*this.zoom),Q=(this.right+this.left)/2,$=(this.top+this.bottom)/2,W=Q-J,Y=Q+J,K=$+Z,X=$-Z;if(this.view!==null&&this.view.enabled){let H=(this.right-this.left)/this.view.fullWidth/this.zoom,q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=H*this.view.offsetX,Y=W+H*this.view.width,K-=q*this.view.offsetY,X=K-q*this.view.height}this.projectionMatrix.makeOrthographic(W,Y,K,X,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.zoom=this.zoom,Z.object.left=this.left,Z.object.right=this.right,Z.object.top=this.top,Z.object.bottom=this.bottom,Z.object.near=this.near,Z.object.far=this.far,this.view!==null)Z.object.view=Object.assign({},this.view);return Z}}var Q9=4,hQ=[0.125,0.215,0.35,0.446,0.526,0.582],_6=20,iJ=new c9,bQ=new z0,aJ=null,rJ=0,tJ=0,eJ=!1,B6=(1+Math.sqrt(5))/2,a6=1/B6,pQ=[new I(-B6,a6,0),new I(B6,a6,0),new I(-a6,0,B6),new I(a6,0,B6),new I(0,B6,-a6),new I(0,B6,a6),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class p9{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Z=0,Q=0.1,$=100){aJ=this._renderer.getRenderTarget(),rJ=this._renderer.getActiveCubeFace(),tJ=this._renderer.getActiveMipmapLevel(),eJ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let W=this._allocateTargets();if(W.depthBuffer=!0,this._sceneToCubeUV(J,Q,$,W),Z>0)this._blur(W,0,0,Z);return this._applyPMREM(W),this._cleanup(W),W}fromEquirectangular(J,Z=null){return this._fromTexture(J,Z)}fromCubemap(J,Z=null){return this._fromTexture(J,Z)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=mQ(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=uQ(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(aJ,rJ,tJ),this._renderer.xr.enabled=eJ,J.scissorTest=!1,S7(J,0,0,J.width,J.height)}_fromTexture(J,Z){if(J.mapping===301||J.mapping===302)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);aJ=this._renderer.getRenderTarget(),rJ=this._renderer.getActiveCubeFace(),tJ=this._renderer.getActiveMipmapLevel(),eJ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Q=Z||this._allocateTargets();return this._textureToCubeUV(J,Q),this._applyPMREM(Q),this._cleanup(Q),Q}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Z=4*this._cubeSize,Q={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},$=gQ(J,Z,Q);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Z){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=gQ(J,Z,Q);let{_lodMax:W}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yK(W)),this._blurMaterial=xK(W,J,Z)}return $}_compileMaterial(J){let Z=new W0(this._lodPlanes[0],J);this._renderer.compile(Z,iJ)}_sceneToCubeUV(J,Z,Q,$){let K=new s8(90,1,Z,Q),X=[1,-1,1,1,1,1],H=[1,1,1,-1,-1,-1],q=this._renderer,G=q.autoClear,V=q.toneMapping;q.getClearColor(bQ),q.toneMapping=0,q.autoClear=!1;let U=new x8({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),E=new W0(new A8,U),N=!1,R=J.background;if(R){if(R.isColor)U.color.copy(R),J.background=null,N=!0}else U.color.copy(bQ),N=!0;for(let D=0;D<6;D++){let F=D%3;if(F===0)K.up.set(0,X[D],0),K.lookAt(H[D],0,0);else if(F===1)K.up.set(0,0,X[D]),K.lookAt(0,H[D],0);else K.up.set(0,X[D],0),K.lookAt(0,0,H[D]);let M=this._cubeSize;if(S7($,F*M,D>2?M:0,M,M),q.setRenderTarget($),N)q.render(E,K);q.render(J,K)}E.geometry.dispose(),E.material.dispose(),q.toneMapping=V,q.autoClear=G,J.background=R}_textureToCubeUV(J,Z){let Q=this._renderer,$=J.mapping===301||J.mapping===302;if($){if(this._cubemapMaterial===null)this._cubemapMaterial=mQ();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=uQ();let W=$?this._cubemapMaterial:this._equirectMaterial,Y=new W0(this._lodPlanes[0],W),K=W.uniforms;K.envMap.value=J;let X=this._cubeSize;S7(Z,0,0,3*X,2*X),Q.setRenderTarget(Z),Q.render(Y,iJ)}_applyPMREM(J){let Z=this._renderer,Q=Z.autoClear;Z.autoClear=!1;let $=this._lodPlanes.length;for(let W=1;W<$;W++){let Y=Math.sqrt(this._sigmas[W]*this._sigmas[W]-this._sigmas[W-1]*this._sigmas[W-1]),K=pQ[($-W-1)%pQ.length];this._blur(J,W-1,W,Y,K)}Z.autoClear=Q}_blur(J,Z,Q,$,W){let Y=this._pingPongRenderTarget;this._halfBlur(J,Y,Z,Q,$,"latitudinal",W),this._halfBlur(Y,J,Q,Q,$,"longitudinal",W)}_halfBlur(J,Z,Q,$,W,Y,K){let X=this._renderer,H=this._blurMaterial;if(Y!=="latitudinal"&&Y!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let q=3,G=new W0(this._lodPlanes[$],H),V=H.uniforms,U=this._sizeLods[Q]-1,E=isFinite(W)?Math.PI/(2*U):2*Math.PI/(2*_6-1),N=W/E,R=isFinite(W)?1+Math.floor(q*N):_6;if(R>_6)console.warn(`sigmaRadians, ${W}, is too large and will clip, as it requested ${R} samples when the maximum is set to ${_6}`);let D=[],F=0;for(let C=0;C<_6;++C){let _=C/N,T=Math.exp(-_*_/2);if(D.push(T),C===0)F+=T;else if(C<R)F+=2*T}for(let C=0;C<D.length;C++)D[C]=D[C]/F;if(V.envMap.value=J.texture,V.samples.value=R,V.weights.value=D,V.latitudinal.value=Y==="latitudinal",K)V.poleAxis.value=K;let{_lodMax:M}=this;V.dTheta.value=E,V.mipInt.value=M-Q;let O=this._sizeLods[$],B=3*O*($>M-Q9?$-M+Q9:0),k=4*(this._cubeSize-O);S7(Z,B,k,3*O,2*O),X.setRenderTarget(Z),X.render(G,iJ)}}function yK(J){let Z=[],Q=[],$=[],W=J,Y=J-Q9+1+hQ.length;for(let K=0;K<Y;K++){let X=Math.pow(2,W);Q.push(X);let H=1/X;if(K>J-Q9)H=hQ[K-J+Q9-1];else if(K===0)H=0;$.push(H);let q=1/(X-2),G=-q,V=1+q,U=[G,G,V,G,V,V,G,G,V,V,G,V],E=6,N=6,R=3,D=2,F=1,M=new Float32Array(R*N*E),O=new Float32Array(D*N*E),B=new Float32Array(F*N*E);for(let C=0;C<E;C++){let _=C%3*2/3-1,T=C>2?0:-1,z=[_,T,0,_+0.6666666666666666,T,0,_+0.6666666666666666,T+1,0,_,T,0,_+0.6666666666666666,T+1,0,_,T+1,0];M.set(z,R*N*C),O.set(U,D*N*C);let L=[C,C,C,C,C,C];B.set(L,F*N*C)}let k=new q8;if(k.setAttribute("position",new z8(M,R)),k.setAttribute("uv",new z8(O,D)),k.setAttribute("faceIndex",new z8(B,F)),Z.push(k),W>Q9)W--}return{lodPlanes:Z,sizeLods:Q,sigmas:$}}function gQ(J,Z,Q){let $=new l8(J,Z,Q);return $.texture.mapping=306,$.texture.name="PMREM.cubeUv",$.scissorTest=!0,$}function S7(J,Z,Q,$,W){J.viewport.set(Z,Q,$,W),J.scissor.set(Z,Q,$,W)}function xK(J,Z,Q){let $=new Float32Array(_6),W=new I(0,1,0);return new P8({name:"SphericalGaussianBlur",defines:{n:_6,CUBEUV_TEXEL_WIDTH:1/Z,CUBEUV_TEXEL_HEIGHT:1/Q,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:$},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:W}},vertexShader:BZ(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function uQ(){return new P8({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:BZ(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function mQ(){return new P8({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:BZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function BZ(){return`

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
	`}function hK(J){let Z=new WeakMap,Q=null;function $(X){if(X&&X.isTexture){let H=X.mapping,q=H===303||H===304,G=H===301||H===302;if(q||G){let V=Z.get(X),U=V!==void 0?V.texture.pmremVersion:0;if(X.isRenderTargetTexture&&X.pmremVersion!==U){if(Q===null)Q=new p9(J);return V=q?Q.fromEquirectangular(X,V):Q.fromCubemap(X,V),V.texture.pmremVersion=X.pmremVersion,Z.set(X,V),V.texture}else if(V!==void 0)return V.texture;else{let E=X.image;if(q&&E&&E.height>0||G&&E&&W(E)){if(Q===null)Q=new p9(J);return V=q?Q.fromEquirectangular(X):Q.fromCubemap(X),V.texture.pmremVersion=X.pmremVersion,Z.set(X,V),X.addEventListener("dispose",Y),V.texture}else return null}}}return X}function W(X){let H=0,q=6;for(let G=0;G<q;G++)if(X[G]!==void 0)H++;return H===q}function Y(X){let H=X.target;H.removeEventListener("dispose",Y);let q=Z.get(H);if(q!==void 0)Z.delete(H),q.dispose()}function K(){if(Z=new WeakMap,Q!==null)Q.dispose(),Q=null}return{get:$,dispose:K}}function bK(J){let Z={};function Q($){if(Z[$]!==void 0)return Z[$];let W;switch($){case"WEBGL_depth_texture":W=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":W=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":W=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":W=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:W=J.getExtension($)}return Z[$]=W,W}return{has:function($){return Q($)!==null},init:function(){Q("EXT_color_buffer_float"),Q("WEBGL_clip_cull_distance"),Q("OES_texture_float_linear"),Q("EXT_color_buffer_half_float"),Q("WEBGL_multisampled_render_to_texture"),Q("WEBGL_render_shared_exponent")},get:function($){let W=Q($);if(W===null)S9("THREE.WebGLRenderer: "+$+" extension not supported.");return W}}}function pK(J,Z,Q,$){let W={},Y=new WeakMap;function K(V){let U=V.target;if(U.index!==null)Z.remove(U.index);for(let N in U.attributes)Z.remove(U.attributes[N]);for(let N in U.morphAttributes){let R=U.morphAttributes[N];for(let D=0,F=R.length;D<F;D++)Z.remove(R[D])}U.removeEventListener("dispose",K),delete W[U.id];let E=Y.get(U);if(E)Z.remove(E),Y.delete(U);if($.releaseStatesOfGeometry(U),U.isInstancedBufferGeometry===!0)delete U._maxInstanceCount;Q.memory.geometries--}function X(V,U){if(W[U.id]===!0)return U;return U.addEventListener("dispose",K),W[U.id]=!0,Q.memory.geometries++,U}function H(V){let U=V.attributes;for(let N in U)Z.update(U[N],J.ARRAY_BUFFER);let E=V.morphAttributes;for(let N in E){let R=E[N];for(let D=0,F=R.length;D<F;D++)Z.update(R[D],J.ARRAY_BUFFER)}}function q(V){let U=[],E=V.index,N=V.attributes.position,R=0;if(E!==null){let M=E.array;R=E.version;for(let O=0,B=M.length;O<B;O+=3){let k=M[O+0],C=M[O+1],_=M[O+2];U.push(k,C,C,_,_,k)}}else if(N!==void 0){let M=N.array;R=N.version;for(let O=0,B=M.length/3-1;O<B;O+=3){let k=O+0,C=O+1,_=O+2;U.push(k,C,C,_,_,k)}}else return;let D=new((x$(U))?RZ:OZ)(U,1);D.version=R;let F=Y.get(V);if(F)Z.remove(F);Y.set(V,D)}function G(V){let U=Y.get(V);if(U){let E=V.index;if(E!==null){if(U.version<E.version)q(V)}}else q(V);return Y.get(V)}return{get:X,update:H,getWireframeAttribute:G}}function gK(J,Z,Q){let $;function W(U){$=U}let Y,K;function X(U){Y=U.type,K=U.bytesPerElement}function H(U,E){J.drawElements($,E,Y,U*K),Q.update(E,$,1)}function q(U,E,N){if(N===0)return;J.drawElementsInstanced($,E,Y,U*K,N),Q.update(E,$,N)}function G(U,E,N){if(N===0)return;Z.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,E,0,Y,U,0,N);let D=0;for(let F=0;F<N;F++)D+=E[F];Q.update(D,$,1)}function V(U,E,N,R){if(N===0)return;let D=Z.get("WEBGL_multi_draw");if(D===null)for(let F=0;F<U.length;F++)q(U[F]/K,E[F],R[F]);else{D.multiDrawElementsInstancedWEBGL($,E,0,Y,U,0,R,0,N);let F=0;for(let M=0;M<N;M++)F+=E[M]*R[M];Q.update(F,$,1)}}this.setMode=W,this.setIndex=X,this.render=H,this.renderInstances=q,this.renderMultiDraw=G,this.renderMultiDrawInstances=V}function uK(J){let Z={geometries:0,textures:0},Q={frame:0,calls:0,triangles:0,points:0,lines:0};function $(Y,K,X){switch(Q.calls++,K){case J.TRIANGLES:Q.triangles+=X*(Y/3);break;case J.LINES:Q.lines+=X*(Y/2);break;case J.LINE_STRIP:Q.lines+=X*(Y-1);break;case J.LINE_LOOP:Q.lines+=X*Y;break;case J.POINTS:Q.points+=X*Y;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",K);break}}function W(){Q.calls=0,Q.triangles=0,Q.points=0,Q.lines=0}return{memory:Z,render:Q,programs:null,autoReset:!0,reset:W,update:$}}function mK(J,Z,Q){let $=new WeakMap,W=new F8;function Y(K,X,H){let q=K.morphTargetInfluences,G=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,V=G!==void 0?G.length:0,U=$.get(X);if(U===void 0||U.count!==V){let z=function(){_.dispose(),$.delete(X),X.removeEventListener("dispose",z)};if(U!==void 0)U.texture.dispose();let E=X.morphAttributes.position!==void 0,N=X.morphAttributes.normal!==void 0,R=X.morphAttributes.color!==void 0,D=X.morphAttributes.position||[],F=X.morphAttributes.normal||[],M=X.morphAttributes.color||[],O=0;if(E===!0)O=1;if(N===!0)O=2;if(R===!0)O=3;let B=X.attributes.position.count*O,k=1;if(B>Z.maxTextureSize)k=Math.ceil(B/Z.maxTextureSize),B=Z.maxTextureSize;let C=new Float32Array(B*k*4*V),_=new NZ(C,B,k,V);_.type=1015,_.needsUpdate=!0;let T=O*4;for(let L=0;L<V;L++){let S=D[L],y=F[L],p=M[L],u=B*k*4*L;for(let a=0;a<S.count;a++){let s=a*T;if(E===!0)W.fromBufferAttribute(S,a),C[u+s+0]=W.x,C[u+s+1]=W.y,C[u+s+2]=W.z,C[u+s+3]=0;if(N===!0)W.fromBufferAttribute(y,a),C[u+s+4]=W.x,C[u+s+5]=W.y,C[u+s+6]=W.z,C[u+s+7]=0;if(R===!0)W.fromBufferAttribute(p,a),C[u+s+8]=W.x,C[u+s+9]=W.y,C[u+s+10]=W.z,C[u+s+11]=p.itemSize===4?W.w:1}}U={count:V,texture:_,size:new r(B,k)},$.set(X,U),X.addEventListener("dispose",z)}if(K.isInstancedMesh===!0&&K.morphTexture!==null)H.getUniforms().setValue(J,"morphTexture",K.morphTexture,Q);else{let E=0;for(let R=0;R<q.length;R++)E+=q[R];let N=X.morphTargetsRelative?1:1-E;H.getUniforms().setValue(J,"morphTargetBaseInfluence",N),H.getUniforms().setValue(J,"morphTargetInfluences",q)}H.getUniforms().setValue(J,"morphTargetsTexture",U.texture,Q),H.getUniforms().setValue(J,"morphTargetsTextureSize",U.size)}return{update:Y}}function lK(J,Z,Q,$){let W=new WeakMap;function Y(H){let q=$.render.frame,G=H.geometry,V=Z.get(H,G);if(W.get(V)!==q)Z.update(V),W.set(V,q);if(H.isInstancedMesh){if(H.hasEventListener("dispose",X)===!1)H.addEventListener("dispose",X);if(W.get(H)!==q){if(Q.update(H.instanceMatrix,J.ARRAY_BUFFER),H.instanceColor!==null)Q.update(H.instanceColor,J.ARRAY_BUFFER);W.set(H,q)}}if(H.isSkinnedMesh){let U=H.skeleton;if(W.get(U)!==q)U.update(),W.set(U,q)}return V}function K(){W=new WeakMap}function X(H){let q=H.target;if(q.removeEventListener("dispose",X),Q.remove(q.instanceMatrix),q.instanceColor!==null)Q.remove(q.instanceColor)}return{update:Y,dispose:K}}class _Z extends m8{constructor(J,Z,Q,$,W,Y,K,X,H,q=1026){if(q!==1026&&q!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(Q===void 0&&q===1026)Q=1014;if(Q===void 0&&q===1027)Q=1020;super(null,$,W,Y,K,X,q,Q,H);this.isDepthTexture=!0,this.image={width:J,height:Z},this.magFilter=K!==void 0?K:1003,this.minFilter=X!==void 0?X:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Z=super.toJSON(J);if(this.compareFunction!==null)Z.compareFunction=this.compareFunction;return Z}}var c$=new m8,lQ=new _Z(1,1),n$=new NZ,s$=new p$,o$=new zZ,dQ=[],cQ=[],nQ=new Float32Array(16),sQ=new Float32Array(9),oQ=new Float32Array(4);function K9(J,Z,Q){let $=J[0];if($<=0||$>0)return J;let W=Z*Q,Y=dQ[W];if(Y===void 0)Y=new Float32Array(W),dQ[W]=Y;if(Z!==0){$.toArray(Y,0);for(let K=1,X=0;K!==Z;++K)X+=Q,J[K].toArray(Y,X)}return Y}function T8(J,Z){if(J.length!==Z.length)return!1;for(let Q=0,$=J.length;Q<$;Q++)if(J[Q]!==Z[Q])return!1;return!0}function S8(J,Z){for(let Q=0,$=Z.length;Q<$;Q++)J[Q]=Z[Q]}function YJ(J,Z){let Q=cQ[Z];if(Q===void 0)Q=new Int32Array(Z),cQ[Z]=Q;for(let $=0;$!==Z;++$)Q[$]=J.allocateTextureUnit();return Q}function dK(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1f(this.addr,Z),Q[0]=Z}function cK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2f(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(T8(Q,Z))return;J.uniform2fv(this.addr,Z),S8(Q,Z)}}function nK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3f(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else if(Z.r!==void 0){if(Q[0]!==Z.r||Q[1]!==Z.g||Q[2]!==Z.b)J.uniform3f(this.addr,Z.r,Z.g,Z.b),Q[0]=Z.r,Q[1]=Z.g,Q[2]=Z.b}else{if(T8(Q,Z))return;J.uniform3fv(this.addr,Z),S8(Q,Z)}}function sK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4f(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(T8(Q,Z))return;J.uniform4fv(this.addr,Z),S8(Q,Z)}}function oK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(T8(Q,Z))return;J.uniformMatrix2fv(this.addr,!1,Z),S8(Q,Z)}else{if(T8(Q,$))return;oQ.set($),J.uniformMatrix2fv(this.addr,!1,oQ),S8(Q,$)}}function iK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(T8(Q,Z))return;J.uniformMatrix3fv(this.addr,!1,Z),S8(Q,Z)}else{if(T8(Q,$))return;sQ.set($),J.uniformMatrix3fv(this.addr,!1,sQ),S8(Q,$)}}function aK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(T8(Q,Z))return;J.uniformMatrix4fv(this.addr,!1,Z),S8(Q,Z)}else{if(T8(Q,$))return;nQ.set($),J.uniformMatrix4fv(this.addr,!1,nQ),S8(Q,$)}}function rK(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1i(this.addr,Z),Q[0]=Z}function tK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2i(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(T8(Q,Z))return;J.uniform2iv(this.addr,Z),S8(Q,Z)}}function eK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3i(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else{if(T8(Q,Z))return;J.uniform3iv(this.addr,Z),S8(Q,Z)}}function JX(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4i(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(T8(Q,Z))return;J.uniform4iv(this.addr,Z),S8(Q,Z)}}function ZX(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1ui(this.addr,Z),Q[0]=Z}function QX(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2ui(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(T8(Q,Z))return;J.uniform2uiv(this.addr,Z),S8(Q,Z)}}function $X(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3ui(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else{if(T8(Q,Z))return;J.uniform3uiv(this.addr,Z),S8(Q,Z)}}function WX(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4ui(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(T8(Q,Z))return;J.uniform4uiv(this.addr,Z),S8(Q,Z)}}function YX(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;let Y;if(this.type===J.SAMPLER_2D_SHADOW)lQ.compareFunction=515,Y=lQ;else Y=c$;Q.setTexture2D(Z||Y,W)}function KX(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTexture3D(Z||s$,W)}function XX(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTextureCube(Z||o$,W)}function HX(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTexture2DArray(Z||n$,W)}function qX(J){switch(J){case 5126:return dK;case 35664:return cK;case 35665:return nK;case 35666:return sK;case 35674:return oK;case 35675:return iK;case 35676:return aK;case 5124:case 35670:return rK;case 35667:case 35671:return tK;case 35668:case 35672:return eK;case 35669:case 35673:return JX;case 5125:return ZX;case 36294:return QX;case 36295:return $X;case 36296:return WX;case 35678:case 36198:case 36298:case 36306:case 35682:return YX;case 35679:case 36299:case 36307:return KX;case 35680:case 36300:case 36308:case 36293:return XX;case 36289:case 36303:case 36311:case 36292:return HX}}function GX(J,Z){J.uniform1fv(this.addr,Z)}function UX(J,Z){let Q=K9(Z,this.size,2);J.uniform2fv(this.addr,Q)}function VX(J,Z){let Q=K9(Z,this.size,3);J.uniform3fv(this.addr,Q)}function FX(J,Z){let Q=K9(Z,this.size,4);J.uniform4fv(this.addr,Q)}function EX(J,Z){let Q=K9(Z,this.size,4);J.uniformMatrix2fv(this.addr,!1,Q)}function DX(J,Z){let Q=K9(Z,this.size,9);J.uniformMatrix3fv(this.addr,!1,Q)}function NX(J,Z){let Q=K9(Z,this.size,16);J.uniformMatrix4fv(this.addr,!1,Q)}function OX(J,Z){J.uniform1iv(this.addr,Z)}function RX(J,Z){J.uniform2iv(this.addr,Z)}function MX(J,Z){J.uniform3iv(this.addr,Z)}function zX(J,Z){J.uniform4iv(this.addr,Z)}function BX(J,Z){J.uniform1uiv(this.addr,Z)}function _X(J,Z){J.uniform2uiv(this.addr,Z)}function LX(J,Z){J.uniform3uiv(this.addr,Z)}function CX(J,Z){J.uniform4uiv(this.addr,Z)}function PX(J,Z,Q){let $=this.cache,W=Z.length,Y=YJ(Q,W);if(!T8($,Y))J.uniform1iv(this.addr,Y),S8($,Y);for(let K=0;K!==W;++K)Q.setTexture2D(Z[K]||c$,Y[K])}function AX(J,Z,Q){let $=this.cache,W=Z.length,Y=YJ(Q,W);if(!T8($,Y))J.uniform1iv(this.addr,Y),S8($,Y);for(let K=0;K!==W;++K)Q.setTexture3D(Z[K]||s$,Y[K])}function kX(J,Z,Q){let $=this.cache,W=Z.length,Y=YJ(Q,W);if(!T8($,Y))J.uniform1iv(this.addr,Y),S8($,Y);for(let K=0;K!==W;++K)Q.setTextureCube(Z[K]||o$,Y[K])}function IX(J,Z,Q){let $=this.cache,W=Z.length,Y=YJ(Q,W);if(!T8($,Y))J.uniform1iv(this.addr,Y),S8($,Y);for(let K=0;K!==W;++K)Q.setTexture2DArray(Z[K]||n$,Y[K])}function wX(J){switch(J){case 5126:return GX;case 35664:return UX;case 35665:return VX;case 35666:return FX;case 35674:return EX;case 35675:return DX;case 35676:return NX;case 5124:case 35670:return OX;case 35667:case 35671:return RX;case 35668:case 35672:return MX;case 35669:case 35673:return zX;case 5125:return BX;case 36294:return _X;case 36295:return LX;case 36296:return CX;case 35678:case 36198:case 36298:case 36306:case 35682:return PX;case 35679:case 36299:case 36307:return AX;case 35680:case 36300:case 36308:case 36293:return kX;case 36289:case 36303:case 36311:case 36292:return IX}}class i${constructor(J,Z,Q){this.id=J,this.addr=Q,this.cache=[],this.type=Z.type,this.setValue=qX(Z.type)}}class a${constructor(J,Z,Q){this.id=J,this.addr=Q,this.cache=[],this.type=Z.type,this.size=Z.size,this.setValue=wX(Z.type)}}class r${constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Z,Q){let $=this.seq;for(let W=0,Y=$.length;W!==Y;++W){let K=$[W];K.setValue(J,Z[K.id],Q)}}}var JZ=/(\w+)(\])?(\[|\.)?/g;function iQ(J,Z){J.seq.push(Z),J.map[Z.id]=Z}function TX(J,Z,Q){let $=J.name,W=$.length;JZ.lastIndex=0;while(!0){let Y=JZ.exec($),K=JZ.lastIndex,X=Y[1],H=Y[2]==="]",q=Y[3];if(H)X=X|0;if(q===void 0||q==="["&&K+2===W){iQ(Q,q===void 0?new i$(X,J,Z):new a$(X,J,Z));break}else{let V=Q.map[X];if(V===void 0)V=new r$(X),iQ(Q,V);Q=V}}}class y9{constructor(J,Z){this.seq=[],this.map={};let Q=J.getProgramParameter(Z,J.ACTIVE_UNIFORMS);for(let $=0;$<Q;++$){let W=J.getActiveUniform(Z,$),Y=J.getUniformLocation(Z,W.name);TX(W,Y,this)}}setValue(J,Z,Q,$){let W=this.map[Z];if(W!==void 0)W.setValue(J,Q,$)}setOptional(J,Z,Q){let $=Z[Q];if($!==void 0)this.setValue(J,Q,$)}static upload(J,Z,Q,$){for(let W=0,Y=Z.length;W!==Y;++W){let K=Z[W],X=Q[K.id];if(X.needsUpdate!==!1)K.setValue(J,X.value,$)}}static seqWithValue(J,Z){let Q=[];for(let $=0,W=J.length;$!==W;++$){let Y=J[$];if(Y.id in Z)Q.push(Y)}return Q}}function aQ(J,Z,Q){let $=J.createShader(Z);return J.shaderSource($,Q),J.compileShader($),$}var SX=37297,vX=0;function jX(J,Z){let Q=J.split(`
`),$=[],W=Math.max(Z-6,0),Y=Math.min(Z+6,Q.length);for(let K=W;K<Y;K++){let X=K+1;$.push(`${X===Z?">":" "} ${X}: ${Q[K]}`)}return $.join(`
`)}var rQ=new r0;function fX(J){Q8._getMatrix(rQ,Q8.workingColorSpace,J);let Z=`mat3( ${rQ.elements.map((Q)=>Q.toFixed(4))} )`;switch(Q8.getTransfer(J)){case"linear":return[Z,"LinearTransferOETF"];case"srgb":return[Z,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Z,"LinearTransferOETF"]}}function tQ(J,Z,Q){let $=J.getShaderParameter(Z,J.COMPILE_STATUS),W=J.getShaderInfoLog(Z).trim();if($&&W==="")return"";let Y=/ERROR: 0:(\d+)/.exec(W);if(Y){let K=parseInt(Y[1]);return Q.toUpperCase()+`

`+W+`

`+jX(J.getShaderSource(Z),K)}else return W}function yX(J,Z){let Q=fX(Z);return[`vec4 ${J}( vec4 value ) {`,`	return ${Q[1]}( vec4( value.rgb * ${Q[0]}, value.a ) );`,"}"].join(`
`)}function xX(J,Z){let Q;switch(Z){case 1:Q="Linear";break;case 2:Q="Reinhard";break;case 3:Q="Cineon";break;case 4:Q="ACESFilmic";break;case 6:Q="AgX";break;case 7:Q="Neutral";break;case 5:Q="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Z),Q="Linear"}return"vec3 "+J+"( vec3 color ) { return "+Q+"ToneMapping( color ); }"}var v7=new I;function hX(){Q8.getLuminanceCoefficients(v7);let J=v7.x.toFixed(4),Z=v7.y.toFixed(4),Q=v7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Z}, ${Q} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function bX(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(v9).join(`
`)}function pX(J){let Z=[];for(let Q in J){let $=J[Q];if($===!1)continue;Z.push("#define "+Q+" "+$)}return Z.join(`
`)}function gX(J,Z){let Q={},$=J.getProgramParameter(Z,J.ACTIVE_ATTRIBUTES);for(let W=0;W<$;W++){let Y=J.getActiveAttrib(Z,W),K=Y.name,X=1;if(Y.type===J.FLOAT_MAT2)X=2;if(Y.type===J.FLOAT_MAT3)X=3;if(Y.type===J.FLOAT_MAT4)X=4;Q[K]={type:Y.type,location:J.getAttribLocation(Z,K),locationSize:X}}return Q}function v9(J){return J!==""}function eQ(J,Z){let Q=Z.numSpotLightShadows+Z.numSpotLightMaps-Z.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Z.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Z.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Z.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Q).replace(/NUM_RECT_AREA_LIGHTS/g,Z.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Z.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Z.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Z.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Z.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Z.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Z.numPointLightShadows)}function J$(J,Z){return J.replace(/NUM_CLIPPING_PLANES/g,Z.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Z.numClippingPlanes-Z.numClipIntersection)}var uX=/^[ \t]*#include +<([\w\d./]+)>/gm;function HZ(J){return J.replace(uX,lX)}var mX=new Map;function lX(J,Z){let Q=e0[Z];if(Q===void 0){let $=mX.get(Z);if($!==void 0)Q=e0[$],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Z,$);else throw Error("Can not resolve #include <"+Z+">")}return HZ(Q)}var dX=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Z$(J){return J.replace(dX,cX)}function cX(J,Z,Q,$){let W="";for(let Y=parseInt(Z);Y<parseInt(Q);Y++)W+=$.replace(/\[\s*i\s*\]/g,"[ "+Y+" ]").replace(/UNROLLED_LOOP_INDEX/g,Y);return W}function Q$(J){let Z=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Z}function nX(J){let Z="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===1)Z="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===2)Z="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===3)Z="SHADOWMAP_TYPE_VSM";return Z}function sX(J){let Z="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case 301:case 302:Z="ENVMAP_TYPE_CUBE";break;case 306:Z="ENVMAP_TYPE_CUBE_UV";break}return Z}function oX(J){let Z="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case 302:Z="ENVMAP_MODE_REFRACTION";break}return Z}function iX(J){let Z="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case 0:Z="ENVMAP_BLENDING_MULTIPLY";break;case 1:Z="ENVMAP_BLENDING_MIX";break;case 2:Z="ENVMAP_BLENDING_ADD";break}return Z}function aX(J){let Z=J.envMapCubeUVHeight;if(Z===null)return null;let Q=Math.log2(Z)-2,$=1/Z;return{texelWidth:1/(3*Math.max(Math.pow(2,Q),112)),texelHeight:$,maxMip:Q}}function rX(J,Z,Q,$){let W=J.getContext(),Y=Q.defines,K=Q.vertexShader,X=Q.fragmentShader,H=nX(Q),q=sX(Q),G=oX(Q),V=iX(Q),U=aX(Q),E=bX(Q),N=pX(Y),R=W.createProgram(),D,F,M=Q.glslVersion?"#version "+Q.glslVersion+`
`:"";if(Q.isRawShaderMaterial){if(D=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N].filter(v9).join(`
`),D.length>0)D+=`
`;if(F=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N].filter(v9).join(`
`),F.length>0)F+=`
`}else D=[Q$(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N,Q.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Q.batching?"#define USE_BATCHING":"",Q.batchingColor?"#define USE_BATCHING_COLOR":"",Q.instancing?"#define USE_INSTANCING":"",Q.instancingColor?"#define USE_INSTANCING_COLOR":"",Q.instancingMorph?"#define USE_INSTANCING_MORPH":"",Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.map?"#define USE_MAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+G:"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.displacementMap?"#define USE_DISPLACEMENTMAP":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.mapUv?"#define MAP_UV "+Q.mapUv:"",Q.alphaMapUv?"#define ALPHAMAP_UV "+Q.alphaMapUv:"",Q.lightMapUv?"#define LIGHTMAP_UV "+Q.lightMapUv:"",Q.aoMapUv?"#define AOMAP_UV "+Q.aoMapUv:"",Q.emissiveMapUv?"#define EMISSIVEMAP_UV "+Q.emissiveMapUv:"",Q.bumpMapUv?"#define BUMPMAP_UV "+Q.bumpMapUv:"",Q.normalMapUv?"#define NORMALMAP_UV "+Q.normalMapUv:"",Q.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Q.displacementMapUv:"",Q.metalnessMapUv?"#define METALNESSMAP_UV "+Q.metalnessMapUv:"",Q.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Q.roughnessMapUv:"",Q.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Q.anisotropyMapUv:"",Q.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Q.clearcoatMapUv:"",Q.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Q.clearcoatNormalMapUv:"",Q.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Q.clearcoatRoughnessMapUv:"",Q.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Q.iridescenceMapUv:"",Q.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Q.iridescenceThicknessMapUv:"",Q.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Q.sheenColorMapUv:"",Q.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Q.sheenRoughnessMapUv:"",Q.specularMapUv?"#define SPECULARMAP_UV "+Q.specularMapUv:"",Q.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Q.specularColorMapUv:"",Q.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Q.specularIntensityMapUv:"",Q.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Q.transmissionMapUv:"",Q.thicknessMapUv?"#define THICKNESSMAP_UV "+Q.thicknessMapUv:"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.flatShading?"#define FLAT_SHADED":"",Q.skinning?"#define USE_SKINNING":"",Q.morphTargets?"#define USE_MORPHTARGETS":"",Q.morphNormals&&Q.flatShading===!1?"#define USE_MORPHNORMALS":"",Q.morphColors?"#define USE_MORPHCOLORS":"",Q.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Q.morphTextureStride:"",Q.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Q.morphTargetsCount:"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+H:"",Q.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(v9).join(`
`),F=[Q$(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N,Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Q.map?"#define USE_MAP":"",Q.matcap?"#define USE_MATCAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+q:"",Q.envMap?"#define "+G:"",Q.envMap?"#define "+V:"",U?"#define CUBEUV_TEXEL_WIDTH "+U.texelWidth:"",U?"#define CUBEUV_TEXEL_HEIGHT "+U.texelHeight:"",U?"#define CUBEUV_MAX_MIP "+U.maxMip+".0":"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoat?"#define USE_CLEARCOAT":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.dispersion?"#define USE_DISPERSION":"",Q.iridescence?"#define USE_IRIDESCENCE":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaTest?"#define USE_ALPHATEST":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.sheen?"#define USE_SHEEN":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors||Q.instancingColor||Q.batchingColor?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.gradientMap?"#define USE_GRADIENTMAP":"",Q.flatShading?"#define FLAT_SHADED":"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+H:"",Q.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Q.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Q.toneMapping!==0?"#define TONE_MAPPING":"",Q.toneMapping!==0?e0.tonemapping_pars_fragment:"",Q.toneMapping!==0?xX("toneMapping",Q.toneMapping):"",Q.dithering?"#define DITHERING":"",Q.opaque?"#define OPAQUE":"",e0.colorspace_pars_fragment,yX("linearToOutputTexel",Q.outputColorSpace),hX(),Q.useDepthPacking?"#define DEPTH_PACKING "+Q.depthPacking:"",`
`].filter(v9).join(`
`);if(K=HZ(K),K=eQ(K,Q),K=J$(K,Q),X=HZ(X),X=eQ(X,Q),X=J$(X,Q),K=Z$(K),X=Z$(X),Q.isRawShaderMaterial!==!0)M=`#version 300 es
`,D=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,F=["#define varying in",Q.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",Q.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let O=M+D+K,B=M+F+X,k=aQ(W,W.VERTEX_SHADER,O),C=aQ(W,W.FRAGMENT_SHADER,B);if(W.attachShader(R,k),W.attachShader(R,C),Q.index0AttributeName!==void 0)W.bindAttribLocation(R,0,Q.index0AttributeName);else if(Q.morphTargets===!0)W.bindAttribLocation(R,0,"position");W.linkProgram(R);function _(S){if(J.debug.checkShaderErrors){let y=W.getProgramInfoLog(R).trim(),p=W.getShaderInfoLog(k).trim(),u=W.getShaderInfoLog(C).trim(),a=!0,s=!0;if(W.getProgramParameter(R,W.LINK_STATUS)===!1)if(a=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,R,k,C);else{let t=tQ(W,k,"vertex"),d=tQ(W,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(R,W.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+y+`
`+t+`
`+d)}else if(y!=="")console.warn("THREE.WebGLProgram: Program Info Log:",y);else if(p===""||u==="")s=!1;if(s)S.diagnostics={runnable:a,programLog:y,vertexShader:{log:p,prefix:D},fragmentShader:{log:u,prefix:F}}}W.deleteShader(k),W.deleteShader(C),T=new y9(W,R),z=gX(W,R)}let T;this.getUniforms=function(){if(T===void 0)_(this);return T};let z;this.getAttributes=function(){if(z===void 0)_(this);return z};let L=Q.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(L===!1)L=W.getProgramParameter(R,SX);return L},this.destroy=function(){$.releaseStatesOfProgram(this),W.deleteProgram(R),this.program=void 0},this.type=Q.shaderType,this.name=Q.shaderName,this.id=vX++,this.cacheKey=Z,this.usedTimes=1,this.program=R,this.vertexShader=k,this.fragmentShader=C,this}var tX=0;class t${constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Z,fragmentShader:Q}=J,$=this._getShaderStage(Z),W=this._getShaderStage(Q),Y=this._getShaderCacheForMaterial(J);if(Y.has($)===!1)Y.add($),$.usedTimes++;if(Y.has(W)===!1)Y.add(W),W.usedTimes++;return this}remove(J){let Z=this.materialCache.get(J);for(let Q of Z)if(Q.usedTimes--,Q.usedTimes===0)this.shaderCache.delete(Q.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Z=this.materialCache,Q=Z.get(J);if(Q===void 0)Q=new Set,Z.set(J,Q);return Q}_getShaderStage(J){let Z=this.shaderCache,Q=Z.get(J);if(Q===void 0)Q=new e$(J),Z.set(J,Q);return Q}}class e${constructor(J){this.id=tX++,this.code=J,this.usedTimes=0}}function eX(J,Z,Q,$,W,Y,K){let X=new $J,H=new t$,q=new Set,G=[],V=W.logarithmicDepthBuffer,U=W.vertexTextures,E=W.precision,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(z){if(q.add(z),z===0)return"uv";return`uv${z}`}function D(z,L,S,y,p){let u=y.fog,a=p.geometry,s=z.isMeshStandardMaterial?y.environment:null,t=(z.isMeshStandardMaterial?Q:Z).get(z.envMap||s),d=!!t&&t.mapping===306?t.image.height:null,V0=N[z.type];if(z.precision!==null){if(E=W.getMaxPrecision(z.precision),E!==z.precision)console.warn("THREE.WebGLProgram.getParameters:",z.precision,"not supported, using",E,"instead.")}let E0=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,v0=E0!==void 0?E0.length:0,o0=0;if(a.morphAttributes.position!==void 0)o0=1;if(a.morphAttributes.normal!==void 0)o0=2;if(a.morphAttributes.color!==void 0)o0=3;let J0,G0,i,K0;if(V0){let K8=k5[V0];J0=K8.vertexShader,G0=K8.fragmentShader}else J0=z.vertexShader,G0=z.fragmentShader,H.update(z),i=H.getVertexShaderID(z),K0=H.getFragmentShaderID(z);let j=J.getRenderTarget(),g=J.state.buffers.depth.getReversed(),b=p.isInstancedMesh===!0,Y0=p.isBatchedMesh===!0,l=!!z.map,o=!!z.matcap,w=!!t,O0=!!z.aoMap,H0=!!z.lightMap,C0=!!z.bumpMap,U0=!!z.normalMap,m0=!!z.displacementMap,A0=!!z.emissiveMap,j0=!!z.metalnessMap,v=!!z.roughnessMap,P=z.anisotropy>0,m=z.clearcoat>0,Q0=z.dispersion>0,X0=z.iridescence>0,e=z.sheen>0,p0=z.transmission>0,M0=P&&!!z.anisotropyMap,P0=m&&!!z.clearcoatMap,c0=m&&!!z.clearcoatNormalMap,D0=m&&!!z.clearcoatRoughnessMap,I0=X0&&!!z.iridescenceMap,Z8=X0&&!!z.iridescenceThicknessMap,l0=e&&!!z.sheenColorMap,T0=e&&!!z.sheenRoughnessMap,i0=!!z.specularMap,J8=!!z.specularColorMap,_8=!!z.specularIntensityMap,f=p0&&!!z.transmissionMap,F0=p0&&!!z.thicknessMap,Z0=!!z.gradientMap,$0=!!z.alphaMap,L0=z.alphaTest>0,B0=!!z.alphaHash,t0=!!z.extensions,C8=0;if(z.toneMapped){if(j===null||j.isXRRenderTarget===!0)C8=J.toneMapping}let b8={shaderID:V0,shaderType:z.type,shaderName:z.name,vertexShader:J0,fragmentShader:G0,defines:z.defines,customVertexShaderID:i,customFragmentShaderID:K0,isRawShaderMaterial:z.isRawShaderMaterial===!0,glslVersion:z.glslVersion,precision:E,batching:Y0,batchingColor:Y0&&p._colorsTexture!==null,instancing:b,instancingColor:b&&p.instanceColor!==null,instancingMorph:b&&p.morphTexture!==null,supportsVertexTextures:U,outputColorSpace:j===null?J.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:"srgb-linear",alphaToCoverage:!!z.alphaToCoverage,map:l,matcap:o,envMap:w,envMapMode:w&&t.mapping,envMapCubeUVHeight:d,aoMap:O0,lightMap:H0,bumpMap:C0,normalMap:U0,displacementMap:U&&m0,emissiveMap:A0,normalMapObjectSpace:U0&&z.normalMapType===1,normalMapTangentSpace:U0&&z.normalMapType===0,metalnessMap:j0,roughnessMap:v,anisotropy:P,anisotropyMap:M0,clearcoat:m,clearcoatMap:P0,clearcoatNormalMap:c0,clearcoatRoughnessMap:D0,dispersion:Q0,iridescence:X0,iridescenceMap:I0,iridescenceThicknessMap:Z8,sheen:e,sheenColorMap:l0,sheenRoughnessMap:T0,specularMap:i0,specularColorMap:J8,specularIntensityMap:_8,transmission:p0,transmissionMap:f,thicknessMap:F0,gradientMap:Z0,opaque:z.transparent===!1&&z.blending===1&&z.alphaToCoverage===!1,alphaMap:$0,alphaTest:L0,alphaHash:B0,combine:z.combine,mapUv:l&&R(z.map.channel),aoMapUv:O0&&R(z.aoMap.channel),lightMapUv:H0&&R(z.lightMap.channel),bumpMapUv:C0&&R(z.bumpMap.channel),normalMapUv:U0&&R(z.normalMap.channel),displacementMapUv:m0&&R(z.displacementMap.channel),emissiveMapUv:A0&&R(z.emissiveMap.channel),metalnessMapUv:j0&&R(z.metalnessMap.channel),roughnessMapUv:v&&R(z.roughnessMap.channel),anisotropyMapUv:M0&&R(z.anisotropyMap.channel),clearcoatMapUv:P0&&R(z.clearcoatMap.channel),clearcoatNormalMapUv:c0&&R(z.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D0&&R(z.clearcoatRoughnessMap.channel),iridescenceMapUv:I0&&R(z.iridescenceMap.channel),iridescenceThicknessMapUv:Z8&&R(z.iridescenceThicknessMap.channel),sheenColorMapUv:l0&&R(z.sheenColorMap.channel),sheenRoughnessMapUv:T0&&R(z.sheenRoughnessMap.channel),specularMapUv:i0&&R(z.specularMap.channel),specularColorMapUv:J8&&R(z.specularColorMap.channel),specularIntensityMapUv:_8&&R(z.specularIntensityMap.channel),transmissionMapUv:f&&R(z.transmissionMap.channel),thicknessMapUv:F0&&R(z.thicknessMap.channel),alphaMapUv:$0&&R(z.alphaMap.channel),vertexTangents:!!a.attributes.tangent&&(U0||P),vertexColors:z.vertexColors,vertexAlphas:z.vertexColors===!0&&!!a.attributes.color&&a.attributes.color.itemSize===4,pointsUvs:p.isPoints===!0&&!!a.attributes.uv&&(l||$0),fog:!!u,useFog:z.fog===!0,fogExp2:!!u&&u.isFogExp2,flatShading:z.flatShading===!0,sizeAttenuation:z.sizeAttenuation===!0,logarithmicDepthBuffer:V,reverseDepthBuffer:g,skinning:p.isSkinnedMesh===!0,morphTargets:a.morphAttributes.position!==void 0,morphNormals:a.morphAttributes.normal!==void 0,morphColors:a.morphAttributes.color!==void 0,morphTargetsCount:v0,morphTextureStride:o0,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:z.dithering,shadowMapEnabled:J.shadowMap.enabled&&S.length>0,shadowMapType:J.shadowMap.type,toneMapping:C8,decodeVideoTexture:l&&z.map.isVideoTexture===!0&&Q8.getTransfer(z.map.colorSpace)==="srgb",decodeVideoTextureEmissive:A0&&z.emissiveMap.isVideoTexture===!0&&Q8.getTransfer(z.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:z.premultipliedAlpha,doubleSided:z.side===2,flipSided:z.side===1,useDepthPacking:z.depthPacking>=0,depthPacking:z.depthPacking||0,index0AttributeName:z.index0AttributeName,extensionClipCullDistance:t0&&z.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(t0&&z.extensions.multiDraw===!0||Y0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:z.customProgramCacheKey()};return b8.vertexUv1s=q.has(1),b8.vertexUv2s=q.has(2),b8.vertexUv3s=q.has(3),q.clear(),b8}function F(z){let L=[];if(z.shaderID)L.push(z.shaderID);else L.push(z.customVertexShaderID),L.push(z.customFragmentShaderID);if(z.defines!==void 0)for(let S in z.defines)L.push(S),L.push(z.defines[S]);if(z.isRawShaderMaterial===!1)M(L,z),O(L,z),L.push(J.outputColorSpace);return L.push(z.customProgramCacheKey),L.join()}function M(z,L){z.push(L.precision),z.push(L.outputColorSpace),z.push(L.envMapMode),z.push(L.envMapCubeUVHeight),z.push(L.mapUv),z.push(L.alphaMapUv),z.push(L.lightMapUv),z.push(L.aoMapUv),z.push(L.bumpMapUv),z.push(L.normalMapUv),z.push(L.displacementMapUv),z.push(L.emissiveMapUv),z.push(L.metalnessMapUv),z.push(L.roughnessMapUv),z.push(L.anisotropyMapUv),z.push(L.clearcoatMapUv),z.push(L.clearcoatNormalMapUv),z.push(L.clearcoatRoughnessMapUv),z.push(L.iridescenceMapUv),z.push(L.iridescenceThicknessMapUv),z.push(L.sheenColorMapUv),z.push(L.sheenRoughnessMapUv),z.push(L.specularMapUv),z.push(L.specularColorMapUv),z.push(L.specularIntensityMapUv),z.push(L.transmissionMapUv),z.push(L.thicknessMapUv),z.push(L.combine),z.push(L.fogExp2),z.push(L.sizeAttenuation),z.push(L.morphTargetsCount),z.push(L.morphAttributeCount),z.push(L.numDirLights),z.push(L.numPointLights),z.push(L.numSpotLights),z.push(L.numSpotLightMaps),z.push(L.numHemiLights),z.push(L.numRectAreaLights),z.push(L.numDirLightShadows),z.push(L.numPointLightShadows),z.push(L.numSpotLightShadows),z.push(L.numSpotLightShadowsWithMaps),z.push(L.numLightProbes),z.push(L.shadowMapType),z.push(L.toneMapping),z.push(L.numClippingPlanes),z.push(L.numClipIntersection),z.push(L.depthPacking)}function O(z,L){if(X.disableAll(),L.supportsVertexTextures)X.enable(0);if(L.instancing)X.enable(1);if(L.instancingColor)X.enable(2);if(L.instancingMorph)X.enable(3);if(L.matcap)X.enable(4);if(L.envMap)X.enable(5);if(L.normalMapObjectSpace)X.enable(6);if(L.normalMapTangentSpace)X.enable(7);if(L.clearcoat)X.enable(8);if(L.iridescence)X.enable(9);if(L.alphaTest)X.enable(10);if(L.vertexColors)X.enable(11);if(L.vertexAlphas)X.enable(12);if(L.vertexUv1s)X.enable(13);if(L.vertexUv2s)X.enable(14);if(L.vertexUv3s)X.enable(15);if(L.vertexTangents)X.enable(16);if(L.anisotropy)X.enable(17);if(L.alphaHash)X.enable(18);if(L.batching)X.enable(19);if(L.dispersion)X.enable(20);if(L.batchingColor)X.enable(21);if(z.push(X.mask),X.disableAll(),L.fog)X.enable(0);if(L.useFog)X.enable(1);if(L.flatShading)X.enable(2);if(L.logarithmicDepthBuffer)X.enable(3);if(L.reverseDepthBuffer)X.enable(4);if(L.skinning)X.enable(5);if(L.morphTargets)X.enable(6);if(L.morphNormals)X.enable(7);if(L.morphColors)X.enable(8);if(L.premultipliedAlpha)X.enable(9);if(L.shadowMapEnabled)X.enable(10);if(L.doubleSided)X.enable(11);if(L.flipSided)X.enable(12);if(L.useDepthPacking)X.enable(13);if(L.dithering)X.enable(14);if(L.transmission)X.enable(15);if(L.sheen)X.enable(16);if(L.opaque)X.enable(17);if(L.pointsUvs)X.enable(18);if(L.decodeVideoTexture)X.enable(19);if(L.decodeVideoTextureEmissive)X.enable(20);if(L.alphaToCoverage)X.enable(21);z.push(X.mask)}function B(z){let L=N[z.type],S;if(L){let y=k5[L];S=X6.clone(y.uniforms)}else S=z.uniforms;return S}function k(z,L){let S;for(let y=0,p=G.length;y<p;y++){let u=G[y];if(u.cacheKey===L){S=u,++S.usedTimes;break}}if(S===void 0)S=new rX(J,L,z,Y),G.push(S);return S}function C(z){if(--z.usedTimes===0){let L=G.indexOf(z);G[L]=G[G.length-1],G.pop(),z.destroy()}}function _(z){H.remove(z)}function T(){H.dispose()}return{getParameters:D,getProgramCacheKey:F,getUniforms:B,acquireProgram:k,releaseProgram:C,releaseShaderCache:_,programs:G,dispose:T}}function JH(){let J=new WeakMap;function Z(K){return J.has(K)}function Q(K){let X=J.get(K);if(X===void 0)X={},J.set(K,X);return X}function $(K){J.delete(K)}function W(K,X,H){J.get(K)[X]=H}function Y(){J=new WeakMap}return{has:Z,get:Q,remove:$,update:W,dispose:Y}}function ZH(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.material.id!==Z.material.id)return J.material.id-Z.material.id;else if(J.z!==Z.z)return J.z-Z.z;else return J.id-Z.id}function $$(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.z!==Z.z)return Z.z-J.z;else return J.id-Z.id}function W$(){let J=[],Z=0,Q=[],$=[],W=[];function Y(){Z=0,Q.length=0,$.length=0,W.length=0}function K(V,U,E,N,R,D){let F=J[Z];if(F===void 0)F={id:V.id,object:V,geometry:U,material:E,groupOrder:N,renderOrder:V.renderOrder,z:R,group:D},J[Z]=F;else F.id=V.id,F.object=V,F.geometry=U,F.material=E,F.groupOrder=N,F.renderOrder=V.renderOrder,F.z=R,F.group=D;return Z++,F}function X(V,U,E,N,R,D){let F=K(V,U,E,N,R,D);if(E.transmission>0)$.push(F);else if(E.transparent===!0)W.push(F);else Q.push(F)}function H(V,U,E,N,R,D){let F=K(V,U,E,N,R,D);if(E.transmission>0)$.unshift(F);else if(E.transparent===!0)W.unshift(F);else Q.unshift(F)}function q(V,U){if(Q.length>1)Q.sort(V||ZH);if($.length>1)$.sort(U||$$);if(W.length>1)W.sort(U||$$)}function G(){for(let V=Z,U=J.length;V<U;V++){let E=J[V];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:Q,transmissive:$,transparent:W,init:Y,push:X,unshift:H,finish:G,sort:q}}function QH(){let J=new WeakMap;function Z($,W){let Y=J.get($),K;if(Y===void 0)K=new W$,J.set($,[K]);else if(W>=Y.length)K=new W$,Y.push(K);else K=Y[W];return K}function Q(){J=new WeakMap}return{get:Z,dispose:Q}}function $H(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let Q;switch(Z.type){case"DirectionalLight":Q={direction:new I,color:new z0};break;case"SpotLight":Q={position:new I,direction:new I,color:new z0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Q={position:new I,color:new z0,distance:0,decay:0};break;case"HemisphereLight":Q={direction:new I,skyColor:new z0,groundColor:new z0};break;case"RectAreaLight":Q={color:new z0,position:new I,halfWidth:new I,halfHeight:new I};break}return J[Z.id]=Q,Q}}}function WH(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let Q;switch(Z.type){case"DirectionalLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r};break;case"SpotLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r};break;case"PointLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Z.id]=Q,Q}}}var YH=0;function KH(J,Z){return(Z.castShadow?2:0)-(J.castShadow?2:0)+(Z.map?1:0)-(J.map?1:0)}function XH(J){let Z=new $H,Q=WH(),$={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let q=0;q<9;q++)$.probe.push(new I);let W=new I,Y=new Y8,K=new Y8;function X(q){let G=0,V=0,U=0;for(let z=0;z<9;z++)$.probe[z].set(0,0,0);let E=0,N=0,R=0,D=0,F=0,M=0,O=0,B=0,k=0,C=0,_=0;q.sort(KH);for(let z=0,L=q.length;z<L;z++){let S=q[z],y=S.color,p=S.intensity,u=S.distance,a=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)G+=y.r*p,V+=y.g*p,U+=y.b*p;else if(S.isLightProbe){for(let s=0;s<9;s++)$.probe[s].addScaledVector(S.sh.coefficients[s],p);_++}else if(S.isDirectionalLight){let s=Z.get(S);if(s.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let t=S.shadow,d=Q.get(S);d.shadowIntensity=t.intensity,d.shadowBias=t.bias,d.shadowNormalBias=t.normalBias,d.shadowRadius=t.radius,d.shadowMapSize=t.mapSize,$.directionalShadow[E]=d,$.directionalShadowMap[E]=a,$.directionalShadowMatrix[E]=S.shadow.matrix,M++}$.directional[E]=s,E++}else if(S.isSpotLight){let s=Z.get(S);s.position.setFromMatrixPosition(S.matrixWorld),s.color.copy(y).multiplyScalar(p),s.distance=u,s.coneCos=Math.cos(S.angle),s.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),s.decay=S.decay,$.spot[R]=s;let t=S.shadow;if(S.map){if($.spotLightMap[k]=S.map,k++,t.updateMatrices(S),S.castShadow)C++}if($.spotLightMatrix[R]=t.matrix,S.castShadow){let d=Q.get(S);d.shadowIntensity=t.intensity,d.shadowBias=t.bias,d.shadowNormalBias=t.normalBias,d.shadowRadius=t.radius,d.shadowMapSize=t.mapSize,$.spotShadow[R]=d,$.spotShadowMap[R]=a,B++}R++}else if(S.isRectAreaLight){let s=Z.get(S);s.color.copy(y).multiplyScalar(p),s.halfWidth.set(S.width*0.5,0,0),s.halfHeight.set(0,S.height*0.5,0),$.rectArea[D]=s,D++}else if(S.isPointLight){let s=Z.get(S);if(s.color.copy(S.color).multiplyScalar(S.intensity),s.distance=S.distance,s.decay=S.decay,S.castShadow){let t=S.shadow,d=Q.get(S);d.shadowIntensity=t.intensity,d.shadowBias=t.bias,d.shadowNormalBias=t.normalBias,d.shadowRadius=t.radius,d.shadowMapSize=t.mapSize,d.shadowCameraNear=t.camera.near,d.shadowCameraFar=t.camera.far,$.pointShadow[N]=d,$.pointShadowMap[N]=a,$.pointShadowMatrix[N]=S.shadow.matrix,O++}$.point[N]=s,N++}else if(S.isHemisphereLight){let s=Z.get(S);s.skyColor.copy(S.color).multiplyScalar(p),s.groundColor.copy(S.groundColor).multiplyScalar(p),$.hemi[F]=s,F++}}if(D>0)if(J.has("OES_texture_float_linear")===!0)$.rectAreaLTC1=R0.LTC_FLOAT_1,$.rectAreaLTC2=R0.LTC_FLOAT_2;else $.rectAreaLTC1=R0.LTC_HALF_1,$.rectAreaLTC2=R0.LTC_HALF_2;$.ambient[0]=G,$.ambient[1]=V,$.ambient[2]=U;let T=$.hash;if(T.directionalLength!==E||T.pointLength!==N||T.spotLength!==R||T.rectAreaLength!==D||T.hemiLength!==F||T.numDirectionalShadows!==M||T.numPointShadows!==O||T.numSpotShadows!==B||T.numSpotMaps!==k||T.numLightProbes!==_)$.directional.length=E,$.spot.length=R,$.rectArea.length=D,$.point.length=N,$.hemi.length=F,$.directionalShadow.length=M,$.directionalShadowMap.length=M,$.pointShadow.length=O,$.pointShadowMap.length=O,$.spotShadow.length=B,$.spotShadowMap.length=B,$.directionalShadowMatrix.length=M,$.pointShadowMatrix.length=O,$.spotLightMatrix.length=B+k-C,$.spotLightMap.length=k,$.numSpotLightShadowsWithMaps=C,$.numLightProbes=_,T.directionalLength=E,T.pointLength=N,T.spotLength=R,T.rectAreaLength=D,T.hemiLength=F,T.numDirectionalShadows=M,T.numPointShadows=O,T.numSpotShadows=B,T.numSpotMaps=k,T.numLightProbes=_,$.version=YH++}function H(q,G){let V=0,U=0,E=0,N=0,R=0,D=G.matrixWorldInverse;for(let F=0,M=q.length;F<M;F++){let O=q[F];if(O.isDirectionalLight){let B=$.directional[V];B.direction.setFromMatrixPosition(O.matrixWorld),W.setFromMatrixPosition(O.target.matrixWorld),B.direction.sub(W),B.direction.transformDirection(D),V++}else if(O.isSpotLight){let B=$.spot[E];B.position.setFromMatrixPosition(O.matrixWorld),B.position.applyMatrix4(D),B.direction.setFromMatrixPosition(O.matrixWorld),W.setFromMatrixPosition(O.target.matrixWorld),B.direction.sub(W),B.direction.transformDirection(D),E++}else if(O.isRectAreaLight){let B=$.rectArea[N];B.position.setFromMatrixPosition(O.matrixWorld),B.position.applyMatrix4(D),K.identity(),Y.copy(O.matrixWorld),Y.premultiply(D),K.extractRotation(Y),B.halfWidth.set(O.width*0.5,0,0),B.halfHeight.set(0,O.height*0.5,0),B.halfWidth.applyMatrix4(K),B.halfHeight.applyMatrix4(K),N++}else if(O.isPointLight){let B=$.point[U];B.position.setFromMatrixPosition(O.matrixWorld),B.position.applyMatrix4(D),U++}else if(O.isHemisphereLight){let B=$.hemi[R];B.direction.setFromMatrixPosition(O.matrixWorld),B.direction.transformDirection(D),R++}}}return{setup:X,setupView:H,state:$}}function Y$(J){let Z=new XH(J),Q=[],$=[];function W(G){q.camera=G,Q.length=0,$.length=0}function Y(G){Q.push(G)}function K(G){$.push(G)}function X(){Z.setup(Q)}function H(G){Z.setupView(Q,G)}let q={lightsArray:Q,shadowsArray:$,camera:null,lights:Z,transmissionRenderTarget:{}};return{init:W,state:q,setupLights:X,setupLightsView:H,pushLight:Y,pushShadow:K}}function HH(J){let Z=new WeakMap;function Q(W,Y=0){let K=Z.get(W),X;if(K===void 0)X=new Y$(J),Z.set(W,[X]);else if(Y>=K.length)X=new Y$(J),K.push(X);else X=K[Y];return X}function $(){Z=new WeakMap}return{get:Q,dispose:$}}class JW extends m5{static get type(){return"MeshDepthMaterial"}constructor(J){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class ZW extends m5{static get type(){return"MeshDistanceMaterial"}constructor(J){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}var qH=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GH=`uniform sampler2D shadow_pass;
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
}`;function UH(J,Z,Q){let $=new WJ,W=new r,Y=new r,K=new F8,X=new JW({depthPacking:3201}),H=new ZW,q={},G=Q.maxTextureSize,V={[0]:1,[1]:0,[2]:2},U=new P8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new r},radius:{value:4}},vertexShader:qH,fragmentShader:GH}),E=U.clone();E.defines.HORIZONTAL_PASS=1;let N=new q8;N.setAttribute("position",new z8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new W0(N,U),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let F=this.type;this.render=function(C,_,T){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(C.length===0)return;let z=J.getRenderTarget(),L=J.getActiveCubeFace(),S=J.getActiveMipmapLevel(),y=J.state;y.setBlending(0),y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);let p=F!==3&&this.type===3,u=F===3&&this.type!==3;for(let a=0,s=C.length;a<s;a++){let t=C[a],d=t.shadow;if(d===void 0){console.warn("THREE.WebGLShadowMap:",t,"has no shadow.");continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;W.copy(d.mapSize);let V0=d.getFrameExtents();if(W.multiply(V0),Y.copy(d.mapSize),W.x>G||W.y>G){if(W.x>G)Y.x=Math.floor(G/V0.x),W.x=Y.x*V0.x,d.mapSize.x=Y.x;if(W.y>G)Y.y=Math.floor(G/V0.y),W.y=Y.y*V0.y,d.mapSize.y=Y.y}if(d.map===null||p===!0||u===!0){let v0=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(d.map!==null)d.map.dispose();d.map=new l8(W.x,W.y,v0),d.map.texture.name=t.name+".shadowMap",d.camera.updateProjectionMatrix()}J.setRenderTarget(d.map),J.clear();let E0=d.getViewportCount();for(let v0=0;v0<E0;v0++){let o0=d.getViewport(v0);K.set(Y.x*o0.x,Y.y*o0.y,Y.x*o0.z,Y.y*o0.w),y.viewport(K),d.updateMatrices(t,v0),$=d.getFrustum(),B(_,T,d.camera,t,this.type)}if(d.isPointLightShadow!==!0&&this.type===3)M(d,T);d.needsUpdate=!1}F=this.type,D.needsUpdate=!1,J.setRenderTarget(z,L,S)};function M(C,_){let T=Z.update(R);if(U.defines.VSM_SAMPLES!==C.blurSamples)U.defines.VSM_SAMPLES=C.blurSamples,E.defines.VSM_SAMPLES=C.blurSamples,U.needsUpdate=!0,E.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new l8(W.x,W.y);U.uniforms.shadow_pass.value=C.map.texture,U.uniforms.resolution.value=C.mapSize,U.uniforms.radius.value=C.radius,J.setRenderTarget(C.mapPass),J.clear(),J.renderBufferDirect(_,null,T,U,R,null),E.uniforms.shadow_pass.value=C.mapPass.texture,E.uniforms.resolution.value=C.mapSize,E.uniforms.radius.value=C.radius,J.setRenderTarget(C.map),J.clear(),J.renderBufferDirect(_,null,T,E,R,null)}function O(C,_,T,z){let L=null,S=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(S!==void 0)L=S;else if(L=T.isPointLight===!0?H:X,J.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0){let y=L.uuid,p=_.uuid,u=q[y];if(u===void 0)u={},q[y]=u;let a=u[p];if(a===void 0)a=L.clone(),u[p]=a,_.addEventListener("dispose",k);L=a}if(L.visible=_.visible,L.wireframe=_.wireframe,z===3)L.side=_.shadowSide!==null?_.shadowSide:_.side;else L.side=_.shadowSide!==null?_.shadowSide:V[_.side];if(L.alphaMap=_.alphaMap,L.alphaTest=_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,T.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let y=J.properties.get(L);y.light=T}return L}function B(C,_,T,z,L){if(C.visible===!1)return;if(C.layers.test(_.layers)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&L===3)&&(!C.frustumCulled||$.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let p=Z.update(C),u=C.material;if(Array.isArray(u)){let a=p.groups;for(let s=0,t=a.length;s<t;s++){let d=a[s],V0=u[d.materialIndex];if(V0&&V0.visible){let E0=O(C,V0,z,L);C.onBeforeShadow(J,C,_,T,p,E0,d),J.renderBufferDirect(T,null,p,E0,C,d),C.onAfterShadow(J,C,_,T,p,E0,d)}}}else if(u.visible){let a=O(C,u,z,L);C.onBeforeShadow(J,C,_,T,p,a,null),J.renderBufferDirect(T,null,p,a,C,null),C.onAfterShadow(J,C,_,T,p,a,null)}}}let y=C.children;for(let p=0,u=y.length;p<u;p++)B(y[p],_,T,z,L)}function k(C){C.target.removeEventListener("dispose",k);for(let T in q){let z=q[T],L=C.target.uuid;if(L in z)z[L].dispose(),delete z[L]}}}var VH={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function FH(J,Z){function Q(){let f=!1,F0=new F8,Z0=null,$0=new F8(0,0,0,0);return{setMask:function(L0){if(Z0!==L0&&!f)J.colorMask(L0,L0,L0,L0),Z0=L0},setLocked:function(L0){f=L0},setClear:function(L0,B0,t0,C8,b8){if(b8===!0)L0*=C8,B0*=C8,t0*=C8;if(F0.set(L0,B0,t0,C8),$0.equals(F0)===!1)J.clearColor(L0,B0,t0,C8),$0.copy(F0)},reset:function(){f=!1,Z0=null,$0.set(-1,0,0,0)}}}function $(){let f=!1,F0=!1,Z0=null,$0=null,L0=null;return{setReversed:function(B0){if(F0!==B0){let t0=Z.get("EXT_clip_control");if(F0)t0.clipControlEXT(t0.LOWER_LEFT_EXT,t0.ZERO_TO_ONE_EXT);else t0.clipControlEXT(t0.LOWER_LEFT_EXT,t0.NEGATIVE_ONE_TO_ONE_EXT);let C8=L0;L0=null,this.setClear(C8)}F0=B0},getReversed:function(){return F0},setTest:function(B0){if(B0)j(J.DEPTH_TEST);else g(J.DEPTH_TEST)},setMask:function(B0){if(Z0!==B0&&!f)J.depthMask(B0),Z0=B0},setFunc:function(B0){if(F0)B0=VH[B0];if($0!==B0){switch(B0){case 0:J.depthFunc(J.NEVER);break;case 1:J.depthFunc(J.ALWAYS);break;case 2:J.depthFunc(J.LESS);break;case 3:J.depthFunc(J.LEQUAL);break;case 4:J.depthFunc(J.EQUAL);break;case 5:J.depthFunc(J.GEQUAL);break;case 6:J.depthFunc(J.GREATER);break;case 7:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}$0=B0}},setLocked:function(B0){f=B0},setClear:function(B0){if(L0!==B0){if(F0)B0=1-B0;J.clearDepth(B0),L0=B0}},reset:function(){f=!1,Z0=null,$0=null,L0=null,F0=!1}}}function W(){let f=!1,F0=null,Z0=null,$0=null,L0=null,B0=null,t0=null,C8=null,b8=null;return{setTest:function(K8){if(!f)if(K8)j(J.STENCIL_TEST);else g(J.STENCIL_TEST)},setMask:function(K8){if(F0!==K8&&!f)J.stencilMask(K8),F0=K8},setFunc:function(K8,j5,C5){if(Z0!==K8||$0!==j5||L0!==C5)J.stencilFunc(K8,j5,C5),Z0=K8,$0=j5,L0=C5},setOp:function(K8,j5,C5){if(B0!==K8||t0!==j5||C8!==C5)J.stencilOp(K8,j5,C5),B0=K8,t0=j5,C8=C5},setLocked:function(K8){f=K8},setClear:function(K8){if(b8!==K8)J.clearStencil(K8),b8=K8},reset:function(){f=!1,F0=null,Z0=null,$0=null,L0=null,B0=null,t0=null,C8=null,b8=null}}}let Y=new Q,K=new $,X=new W,H=new WeakMap,q=new WeakMap,G={},V={},U=new WeakMap,E=[],N=null,R=!1,D=null,F=null,M=null,O=null,B=null,k=null,C=null,_=new z0(0,0,0),T=0,z=!1,L=null,S=null,y=null,p=null,u=null,a=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),s=!1,t=0,d=J.getParameter(J.VERSION);if(d.indexOf("WebGL")!==-1)t=parseFloat(/^WebGL (\d)/.exec(d)[1]),s=t>=1;else if(d.indexOf("OpenGL ES")!==-1)t=parseFloat(/^OpenGL ES (\d)/.exec(d)[1]),s=t>=2;let V0=null,E0={},v0=J.getParameter(J.SCISSOR_BOX),o0=J.getParameter(J.VIEWPORT),J0=new F8().fromArray(v0),G0=new F8().fromArray(o0);function i(f,F0,Z0,$0){let L0=new Uint8Array(4),B0=J.createTexture();J.bindTexture(f,B0),J.texParameteri(f,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(f,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let t0=0;t0<Z0;t0++)if(f===J.TEXTURE_3D||f===J.TEXTURE_2D_ARRAY)J.texImage3D(F0,0,J.RGBA,1,1,$0,0,J.RGBA,J.UNSIGNED_BYTE,L0);else J.texImage2D(F0+t0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,L0);return B0}let K0={};K0[J.TEXTURE_2D]=i(J.TEXTURE_2D,J.TEXTURE_2D,1),K0[J.TEXTURE_CUBE_MAP]=i(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),K0[J.TEXTURE_2D_ARRAY]=i(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),K0[J.TEXTURE_3D]=i(J.TEXTURE_3D,J.TEXTURE_3D,1,1),Y.setClear(0,0,0,1),K.setClear(1),X.setClear(0),j(J.DEPTH_TEST),K.setFunc(3),C0(!1),U0(1),j(J.CULL_FACE),O0(0);function j(f){if(G[f]!==!0)J.enable(f),G[f]=!0}function g(f){if(G[f]!==!1)J.disable(f),G[f]=!1}function b(f,F0){if(V[f]!==F0){if(J.bindFramebuffer(f,F0),V[f]=F0,f===J.DRAW_FRAMEBUFFER)V[J.FRAMEBUFFER]=F0;if(f===J.FRAMEBUFFER)V[J.DRAW_FRAMEBUFFER]=F0;return!0}return!1}function Y0(f,F0){let Z0=E,$0=!1;if(f){if(Z0=U.get(F0),Z0===void 0)Z0=[],U.set(F0,Z0);let L0=f.textures;if(Z0.length!==L0.length||Z0[0]!==J.COLOR_ATTACHMENT0){for(let B0=0,t0=L0.length;B0<t0;B0++)Z0[B0]=J.COLOR_ATTACHMENT0+B0;Z0.length=L0.length,$0=!0}}else if(Z0[0]!==J.BACK)Z0[0]=J.BACK,$0=!0;if($0)J.drawBuffers(Z0)}function l(f){if(N!==f)return J.useProgram(f),N=f,!0;return!1}let o={[100]:J.FUNC_ADD,[101]:J.FUNC_SUBTRACT,[102]:J.FUNC_REVERSE_SUBTRACT};o[103]=J.MIN,o[104]=J.MAX;let w={[200]:J.ZERO,[201]:J.ONE,[202]:J.SRC_COLOR,[204]:J.SRC_ALPHA,[210]:J.SRC_ALPHA_SATURATE,[208]:J.DST_COLOR,[206]:J.DST_ALPHA,[203]:J.ONE_MINUS_SRC_COLOR,[205]:J.ONE_MINUS_SRC_ALPHA,[209]:J.ONE_MINUS_DST_COLOR,[207]:J.ONE_MINUS_DST_ALPHA,[211]:J.CONSTANT_COLOR,[212]:J.ONE_MINUS_CONSTANT_COLOR,[213]:J.CONSTANT_ALPHA,[214]:J.ONE_MINUS_CONSTANT_ALPHA};function O0(f,F0,Z0,$0,L0,B0,t0,C8,b8,K8){if(f===0){if(R===!0)g(J.BLEND),R=!1;return}if(R===!1)j(J.BLEND),R=!0;if(f!==5){if(f!==D||K8!==z){if(F!==100||B!==100)J.blendEquation(J.FUNC_ADD),F=100,B=100;if(K8)switch(f){case 1:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.ONE,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",f);break}else switch(f){case 1:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",f);break}M=null,O=null,k=null,C=null,_.set(0,0,0),T=0,D=f,z=K8}return}if(L0=L0||F0,B0=B0||Z0,t0=t0||$0,F0!==F||L0!==B)J.blendEquationSeparate(o[F0],o[L0]),F=F0,B=L0;if(Z0!==M||$0!==O||B0!==k||t0!==C)J.blendFuncSeparate(w[Z0],w[$0],w[B0],w[t0]),M=Z0,O=$0,k=B0,C=t0;if(C8.equals(_)===!1||b8!==T)J.blendColor(C8.r,C8.g,C8.b,b8),_.copy(C8),T=b8;D=f,z=!1}function H0(f,F0){f.side===2?g(J.CULL_FACE):j(J.CULL_FACE);let Z0=f.side===1;if(F0)Z0=!Z0;C0(Z0),f.blending===1&&f.transparent===!1?O0(0):O0(f.blending,f.blendEquation,f.blendSrc,f.blendDst,f.blendEquationAlpha,f.blendSrcAlpha,f.blendDstAlpha,f.blendColor,f.blendAlpha,f.premultipliedAlpha),K.setFunc(f.depthFunc),K.setTest(f.depthTest),K.setMask(f.depthWrite),Y.setMask(f.colorWrite);let $0=f.stencilWrite;if(X.setTest($0),$0)X.setMask(f.stencilWriteMask),X.setFunc(f.stencilFunc,f.stencilRef,f.stencilFuncMask),X.setOp(f.stencilFail,f.stencilZFail,f.stencilZPass);A0(f.polygonOffset,f.polygonOffsetFactor,f.polygonOffsetUnits),f.alphaToCoverage===!0?j(J.SAMPLE_ALPHA_TO_COVERAGE):g(J.SAMPLE_ALPHA_TO_COVERAGE)}function C0(f){if(L!==f){if(f)J.frontFace(J.CW);else J.frontFace(J.CCW);L=f}}function U0(f){if(f!==0){if(j(J.CULL_FACE),f!==S)if(f===1)J.cullFace(J.BACK);else if(f===2)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else g(J.CULL_FACE);S=f}function m0(f){if(f!==y){if(s)J.lineWidth(f);y=f}}function A0(f,F0,Z0){if(f){if(j(J.POLYGON_OFFSET_FILL),p!==F0||u!==Z0)J.polygonOffset(F0,Z0),p=F0,u=Z0}else g(J.POLYGON_OFFSET_FILL)}function j0(f){if(f)j(J.SCISSOR_TEST);else g(J.SCISSOR_TEST)}function v(f){if(f===void 0)f=J.TEXTURE0+a-1;if(V0!==f)J.activeTexture(f),V0=f}function P(f,F0,Z0){if(Z0===void 0)if(V0===null)Z0=J.TEXTURE0+a-1;else Z0=V0;let $0=E0[Z0];if($0===void 0)$0={type:void 0,texture:void 0},E0[Z0]=$0;if($0.type!==f||$0.texture!==F0){if(V0!==Z0)J.activeTexture(Z0),V0=Z0;J.bindTexture(f,F0||K0[f]),$0.type=f,$0.texture=F0}}function m(){let f=E0[V0];if(f!==void 0&&f.type!==void 0)J.bindTexture(f.type,null),f.type=void 0,f.texture=void 0}function Q0(){try{J.compressedTexImage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function X0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function e(){try{J.texSubImage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function p0(){try{J.texSubImage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function M0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function P0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function c0(){try{J.texStorage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function D0(){try{J.texStorage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function I0(){try{J.texImage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function Z8(){try{J.texImage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function l0(f){if(J0.equals(f)===!1)J.scissor(f.x,f.y,f.z,f.w),J0.copy(f)}function T0(f){if(G0.equals(f)===!1)J.viewport(f.x,f.y,f.z,f.w),G0.copy(f)}function i0(f,F0){let Z0=q.get(F0);if(Z0===void 0)Z0=new WeakMap,q.set(F0,Z0);let $0=Z0.get(f);if($0===void 0)$0=J.getUniformBlockIndex(F0,f.name),Z0.set(f,$0)}function J8(f,F0){let $0=q.get(F0).get(f);if(H.get(F0)!==$0)J.uniformBlockBinding(F0,$0,f.__bindingPointIndex),H.set(F0,$0)}function _8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),K.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),G={},V0=null,E0={},V={},U=new WeakMap,E=[],N=null,R=!1,D=null,F=null,M=null,O=null,B=null,k=null,C=null,_=new z0(0,0,0),T=0,z=!1,L=null,S=null,y=null,p=null,u=null,J0.set(0,0,J.canvas.width,J.canvas.height),G0.set(0,0,J.canvas.width,J.canvas.height),Y.reset(),K.reset(),X.reset()}return{buffers:{color:Y,depth:K,stencil:X},enable:j,disable:g,bindFramebuffer:b,drawBuffers:Y0,useProgram:l,setBlending:O0,setMaterial:H0,setFlipSided:C0,setCullFace:U0,setLineWidth:m0,setPolygonOffset:A0,setScissorTest:j0,activeTexture:v,bindTexture:P,unbindTexture:m,compressedTexImage2D:Q0,compressedTexImage3D:X0,texImage2D:I0,texImage3D:Z8,updateUBOMapping:i0,uniformBlockBinding:J8,texStorage2D:c0,texStorage3D:D0,texSubImage2D:e,texSubImage3D:p0,compressedTexSubImage2D:M0,compressedTexSubImage3D:P0,scissor:l0,viewport:T0,reset:_8}}function K$(J,Z,Q,$){let W=EH($);switch(Q){case 1021:return J*Z;case 1024:return J*Z;case 1025:return J*Z*2;case 1028:return J*Z/W.components*W.byteLength;case 1029:return J*Z/W.components*W.byteLength;case 1030:return J*Z*2/W.components*W.byteLength;case 1031:return J*Z*2/W.components*W.byteLength;case 1022:return J*Z*3/W.components*W.byteLength;case 1023:return J*Z*4/W.components*W.byteLength;case 1033:return J*Z*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Z,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Z,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Z+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Z+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Z+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Z+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Z+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Z+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Z+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Z+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Z+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Z+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Z+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Z+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Z+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Z/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Z/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Z/4)*16}throw Error(`Unable to determine texture byte length for ${Q} format.`)}function EH(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${J}.`)}function DH(J,Z,Q,$,W,Y,K){let X=Z.has("WEBGL_multisampled_render_to_texture")?Z.get("WEBGL_multisampled_render_to_texture"):null,H=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new r,G=new WeakMap,V,U=new WeakMap,E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(v){}function N(v,P){return E?new OffscreenCanvas(v,P):n7("canvas")}function R(v,P,m){let Q0=1,X0=j0(v);if(X0.width>m||X0.height>m)Q0=m/Math.max(X0.width,X0.height);if(Q0<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let e=Math.floor(Q0*X0.width),p0=Math.floor(Q0*X0.height);if(V===void 0)V=N(e,p0);let M0=P?N(e,p0):V;return M0.width=e,M0.height=p0,M0.getContext("2d").drawImage(v,0,0,e,p0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X0.width+"x"+X0.height+") to ("+e+"x"+p0+")."),M0}else{if("data"in v)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X0.width+"x"+X0.height+").");return v}return v}function D(v){return v.generateMipmaps}function F(v){J.generateMipmap(v)}function M(v){if(v.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(v.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function O(v,P,m,Q0,X0=!1){if(v!==null){if(J[v]!==void 0)return J[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let e=P;if(P===J.RED){if(m===J.FLOAT)e=J.R32F;if(m===J.HALF_FLOAT)e=J.R16F;if(m===J.UNSIGNED_BYTE)e=J.R8}if(P===J.RED_INTEGER){if(m===J.UNSIGNED_BYTE)e=J.R8UI;if(m===J.UNSIGNED_SHORT)e=J.R16UI;if(m===J.UNSIGNED_INT)e=J.R32UI;if(m===J.BYTE)e=J.R8I;if(m===J.SHORT)e=J.R16I;if(m===J.INT)e=J.R32I}if(P===J.RG){if(m===J.FLOAT)e=J.RG32F;if(m===J.HALF_FLOAT)e=J.RG16F;if(m===J.UNSIGNED_BYTE)e=J.RG8}if(P===J.RG_INTEGER){if(m===J.UNSIGNED_BYTE)e=J.RG8UI;if(m===J.UNSIGNED_SHORT)e=J.RG16UI;if(m===J.UNSIGNED_INT)e=J.RG32UI;if(m===J.BYTE)e=J.RG8I;if(m===J.SHORT)e=J.RG16I;if(m===J.INT)e=J.RG32I}if(P===J.RGB_INTEGER){if(m===J.UNSIGNED_BYTE)e=J.RGB8UI;if(m===J.UNSIGNED_SHORT)e=J.RGB16UI;if(m===J.UNSIGNED_INT)e=J.RGB32UI;if(m===J.BYTE)e=J.RGB8I;if(m===J.SHORT)e=J.RGB16I;if(m===J.INT)e=J.RGB32I}if(P===J.RGBA_INTEGER){if(m===J.UNSIGNED_BYTE)e=J.RGBA8UI;if(m===J.UNSIGNED_SHORT)e=J.RGBA16UI;if(m===J.UNSIGNED_INT)e=J.RGBA32UI;if(m===J.BYTE)e=J.RGBA8I;if(m===J.SHORT)e=J.RGBA16I;if(m===J.INT)e=J.RGBA32I}if(P===J.RGB){if(m===J.UNSIGNED_INT_5_9_9_9_REV)e=J.RGB9_E5}if(P===J.RGBA){let p0=X0?"linear":Q8.getTransfer(Q0);if(m===J.FLOAT)e=J.RGBA32F;if(m===J.HALF_FLOAT)e=J.RGBA16F;if(m===J.UNSIGNED_BYTE)e=p0==="srgb"?J.SRGB8_ALPHA8:J.RGBA8;if(m===J.UNSIGNED_SHORT_4_4_4_4)e=J.RGBA4;if(m===J.UNSIGNED_SHORT_5_5_5_1)e=J.RGB5_A1}if(e===J.R16F||e===J.R32F||e===J.RG16F||e===J.RG32F||e===J.RGBA16F||e===J.RGBA32F)Z.get("EXT_color_buffer_float");return e}function B(v,P){let m;if(v){if(P===null||P===1014||P===1020)m=J.DEPTH24_STENCIL8;else if(P===1015)m=J.DEPTH32F_STENCIL8;else if(P===1012)m=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(P===null||P===1014||P===1020)m=J.DEPTH_COMPONENT24;else if(P===1015)m=J.DEPTH_COMPONENT32F;else if(P===1012)m=J.DEPTH_COMPONENT16;return m}function k(v,P){if(D(v)===!0||v.isFramebufferTexture&&v.minFilter!==1003&&v.minFilter!==1006)return Math.log2(Math.max(P.width,P.height))+1;else if(v.mipmaps!==void 0&&v.mipmaps.length>0)return v.mipmaps.length;else if(v.isCompressedTexture&&Array.isArray(v.image))return P.mipmaps.length;else return 1}function C(v){let P=v.target;if(P.removeEventListener("dispose",C),T(P),P.isVideoTexture)G.delete(P)}function _(v){let P=v.target;P.removeEventListener("dispose",_),L(P)}function T(v){let P=$.get(v);if(P.__webglInit===void 0)return;let m=v.source,Q0=U.get(m);if(Q0){let X0=Q0[P.__cacheKey];if(X0.usedTimes--,X0.usedTimes===0)z(v);if(Object.keys(Q0).length===0)U.delete(m)}$.remove(v)}function z(v){let P=$.get(v);J.deleteTexture(P.__webglTexture);let m=v.source,Q0=U.get(m);delete Q0[P.__cacheKey],K.memory.textures--}function L(v){let P=$.get(v);if(v.depthTexture)v.depthTexture.dispose(),$.remove(v.depthTexture);if(v.isWebGLCubeRenderTarget)for(let Q0=0;Q0<6;Q0++){if(Array.isArray(P.__webglFramebuffer[Q0]))for(let X0=0;X0<P.__webglFramebuffer[Q0].length;X0++)J.deleteFramebuffer(P.__webglFramebuffer[Q0][X0]);else J.deleteFramebuffer(P.__webglFramebuffer[Q0]);if(P.__webglDepthbuffer)J.deleteRenderbuffer(P.__webglDepthbuffer[Q0])}else{if(Array.isArray(P.__webglFramebuffer))for(let Q0=0;Q0<P.__webglFramebuffer.length;Q0++)J.deleteFramebuffer(P.__webglFramebuffer[Q0]);else J.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer)J.deleteRenderbuffer(P.__webglDepthbuffer);if(P.__webglMultisampledFramebuffer)J.deleteFramebuffer(P.__webglMultisampledFramebuffer);if(P.__webglColorRenderbuffer){for(let Q0=0;Q0<P.__webglColorRenderbuffer.length;Q0++)if(P.__webglColorRenderbuffer[Q0])J.deleteRenderbuffer(P.__webglColorRenderbuffer[Q0])}if(P.__webglDepthRenderbuffer)J.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let m=v.textures;for(let Q0=0,X0=m.length;Q0<X0;Q0++){let e=$.get(m[Q0]);if(e.__webglTexture)J.deleteTexture(e.__webglTexture),K.memory.textures--;$.remove(m[Q0])}$.remove(v)}let S=0;function y(){S=0}function p(){let v=S;if(v>=W.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+W.maxTextures);return S+=1,v}function u(v){let P=[];return P.push(v.wrapS),P.push(v.wrapT),P.push(v.wrapR||0),P.push(v.magFilter),P.push(v.minFilter),P.push(v.anisotropy),P.push(v.internalFormat),P.push(v.format),P.push(v.type),P.push(v.generateMipmaps),P.push(v.premultiplyAlpha),P.push(v.flipY),P.push(v.unpackAlignment),P.push(v.colorSpace),P.join()}function a(v,P){let m=$.get(v);if(v.isVideoTexture)m0(v);if(v.isRenderTargetTexture===!1&&v.version>0&&m.__version!==v.version){let Q0=v.image;if(Q0===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q0.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G0(m,v,P);return}}Q.bindTexture(J.TEXTURE_2D,m.__webglTexture,J.TEXTURE0+P)}function s(v,P){let m=$.get(v);if(v.version>0&&m.__version!==v.version){G0(m,v,P);return}Q.bindTexture(J.TEXTURE_2D_ARRAY,m.__webglTexture,J.TEXTURE0+P)}function t(v,P){let m=$.get(v);if(v.version>0&&m.__version!==v.version){G0(m,v,P);return}Q.bindTexture(J.TEXTURE_3D,m.__webglTexture,J.TEXTURE0+P)}function d(v,P){let m=$.get(v);if(v.version>0&&m.__version!==v.version){i(m,v,P);return}Q.bindTexture(J.TEXTURE_CUBE_MAP,m.__webglTexture,J.TEXTURE0+P)}let V0={[1000]:J.REPEAT,[1001]:J.CLAMP_TO_EDGE,[1002]:J.MIRRORED_REPEAT},E0={[1003]:J.NEAREST,[1004]:J.NEAREST_MIPMAP_NEAREST,[1005]:J.NEAREST_MIPMAP_LINEAR,[1006]:J.LINEAR,[1007]:J.LINEAR_MIPMAP_NEAREST,[1008]:J.LINEAR_MIPMAP_LINEAR},v0={[512]:J.NEVER,[519]:J.ALWAYS,[513]:J.LESS,[515]:J.LEQUAL,[514]:J.EQUAL,[518]:J.GEQUAL,[516]:J.GREATER,[517]:J.NOTEQUAL};function o0(v,P){if(P.type===1015&&Z.has("OES_texture_float_linear")===!1&&(P.magFilter===1006||P.magFilter===1007||P.magFilter===1005||P.magFilter===1008||P.minFilter===1006||P.minFilter===1007||P.minFilter===1005||P.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(v,J.TEXTURE_WRAP_S,V0[P.wrapS]),J.texParameteri(v,J.TEXTURE_WRAP_T,V0[P.wrapT]),v===J.TEXTURE_3D||v===J.TEXTURE_2D_ARRAY)J.texParameteri(v,J.TEXTURE_WRAP_R,V0[P.wrapR]);if(J.texParameteri(v,J.TEXTURE_MAG_FILTER,E0[P.magFilter]),J.texParameteri(v,J.TEXTURE_MIN_FILTER,E0[P.minFilter]),P.compareFunction)J.texParameteri(v,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(v,J.TEXTURE_COMPARE_FUNC,v0[P.compareFunction]);if(Z.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===1003)return;if(P.minFilter!==1005&&P.minFilter!==1008)return;if(P.type===1015&&Z.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||$.get(P).__currentAnisotropy){let m=Z.get("EXT_texture_filter_anisotropic");J.texParameterf(v,m.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,W.getMaxAnisotropy())),$.get(P).__currentAnisotropy=P.anisotropy}}}function J0(v,P){let m=!1;if(v.__webglInit===void 0)v.__webglInit=!0,P.addEventListener("dispose",C);let Q0=P.source,X0=U.get(Q0);if(X0===void 0)X0={},U.set(Q0,X0);let e=u(P);if(e!==v.__cacheKey){if(X0[e]===void 0)X0[e]={texture:J.createTexture(),usedTimes:0},K.memory.textures++,m=!0;X0[e].usedTimes++;let p0=X0[v.__cacheKey];if(p0!==void 0){if(X0[v.__cacheKey].usedTimes--,p0.usedTimes===0)z(P)}v.__cacheKey=e,v.__webglTexture=X0[e].texture}return m}function G0(v,P,m){let Q0=J.TEXTURE_2D;if(P.isDataArrayTexture||P.isCompressedArrayTexture)Q0=J.TEXTURE_2D_ARRAY;if(P.isData3DTexture)Q0=J.TEXTURE_3D;let X0=J0(v,P),e=P.source;Q.bindTexture(Q0,v.__webglTexture,J.TEXTURE0+m);let p0=$.get(e);if(e.version!==p0.__version||X0===!0){Q.activeTexture(J.TEXTURE0+m);let M0=Q8.getPrimaries(Q8.workingColorSpace),P0=P.colorSpace===""?null:Q8.getPrimaries(P.colorSpace),c0=P.colorSpace===""||M0===P0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,P.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,P.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,c0);let D0=R(P.image,!1,W.maxTextureSize);D0=A0(P,D0);let I0=Y.convert(P.format,P.colorSpace),Z8=Y.convert(P.type),l0=O(P.internalFormat,I0,Z8,P.colorSpace,P.isVideoTexture);o0(Q0,P);let T0,i0=P.mipmaps,J8=P.isVideoTexture!==!0,_8=p0.__version===void 0||X0===!0,f=e.dataReady,F0=k(P,D0);if(P.isDepthTexture){if(l0=B(P.format===1027,P.type),_8)if(J8)Q.texStorage2D(J.TEXTURE_2D,1,l0,D0.width,D0.height);else Q.texImage2D(J.TEXTURE_2D,0,l0,D0.width,D0.height,0,I0,Z8,null)}else if(P.isDataTexture)if(i0.length>0){if(J8&&_8)Q.texStorage2D(J.TEXTURE_2D,F0,l0,i0[0].width,i0[0].height);for(let Z0=0,$0=i0.length;Z0<$0;Z0++)if(T0=i0[Z0],J8){if(f)Q.texSubImage2D(J.TEXTURE_2D,Z0,0,0,T0.width,T0.height,I0,Z8,T0.data)}else Q.texImage2D(J.TEXTURE_2D,Z0,l0,T0.width,T0.height,0,I0,Z8,T0.data);P.generateMipmaps=!1}else if(J8){if(_8)Q.texStorage2D(J.TEXTURE_2D,F0,l0,D0.width,D0.height);if(f)Q.texSubImage2D(J.TEXTURE_2D,0,0,0,D0.width,D0.height,I0,Z8,D0.data)}else Q.texImage2D(J.TEXTURE_2D,0,l0,D0.width,D0.height,0,I0,Z8,D0.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){if(J8&&_8)Q.texStorage3D(J.TEXTURE_2D_ARRAY,F0,l0,i0[0].width,i0[0].height,D0.depth);for(let Z0=0,$0=i0.length;Z0<$0;Z0++)if(T0=i0[Z0],P.format!==1023)if(I0!==null)if(J8){if(f)if(P.layerUpdates.size>0){let L0=K$(T0.width,T0.height,P.format,P.type);for(let B0 of P.layerUpdates){let t0=T0.data.subarray(B0*L0/T0.data.BYTES_PER_ELEMENT,(B0+1)*L0/T0.data.BYTES_PER_ELEMENT);Q.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Z0,0,0,B0,T0.width,T0.height,1,I0,t0)}P.clearLayerUpdates()}else Q.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Z0,0,0,0,T0.width,T0.height,D0.depth,I0,T0.data)}else Q.compressedTexImage3D(J.TEXTURE_2D_ARRAY,Z0,l0,T0.width,T0.height,D0.depth,0,T0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(J8){if(f)Q.texSubImage3D(J.TEXTURE_2D_ARRAY,Z0,0,0,0,T0.width,T0.height,D0.depth,I0,Z8,T0.data)}else Q.texImage3D(J.TEXTURE_2D_ARRAY,Z0,l0,T0.width,T0.height,D0.depth,0,I0,Z8,T0.data)}else{if(J8&&_8)Q.texStorage2D(J.TEXTURE_2D,F0,l0,i0[0].width,i0[0].height);for(let Z0=0,$0=i0.length;Z0<$0;Z0++)if(T0=i0[Z0],P.format!==1023)if(I0!==null)if(J8){if(f)Q.compressedTexSubImage2D(J.TEXTURE_2D,Z0,0,0,T0.width,T0.height,I0,T0.data)}else Q.compressedTexImage2D(J.TEXTURE_2D,Z0,l0,T0.width,T0.height,0,T0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(J8){if(f)Q.texSubImage2D(J.TEXTURE_2D,Z0,0,0,T0.width,T0.height,I0,Z8,T0.data)}else Q.texImage2D(J.TEXTURE_2D,Z0,l0,T0.width,T0.height,0,I0,Z8,T0.data)}else if(P.isDataArrayTexture)if(J8){if(_8)Q.texStorage3D(J.TEXTURE_2D_ARRAY,F0,l0,D0.width,D0.height,D0.depth);if(f)if(P.layerUpdates.size>0){let Z0=K$(D0.width,D0.height,P.format,P.type);for(let $0 of P.layerUpdates){let L0=D0.data.subarray($0*Z0/D0.data.BYTES_PER_ELEMENT,($0+1)*Z0/D0.data.BYTES_PER_ELEMENT);Q.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,$0,D0.width,D0.height,1,I0,Z8,L0)}P.clearLayerUpdates()}else Q.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,D0.width,D0.height,D0.depth,I0,Z8,D0.data)}else Q.texImage3D(J.TEXTURE_2D_ARRAY,0,l0,D0.width,D0.height,D0.depth,0,I0,Z8,D0.data);else if(P.isData3DTexture)if(J8){if(_8)Q.texStorage3D(J.TEXTURE_3D,F0,l0,D0.width,D0.height,D0.depth);if(f)Q.texSubImage3D(J.TEXTURE_3D,0,0,0,0,D0.width,D0.height,D0.depth,I0,Z8,D0.data)}else Q.texImage3D(J.TEXTURE_3D,0,l0,D0.width,D0.height,D0.depth,0,I0,Z8,D0.data);else if(P.isFramebufferTexture){if(_8)if(J8)Q.texStorage2D(J.TEXTURE_2D,F0,l0,D0.width,D0.height);else{let{width:Z0,height:$0}=D0;for(let L0=0;L0<F0;L0++)Q.texImage2D(J.TEXTURE_2D,L0,l0,Z0,$0,0,I0,Z8,null),Z0>>=1,$0>>=1}}else if(i0.length>0){if(J8&&_8){let Z0=j0(i0[0]);Q.texStorage2D(J.TEXTURE_2D,F0,l0,Z0.width,Z0.height)}for(let Z0=0,$0=i0.length;Z0<$0;Z0++)if(T0=i0[Z0],J8){if(f)Q.texSubImage2D(J.TEXTURE_2D,Z0,0,0,I0,Z8,T0)}else Q.texImage2D(J.TEXTURE_2D,Z0,l0,I0,Z8,T0);P.generateMipmaps=!1}else if(J8){if(_8){let Z0=j0(D0);Q.texStorage2D(J.TEXTURE_2D,F0,l0,Z0.width,Z0.height)}if(f)Q.texSubImage2D(J.TEXTURE_2D,0,0,0,I0,Z8,D0)}else Q.texImage2D(J.TEXTURE_2D,0,l0,I0,Z8,D0);if(D(P))F(Q0);if(p0.__version=e.version,P.onUpdate)P.onUpdate(P)}v.__version=P.version}function i(v,P,m){if(P.image.length!==6)return;let Q0=J0(v,P),X0=P.source;Q.bindTexture(J.TEXTURE_CUBE_MAP,v.__webglTexture,J.TEXTURE0+m);let e=$.get(X0);if(X0.version!==e.__version||Q0===!0){Q.activeTexture(J.TEXTURE0+m);let p0=Q8.getPrimaries(Q8.workingColorSpace),M0=P.colorSpace===""?null:Q8.getPrimaries(P.colorSpace),P0=P.colorSpace===""||p0===M0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,P.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,P.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,P0);let c0=P.isCompressedTexture||P.image[0].isCompressedTexture,D0=P.image[0]&&P.image[0].isDataTexture,I0=[];for(let $0=0;$0<6;$0++){if(!c0&&!D0)I0[$0]=R(P.image[$0],!0,W.maxCubemapSize);else I0[$0]=D0?P.image[$0].image:P.image[$0];I0[$0]=A0(P,I0[$0])}let Z8=I0[0],l0=Y.convert(P.format,P.colorSpace),T0=Y.convert(P.type),i0=O(P.internalFormat,l0,T0,P.colorSpace),J8=P.isVideoTexture!==!0,_8=e.__version===void 0||Q0===!0,f=X0.dataReady,F0=k(P,Z8);o0(J.TEXTURE_CUBE_MAP,P);let Z0;if(c0){if(J8&&_8)Q.texStorage2D(J.TEXTURE_CUBE_MAP,F0,i0,Z8.width,Z8.height);for(let $0=0;$0<6;$0++){Z0=I0[$0].mipmaps;for(let L0=0;L0<Z0.length;L0++){let B0=Z0[L0];if(P.format!==1023)if(l0!==null)if(J8){if(f)Q.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,L0,0,0,B0.width,B0.height,l0,B0.data)}else Q.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,L0,i0,B0.width,B0.height,0,B0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(J8){if(f)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,L0,0,0,B0.width,B0.height,l0,T0,B0.data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,L0,i0,B0.width,B0.height,0,l0,T0,B0.data)}}}else{if(Z0=P.mipmaps,J8&&_8){if(Z0.length>0)F0++;let $0=j0(I0[0]);Q.texStorage2D(J.TEXTURE_CUBE_MAP,F0,i0,$0.width,$0.height)}for(let $0=0;$0<6;$0++)if(D0){if(J8){if(f)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,0,0,0,I0[$0].width,I0[$0].height,l0,T0,I0[$0].data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,0,i0,I0[$0].width,I0[$0].height,0,l0,T0,I0[$0].data);for(let L0=0;L0<Z0.length;L0++){let t0=Z0[L0].image[$0].image;if(J8){if(f)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,L0+1,0,0,t0.width,t0.height,l0,T0,t0.data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,L0+1,i0,t0.width,t0.height,0,l0,T0,t0.data)}}else{if(J8){if(f)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,0,0,0,l0,T0,I0[$0])}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,0,i0,l0,T0,I0[$0]);for(let L0=0;L0<Z0.length;L0++){let B0=Z0[L0];if(J8){if(f)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,L0+1,0,0,l0,T0,B0.image[$0])}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,L0+1,i0,l0,T0,B0.image[$0])}}}if(D(P))F(J.TEXTURE_CUBE_MAP);if(e.__version=X0.version,P.onUpdate)P.onUpdate(P)}v.__version=P.version}function K0(v,P,m,Q0,X0,e){let p0=Y.convert(m.format,m.colorSpace),M0=Y.convert(m.type),P0=O(m.internalFormat,p0,M0,m.colorSpace),c0=$.get(P),D0=$.get(m);if(D0.__renderTarget=P,!c0.__hasExternalTextures){let I0=Math.max(1,P.width>>e),Z8=Math.max(1,P.height>>e);if(X0===J.TEXTURE_3D||X0===J.TEXTURE_2D_ARRAY)Q.texImage3D(X0,e,P0,I0,Z8,P.depth,0,p0,M0,null);else Q.texImage2D(X0,e,P0,I0,Z8,0,p0,M0,null)}if(Q.bindFramebuffer(J.FRAMEBUFFER,v),U0(P))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Q0,X0,D0.__webglTexture,0,C0(P));else if(X0===J.TEXTURE_2D||X0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&X0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Q0,X0,D0.__webglTexture,e);Q.bindFramebuffer(J.FRAMEBUFFER,null)}function j(v,P,m){if(J.bindRenderbuffer(J.RENDERBUFFER,v),P.depthBuffer){let Q0=P.depthTexture,X0=Q0&&Q0.isDepthTexture?Q0.type:null,e=B(P.stencilBuffer,X0),p0=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,M0=C0(P);if(U0(P))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,M0,e,P.width,P.height);else if(m)J.renderbufferStorageMultisample(J.RENDERBUFFER,M0,e,P.width,P.height);else J.renderbufferStorage(J.RENDERBUFFER,e,P.width,P.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,p0,J.RENDERBUFFER,v)}else{let Q0=P.textures;for(let X0=0;X0<Q0.length;X0++){let e=Q0[X0],p0=Y.convert(e.format,e.colorSpace),M0=Y.convert(e.type),P0=O(e.internalFormat,p0,M0,e.colorSpace),c0=C0(P);if(m&&U0(P)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,c0,P0,P.width,P.height);else if(U0(P))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,c0,P0,P.width,P.height);else J.renderbufferStorage(J.RENDERBUFFER,P0,P.width,P.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function g(v,P){if(P&&P.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Q.bindFramebuffer(J.FRAMEBUFFER,v),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q0=$.get(P.depthTexture);if(Q0.__renderTarget=P,!Q0.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0;a(P.depthTexture,0);let X0=Q0.__webglTexture,e=C0(P);if(P.depthTexture.format===1026)if(U0(P))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,X0,0,e);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,X0,0);else if(P.depthTexture.format===1027)if(U0(P))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,X0,0,e);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,X0,0);else throw Error("Unknown depthTexture format")}function b(v){let P=$.get(v),m=v.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==v.depthTexture){let Q0=v.depthTexture;if(P.__depthDisposeCallback)P.__depthDisposeCallback();if(Q0){let X0=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,Q0.removeEventListener("dispose",X0)};Q0.addEventListener("dispose",X0),P.__depthDisposeCallback=X0}P.__boundDepthTexture=Q0}if(v.depthTexture&&!P.__autoAllocateDepthBuffer){if(m)throw Error("target.depthTexture not supported in Cube render targets");g(P.__webglFramebuffer,v)}else if(m){P.__webglDepthbuffer=[];for(let Q0=0;Q0<6;Q0++)if(Q.bindFramebuffer(J.FRAMEBUFFER,P.__webglFramebuffer[Q0]),P.__webglDepthbuffer[Q0]===void 0)P.__webglDepthbuffer[Q0]=J.createRenderbuffer(),j(P.__webglDepthbuffer[Q0],v,!1);else{let X0=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,e=P.__webglDepthbuffer[Q0];J.bindRenderbuffer(J.RENDERBUFFER,e),J.framebufferRenderbuffer(J.FRAMEBUFFER,X0,J.RENDERBUFFER,e)}}else if(Q.bindFramebuffer(J.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=J.createRenderbuffer(),j(P.__webglDepthbuffer,v,!1);else{let Q0=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=P.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,X0),J.framebufferRenderbuffer(J.FRAMEBUFFER,Q0,J.RENDERBUFFER,X0)}Q.bindFramebuffer(J.FRAMEBUFFER,null)}function Y0(v,P,m){let Q0=$.get(v);if(P!==void 0)K0(Q0.__webglFramebuffer,v,v.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(m!==void 0)b(v)}function l(v){let P=v.texture,m=$.get(v),Q0=$.get(P);v.addEventListener("dispose",_);let X0=v.textures,e=v.isWebGLCubeRenderTarget===!0,p0=X0.length>1;if(!p0){if(Q0.__webglTexture===void 0)Q0.__webglTexture=J.createTexture();Q0.__version=P.version,K.memory.textures++}if(e){m.__webglFramebuffer=[];for(let M0=0;M0<6;M0++)if(P.mipmaps&&P.mipmaps.length>0){m.__webglFramebuffer[M0]=[];for(let P0=0;P0<P.mipmaps.length;P0++)m.__webglFramebuffer[M0][P0]=J.createFramebuffer()}else m.__webglFramebuffer[M0]=J.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){m.__webglFramebuffer=[];for(let M0=0;M0<P.mipmaps.length;M0++)m.__webglFramebuffer[M0]=J.createFramebuffer()}else m.__webglFramebuffer=J.createFramebuffer();if(p0)for(let M0=0,P0=X0.length;M0<P0;M0++){let c0=$.get(X0[M0]);if(c0.__webglTexture===void 0)c0.__webglTexture=J.createTexture(),K.memory.textures++}if(v.samples>0&&U0(v)===!1){m.__webglMultisampledFramebuffer=J.createFramebuffer(),m.__webglColorRenderbuffer=[],Q.bindFramebuffer(J.FRAMEBUFFER,m.__webglMultisampledFramebuffer);for(let M0=0;M0<X0.length;M0++){let P0=X0[M0];m.__webglColorRenderbuffer[M0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,m.__webglColorRenderbuffer[M0]);let c0=Y.convert(P0.format,P0.colorSpace),D0=Y.convert(P0.type),I0=O(P0.internalFormat,c0,D0,P0.colorSpace,v.isXRRenderTarget===!0),Z8=C0(v);J.renderbufferStorageMultisample(J.RENDERBUFFER,Z8,I0,v.width,v.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+M0,J.RENDERBUFFER,m.__webglColorRenderbuffer[M0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),v.depthBuffer)m.__webglDepthRenderbuffer=J.createRenderbuffer(),j(m.__webglDepthRenderbuffer,v,!0);Q.bindFramebuffer(J.FRAMEBUFFER,null)}}if(e){Q.bindTexture(J.TEXTURE_CUBE_MAP,Q0.__webglTexture),o0(J.TEXTURE_CUBE_MAP,P);for(let M0=0;M0<6;M0++)if(P.mipmaps&&P.mipmaps.length>0)for(let P0=0;P0<P.mipmaps.length;P0++)K0(m.__webglFramebuffer[M0][P0],v,P,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,P0);else K0(m.__webglFramebuffer[M0],v,P,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0);if(D(P))F(J.TEXTURE_CUBE_MAP);Q.unbindTexture()}else if(p0){for(let M0=0,P0=X0.length;M0<P0;M0++){let c0=X0[M0],D0=$.get(c0);if(Q.bindTexture(J.TEXTURE_2D,D0.__webglTexture),o0(J.TEXTURE_2D,c0),K0(m.__webglFramebuffer,v,c0,J.COLOR_ATTACHMENT0+M0,J.TEXTURE_2D,0),D(c0))F(J.TEXTURE_2D)}Q.unbindTexture()}else{let M0=J.TEXTURE_2D;if(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)M0=v.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Q.bindTexture(M0,Q0.__webglTexture),o0(M0,P),P.mipmaps&&P.mipmaps.length>0)for(let P0=0;P0<P.mipmaps.length;P0++)K0(m.__webglFramebuffer[P0],v,P,J.COLOR_ATTACHMENT0,M0,P0);else K0(m.__webglFramebuffer,v,P,J.COLOR_ATTACHMENT0,M0,0);if(D(P))F(M0);Q.unbindTexture()}if(v.depthBuffer)b(v)}function o(v){let P=v.textures;for(let m=0,Q0=P.length;m<Q0;m++){let X0=P[m];if(D(X0)){let e=M(v),p0=$.get(X0).__webglTexture;Q.bindTexture(e,p0),F(e),Q.unbindTexture()}}}let w=[],O0=[];function H0(v){if(v.samples>0){if(U0(v)===!1){let{textures:P,width:m,height:Q0}=v,X0=J.COLOR_BUFFER_BIT,e=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,p0=$.get(v),M0=P.length>1;if(M0)for(let P0=0;P0<P.length;P0++)Q.bindFramebuffer(J.FRAMEBUFFER,p0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+P0,J.RENDERBUFFER,null),Q.bindFramebuffer(J.FRAMEBUFFER,p0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+P0,J.TEXTURE_2D,null,0);Q.bindFramebuffer(J.READ_FRAMEBUFFER,p0.__webglMultisampledFramebuffer),Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,p0.__webglFramebuffer);for(let P0=0;P0<P.length;P0++){if(v.resolveDepthBuffer){if(v.depthBuffer)X0|=J.DEPTH_BUFFER_BIT;if(v.stencilBuffer&&v.resolveStencilBuffer)X0|=J.STENCIL_BUFFER_BIT}if(M0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,p0.__webglColorRenderbuffer[P0]);let c0=$.get(P[P0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,c0,0)}if(J.blitFramebuffer(0,0,m,Q0,0,0,m,Q0,X0,J.NEAREST),H===!0){if(w.length=0,O0.length=0,w.push(J.COLOR_ATTACHMENT0+P0),v.depthBuffer&&v.resolveDepthBuffer===!1)w.push(e),O0.push(e),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,O0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,w)}}if(Q.bindFramebuffer(J.READ_FRAMEBUFFER,null),Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),M0)for(let P0=0;P0<P.length;P0++){Q.bindFramebuffer(J.FRAMEBUFFER,p0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+P0,J.RENDERBUFFER,p0.__webglColorRenderbuffer[P0]);let c0=$.get(P[P0]).__webglTexture;Q.bindFramebuffer(J.FRAMEBUFFER,p0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+P0,J.TEXTURE_2D,c0,0)}Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,p0.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&H){let P=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[P])}}}function C0(v){return Math.min(W.maxSamples,v.samples)}function U0(v){let P=$.get(v);return v.samples>0&&Z.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function m0(v){let P=K.render.frame;if(G.get(v)!==P)G.set(v,P),v.update()}function A0(v,P){let{colorSpace:m,format:Q0,type:X0}=v;if(v.isCompressedTexture===!0||v.isVideoTexture===!0)return P;if(m!=="srgb-linear"&&m!=="")if(Q8.getTransfer(m)==="srgb"){if(Q0!==1023||X0!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",m);return P}function j0(v){if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement)q.width=v.naturalWidth||v.width,q.height=v.naturalHeight||v.height;else if(typeof VideoFrame<"u"&&v instanceof VideoFrame)q.width=v.displayWidth,q.height=v.displayHeight;else q.width=v.width,q.height=v.height;return q}this.allocateTextureUnit=p,this.resetTextureUnits=y,this.setTexture2D=a,this.setTexture2DArray=s,this.setTexture3D=t,this.setTextureCube=d,this.rebindTextures=Y0,this.setupRenderTarget=l,this.updateRenderTargetMipmap=o,this.updateMultisampleRenderTarget=H0,this.setupDepthRenderbuffer=b,this.setupFrameBufferTexture=K0,this.useMultisampledRTT=U0}function NH(J,Z){function Q($,W=""){let Y,K=Q8.getTransfer(W);if($===1009)return J.UNSIGNED_BYTE;if($===1017)return J.UNSIGNED_SHORT_4_4_4_4;if($===1018)return J.UNSIGNED_SHORT_5_5_5_1;if($===35902)return J.UNSIGNED_INT_5_9_9_9_REV;if($===1010)return J.BYTE;if($===1011)return J.SHORT;if($===1012)return J.UNSIGNED_SHORT;if($===1013)return J.INT;if($===1014)return J.UNSIGNED_INT;if($===1015)return J.FLOAT;if($===1016)return J.HALF_FLOAT;if($===1021)return J.ALPHA;if($===1022)return J.RGB;if($===1023)return J.RGBA;if($===1024)return J.LUMINANCE;if($===1025)return J.LUMINANCE_ALPHA;if($===1026)return J.DEPTH_COMPONENT;if($===1027)return J.DEPTH_STENCIL;if($===1028)return J.RED;if($===1029)return J.RED_INTEGER;if($===1030)return J.RG;if($===1031)return J.RG_INTEGER;if($===1033)return J.RGBA_INTEGER;if($===33776||$===33777||$===33778||$===33779)if(K==="srgb")if(Y=Z.get("WEBGL_compressed_texture_s3tc_srgb"),Y!==null){if($===33776)return Y.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===33777)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===33778)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===33779)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Y=Z.get("WEBGL_compressed_texture_s3tc"),Y!==null){if($===33776)return Y.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===33777)return Y.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===33778)return Y.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===33779)return Y.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===35840||$===35841||$===35842||$===35843)if(Y=Z.get("WEBGL_compressed_texture_pvrtc"),Y!==null){if($===35840)return Y.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===35841)return Y.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===35842)return Y.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===35843)return Y.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===36196||$===37492||$===37496)if(Y=Z.get("WEBGL_compressed_texture_etc"),Y!==null){if($===36196||$===37492)return K==="srgb"?Y.COMPRESSED_SRGB8_ETC2:Y.COMPRESSED_RGB8_ETC2;if($===37496)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Y.COMPRESSED_RGBA8_ETC2_EAC}else return null;if($===37808||$===37809||$===37810||$===37811||$===37812||$===37813||$===37814||$===37815||$===37816||$===37817||$===37818||$===37819||$===37820||$===37821)if(Y=Z.get("WEBGL_compressed_texture_astc"),Y!==null){if($===37808)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Y.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===37809)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Y.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===37810)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Y.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===37811)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Y.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===37812)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Y.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===37813)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Y.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===37814)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Y.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===37815)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Y.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===37816)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Y.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===37817)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Y.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===37818)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Y.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===37819)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Y.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===37820)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Y.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===37821)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Y.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===36492||$===36494||$===36495)if(Y=Z.get("EXT_texture_compression_bptc"),Y!==null){if($===36492)return K==="srgb"?Y.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Y.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===36494)return Y.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===36495)return Y.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===36283||$===36284||$===36285||$===36286)if(Y=Z.get("EXT_texture_compression_rgtc"),Y!==null){if($===36492)return Y.COMPRESSED_RED_RGTC1_EXT;if($===36284)return Y.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===36285)return Y.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===36286)return Y.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if($===1020)return J.UNSIGNED_INT_24_8;return J[$]!==void 0?J[$]:null}return{convert:Q}}class QW extends s8{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}class f0 extends M8{constructor(){super();this.isGroup=!0,this.type="Group"}}var OH={type:"move"};class c7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new f0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new f0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new f0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Z=this._hand;if(Z)for(let Q of J.hand.values())this._getHandJoint(Z,Q)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Z,Q){let $=null,W=null,Y=null,K=this._targetRay,X=this._grip,H=this._hand;if(J&&Z.session.visibilityState!=="visible-blurred"){if(H&&J.hand){Y=!0;for(let N of J.hand.values()){let R=Z.getJointPose(N,Q),D=this._getHandJoint(H,N);if(R!==null)D.matrix.fromArray(R.transform.matrix),D.matrix.decompose(D.position,D.rotation,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=R.radius;D.visible=R!==null}let q=H.joints["index-finger-tip"],G=H.joints["thumb-tip"],V=q.position.distanceTo(G.position),U=0.02,E=0.005;if(H.inputState.pinching&&V>U+E)H.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!H.inputState.pinching&&V<=U-E)H.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(W=Z.getPose(J.gripSpace,Q),W!==null){if(X.matrix.fromArray(W.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,W.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(W.linearVelocity);else X.hasLinearVelocity=!1;if(W.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(W.angularVelocity);else X.hasAngularVelocity=!1}}if(K!==null){if($=Z.getPose(J.targetRaySpace,Q),$===null&&W!==null)$=W;if($!==null){if(K.matrix.fromArray($.transform.matrix),K.matrix.decompose(K.position,K.rotation,K.scale),K.matrixWorldNeedsUpdate=!0,$.linearVelocity)K.hasLinearVelocity=!0,K.linearVelocity.copy($.linearVelocity);else K.hasLinearVelocity=!1;if($.angularVelocity)K.hasAngularVelocity=!0,K.angularVelocity.copy($.angularVelocity);else K.hasAngularVelocity=!1;this.dispatchEvent(OH)}}}if(K!==null)K.visible=$!==null;if(X!==null)X.visible=W!==null;if(H!==null)H.visible=Y!==null;return this}_getHandJoint(J,Z){if(J.joints[Z.jointName]===void 0){let Q=new f0;Q.matrixAutoUpdate=!1,Q.visible=!1,J.joints[Z.jointName]=Q,J.add(Q)}return J.joints[Z.jointName]}}var RH=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MH=`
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

}`;class $W{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Z,Q){if(this.texture===null){let $=new m8,W=J.properties.get($);if(W.__webglTexture=Z.texture,Z.depthNear!=Q.depthNear||Z.depthFar!=Q.depthFar)this.depthNear=Z.depthNear,this.depthFar=Z.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Z=J.cameras[0].viewport,Q=new P8({vertexShader:RH,fragmentShader:MH,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Z.z},depthHeight:{value:Z.w}}});this.mesh=new W0(new G5(20,20),Q)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class WW extends C6{constructor(J,Z){super();let Q=this,$=null,W=1,Y=null,K="local-floor",X=1,H=null,q=null,G=null,V=null,U=null,E=null,N=new $W,R=Z.getContextAttributes(),D=null,F=null,M=[],O=[],B=new r,k=null,C=new s8;C.viewport=new F8;let _=new s8;_.viewport=new F8;let T=[C,_],z=new QW,L=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J0){let G0=M[J0];if(G0===void 0)G0=new c7,M[J0]=G0;return G0.getTargetRaySpace()},this.getControllerGrip=function(J0){let G0=M[J0];if(G0===void 0)G0=new c7,M[J0]=G0;return G0.getGripSpace()},this.getHand=function(J0){let G0=M[J0];if(G0===void 0)G0=new c7,M[J0]=G0;return G0.getHandSpace()};function y(J0){let G0=O.indexOf(J0.inputSource);if(G0===-1)return;let i=M[G0];if(i!==void 0)i.update(J0.inputSource,J0.frame,H||Y),i.dispatchEvent({type:J0.type,data:J0.inputSource})}function p(){$.removeEventListener("select",y),$.removeEventListener("selectstart",y),$.removeEventListener("selectend",y),$.removeEventListener("squeeze",y),$.removeEventListener("squeezestart",y),$.removeEventListener("squeezeend",y),$.removeEventListener("end",p),$.removeEventListener("inputsourceschange",u);for(let J0=0;J0<M.length;J0++){let G0=O[J0];if(G0===null)continue;O[J0]=null,M[J0].disconnect(G0)}L=null,S=null,N.reset(),J.setRenderTarget(D),U=null,V=null,G=null,$=null,F=null,o0.stop(),Q.isPresenting=!1,J.setPixelRatio(k),J.setSize(B.width,B.height,!1),Q.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J0){if(W=J0,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J0){if(K=J0,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return H||Y},this.setReferenceSpace=function(J0){H=J0},this.getBaseLayer=function(){return V!==null?V:U},this.getBinding=function(){return G},this.getFrame=function(){return E},this.getSession=function(){return $},this.setSession=async function(J0){if($=J0,$!==null){if(D=J.getRenderTarget(),$.addEventListener("select",y),$.addEventListener("selectstart",y),$.addEventListener("selectend",y),$.addEventListener("squeeze",y),$.addEventListener("squeezestart",y),$.addEventListener("squeezeend",y),$.addEventListener("end",p),$.addEventListener("inputsourceschange",u),R.xrCompatible!==!0)await Z.makeXRCompatible();if(k=J.getPixelRatio(),J.getSize(B),$.renderState.layers===void 0){let G0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:W};U=new XRWebGLLayer($,Z,G0),$.updateRenderState({baseLayer:U}),J.setPixelRatio(1),J.setSize(U.framebufferWidth,U.framebufferHeight,!1),F=new l8(U.framebufferWidth,U.framebufferHeight,{format:1023,type:1009,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil})}else{let G0=null,i=null,K0=null;if(R.depth)K0=R.stencil?Z.DEPTH24_STENCIL8:Z.DEPTH_COMPONENT24,G0=R.stencil?1027:1026,i=R.stencil?1020:1014;let j={colorFormat:Z.RGBA8,depthFormat:K0,scaleFactor:W};G=new XRWebGLBinding($,Z),V=G.createProjectionLayer(j),$.updateRenderState({layers:[V]}),J.setPixelRatio(1),J.setSize(V.textureWidth,V.textureHeight,!1),F=new l8(V.textureWidth,V.textureHeight,{format:1023,type:1009,depthTexture:new _Z(V.textureWidth,V.textureHeight,i,void 0,void 0,void 0,void 0,void 0,void 0,G0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:V.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(X),H=null,Y=await $.requestReferenceSpace(K),o0.setContext($),o0.start(),Q.isPresenting=!0,Q.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if($!==null)return $.environmentBlendMode},this.getDepthTexture=function(){return N.getDepthTexture()};function u(J0){for(let G0=0;G0<J0.removed.length;G0++){let i=J0.removed[G0],K0=O.indexOf(i);if(K0>=0)O[K0]=null,M[K0].disconnect(i)}for(let G0=0;G0<J0.added.length;G0++){let i=J0.added[G0],K0=O.indexOf(i);if(K0===-1){for(let g=0;g<M.length;g++)if(g>=O.length){O.push(i),K0=g;break}else if(O[g]===null){O[g]=i,K0=g;break}if(K0===-1)break}let j=M[K0];if(j)j.connect(i)}}let a=new I,s=new I;function t(J0,G0,i){a.setFromMatrixPosition(G0.matrixWorld),s.setFromMatrixPosition(i.matrixWorld);let K0=a.distanceTo(s),j=G0.projectionMatrix.elements,g=i.projectionMatrix.elements,b=j[14]/(j[10]-1),Y0=j[14]/(j[10]+1),l=(j[9]+1)/j[5],o=(j[9]-1)/j[5],w=(j[8]-1)/j[0],O0=(g[8]+1)/g[0],H0=b*w,C0=b*O0,U0=K0/(-w+O0),m0=U0*-w;if(G0.matrixWorld.decompose(J0.position,J0.quaternion,J0.scale),J0.translateX(m0),J0.translateZ(U0),J0.matrixWorld.compose(J0.position,J0.quaternion,J0.scale),J0.matrixWorldInverse.copy(J0.matrixWorld).invert(),j[10]===-1)J0.projectionMatrix.copy(G0.projectionMatrix),J0.projectionMatrixInverse.copy(G0.projectionMatrixInverse);else{let A0=b+U0,j0=Y0+U0,v=H0-m0,P=C0+(K0-m0),m=l*Y0/j0*A0,Q0=o*Y0/j0*A0;J0.projectionMatrix.makePerspective(v,P,m,Q0,A0,j0),J0.projectionMatrixInverse.copy(J0.projectionMatrix).invert()}}function d(J0,G0){if(G0===null)J0.matrixWorld.copy(J0.matrix);else J0.matrixWorld.multiplyMatrices(G0.matrixWorld,J0.matrix);J0.matrixWorldInverse.copy(J0.matrixWorld).invert()}this.updateCamera=function(J0){if($===null)return;let{near:G0,far:i}=J0;if(N.texture!==null){if(N.depthNear>0)G0=N.depthNear;if(N.depthFar>0)i=N.depthFar}if(z.near=_.near=C.near=G0,z.far=_.far=C.far=i,L!==z.near||S!==z.far)$.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,S=z.far;C.layers.mask=J0.layers.mask|2,_.layers.mask=J0.layers.mask|4,z.layers.mask=C.layers.mask|_.layers.mask;let K0=J0.parent,j=z.cameras;d(z,K0);for(let g=0;g<j.length;g++)d(j[g],K0);if(j.length===2)t(z,C,_);else z.projectionMatrix.copy(C.projectionMatrix);V0(J0,z,K0)};function V0(J0,G0,i){if(i===null)J0.matrix.copy(G0.matrixWorld);else J0.matrix.copy(i.matrixWorld),J0.matrix.invert(),J0.matrix.multiply(G0.matrixWorld);if(J0.matrix.decompose(J0.position,J0.quaternion,J0.scale),J0.updateMatrixWorld(!0),J0.projectionMatrix.copy(G0.projectionMatrix),J0.projectionMatrixInverse.copy(G0.projectionMatrixInverse),J0.isPerspectiveCamera)J0.fov=b9*2*Math.atan(1/J0.projectionMatrix.elements[5]),J0.zoom=1}this.getCamera=function(){return z},this.getFoveation=function(){if(V===null&&U===null)return;return X},this.setFoveation=function(J0){if(X=J0,V!==null)V.fixedFoveation=J0;if(U!==null&&U.fixedFoveation!==void 0)U.fixedFoveation=J0},this.hasDepthSensing=function(){return N.texture!==null},this.getDepthSensingMesh=function(){return N.getMesh(z)};let E0=null;function v0(J0,G0){if(q=G0.getViewerPose(H||Y),E=G0,q!==null){let i=q.views;if(U!==null)J.setRenderTargetFramebuffer(F,U.framebuffer),J.setRenderTarget(F);let K0=!1;if(i.length!==z.cameras.length)z.cameras.length=0,K0=!0;for(let g=0;g<i.length;g++){let b=i[g],Y0=null;if(U!==null)Y0=U.getViewport(b);else{let o=G.getViewSubImage(V,b);if(Y0=o.viewport,g===0)J.setRenderTargetTextures(F,o.colorTexture,V.ignoreDepthValues?void 0:o.depthStencilTexture),J.setRenderTarget(F)}let l=T[g];if(l===void 0)l=new s8,l.layers.enable(g),l.viewport=new F8,T[g]=l;if(l.matrix.fromArray(b.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.projectionMatrix.fromArray(b.projectionMatrix),l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),l.viewport.set(Y0.x,Y0.y,Y0.width,Y0.height),g===0)z.matrix.copy(l.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale);if(K0===!0)z.cameras.push(l)}let j=$.enabledFeatures;if(j&&j.includes("depth-sensing")){let g=G.getDepthInformation(i[0]);if(g&&g.isValid&&g.texture)N.init(J,g,$.renderState)}}for(let i=0;i<M.length;i++){let K0=O[i],j=M[i];if(K0!==null&&j!==void 0)j.update(K0,G0,H||Y)}if(E0)E0(J0,G0);if(G0.detectedPlanes)Q.dispatchEvent({type:"planesdetected",data:G0});E=null}let o0=new d$;o0.setAnimationLoop(v0),this.setAnimationLoop=function(J0){E0=J0},this.dispose=function(){}}}var z6=new w5,zH=new Y8;function BH(J,Z){function Q(D,F){if(D.matrixAutoUpdate===!0)D.updateMatrix();F.value.copy(D.matrix)}function $(D,F){if(F.color.getRGB(D.fogColor.value,u$(J)),F.isFog)D.fogNear.value=F.near,D.fogFar.value=F.far;else if(F.isFogExp2)D.fogDensity.value=F.density}function W(D,F,M,O,B){if(F.isMeshBasicMaterial)Y(D,F);else if(F.isMeshLambertMaterial)Y(D,F);else if(F.isMeshToonMaterial)Y(D,F),V(D,F);else if(F.isMeshPhongMaterial)Y(D,F),G(D,F);else if(F.isMeshStandardMaterial){if(Y(D,F),U(D,F),F.isMeshPhysicalMaterial)E(D,F,B)}else if(F.isMeshMatcapMaterial)Y(D,F),N(D,F);else if(F.isMeshDepthMaterial)Y(D,F);else if(F.isMeshDistanceMaterial)Y(D,F),R(D,F);else if(F.isMeshNormalMaterial)Y(D,F);else if(F.isLineBasicMaterial){if(K(D,F),F.isLineDashedMaterial)X(D,F)}else if(F.isPointsMaterial)H(D,F,M,O);else if(F.isSpriteMaterial)q(D,F);else if(F.isShadowMaterial)D.color.value.copy(F.color),D.opacity.value=F.opacity;else if(F.isShaderMaterial)F.uniformsNeedUpdate=!1}function Y(D,F){if(D.opacity.value=F.opacity,F.color)D.diffuse.value.copy(F.color);if(F.emissive)D.emissive.value.copy(F.emissive).multiplyScalar(F.emissiveIntensity);if(F.map)D.map.value=F.map,Q(F.map,D.mapTransform);if(F.alphaMap)D.alphaMap.value=F.alphaMap,Q(F.alphaMap,D.alphaMapTransform);if(F.bumpMap){if(D.bumpMap.value=F.bumpMap,Q(F.bumpMap,D.bumpMapTransform),D.bumpScale.value=F.bumpScale,F.side===1)D.bumpScale.value*=-1}if(F.normalMap){if(D.normalMap.value=F.normalMap,Q(F.normalMap,D.normalMapTransform),D.normalScale.value.copy(F.normalScale),F.side===1)D.normalScale.value.negate()}if(F.displacementMap)D.displacementMap.value=F.displacementMap,Q(F.displacementMap,D.displacementMapTransform),D.displacementScale.value=F.displacementScale,D.displacementBias.value=F.displacementBias;if(F.emissiveMap)D.emissiveMap.value=F.emissiveMap,Q(F.emissiveMap,D.emissiveMapTransform);if(F.specularMap)D.specularMap.value=F.specularMap,Q(F.specularMap,D.specularMapTransform);if(F.alphaTest>0)D.alphaTest.value=F.alphaTest;let M=Z.get(F),O=M.envMap,B=M.envMapRotation;if(O){if(D.envMap.value=O,z6.copy(B),z6.x*=-1,z6.y*=-1,z6.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1)z6.y*=-1,z6.z*=-1;D.envMapRotation.value.setFromMatrix4(zH.makeRotationFromEuler(z6)),D.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,D.reflectivity.value=F.reflectivity,D.ior.value=F.ior,D.refractionRatio.value=F.refractionRatio}if(F.lightMap)D.lightMap.value=F.lightMap,D.lightMapIntensity.value=F.lightMapIntensity,Q(F.lightMap,D.lightMapTransform);if(F.aoMap)D.aoMap.value=F.aoMap,D.aoMapIntensity.value=F.aoMapIntensity,Q(F.aoMap,D.aoMapTransform)}function K(D,F){if(D.diffuse.value.copy(F.color),D.opacity.value=F.opacity,F.map)D.map.value=F.map,Q(F.map,D.mapTransform)}function X(D,F){D.dashSize.value=F.dashSize,D.totalSize.value=F.dashSize+F.gapSize,D.scale.value=F.scale}function H(D,F,M,O){if(D.diffuse.value.copy(F.color),D.opacity.value=F.opacity,D.size.value=F.size*M,D.scale.value=O*0.5,F.map)D.map.value=F.map,Q(F.map,D.uvTransform);if(F.alphaMap)D.alphaMap.value=F.alphaMap,Q(F.alphaMap,D.alphaMapTransform);if(F.alphaTest>0)D.alphaTest.value=F.alphaTest}function q(D,F){if(D.diffuse.value.copy(F.color),D.opacity.value=F.opacity,D.rotation.value=F.rotation,F.map)D.map.value=F.map,Q(F.map,D.mapTransform);if(F.alphaMap)D.alphaMap.value=F.alphaMap,Q(F.alphaMap,D.alphaMapTransform);if(F.alphaTest>0)D.alphaTest.value=F.alphaTest}function G(D,F){D.specular.value.copy(F.specular),D.shininess.value=Math.max(F.shininess,0.0001)}function V(D,F){if(F.gradientMap)D.gradientMap.value=F.gradientMap}function U(D,F){if(D.metalness.value=F.metalness,F.metalnessMap)D.metalnessMap.value=F.metalnessMap,Q(F.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=F.roughness,F.roughnessMap)D.roughnessMap.value=F.roughnessMap,Q(F.roughnessMap,D.roughnessMapTransform);if(F.envMap)D.envMapIntensity.value=F.envMapIntensity}function E(D,F,M){if(D.ior.value=F.ior,F.sheen>0){if(D.sheenColor.value.copy(F.sheenColor).multiplyScalar(F.sheen),D.sheenRoughness.value=F.sheenRoughness,F.sheenColorMap)D.sheenColorMap.value=F.sheenColorMap,Q(F.sheenColorMap,D.sheenColorMapTransform);if(F.sheenRoughnessMap)D.sheenRoughnessMap.value=F.sheenRoughnessMap,Q(F.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(F.clearcoat>0){if(D.clearcoat.value=F.clearcoat,D.clearcoatRoughness.value=F.clearcoatRoughness,F.clearcoatMap)D.clearcoatMap.value=F.clearcoatMap,Q(F.clearcoatMap,D.clearcoatMapTransform);if(F.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=F.clearcoatRoughnessMap,Q(F.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(F.clearcoatNormalMap){if(D.clearcoatNormalMap.value=F.clearcoatNormalMap,Q(F.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(F.clearcoatNormalScale),F.side===1)D.clearcoatNormalScale.value.negate()}}if(F.dispersion>0)D.dispersion.value=F.dispersion;if(F.iridescence>0){if(D.iridescence.value=F.iridescence,D.iridescenceIOR.value=F.iridescenceIOR,D.iridescenceThicknessMinimum.value=F.iridescenceThicknessRange[0],D.iridescenceThicknessMaximum.value=F.iridescenceThicknessRange[1],F.iridescenceMap)D.iridescenceMap.value=F.iridescenceMap,Q(F.iridescenceMap,D.iridescenceMapTransform);if(F.iridescenceThicknessMap)D.iridescenceThicknessMap.value=F.iridescenceThicknessMap,Q(F.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(F.transmission>0){if(D.transmission.value=F.transmission,D.transmissionSamplerMap.value=M.texture,D.transmissionSamplerSize.value.set(M.width,M.height),F.transmissionMap)D.transmissionMap.value=F.transmissionMap,Q(F.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=F.thickness,F.thicknessMap)D.thicknessMap.value=F.thicknessMap,Q(F.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=F.attenuationDistance,D.attenuationColor.value.copy(F.attenuationColor)}if(F.anisotropy>0){if(D.anisotropyVector.value.set(F.anisotropy*Math.cos(F.anisotropyRotation),F.anisotropy*Math.sin(F.anisotropyRotation)),F.anisotropyMap)D.anisotropyMap.value=F.anisotropyMap,Q(F.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=F.specularIntensity,D.specularColor.value.copy(F.specularColor),F.specularColorMap)D.specularColorMap.value=F.specularColorMap,Q(F.specularColorMap,D.specularColorMapTransform);if(F.specularIntensityMap)D.specularIntensityMap.value=F.specularIntensityMap,Q(F.specularIntensityMap,D.specularIntensityMapTransform)}function N(D,F){if(F.matcap)D.matcap.value=F.matcap}function R(D,F){let M=Z.get(F).light;D.referencePosition.value.setFromMatrixPosition(M.matrixWorld),D.nearDistance.value=M.shadow.camera.near,D.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:W}}function _H(J,Z,Q,$){let W={},Y={},K=[],X=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function H(M,O){let B=O.program;$.uniformBlockBinding(M,B)}function q(M,O){let B=W[M.id];if(B===void 0)N(M),B=G(M),W[M.id]=B,M.addEventListener("dispose",D);let k=O.program;$.updateUBOMapping(M,k);let C=Z.render.frame;if(Y[M.id]!==C)U(M),Y[M.id]=C}function G(M){let O=V();M.__bindingPointIndex=O;let B=J.createBuffer(),k=M.__size,C=M.usage;return J.bindBuffer(J.UNIFORM_BUFFER,B),J.bufferData(J.UNIFORM_BUFFER,k,C),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,O,B),B}function V(){for(let M=0;M<X;M++)if(K.indexOf(M)===-1)return K.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function U(M){let O=W[M.id],B=M.uniforms,k=M.__cache;J.bindBuffer(J.UNIFORM_BUFFER,O);for(let C=0,_=B.length;C<_;C++){let T=Array.isArray(B[C])?B[C]:[B[C]];for(let z=0,L=T.length;z<L;z++){let S=T[z];if(E(S,C,z,k)===!0){let y=S.__offset,p=Array.isArray(S.value)?S.value:[S.value],u=0;for(let a=0;a<p.length;a++){let s=p[a],t=R(s);if(typeof s==="number"||typeof s==="boolean")S.__data[0]=s,J.bufferSubData(J.UNIFORM_BUFFER,y+u,S.__data);else if(s.isMatrix3)S.__data[0]=s.elements[0],S.__data[1]=s.elements[1],S.__data[2]=s.elements[2],S.__data[3]=0,S.__data[4]=s.elements[3],S.__data[5]=s.elements[4],S.__data[6]=s.elements[5],S.__data[7]=0,S.__data[8]=s.elements[6],S.__data[9]=s.elements[7],S.__data[10]=s.elements[8],S.__data[11]=0;else s.toArray(S.__data,u),u+=t.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,y,S.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function E(M,O,B,k){let C=M.value,_=O+"_"+B;if(k[_]===void 0){if(typeof C==="number"||typeof C==="boolean")k[_]=C;else k[_]=C.clone();return!0}else{let T=k[_];if(typeof C==="number"||typeof C==="boolean"){if(T!==C)return k[_]=C,!0}else if(T.equals(C)===!1)return T.copy(C),!0}return!1}function N(M){let O=M.uniforms,B=0,k=16;for(let _=0,T=O.length;_<T;_++){let z=Array.isArray(O[_])?O[_]:[O[_]];for(let L=0,S=z.length;L<S;L++){let y=z[L],p=Array.isArray(y.value)?y.value:[y.value];for(let u=0,a=p.length;u<a;u++){let s=p[u],t=R(s),d=B%k,V0=d%t.boundary,E0=d+V0;if(B+=V0,E0!==0&&k-E0<t.storage)B+=k-E0;y.__data=new Float32Array(t.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=B,B+=t.storage}}}let C=B%k;if(C>0)B+=k-C;return M.__size=B,M.__cache={},this}function R(M){let O={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")O.boundary=4,O.storage=4;else if(M.isVector2)O.boundary=8,O.storage=8;else if(M.isVector3||M.isColor)O.boundary=16,O.storage=12;else if(M.isVector4)O.boundary=16,O.storage=16;else if(M.isMatrix3)O.boundary=48,O.storage=48;else if(M.isMatrix4)O.boundary=64,O.storage=64;else if(M.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M);return O}function D(M){let O=M.target;O.removeEventListener("dispose",D);let B=K.indexOf(O.__bindingPointIndex);K.splice(B,1),J.deleteBuffer(W[O.id]),delete W[O.id],delete Y[O.id]}function F(){for(let M in W)J.deleteBuffer(W[M]);K=[],W={},Y={}}return{bind:H,update:q,dispose:F}}class LZ{constructor(J={}){let{canvas:Z=k4(),context:Q=null,depth:$=!0,stencil:W=!1,alpha:Y=!1,antialias:K=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:H=!1,powerPreference:q="default",failIfMajorPerformanceCaveat:G=!1,reverseDepthBuffer:V=!1}=J;this.isWebGLRenderer=!0;let U;if(Q!==null){if(typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");U=Q.getContextAttributes().alpha}else U=Y;let E=new Uint32Array(4),N=new Int32Array(4),R=null,D=null,F=[],M=[];this.domElement=Z,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let O=this,B=!1,k=0,C=0,_=null,T=-1,z=null,L=new F8,S=new F8,y=null,p=new z0(0),u=0,a=Z.width,s=Z.height,t=1,d=null,V0=null,E0=new F8(0,0,a,s),v0=new F8(0,0,a,s),o0=!1,J0=new WJ,G0=!1,i=!1,K0=new Y8,j=new Y8,g=new I,b=new F8,Y0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},l=!1;function o(){return _===null?t:1}let w=Q;function O0(A,h){return Z.getContext(A,h)}try{let A={alpha:!0,depth:$,stencil:W,antialias:K,premultipliedAlpha:X,preserveDrawingBuffer:H,powerPreference:q,failIfMajorPerformanceCaveat:G};if("setAttribute"in Z)Z.setAttribute("data-engine","three.js r170");if(Z.addEventListener("webglcontextlost",Z0,!1),Z.addEventListener("webglcontextrestored",$0,!1),Z.addEventListener("webglcontextcreationerror",L0,!1),w===null){if(w=O0("webgl2",A),w===null)if(O0("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let H0,C0,U0,m0,A0,j0,v,P,m,Q0,X0,e,p0,M0,P0,c0,D0,I0,Z8,l0,T0,i0,J8,_8;function f(){if(H0=new bK(w),H0.init(),i0=new NH(w,H0),C0=new vK(w,H0,J,i0),U0=new FH(w,H0),C0.reverseDepthBuffer&&V)U0.buffers.depth.setReversed(!0);m0=new uK(w),A0=new JH,j0=new DH(w,H0,U0,A0,C0,i0,m0),v=new fK(O),P=new hK(O),m=new o4(w),J8=new TK(w,m),Q0=new pK(w,m,m0,J8),X0=new lK(w,Q0,m,m0),Z8=new mK(w,C0,j0),c0=new jK(A0),e=new eX(O,v,P,H0,C0,J8,c0),p0=new BH(O,A0),M0=new QH,P0=new HH(H0),I0=new wK(O,v,P,U0,X0,U,X),D0=new UH(O,X0,C0),_8=new _H(w,m0,C0,U0),l0=new SK(w,H0,m0),T0=new gK(w,H0,m0),m0.programs=e.programs,O.capabilities=C0,O.extensions=H0,O.properties=A0,O.renderLists=M0,O.shadowMap=D0,O.state=U0,O.info=m0}f();let F0=new WW(O,w);this.xr=F0,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let A=H0.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=H0.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return t},this.setPixelRatio=function(A){if(A===void 0)return;t=A,this.setSize(a,s,!1)},this.getSize=function(A){return A.set(a,s)},this.setSize=function(A,h,c=!0){if(F0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(a=A,s=h,Z.width=Math.floor(A*t),Z.height=Math.floor(h*t),c===!0)Z.style.width=A+"px",Z.style.height=h+"px";this.setViewport(0,0,A,h)},this.getDrawingBufferSize=function(A){return A.set(a*t,s*t).floor()},this.setDrawingBufferSize=function(A,h,c){a=A,s=h,t=c,Z.width=Math.floor(A*c),Z.height=Math.floor(h*c),this.setViewport(0,0,A,h)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(E0)},this.setViewport=function(A,h,c,n){if(A.isVector4)E0.set(A.x,A.y,A.z,A.w);else E0.set(A,h,c,n);U0.viewport(L.copy(E0).multiplyScalar(t).round())},this.getScissor=function(A){return A.copy(v0)},this.setScissor=function(A,h,c,n){if(A.isVector4)v0.set(A.x,A.y,A.z,A.w);else v0.set(A,h,c,n);U0.scissor(S.copy(v0).multiplyScalar(t).round())},this.getScissorTest=function(){return o0},this.setScissorTest=function(A){U0.setScissorTest(o0=A)},this.setOpaqueSort=function(A){d=A},this.setTransparentSort=function(A){V0=A},this.getClearColor=function(A){return A.copy(I0.getClearColor())},this.setClearColor=function(){I0.setClearColor.apply(I0,arguments)},this.getClearAlpha=function(){return I0.getClearAlpha()},this.setClearAlpha=function(){I0.setClearAlpha.apply(I0,arguments)},this.clear=function(A=!0,h=!0,c=!0){let n=0;if(A){let x=!1;if(_!==null){let N0=_.texture.format;x=N0===1033||N0===1031||N0===1029}if(x){let N0=_.texture.type,_0=N0===1009||N0===1014||N0===1012||N0===1020||N0===1017||N0===1018,y0=I0.getClearColor(),x0=I0.getClearAlpha(),n0=y0.r,a0=y0.g,h0=y0.b;if(_0)E[0]=n0,E[1]=a0,E[2]=h0,E[3]=x0,w.clearBufferuiv(w.COLOR,0,E);else N[0]=n0,N[1]=a0,N[2]=h0,N[3]=x0,w.clearBufferiv(w.COLOR,0,N)}else n|=w.COLOR_BUFFER_BIT}if(h)n|=w.DEPTH_BUFFER_BIT;if(c)n|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);w.clear(n)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Z.removeEventListener("webglcontextlost",Z0,!1),Z.removeEventListener("webglcontextrestored",$0,!1),Z.removeEventListener("webglcontextcreationerror",L0,!1),M0.dispose(),P0.dispose(),A0.dispose(),v.dispose(),P.dispose(),X0.dispose(),J8.dispose(),_8.dispose(),e.dispose(),F0.dispose(),F0.removeEventListener("sessionstart",C5),F0.removeEventListener("sessionend",qQ),E6.stop()};function Z0(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function $0(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let A=m0.autoReset,h=D0.enabled,c=D0.autoUpdate,n=D0.needsUpdate,x=D0.type;f(),m0.autoReset=A,D0.enabled=h,D0.autoUpdate=c,D0.needsUpdate=n,D0.type=x}function L0(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function B0(A){let h=A.target;h.removeEventListener("dispose",B0),t0(h)}function t0(A){C8(A),A0.remove(A)}function C8(A){let h=A0.get(A).programs;if(h!==void 0){if(h.forEach(function(c){e.releaseProgram(c)}),A.isShaderMaterial)e.releaseShaderCache(A)}}this.renderBufferDirect=function(A,h,c,n,x,N0){if(h===null)h=Y0;let _0=x.isMesh&&x.matrixWorld.determinant()<0,y0=H4(A,h,c,n,x);U0.setMaterial(n,_0);let x0=c.index,n0=1;if(n.wireframe===!0){if(x0=Q0.getWireframeAttribute(c),x0===void 0)return;n0=2}let a0=c.drawRange,h0=c.attributes.position,W8=a0.start*n0,N8=(a0.start+a0.count)*n0;if(N0!==null)W8=Math.max(W8,N0.start*n0),N8=Math.min(N8,(N0.start+N0.count)*n0);if(x0!==null)W8=Math.max(W8,0),N8=Math.min(N8,x0.count);else if(h0!==void 0&&h0!==null)W8=Math.max(W8,0),N8=Math.min(N8,h0.count);let O8=N8-W8;if(O8<0||O8===1/0)return;J8.setup(x,n,y0,c,x0);let i8,X8=l0;if(x0!==null)i8=m.get(x0),X8=T0,X8.setIndex(i8);if(x.isMesh)if(n.wireframe===!0)U0.setLineWidth(n.wireframeLinewidth*o()),X8.setMode(w.LINES);else X8.setMode(w.TRIANGLES);else if(x.isLine){let b0=n.linewidth;if(b0===void 0)b0=1;if(U0.setLineWidth(b0*o()),x.isLineSegments)X8.setMode(w.LINES);else if(x.isLineLoop)X8.setMode(w.LINE_LOOP);else X8.setMode(w.LINE_STRIP)}else if(x.isPoints)X8.setMode(w.POINTS);else if(x.isSprite)X8.setMode(w.TRIANGLES);if(x.isBatchedMesh)if(x._multiDrawInstances!==null)X8.renderMultiDrawInstances(x._multiDrawStarts,x._multiDrawCounts,x._multiDrawCount,x._multiDrawInstances);else if(!H0.get("WEBGL_multi_draw")){let{_multiDrawStarts:b0,_multiDrawCounts:f5,_multiDrawCount:H8}=x,E5=x0?m.get(x0).bytesPerElement:1,h6=A0.get(n).currentProgram.getUniforms();for(let e8=0;e8<H8;e8++)h6.setValue(w,"_gl_DrawID",e8),X8.render(b0[e8]/E5,f5[e8])}else X8.renderMultiDraw(x._multiDrawStarts,x._multiDrawCounts,x._multiDrawCount);else if(x.isInstancedMesh)X8.renderInstances(W8,O8,x.count);else if(c.isInstancedBufferGeometry){let b0=c._maxInstanceCount!==void 0?c._maxInstanceCount:1/0,f5=Math.min(c.instanceCount,b0);X8.renderInstances(W8,O8,f5)}else X8.render(W8,O8)};function b8(A,h,c){if(A.transparent===!0&&A.side===2&&A.forceSinglePass===!1)A.side=1,A.needsUpdate=!0,V7(A,h,c),A.side=0,A.needsUpdate=!0,V7(A,h,c),A.side=2;else V7(A,h,c)}this.compile=function(A,h,c=null){if(c===null)c=A;if(D=P0.get(c),D.init(h),M.push(D),c.traverseVisible(function(x){if(x.isLight&&x.layers.test(h.layers)){if(D.pushLight(x),x.castShadow)D.pushShadow(x)}}),A!==c)A.traverseVisible(function(x){if(x.isLight&&x.layers.test(h.layers)){if(D.pushLight(x),x.castShadow)D.pushShadow(x)}});D.setupLights();let n=new Set;return A.traverse(function(x){if(!(x.isMesh||x.isPoints||x.isLine||x.isSprite))return;let N0=x.material;if(N0)if(Array.isArray(N0))for(let _0=0;_0<N0.length;_0++){let y0=N0[_0];b8(y0,c,x),n.add(y0)}else b8(N0,c,x),n.add(N0)}),M.pop(),D=null,n},this.compileAsync=function(A,h,c=null){let n=this.compile(A,h,c);return new Promise((x)=>{function N0(){if(n.forEach(function(_0){if(A0.get(_0).currentProgram.isReady())n.delete(_0)}),n.size===0){x(A);return}setTimeout(N0,10)}if(H0.get("KHR_parallel_shader_compile")!==null)N0();else setTimeout(N0,10)})};let K8=null;function j5(A){if(K8)K8(A)}function C5(){E6.stop()}function qQ(){E6.start()}let E6=new d$;if(E6.setAnimationLoop(j5),typeof self<"u")E6.setContext(self);this.setAnimationLoop=function(A){K8=A,F0.setAnimationLoop(A),A===null?E6.stop():E6.start()},F0.addEventListener("sessionstart",C5),F0.addEventListener("sessionend",qQ),this.render=function(A,h){if(h!==void 0&&h.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(h.parent===null&&h.matrixWorldAutoUpdate===!0)h.updateMatrixWorld();if(F0.enabled===!0&&F0.isPresenting===!0){if(F0.cameraAutoUpdate===!0)F0.updateCamera(h);h=F0.getCamera()}if(A.isScene===!0)A.onBeforeRender(O,A,h,_);if(D=P0.get(A,M.length),D.init(h),M.push(D),j.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),J0.setFromProjectionMatrix(j),i=this.localClippingEnabled,G0=c0.init(this.clippingPlanes,i),R=M0.get(A,F.length),R.init(),F.push(R),F0.enabled===!0&&F0.isPresenting===!0){let N0=O.xr.getDepthSensingMesh();if(N0!==null)IJ(N0,h,-1/0,O.sortObjects)}if(IJ(A,h,0,O.sortObjects),R.finish(),O.sortObjects===!0)R.sort(d,V0);if(l=F0.enabled===!1||F0.isPresenting===!1||F0.hasDepthSensing()===!1,l)I0.addToRenderList(R,A);if(this.info.render.frame++,G0===!0)c0.beginShadows();let c=D.state.shadowsArray;if(D0.render(c,A,h),G0===!0)c0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:n,transmissive:x}=R;if(D.setupLights(),h.isArrayCamera){let N0=h.cameras;if(x.length>0)for(let _0=0,y0=N0.length;_0<y0;_0++){let x0=N0[_0];UQ(n,x,A,x0)}if(l)I0.render(A);for(let _0=0,y0=N0.length;_0<y0;_0++){let x0=N0[_0];GQ(R,A,x0,x0.viewport)}}else{if(x.length>0)UQ(n,x,A,h);if(l)I0.render(A);GQ(R,A,h)}if(_!==null)j0.updateMultisampleRenderTarget(_),j0.updateRenderTargetMipmap(_);if(A.isScene===!0)A.onAfterRender(O,A,h);if(J8.resetDefaultState(),T=-1,z=null,M.pop(),M.length>0){if(D=M[M.length-1],G0===!0)c0.setGlobalState(O.clippingPlanes,D.state.camera)}else D=null;if(F.pop(),F.length>0)R=F[F.length-1];else R=null};function IJ(A,h,c,n){if(A.visible===!1)return;if(A.layers.test(h.layers)){if(A.isGroup)c=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(h)}else if(A.isLight){if(D.pushLight(A),A.castShadow)D.pushShadow(A)}else if(A.isSprite){if(!A.frustumCulled||J0.intersectsSprite(A)){if(n)b.setFromMatrixPosition(A.matrixWorld).applyMatrix4(j);let _0=X0.update(A),y0=A.material;if(y0.visible)R.push(A,_0,y0,c,b.z,null)}}else if(A.isMesh||A.isLine||A.isPoints){if(!A.frustumCulled||J0.intersectsObject(A)){let _0=X0.update(A),y0=A.material;if(n){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();b.copy(A.boundingSphere.center)}else{if(_0.boundingSphere===null)_0.computeBoundingSphere();b.copy(_0.boundingSphere.center)}b.applyMatrix4(A.matrixWorld).applyMatrix4(j)}if(Array.isArray(y0)){let x0=_0.groups;for(let n0=0,a0=x0.length;n0<a0;n0++){let h0=x0[n0],W8=y0[h0.materialIndex];if(W8&&W8.visible)R.push(A,_0,W8,c,b.z,h0)}}else if(y0.visible)R.push(A,_0,y0,c,b.z,null)}}}let N0=A.children;for(let _0=0,y0=N0.length;_0<y0;_0++)IJ(N0[_0],h,c,n)}function GQ(A,h,c,n){let{opaque:x,transmissive:N0,transparent:_0}=A;if(D.setupLightsView(c),G0===!0)c0.setGlobalState(O.clippingPlanes,c);if(n)U0.viewport(L.copy(n));if(x.length>0)U7(x,h,c);if(N0.length>0)U7(N0,h,c);if(_0.length>0)U7(_0,h,c);U0.buffers.depth.setTest(!0),U0.buffers.depth.setMask(!0),U0.buffers.color.setMask(!0),U0.setPolygonOffset(!1)}function UQ(A,h,c,n){if((c.isScene===!0?c.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[n.id]===void 0)D.state.transmissionRenderTarget[n.id]=new l8(1,1,{generateMipmaps:!0,type:H0.has("EXT_color_buffer_half_float")||H0.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Q8.workingColorSpace});let N0=D.state.transmissionRenderTarget[n.id],_0=n.viewport||L;N0.setSize(_0.z,_0.w);let y0=O.getRenderTarget();if(O.setRenderTarget(N0),O.getClearColor(p),u=O.getClearAlpha(),u<1)O.setClearColor(16777215,0.5);if(O.clear(),l)I0.render(c);let x0=O.toneMapping;O.toneMapping=0;let n0=n.viewport;if(n.viewport!==void 0)n.viewport=void 0;if(D.setupLightsView(n),G0===!0)c0.setGlobalState(O.clippingPlanes,n);if(U7(A,c,n),j0.updateMultisampleRenderTarget(N0),j0.updateRenderTargetMipmap(N0),H0.has("WEBGL_multisampled_render_to_texture")===!1){let a0=!1;for(let h0=0,W8=h.length;h0<W8;h0++){let N8=h[h0],O8=N8.object,i8=N8.geometry,X8=N8.material,b0=N8.group;if(X8.side===2&&O8.layers.test(n.layers)){let f5=X8.side;X8.side=1,X8.needsUpdate=!0,VQ(O8,c,n,i8,X8,b0),X8.side=f5,X8.needsUpdate=!0,a0=!0}}if(a0===!0)j0.updateMultisampleRenderTarget(N0),j0.updateRenderTargetMipmap(N0)}if(O.setRenderTarget(y0),O.setClearColor(p,u),n0!==void 0)n.viewport=n0;O.toneMapping=x0}function U7(A,h,c){let n=h.isScene===!0?h.overrideMaterial:null;for(let x=0,N0=A.length;x<N0;x++){let _0=A[x],y0=_0.object,x0=_0.geometry,n0=n===null?_0.material:n,a0=_0.group;if(y0.layers.test(c.layers))VQ(y0,h,c,x0,n0,a0)}}function VQ(A,h,c,n,x,N0){if(A.onBeforeRender(O,h,c,n,x,N0),A.modelViewMatrix.multiplyMatrices(c.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),x.onBeforeRender(O,h,c,n,A,N0),x.transparent===!0&&x.side===2&&x.forceSinglePass===!1)x.side=1,x.needsUpdate=!0,O.renderBufferDirect(c,h,n,x,A,N0),x.side=0,x.needsUpdate=!0,O.renderBufferDirect(c,h,n,x,A,N0),x.side=2;else O.renderBufferDirect(c,h,n,x,A,N0);A.onAfterRender(O,h,c,n,x,N0)}function V7(A,h,c){if(h.isScene!==!0)h=Y0;let n=A0.get(A),x=D.state.lights,N0=D.state.shadowsArray,_0=x.state.version,y0=e.getParameters(A,x.state,N0,h,c),x0=e.getProgramCacheKey(y0),n0=n.programs;if(n.environment=A.isMeshStandardMaterial?h.environment:null,n.fog=h.fog,n.envMap=(A.isMeshStandardMaterial?P:v).get(A.envMap||n.environment),n.envMapRotation=n.environment!==null&&A.envMap===null?h.environmentRotation:A.envMapRotation,n0===void 0)A.addEventListener("dispose",B0),n0=new Map,n.programs=n0;let a0=n0.get(x0);if(a0!==void 0){if(n.currentProgram===a0&&n.lightsStateVersion===_0)return EQ(A,y0),a0}else y0.uniforms=e.getUniforms(A),A.onBeforeCompile(y0,O),a0=e.acquireProgram(y0,x0),n0.set(x0,a0),n.uniforms=y0.uniforms;let h0=n.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)h0.clippingPlanes=c0.uniform;if(EQ(A,y0),n.needsLights=G4(A),n.lightsStateVersion=_0,n.needsLights)h0.ambientLightColor.value=x.state.ambient,h0.lightProbe.value=x.state.probe,h0.directionalLights.value=x.state.directional,h0.directionalLightShadows.value=x.state.directionalShadow,h0.spotLights.value=x.state.spot,h0.spotLightShadows.value=x.state.spotShadow,h0.rectAreaLights.value=x.state.rectArea,h0.ltc_1.value=x.state.rectAreaLTC1,h0.ltc_2.value=x.state.rectAreaLTC2,h0.pointLights.value=x.state.point,h0.pointLightShadows.value=x.state.pointShadow,h0.hemisphereLights.value=x.state.hemi,h0.directionalShadowMap.value=x.state.directionalShadowMap,h0.directionalShadowMatrix.value=x.state.directionalShadowMatrix,h0.spotShadowMap.value=x.state.spotShadowMap,h0.spotLightMatrix.value=x.state.spotLightMatrix,h0.spotLightMap.value=x.state.spotLightMap,h0.pointShadowMap.value=x.state.pointShadowMap,h0.pointShadowMatrix.value=x.state.pointShadowMatrix;return n.currentProgram=a0,n.uniformsList=null,a0}function FQ(A){if(A.uniformsList===null){let h=A.currentProgram.getUniforms();A.uniformsList=y9.seqWithValue(h.seq,A.uniforms)}return A.uniformsList}function EQ(A,h){let c=A0.get(A);c.outputColorSpace=h.outputColorSpace,c.batching=h.batching,c.batchingColor=h.batchingColor,c.instancing=h.instancing,c.instancingColor=h.instancingColor,c.instancingMorph=h.instancingMorph,c.skinning=h.skinning,c.morphTargets=h.morphTargets,c.morphNormals=h.morphNormals,c.morphColors=h.morphColors,c.morphTargetsCount=h.morphTargetsCount,c.numClippingPlanes=h.numClippingPlanes,c.numIntersection=h.numClipIntersection,c.vertexAlphas=h.vertexAlphas,c.vertexTangents=h.vertexTangents,c.toneMapping=h.toneMapping}function H4(A,h,c,n,x){if(h.isScene!==!0)h=Y0;j0.resetTextureUnits();let N0=h.fog,_0=n.isMeshStandardMaterial?h.environment:null,y0=_===null?O.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:"srgb-linear",x0=(n.isMeshStandardMaterial?P:v).get(n.envMap||_0),n0=n.vertexColors===!0&&!!c.attributes.color&&c.attributes.color.itemSize===4,a0=!!c.attributes.tangent&&(!!n.normalMap||n.anisotropy>0),h0=!!c.morphAttributes.position,W8=!!c.morphAttributes.normal,N8=!!c.morphAttributes.color,O8=0;if(n.toneMapped){if(_===null||_.isXRRenderTarget===!0)O8=O.toneMapping}let i8=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,X8=i8!==void 0?i8.length:0,b0=A0.get(n),f5=D.state.lights;if(G0===!0){if(i===!0||A!==z){let X5=A===z&&n.id===T;c0.setState(n,A,X5)}}let H8=!1;if(n.version===b0.__version){if(b0.needsLights&&b0.lightsStateVersion!==f5.state.version)H8=!0;else if(b0.outputColorSpace!==y0)H8=!0;else if(x.isBatchedMesh&&b0.batching===!1)H8=!0;else if(!x.isBatchedMesh&&b0.batching===!0)H8=!0;else if(x.isBatchedMesh&&b0.batchingColor===!0&&x.colorTexture===null)H8=!0;else if(x.isBatchedMesh&&b0.batchingColor===!1&&x.colorTexture!==null)H8=!0;else if(x.isInstancedMesh&&b0.instancing===!1)H8=!0;else if(!x.isInstancedMesh&&b0.instancing===!0)H8=!0;else if(x.isSkinnedMesh&&b0.skinning===!1)H8=!0;else if(!x.isSkinnedMesh&&b0.skinning===!0)H8=!0;else if(x.isInstancedMesh&&b0.instancingColor===!0&&x.instanceColor===null)H8=!0;else if(x.isInstancedMesh&&b0.instancingColor===!1&&x.instanceColor!==null)H8=!0;else if(x.isInstancedMesh&&b0.instancingMorph===!0&&x.morphTexture===null)H8=!0;else if(x.isInstancedMesh&&b0.instancingMorph===!1&&x.morphTexture!==null)H8=!0;else if(b0.envMap!==x0)H8=!0;else if(n.fog===!0&&b0.fog!==N0)H8=!0;else if(b0.numClippingPlanes!==void 0&&(b0.numClippingPlanes!==c0.numPlanes||b0.numIntersection!==c0.numIntersection))H8=!0;else if(b0.vertexAlphas!==n0)H8=!0;else if(b0.vertexTangents!==a0)H8=!0;else if(b0.morphTargets!==h0)H8=!0;else if(b0.morphNormals!==W8)H8=!0;else if(b0.morphColors!==N8)H8=!0;else if(b0.toneMapping!==O8)H8=!0;else if(b0.morphTargetsCount!==X8)H8=!0}else H8=!0,b0.__version=n.version;let E5=b0.currentProgram;if(H8===!0)E5=V7(n,h,x);let h6=!1,e8=!1,R9=!1,R8=E5.getUniforms(),P5=b0.uniforms;if(U0.useProgram(E5.program))h6=!0,e8=!0,R9=!0;if(n.id!==T)T=n.id,e8=!0;if(h6||z!==A){if(U0.buffers.depth.getReversed())K0.copy(A.projectionMatrix),w4(K0),T4(K0),R8.setValue(w,"projectionMatrix",K0);else R8.setValue(w,"projectionMatrix",A.projectionMatrix);R8.setValue(w,"viewMatrix",A.matrixWorldInverse);let i5=R8.map.cameraPosition;if(i5!==void 0)i5.setValue(w,g.setFromMatrixPosition(A.matrixWorld));if(C0.logarithmicDepthBuffer)R8.setValue(w,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(n.isMeshPhongMaterial||n.isMeshToonMaterial||n.isMeshLambertMaterial||n.isMeshBasicMaterial||n.isMeshStandardMaterial||n.isShaderMaterial)R8.setValue(w,"isOrthographic",A.isOrthographicCamera===!0);if(z!==A)z=A,e8=!0,R9=!0}if(x.isSkinnedMesh){R8.setOptional(w,x,"bindMatrix"),R8.setOptional(w,x,"bindMatrixInverse");let X5=x.skeleton;if(X5){if(X5.boneTexture===null)X5.computeBoneTexture();R8.setValue(w,"boneTexture",X5.boneTexture,j0)}}if(x.isBatchedMesh){if(R8.setOptional(w,x,"batchingTexture"),R8.setValue(w,"batchingTexture",x._matricesTexture,j0),R8.setOptional(w,x,"batchingIdTexture"),R8.setValue(w,"batchingIdTexture",x._indirectTexture,j0),R8.setOptional(w,x,"batchingColorTexture"),x._colorsTexture!==null)R8.setValue(w,"batchingColorTexture",x._colorsTexture,j0)}let M9=c.morphAttributes;if(M9.position!==void 0||M9.normal!==void 0||M9.color!==void 0)Z8.update(x,c,E5);if(e8||b0.receiveShadow!==x.receiveShadow)b0.receiveShadow=x.receiveShadow,R8.setValue(w,"receiveShadow",x.receiveShadow);if(n.isMeshGouraudMaterial&&n.envMap!==null)P5.envMap.value=x0,P5.flipEnvMap.value=x0.isCubeTexture&&x0.isRenderTargetTexture===!1?-1:1;if(n.isMeshStandardMaterial&&n.envMap===null&&h.environment!==null)P5.envMapIntensity.value=h.environmentIntensity;if(e8){if(R8.setValue(w,"toneMappingExposure",O.toneMappingExposure),b0.needsLights)q4(P5,R9);if(N0&&n.fog===!0)p0.refreshFogUniforms(P5,N0);p0.refreshMaterialUniforms(P5,n,t,s,D.state.transmissionRenderTarget[A.id]),y9.upload(w,FQ(b0),P5,j0)}if(n.isShaderMaterial&&n.uniformsNeedUpdate===!0)y9.upload(w,FQ(b0),P5,j0),n.uniformsNeedUpdate=!1;if(n.isSpriteMaterial)R8.setValue(w,"center",x.center);if(R8.setValue(w,"modelViewMatrix",x.modelViewMatrix),R8.setValue(w,"normalMatrix",x.normalMatrix),R8.setValue(w,"modelMatrix",x.matrixWorld),n.isShaderMaterial||n.isRawShaderMaterial){let X5=n.uniformsGroups;for(let i5=0,a5=X5.length;i5<a5;i5++){let DQ=X5[i5];_8.update(DQ,E5),_8.bind(DQ,E5)}}return E5}function q4(A,h){A.ambientLightColor.needsUpdate=h,A.lightProbe.needsUpdate=h,A.directionalLights.needsUpdate=h,A.directionalLightShadows.needsUpdate=h,A.pointLights.needsUpdate=h,A.pointLightShadows.needsUpdate=h,A.spotLights.needsUpdate=h,A.spotLightShadows.needsUpdate=h,A.rectAreaLights.needsUpdate=h,A.hemisphereLights.needsUpdate=h}function G4(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}if(this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(A,h,c){A0.get(A.texture).__webglTexture=h,A0.get(A.depthTexture).__webglTexture=c;let n=A0.get(A);if(n.__hasExternalTextures=!0,n.__autoAllocateDepthBuffer=c===void 0,!n.__autoAllocateDepthBuffer){if(H0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),n.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(A,h){let c=A0.get(A);c.__webglFramebuffer=h,c.__useDefaultFramebuffer=h===void 0},this.setRenderTarget=function(A,h=0,c=0){_=A,k=h,C=c;let n=!0,x=null,N0=!1,_0=!1;if(A){let x0=A0.get(A);if(x0.__useDefaultFramebuffer!==void 0)U0.bindFramebuffer(w.FRAMEBUFFER,null),n=!1;else if(x0.__webglFramebuffer===void 0)j0.setupRenderTarget(A);else if(x0.__hasExternalTextures)j0.rebindTextures(A,A0.get(A.texture).__webglTexture,A0.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let h0=A.depthTexture;if(x0.__boundDepthTexture!==h0){if(h0!==null&&A0.has(h0)&&(A.width!==h0.image.width||A.height!==h0.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j0.setupDepthRenderbuffer(A)}}let n0=A.texture;if(n0.isData3DTexture||n0.isDataArrayTexture||n0.isCompressedArrayTexture)_0=!0;let a0=A0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(a0[h]))x=a0[h][c];else x=a0[h];N0=!0}else if(A.samples>0&&j0.useMultisampledRTT(A)===!1)x=A0.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(a0))x=a0[c];else x=a0;L.copy(A.viewport),S.copy(A.scissor),y=A.scissorTest}else L.copy(E0).multiplyScalar(t).floor(),S.copy(v0).multiplyScalar(t).floor(),y=o0;if(U0.bindFramebuffer(w.FRAMEBUFFER,x)&&n)U0.drawBuffers(A,x);if(U0.viewport(L),U0.scissor(S),U0.setScissorTest(y),N0){let x0=A0.get(A.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+h,x0.__webglTexture,c)}else if(_0){let x0=A0.get(A.texture),n0=h||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,x0.__webglTexture,c||0,n0)}T=-1},this.readRenderTargetPixels=function(A,h,c,n,x,N0,_0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let y0=A0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_0!==void 0)y0=y0[_0];if(y0){U0.bindFramebuffer(w.FRAMEBUFFER,y0);try{let x0=A.texture,n0=x0.format,a0=x0.type;if(!C0.textureFormatReadable(n0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!C0.textureTypeReadable(a0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(h>=0&&h<=A.width-n&&(c>=0&&c<=A.height-x))w.readPixels(h,c,n,x,i0.convert(n0),i0.convert(a0),N0)}finally{let x0=_!==null?A0.get(_).__webglFramebuffer:null;U0.bindFramebuffer(w.FRAMEBUFFER,x0)}}},this.readRenderTargetPixelsAsync=async function(A,h,c,n,x,N0,_0){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let y0=A0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_0!==void 0)y0=y0[_0];if(y0){let x0=A.texture,n0=x0.format,a0=x0.type;if(!C0.textureFormatReadable(n0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!C0.textureTypeReadable(a0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(h>=0&&h<=A.width-n&&(c>=0&&c<=A.height-x)){U0.bindFramebuffer(w.FRAMEBUFFER,y0);let h0=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,h0),w.bufferData(w.PIXEL_PACK_BUFFER,N0.byteLength,w.STREAM_READ),w.readPixels(h,c,n,x,i0.convert(n0),i0.convert(a0),0);let W8=_!==null?A0.get(_).__webglFramebuffer:null;U0.bindFramebuffer(w.FRAMEBUFFER,W8);let N8=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await I4(w,N8,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,h0),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,N0),w.deleteBuffer(h0),w.deleteSync(N8),N0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,h=null,c=0){if(A.isTexture!==!0)S9("WebGLRenderer: copyFramebufferToTexture function signature has changed."),h=arguments[0]||null,A=arguments[1];let n=Math.pow(2,-c),x=Math.floor(A.image.width*n),N0=Math.floor(A.image.height*n),_0=h!==null?h.x:0,y0=h!==null?h.y:0;j0.setTexture2D(A,0),w.copyTexSubImage2D(w.TEXTURE_2D,c,0,0,_0,y0,x,N0),U0.unbindTexture()},this.copyTextureToTexture=function(A,h,c=null,n=null,x=0){if(A.isTexture!==!0)S9("WebGLRenderer: copyTextureToTexture function signature has changed."),n=arguments[0]||null,A=arguments[1],h=arguments[2],x=arguments[3]||0,c=null;let N0,_0,y0,x0,n0,a0,h0,W8,N8,O8=A.isCompressedTexture?A.mipmaps[x]:A.image;if(c!==null)N0=c.max.x-c.min.x,_0=c.max.y-c.min.y,y0=c.isBox3?c.max.z-c.min.z:1,x0=c.min.x,n0=c.min.y,a0=c.isBox3?c.min.z:0;else N0=O8.width,_0=O8.height,y0=O8.depth||1,x0=0,n0=0,a0=0;if(n!==null)h0=n.x,W8=n.y,N8=n.z;else h0=0,W8=0,N8=0;let i8=i0.convert(h.format),X8=i0.convert(h.type),b0;if(h.isData3DTexture)j0.setTexture3D(h,0),b0=w.TEXTURE_3D;else if(h.isDataArrayTexture||h.isCompressedArrayTexture)j0.setTexture2DArray(h,0),b0=w.TEXTURE_2D_ARRAY;else j0.setTexture2D(h,0),b0=w.TEXTURE_2D;w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,h.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,h.unpackAlignment);let f5=w.getParameter(w.UNPACK_ROW_LENGTH),H8=w.getParameter(w.UNPACK_IMAGE_HEIGHT),E5=w.getParameter(w.UNPACK_SKIP_PIXELS),h6=w.getParameter(w.UNPACK_SKIP_ROWS),e8=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,O8.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,O8.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,x0),w.pixelStorei(w.UNPACK_SKIP_ROWS,n0),w.pixelStorei(w.UNPACK_SKIP_IMAGES,a0);let R9=A.isDataArrayTexture||A.isData3DTexture,R8=h.isDataArrayTexture||h.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let P5=A0.get(A),M9=A0.get(h),X5=A0.get(P5.__renderTarget),i5=A0.get(M9.__renderTarget);U0.bindFramebuffer(w.READ_FRAMEBUFFER,X5.__webglFramebuffer),U0.bindFramebuffer(w.DRAW_FRAMEBUFFER,i5.__webglFramebuffer);for(let a5=0;a5<y0;a5++){if(R9)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,A0.get(A).__webglTexture,x,a0+a5);if(A.isDepthTexture){if(R8)w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,A0.get(h).__webglTexture,x,N8+a5);w.blitFramebuffer(x0,n0,N0,_0,h0,W8,N0,_0,w.DEPTH_BUFFER_BIT,w.NEAREST)}else if(R8)w.copyTexSubImage3D(b0,x,h0,W8,N8+a5,x0,n0,N0,_0);else w.copyTexSubImage2D(b0,x,h0,W8,N8+a5,x0,n0,N0,_0)}U0.bindFramebuffer(w.READ_FRAMEBUFFER,null),U0.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(R8)if(A.isDataTexture||A.isData3DTexture)w.texSubImage3D(b0,x,h0,W8,N8,N0,_0,y0,i8,X8,O8.data);else if(h.isCompressedArrayTexture)w.compressedTexSubImage3D(b0,x,h0,W8,N8,N0,_0,y0,i8,O8.data);else w.texSubImage3D(b0,x,h0,W8,N8,N0,_0,y0,i8,X8,O8);else if(A.isDataTexture)w.texSubImage2D(w.TEXTURE_2D,x,h0,W8,N0,_0,i8,X8,O8.data);else if(A.isCompressedTexture)w.compressedTexSubImage2D(w.TEXTURE_2D,x,h0,W8,O8.width,O8.height,i8,O8.data);else w.texSubImage2D(w.TEXTURE_2D,x,h0,W8,N0,_0,i8,X8,O8);if(w.pixelStorei(w.UNPACK_ROW_LENGTH,f5),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,H8),w.pixelStorei(w.UNPACK_SKIP_PIXELS,E5),w.pixelStorei(w.UNPACK_SKIP_ROWS,h6),w.pixelStorei(w.UNPACK_SKIP_IMAGES,e8),x===0&&h.generateMipmaps)w.generateMipmap(b0);U0.unbindTexture()},this.copyTextureToTexture3D=function(A,h,c=null,n=null,x=0){if(A.isTexture!==!0)S9("WebGLRenderer: copyTextureToTexture3D function signature has changed."),c=arguments[0]||null,n=arguments[1]||null,A=arguments[2],h=arguments[3],x=arguments[4]||0;return S9('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,h,c,n,x)},this.initRenderTarget=function(A){if(A0.get(A).__webglFramebuffer===void 0)j0.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)j0.setTextureCube(A,0);else if(A.isData3DTexture)j0.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)j0.setTexture2DArray(A,0);else j0.setTexture2D(A,0);U0.unbindTexture()},this.resetState=function(){k=0,C=0,_=null,U0.reset(),J8.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Z=this.getContext();Z.drawingBufferColorspace=Q8._getDrawingBufferColorSpace(J),Z.unpackColorSpace=Q8._getUnpackColorSpace()}}class KJ{constructor(J,Z=0.00025){this.isFogExp2=!0,this.name="",this.color=new z0(J),this.density=Z}clone(){return new KJ(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class n9 extends M8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new w5,this.environmentIntensity=1,this.environmentRotation=new w5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Z){if(super.copy(J,Z),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Z=super.toJSON(J);if(this.fog!==null)Z.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Z.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Z.object.backgroundIntensity=this.backgroundIntensity;if(Z.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Z.object.environmentIntensity=this.environmentIntensity;return Z.object.environmentRotation=this.environmentRotation.toArray(),Z}}class CZ{constructor(J,Z){this.isInterleavedBuffer=!0,this.array=J,this.stride=Z,this.count=J!==void 0?J.length/Z:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=I5()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Z,Q){J*=this.stride,Q*=Z.stride;for(let $=0,W=this.stride;$<W;$++)this.array[J+$]=Z.array[Q+$];return this}set(J,Z=0){return this.array.set(J,Z),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=I5();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let Z=new this.array.constructor(J.arrayBuffers[this.array.buffer._uuid]),Q=new this.constructor(Z,this.stride);return Q.setUsage(this.usage),Q}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=I5();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var c8=new I;class g9{constructor(J,Z,Q,$=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Z,this.offset=Q,this.normalized=$}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Z=0,Q=this.data.count;Z<Q;Z++)c8.fromBufferAttribute(this,Z),c8.applyMatrix4(J),this.setXYZ(Z,c8.x,c8.y,c8.z);return this}applyNormalMatrix(J){for(let Z=0,Q=this.count;Z<Q;Z++)c8.fromBufferAttribute(this,Z),c8.applyNormalMatrix(J),this.setXYZ(Z,c8.x,c8.y,c8.z);return this}transformDirection(J){for(let Z=0,Q=this.count;Z<Q;Z++)c8.fromBufferAttribute(this,Z),c8.transformDirection(J),this.setXYZ(Z,c8.x,c8.y,c8.z);return this}getComponent(J,Z){let Q=this.array[J*this.data.stride+this.offset+Z];if(this.normalized)Q=R5(Q,this.array);return Q}setComponent(J,Z,Q){if(this.normalized)Q=G8(Q,this.array);return this.data.array[J*this.data.stride+this.offset+Z]=Q,this}setX(J,Z){if(this.normalized)Z=G8(Z,this.array);return this.data.array[J*this.data.stride+this.offset]=Z,this}setY(J,Z){if(this.normalized)Z=G8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+1]=Z,this}setZ(J,Z){if(this.normalized)Z=G8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+2]=Z,this}setW(J,Z){if(this.normalized)Z=G8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+3]=Z,this}getX(J){let Z=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Z=R5(Z,this.array);return Z}getY(J){let Z=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Z=R5(Z,this.array);return Z}getZ(J){let Z=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Z=R5(Z,this.array);return Z}getW(J){let Z=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Z=R5(Z,this.array);return Z}setXY(J,Z,Q){if(J=J*this.data.stride+this.offset,this.normalized)Z=G8(Z,this.array),Q=G8(Q,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this}setXYZ(J,Z,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Z=G8(Z,this.array),Q=G8(Q,this.array),$=G8($,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this.data.array[J+2]=$,this}setXYZW(J,Z,Q,$,W){if(J=J*this.data.stride+this.offset,this.normalized)Z=G8(Z,this.array),Q=G8(Q,this.array),$=G8($,this.array),W=G8(W,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this.data.array[J+2]=$,this.data.array[J+3]=W,this}clone(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Z=[];for(let Q=0;Q<this.count;Q++){let $=Q*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Z.push(this.data.array[$+W])}return new z8(new this.array.constructor(Z),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new g9(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Z=[];for(let Q=0;Q<this.count;Q++){let $=Q*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Z.push(this.data.array[$+W])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Z,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class A6 extends m5{static get type(){return"SpriteMaterial"}constructor(J){super();this.isSpriteMaterial=!0,this.color=new z0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var r6,C9=new I,t6=new I,e6=new I,J9=new r,P9=new r,YW=new Y8,j7=new I,A9=new I,f7=new I,X$=new r,ZZ=new r,H$=new r;class X9 extends M8{constructor(J=new A6){super();if(this.isSprite=!0,this.type="Sprite",r6===void 0){r6=new q8;let Z=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),Q=new CZ(Z,5);r6.setIndex([0,1,2,0,2,3]),r6.setAttribute("position",new g9(Q,3,0,!1)),r6.setAttribute("uv",new g9(Q,2,3,!1))}this.geometry=r6,this.material=J,this.center=new r(0.5,0.5)}raycast(J,Z){if(J.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(t6.setFromMatrixScale(this.matrixWorld),YW.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),e6.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)t6.multiplyScalar(-e6.z);let Q=this.material.rotation,$,W;if(Q!==0)W=Math.cos(Q),$=Math.sin(Q);let Y=this.center;y7(j7.set(-0.5,-0.5,0),e6,Y,t6,$,W),y7(A9.set(0.5,-0.5,0),e6,Y,t6,$,W),y7(f7.set(0.5,0.5,0),e6,Y,t6,$,W),X$.set(0,0),ZZ.set(1,0),H$.set(1,1);let K=J.ray.intersectTriangle(j7,A9,f7,!1,C9);if(K===null){if(y7(A9.set(-0.5,0.5,0),e6,Y,t6,$,W),ZZ.set(0,1),K=J.ray.intersectTriangle(j7,f7,A9,!1,C9),K===null)return}let X=J.ray.origin.distanceTo(C9);if(X<J.near||X>J.far)return;Z.push({distance:X,point:C9.clone(),uv:q5.getInterpolation(C9,j7,A9,f7,X$,ZZ,H$,new r),face:null,object:this})}copy(J,Z){if(super.copy(J,Z),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}}function y7(J,Z,Q,$,W,Y){if(J9.subVectors(J,Q).addScalar(0.5).multiply($),W!==void 0)P9.x=Y*J9.x-W*J9.y,P9.y=W*J9.x+Y*J9.y;else P9.copy(J9);J.copy(Z),J.x+=P9.x,J.y+=P9.y,J.applyMatrix4(YW)}class KW extends m8{constructor(J=null,Z=1,Q=1,$,W,Y,K,X,H=1003,q=1003,G,V){super(null,Y,K,X,H,q,$,W,G,V);this.isDataTexture=!0,this.image={data:J,width:Z,height:Q},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class s7 extends z8{constructor(J,Z,Q,$=1){super(J,Z,Q);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=$}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var Z9=new Y8,q$=new Y8,x7=[],G$=new Y6,LH=new Y8,k9=new W0,I9=new K6;class H9 extends W0{constructor(J,Z,Q){super(J,Z);this.isInstancedMesh=!0,this.instanceMatrix=new s7(new Float32Array(Q*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Q,this.boundingBox=null,this.boundingSphere=null;for(let $=0;$<Q;$++)this.setMatrixAt($,LH)}computeBoundingBox(){let J=this.geometry,Z=this.count;if(this.boundingBox===null)this.boundingBox=new Y6;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let Q=0;Q<Z;Q++)this.getMatrixAt(Q,Z9),G$.copy(J.boundingBox).applyMatrix4(Z9),this.boundingBox.union(G$)}computeBoundingSphere(){let J=this.geometry,Z=this.count;if(this.boundingSphere===null)this.boundingSphere=new K6;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Q=0;Q<Z;Q++)this.getMatrixAt(Q,Z9),I9.copy(J.boundingSphere).applyMatrix4(Z9),this.boundingSphere.union(I9)}copy(J,Z){if(super.copy(J,Z),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Z){Z.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Z){Z.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Z){let Q=Z.morphTargetInfluences,$=this.morphTexture.source.data.data,W=Q.length+1,Y=J*W+1;for(let K=0;K<Q.length;K++)Q[K]=$[Y+K]}raycast(J,Z){let Q=this.matrixWorld,$=this.count;if(k9.geometry=this.geometry,k9.material=this.material,k9.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(I9.copy(this.boundingSphere),I9.applyMatrix4(Q),J.ray.intersectsSphere(I9)===!1)return;for(let W=0;W<$;W++){this.getMatrixAt(W,Z9),q$.multiplyMatrices(Q,Z9),k9.matrixWorld=q$,k9.raycast(J,x7);for(let Y=0,K=x7.length;Y<K;Y++){let X=x7[Y];X.instanceId=W,X.object=this,Z.push(X)}x7.length=0}}setColorAt(J,Z){if(this.instanceColor===null)this.instanceColor=new s7(new Float32Array(this.instanceMatrix.count*3).fill(1),3);Z.toArray(this.instanceColor.array,J*3)}setMatrixAt(J,Z){Z.toArray(this.instanceMatrix.array,J*16)}setMorphAt(J,Z){let Q=Z.morphTargetInfluences,$=Q.length+1;if(this.morphTexture===null)this.morphTexture=new KW(new Float32Array($*this.count),$,this.count,1028,1015);let W=this.morphTexture.source.data.data,Y=0;for(let H=0;H<Q.length;H++)Y+=Q[H];let K=this.geometry.morphTargetsRelative?1:1-Y,X=$*J;W[X]=K,W.set(Q,X+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class XJ extends m5{static get type(){return"LineBasicMaterial"}constructor(J){super();this.isLineBasicMaterial=!0,this.color=new z0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var o7=new I,i7=new I,U$=new Y8,w9=new d9,h7=new K6,QZ=new I,V$=new I;class XW extends M8{constructor(J=new q8,Z=new XJ){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){return super.copy(J,Z),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Z=J.attributes.position,Q=[0];for(let $=1,W=Z.count;$<W;$++)o7.fromBufferAttribute(Z,$-1),i7.fromBufferAttribute(Z,$),Q[$]=Q[$-1],Q[$]+=o7.distanceTo(i7);J.setAttribute("lineDistance",new d0(Q,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(J,Z){let Q=this.geometry,$=this.matrixWorld,W=J.params.Line.threshold,Y=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(h7.copy(Q.boundingSphere),h7.applyMatrix4($),h7.radius+=W,J.ray.intersectsSphere(h7)===!1)return;U$.copy($).invert(),w9.copy(J.ray).applyMatrix4(U$);let K=W/((this.scale.x+this.scale.y+this.scale.z)/3),X=K*K,H=this.isLineSegments?2:1,q=Q.index,V=Q.attributes.position;if(q!==null){let U=Math.max(0,Y.start),E=Math.min(q.count,Y.start+Y.count);for(let N=U,R=E-1;N<R;N+=H){let D=q.getX(N),F=q.getX(N+1),M=b7(this,J,w9,X,D,F);if(M)Z.push(M)}if(this.isLineLoop){let N=q.getX(E-1),R=q.getX(U),D=b7(this,J,w9,X,N,R);if(D)Z.push(D)}}else{let U=Math.max(0,Y.start),E=Math.min(V.count,Y.start+Y.count);for(let N=U,R=E-1;N<R;N+=H){let D=b7(this,J,w9,X,N,N+1);if(D)Z.push(D)}if(this.isLineLoop){let N=b7(this,J,w9,X,E-1,U);if(N)Z.push(N)}}}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let K=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=W}}}}}function b7(J,Z,Q,$,W,Y){let K=J.geometry.attributes.position;if(o7.fromBufferAttribute(K,W),i7.fromBufferAttribute(K,Y),Q.distanceSqToSegment(o7,i7,QZ,V$)>$)return;QZ.applyMatrix4(J.matrixWorld);let H=Z.ray.origin.distanceTo(QZ);if(H<Z.near||H>Z.far)return;return{distance:H,point:V$.clone().applyMatrix4(J.matrixWorld),index:W,face:null,faceIndex:null,barycoord:null,object:J}}var F$=new I,E$=new I;class PZ extends XW{constructor(J,Z){super(J,Z);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Z=J.attributes.position,Q=[];for(let $=0,W=Z.count;$<W;$+=2)F$.fromBufferAttribute(Z,$),E$.fromBufferAttribute(Z,$+1),Q[$]=$===0?0:Q[$-1],Q[$+1]=Q[$]+F$.distanceTo(E$);J.setAttribute("lineDistance",new d0(Q,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class HJ extends m5{static get type(){return"PointsMaterial"}constructor(J){super();this.isPointsMaterial=!0,this.color=new z0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var D$=new Y8,qZ=new d9,p7=new K6,g7=new I;class s9 extends M8{constructor(J=new q8,Z=new HJ){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){return super.copy(J,Z),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}raycast(J,Z){let Q=this.geometry,$=this.matrixWorld,W=J.params.Points.threshold,Y=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(p7.copy(Q.boundingSphere),p7.applyMatrix4($),p7.radius+=W,J.ray.intersectsSphere(p7)===!1)return;D$.copy($).invert(),qZ.copy(J.ray).applyMatrix4(D$);let K=W/((this.scale.x+this.scale.y+this.scale.z)/3),X=K*K,H=Q.index,G=Q.attributes.position;if(H!==null){let V=Math.max(0,Y.start),U=Math.min(H.count,Y.start+Y.count);for(let E=V,N=U;E<N;E++){let R=H.getX(E);g7.fromBufferAttribute(G,R),N$(g7,R,X,$,J,Z,this)}}else{let V=Math.max(0,Y.start),U=Math.min(G.count,Y.start+Y.count);for(let E=V,N=U;E<N;E++)g7.fromBufferAttribute(G,E),N$(g7,E,X,$,J,Z,this)}}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let K=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=W}}}}}function N$(J,Z,Q,$,W,Y,K){let X=qZ.distanceSqToPoint(J);if(X<Q){let H=new I;qZ.closestPointToPoint(J,H),H.applyMatrix4($);let q=W.ray.origin.distanceTo(H);if(q<W.near||q>W.far)return;Y.push({distance:q,distanceToRay:Math.sqrt(X),point:H,index:Z,face:null,faceIndex:null,barycoord:null,object:K})}}class o9 extends m8{constructor(J,Z,Q,$,W,Y,K,X,H){super(J,Z,Q,$,W,Y,K,X,H);this.isCanvasTexture=!0,this.needsUpdate=!0}}class M5{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Z){let Q=this.getUtoTmapping(J);return this.getPoint(Q,Z)}getPoints(J=5){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPoint(Q/J));return Z}getSpacedPoints(J=5){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPointAt(Q/J));return Z}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Z=[],Q,$=this.getPoint(0),W=0;Z.push(0);for(let Y=1;Y<=J;Y++)Q=this.getPoint(Y/J),W+=Q.distanceTo($),Z.push(W),$=Q;return this.cacheArcLengths=Z,Z}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Z){let Q=this.getLengths(),$=0,W=Q.length,Y;if(Z)Y=Z;else Y=J*Q[W-1];let K=0,X=W-1,H;while(K<=X)if($=Math.floor(K+(X-K)/2),H=Q[$]-Y,H<0)K=$+1;else if(H>0)X=$-1;else{X=$;break}if($=X,Q[$]===Y)return $/(W-1);let q=Q[$],V=Q[$+1]-q,U=(Y-q)/V;return($+U)/(W-1)}getTangent(J,Z){let $=J-0.0001,W=J+0.0001;if($<0)$=0;if(W>1)W=1;let Y=this.getPoint($),K=this.getPoint(W),X=Z||(Y.isVector2?new r:new I);return X.copy(K).sub(Y).normalize(),X}getTangentAt(J,Z){let Q=this.getUtoTmapping(J);return this.getTangent(Q,Z)}computeFrenetFrames(J,Z){let Q=new I,$=[],W=[],Y=[],K=new I,X=new Y8;for(let U=0;U<=J;U++){let E=U/J;$[U]=this.getTangentAt(E,new I)}W[0]=new I,Y[0]=new I;let H=Number.MAX_VALUE,q=Math.abs($[0].x),G=Math.abs($[0].y),V=Math.abs($[0].z);if(q<=H)H=q,Q.set(1,0,0);if(G<=H)H=G,Q.set(0,1,0);if(V<=H)Q.set(0,0,1);K.crossVectors($[0],Q).normalize(),W[0].crossVectors($[0],K),Y[0].crossVectors($[0],W[0]);for(let U=1;U<=J;U++){if(W[U]=W[U-1].clone(),Y[U]=Y[U-1].clone(),K.crossVectors($[U-1],$[U]),K.length()>Number.EPSILON){K.normalize();let E=Math.acos(f8($[U-1].dot($[U]),-1,1));W[U].applyMatrix4(X.makeRotationAxis(K,E))}Y[U].crossVectors($[U],W[U])}if(Z===!0){let U=Math.acos(f8(W[0].dot(W[J]),-1,1));if(U/=J,$[0].dot(K.crossVectors(W[0],W[J]))>0)U=-U;for(let E=1;E<=J;E++)W[E].applyMatrix4(X.makeRotationAxis($[E],U*E)),Y[E].crossVectors($[E],W[E])}return{tangents:$,normals:W,binormals:Y}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class qJ extends M5{constructor(J=0,Z=0,Q=1,$=1,W=0,Y=Math.PI*2,K=!1,X=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Z,this.xRadius=Q,this.yRadius=$,this.aStartAngle=W,this.aEndAngle=Y,this.aClockwise=K,this.aRotation=X}getPoint(J,Z=new r){let Q=Z,$=Math.PI*2,W=this.aEndAngle-this.aStartAngle,Y=Math.abs(W)<Number.EPSILON;while(W<0)W+=$;while(W>$)W-=$;if(W<Number.EPSILON)if(Y)W=0;else W=$;if(this.aClockwise===!0&&!Y)if(W===$)W=-$;else W=W-$;let K=this.aStartAngle+J*W,X=this.aX+this.xRadius*Math.cos(K),H=this.aY+this.yRadius*Math.sin(K);if(this.aRotation!==0){let q=Math.cos(this.aRotation),G=Math.sin(this.aRotation),V=X-this.aX,U=H-this.aY;X=V*q-U*G+this.aX,H=V*G+U*q+this.aY}return Q.set(X,H)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class HW extends qJ{constructor(J,Z,Q,$,W,Y){super(J,Z,Q,Q,$,W,Y);this.isArcCurve=!0,this.type="ArcCurve"}}function AZ(){let J=0,Z=0,Q=0,$=0;function W(Y,K,X,H){J=Y,Z=X,Q=-3*Y+3*K-2*X-H,$=2*Y-2*K+X+H}return{initCatmullRom:function(Y,K,X,H,q){W(K,X,q*(X-Y),q*(H-K))},initNonuniformCatmullRom:function(Y,K,X,H,q,G,V){let U=(K-Y)/q-(X-Y)/(q+G)+(X-K)/G,E=(X-K)/G-(H-K)/(G+V)+(H-X)/V;U*=G,E*=G,W(K,X,U,E)},calc:function(Y){let K=Y*Y,X=K*Y;return J+Z*Y+Q*K+$*X}}}var u7=new I,$Z=new AZ,WZ=new AZ,YZ=new AZ;class q9 extends M5{constructor(J=[],Z=!1,Q="centripetal",$=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Z,this.curveType=Q,this.tension=$}getPoint(J,Z=new I){let Q=Z,$=this.points,W=$.length,Y=(W-(this.closed?0:1))*J,K=Math.floor(Y),X=Y-K;if(this.closed)K+=K>0?0:(Math.floor(Math.abs(K)/W)+1)*W;else if(X===0&&K===W-1)K=W-2,X=1;let H,q;if(this.closed||K>0)H=$[(K-1)%W];else u7.subVectors($[0],$[1]).add($[0]),H=u7;let G=$[K%W],V=$[(K+1)%W];if(this.closed||K+2<W)q=$[(K+2)%W];else u7.subVectors($[W-1],$[W-2]).add($[W-1]),q=u7;if(this.curveType==="centripetal"||this.curveType==="chordal"){let U=this.curveType==="chordal"?0.5:0.25,E=Math.pow(H.distanceToSquared(G),U),N=Math.pow(G.distanceToSquared(V),U),R=Math.pow(V.distanceToSquared(q),U);if(N<0.0001)N=1;if(E<0.0001)E=N;if(R<0.0001)R=N;$Z.initNonuniformCatmullRom(H.x,G.x,V.x,q.x,E,N,R),WZ.initNonuniformCatmullRom(H.y,G.y,V.y,q.y,E,N,R),YZ.initNonuniformCatmullRom(H.z,G.z,V.z,q.z,E,N,R)}else if(this.curveType==="catmullrom")$Z.initCatmullRom(H.x,G.x,V.x,q.x,this.tension),WZ.initCatmullRom(H.y,G.y,V.y,q.y,this.tension),YZ.initCatmullRom(H.z,G.z,V.z,q.z,this.tension);return Q.set($Z.calc(X),WZ.calc(X),YZ.calc(X)),Q}copy(J){super.copy(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push($.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,Q=this.points.length;Z<Q;Z++){let $=this.points[Z];J.points.push($.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push(new I().fromArray($))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function O$(J,Z,Q,$,W){let Y=($-Z)*0.5,K=(W-Q)*0.5,X=J*J,H=J*X;return(2*Q-2*$+Y+K)*H+(-3*Q+3*$-2*Y-K)*X+Y*J+Q}function CH(J,Z){let Q=1-J;return Q*Q*Z}function PH(J,Z){return 2*(1-J)*J*Z}function AH(J,Z){return J*J*Z}function x9(J,Z,Q,$){return CH(J,Z)+PH(J,Q)+AH(J,$)}function kH(J,Z){let Q=1-J;return Q*Q*Q*Z}function IH(J,Z){let Q=1-J;return 3*Q*Q*J*Z}function wH(J,Z){return 3*(1-J)*J*J*Z}function TH(J,Z){return J*J*J*Z}function h9(J,Z,Q,$,W){return kH(J,Z)+IH(J,Q)+wH(J,$)+TH(J,W)}class kZ extends M5{constructor(J=new r,Z=new r,Q=new r,$=new r){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Z,this.v2=Q,this.v3=$}getPoint(J,Z=new r){let Q=Z,$=this.v0,W=this.v1,Y=this.v2,K=this.v3;return Q.set(h9(J,$.x,W.x,Y.x,K.x),h9(J,$.y,W.y,Y.y,K.y)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class qW extends M5{constructor(J=new I,Z=new I,Q=new I,$=new I){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Z,this.v2=Q,this.v3=$}getPoint(J,Z=new I){let Q=Z,$=this.v0,W=this.v1,Y=this.v2,K=this.v3;return Q.set(h9(J,$.x,W.x,Y.x,K.x),h9(J,$.y,W.y,Y.y,K.y),h9(J,$.z,W.z,Y.z,K.z)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class IZ extends M5{constructor(J=new r,Z=new r){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Z}getPoint(J,Z=new r){let Q=Z;if(J===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar(J).add(this.v1);return Q}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new r){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class GW extends M5{constructor(J=new I,Z=new I){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Z}getPoint(J,Z=new I){let Q=Z;if(J===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar(J).add(this.v1);return Q}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new I){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class wZ extends M5{constructor(J=new r,Z=new r,Q=new r){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Z,this.v2=Q}getPoint(J,Z=new r){let Q=Z,$=this.v0,W=this.v1,Y=this.v2;return Q.set(x9(J,$.x,W.x,Y.x),x9(J,$.y,W.y,Y.y)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class TZ extends M5{constructor(J=new I,Z=new I,Q=new I){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Z,this.v2=Q}getPoint(J,Z=new I){let Q=Z,$=this.v0,W=this.v1,Y=this.v2;return Q.set(x9(J,$.x,W.x,Y.x),x9(J,$.y,W.y,Y.y),x9(J,$.z,W.z,Y.z)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class SZ extends M5{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Z=new r){let Q=Z,$=this.points,W=($.length-1)*J,Y=Math.floor(W),K=W-Y,X=$[Y===0?Y:Y-1],H=$[Y],q=$[Y>$.length-2?$.length-1:Y+1],G=$[Y>$.length-3?$.length-1:Y+2];return Q.set(O$(K,X.x,H.x,q.x,G.x),O$(K,X.y,H.y,q.y,G.y)),Q}copy(J){super.copy(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push($.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,Q=this.points.length;Z<Q;Z++){let $=this.points[Z];J.points.push($.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push(new r().fromArray($))}return this}}var a7=Object.freeze({__proto__:null,ArcCurve:HW,CatmullRomCurve3:q9,CubicBezierCurve:kZ,CubicBezierCurve3:qW,EllipseCurve:qJ,LineCurve:IZ,LineCurve3:GW,QuadraticBezierCurve:wZ,QuadraticBezierCurve3:TZ,SplineCurve:SZ});class UW extends M5{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Z=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Z)){let Q=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new a7[Q](Z,J))}return this}getPoint(J,Z){let Q=J*this.getLength(),$=this.getCurveLengths(),W=0;while(W<$.length){if($[W]>=Q){let Y=$[W]-Q,K=this.curves[W],X=K.getLength(),H=X===0?0:1-Y/X;return K.getPointAt(H,Z)}W++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Z=0;for(let Q=0,$=this.curves.length;Q<$;Q++)Z+=this.curves[Q].getLength(),J.push(Z);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPoint(Q/J));if(this.autoClose)Z.push(Z[0]);return Z}getPoints(J=12){let Z=[],Q;for(let $=0,W=this.curves;$<W.length;$++){let Y=W[$],K=Y.isEllipseCurve?J*2:Y.isLineCurve||Y.isLineCurve3?1:Y.isSplineCurve?J*Y.points.length:J,X=Y.getPoints(K);for(let H=0;H<X.length;H++){let q=X[H];if(Q&&Q.equals(q))continue;Z.push(q),Q=q}}if(this.autoClose&&Z.length>1&&!Z[Z.length-1].equals(Z[0]))Z.push(Z[0]);return Z}copy(J){super.copy(J),this.curves=[];for(let Z=0,Q=J.curves.length;Z<Q;Z++){let $=J.curves[Z];this.curves.push($.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Z=0,Q=this.curves.length;Z<Q;Z++){let $=this.curves[Z];J.curves.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Z=0,Q=J.curves.length;Z<Q;Z++){let $=J.curves[Z];this.curves.push(new a7[$.type]().fromJSON($))}return this}}class r7 extends UW{constructor(J){super();if(this.type="Path",this.currentPoint=new r,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Z=1,Q=J.length;Z<Q;Z++)this.lineTo(J[Z].x,J[Z].y);return this}moveTo(J,Z){return this.currentPoint.set(J,Z),this}lineTo(J,Z){let Q=new IZ(this.currentPoint.clone(),new r(J,Z));return this.curves.push(Q),this.currentPoint.set(J,Z),this}quadraticCurveTo(J,Z,Q,$){let W=new wZ(this.currentPoint.clone(),new r(J,Z),new r(Q,$));return this.curves.push(W),this.currentPoint.set(Q,$),this}bezierCurveTo(J,Z,Q,$,W,Y){let K=new kZ(this.currentPoint.clone(),new r(J,Z),new r(Q,$),new r(W,Y));return this.curves.push(K),this.currentPoint.set(W,Y),this}splineThru(J){let Z=[this.currentPoint.clone()].concat(J),Q=new SZ(Z);return this.curves.push(Q),this.currentPoint.copy(J[J.length-1]),this}arc(J,Z,Q,$,W,Y){let K=this.currentPoint.x,X=this.currentPoint.y;return this.absarc(J+K,Z+X,Q,$,W,Y),this}absarc(J,Z,Q,$,W,Y){return this.absellipse(J,Z,Q,Q,$,W,Y),this}ellipse(J,Z,Q,$,W,Y,K,X){let H=this.currentPoint.x,q=this.currentPoint.y;return this.absellipse(J+H,Z+q,Q,$,W,Y,K,X),this}absellipse(J,Z,Q,$,W,Y,K,X){let H=new qJ(J,Z,Q,$,W,Y,K,X);if(this.curves.length>0){let G=H.getPoint(0);if(!G.equals(this.currentPoint))this.lineTo(G.x,G.y)}this.curves.push(H);let q=H.getPoint(1);return this.currentPoint.copy(q),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class H6 extends q8{constructor(J=[new r(0,-0.5),new r(0.5,0),new r(0,0.5)],Z=12,Q=0,$=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Z,phiStart:Q,phiLength:$},Z=Math.floor(Z),$=f8($,0,Math.PI*2);let W=[],Y=[],K=[],X=[],H=[],q=1/Z,G=new I,V=new r,U=new I,E=new I,N=new I,R=0,D=0;for(let F=0;F<=J.length-1;F++)switch(F){case 0:R=J[F+1].x-J[F].x,D=J[F+1].y-J[F].y,U.x=D*1,U.y=-R,U.z=D*0,N.copy(U),U.normalize(),X.push(U.x,U.y,U.z);break;case J.length-1:X.push(N.x,N.y,N.z);break;default:R=J[F+1].x-J[F].x,D=J[F+1].y-J[F].y,U.x=D*1,U.y=-R,U.z=D*0,E.copy(U),U.x+=N.x,U.y+=N.y,U.z+=N.z,U.normalize(),X.push(U.x,U.y,U.z),N.copy(E)}for(let F=0;F<=Z;F++){let M=Q+F*q*$,O=Math.sin(M),B=Math.cos(M);for(let k=0;k<=J.length-1;k++){G.x=J[k].x*O,G.y=J[k].y,G.z=J[k].x*B,Y.push(G.x,G.y,G.z),V.x=F/Z,V.y=k/(J.length-1),K.push(V.x,V.y);let C=X[3*k+0]*O,_=X[3*k+1],T=X[3*k+0]*B;H.push(C,_,T)}}for(let F=0;F<Z;F++)for(let M=0;M<J.length-1;M++){let O=M+F*J.length,B=O,k=O+J.length,C=O+J.length+1,_=O+1;W.push(B,k,_),W.push(C,_,k)}this.setIndex(W),this.setAttribute("position",new d0(Y,3)),this.setAttribute("uv",new d0(K,2)),this.setAttribute("normal",new d0(H,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new H6(J.points,J.segments,J.phiStart,J.phiLength)}}class z5 extends H6{constructor(J=1,Z=1,Q=4,$=8){let W=new r7;W.absarc(0,-Z/2,J,Math.PI*1.5,0),W.absarc(0,Z/2,J,0,Math.PI*0.5);super(W.getPoints(Q),$);this.type="CapsuleGeometry",this.parameters={radius:J,length:Z,capSegments:Q,radialSegments:$}}static fromJSON(J){return new z5(J.radius,J.length,J.capSegments,J.radialSegments)}}class Q5 extends q8{constructor(J=1,Z=32,Q=0,$=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Z,thetaStart:Q,thetaLength:$},Z=Math.max(3,Z);let W=[],Y=[],K=[],X=[],H=new I,q=new r;Y.push(0,0,0),K.push(0,0,1),X.push(0.5,0.5);for(let G=0,V=3;G<=Z;G++,V+=3){let U=Q+G/Z*$;H.x=J*Math.cos(U),H.y=J*Math.sin(U),Y.push(H.x,H.y,H.z),K.push(0,0,1),q.x=(Y[V]/J+1)/2,q.y=(Y[V+1]/J+1)/2,X.push(q.x,q.y)}for(let G=1;G<=Z;G++)W.push(G,G+1,0);this.setIndex(W),this.setAttribute("position",new d0(Y,3)),this.setAttribute("normal",new d0(K,3)),this.setAttribute("uv",new d0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Q5(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class E8 extends q8{constructor(J=1,Z=1,Q=1,$=32,W=1,Y=!1,K=0,X=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Z,height:Q,radialSegments:$,heightSegments:W,openEnded:Y,thetaStart:K,thetaLength:X};let H=this;$=Math.floor($),W=Math.floor(W);let q=[],G=[],V=[],U=[],E=0,N=[],R=Q/2,D=0;if(F(),Y===!1){if(J>0)M(!0);if(Z>0)M(!1)}this.setIndex(q),this.setAttribute("position",new d0(G,3)),this.setAttribute("normal",new d0(V,3)),this.setAttribute("uv",new d0(U,2));function F(){let O=new I,B=new I,k=0,C=(Z-J)/Q;for(let _=0;_<=W;_++){let T=[],z=_/W,L=z*(Z-J)+J;for(let S=0;S<=$;S++){let y=S/$,p=y*X+K,u=Math.sin(p),a=Math.cos(p);B.x=L*u,B.y=-z*Q+R,B.z=L*a,G.push(B.x,B.y,B.z),O.set(u,C,a).normalize(),V.push(O.x,O.y,O.z),U.push(y,1-z),T.push(E++)}N.push(T)}for(let _=0;_<$;_++)for(let T=0;T<W;T++){let z=N[T][_],L=N[T+1][_],S=N[T+1][_+1],y=N[T][_+1];if(J>0||T!==0)q.push(z,L,y),k+=3;if(Z>0||T!==W-1)q.push(L,S,y),k+=3}H.addGroup(D,k,0),D+=k}function M(O){let B=E,k=new r,C=new I,_=0,T=O===!0?J:Z,z=O===!0?1:-1;for(let S=1;S<=$;S++)G.push(0,R*z,0),V.push(0,z,0),U.push(0.5,0.5),E++;let L=E;for(let S=0;S<=$;S++){let p=S/$*X+K,u=Math.cos(p),a=Math.sin(p);C.x=T*a,C.y=R*z,C.z=T*u,G.push(C.x,C.y,C.z),V.push(0,z,0),k.x=u*0.5+0.5,k.y=a*0.5*z+0.5,U.push(k.x,k.y),E++}for(let S=0;S<$;S++){let y=B+S,p=L+S;if(O===!0)q.push(p,p+1,y);else q.push(p+1,p,y);_+=3}H.addGroup(D,_,O===!0?1:2),D+=_}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new E8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class k8 extends E8{constructor(J=1,Z=1,Q=32,$=1,W=!1,Y=0,K=Math.PI*2){super(0,J,Z,Q,$,W,Y,K);this.type="ConeGeometry",this.parameters={radius:J,height:Z,radialSegments:Q,heightSegments:$,openEnded:W,thetaStart:Y,thetaLength:K}}static fromJSON(J){return new k8(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class GJ extends q8{constructor(J=[],Z=[],Q=1,$=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Z,radius:Q,detail:$};let W=[],Y=[];if(K($),H(Q),q(),this.setAttribute("position",new d0(W,3)),this.setAttribute("normal",new d0(W.slice(),3)),this.setAttribute("uv",new d0(Y,2)),$===0)this.computeVertexNormals();else this.normalizeNormals();function K(F){let M=new I,O=new I,B=new I;for(let k=0;k<Z.length;k+=3)U(Z[k+0],M),U(Z[k+1],O),U(Z[k+2],B),X(M,O,B,F)}function X(F,M,O,B){let k=B+1,C=[];for(let _=0;_<=k;_++){C[_]=[];let T=F.clone().lerp(O,_/k),z=M.clone().lerp(O,_/k),L=k-_;for(let S=0;S<=L;S++)if(S===0&&_===k)C[_][S]=T;else C[_][S]=T.clone().lerp(z,S/L)}for(let _=0;_<k;_++)for(let T=0;T<2*(k-_)-1;T++){let z=Math.floor(T/2);if(T%2===0)V(C[_][z+1]),V(C[_+1][z]),V(C[_][z]);else V(C[_][z+1]),V(C[_+1][z+1]),V(C[_+1][z])}}function H(F){let M=new I;for(let O=0;O<W.length;O+=3)M.x=W[O+0],M.y=W[O+1],M.z=W[O+2],M.normalize().multiplyScalar(F),W[O+0]=M.x,W[O+1]=M.y,W[O+2]=M.z}function q(){let F=new I;for(let M=0;M<W.length;M+=3){F.x=W[M+0],F.y=W[M+1],F.z=W[M+2];let O=R(F)/2/Math.PI+0.5,B=D(F)/Math.PI+0.5;Y.push(O,1-B)}E(),G()}function G(){for(let F=0;F<Y.length;F+=6){let M=Y[F+0],O=Y[F+2],B=Y[F+4],k=Math.max(M,O,B),C=Math.min(M,O,B);if(k>0.9&&C<0.1){if(M<0.2)Y[F+0]+=1;if(O<0.2)Y[F+2]+=1;if(B<0.2)Y[F+4]+=1}}}function V(F){W.push(F.x,F.y,F.z)}function U(F,M){let O=F*3;M.x=J[O+0],M.y=J[O+1],M.z=J[O+2]}function E(){let F=new I,M=new I,O=new I,B=new I,k=new r,C=new r,_=new r;for(let T=0,z=0;T<W.length;T+=9,z+=6){F.set(W[T+0],W[T+1],W[T+2]),M.set(W[T+3],W[T+4],W[T+5]),O.set(W[T+6],W[T+7],W[T+8]),k.set(Y[z+0],Y[z+1]),C.set(Y[z+2],Y[z+3]),_.set(Y[z+4],Y[z+5]),B.copy(F).add(M).add(O).divideScalar(3);let L=R(B);N(k,z+0,F,L),N(C,z+2,M,L),N(_,z+4,O,L)}}function N(F,M,O,B){if(B<0&&F.x===1)Y[M]=F.x-1;if(O.x===0&&O.z===0)Y[M]=B/2/Math.PI+0.5}function R(F){return Math.atan2(F.z,-F.x)}function D(F){return Math.atan2(-F.y,Math.sqrt(F.x*F.x+F.z*F.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new GJ(J.vertices,J.indices,J.radius,J.details)}}class UJ extends GJ{constructor(J=1,Z=0){let Q=(1+Math.sqrt(5))/2,$=1/Q,W=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-$,-Q,0,-$,Q,0,$,-Q,0,$,Q,-$,-Q,0,-$,Q,0,$,-Q,0,$,Q,0,-Q,0,-$,Q,0,-$,-Q,0,$,Q,0,$],Y=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(W,Y,J,Z);this.type="DodecahedronGeometry",this.parameters={radius:J,detail:Z}}static fromJSON(J){return new UJ(J.radius,J.detail)}}class q6 extends r7{constructor(J){super(J);this.uuid=I5(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Z=[];for(let Q=0,$=this.holes.length;Q<$;Q++)Z[Q]=this.holes[Q].getPoints(J);return Z}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Z=0,Q=J.holes.length;Z<Q;Z++){let $=J.holes[Z];this.holes.push($.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Z=0,Q=this.holes.length;Z<Q;Z++){let $=this.holes[Z];J.holes.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Z=0,Q=J.holes.length;Z<Q;Z++){let $=J.holes[Z];this.holes.push(new r7().fromJSON($))}return this}}var SH={triangulate:function(J,Z,Q=2){let $=Z&&Z.length,W=$?Z[0]*Q:J.length,Y=VW(J,0,W,Q,!0),K=[];if(!Y||Y.next===Y.prev)return K;let X,H,q,G,V,U,E;if($)Y=xH(J,Z,Y,Q);if(J.length>80*Q){X=q=J[0],H=G=J[1];for(let N=Q;N<W;N+=Q){if(V=J[N],U=J[N+1],V<X)X=V;if(U<H)H=U;if(V>q)q=V;if(U>G)G=U}E=Math.max(q-X,G-H),E=E!==0?32767/E:0}return u9(Y,K,Q,X,H,E,0),K}};function VW(J,Z,Q,$,W){let Y,K;if(W===sH(J,Z,Q,$)>0)for(Y=Z;Y<Q;Y+=$)K=R$(Y,J[Y],J[Y+1],K);else for(Y=Q-$;Y>=Z;Y-=$)K=R$(Y,J[Y],J[Y+1],K);if(K&&VJ(K,K.next))l9(K),K=K.next;return K}function L6(J,Z){if(!J)return J;if(!Z)Z=J;let Q=J,$;do if($=!1,!Q.steiner&&(VJ(Q,Q.next)||L8(Q.prev,Q,Q.next)===0)){if(l9(Q),Q=Z=Q.prev,Q===Q.next)break;$=!0}else Q=Q.next;while($||Q!==Z);return Z}function u9(J,Z,Q,$,W,Y,K){if(!J)return;if(!K&&Y)uH(J,$,W,Y);let X=J,H,q;while(J.prev!==J.next){if(H=J.prev,q=J.next,Y?jH(J,$,W,Y):vH(J)){Z.push(H.i/Q|0),Z.push(J.i/Q|0),Z.push(q.i/Q|0),l9(J),J=q.next,X=q.next;continue}if(J=q,J===X){if(!K)u9(L6(J),Z,Q,$,W,Y,1);else if(K===1)J=fH(L6(J),Z,Q),u9(J,Z,Q,$,W,Y,2);else if(K===2)yH(J,Z,Q,$,W,Y);break}}}function vH(J){let Z=J.prev,Q=J,$=J.next;if(L8(Z,Q,$)>=0)return!1;let W=Z.x,Y=Q.x,K=$.x,X=Z.y,H=Q.y,q=$.y,G=W<Y?W<K?W:K:Y<K?Y:K,V=X<H?X<q?X:q:H<q?H:q,U=W>Y?W>K?W:K:Y>K?Y:K,E=X>H?X>q?X:q:H>q?H:q,N=$.next;while(N!==Z){if(N.x>=G&&N.x<=U&&N.y>=V&&N.y<=E&&$9(W,X,Y,H,K,q,N.x,N.y)&&L8(N.prev,N,N.next)>=0)return!1;N=N.next}return!0}function jH(J,Z,Q,$){let W=J.prev,Y=J,K=J.next;if(L8(W,Y,K)>=0)return!1;let X=W.x,H=Y.x,q=K.x,G=W.y,V=Y.y,U=K.y,E=X<H?X<q?X:q:H<q?H:q,N=G<V?G<U?G:U:V<U?V:U,R=X>H?X>q?X:q:H>q?H:q,D=G>V?G>U?G:U:V>U?V:U,F=GZ(E,N,Z,Q,$),M=GZ(R,D,Z,Q,$),O=J.prevZ,B=J.nextZ;while(O&&O.z>=F&&B&&B.z<=M){if(O.x>=E&&O.x<=R&&O.y>=N&&O.y<=D&&O!==W&&O!==K&&$9(X,G,H,V,q,U,O.x,O.y)&&L8(O.prev,O,O.next)>=0)return!1;if(O=O.prevZ,B.x>=E&&B.x<=R&&B.y>=N&&B.y<=D&&B!==W&&B!==K&&$9(X,G,H,V,q,U,B.x,B.y)&&L8(B.prev,B,B.next)>=0)return!1;B=B.nextZ}while(O&&O.z>=F){if(O.x>=E&&O.x<=R&&O.y>=N&&O.y<=D&&O!==W&&O!==K&&$9(X,G,H,V,q,U,O.x,O.y)&&L8(O.prev,O,O.next)>=0)return!1;O=O.prevZ}while(B&&B.z<=M){if(B.x>=E&&B.x<=R&&B.y>=N&&B.y<=D&&B!==W&&B!==K&&$9(X,G,H,V,q,U,B.x,B.y)&&L8(B.prev,B,B.next)>=0)return!1;B=B.nextZ}return!0}function fH(J,Z,Q){let $=J;do{let W=$.prev,Y=$.next.next;if(!VJ(W,Y)&&FW(W,$,$.next,Y)&&m9(W,Y)&&m9(Y,W))Z.push(W.i/Q|0),Z.push($.i/Q|0),Z.push(Y.i/Q|0),l9($),l9($.next),$=J=Y;$=$.next}while($!==J);return L6($)}function yH(J,Z,Q,$,W,Y){let K=J;do{let X=K.next.next;while(X!==K.prev){if(K.i!==X.i&&dH(K,X)){let H=EW(K,X);K=L6(K,K.next),H=L6(H,H.next),u9(K,Z,Q,$,W,Y,0),u9(H,Z,Q,$,W,Y,0);return}X=X.next}K=K.next}while(K!==J)}function xH(J,Z,Q,$){let W=[],Y,K,X,H,q;for(Y=0,K=Z.length;Y<K;Y++){if(X=Z[Y]*$,H=Y<K-1?Z[Y+1]*$:J.length,q=VW(J,X,H,$,!1),q===q.next)q.steiner=!0;W.push(lH(q))}W.sort(hH);for(Y=0;Y<W.length;Y++)Q=bH(W[Y],Q);return Q}function hH(J,Z){return J.x-Z.x}function bH(J,Z){let Q=pH(J,Z);if(!Q)return Z;let $=EW(Q,J);return L6($,$.next),L6(Q,Q.next)}function pH(J,Z){let Q=Z,$=-1/0,W,Y=J.x,K=J.y;do{if(K<=Q.y&&K>=Q.next.y&&Q.next.y!==Q.y){let U=Q.x+(K-Q.y)*(Q.next.x-Q.x)/(Q.next.y-Q.y);if(U<=Y&&U>$){if($=U,W=Q.x<Q.next.x?Q:Q.next,U===Y)return W}}Q=Q.next}while(Q!==Z);if(!W)return null;let X=W,H=W.x,q=W.y,G=1/0,V;Q=W;do{if(Y>=Q.x&&Q.x>=H&&Y!==Q.x&&$9(K<q?Y:$,K,H,q,K<q?$:Y,K,Q.x,Q.y)){if(V=Math.abs(K-Q.y)/(Y-Q.x),m9(Q,J)&&(V<G||V===G&&(Q.x>W.x||Q.x===W.x&&gH(W,Q))))W=Q,G=V}Q=Q.next}while(Q!==X);return W}function gH(J,Z){return L8(J.prev,J,Z.prev)<0&&L8(Z.next,J,J.next)<0}function uH(J,Z,Q,$){let W=J;do{if(W.z===0)W.z=GZ(W.x,W.y,Z,Q,$);W.prevZ=W.prev,W.nextZ=W.next,W=W.next}while(W!==J);W.prevZ.nextZ=null,W.prevZ=null,mH(W)}function mH(J){let Z,Q,$,W,Y,K,X,H,q=1;do{Q=J,J=null,Y=null,K=0;while(Q){K++,$=Q,X=0;for(Z=0;Z<q;Z++)if(X++,$=$.nextZ,!$)break;H=q;while(X>0||H>0&&$){if(X!==0&&(H===0||!$||Q.z<=$.z))W=Q,Q=Q.nextZ,X--;else W=$,$=$.nextZ,H--;if(Y)Y.nextZ=W;else J=W;W.prevZ=Y,Y=W}Q=$}Y.nextZ=null,q*=2}while(K>1);return J}function GZ(J,Z,Q,$,W){return J=(J-Q)*W|0,Z=(Z-$)*W|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Z=(Z|Z<<8)&16711935,Z=(Z|Z<<4)&252645135,Z=(Z|Z<<2)&858993459,Z=(Z|Z<<1)&1431655765,J|Z<<1}function lH(J){let Z=J,Q=J;do{if(Z.x<Q.x||Z.x===Q.x&&Z.y<Q.y)Q=Z;Z=Z.next}while(Z!==J);return Q}function $9(J,Z,Q,$,W,Y,K,X){return(W-K)*(Z-X)>=(J-K)*(Y-X)&&(J-K)*($-X)>=(Q-K)*(Z-X)&&(Q-K)*(Y-X)>=(W-K)*($-X)}function dH(J,Z){return J.next.i!==Z.i&&J.prev.i!==Z.i&&!cH(J,Z)&&(m9(J,Z)&&m9(Z,J)&&nH(J,Z)&&(L8(J.prev,J,Z.prev)||L8(J,Z.prev,Z))||VJ(J,Z)&&L8(J.prev,J,J.next)>0&&L8(Z.prev,Z,Z.next)>0)}function L8(J,Z,Q){return(Z.y-J.y)*(Q.x-Z.x)-(Z.x-J.x)*(Q.y-Z.y)}function VJ(J,Z){return J.x===Z.x&&J.y===Z.y}function FW(J,Z,Q,$){let W=l7(L8(J,Z,Q)),Y=l7(L8(J,Z,$)),K=l7(L8(Q,$,J)),X=l7(L8(Q,$,Z));if(W!==Y&&K!==X)return!0;if(W===0&&m7(J,Q,Z))return!0;if(Y===0&&m7(J,$,Z))return!0;if(K===0&&m7(Q,J,$))return!0;if(X===0&&m7(Q,Z,$))return!0;return!1}function m7(J,Z,Q){return Z.x<=Math.max(J.x,Q.x)&&Z.x>=Math.min(J.x,Q.x)&&Z.y<=Math.max(J.y,Q.y)&&Z.y>=Math.min(J.y,Q.y)}function l7(J){return J>0?1:J<0?-1:0}function cH(J,Z){let Q=J;do{if(Q.i!==J.i&&Q.next.i!==J.i&&Q.i!==Z.i&&Q.next.i!==Z.i&&FW(Q,Q.next,J,Z))return!0;Q=Q.next}while(Q!==J);return!1}function m9(J,Z){return L8(J.prev,J,J.next)<0?L8(J,Z,J.next)>=0&&L8(J,J.prev,Z)>=0:L8(J,Z,J.prev)<0||L8(J,J.next,Z)<0}function nH(J,Z){let Q=J,$=!1,W=(J.x+Z.x)/2,Y=(J.y+Z.y)/2;do{if(Q.y>Y!==Q.next.y>Y&&Q.next.y!==Q.y&&W<(Q.next.x-Q.x)*(Y-Q.y)/(Q.next.y-Q.y)+Q.x)$=!$;Q=Q.next}while(Q!==J);return $}function EW(J,Z){let Q=new UZ(J.i,J.x,J.y),$=new UZ(Z.i,Z.x,Z.y),W=J.next,Y=Z.prev;return J.next=Z,Z.prev=J,Q.next=W,W.prev=Q,$.next=Q,Q.prev=$,Y.next=$,$.prev=Y,$}function R$(J,Z,Q,$){let W=new UZ(J,Z,Q);if(!$)W.prev=W,W.next=W;else W.next=$.next,W.prev=$,$.next.prev=W,$.next=W;return W}function l9(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function UZ(J,Z,Q){this.i=J,this.x=Z,this.y=Q,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function sH(J,Z,Q,$){let W=0;for(let Y=Z,K=Q-$;Y<Q;Y+=$)W+=(J[K]-J[Y])*(J[Y+1]+J[K+1]),K=Y;return W}class $6{static area(J){let Z=J.length,Q=0;for(let $=Z-1,W=0;W<Z;$=W++)Q+=J[$].x*J[W].y-J[W].x*J[$].y;return Q*0.5}static isClockWise(J){return $6.area(J)<0}static triangulateShape(J,Z){let Q=[],$=[],W=[];M$(J),z$(Q,J);let Y=J.length;Z.forEach(M$);for(let X=0;X<Z.length;X++)$.push(Y),Y+=Z[X].length,z$(Q,Z[X]);let K=SH.triangulate(Q,$);for(let X=0;X<K.length;X+=3)W.push(K.slice(X,X+3));return W}}function M$(J){let Z=J.length;if(Z>2&&J[Z-1].equals(J[0]))J.pop()}function z$(J,Z){for(let Q=0;Q<Z.length;Q++)J.push(Z[Q].x),J.push(Z[Q].y)}class i9 extends q8{constructor(J=new q6([new r(0.5,0.5),new r(-0.5,0.5),new r(-0.5,-0.5),new r(0.5,-0.5)]),Z={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Z},J=Array.isArray(J)?J:[J];let Q=this,$=[],W=[];for(let K=0,X=J.length;K<X;K++){let H=J[K];Y(H)}this.setAttribute("position",new d0($,3)),this.setAttribute("uv",new d0(W,2)),this.computeVertexNormals();function Y(K){let X=[],H=Z.curveSegments!==void 0?Z.curveSegments:12,q=Z.steps!==void 0?Z.steps:1,G=Z.depth!==void 0?Z.depth:1,V=Z.bevelEnabled!==void 0?Z.bevelEnabled:!0,U=Z.bevelThickness!==void 0?Z.bevelThickness:0.2,E=Z.bevelSize!==void 0?Z.bevelSize:U-0.1,N=Z.bevelOffset!==void 0?Z.bevelOffset:0,R=Z.bevelSegments!==void 0?Z.bevelSegments:3,D=Z.extrudePath,F=Z.UVGenerator!==void 0?Z.UVGenerator:oH,M,O=!1,B,k,C,_;if(D)M=D.getSpacedPoints(q),O=!0,V=!1,B=D.computeFrenetFrames(q,!1),k=new I,C=new I,_=new I;if(!V)R=0,U=0,E=0,N=0;let T=K.extractPoints(H),z=T.shape,L=T.holes;if(!$6.isClockWise(z)){z=z.reverse();for(let l=0,o=L.length;l<o;l++){let w=L[l];if($6.isClockWise(w))L[l]=w.reverse()}}let y=$6.triangulateShape(z,L),p=z;for(let l=0,o=L.length;l<o;l++){let w=L[l];z=z.concat(w)}function u(l,o,w){if(!o)console.error("THREE.ExtrudeGeometry: vec does not exist");return l.clone().addScaledVector(o,w)}let a=z.length,s=y.length;function t(l,o,w){let O0,H0,C0,U0=l.x-o.x,m0=l.y-o.y,A0=w.x-l.x,j0=w.y-l.y,v=U0*U0+m0*m0,P=U0*j0-m0*A0;if(Math.abs(P)>Number.EPSILON){let m=Math.sqrt(v),Q0=Math.sqrt(A0*A0+j0*j0),X0=o.x-m0/m,e=o.y+U0/m,p0=w.x-j0/Q0,M0=w.y+A0/Q0,P0=((p0-X0)*j0-(M0-e)*A0)/(U0*j0-m0*A0);O0=X0+U0*P0-l.x,H0=e+m0*P0-l.y;let c0=O0*O0+H0*H0;if(c0<=2)return new r(O0,H0);else C0=Math.sqrt(c0/2)}else{let m=!1;if(U0>Number.EPSILON){if(A0>Number.EPSILON)m=!0}else if(U0<-Number.EPSILON){if(A0<-Number.EPSILON)m=!0}else if(Math.sign(m0)===Math.sign(j0))m=!0;if(m)O0=-m0,H0=U0,C0=Math.sqrt(v);else O0=U0,H0=m0,C0=Math.sqrt(v/2)}return new r(O0/C0,H0/C0)}let d=[];for(let l=0,o=p.length,w=o-1,O0=l+1;l<o;l++,w++,O0++){if(w===o)w=0;if(O0===o)O0=0;d[l]=t(p[l],p[w],p[O0])}let V0=[],E0,v0=d.concat();for(let l=0,o=L.length;l<o;l++){let w=L[l];E0=[];for(let O0=0,H0=w.length,C0=H0-1,U0=O0+1;O0<H0;O0++,C0++,U0++){if(C0===H0)C0=0;if(U0===H0)U0=0;E0[O0]=t(w[O0],w[C0],w[U0])}V0.push(E0),v0=v0.concat(E0)}for(let l=0;l<R;l++){let o=l/R,w=U*Math.cos(o*Math.PI/2),O0=E*Math.sin(o*Math.PI/2)+N;for(let H0=0,C0=p.length;H0<C0;H0++){let U0=u(p[H0],d[H0],O0);K0(U0.x,U0.y,-w)}for(let H0=0,C0=L.length;H0<C0;H0++){let U0=L[H0];E0=V0[H0];for(let m0=0,A0=U0.length;m0<A0;m0++){let j0=u(U0[m0],E0[m0],O0);K0(j0.x,j0.y,-w)}}}let o0=E+N;for(let l=0;l<a;l++){let o=V?u(z[l],v0[l],o0):z[l];if(!O)K0(o.x,o.y,0);else C.copy(B.normals[0]).multiplyScalar(o.x),k.copy(B.binormals[0]).multiplyScalar(o.y),_.copy(M[0]).add(C).add(k),K0(_.x,_.y,_.z)}for(let l=1;l<=q;l++)for(let o=0;o<a;o++){let w=V?u(z[o],v0[o],o0):z[o];if(!O)K0(w.x,w.y,G/q*l);else C.copy(B.normals[l]).multiplyScalar(w.x),k.copy(B.binormals[l]).multiplyScalar(w.y),_.copy(M[l]).add(C).add(k),K0(_.x,_.y,_.z)}for(let l=R-1;l>=0;l--){let o=l/R,w=U*Math.cos(o*Math.PI/2),O0=E*Math.sin(o*Math.PI/2)+N;for(let H0=0,C0=p.length;H0<C0;H0++){let U0=u(p[H0],d[H0],O0);K0(U0.x,U0.y,G+w)}for(let H0=0,C0=L.length;H0<C0;H0++){let U0=L[H0];E0=V0[H0];for(let m0=0,A0=U0.length;m0<A0;m0++){let j0=u(U0[m0],E0[m0],O0);if(!O)K0(j0.x,j0.y,G+w);else K0(j0.x,j0.y+M[q-1].y,M[q-1].x+w)}}}J0(),G0();function J0(){let l=$.length/3;if(V){let o=0,w=a*o;for(let O0=0;O0<s;O0++){let H0=y[O0];j(H0[2]+w,H0[1]+w,H0[0]+w)}o=q+R*2,w=a*o;for(let O0=0;O0<s;O0++){let H0=y[O0];j(H0[0]+w,H0[1]+w,H0[2]+w)}}else{for(let o=0;o<s;o++){let w=y[o];j(w[2],w[1],w[0])}for(let o=0;o<s;o++){let w=y[o];j(w[0]+a*q,w[1]+a*q,w[2]+a*q)}}Q.addGroup(l,$.length/3-l,0)}function G0(){let l=$.length/3,o=0;i(p,o),o+=p.length;for(let w=0,O0=L.length;w<O0;w++){let H0=L[w];i(H0,o),o+=H0.length}Q.addGroup(l,$.length/3-l,1)}function i(l,o){let w=l.length;while(--w>=0){let O0=w,H0=w-1;if(H0<0)H0=l.length-1;for(let C0=0,U0=q+R*2;C0<U0;C0++){let m0=a*C0,A0=a*(C0+1),j0=o+O0+m0,v=o+H0+m0,P=o+H0+A0,m=o+O0+A0;g(j0,v,P,m)}}}function K0(l,o,w){X.push(l),X.push(o),X.push(w)}function j(l,o,w){b(l),b(o),b(w);let O0=$.length/3,H0=F.generateTopUV(Q,$,O0-3,O0-2,O0-1);Y0(H0[0]),Y0(H0[1]),Y0(H0[2])}function g(l,o,w,O0){b(l),b(o),b(O0),b(o),b(w),b(O0);let H0=$.length/3,C0=F.generateSideWallUV(Q,$,H0-6,H0-3,H0-2,H0-1);Y0(C0[0]),Y0(C0[1]),Y0(C0[3]),Y0(C0[1]),Y0(C0[2]),Y0(C0[3])}function b(l){$.push(X[l*3+0]),$.push(X[l*3+1]),$.push(X[l*3+2])}function Y0(l){W.push(l.x),W.push(l.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Z=this.parameters.shapes,Q=this.parameters.options;return iH(Z,Q,J)}static fromJSON(J,Z){let Q=[];for(let W=0,Y=J.shapes.length;W<Y;W++){let K=Z[J.shapes[W]];Q.push(K)}let $=J.options.extrudePath;if($!==void 0)J.options.extrudePath=new a7[$.type]().fromJSON($);return new i9(Q,J.options)}}var oH={generateTopUV:function(J,Z,Q,$,W){let Y=Z[Q*3],K=Z[Q*3+1],X=Z[$*3],H=Z[$*3+1],q=Z[W*3],G=Z[W*3+1];return[new r(Y,K),new r(X,H),new r(q,G)]},generateSideWallUV:function(J,Z,Q,$,W,Y){let K=Z[Q*3],X=Z[Q*3+1],H=Z[Q*3+2],q=Z[$*3],G=Z[$*3+1],V=Z[$*3+2],U=Z[W*3],E=Z[W*3+1],N=Z[W*3+2],R=Z[Y*3],D=Z[Y*3+1],F=Z[Y*3+2];if(Math.abs(X-G)<Math.abs(K-q))return[new r(K,1-H),new r(q,1-V),new r(U,1-N),new r(R,1-F)];else return[new r(X,1-H),new r(G,1-V),new r(E,1-N),new r(D,1-F)]}};function iH(J,Z,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,W=J.length;$<W;$++){let Y=J[$];Q.shapes.push(Y.uuid)}else Q.shapes.push(J.uuid);if(Q.options=Object.assign({},Z),Z.extrudePath!==void 0)Q.options.extrudePath=Z.extrudePath.toJSON();return Q}class a9 extends GJ{constructor(J=1,Z=0){let Q=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],$=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(Q,$,J,Z);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Z}}static fromJSON(J){return new a9(J.radius,J.detail)}}class FJ extends q8{constructor(J=0.5,Z=1,Q=32,$=1,W=0,Y=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Z,thetaSegments:Q,phiSegments:$,thetaStart:W,thetaLength:Y},Q=Math.max(3,Q),$=Math.max(1,$);let K=[],X=[],H=[],q=[],G=J,V=(Z-J)/$,U=new I,E=new r;for(let N=0;N<=$;N++){for(let R=0;R<=Q;R++){let D=W+R/Q*Y;U.x=G*Math.cos(D),U.y=G*Math.sin(D),X.push(U.x,U.y,U.z),H.push(0,0,1),E.x=(U.x/Z+1)/2,E.y=(U.y/Z+1)/2,q.push(E.x,E.y)}G+=V}for(let N=0;N<$;N++){let R=N*(Q+1);for(let D=0;D<Q;D++){let F=D+R,M=F,O=F+Q+1,B=F+Q+2,k=F+1;K.push(M,O,k),K.push(O,B,k)}}this.setIndex(K),this.setAttribute("position",new d0(X,3)),this.setAttribute("normal",new d0(H,3)),this.setAttribute("uv",new d0(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new FJ(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class EJ extends q8{constructor(J=new q6([new r(0,0.5),new r(-0.5,-0.5),new r(0.5,-0.5)]),Z=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Z};let Q=[],$=[],W=[],Y=[],K=0,X=0;if(Array.isArray(J)===!1)H(J);else for(let q=0;q<J.length;q++)H(J[q]),this.addGroup(K,X,q),K+=X,X=0;this.setIndex(Q),this.setAttribute("position",new d0($,3)),this.setAttribute("normal",new d0(W,3)),this.setAttribute("uv",new d0(Y,2));function H(q){let G=$.length/3,V=q.extractPoints(Z),U=V.shape,E=V.holes;if($6.isClockWise(U)===!1)U=U.reverse();for(let R=0,D=E.length;R<D;R++){let F=E[R];if($6.isClockWise(F)===!0)E[R]=F.reverse()}let N=$6.triangulateShape(U,E);for(let R=0,D=E.length;R<D;R++){let F=E[R];U=U.concat(F)}for(let R=0,D=U.length;R<D;R++){let F=U[R];$.push(F.x,F.y,0),W.push(0,0,1),Y.push(F.x,F.y)}for(let R=0,D=N.length;R<D;R++){let F=N[R],M=F[0]+G,O=F[1]+G,B=F[2]+G;Q.push(M,O,B),X+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Z=this.parameters.shapes;return aH(Z,J)}static fromJSON(J,Z){let Q=[];for(let $=0,W=J.shapes.length;$<W;$++){let Y=Z[J.shapes[$]];Q.push(Y)}return new EJ(Q,J.curveSegments)}}function aH(J,Z){if(Z.shapes=[],Array.isArray(J))for(let Q=0,$=J.length;Q<$;Q++){let W=J[Q];Z.shapes.push(W.uuid)}else Z.shapes.push(J.uuid);return Z}class s0 extends q8{constructor(J=1,Z=32,Q=16,$=0,W=Math.PI*2,Y=0,K=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Z,heightSegments:Q,phiStart:$,phiLength:W,thetaStart:Y,thetaLength:K},Z=Math.max(3,Math.floor(Z)),Q=Math.max(2,Math.floor(Q));let X=Math.min(Y+K,Math.PI),H=0,q=[],G=new I,V=new I,U=[],E=[],N=[],R=[];for(let D=0;D<=Q;D++){let F=[],M=D/Q,O=0;if(D===0&&Y===0)O=0.5/Z;else if(D===Q&&X===Math.PI)O=-0.5/Z;for(let B=0;B<=Z;B++){let k=B/Z;G.x=-J*Math.cos($+k*W)*Math.sin(Y+M*K),G.y=J*Math.cos(Y+M*K),G.z=J*Math.sin($+k*W)*Math.sin(Y+M*K),E.push(G.x,G.y,G.z),V.copy(G).normalize(),N.push(V.x,V.y,V.z),R.push(k+O,1-M),F.push(H++)}q.push(F)}for(let D=0;D<Q;D++)for(let F=0;F<Z;F++){let M=q[D][F+1],O=q[D][F],B=q[D+1][F],k=q[D+1][F+1];if(D!==0||Y>0)U.push(M,O,k);if(D!==Q-1||X<Math.PI)U.push(O,B,k)}this.setIndex(U),this.setAttribute("position",new d0(E,3)),this.setAttribute("normal",new d0(N,3)),this.setAttribute("uv",new d0(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new s0(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class U8 extends q8{constructor(J=1,Z=0.4,Q=12,$=48,W=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Z,radialSegments:Q,tubularSegments:$,arc:W},Q=Math.floor(Q),$=Math.floor($);let Y=[],K=[],X=[],H=[],q=new I,G=new I,V=new I;for(let U=0;U<=Q;U++)for(let E=0;E<=$;E++){let N=E/$*W,R=U/Q*Math.PI*2;G.x=(J+Z*Math.cos(R))*Math.cos(N),G.y=(J+Z*Math.cos(R))*Math.sin(N),G.z=Z*Math.sin(R),K.push(G.x,G.y,G.z),q.x=J*Math.cos(N),q.y=J*Math.sin(N),V.subVectors(G,q).normalize(),X.push(V.x,V.y,V.z),H.push(E/$),H.push(U/Q)}for(let U=1;U<=Q;U++)for(let E=1;E<=$;E++){let N=($+1)*U+E-1,R=($+1)*(U-1)+E-1,D=($+1)*(U-1)+E,F=($+1)*U+E;Y.push(N,R,F),Y.push(R,D,F)}this.setIndex(Y),this.setAttribute("position",new d0(K,3)),this.setAttribute("normal",new d0(X,3)),this.setAttribute("uv",new d0(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new U8(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class G9 extends q8{constructor(J=new TZ(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),Z=64,Q=1,$=8,W=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Z,radius:Q,radialSegments:$,closed:W};let Y=J.computeFrenetFrames(Z,W);this.tangents=Y.tangents,this.normals=Y.normals,this.binormals=Y.binormals;let K=new I,X=new I,H=new r,q=new I,G=[],V=[],U=[],E=[];N(),this.setIndex(E),this.setAttribute("position",new d0(G,3)),this.setAttribute("normal",new d0(V,3)),this.setAttribute("uv",new d0(U,2));function N(){for(let M=0;M<Z;M++)R(M);R(W===!1?Z:0),F(),D()}function R(M){q=J.getPointAt(M/Z,q);let O=Y.normals[M],B=Y.binormals[M];for(let k=0;k<=$;k++){let C=k/$*Math.PI*2,_=Math.sin(C),T=-Math.cos(C);X.x=T*O.x+_*B.x,X.y=T*O.y+_*B.y,X.z=T*O.z+_*B.z,X.normalize(),V.push(X.x,X.y,X.z),K.x=q.x+Q*X.x,K.y=q.y+Q*X.y,K.z=q.z+Q*X.z,G.push(K.x,K.y,K.z)}}function D(){for(let M=1;M<=Z;M++)for(let O=1;O<=$;O++){let B=($+1)*(M-1)+(O-1),k=($+1)*M+(O-1),C=($+1)*M+O,_=($+1)*(M-1)+O;E.push(B,k,_),E.push(k,C,_)}}function F(){for(let M=0;M<=Z;M++)for(let O=0;O<=$;O++)H.x=M/Z,H.y=O/$,U.push(H.x,H.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new G9(new a7[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class vZ extends P8{static get type(){return"RawShaderMaterial"}constructor(J){super(J);this.isRawShaderMaterial=!0}}class k0 extends m5{static get type(){return"MeshStandardMaterial"}constructor(J){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new z0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new r(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new w5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}function d7(J,Z,Q){if(!J||!Q&&J.constructor===Z)return J;if(typeof Z.BYTES_PER_ELEMENT==="number")return new Z(J);return Array.prototype.slice.call(J)}function rH(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class r9{constructor(J,Z,Q,$){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=$!==void 0?$:new Z.constructor(Q),this.sampleValues=Z,this.valueSize=Q,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Z=this.parameterPositions,Q=this._cachedIndex,$=Z[Q],W=Z[Q-1];Q:{J:{let Y;Z:{$:if(!(J<$)){for(let K=Q+2;;){if($===void 0){if(J<W)break $;return Q=Z.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}if(Q===K)break;if(W=$,$=Z[++Q],J<$)break J}Y=Z.length;break Z}if(!(J>=W)){let K=Z[1];if(J<K)Q=2,W=K;for(let X=Q-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Q===X)break;if($=W,W=Z[--Q-1],J>=W)break J}Y=Q,Q=0;break Z}break Q}while(Q<Y){let K=Q+Y>>>1;if(J<Z[K])Y=K;else Q=K+1}if($=Z[Q],W=Z[Q-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===void 0)return Q=Z.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}this._cachedIndex=Q,this.intervalChanged_(Q,W,$)}return this.interpolate_(Q,W,J,$)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Z=this.resultBuffer,Q=this.sampleValues,$=this.valueSize,W=J*$;for(let Y=0;Y!==$;++Y)Z[Y]=Q[W+Y];return Z}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class DW extends r9{constructor(J,Z,Q,$){super(J,Z,Q,$);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Z,Q){let $=this.parameterPositions,W=J-2,Y=J+1,K=$[W],X=$[Y];if(K===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,K=2*Z-Q;break;case 2402:W=$.length-2,K=Z+$[W]-$[W+1];break;default:W=J,K=Q}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:Y=J,X=2*Q-Z;break;case 2402:Y=1,X=Q+$[1]-$[0];break;default:Y=J-1,X=Z}let H=(Q-Z)*0.5,q=this.valueSize;this._weightPrev=H/(Z-K),this._weightNext=H/(X-Q),this._offsetPrev=W*q,this._offsetNext=Y*q}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,K=this.valueSize,X=J*K,H=X-K,q=this._offsetPrev,G=this._offsetNext,V=this._weightPrev,U=this._weightNext,E=(Q-Z)/($-Z),N=E*E,R=N*E,D=-V*R+2*V*N-V*E,F=(1+V)*R+(-1.5-2*V)*N+(-0.5+V)*E+1,M=(-1-U)*R+(1.5+U)*N+0.5*E,O=U*R-U*N;for(let B=0;B!==K;++B)W[B]=D*Y[q+B]+F*Y[H+B]+M*Y[X+B]+O*Y[G+B];return W}}class NW extends r9{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,K=this.valueSize,X=J*K,H=X-K,q=(Q-Z)/($-Z),G=1-q;for(let V=0;V!==K;++V)W[V]=Y[H+V]*G+Y[X+V]*q;return W}}class OW extends r9{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J){return this.copySampleValue_(J-1)}}class T5{constructor(J,Z,Q,$){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Z===void 0||Z.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=d7(Z,this.TimeBufferType),this.values=d7(Q,this.ValueBufferType),this.setInterpolation($||this.DefaultInterpolation)}static toJSON(J){let Z=J.constructor,Q;if(Z.toJSON!==this.toJSON)Q=Z.toJSON(J);else{Q={name:J.name,times:d7(J.times,Array),values:d7(J.values,Array)};let $=J.getInterpolation();if($!==J.DefaultInterpolation)Q.interpolation=$}return Q.type=J.ValueTypeName,Q}InterpolantFactoryMethodDiscrete(J){return new OW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new NW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new DW(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Z;switch(J){case 2300:Z=this.InterpolantFactoryMethodDiscrete;break;case 2301:Z=this.InterpolantFactoryMethodLinear;break;case 2302:Z=this.InterpolantFactoryMethodSmooth;break}if(Z===void 0){let Q="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Q);return console.warn("THREE.KeyframeTrack:",Q),this}return this.createInterpolant=Z,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Z=this.times;for(let Q=0,$=Z.length;Q!==$;++Q)Z[Q]+=J}return this}scale(J){if(J!==1){let Z=this.times;for(let Q=0,$=Z.length;Q!==$;++Q)Z[Q]*=J}return this}trim(J,Z){let Q=this.times,$=Q.length,W=0,Y=$-1;while(W!==$&&Q[W]<J)++W;while(Y!==-1&&Q[Y]>Z)--Y;if(++Y,W!==0||Y!==$){if(W>=Y)Y=Math.max(Y,1),W=Y-1;let K=this.getValueSize();this.times=Q.slice(W,Y),this.values=this.values.slice(W*K,Y*K)}return this}validate(){let J=!0,Z=this.getValueSize();if(Z-Math.floor(Z)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let Q=this.times,$=this.values,W=Q.length;if(W===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let Y=null;for(let K=0;K!==W;K++){let X=Q[K];if(typeof X==="number"&&isNaN(X)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,K,X),J=!1;break}if(Y!==null&&Y>X){console.error("THREE.KeyframeTrack: Out of order keys.",this,K,X,Y),J=!1;break}Y=X}if($!==void 0){if(rH($))for(let K=0,X=$.length;K!==X;++K){let H=$[K];if(isNaN(H)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,K,H),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Z=this.values.slice(),Q=this.getValueSize(),$=this.getInterpolation()===2302,W=J.length-1,Y=1;for(let K=1;K<W;++K){let X=!1,H=J[K],q=J[K+1];if(H!==q&&(K!==1||H!==J[0]))if(!$){let G=K*Q,V=G-Q,U=G+Q;for(let E=0;E!==Q;++E){let N=Z[G+E];if(N!==Z[V+E]||N!==Z[U+E]){X=!0;break}}}else X=!0;if(X){if(K!==Y){J[Y]=J[K];let G=K*Q,V=Y*Q;for(let U=0;U!==Q;++U)Z[V+U]=Z[G+U]}++Y}}if(W>0){J[Y]=J[W];for(let K=W*Q,X=Y*Q,H=0;H!==Q;++H)Z[X+H]=Z[K+H];++Y}if(Y!==J.length)this.times=J.slice(0,Y),this.values=Z.slice(0,Y*Q);else this.times=J,this.values=Z;return this}clone(){let J=this.times.slice(),Z=this.values.slice(),$=new this.constructor(this.name,J,Z);return $.createInterpolant=this.createInterpolant,$}}T5.prototype.TimeBufferType=Float32Array;T5.prototype.ValueBufferType=Float32Array;T5.prototype.DefaultInterpolation=2301;class U9 extends T5{constructor(J,Z,Q){super(J,Z,Q)}}U9.prototype.ValueTypeName="bool";U9.prototype.ValueBufferType=Array;U9.prototype.DefaultInterpolation=2300;U9.prototype.InterpolantFactoryMethodLinear=void 0;U9.prototype.InterpolantFactoryMethodSmooth=void 0;class RW extends T5{}RW.prototype.ValueTypeName="color";class MW extends T5{}MW.prototype.ValueTypeName="number";class zW extends r9{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,K=this.valueSize,X=(Q-Z)/($-Z),H=J*K;for(let q=H+K;H!==q;H+=4)P6.slerpFlat(W,0,Y,H-K,Y,H,X);return W}}class jZ extends T5{InterpolantFactoryMethodLinear(J){return new zW(this.times,this.values,this.getValueSize(),J)}}jZ.prototype.ValueTypeName="quaternion";jZ.prototype.InterpolantFactoryMethodSmooth=void 0;class V9 extends T5{constructor(J,Z,Q){super(J,Z,Q)}}V9.prototype.ValueTypeName="string";V9.prototype.ValueBufferType=Array;V9.prototype.DefaultInterpolation=2300;V9.prototype.InterpolantFactoryMethodLinear=void 0;V9.prototype.InterpolantFactoryMethodSmooth=void 0;class BW extends T5{}BW.prototype.ValueTypeName="vector";class _W{constructor(J,Z,Q){let $=this,W=!1,Y=0,K=0,X=void 0,H=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Z,this.onError=Q,this.itemStart=function(q){if(K++,W===!1){if($.onStart!==void 0)$.onStart(q,Y,K)}W=!0},this.itemEnd=function(q){if(Y++,$.onProgress!==void 0)$.onProgress(q,Y,K);if(Y===K){if(W=!1,$.onLoad!==void 0)$.onLoad()}},this.itemError=function(q){if($.onError!==void 0)$.onError(q)},this.resolveURL=function(q){if(X)return X(q);return q},this.setURLModifier=function(q){return X=q,this},this.addHandler=function(q,G){return H.push(q,G),this},this.removeHandler=function(q){let G=H.indexOf(q);if(G!==-1)H.splice(G,2);return this},this.getHandler=function(q){for(let G=0,V=H.length;G<V;G+=2){let U=H[G],E=H[G+1];if(U.global)U.lastIndex=0;if(U.test(q))return E}return null}}}var tH=new _W;class LW{constructor(J){this.manager=J!==void 0?J:tH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Z){let Q=this;return new Promise(function($,W){Q.load(J,$,Z,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}LW.DEFAULT_MATERIAL_NAME="__DEFAULT";class DJ extends M8{constructor(J,Z=1){super();this.isLight=!0,this.type="Light",this.color=new z0(J),this.intensity=Z}dispose(){}copy(J,Z){return super.copy(J,Z),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Z=super.toJSON(J);if(Z.object.color=this.color.getHex(),Z.object.intensity=this.intensity,this.groundColor!==void 0)Z.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Z.object.distance=this.distance;if(this.angle!==void 0)Z.object.angle=this.angle;if(this.decay!==void 0)Z.object.decay=this.decay;if(this.penumbra!==void 0)Z.object.penumbra=this.penumbra;if(this.shadow!==void 0)Z.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Z.object.target=this.target.uuid;return Z}}class fZ extends DJ{constructor(J,Z,Q){super(J,Q);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(M8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new z0(Z)}copy(J,Z){return super.copy(J,Z),this.groundColor.copy(J.groundColor),this}}var KZ=new Y8,B$=new I,_$=new I;class yZ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new r(512,512),this.map=null,this.mapPass=null,this.matrix=new Y8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new WJ,this._frameExtents=new r(1,1),this._viewportCount=1,this._viewports=[new F8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Z=this.camera,Q=this.matrix;B$.setFromMatrixPosition(J.matrixWorld),Z.position.copy(B$),_$.setFromMatrixPosition(J.target.matrixWorld),Z.lookAt(_$),Z.updateMatrixWorld(),KZ.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),this._frustum.setFromProjectionMatrix(KZ),Q.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),Q.multiply(KZ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var L$=new Y8,T9=new I,XZ=new I;class CW extends yZ{constructor(){super(new s8(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new r(4,2),this._viewportCount=6,this._viewports=[new F8(2,1,1,1),new F8(0,1,1,1),new F8(3,1,1,1),new F8(1,1,1,1),new F8(3,0,1,1),new F8(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(J,Z=0){let Q=this.camera,$=this.matrix,W=J.distance||Q.far;if(W!==Q.far)Q.far=W,Q.updateProjectionMatrix();T9.setFromMatrixPosition(J.matrixWorld),Q.position.copy(T9),XZ.copy(Q.position),XZ.add(this._cubeDirections[Z]),Q.up.copy(this._cubeUps[Z]),Q.lookAt(XZ),Q.updateMatrixWorld(),$.makeTranslation(-T9.x,-T9.y,-T9.z),L$.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(L$)}}class l5 extends DJ{constructor(J,Z,Q=0,$=2){super(J,Z);this.isPointLight=!0,this.type="PointLight",this.distance=Q,this.decay=$,this.shadow=new CW}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Z){return super.copy(J,Z),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class PW extends yZ{constructor(){super(new c9(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class xZ extends DJ{constructor(J,Z){super(J,Z);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(M8.DEFAULT_UP),this.updateMatrix(),this.target=new M8,this.shadow=new PW}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class t9{constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=C$(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Z=C$();J=(Z-this.oldTime)/1000,this.oldTime=Z,this.elapsedTime+=J}return J}}function C$(){return performance.now()}var hZ="\\[\\]\\.:\\/",eH=new RegExp("["+hZ+"]","g"),bZ="[^"+hZ+"]",Jq="[^"+hZ.replace("\\.","")+"]",Zq=/((?:WC+[\/:])*)/.source.replace("WC",bZ),Qq=/(WCOD+)?/.source.replace("WCOD",Jq),$q=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bZ),Wq=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bZ),Yq=new RegExp("^"+Zq+Qq+$q+Wq+"$"),Kq=["material","materials","bones","map"];class AW{constructor(J,Z,Q){let $=Q||V8.parseTrackName(Z);this._targetGroup=J,this._bindings=J.subscribe_(Z,$)}getValue(J,Z){this.bind();let Q=this._targetGroup.nCachedObjects_,$=this._bindings[Q];if($!==void 0)$.getValue(J,Z)}setValue(J,Z){let Q=this._bindings;for(let $=this._targetGroup.nCachedObjects_,W=Q.length;$!==W;++$)Q[$].setValue(J,Z)}bind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,Q=J.length;Z!==Q;++Z)J[Z].bind()}unbind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,Q=J.length;Z!==Q;++Z)J[Z].unbind()}}class V8{constructor(J,Z,Q){this.path=Z,this.parsedPath=Q||V8.parseTrackName(Z),this.node=V8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Z,Q){if(!(J&&J.isAnimationObjectGroup))return new V8(J,Z,Q);else return new V8.Composite(J,Z,Q)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(eH,"")}static parseTrackName(J){let Z=Yq.exec(J);if(Z===null)throw Error("PropertyBinding: Cannot parse trackName: "+J);let Q={nodeName:Z[2],objectName:Z[3],objectIndex:Z[4],propertyName:Z[5],propertyIndex:Z[6]},$=Q.nodeName&&Q.nodeName.lastIndexOf(".");if($!==void 0&&$!==-1){let W=Q.nodeName.substring($+1);if(Kq.indexOf(W)!==-1)Q.nodeName=Q.nodeName.substring(0,$),Q.objectName=W}if(Q.propertyName===null||Q.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+J);return Q}static findNode(J,Z){if(Z===void 0||Z===""||Z==="."||Z===-1||Z===J.name||Z===J.uuid)return J;if(J.skeleton){let Q=J.skeleton.getBoneByName(Z);if(Q!==void 0)return Q}if(J.children){let Q=function(W){for(let Y=0;Y<W.length;Y++){let K=W[Y];if(K.name===Z||K.uuid===Z)return K;let X=Q(K.children);if(X)return X}return null},$=Q(J.children);if($)return $}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Z){J[Z]=this.targetObject[this.propertyName]}_getValue_array(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)J[Z++]=Q[$]}_getValue_arrayElement(J,Z){J[Z]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Z){this.resolvedProperty.toArray(J,Z)}_setValue_direct(J,Z){this.targetObject[this.propertyName]=J[Z]}_setValue_direct_setNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++]}_setValue_array_setNeedsUpdate(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z]}_setValue_arrayElement_setNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Z){this.resolvedProperty.fromArray(J,Z)}_setValue_fromArray_setNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Z){this.bind(),this.getValue(J,Z)}_setValue_unbound(J,Z){this.bind(),this.setValue(J,Z)}bind(){let J=this.node,Z=this.parsedPath,Q=Z.objectName,$=Z.propertyName,W=Z.propertyIndex;if(!J)J=V8.findNode(this.rootNode,Z.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Q){let H=Z.objectIndex;switch(Q){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let q=0;q<J.length;q++)if(J[q].name===H){H=q;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Q]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Q]}if(H!==void 0){if(J[H]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[H]}}let Y=J[$];if(Y===void 0){let H=Z.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+H+"."+$+" but it wasn't found.",J);return}let K=this.Versioning.None;if(this.targetObject=J,J.needsUpdate!==void 0)K=this.Versioning.NeedsUpdate;else if(J.matrixWorldNeedsUpdate!==void 0)K=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(W!==void 0){if($==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}X=this.BindingType.ArrayElement,this.resolvedProperty=Y,this.propertyIndex=W}else if(Y.fromArray!==void 0&&Y.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=Y;else if(Array.isArray(Y))X=this.BindingType.EntireArray,this.resolvedProperty=Y;else this.propertyName=$;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][K]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}V8.Composite=AW;V8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};V8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};V8.prototype.GetterByBindingType=[V8.prototype._getValue_direct,V8.prototype._getValue_array,V8.prototype._getValue_arrayElement,V8.prototype._getValue_toArray];V8.prototype.SetterByBindingTypeAndVersioning=[[V8.prototype._setValue_direct,V8.prototype._setValue_direct_setNeedsUpdate,V8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[V8.prototype._setValue_array,V8.prototype._setValue_array_setNeedsUpdate,V8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[V8.prototype._setValue_arrayElement,V8.prototype._setValue_arrayElement_setNeedsUpdate,V8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[V8.prototype._setValue_fromArray,V8.prototype._setValue_fromArray_setNeedsUpdate,V8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QG=new Float32Array(1);var P$=new Y8;class pZ{constructor(J,Z,Q=0,$=1/0){this.ray=new d9(J,Z),this.near=Q,this.far=$,this.camera=null,this.layers=new $J,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Z){this.ray.set(J,Z)}setFromCamera(J,Z){if(Z.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Z.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Z).sub(this.ray.origin).normalize(),this.camera=Z;else if(Z.isOrthographicCamera)this.ray.origin.set(J.x,J.y,(Z.near+Z.far)/(Z.near-Z.far)).unproject(Z),this.ray.direction.set(0,0,-1).transformDirection(Z.matrixWorld),this.camera=Z;else console.error("THREE.Raycaster: Unsupported camera type: "+Z.type)}setFromXRController(J){return P$.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(P$),this}intersectObject(J,Z=!0,Q=[]){return VZ(J,this,Q,Z),Q.sort(A$),Q}intersectObjects(J,Z=!0,Q=[]){for(let $=0,W=J.length;$<W;$++)VZ(J[$],this,Q,Z);return Q.sort(A$),Q}}function A$(J,Z){return J.distance-Z.distance}function VZ(J,Z,Q,$){let W=!0;if(J.layers.test(Z.layers)){if(J.raycast(Z,Q)===!1)W=!1}if(W===!0&&$===!0){let Y=J.children;for(let K=0,X=Y.length;K<X;K++)VZ(Y[K],Z,Q,!0)}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";var NJ={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class U5{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var Xq=new c9(-1,1,1,-1,0,1);class kW extends q8{constructor(){super();this.setAttribute("position",new d0([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new d0([0,2,0,0,2,0],2))}}var Hq=new kW;class I6{constructor(J){this._mesh=new W0(Hq,J)}dispose(){this._mesh.geometry.dispose()}render(J){J.render(this._mesh,Xq)}get material(){return this._mesh.material}set material(J){this._mesh.material=J}}class e9 extends U5{constructor(J,Z){super();if(this.textureID=Z!==void 0?Z:"tDiffuse",J instanceof P8)this.uniforms=J.uniforms,this.material=J;else if(J)this.uniforms=X6.clone(J.uniforms),this.material=new P8({name:J.name!==void 0?J.name:"unspecified",defines:Object.assign({},J.defines),uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader});this.fsQuad=new I6(this.material)}render(J,Z,Q){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=Q.texture;if(this.fsQuad.material=this.material,this.renderToScreen)J.setRenderTarget(null),this.fsQuad.render(J);else{if(J.setRenderTarget(Z),this.clear)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);this.fsQuad.render(J)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class OJ extends U5{constructor(J,Z){super();this.scene=J,this.camera=Z,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(J,Z,Q){let $=J.getContext(),W=J.state;W.buffers.color.setMask(!1),W.buffers.depth.setMask(!1),W.buffers.color.setLocked(!0),W.buffers.depth.setLocked(!0);let Y,K;if(this.inverse)Y=0,K=1;else Y=1,K=0;if(W.buffers.stencil.setTest(!0),W.buffers.stencil.setOp($.REPLACE,$.REPLACE,$.REPLACE),W.buffers.stencil.setFunc($.ALWAYS,Y,4294967295),W.buffers.stencil.setClear(K),W.buffers.stencil.setLocked(!0),J.setRenderTarget(Q),this.clear)J.clear();if(J.render(this.scene,this.camera),J.setRenderTarget(Z),this.clear)J.clear();J.render(this.scene,this.camera),W.buffers.color.setLocked(!1),W.buffers.depth.setLocked(!1),W.buffers.color.setMask(!0),W.buffers.depth.setMask(!0),W.buffers.stencil.setLocked(!1),W.buffers.stencil.setFunc($.EQUAL,1,4294967295),W.buffers.stencil.setOp($.KEEP,$.KEEP,$.KEEP),W.buffers.stencil.setLocked(!0)}}class gZ extends U5{constructor(){super();this.needsSwap=!1}render(J){J.state.buffers.stencil.setLocked(!1),J.state.buffers.stencil.setTest(!1)}}class uZ{constructor(J,Z){if(this.renderer=J,this._pixelRatio=J.getPixelRatio(),Z===void 0){let Q=J.getSize(new r);this._width=Q.width,this._height=Q.height,Z=new l8(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:W6}),Z.texture.name="EffectComposer.rt1"}else this._width=Z.width,this._height=Z.height;this.renderTarget1=Z,this.renderTarget2=Z.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new e9(NJ),this.copyPass.material.blending=I$,this.clock=new t9}swapBuffers(){let J=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=J}addPass(J){this.passes.push(J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(J,Z){this.passes.splice(Z,0,J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(J){let Z=this.passes.indexOf(J);if(Z!==-1)this.passes.splice(Z,1)}isLastEnabledPass(J){for(let Z=J+1;Z<this.passes.length;Z++)if(this.passes[Z].enabled)return!1;return!0}render(J){if(J===void 0)J=this.clock.getDelta();let Z=this.renderer.getRenderTarget(),Q=!1;for(let $=0,W=this.passes.length;$<W;$++){let Y=this.passes[$];if(Y.enabled===!1)continue;if(Y.renderToScreen=this.renderToScreen&&this.isLastEnabledPass($),Y.render(this.renderer,this.writeBuffer,this.readBuffer,J,Q),Y.needsSwap){if(Q){let K=this.renderer.getContext(),X=this.renderer.state.buffers.stencil;X.setFunc(K.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,J),X.setFunc(K.EQUAL,1,4294967295)}this.swapBuffers()}if(OJ!==void 0){if(Y instanceof OJ)Q=!0;else if(Y instanceof gZ)Q=!1}}this.renderer.setRenderTarget(Z)}reset(J){if(J===void 0){let Z=this.renderer.getSize(new r);this._pixelRatio=this.renderer.getPixelRatio(),this._width=Z.width,this._height=Z.height,J=this.renderTarget1.clone(),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=J,this.renderTarget2=J.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(J,Z){this._width=J,this._height=Z;let Q=this._width*this._pixelRatio,$=this._height*this._pixelRatio;this.renderTarget1.setSize(Q,$),this.renderTarget2.setSize(Q,$);for(let W=0;W<this.passes.length;W++)this.passes[W].setSize(Q,$)}setPixelRatio(J){this._pixelRatio=J,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class mZ extends U5{constructor(J,Z,Q=null,$=null,W=null){super();this.scene=J,this.camera=Z,this.overrideMaterial=Q,this.clearColor=$,this.clearAlpha=W,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new z0}render(J,Z,Q){let $=J.autoClear;J.autoClear=!1;let W,Y;if(this.overrideMaterial!==null)Y=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)J.getClearColor(this._oldClearColor),J.setClearColor(this.clearColor,J.getClearAlpha());if(this.clearAlpha!==null)W=J.getClearAlpha(),J.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)J.clearDepth();if(J.setRenderTarget(this.renderToScreen?null:Q),this.clear===!0)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);if(J.render(this.scene,this.camera),this.clearColor!==null)J.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)J.setClearAlpha(W);if(this.overrideMaterial!==null)this.scene.overrideMaterial=Y;J.autoClear=$}}var IW={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new z0(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class w6 extends U5{constructor(J,Z,Q,$){super();this.strength=Z!==void 0?Z:1,this.radius=Q,this.threshold=$,this.resolution=J!==void 0?new r(J.x,J.y):new r(256,256),this.clearColor=new z0(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let W=Math.round(this.resolution.x/2),Y=Math.round(this.resolution.y/2);this.renderTargetBright=new l8(W,Y,{type:W6}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let G=0;G<this.nMips;G++){let V=new l8(W,Y,{type:W6});V.texture.name="UnrealBloomPass.h"+G,V.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(V);let U=new l8(W,Y,{type:W6});U.texture.name="UnrealBloomPass.v"+G,U.texture.generateMipmaps=!1,this.renderTargetsVertical.push(U),W=Math.round(W/2),Y=Math.round(Y/2)}let K=IW;this.highPassUniforms=X6.clone(K.uniforms),this.highPassUniforms.luminosityThreshold.value=$,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new P8({uniforms:this.highPassUniforms,vertexShader:K.vertexShader,fragmentShader:K.fragmentShader}),this.separableBlurMaterials=[];let X=[3,5,7,9,11];W=Math.round(this.resolution.x/2),Y=Math.round(this.resolution.y/2);for(let G=0;G<this.nMips;G++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(X[G])),this.separableBlurMaterials[G].uniforms.invSize.value=new r(1/W,1/Y),W=Math.round(W/2),Y=Math.round(Y/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=Z,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let H=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=H,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let q=NJ;this.copyUniforms=X6.clone(q.uniforms),this.blendMaterial=new P8({uniforms:this.copyUniforms,vertexShader:q.vertexShader,fragmentShader:q.fragmentShader,blending:u5,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new z0,this.oldClearAlpha=1,this.basic=new x8,this.fsQuad=new I6(null)}dispose(){for(let J=0;J<this.renderTargetsHorizontal.length;J++)this.renderTargetsHorizontal[J].dispose();for(let J=0;J<this.renderTargetsVertical.length;J++)this.renderTargetsVertical[J].dispose();this.renderTargetBright.dispose();for(let J=0;J<this.separableBlurMaterials.length;J++)this.separableBlurMaterials[J].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(J,Z){let Q=Math.round(J/2),$=Math.round(Z/2);this.renderTargetBright.setSize(Q,$);for(let W=0;W<this.nMips;W++)this.renderTargetsHorizontal[W].setSize(Q,$),this.renderTargetsVertical[W].setSize(Q,$),this.separableBlurMaterials[W].uniforms.invSize.value=new r(1/Q,1/$),Q=Math.round(Q/2),$=Math.round($/2)}render(J,Z,Q,$,W){J.getClearColor(this._oldClearColor),this.oldClearAlpha=J.getClearAlpha();let Y=J.autoClear;if(J.autoClear=!1,J.setClearColor(this.clearColor,0),W)J.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this.fsQuad.material=this.basic,this.basic.map=Q.texture,J.setRenderTarget(null),J.clear(),this.fsQuad.render(J);this.highPassUniforms.tDiffuse.value=Q.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,J.setRenderTarget(this.renderTargetBright),J.clear(),this.fsQuad.render(J);let K=this.renderTargetBright;for(let X=0;X<this.nMips;X++)this.fsQuad.material=this.separableBlurMaterials[X],this.separableBlurMaterials[X].uniforms.colorTexture.value=K.texture,this.separableBlurMaterials[X].uniforms.direction.value=w6.BlurDirectionX,J.setRenderTarget(this.renderTargetsHorizontal[X]),J.clear(),this.fsQuad.render(J),this.separableBlurMaterials[X].uniforms.colorTexture.value=this.renderTargetsHorizontal[X].texture,this.separableBlurMaterials[X].uniforms.direction.value=w6.BlurDirectionY,J.setRenderTarget(this.renderTargetsVertical[X]),J.clear(),this.fsQuad.render(J),K=this.renderTargetsVertical[X];if(this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,J.setRenderTarget(this.renderTargetsHorizontal[0]),J.clear(),this.fsQuad.render(J),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,W)J.state.buffers.stencil.setTest(!0);if(this.renderToScreen)J.setRenderTarget(null),this.fsQuad.render(J);else J.setRenderTarget(Q),this.fsQuad.render(J);J.setClearColor(this._oldClearColor,this.oldClearAlpha),J.autoClear=Y}getSeperableBlurMaterial(J){let Z=[];for(let Q=0;Q<J;Q++)Z.push(0.39894*Math.exp(-0.5*Q*Q/(J*J))/J);return new P8({defines:{KERNEL_RADIUS:J},uniforms:{colorTexture:{value:null},invSize:{value:new r(0.5,0.5)},direction:{value:new r(0.5,0.5)},gaussianCoefficients:{value:Z}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(J){return new P8({defines:{NUM_MIPS:J},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}w6.BlurDirectionX=new r(1,0);w6.BlurDirectionY=new r(0,1);var wW={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class lZ extends U5{constructor(){super();let J=wW;this.uniforms=X6.clone(J.uniforms),this.material=new vZ({name:J.name,uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader}),this.fsQuad=new I6(this.material),this._outputColorSpace=null,this._toneMapping=null}render(J,Z,Q){if(this.uniforms.tDiffuse.value=Q.texture,this.uniforms.toneMappingExposure.value=J.toneMappingExposure,this._outputColorSpace!==J.outputColorSpace||this._toneMapping!==J.toneMapping){if(this._outputColorSpace=J.outputColorSpace,this._toneMapping=J.toneMapping,this.material.defines={},Q8.getTransfer(this._outputColorSpace)===y$)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===w$)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===T$)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===S$)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===e7)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===v$)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===j$)this.material.defines.NEUTRAL_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)J.setRenderTarget(null),this.fsQuad.render(J);else{if(J.setRenderTarget(Z),this.clear)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);this.fsQuad.render(J)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class dZ extends n9{constructor(){super();let J=new A8;J.deleteAttribute("uv");let Z=new k0({side:t7}),Q=new k0,$=new l5(16777215,900,28,2);$.position.set(0.418,16.199,0.3),this.add($);let W=new W0(J,Z);W.position.set(-0.757,13.219,0.717),W.scale.set(31.713,28.305,28.591),this.add(W);let Y=new W0(J,Q);Y.position.set(-10.906,2.009,1.846),Y.rotation.set(0,-0.195,0),Y.scale.set(2.328,7.905,4.651),this.add(Y);let K=new W0(J,Q);K.position.set(-5.607,-0.754,-0.758),K.rotation.set(0,0.994,0),K.scale.set(1.97,1.534,3.955),this.add(K);let X=new W0(J,Q);X.position.set(6.167,0.857,7.803),X.rotation.set(0,0.561,0),X.scale.set(3.927,6.285,3.687),this.add(X);let H=new W0(J,Q);H.position.set(-2.017,0.018,6.124),H.rotation.set(0,0.333,0),H.scale.set(2.002,4.566,2.064),this.add(H);let q=new W0(J,Q);q.position.set(2.291,-0.756,-2.621),q.rotation.set(0,-0.286,0),q.scale.set(1.546,1.552,1.496),this.add(q);let G=new W0(J,Q);G.position.set(-2.193,-0.369,-5.547),G.rotation.set(0,0.516,0),G.scale.set(3.875,3.487,2.986),this.add(G);let V=new W0(J,F9(50));V.position.set(-16.116,14.37,8.208),V.scale.set(0.1,2.428,2.739),this.add(V);let U=new W0(J,F9(50));U.position.set(-16.109,18.021,-8.207),U.scale.set(0.1,2.425,2.751),this.add(U);let E=new W0(J,F9(17));E.position.set(14.904,12.198,-1.832),E.scale.set(0.15,4.265,6.331),this.add(E);let N=new W0(J,F9(43));N.position.set(-0.462,8.89,14.52),N.scale.set(4.38,5.441,0.088),this.add(N);let R=new W0(J,F9(20));R.position.set(3.235,11.486,-12.541),R.scale.set(2.5,2,0.1),this.add(R);let D=new W0(J,F9(100));D.position.set(0,20,0),D.scale.set(1,0.1,1),this.add(D)}dispose(){let J=new Set;this.traverse((Z)=>{if(Z.isMesh)J.add(Z.geometry),J.add(Z.material)});for(let Z of J)Z.dispose()}}function F9(J){let Z=new x8;return Z.color.setScalar(J),Z}function cZ(J,Z=!1){let Q=J[0].index!==null,$=new Set(Object.keys(J[0].attributes)),W=new Set(Object.keys(J[0].morphAttributes)),Y={},K={},X=J[0].morphTargetsRelative,H=new q8,q=0;for(let G=0;G<J.length;++G){let V=J[G],U=0;if(Q!==(V.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let E in V.attributes){if(!$.has(E))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+E+'" attribute exists among all geometries, or in none of them.'),null;if(Y[E]===void 0)Y[E]=[];Y[E].push(V.attributes[E]),U++}if(U!==$.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(X!==V.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let E in V.morphAttributes){if(!W.has(E))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(K[E]===void 0)K[E]=[];K[E].push(V.morphAttributes[E])}if(Z){let E;if(Q)E=V.index.count;else if(V.attributes.position!==void 0)E=V.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;H.addGroup(q,E,G),q+=E}}if(Q){let G=0,V=[];for(let U=0;U<J.length;++U){let E=J[U].index;for(let N=0;N<E.count;++N)V.push(E.getX(N)+G);G+=J[U].attributes.position.count}H.setIndex(V)}for(let G in Y){let V=TW(Y[G]);if(!V)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;H.setAttribute(G,V)}for(let G in K){let V=K[G][0].length;if(V===0)break;H.morphAttributes=H.morphAttributes||{},H.morphAttributes[G]=[];for(let U=0;U<V;++U){let E=[];for(let R=0;R<K[G].length;++R)E.push(K[G][R][U]);let N=TW(E);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;H.morphAttributes[G].push(N)}}return H}function TW(J){let Z,Q,$,W=-1,Y=0;for(let q=0;q<J.length;++q){let G=J[q];if(Z===void 0)Z=G.array.constructor;if(Z!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(Q===void 0)Q=G.itemSize;if(Q!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if($===void 0)$=G.normalized;if($!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(W===-1)W=G.gpuType;if(W!==G.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Y+=G.count*Q}let K=new Z(Y),X=new z8(K,Q,$),H=0;for(let q=0;q<J.length;++q){let G=J[q];if(G.isInterleavedBufferAttribute){let V=H/Q;for(let U=0,E=G.count;U<E;U++)for(let N=0;N<Q;N++){let R=G.getComponent(U,N);X.setComponent(U+V,N,R)}}else K.set(G.array,H);H+=G.count*Q}if(W!==void 0)X.gpuType=W;return X}var qq=(J,Z,Q)=>{let $=Math.min(1,Math.max(0,(Q-J)/(Z-J)));return $*$*(3-2*$)};function d5(J,Z){let Q=Math.hypot(J,Z),$=qq(48,95,Q);if($===0)return 0;return(Math.sin(J*0.035)*Math.cos(Z*0.03)*4+Math.sin(J*0.012+1.3)*Math.sin(Z*0.017+0.4)*8+Math.sin((J+Z)*0.08)*0.7+6)*$}function c5(J){let Z=J>>>0;return()=>{Z=Z+1831565813>>>0;let Q=Z;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}}function a8(J,Z,Q,{repeat:$,srgb:W=!0}={}){let Y=document.createElement("canvas");Y.width=J,Y.height=Z,Q(Y.getContext("2d"),J,Z);let K=new o9(Y);if(W)K.colorSpace=ZJ;if(K.anisotropy=8,$)K.wrapS=K.wrapT=JJ,K.repeat.set($,$);return K}var nZ="'Jua', 'Gowun Dodum', sans-serif";function J7(J,{color:Z="#fff",bg:Q="rgba(10,14,40,0.78)",accent:$="#ffd36b",scale:W=1}={}){let K=document.createElement("canvas").getContext("2d");K.font=`64px ${nZ}`;let H=Math.ceil(K.measureText(J).width)+72,q=112,G=a8(H,q,(N)=>{N.fillStyle=Q,N.strokeStyle=$,N.lineWidth=5,N.beginPath(),N.roundRect(4,4,H-8,q-8,(q-8)/2),N.fill(),N.stroke(),N.font=`64px ${nZ}`,N.fillStyle=Z,N.textAlign="center",N.textBaseline="middle",N.fillText(J,H/2,q/2+4)}),V=new A6({map:G,color:new z0(0.78,0.78,0.78),transparent:!0,depthWrite:!1,toneMapped:!1}),U=new X9(V),E=0.0078*W;return U.scale.set(H*E,q*E,1),U.renderOrder=10,U}function SW(J,Z="#5b3a22",Q="#ffe7b0"){return a8(512,128,($,W,Y)=>{let K=$.createLinearGradient(0,0,0,Y);K.addColorStop(0,Z),K.addColorStop(1,MJ(Z,-0.35)),$.fillStyle=K,$.fillRect(0,0,W,Y),$.strokeStyle="rgba(0,0,0,0.25)";for(let X=0;X<6;X++)$.beginPath(),$.moveTo(0,20+X*18),$.bezierCurveTo(W*0.3,14+X*18,W*0.6,28+X*18,W,18+X*18),$.stroke();$.strokeStyle="#e8c27a",$.lineWidth=6,$.strokeRect(6,6,W-12,Y-12),$.font=`58px ${nZ}`,$.textAlign="center",$.textBaseline="middle",$.fillStyle=Q,$.shadowColor="rgba(255,200,100,0.8)",$.shadowBlur=14,$.fillText(J,W/2,Y/2+4,W-40)})}function MJ(J,Z){let Q=new z0(J);return Q.offsetHSL(0,0,Z*0.5),"#"+Q.getHexString()}var RJ;function T6(){if(RJ)return RJ;return RJ=a8(64,64,(J)=>{let Z=J.createRadialGradient(32,32,0,32,32,32);Z.addColorStop(0,"rgba(255,255,255,1)"),Z.addColorStop(0.35,"rgba(255,255,255,0.8)"),Z.addColorStop(1,"rgba(255,255,255,0)"),J.fillStyle=Z,J.fillRect(0,0,64,64)},{srgb:!1}),RJ}var h8=Math.PI*2,Q7=Math.PI/180,G6=(J,Z)=>new I(Math.cos(J*Q7)*Z,0,Math.sin(J*Q7)*Z),oZ=(J,Z,Q)=>{let $=Math.sin(J*12.9898+Z*78.233+Q*37.719)*43758.5453;return $-Math.floor($)},sZ=new Map;function q0(J,Z={}){let Q=J+JSON.stringify(Z,($,W)=>W&&W.isTexture?W.uuid:W);if(!sZ.has(Q))sZ.set(Q,new k0({color:J,roughness:0.85,...Z}));return sZ.get(Q)}var D8={};function Gq(){D8.plank=a8(256,256,(J,Z,Q)=>{J.fillStyle="#e8e2d8",J.fillRect(0,0,Z,Q);let $=c5(3);for(let W=0;W<8;W++){let Y=200+Math.floor($()*40);J.fillStyle=`rgb(${Y},${Y-6},${Y-14})`,J.fillRect(W*32+1,0,30,Q),J.strokeStyle="rgba(80,50,30,0.18)";for(let K=0;K<4;K++){J.beginPath();let X=W*32+5+$()*22;J.moveTo(X,0),J.bezierCurveTo(X+4,Q*0.3,X-4,Q*0.6,X+2,Q),J.stroke()}J.fillStyle="rgba(40,25,10,0.55)",J.fillRect(W*32,0,2,Q)}}),D8.brick=a8(256,256,(J,Z,Q)=>{J.fillStyle="#d8d0c8",J.fillRect(0,0,Z,Q);let $=c5(11);for(let W=0;W<8;W++)for(let Y=-1;Y<5;Y++){let K=Y*64+W%2*32,X=150+Math.floor($()*70);J.fillStyle=`rgb(${X},${X-8},${X-12})`,J.beginPath(),J.roundRect(K+3,W*32+3,58,26,6),J.fill()}}),D8.cobble=a8(512,512,(J,Z,Q)=>{J.fillStyle="#3d4152",J.fillRect(0,0,Z,Q);let $=c5(5);for(let W=0;W<12;W++){let Y=-$()*30;while(Y<Z){let K=30+$()*26,X=105+Math.floor($()*50);J.fillStyle=`rgb(${X-10},${X-4},${X+12})`,J.beginPath(),J.roundRect(Y+3,W*42.6+3,K-6,36,12),J.fill(),Y+=K}}for(let W=0;W<160;W++){let Y=$()*Z,K=$()*Q,X=10+$()*46,H=J.createRadialGradient(Y,K,0,Y,K,X);H.addColorStop(0,`rgba(235,242,255,${0.55+$()*0.4})`),H.addColorStop(1,"rgba(235,242,255,0)"),J.fillStyle=H,J.fillRect(Y-X,K-X,X*2,X*2)}},{repeat:9}),D8.snowBump=a8(256,256,(J,Z,Q)=>{let $=J.createImageData(Z,Q),W=c5(9),Y=[];for(let X=0;X<289;X++)Y.push(W());let K=(X,H)=>Y[H%16*17+X%16];for(let X=0;X<Q;X++)for(let H=0;H<Z;H++){let q=H/Z*16,G=X/Q*16,V=Math.floor(q),U=Math.floor(G),E=q-V,N=G-U,R=E*E*(3-2*E),D=N*N*(3-2*N),F=(K(V,U)*(1-R)+K(V+1,U)*R)*(1-D)+(K(V,U+1)*(1-R)+K(V+1,U+1)*R)*D,M=Math.floor((F*0.8+W()*0.2)*255),O=(X*Z+H)*4;$.data[O]=$.data[O+1]=$.data[O+2]=M,$.data[O+3]=255}J.putImageData($,0,0)},{repeat:70,srgb:!1})}class $7{constructor(J=0.09){this.size=J,this.pos=[],this.base=[],this.phase=[],this.tmp=new z0}add(J,Z){this.pos.push(J.clone()),this.base.push(new z0(Z)),this.phase.push(Math.random()*h8)}build(J,Z=5){if(!this.pos.length)return null;let Q=new s0(this.size,10,8),$=new H9(Q,new x8({color:16777215}),this.pos.length),W=new M8;return this.pos.forEach((Y,K)=>{W.position.copy(Y),W.updateMatrix(),$.setMatrixAt(K,W.matrix),$.setColorAt(K,this.base[K].clone().multiplyScalar(Z))}),$.instanceMatrix.needsUpdate=!0,$.computeBoundingSphere(),this.mesh=$,this.intensity=Z,J.add($),$}update(J){if(!this.mesh)return;for(let Z=0;Z<this.pos.length;Z++)J(Z,this.tmp,this.base[Z],this.phase[Z]),this.tmp.multiplyScalar(this.intensity),this.mesh.setColorAt(Z,this.tmp);this.mesh.instanceColor.needsUpdate=!0}}var U6=["#ffc46b","#ff5a4f","#ffd36b","#5bd38a","#6fa8ff","#ff9bd2"];function S0(J,Z,Q,$,W=0,Y=0,K=0,X){let H=new W0(new A8(J,Z,Q),$);return H.position.set(W,Y,K),X?.add(H),H}function $8(J,Z,Q,$,W,Y=0,K=0,X=0,H){let q=new W0(new E8(J,Z,Q,$),W);return q.position.set(Y,K,X),H?.add(q),q}function w8(J,Z,Q=0,$=0,W=0,Y,K=16){let X=new W0(new s0(J,K,Math.max(8,K*0.75)),Z);return X.position.set(Q,$,W),Y?.add(X),X}function Uq(){let J={uTime:{value:0}},Z=new P8({uniforms:J,side:t7,depthWrite:!1,fog:!1,vertexShader:`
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
      }`}),Q=new W0(new s0(900,48,24),Z);return Q.frustumCulled=!1,Q.renderOrder=-10,{mesh:Q,uniforms:J}}function Vq(J){let Z=new G5(700,700,220,220);Z.rotateX(-Math.PI/2);let Q=Z.attributes.position;for(let Y=0;Y<Q.count;Y++)Q.setY(Y,d5(Q.getX(Y),Q.getZ(Y)));Z.computeVertexNormals();let $=new k0({color:"#dfe7f6",roughness:0.92,bumpMap:D8.snowBump,bumpScale:1.2});$.onBeforeCompile=(Y)=>{Y.uniforms.uTime=J,Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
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
        }`)};let W=new W0(Z,$);return W.receiveShadow=!0,W}function Fq(){let J=a8(256,256,($)=>{let W=$.createRadialGradient(128,128,0,128,128,128);W.addColorStop(0,"#fff"),W.addColorStop(0.82,"#fff"),W.addColorStop(1,"#000"),$.fillStyle=W,$.fillRect(0,0,256,256)},{srgb:!1}),Z=new k0({map:D8.cobble,alphaMap:J,transparent:!0,roughness:0.75,metalness:0.05,polygonOffset:!0,polygonOffsetFactor:-2}),Q=new W0(new Q5(31,96),Z);return Q.rotation.x=-Math.PI/2,Q.position.y=0.02,Q.receiveShadow=!0,Q}function zJ(J,Z,Q,$,W=0.28){let Y=new k8(J,Z,30,4),K=Y.attributes.position;for(let E=0;E<K.count;E++){let N=K.getX(E),R=K.getY(E),D=K.getZ(E);if(Math.hypot(N,D)<0.0001)continue;let F=oZ(Math.round(N*100)/100+Q,Math.round(R*100)/100,Math.round(D*100)/100),M=1+(F-0.5)*0.2;if(R<-Z/2+0.001)M+=0.1,R-=F*Z*0.16;K.setXYZ(E,N*M,R,D*M)}let X=Y.toNonIndexed(),H=X.attributes.position.count,q=new Float32Array(H*3),G=["#123f24","#18532f","#1f663a","#2a7444"].map((E)=>new z0(E)),V=new z0("#e4ecf8"),U=X.attributes.position;for(let E=0;E<H/3;E++){let R=((U.getY(E*3)+U.getY(E*3+1)+U.getY(E*3+2))/3+Z/2)/Z,D=$()<W*(0.5+R)?V:G[Math.floor($()*G.length)];for(let F=0;F<3;F++)q.set([D.r,D.g,D.b],(E*3+F)*3)}return X.setAttribute("color",new z8(q,3)),X.computeVertexNormals(),X}function Eq(J,Z){let Q=J.index?J.toNonIndexed():J,$=new z0(Z),W=new Float32Array(Q.attributes.position.count*3);for(let Y=0;Y<W.length;Y+=3)W.set([$.r,$.g,$.b],Y);return Q.setAttribute("color",new z8(W,3)),Q}function Dq(J){let Z=new f0,Q=c5(7),$=new k0({vertexColors:!0,flatShading:!0,roughness:0.8});$8(0.7,1,3,14,q0("#4a2f1d",{map:D8.plank}),0,1.5,0,Z),$8(2.2,2.5,1.2,24,q0("#8a1c24",{roughness:0.5}),0,0.6,0,Z);let W=new W0(new U8(2.25,0.12,8,40),q0("#e8b64a",{metalness:0.9,roughness:0.3}));W.rotation.x=Math.PI/2,W.position.y=1.2,Z.add(W);let Y=[];for(let O=0;O<7;O++){let B=6.6-O*0.84,k=4.4-O*0.24,C=2.2+O*2.25,_=new W0(zJ(B,k,O*3.1,Q),$);_.position.y=C+k/2,Z.add(_),Y.push({R:B,H:k,yb:C})}let K=Y[6].yb+Y[6].H,X=new s0(0.3,20,14),H=new k0({metalness:0.85,roughness:0.16}),q=["#c8102e","#e8b64a","#d9dde8","#2559c9","#b3166b","#c8102e"],G=new H9(X,H,150),V=new M8;for(let O=0;O<G.count;O++){let B=Y[Math.floor(Q()*Y.length)],k=0.06+Q()*0.6,C=Q()*h8,_=B.R*(1-k)*1.05+0.12;V.position.set(Math.cos(C)*_,B.yb+k*B.H-0.15,Math.sin(C)*_),V.scale.setScalar(0.75+Q()*0.6),V.updateMatrix(),G.setMatrixAt(O,V.matrix),G.setColorAt(O,new z0(q[O%q.length]))}G.castShadow=!0,Z.add(G);let U=360;for(let O=0;O<U;O++){let B=O/U,k=2.6+B*(K-3.2),C=Y.reduce((L,S)=>k>=S.yb?S:L,Y[0]),_=Math.min(0.95,(k-C.yb)/C.H),T=C.R*(1-_)*1.06+0.2,z=B*h8*8.5;J.add(new I(Math.cos(z)*T,k,Math.sin(z)*T),U6[O%U6.length])}let E=new q6;for(let O=0;O<10;O++){let B=O%2?0.55:1.35,k=O/10*h8+Math.PI/2;O?E.lineTo(Math.cos(k)*B,Math.sin(k)*B):E.moveTo(Math.cos(k)*B,Math.sin(k)*B)}let N=new i9(E,{depth:0.3,bevelEnabled:!0,bevelThickness:0.12,bevelSize:0.08,bevelSegments:2});N.center();let R=new W0(N,new k0({color:"#ffd36b",emissive:"#ffb21e",emissiveIntensity:2.2,metalness:0.4,roughness:0.3}));R.position.y=K+0.9,R.userData.dynamic=!0,Z.add(R);let D=new X9(new A6({map:T6(),color:new z0(0.9,0.65,0.3),blending:u5,depthWrite:!1,transparent:!0}));D.scale.setScalar(4.5),D.position.y=K+0.9,Z.add(D);let F=["#c8102e","#2d7d46","#2559c9","#e8b64a","#f2f2f2","#9b2fae"];for(let O=0;O<14;O++){let B=O/14*h8+Q()*0.3,k=3+Q()*1.6,C=0.55+Q()*0.55,_=new f0,T=F[O%F.length];S0(C,C*0.85,C,q0(T,{roughness:0.55}),0,C*0.425,0,_);let z=q0(T==="#e8b64a"?"#c8102e":"#ffd36b",{metalness:0.5,roughness:0.35});S0(C+0.02,C*0.86,0.1,z,0,C*0.425,0,_),S0(0.1,C*0.86,C+0.02,z,0,C*0.425,0,_);let L=new W0(new U8(0.13,0.05,6,12),z);if(L.position.y=C*0.85+0.08,_.add(L),_.position.set(Math.cos(B)*k,1.2,Math.sin(B)*k),k>4)_.position.y=0;_.rotation.y=Q()*h8,Z.add(_)}let M=new l5("#ffb867",90,34,2);return M.position.set(0,7,0),Z.add(M),{group:Z,star:R,top:K}}function iZ({len:J,half:Z,pitch:Q,eaveY:$,roofMat:W,gableMat:Y,wallHalf:K,wallLen:X}){let H=new f0,q=Math.tan(Q),G=Z/Math.cos(Q),V=$;$=K?V-(Z-K)*q:V;let U=q0("#eef3fb",{roughness:1});for(let E of[1,-1]){let N=new f0;N.position.set(0,$+Z/2*q,E*Z/2),N.rotation.x=E*Q,S0(J,0.14,G+0.05,W,0,0,0,N),S0(J+0.06,0.2,G+0.1,U,0,0.16,0,N);let R=new W0(new E8(0.14,0.14,J+0.06,10),U);R.rotation.z=Math.PI/2,R.position.set(0,0.1,E*G/2),N.add(R),H.add(N)}if(Y){let E=new q6;E.moveTo(-K,0),E.lineTo(K,0),E.lineTo(0,K*q),E.closePath();let N=new i9(E,{depth:0.14,bevelEnabled:!1});for(let R of[1,-1]){let D=new W0(N,Y);D.rotation.y=Math.PI/2,D.position.set(R>0?X/2-0.14:-X/2,V,0),H.add(D)}}return{group:H,ridgeY:$+Z*q,eave:$}}var Nq=[["눈꽃 베이커리","#b8432f"],["루돌프 핫초코","#7a3b26"],["별빛 오너먼트","#2b4a8b"],["털실 뜨개 공방","#7d2f6b"],["캔디케인 상점","#c42036"],["호두까기 장난감","#2f6b4a"],["은방울 종 가게","#8a6a1f"],["촛불 공방","#a0522d"],["진저 쿠키","#9c5a2c"],["겨울 모자점","#3b5f8a"],["리본 포장소","#b3245a"],["군밤 군고구마","#6b4423"]];function Oq(J){return a8(512,96,(Z,Q,$)=>{let Y=Q/10;for(let K=0;K<10;K++)Z.fillStyle=K%2?"#f6efe2":J,Z.fillRect(K*Y,0,Y,$*0.6),Z.beginPath(),Z.arc(K*Y+Y/2,$*0.6,Y/2,0,Math.PI),Z.fill()})}function Rq(J,Z,Q){let $=new f0,W=4.6,Y=3,K=2.8,X=q0("#6b4428",{map:D8.plank}),H=q0(MJ(Z,0.05),{map:D8.plank}),q=q0("#3b2616",{map:D8.plank});S0(4.6,0.2,3,q,0,0.1,0,$),S0(4.6,2.8,0.15,H,0,1.4,-1.425,$);for(let C of[1,-1])S0(0.15,2.8,3,H,C*2.2249999999999996,1.4,0,$);S0(4.3,1.05,0.7,X,0,0.525,1.15,$),S0(4.5,0.08,0.86,q,0,1.09,1.15,$);for(let C of[1.5,2.1])S0(3.9999999999999996,0.06,0.35,q,0,C,-1.2,$);let G=["#c8102e","#ffd36b","#2d7d46","#f2f2f2","#2559c9","#e86a92","#8b5a2b"];for(let C=0;C<18;C++){let _=q0(G[Math.floor(Q()*G.length)],{roughness:0.5,metalness:Q()<0.3?0.6:0}),T=C>=7,z=-1.6999999999999997+Q()*3.3999999999999995,L=T?C%2?1.53:2.13:1.13,S=T?-1.2:1.15+(Q()-0.5)*0.4,y=Q(),p=0.12+Q()*0.12;if(y<0.4)S0(p*1.4,p*1.4,p*1.4,_,z,L+p*0.7,S,$);else if(y<0.75)w8(p,_,z,L+p,S,$,12);else $8(p*0.7,p*0.7,p*2,10,_,z,L+p,S,$)}let V=new W0(new G5(4.1,1.4),q0("#ffb26b",{emissive:"#ff9a3c",emissiveIntensity:0.9}));V.position.set(0,1.8,-1.34),$.add(V),w8(0.14,q0("#fff2c4",{emissive:"#ffcf7a",emissiveIntensity:8}),0,2.55,0.2,$,10);let U=1.95,E=28*Q7,N=iZ({len:5.3,half:U,pitch:E,eaveY:2.8,roofMat:q0(MJ(Z,-0.25),{map:D8.plank}),gableMat:H,wallHalf:1.5,wallLen:4.6});$.add(N.group);let R=new W0(new G5(5.199999999999999,0.55),new k0({map:Oq(Z),alphaTest:0.5,side:y8,roughness:0.8})),D=N.eave;R.position.set(0,D-0.3,U-0.02),$.add(R);let F=Array(6).fill(q),M=SW(J);F[4]=new k0({map:M,emissive:"#ffffff",emissiveMap:M,emissiveIntensity:0.35,roughness:0.7});let O=new W0(new A8(3.1,0.75,0.1),F);O.position.set(0,N.ridgeY+0.45,0.15),$.add(O);for(let C of[1,-1])S0(0.08,0.5,0.08,q,C*1.2,N.ridgeY+0.05,0.15,$);let B=[],k=[];for(let C=0;C<=14;C++){let _=C/14,T=-2.5999999999999996+_*5.199999999999999;B.push({p:new I(T,D-0.08-Math.sin(_*Math.PI*3)**2*0.14,U+0.06),c:U6[C%3===0?0:C%U6.length]})}for(let C=0;C<22;C++){let _=-2.5999999999999996+Q()*5.199999999999999;k.push({p:new I(_,D+0.02,-U-0.05),s:0.15+Q()*0.4})}return{group:$,bulbs:B,icicles:k,lamp:new I(0,2.3,0.6)}}var vW=["#b8574a","#d7c19c","#6f86b0","#4f7d63","#c99a3e","#8d5a7a","#a8b8c8","#c4744c"];function Z7(J,Z,Q,$,W,Y,K=0){let X=new f0,H=new W0(new G5(J,Z),q0("#ffcf8a",{emissive:"#ffb04a",emissiveIntensity:2.4,roughness:0.4}));X.add(H);let q=q0("#f1ead9",{roughness:0.7});S0(J+0.16,0.08,0.1,q,0,Z/2+0.04,0.02,X),S0(J+0.3,0.1,0.22,q0("#eef3fb",{roughness:1}),0,-Z/2-0.02,0.07,X),S0(0.08,Z,0.1,q,-J/2-0.04,0,0.02,X),S0(0.08,Z,0.1,q,J/2+0.04,0,0.02,X),S0(0.05,Z,0.06,q,0,0,0.02,X),S0(J,0.05,0.06,q,0,0,0.02,X),X.position.set($,W,Y),X.rotation.y=K,Q.add(X)}function Mq(J,Z){let Q=new f0,$=4.2+J()*2.4,W=4.2+J()*2,Y=3.4+J()*1.8,K=vW[Z%vW.length],X=q0(K,{map:D8.plank});if(S0($,Y,W,X,0,Y/2,0,Q),S0($+0.3,0.5,W+0.3,q0("#5d5f6e",{map:D8.brick}),0,0.25,0,Q),J()<0.5){let _=q0("#3b2616");S0($+0.04,0.16,0.06,_,0,Y*0.55,W/2+0.03,Q);for(let T of[1,-1])S0(0.16,Y,0.06,_,T*($/2-0.08),Y/2,W/2+0.03,Q)}let H=["#7a2a2a","#3b4a5e","#5b3b2b","#2f4a3a"][Math.floor(J()*4)],q=(34+J()*10)*Q7,G=$/2+0.4,V=iZ({len:W+0.6,half:G,pitch:q,eaveY:Y,roofMat:q0(H,{map:D8.plank,roughness:0.7}),gableMat:X,wallHalf:$/2,wallLen:W});V.group.rotation.y=Math.PI/2,Q.add(V.group);let U=["#7a1e24","#2a4f3a","#2b3d66","#5b3418"][Math.floor(J()*4)];S0(1,1.9,0.12,q0(U,{map:D8.plank,roughness:0.6}),0,1.45,W/2+0.04,Q),w8(0.06,q0("#e8b64a",{metalness:1,roughness:0.3}),0.35,1.4,W/2+0.13,Q,8);let E=new W0(new U8(0.28,0.09,8,20),q0("#1d5e33",{roughness:0.9}));E.position.set(0,2.05,W/2+0.14),Q.add(E),S0(0.16,0.12,0.06,q0("#c8102e"),0,1.8,W/2+0.2,Q),w8(0.11,q0("#fff0c0",{emissive:"#ffc670",emissiveIntensity:6}),0,2.55,W/2+0.3,Q,10);let N=Math.min(Y-1,2);if($>4.6)Z7(0.85,1,Q,-$/2+0.95,N,W/2+0.01),Z7(0.85,1,Q,$/2-0.95,N,W/2+0.01);else Z7(0.7,0.9,Q,-$/2+0.75,N,W/2+0.01);if(Y>4.2)Z7(0.7,0.8,Q,0,Y+0.5,W/2+0.01);for(let _ of[1,-1])Z7(0.8,1,Q,_*($/2+0.01),N,0,_*Math.PI/2);let R=(J()-0.5)*$*0.4,D=-W/4,F=V.ridgeY+0.6;S0(0.6,F-Y+0.5,0.6,q0("#7a4a3a",{map:D8.brick}),R,Y-0.5+(F-Y+0.5)/2,D,Q),S0(0.72,0.18,0.72,q0("#eef3fb",{roughness:1}),R,F+0.1,D,Q);let M=[],O=[],B=W/2+0.3+0.02,k=V.ridgeY,C=J()<0.5;for(let _=0;_<=20;_++){let T=_/20,z=-G+T*G*2,L=V.eave+(G-Math.abs(z))*Math.tan(q)+0.22;M.push({p:new I(z,L,B),c:C?"#ffc46b":U6[_%U6.length]})}for(let _ of[1,-1])for(let T=0;T<16;T++)O.push({p:new I(_*(G+0.02),V.eave-0.02,-W/2-0.3+J()*(W+0.6)),s:0.15+J()*0.5});return{group:Q,bulbs:M,icicles:O,w:$,d:W,ridge:k}}function zq(){let J=new f0,Z=q0("#1e2230",{metalness:0.6,roughness:0.45});$8(0.28,0.34,0.4,12,Z,0,0.2,0,J),$8(0.07,0.11,3.6,10,Z,0,2,0,J),S0(0.42,0.06,0.42,Z,0,3.8,0,J),S0(0.36,0.55,0.36,q0("#ffe2a8",{emissive:"#ffbf5e",emissiveIntensity:4,roughness:0.3}),0,4.1,0,J);for(let[W,Y]of[[1,1],[1,-1],[-1,1],[-1,-1]])S0(0.04,0.56,0.04,Z,W*0.19,4.1,Y*0.19,J);let Q=new W0(new k8(0.34,0.35,4),Z);Q.rotation.y=Math.PI/4,Q.position.y=4.55,J.add(Q),w8(0.07,Z,0,4.78,0,J,8),S0(0.3,0.18,0.06,q0("#c8102e",{roughness:0.5}),0,3,0.1,J);let $=new W0(new U8(0.22,0.07,6,16),q0("#1d5e33"));return $.position.set(0,3.25,0.12),J.add($),J}function Bq(J){let Z=new f0,Q=q0("#f2f6fc",{roughness:0.95});w8(0.95,Q,0,0.8,0,Z,24),w8(0.68,Q,0,2,0,Z,24),w8(0.48,Q,0,2.95,0,Z,24);let $=q0("#141414",{roughness:0.4});for(let X of[1,-1])w8(0.06,$,X*0.16,3.05,0.42,Z,8);for(let X=0;X<3;X++)w8(0.07,$,0,1.75+X*0.28,0.66-Math.abs(X-1)*0.04,Z,8);let W=new W0(new k8(0.07,0.45,10),q0("#ff7a1a",{roughness:0.6}));W.rotation.x=Math.PI/2,W.position.set(0,2.95,0.65),Z.add(W);let Y=q0("#1b1b22",{roughness:0.5});$8(0.5,0.5,0.06,20,Y,0,3.36,0,Z),$8(0.32,0.34,0.55,20,Y,0,3.65,0,Z),$8(0.345,0.345,0.1,20,q0("#c8102e"),0,3.45,0,Z);let K=new W0(new U8(0.5,0.12,8,24),q0(J()<0.5?"#c8102e":"#2d7d46",{roughness:0.9}));K.rotation.x=Math.PI/2,K.position.y=2.5,Z.add(K);for(let X of[1,-1]){let H=$8(0.03,0.04,1.1,6,q0("#4a2f1d"),X*0.9,2.2,0,Z);H.rotation.z=X*-1}return Z}function _q(){let J=new f0,Z=q0("#c41e2e",{roughness:0.35,metalness:0.2});$8(0.08,0.1,1,10,q0("#222630",{metalness:0.6,roughness:0.4}),0,0.5,0,J),S0(0.9,1,0.7,Z,0,1.5,0,J);let Q=new W0(new E8(0.45,0.45,0.7,20,1,!1,0,Math.PI),Z);return Q.rotation.z=Math.PI/2,Q.rotation.y=Math.PI/2,Q.position.y=2,J.add(Q),S0(0.5,0.06,0.04,q0("#e8b64a",{metalness:1,roughness:0.25}),0,1.75,0.36,J),S0(0.92,0.12,0.72,q0("#eef3fb",{roughness:1}),0,2.42,0,J).scale.set(0.7,1,0.9),S0(0.42,0.28,0.03,q0("#fff6e4"),0,1.35,0.36,J),J}function Lq(){let J=new f0,Z=q0("#5a361f",{map:D8.plank,roughness:0.6});S0(2.4,0.12,1.1,Z,0,1,0,J);for(let[Y,K]of[[1,1],[1,-1],[-1,1],[-1,-1]])S0(0.1,1,0.1,Z,Y*1.1,0.5,K*0.45,J);S0(2.3,0.5,0.06,Z,0,0.7,-0.5,J);for(let Y=0;Y<8;Y++){let K=S0(0.4,0.03,0.28,q0(Y%3?"#fff6e4":"#f3d9b0"),-0.7+Y%3*0.06,1.08+Y*0.03,-0.1+Y%2*0.05,J);K.rotation.y=Y*0.37%0.6-0.3}$8(0.08,0.1,0.16,10,q0("#1a2a5a",{roughness:0.2,metalness:0.3}),0.55,1.14,0.1,J);let Q=$8(0.01,0.05,0.6,6,q0("#f7f2e6"),0.55,1.4,0.1,J);Q.rotation.z=-0.35,$8(0.12,0.16,0.05,12,q0("#e8b64a",{metalness:1,roughness:0.3}),0.9,1.08,-0.25,J),$8(0.02,0.02,0.45,6,q0("#e8b64a",{metalness:1,roughness:0.3}),0.9,1.3,-0.25,J);let $=new W0(new k8(0.2,0.22,16,1,!0),q0("#2d7d46",{side:y8,emissive:"#ffcf7a",emissiveIntensity:0.5}));$.position.set(0.9,1.55,-0.25),J.add($),w8(0.07,q0("#fff2c4",{emissive:"#ffcf7a",emissiveIntensity:8}),0.9,1.47,-0.25,J,8),S0(0.7,0.08,0.7,Z,0,0.6,-1,J),S0(0.7,0.9,0.08,Z,0,1.05,-1.32,J);for(let[Y,K]of[[1,1],[1,-1],[-1,1],[-1,-1]])S0(0.06,0.6,0.06,Z,Y*0.3,0.3,-1+K*0.3,J);$8(0.08,0.1,3.2,8,q0("#f2f2f2"),1.6,1.6,-0.6,J);for(let Y=0;Y<6;Y++){let K=$8(0.105,0.105,0.2,8,q0("#c8102e"),1.6,0.3+Y*0.5,-0.6,J);K.rotation.y=Y}w8(0.16,q0("#e8b64a",{metalness:1,roughness:0.25}),1.6,3.3,-0.6,J,12);let W=S0(1.3,0.32,0.06,q0("#7a2a2a",{map:D8.plank}),2.1,2.7,-0.6,J);return W.rotation.y=0.2,J}function Cq(){let J=new f0,Z=q0("#8a8fa0",{map:D8.brick,roughness:0.9,side:y8}),Q=new W0(new E8(1.4,1.5,1,28,1,!0),Z);Q.position.y=0.5,J.add(Q);let $=new W0(new U8(1.45,0.16,8,32),q0("#eef3fb",{roughness:1}));$.rotation.x=Math.PI/2,$.position.y=1.02,J.add($);let W=new W0(new Q5(1.35,32),q0("#2e6fb0",{emissive:"#2a6dd8",emissiveIntensity:1.6,roughness:0.1,metalness:0.3}));W.rotation.x=-Math.PI/2,W.position.y=0.7,J.add(W);let Y=q0("#5a361f",{map:D8.plank});for(let X of[1,-1])S0(0.16,2.6,0.16,Y,X*1.3,1.3,0,J);S0(2.9,0.12,0.12,Y,0,2.3,0,J);let K=iZ({len:3.3,half:1.3,pitch:35*Q7,eaveY:2.5,roofMat:q0("#7a2a2a",{map:D8.plank})});return J.add(K.group),$8(0.25,0.2,0.35,12,q0("#6b4428",{map:D8.plank}),0.4,1.6,0,J),J}function Pq(){let J=new f0,Z=q0("#5a361f",{map:D8.plank});for(let Y of[1,-1])S0(0.22,3.6,0.22,Z,Y*1,1.8,0,J);S0(2.5,0.25,0.3,Z,0,3.6,0,J);let Q=[];for(let Y=0;Y<=12;Y++){let K=Y/12;Q.push(new r(0.12+Math.pow(K,2.2)*0.62+(K>0.92?0.06:0),0.9-K*0.9))}let $=new W0(new H6(Q,32),q0("#e8b64a",{metalness:1,roughness:0.22,side:y8}));$.position.y=2.45,J.add($),w8(0.12,q0("#c9952e",{metalness:1,roughness:0.3}),0,2.4,0,J,10),S0(0.6,0.2,0.08,q0("#c8102e",{roughness:0.5}),0,3.35,0.15,J);let W=aZ(!1);return W.position.set(1.9,0,0.6),W.rotation.y=-0.6,W.scale.setScalar(1.25),J.add(W),{group:J,bell:$}}function aZ(J){let Z=new f0,Q=q0("#8a5a36",{roughness:0.9}),$=q0("#d9bf9a",{roughness:0.9}),W=new W0(new z5(0.32,0.9,6,12),Q);W.rotation.z=Math.PI/2,W.position.y=1.1,Z.add(W);for(let[H,q]of[[0.45,0.18],[0.45,-0.18],[-0.45,0.18],[-0.45,-0.18]])$8(0.06,0.05,0.85,8,Q,H,0.45,q,Z);let Y=$8(0.14,0.18,0.6,10,Q,0.68,1.45,0,Z);Y.rotation.z=-0.6,w8(0.24,Q,0.92,1.75,0,Z,14),w8(0.15,$,1.12,1.7,0,Z,12).scale.set(1.3,0.9,0.9),w8(0.07,J?q0("#ff2a2a",{emissive:"#ff1a1a",emissiveIntensity:9}):q0("#222"),1.3,1.72,0,Z,10);let X=q0("#d9c7a6",{roughness:0.7});for(let H of[1,-1]){let q=$8(0.03,0.04,0.55,6,X,0.85,2.15,H*0.14,Z);q.rotation.x=H*0.4;let G=$8(0.025,0.03,0.3,6,X,0.95,2.3,H*0.24,Z);G.rotation.z=-0.8}return w8(0.09,$,-0.75,1.25,0,Z,8),Z}function Aq(){let J=new f0;S0(1.5,0.8,1.1,q0("#6b4428",{map:D8.plank}),0,0.4,0,J),S0(1.56,0.12,1.16,q0("#eef3fb",{roughness:1}),0,0.82,0,J);let Z=["#c8102e","#2559c9","#e8b64a","#2d7d46","#9b2fae"];for(let Q=0;Q<5;Q++){let $=-0.5+Q*0.25,W=$8(0.09,0.09,1,10,q0(Z[Q],{roughness:0.4}),$,1.3,Q%2*0.2-0.1,J);W.rotation.z=(Q-2)*0.08;let Y=new W0(new k8(0.11,0.25,10),q0("#f2f2f2"));Y.position.set($+(Q-2)*-0.07,1.92,Q%2*0.2-0.1),J.add(Y)}return J}function kq(){let J=new f0,Z=new W0(new s0(0.85,20,16),q0("#8a1c24",{roughness:0.9}));Z.scale.set(1,1.15,1),Z.position.y=0.9,J.add(Z);let Q=$8(0.25,0.45,0.4,14,q0("#8a1c24",{roughness:0.9}),0,1.95,0,J);Q.rotation.z=0.1;let $=new W0(new U8(0.27,0.06,8,16),q0("#e8b64a",{metalness:0.8,roughness:0.3}));$.rotation.x=Math.PI/2,$.position.y=1.85,J.add($);let W=["#2d7d46","#2559c9","#e8b64a","#f2f2f2"];for(let Y=0;Y<4;Y++){let K=0.35+Y%2*0.15,X=S0(K,K,K,q0(W[Y],{roughness:0.5}),Math.cos(Y*1.7)*1.1,K/2,Math.sin(Y*1.7)*1.1,J);X.rotation.y=Y,S0(K+0.02,K+0.02,0.06,q0("#c8102e"),X.position.x,K/2,X.position.z,J).rotation.y=Y}return J}function Iq(){let J=new f0,Z=q0("#f2f6fc",{roughness:0.95}),Q=new W0(new s0(1,20,12,0,Math.PI*2,0,Math.PI/2),Z);Q.scale.set(1.2,0.45,1),J.add(Q);for(let Y=0;Y<9;Y++){let K=Y<5?0:Y<8?1:2,X=Y/(K===0?5:3)*Math.PI*2,H=K===0?0.42:K===1?0.22:0;w8(0.2,Z,Math.cos(X)*H,0.5+K*0.3,Math.sin(X)*H,J,12)}let $=$8(0.3,0.24,0.5,14,q0("#2559c9",{roughness:0.4,metalness:0.3}),1.1,0.25,0.3,J);$.rotation.z=0.15,$8(0.06,0.08,2.2,8,q0("#5a361f"),-1,1.1,0,J);let W=new W0(new Q5(0.45,28),new k0({map:a8(128,128,(Y)=>{["#c8102e","#f6efe2","#c8102e","#ffd36b"].forEach((K,X)=>{Y.fillStyle=K,Y.beginPath(),Y.arc(64,64,62-X*16,0,Math.PI*2),Y.fill()})}),side:y8}));return W.position.set(-1,2.2,0.08),J.add(W),J}function wq(){let J=new f0,Z=q0("#e8b64a",{metalness:1,roughness:0.25}),Q=new W0(new U8(0.8,0.09,10,40),Z);Q.scale.set(0.75,1.2,1),Q.position.y=1.9,J.add(Q);let $=new W0(new Q5(0.8,40),new k0({color:"#cfe2ff",metalness:1,roughness:0.04}));$.scale.set(0.75,1.2,1),$.position.set(0,1.9,0.01),J.add($);for(let W of[1,-1]){let Y=S0(0.08,1,0.08,Z,W*0.45,0.5,-0.15,J);Y.rotation.x=0.2}return w8(0.12,Z,0,3,0,J,12),J}function Tq(J){let Z=new f0,Q=new $7(0.08),$=q0("#e8b64a",{metalness:1,roughness:0.25});$8(5.3,5.5,0.5,40,q0("#8a8fa0",{map:D8.brick}),0,0.25,0,Z);let W=new f0;W.userData.dynamic=!0,Z.add(W),$8(5,5,0.22,40,q0("#7a1e24",{map:D8.plank,roughness:0.5}),0,0.6,0,W),$8(0.55,0.55,4,20,q0("#f1ead9",{roughness:0.4}),0,2.6,0,W);let Y=a8(512,64,(V,U,E)=>{for(let N=0;N<16;N++)V.fillStyle=N%2?"#f6efe2":"#c42036",V.fillRect(N*U/16,0,U/16,E)}),K=new W0(new k8(5.8,2.4,32,1,!0),new k0({map:Y,side:y8,roughness:0.7}));K.position.y=5.75,W.add(K);let X=new W0(new E8(5.8,5.8,0.6,40,1,!0),q0("#e8b64a",{metalness:0.8,roughness:0.35,side:y8}));X.position.y=4.55,W.add(X),w8(0.35,$,0,7.1,0,W,16);let H=[],q=["#f4efe6","#e9c6d8","#d8c9a8","#cfdcf0"];for(let V=0;V<10;V++){let U=V/10*h8,E=3.7;$8(0.05,0.05,4,8,$,Math.cos(U)*3.7,2.6,Math.sin(U)*3.7,W);let N=new f0,R=q0(q[V%q.length],{roughness:0.45}),D=new W0(new z5(0.28,0.8,6,12),R);D.rotation.z=Math.PI/2,N.add(D);let F=$8(0.13,0.17,0.6,10,R,0.55,0.35,0,N);F.rotation.z=-0.5;let M=S0(0.5,0.25,0.24,R,0.85,0.62,0,N);M.rotation.z=-0.4,S0(0.4,0.08,0.3,q0("#c42036"),0,0.3,0,N);for(let[B,k]of[[0.35,0.12],[0.35,-0.12],[-0.35,0.12],[-0.35,-0.12]]){let C=$8(0.05,0.04,0.6,6,R,B,-0.4,k,N);C.rotation.z=B>0?0.5:-0.5}let O=$8(0.03,0.08,0.5,6,q0("#e8b64a",{metalness:0.6,roughness:0.4}),-0.6,0.1,0,N);O.rotation.z=0.9,N.position.set(Math.cos(U)*3.7,1.8,Math.sin(U)*3.7),N.rotation.y=-U-Math.PI,N.userData.phase=J()*h8,W.add(N),H.push(N)}for(let V=0;V<40;V++){let U=V/40*h8;Q.add(new I(Math.cos(U)*5.86,4.3,Math.sin(U)*5.86),V%2?"#ffd36b":"#fff1d6"),Q.add(new I(Math.cos(U)*5.86,4.8,Math.sin(U)*5.86),V%2?"#fff1d6":"#ff5a4f")}Q.build(W,5);let G=new l5("#ffcf8a",40,16,2);return G.position.y=3.5,Z.add(G),{group:Z,update(V){W.rotation.y=V*0.35;for(let U of H)U.position.y=1.8+Math.sin(V*2.2+U.userData.phase)*0.35;Q.update((U,E,N)=>E.copy(N).multiplyScalar((Math.floor(V*4)+U)%4<2?1:0.35))}}}function Sq(){let J=new f0,Z=15,Q=12,$=q0("#d9dde8",{metalness:0.8,roughness:0.35});for(let U of[1.8,-1.8])for(let E of[1,-1]){let N=Math.hypot(6,15),R=S0(0.4,N,0.4,$,E*3,7.5,U,J);R.rotation.z=E*Math.atan2(6,15)}S0(8,0.4,0.4,$,0,2.5,1.8,J),S0(8,0.4,0.4,$,0,2.5,-1.8,J),S0(9,0.4,5,q0("#5d5f6e",{map:D8.brick}),0,0.2,0,J);let W=new f0;W.userData.dynamic=!0,W.position.y=15,J.add(W);let Y=$8(0.5,0.5,4,16,$,0,0,0,W);Y.rotation.x=Math.PI/2;let K=new $7(0.1),X=16;for(let U of[1,-1]){let E=new W0(new U8(12,0.14,8,120),$);E.position.z=U,W.add(E);let N=new W0(new U8(7.4399999999999995,0.08,6,80),$);N.position.z=U,W.add(N);for(let R=0;R<X;R++){let D=R/X*h8,F=$8(0.06,0.06,12,6,$,Math.cos(D)*12/2,Math.sin(D)*12/2,U,W);F.rotation.z=D-Math.PI/2;for(let M=1;M<=6;M++){let O=M/6.5*12;K.add(new I(Math.cos(D)*O,Math.sin(D)*O,U*1.08),"#ffffff")}}for(let R=0;R<96;R++){let D=R/96*h8;K.add(new I(Math.cos(D)*12,Math.sin(D)*12,U*1.12),"#ffffff")}}let H=[],q=["#c42036","#2559c9","#e8b64a","#2d7d46","#e86a92","#f2f2f2"];for(let U=0;U<X;U++){let E=U/X*h8,N=new f0;N.position.set(Math.cos(E)*12,Math.sin(E)*12,0);let R=new f0;R.position.y=-1,S0(1.4,1.1,1.3,q0(q[U%q.length],{roughness:0.4,metalness:0.2}),0,0,0,R),S0(1.2,0.5,1.32,q0("#ffe2a8",{emissive:"#ffbf5e",emissiveIntensity:1.6}),0,0.15,0,R);let D=new W0(new E8(0.1,0.85,0.4,4),q0("#eef3fb",{roughness:1}));D.rotation.y=Math.PI/4,D.position.y=0.75,R.add(D),$8(0.04,0.04,1.6,6,$,0,0.9,0,R),N.add(R),W.add(N),H.push(N)}K.build(W,4);let G=K.pos.map((U)=>Math.atan2(U.y,U.x)/h8+0.5),V=K.pos.map((U)=>Math.hypot(U.x,U.y)/12);return{group:J,update(U){W.rotation.z=U*0.06;for(let N of H)N.rotation.z=-W.rotation.z;let E=Math.floor(U/12)%2;K.update((N,R)=>{if(E===0)R.setHSL((G[N]+U*0.08)%1,0.9,0.6);else R.setHSL((V[N]*0.6-U*0.25+10)%1,0.85,0.6)})}}}function vq(J,Z,Q){let $=[zJ(2.4,3.2,1,Z,0.35).translate(0,2.6,0),zJ(1.85,2.8,2,Z,0.35).translate(0,4.3,0),zJ(1.25,2.4,3,Z,0.45).translate(0,5.8,0),Eq(new E8(0.22,0.32,1.4,8).translate(0,0.7,0),"#3b2616")];$[3].computeVertexNormals();let W=cZ($),Y=new k0({vertexColors:!0,flatShading:!0,roughness:0.85}),K=[...Q],X=0;while(K.length<J+Q.length&&X++<J*20){let G=Z()*h8,V=64+Math.pow(Z(),0.7)*190,U=Math.cos(G)*V,E=Math.sin(G)*V;if(Math.hypot(U-49.5,E+49.5)<18)continue;K.push({x:U,z:E,s:0.9+Z()*1.5})}let H=new H9(W,Y,K.length),q=new M8;return K.forEach((G,V)=>{q.position.set(G.x,d5(G.x,G.z)-0.2,G.z),q.rotation.set((Z()-0.5)*0.06,Z()*h8,(Z()-0.5)*0.06),q.scale.set(G.s*(0.9+Z()*0.2),G.s*(0.85+Z()*0.35),G.s*(0.9+Z()*0.2)),q.updateMatrix(),H.setMatrixAt(V,q.matrix)}),H.castShadow=!0,H.receiveShadow=!0,H.computeBoundingSphere(),H}function jq(J){let Z=new f0,Q=new k0({color:"#c7d3ea",flatShading:!0,roughness:1,fog:!0});for(let $=0;$<26;$++){let W=$/26*h8+J()*0.2,Y=380+J()*120,K=70+J()*110,X=new k8(60+J()*70,K,7,3),H=X.attributes.position;for(let G=0;G<H.count;G++)if(H.getY(G)<K/2-0.1)H.setXYZ(G,H.getX(G)*(0.85+oZ(H.getX(G),H.getY(G),$)*0.4),H.getY(G),H.getZ(G)*(0.85+oZ(H.getZ(G),$,H.getY(G))*0.4));X.computeVertexNormals();let q=new W0(X,Q);q.position.set(Math.cos(W)*Y,K/2-12,Math.sin(W)*Y),Z.add(q)}return Z}function fq(J){J.updateMatrixWorld(!0);let Z=new Map,Q=[];J.traverse((W)=>{if(!W.isMesh||W.isInstancedMesh||Array.isArray(W.material))return;for(let H=W;H;H=H.parent)if(H.userData.dynamic)return;let Y=W.geometry.index?W.geometry.toNonIndexed():W.geometry.clone();Y.applyMatrix4(W.matrixWorld);let K=["position","normal","uv"];if(W.material.vertexColors)K.push("color");for(let H of Object.keys(Y.attributes))if(!K.includes(H))Y.deleteAttribute(H);if(!Y.attributes.uv)Y.setAttribute("uv",new d0(new Float32Array(Y.attributes.position.count*2),2));if(!Y.attributes.normal)Y.computeVertexNormals();Y.clearGroups();let X=W.material.uuid;if(!Z.has(X))Z.set(X,{mat:W.material,list:[],shadow:W.castShadow!==!1});Z.get(X).list.push(Y),Q.push(W)});let $=new f0;for(let{mat:W,list:Y}of Z.values()){let K=cZ(Y,!1);if(!K)continue;let X=new W0(K,W);X.castShadow=!W.emissiveIntensity||W.emissiveIntensity<1,X.receiveShadow=!0,$.add(X)}return Q.forEach((W)=>W.removeFromParent()),$}function jW(J,{lowQuality:Z}){Gq();let Q=c5(2025),$={value:0},W=[],Y=[],K=[],X=[],H=Uq();J.add(H.mesh),J.add(Vq($)),J.add(Fq()),J.add(jq(Q));let q=new I(-0.42,0.5,-0.76).normalize(),G=new W0(new s0(26,32,16),new x8({color:new z0(2.4,2.35,2.1),fog:!1}));G.position.copy(q).multiplyScalar(820),J.add(G);let V=new X9(new A6({map:T6(),color:new z0(0.5,0.55,0.8),blending:u5,depthWrite:!1,fog:!1,transparent:!0}));V.position.copy(G.position),V.scale.setScalar(260),J.add(V),J.add(new fZ("#5468b8","#1a1c34",1.1));let U=new xZ("#b4c6ff",1.4);U.position.copy(q).multiplyScalar(90),U.castShadow=!0,U.shadow.mapSize.setScalar(Z?1024:4096);let E=U.shadow.camera;E.left=E.bottom=-62,E.right=E.top=62,E.near=10,E.far=220,U.shadow.bias=-0.0004,U.shadow.normalBias=0.04,J.add(U);let N=new f0;J.add(N);let R=new $7(0.085),D=new $7(0.1),F=[],M=Dq(D);N.add(M.group),W.push({x:0,z:0,r:5.2});let O=[],B=[];for(let i=0;i<12;i++){let K0=15+i*30,j=G6(K0,15),g=zq();g.position.copy(j),N.add(g),W.push({x:j.x,z:j.z,r:0.35}),O.push(new I(j.x,3.75,j.z))}for(let i=0;i<12;i++){let K0=O[i],j=O[(i+1)%12],g=16,b=null;for(let o=0;o<=16;o++){let w=o/16,O0=K0.clone().lerp(j,w);if(O0.y-=Math.sin(w*Math.PI)*1.1,o>0&&o<16)R.add(O0.clone().setY(O0.y-0.1),U6[(i+o)%U6.length]);if(b)B.push(b,O0);b=O0}let Y0=new I(0,M.top-1.5,0),l=K0;for(let o=1;o<26;o++){let w=o/26,O0=Y0.clone().lerp(l,w);if(O0.y-=Math.sin(w*Math.PI)*2.2,Math.hypot(O0.x,O0.z)>7.5&&o%2===0)R.add(O0,i%2?"#fff1d6":"#ffd36b")}}let k=new PZ(new q8().setFromPoints(B),new XJ({color:"#15161d"}));J.add(k);let C=[];for(let i=0;i<4;i++)for(let K0 of[22.5,45,67.5])C.push(i*90+K0);let _=Z?4:12;C.forEach((i,K0)=>{let[j,g]=Nq[K0],b=Rq(j,g,Q),Y0=G6(i,25);if(b.group.position.copy(Y0),b.group.lookAt(0,0,0),N.add(b.group),b.group.updateMatrixWorld(!0),b.bulbs.forEach((l)=>R.add(b.group.localToWorld(l.p.clone()),l.c)),b.icicles.forEach((l)=>F.push({p:b.group.localToWorld(l.p.clone()),s:l.s})),K0%(12/_)===0){let l=new l5("#ffb867",14,10,2);l.position.copy(b.group.localToWorld(b.lamp.clone())),J.add(l)}W.push({x:Y0.x,z:Y0.z,r:2.7})});let T=[];for(let i=0;i<16;i++){let K0=11.25+i*22.5,j=(g)=>Math.abs((K0-g+540)%360-180)<13;if(j(0)||j(90)||j(180)||j(270)||j(135))continue;T.push({a:K0,r:41})}for(let i=0;i<18;i++){let K0=10+i*20;if(((g,b)=>Math.abs((K0-g+540)%360-180)<b)(315,24))continue;T.push({a:K0,r:54+Q()*3})}T.forEach((i,K0)=>{let j=Mq(Q,K0),g=G6(i.a,i.r);g.y=d5(g.x,g.z),j.group.position.copy(g),j.group.lookAt(0,g.y,0),j.group.rotateY((Q()-0.5)*0.3),N.add(j.group),j.group.updateMatrixWorld(!0),j.bulbs.forEach((b)=>R.add(j.group.localToWorld(b.p.clone()),b.c)),j.icicles.forEach((b)=>F.push({p:j.group.localToWorld(b.p.clone()),s:b.s})),W.push({x:g.x,z:g.z,r:Math.max(j.w,j.d)/2+0.6})});let z=Tq(Q),L=G6(135,37);z.group.position.copy(L),N.add(z.group),W.push({x:L.x,z:L.z,r:5.6}),X.push(z.update);let S=Sq(),y=G6(315,70);y.y=d5(y.x,y.z),S.group.position.copy(y),S.group.lookAt(0,y.y,0),N.add(S.group),W.push({x:y.x,z:y.z,r:5}),X.push(S.update);for(let[i,K0]of[[160,11],[300,32],[40,33],[205,47]]){let j=Bq(Q),g=G6(i,K0);g.y=d5(g.x,g.z),j.position.copy(g),j.lookAt(0,g.y,0),N.add(j),W.push({x:g.x,z:g.z,r:1.1})}let p=[];for(let i=0;i<24;i++){let K0=i*15+7.5,j=(b,Y0)=>Math.abs((K0-b+540)%360-180)<Y0;if(j(0,9)||j(90,9)||j(180,9)||j(270,9)||j(135,14))continue;let g=G6(K0,32+Q()*2);p.push({x:g.x,z:g.z,s:0.55+Q()*0.3}),W.push({x:g.x,z:g.z,r:1})}J.add(vq(Z?380:900,Q,p));let u=new H9(new k8(0.045,1,6).rotateX(Math.PI).translate(0,-0.5,0),new k0({color:"#dff3ff",roughness:0.08,metalness:0.1,transparent:!0,opacity:0.85,emissive:"#7fb6ff",emissiveIntensity:0.15}),F.length),a=new M8;F.forEach((i,K0)=>{a.position.copy(i.p),a.scale.set(1,i.s,1),a.updateMatrix(),u.setMatrixAt(K0,a.matrix)}),u.computeBoundingSphere(),J.add(u);let s=(i,K0,j,g,b,Y0=3.2,l=3.2)=>{let o=G6(g,b);j.position.copy(o),j.lookAt(0,0,0),N.add(j);let w=J7(K0);return w.position.set(o.x,l,o.z),w.userData.baseY=l,J.add(w),K.push(w),Y.push({id:i,label:K0,pos:o,radius:Y0,sprite:w}),o},t=s("letter","✉️ 산타에게 편지",Lq(),0,19.5,4,3.8);W.push({x:t.x,z:t.z,r:1.4}),t=s("card","\uD83D\uDC8C 크리스마스 카드",_q(),90,19.5,3.8,3.4),W.push({x:t.x,z:t.z,r:0.7}),t=s("wish","\uD83C\uDFEE 소원 등 날리기",Cq(),180,19.5,4.2,4.2),W.push({x:t.x,z:t.z,r:1.7});let d=Pq();t=s("sleigh","\uD83D\uDEF7 산타 썰매 부르기",d.group,270,19.5,4,4.6),W.push({x:t.x,z:t.z,r:1.3}),t=s("fireworks","\uD83C\uDF86 불꽃놀이",Aq(),45,10,3.4,2.9),W.push({x:t.x,z:t.z,r:0.9}),t=s("mirror","\uD83E\uDDDD 요정 꾸미기",wq(),225,10,3.2,3.7),W.push({x:t.x,z:t.z,r:0.6}),t=s("gifts","\uD83C\uDF81 미니게임: 선물 받기",kq(),315,10,3.4,3.4),W.push({x:t.x,z:t.z,r:1.1}),t=s("snowball","☃️ 미니게임: 눈덩이 과녁",Iq(),135,10,3.4,3.4),W.push({x:t.x,z:t.z,r:1.2});{let i=J7("\uD83C\uDF84 트리 불빛 바꾸기");i.position.set(0,4.2,7.3),i.userData.baseY=4.2,J.add(i),K.push(i),Y.push({id:"tree",label:"\uD83C\uDF84 트리 불빛 바꾸기",pos:new I(0,0,0),radius:9,sprite:i,ring:5.2})}R.build(J,5),D.build(M.group,5),N.add(fq(N));let V0=0,E0=0,v0=D.pos.map((i)=>i.y/M.top),o0=D.pos.map((i)=>Math.atan2(i.z,i.x)/h8+0.5),J0=[(i,K0,j,g,b)=>K0.copy(j).multiplyScalar(0.55+0.45*Math.sin(b*2.2+g)),(i,K0,j,g,b)=>K0.setRGB(1,0.78,0.45).multiplyScalar(0.25+0.75*Math.max(0,Math.sin(v0[i]*18-b*4))**2),(i,K0,j,g,b)=>K0.setHSL((v0[i]*0.8+b*0.15)%1,0.95,0.55),(i,K0,j,g,b)=>K0.set((i+Math.floor(b*2))%2?"#ff2a3a":"#2aff7a").multiplyScalar(0.8),(i,K0,j,g,b)=>K0.setRGB(0.75,0.85,1).multiplyScalar(Math.sin(b*5+g*3)>0.92?2:0.25+0.2*Math.sin(o0[i]*h8*3+b))];function G0(i,K0,j){H.uniforms.uTime.value=i,$.value=i,M.star.rotation.y=i*0.6;let g=J0[V0];D.update((b,Y0,l,o)=>g(b,Y0,l,o,i)),R.update((b,Y0,l,o)=>Y0.copy(l).multiplyScalar(0.62+0.38*Math.sin(i*1.6+o)));for(let b of X)b(i);for(let b of K)b.position.y=b.userData.baseY+Math.sin(i*2+b.position.x)*0.08;if(E0>0)E0=Math.max(0,E0-K0*0.5),d.bell.rotation.z=Math.sin(i*9)*0.35*E0;if(j){let b=U.target.position;b.set(j.position.x*0.5,0,j.position.z*0.5),b.x=Math.max(-40,Math.min(40,b.x)),b.z=Math.max(-40,Math.min(40,b.z)),U.position.copy(b).addScaledVector(q,90),U.target.updateMatrixWorld()}}return{update:G0,colliders:W,hotspots:Y,moonDir:q,treeTop:M.top,cycleTree(){return V0=(V0+1)%J0.length,V0},ringBell(){E0=1},setShadowQuality(i){U.shadow.mapSize.setScalar(i?1024:4096),U.shadow.map?.dispose(),U.shadow.map=null}}}function fW(J){let $=new q8,W=new Float32Array(J*4);for(let H=0;H<J*4;H++)W[H]=Math.random();$.setAttribute("position",new z8(new Float32Array(J*3),3)),$.setAttribute("seed",new z8(W,4));let Y={uTime:{value:0},uCenter:{value:new I},uMap:{value:T6()},uScale:{value:1},uWind:{value:1}},K=new P8({uniforms:Y,transparent:!0,depthWrite:!1,blending:u5,vertexShader:`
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
      }`}),X=new s9($,K);return X.frustumCulled=!1,{points:X,update(H,q,G){Y.uTime.value=H,Y.uCenter.value.copy(q),Y.uScale.value=G}}}var F6=[{name:"숲속 초록",body:"#2d8a4e",hat:"#c8102e",legs:"#f2f2f2"},{name:"산타 빨강",body:"#c8102e",hat:"#2d8a4e",legs:"#f2f2f2"},{name:"눈꽃 파랑",body:"#2f6fd0",hat:"#f2f2f2",legs:"#1b2b55"},{name:"라벤더",body:"#8e5bd6",hat:"#ffd36b",legs:"#f2f2f2"},{name:"진저 브라운",body:"#a0612d",hat:"#c8102e",legs:"#f6e3c4"},{name:"핑크 캔디",body:"#e86a92",hat:"#f2f2f2",legs:"#c8102e"},{name:"골드",body:"#d9a433",hat:"#7a1e24",legs:"#f2f2f2"},{name:"한밤 네이비",body:"#1d2a55",hat:"#ffd36b",legs:"#c8102e"}],s5=["#ffd9c0","#f1c19a","#d79b6e","#a56a43","#7a4a2a"],n5=(J,Z={})=>new k0({color:J,roughness:0.6,...Z});function BJ(J=F6[0],Z=s5[0]){let Q=new f0,$=new f0;Q.add($);let W={body:n5(J.body,{roughness:0.75}),hat:n5(J.hat,{roughness:0.8}),legs:n5(J.legs,{roughness:0.7}),skin:n5(Z,{roughness:0.55}),white:n5("#f7f7f2",{roughness:0.95}),dark:n5("#1a1414",{roughness:0.4}),gold:n5("#e8b64a",{metalness:1,roughness:0.3}),cheek:n5("#ff8f9a",{roughness:0.6,transparent:!0,opacity:0.55}),shoe:n5("#5b2f1a",{roughness:0.5})},Y=(F,M,O,B,k,C=$)=>{let _=new W0(F,M);return _.position.set(O,B,k),_.castShadow=!0,C.add(_),_},K=[];for(let F of[1,-1]){let M=new f0;M.position.set(F*0.13,0.62,0),$.add(M),Y(new z5(0.1,0.32,4,10),W.legs,0,-0.26,0,M);let O=Y(new z5(0.09,0.16,4,10),W.shoe,0,-0.5,0.06,M);O.rotation.x=Math.PI/2;let B=Y(new k8(0.06,0.18,8),W.shoe,0,-0.44,0.25,M);B.rotation.x=-0.6,K.push(M)}let X=Y(new H6([new r(0,0),new r(0.4,0),new r(0.36,0.2),new r(0.3,0.45),new r(0.26,0.62),new r(0.12,0.7),new r(0,0.7)],20),W.body,0,0.6,0);for(let F=0;F<10;F++){let M=F/10*Math.PI*2,O=Y(new k8(0.09,0.16,4),W.body,Math.sin(M)*0.36,0.56,Math.cos(M)*0.36);O.rotation.x=Math.PI}Y(new E8(0.33,0.33,0.08,20),W.dark,0,0.83,0),Y(new A8(0.14,0.11,0.04),W.gold,0,0.83,0.33);for(let F=0;F<3;F++)Y(new s0(0.03,8,6),W.gold,0,0.98+F*0.1,0.27-F*0.03);let H=Y(new U8(0.15,0.06,8,16),W.white,0,1.28,0);H.rotation.x=Math.PI/2;let q=[];for(let F of[1,-1]){let M=new f0;M.position.set(F*0.3,1.18,0),$.add(M);let O=Y(new z5(0.075,0.3,4,10),W.body,F*0.04,-0.2,0,M);O.rotation.z=F*0.15,Y(new s0(0.08,12,10),W.skin,F*0.07,-0.44,0,M),Y(new U8(0.07,0.03,6,12),W.white,F*0.065,-0.37,0,M).rotation.x=Math.PI/2,q.push(M)}let G=new f0;G.position.y=1.62,$.add(G),Y(new s0(0.32,24,18),W.skin,0,0,0,G);for(let F of[1,-1]){Y(new s0(0.045,10,8),W.dark,F*0.11,0.03,0.28,G),Y(new s0(0.015,6,4),W.white,F*0.1+0.012,0.05,0.32,G);let M=Y(new s0(0.06,10,8),W.cheek,F*0.19,-0.07,0.24,G);M.scale.set(1,0.6,0.4),M.castShadow=!1;let O=Y(new k8(0.08,0.32,10),W.skin,F*0.34,0.06,-0.02,G);O.rotation.z=F*-1.25,O.rotation.x=-0.25}Y(new s0(0.05,10,8),W.skin,0,-0.03,0.31,G);let V=Y(new U8(0.07,0.014,6,16,Math.PI),W.dark,0,-0.1,0.285,G);V.rotation.z=Math.PI;let U=new f0;U.position.y=0.18,G.add(U);let E=Y(new U8(0.3,0.07,10,24),W.white,0,0,0,U);E.rotation.x=Math.PI/2;let N=new f0;U.add(N),Y(new k8(0.3,0.75,20,3),W.hat,0,0.37,0,N);let R=Y(new s0(0.09,12,10),W.white,0,0.76,0,N);N.rotation.x=-0.35;let D=Y(new s0(0.05,10,8),W.gold,0,0.82,0,N);return D.visible=!1,Q.userData={body:$,legs:K,arms:q,head:G,hat:U,hatTip:N,pom:R,mats:W,phase:Math.random()*10},Q}function yW(J,Z,Q){let $=J.userData.mats;if($.body.color.set(Z.body),$.hat.color.set(Z.hat),$.legs.color.set(Z.legs),Q)$.skin.color.set(Q)}function W7(J,Z,Q,$=!1,W=0){let Y=J.userData;Y.phase+=Z*(4+Q*8)*(Q>0.02?1:0.3);let K=Y.phase,X=Math.sin(K)*0.7*Q;if($)Y.legs[0].rotation.x=-0.5,Y.legs[1].rotation.x=0.3,Y.arms[0].rotation.z=2.4,Y.arms[1].rotation.z=-2.4;else Y.legs[0].rotation.x=X,Y.legs[1].rotation.x=-X,Y.arms[0].rotation.x=-X*0.8,Y.arms[1].rotation.x=X*0.8,Y.arms[0].rotation.z=0.08,Y.arms[1].rotation.z=W>0?-2.6+Math.sin(K*3)*0.35:-0.08;Y.body.position.y=$?0:Math.abs(Math.sin(K))*0.07*Q+Math.sin(K*0.5)*0.01,Y.body.rotation.z=Math.sin(K)*0.04*Q,Y.head.rotation.y=Math.sin(K*0.21)*0.15*(1-Q),Y.hatTip.rotation.z=Math.sin(K)*0.18*Q+Math.sin(K*0.3)*0.05,Y.hatTip.rotation.x=-0.35-Q*0.25,Y.extra?.(Z,K,Q)}var rZ=(J,Z)=>new k0({color:J,emissive:J,emissiveIntensity:Z,roughness:0.3});function u0(J,Z,Q,$=0,W=0,Y=0){let K=new W0(J,Z);return K.position.set($,W,Y),K.castShadow=!0,Q.add(K),K}function tZ(J,Z,Q){let $=new s0(J,24,18,Math.PI/2+Z,Math.PI*2-Z*2,0,Math.PI*0.62),W=Q.clone();return W.side=y8,new W0($,W)}var Y7={rudolph:{outfit:{body:"#7a4a2a",hat:"#7a4a2a",legs:"#5a3520"},dress(J){let Z=J.userData,Q=new k0({color:"#7a4a2a",roughness:0.95}),$=new k0({color:"#f3e2c4",roughness:0.95}),W=new k0({color:"#d9c09a",roughness:0.7});Z.hat.visible=!1;let Y=tZ(0.37,1.05,Q);Y.position.set(0,0.03,-0.02),Y.castShadow=!0,Z.head.add(Y);for(let q of[1,-1]){let G=new f0;G.position.set(q*0.17,0.3,-0.04),G.rotation.z=q*-0.45,Z.head.add(G),u0(new E8(0.03,0.045,0.5,8),W,G,0,0.25,0);for(let[U,E,N]of[[0.18,0.22,0.9],[0.34,0.18,0.8],[0.42,0.16,-0.7]]){let R=u0(new E8(0.02,0.028,E,6),W,G,q*Math.sin(N)*E*0.5,U+Math.cos(Math.abs(N))*E*0.5,0);R.rotation.z=-q*N}let V=u0(new s0(0.08,10,8),Q,Z.head,q*0.3,0.2,-0.05);V.scale.set(0.5,1.2,0.35),V.rotation.z=q*-0.8}u0(new s0(0.075,14,12),rZ("#ff2a2a",7),Z.head,0,-0.03,0.33),u0(new s0(0.2,16,12),$,Z.body,0,1,0.24).scale.set(1,1.3,0.35),u0(new s0(0.09,10,8),$,Z.body,0,0.72,-0.36);let X=u0(new U8(0.17,0.035,8,20),new k0({color:"#c8102e",roughness:0.5}),Z.body,0,1.27,0);X.rotation.x=Math.PI/2;let H=u0(new s0(0.065,14,10),new k0({color:"#f2c14e",metalness:1,roughness:0.25}),Z.body,0,1.19,0.18);Z.extra=(q,G,V)=>{H.position.x=Math.sin(G*2)*0.02*(0.3+V)}}},snowqueen:{outfit:{body:"#bfe3ff",hat:"#ffffff",legs:"#8fc1ff"},dress(J){let Z=J.userData,Q=new k0({color:"#eef3ff",roughness:0.55}),$=rZ("#9fdcff",2.2),W=new k0({color:"#e6ecf5",metalness:1,roughness:0.18});Z.hat.visible=!1;let Y=tZ(0.345,0.85,Q);Y.position.set(0,0.03,-0.01),Z.head.add(Y),u0(new z5(0.2,0.55,6,14),Q,Z.head,0,-0.38,-0.16).scale.set(1.25,1,0.6);let X=new f0;X.position.set(0,0.24,-0.02),X.rotation.x=-0.15,Z.head.add(X);let H=u0(new U8(0.2,0.022,8,28),W,X);H.rotation.x=Math.PI/2;for(let M=0;M<7;M++){let O=M/7*Math.PI*2,B=M===0?0.32:0.14+M%2*0.08;u0(new k8(0.035,B,6),$,X,Math.sin(O)*0.2,B/2,Math.cos(O)*0.2).rotation.set(Math.cos(O)*0.25,0,-Math.sin(O)*0.25)}let q=new H6([new r(0.27,0),new r(0.33,-0.15),new r(0.45,-0.45),new r(0.58,-0.75),new r(0.62,-0.8),new r(0,-0.8)],28),G=new k0({color:"#cbe9ff",roughness:0.35,metalness:0.15,emissive:"#5fb6ff",emissiveIntensity:0.18});u0(q,G,Z.body,0,0.85,0);let V=new k0({color:"#a8d8ff",transparent:!0,opacity:0.55,side:y8,roughness:0.2,emissive:"#5fb6ff",emissiveIntensity:0.3}),U=new W0(new E8(0.3,0.7,1.25,20,1,!0,Math.PI*0.62,Math.PI*0.76),V);U.position.set(0,0.68,-0.04),Z.body.add(U);let E=new f0;E.position.set(0.07,-0.44,0.02),E.rotation.x=-1.1,Z.arms[0].add(E),u0(new E8(0.015,0.02,0.6,8),W,E,0,0.25,0);let N=u0(new a9(0.08),rZ("#e8f6ff",6),E,0,0.58,0),R=new f0;R.position.y=1.2,J.add(R);let D=[];for(let M=0;M<6;M++){let O=u0(new a9(0.045),$,R);O.userData.a=M/6*Math.PI*2,D.push(O)}let F=0;Z.extra=(M)=>{F+=M,N.rotation.y+=M*3,N.scale.setScalar(1+Math.sin(F*6)*0.2);for(let O of D){let B=O.userData.a+F*1.2;O.position.set(Math.cos(B)*0.75,Math.sin(F*2+O.userData.a*2)*0.35,Math.sin(B)*0.75),O.rotation.y+=M*4}}}}};Y7.poop={outfit:{body:"#7a4a24",hat:"#7a4a24",legs:"#5a3418"},dress(J){let Z=J.userData,Q=new k0({color:"#7a4a24",roughness:0.3,metalness:0.05}),$=new k0({color:"#111111",roughness:0.5});Z.hat.visible=!1;let W=new f0;W.position.y=0.2,Z.head.add(W),[[0.3,0.13,0],[0.22,0.11,0.17],[0.13,0.09,0.31]].forEach(([N,R,D])=>{let F=u0(new U8(N,R,12,28),Q,W,0,D,0);F.rotation.x=Math.PI/2});let Y=u0(new k8(0.09,0.22,12),Q,W,0.03,0.47,0);Y.rotation.z=-0.5;let K=u0(new U8(0.34,0.13,12,28),Q,Z.body,0,0.72,0);K.rotation.x=Math.PI/2;let X=new f0;X.position.set(0.07,-0.5,0.06),Z.arms[0].add(X),u0(new E8(0.09,0.09,0.16,16),new k0({color:"#fafafa",roughness:0.9}),X);let H=u0(new G5(0.14,0.35),new k0({color:"#fafafa",roughness:0.9,side:y8}),X,0.09,-0.17,0);H.rotation.y=Math.PI/2;let q=new k0({color:"#9be36a",emissive:"#7bd04a",emissiveIntensity:0.9,transparent:!0,opacity:0.6}),G=[];for(let N=0;N<3;N++){let R=[];for(let F=0;F<=12;F++)R.push(new I(Math.sin(F*0.9)*0.08,F*0.05,0));let D=new W0(new G9(new q9(R),24,0.018,6),q);D.position.set((N-1)*0.22,2.55,-0.05),D.userData.phase=N*2.1,J.add(D),G.push(D)}let V=[],U=new x8({color:"#dfe8ff",transparent:!0,opacity:0.7,side:y8});for(let N=0;N<4;N++){let R=new f0;u0(new s0(0.035,8,6),$,R);for(let D of[1,-1]){let F=new W0(new G5(0.06,0.035),U);F.position.set(D*0.04,0.02,0),F.userData.side=D,R.add(F)}R.userData={a:N/4*Math.PI*2,r:0.45+N*0.08,h:1.9+N*0.15,sp:2+N*0.7},J.add(R),V.push(R)}let E=0;Z.extra=(N)=>{E+=N;for(let R of G){let D=(E*0.5+R.userData.phase)%1;R.position.y=2.45+D*0.5,R.material.opacity=0.6*Math.sin(D*Math.PI),R.rotation.y=Math.sin(E+R.userData.phase)*0.6}for(let R of V){let D=R.userData,F=D.a+E*D.sp;R.position.set(Math.cos(F)*D.r+Math.sin(E*7+D.a)*0.05,D.h+Math.sin(E*5+D.a)*0.12,Math.sin(F)*D.r),R.rotation.y=-F;for(let M of R.children)if(M.userData.side)M.rotation.y=M.userData.side*Math.sin(E*60)*0.8}}}};Y7.santa={outfit:{body:"#c8102e",hat:"#c8102e",legs:"#c8102e"},dress(J){let Z=J.userData,Q=new k0({color:"#c8102e",roughness:0.7}),$=new k0({color:"#f7f7f2",roughness:1}),W=new k0({color:"#141414",roughness:0.35}),Y=new k0({color:"#f2c14e",metalness:1,roughness:0.25});u0(new s0(0.27,18,14),$,Z.head,0,-0.2,0.15).scale.set(1.1,1.05,0.7);for(let E of[1,-1]){let N=u0(new z5(0.045,0.12,4,8),$,Z.head,E*0.08,-0.08,0.3);N.rotation.z=E*1.2}for(let E of[1,-1])u0(new U8(0.065,0.012,6,18),Y,Z.head,E*0.11,0.03,0.31);u0(new E8(0.008,0.008,0.08,6),Y,Z.head,0,0.04,0.32).rotation.z=Math.PI/2,u0(new s0(0.36,20,16),Q,Z.body,0,0.98,0.08);let X=u0(new U8(0.36,0.06,8,28),W,Z.body,0,0.86,0.05);X.rotation.x=Math.PI/2;let H=u0(new A8(0.2,0.15,0.04),Y,Z.body,0,0.86,0.42);u0(new A8(0.12,0.08,0.05),W,H,0,0,0.005);let q=u0(new U8(0.4,0.07,8,28),$,Z.body,0,0.6,0);q.rotation.x=Math.PI/2;for(let E=0;E<2;E++)u0(new s0(0.04,8,6),$,Z.body,0,1.12+E*0.13,0.4-E*0.05);let G=u0(new s0(0.38,16,12),new k0({color:"#8b5a2b",roughness:1}),Z.body,0,1.05,-0.48);G.scale.set(1,1.15,0.8),["#2d7d46","#2559c9","#f2c14e"].forEach((E,N)=>{u0(new A8(0.16,0.16,0.16),new k0({color:E,roughness:0.5}),Z.body,(N-1)*0.14,1.5,-0.5).rotation.set(0.3*N,N,0.2)});let U=0;Z.extra=(E,N,R)=>{U+=E,G.rotation.z=Math.sin(N)*0.08*R}}};Y7.ginger={outfit:{body:"#b5713a",hat:"#b5713a",legs:"#b5713a"},dress(J){let Z=J.userData;Z.hat.visible=!1,Z.mats.skin.color.set("#c47f45"),Z.mats.cheek.color.set("#ff5a6e");let Q=new k0({color:"#ffffff",roughness:0.4}),$=(H,q,G,V,U,E)=>{let N=[];for(let R=0;R<=G;R++)N.push(new I(-H/2+R/G*H,R%2?q:-q,0));return u0(new G9(new q9(N),G*8,0.018,6),Q,E,0,V,U)};$(0.32,0.025,8,0.2,0.25,Z.head).rotation.x=-0.6;let W=u0(new U8(0.06,0.02,6,16,Math.PI*1.6),Q,Z.head,0,0.33,0);W.rotation.x=Math.PI/2,$(0.5,0.03,10,0.68,0.33,Z.body),$(0.34,0.025,8,1.2,0.2,Z.body),["#e8203a","#2fbf5a","#e8203a"].forEach((H,q)=>{let G=u0(new s0(0.055,12,8,0,Math.PI*2,0,Math.PI/2),new k0({color:H,roughness:0.15,metalness:0.1}),Z.body,0,0.95+q*0.12,0.31-q*0.03);G.rotation.x=Math.PI/2});for(let H of[1,-1]){let q=u0(new k8(0.06,0.12,4),new k0({color:"#e8203a",roughness:0.5}),Z.body,H*0.06,1.28,0.16);q.rotation.z=H*Math.PI/2}for(let H of Z.arms)$(0.16,0.015,6,-0.32,0.08,H);for(let H of Z.legs)$(0.18,0.015,6,-0.38,0.11,H);let Y=yq(),K=new q9([new I(0,-0.25,0),new I(0,0.25,0),new I(0,0.42,0),new I(0.06,0.52,0),new I(0.15,0.52,0),new I(0.2,0.42,0)]),X=new f0;X.position.set(0.07,-0.44,0.04),X.rotation.x=-0.4,Z.arms[0].add(X),u0(new G9(K,40,0.035,10),new k0({map:Y,roughness:0.25}),X)}};Y7.berry={outfit:{body:"#e8323f",hat:"#e8323f",legs:"#fff4f4"},dress(J){let Z=J.userData,Q=new k0({color:"#e8323f",roughness:0.45}),$=new k0({color:"#ffe066",roughness:0.4}),W=new k0({color:"#3cb55a",roughness:0.6,side:y8}),Y=new s0(0.018,6,4);Z.hat.visible=!1;let K=tZ(0.37,1,Q);K.position.set(0,0.03,-0.02),K.castShadow=!0,Z.head.add(K);for(let D=0;D<26;D++){let F=0.25+D%5*0.2,M=D*2.4,O=Math.sin(F)*Math.sin(M),B=Math.sin(F)*Math.cos(M),k=Math.cos(F);if(B>0.35&&k<0.75)continue;let C=u0(Y,$,Z.head,O*0.375,k*0.375+0.03,B*0.375-0.02);C.scale.set(1,1.6,1),C.lookAt(O*2,k*2,B*2)}let X=new f0;X.position.set(0,0.38,-0.03),Z.head.add(X);for(let D=0;D<6;D++){let F=D/6*Math.PI*2,M=u0(new s0(0.11,10,6),W,X,Math.sin(F)*0.1,0,Math.cos(F)*0.1);M.scale.set(0.45,0.12,1),M.rotation.y=F,M.rotation.x=0.35}let H=u0(new E8(0.018,0.025,0.14,6),W,X,0,0.07,0);H.rotation.z=0.3;for(let D=0;D<22;D++){let F=0.08+D%6*0.085,M=0.4-F*0.27+0.01,O=D*2.2;u0(Y,$,Z.body,Math.sin(O)*M,0.6+F,Math.cos(O)*M).scale.set(1,1.6,1)}for(let D=0;D<8;D++){let F=D/8*Math.PI*2,M=u0(new s0(0.09,10,6),W,Z.body,Math.sin(F)*0.17,1.27,Math.cos(F)*0.17);M.scale.set(0.5,0.15,1),M.rotation.y=F,M.rotation.x=-0.5}let q=new f0;q.position.set(0.08,-0.56,0.05),Z.arms[0].add(q);let G=new k0({color:"#c9915a",roughness:0.9,side:y8});u0(new E8(0.13,0.1,0.12,16,1,!0),G,q),u0(new Q5(0.1,16),G,q,0,-0.06,0).rotation.x=-Math.PI/2;let V=u0(new U8(0.11,0.012,6,16,Math.PI),G,q,0,0.06,0);V.rotation.y=Math.PI/2;for(let D=0;D<4;D++){let F=u0(new k8(0.045,0.08,10),Q,q,Math.cos(D*1.6)*0.06,0.06,Math.sin(D*1.6)*0.06);F.rotation.x=Math.PI}let U=new q6;U.moveTo(0,-0.05),U.bezierCurveTo(-0.1,0.02,-0.06,0.09,0,0.04),U.bezierCurveTo(0.06,0.09,0.1,0.02,0,-0.05);let E=new EJ(U),N=[];for(let D=0;D<3;D++){let F=new W0(E,new x8({color:new z0(2.2,0.7,1.1),transparent:!0,side:y8,depthWrite:!1}));F.userData.phase=D/3,J.add(F),N.push(F)}let R=0;Z.extra=(D)=>{R+=D,X.rotation.y=Math.sin(R*1.5)*0.15;for(let F of N){let M=(R*0.35+F.userData.phase)%1;F.position.set(Math.sin(M*8+F.userData.phase*6)*0.25,2.3+M*0.9,0.1),F.scale.setScalar(0.6+M*0.8),F.material.opacity=Math.sin(M*Math.PI),F.rotation.z=Math.sin(R*3+F.userData.phase*5)*0.3}}}};var V6;function yq(){if(V6)return V6;let J=document.createElement("canvas");J.width=128,J.height=32;let Z=J.getContext("2d");Z.fillStyle="#ffffff",Z.fillRect(0,0,128,32),Z.fillStyle="#e8203a";for(let Q=-32;Q<160;Q+=32)Z.beginPath(),Z.moveTo(Q,32),Z.lineTo(Q+14,32),Z.lineTo(Q+30,0),Z.lineTo(Q+16,0),Z.fill();return V6=new o9(J),V6.colorSpace=ZJ,V6.wrapS=V6.wrapT=JJ,V6.repeat.set(6,1),V6}function xW(J,Z){let Q=Y7[J],$=BJ(Q.outfit,Z);return Q.dress($),$}var S6=Math.PI*2;class hW{constructor(J=6000){this.max=J,this.pos=new Float32Array(J*3),this.col=new Float32Array(J*3),this.vel=new Float32Array(J*3),this.base=new Float32Array(J*3),this.life=new Float32Array(J),this.maxLife=new Float32Array(J),this.drag=new Float32Array(J),this.grav=new Float32Array(J),this.next=0;let Z=new q8;Z.setAttribute("position",new z8(this.pos,3).setUsage(FZ)),Z.setAttribute("color",new z8(this.col,3).setUsage(FZ)),this.points=new s9(Z,new HJ({size:0.42,map:T6(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:u5,sizeAttenuation:!0})),this.points.frustumCulled=!1}emit(J,Z,Q,$,{drag:W=0,grav:Y=0}={}){let K=this.next;this.next=(this.next+1)%this.max,this.pos.set([J.x,J.y,J.z],K*3),this.vel.set([Z.x,Z.y,Z.z],K*3),this.base.set([Q.r,Q.g,Q.b],K*3),this.life[K]=$,this.maxLife[K]=$,this.drag[K]=W,this.grav[K]=Y}update(J,Z){for(let Q=0;Q<this.max;Q++){if(this.life[Q]<=0){if(this.col[Q*3]!==0)this.col[Q*3]=this.col[Q*3+1]=this.col[Q*3+2]=0;continue}this.life[Q]-=J;let $=Q*3,W=Math.exp(-this.drag[Q]*J);this.vel[$]*=W,this.vel[$+1]=this.vel[$+1]*W-this.grav[Q]*J,this.vel[$+2]*=W,this.pos[$]+=this.vel[$]*J,this.pos[$+1]+=this.vel[$+1]*J,this.pos[$+2]+=this.vel[$+2]*J;let Y=Math.max(0,this.life[Q]/this.maxLife[Q]),K=Y<0.35?Math.sin(Z*40+Q)>0?1:0.2:1,X=Y*Y*K;this.col[$]=this.base[$]*X,this.col[$+1]=this.base[$+1]*X,this.col[$+2]=this.base[$+2]*X}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0}}var _J=[[2,0.35,0.35],[2,1.5,0.4],[0.4,1.9,0.8],[0.5,1,2.2],[1.8,0.6,1.9],[1.8,1.8,1.8]];function bW(J,Z){let Q=new hW(9000);J.add(Q.points);let $=[],W=new l5("#ffffff",0,140,1.6);W.userData.t=9,J.add(W);let Y=new I,K=new z0;function X(k,C=0){$.push({p:k.clone(),v:new I((Math.random()-0.5)*4,24+Math.random()*8,(Math.random()-0.5)*4),fuse:1.3+Math.random()*0.6,delay:C,col:_J[Math.floor(Math.random()*_J.length)],col2:_J[Math.floor(Math.random()*_J.length)],type:Math.floor(Math.random()*4),launched:!1})}function H(k){let[_,T,z]=k.col;W.color.setRGB(_,T,z).multiplyScalar(0.3),W.position.copy(k.p),W.userData.t=0;for(let L=0;L<260;L++){let S;if(k.type===1){let u=L/260*S6;S=Y.set(Math.cos(u),Math.sin(u)*0.3+(Math.random()-0.5)*0.08,Math.sin(u)).normalize()}else if(k.type===2){let u=L/260*S6,a=16*Math.sin(u)**3,s=13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u);S=Y.set(a/17,s/17,(Math.random()-0.5)*0.1)}else{let u=Math.random()*2-1,a=Math.random()*S6,s=Math.sqrt(1-u*u);S=Y.set(s*Math.cos(a),u,s*Math.sin(a))}let y=k.type===2?11:12+Math.random()*3,p=L%3===0?k.col2:k.col;Q.emit(k.p,S.clone().multiplyScalar(y),K.setRGB(p[0],p[1],p[2]),1.8+Math.random()*0.9,{drag:1.6,grav:3.2})}if(k.type===3)for(let L=0;L<140;L++){let S=Math.random()*2-1,y=Math.random()*S6,p=Math.sqrt(1-S*S);Q.emit(k.p,Y.set(p*Math.cos(y),S,p*Math.sin(y)).multiplyScalar(6),K.setRGB(1.8,1.3,0.5),3.2,{drag:1,grav:2.2})}Z?.boom(k.p)}let q=new E8(0.42,0.3,0.85,14,1,!0),G=new k0({color:"#ffb35c",emissive:"#ff8a2a",emissiveIntensity:3.2,side:y8,roughness:0.6}),V=new x8({color:new z0(6,4,1.5)}),U=[];function E(k,C){let _=new f0;_.add(new W0(q,G));let T=new W0(new s0(0.1,8,6),V);if(T.position.y=-0.38,_.add(T),_.position.copy(k),J.add(_),U.push({g:_,rising:C,seed:Math.random()*100,drift:new I((Math.random()-0.5)*0.6,0,(Math.random()-0.5)*0.6),target:38+Math.random()*34}),U.length>80){let z=U.shift();J.remove(z.g)}}let N=new f0;{let k=new k0({color:"#c41e2e",roughness:0.35,metalness:0.25}),C=new k0({color:"#e8b64a",metalness:1,roughness:0.25}),_=new W0(new A8(2.4,1,1.5),k);_.position.y=0.9,N.add(_);let T=new W0(new A8(0.4,1,1.5),k);T.position.set(-1.1,1.6,0),N.add(T);let z=new W0(new E8(0.5,0.5,1.5,16,1,!1,0,Math.PI),k);z.rotation.x=Math.PI/2,z.position.set(1.2,0.9,0),N.add(z);for(let d of[0.6,-0.6]){let V0=new W0(new U8(1.5,0.06,6,30,Math.PI*0.7),C);V0.rotation.z=Math.PI*1.15,V0.position.set(0.2,1.2,d),N.add(V0)}let L=new f0,S=new W0(new s0(0.6,16,12),k);S.scale.set(1,1.15,1),L.add(S);let y=new W0(new s0(0.32,16,12),new k0({color:"#f1c19a"}));y.position.y=0.85,L.add(y);let p=new W0(new s0(0.32,16,12),new k0({color:"#f7f7f2",roughness:1}));p.scale.set(1,1.2,0.8),p.position.set(0.12,0.62,0),L.add(p);let u=new W0(new k8(0.3,0.6,16),k);u.position.y=1.25,u.rotation.z=0.4,L.add(u);let a=new W0(new s0(0.1,8,6),p.material);a.position.set(-0.22,1.5,0),L.add(a),L.position.set(-0.4,1.9,0),N.add(L);let s=new W0(new s0(0.6,14,10),new k0({color:"#7a5a3a",roughness:1}));s.position.set(-0.9,1.9,0.2),N.add(s),[[8.4,0],[5.9,0.75],[5.9,-0.75],[3.4,0.75],[3.4,-0.75]].forEach(([d,V0],E0)=>{let v0=aZ(E0===0);v0.scale.setScalar(0.9),v0.position.set(d,0.2,V0),v0.userData.phase=E0,N.add(v0)}),N.visible=!1,N.scale.setScalar(1.3),J.add(N)}let R=-1,D=26,F=[],M=new A8(0.6,0.4,0.04),O=new k0({color:"#fff6e4",emissive:"#ffe2a8",emissiveIntensity:0.6});function B(k,C){let _=new W0(M,O),T=new W0(new Q5(0.07,12),new x8({color:new z0(2.5,0.2,0.2)}));T.position.z=0.025,_.add(T),_.position.copy(k),J.add(_),F.push({m:_,from:k.clone(),to:C.clone(),t:0})}return{fireworksShow(k){for(let _=0;_<9;_++){let T=k.clone().add(new I((Math.random()-0.5)*30,0,(Math.random()-0.5)*30));X(T,_*0.55+Math.random()*0.3)}},launchLantern(k){E(k.clone().add(new I(0,2.2,0)),!0)},restoreLanterns(k){for(let C=0;C<k;C++){let _=Math.random()*S6,T=10+Math.random()*45;E(new I(Math.cos(_)*T,36+Math.random()*34,Math.sin(_)*T),!1)}},callSleigh(){if(R>=0)return!1;return R=0,N.visible=!0,Z?.sleighBells(D),!0},sendLetter:B,sparkle(k,C,_=40){for(let T=0;T<_;T++){let z=Math.random()*2-1,L=Math.random()*S6,S=Math.sqrt(1-z*z),y=2.5+Math.random()*3.5;Q.emit(k,Y.set(S*Math.cos(L)*y,Math.abs(z)*y+1.5,S*Math.sin(L)*y),C,0.7+Math.random()*0.5,{drag:2.2,grav:5})}},update(k,C){for(let _=$.length-1;_>=0;_--){let T=$[_];if(T.delay>0){T.delay-=k;continue}if(!T.launched)T.launched=!0,Z?.whoosh();if(T.v.y-=9*k,T.p.addScaledVector(T.v,k),T.fuse-=k,Q.emit(T.p,Y.set((Math.random()-0.5)*1.5,-2,(Math.random()-0.5)*1.5),K.setRGB(2.5,1.6,0.7),0.6,{drag:2}),T.fuse<=0)H(T),$.splice(_,1)}W.userData.t+=k,W.intensity=Math.max(0,1-W.userData.t/0.9)*700;for(let _ of U){let T=_.g.position.y;if(_.rising&&T<_.target)_.g.position.y+=k*(1+Math.min(1.5,(T-2)*0.05));else _.rising=!1,_.g.position.y+=Math.sin(C*0.3+_.seed)*0.004;_.g.position.x+=(_.drift.x+Math.sin(C*0.4+_.seed)*0.25)*k,_.g.position.z+=(_.drift.z+Math.cos(C*0.35+_.seed)*0.25)*k,_.g.rotation.y+=k*0.2,_.g.children[1].scale.setScalar(0.85+Math.sin(C*12+_.seed)*0.15)}if(R>=0){R+=k;let _=R/D,T=_*S6*1.25-Math.PI/2,z=46-_*10,L=16+Math.sin(_*Math.PI)*14+_*30,S=new I(Math.cos(T)*z,L,Math.sin(T)*z),y=new I(Math.cos(T+0.05)*z,L+0.2,Math.sin(T+0.05)*z);N.position.copy(S),N.lookAt(y),N.rotateY(-Math.PI/2),N.rotation.z+=Math.sin(C*2)*0.03;for(let u of N.children)if(u.userData.phase!==void 0)u.position.y=0.2+Math.sin(C*6+u.userData.phase)*0.25;let p=S.clone().addScaledVector(y.sub(S).normalize(),-2);for(let u=0;u<10;u++)Q.emit(p,Y.set((Math.random()-0.5)*1.5,(Math.random()-0.5)*1.5-1,(Math.random()-0.5)*1.5),K.setRGB(3,2.3,0.9),2.4,{drag:0.6,grav:0.4});if(_>=1)R=-1,N.visible=!1}for(let _=F.length-1;_>=0;_--){let T=F[_];T.t+=k/4;let z=Math.min(1,T.t),L=z*z*(3-2*z);if(T.m.position.lerpVectors(T.from,T.to,L),T.m.position.y+=Math.sin(z*Math.PI)*8,T.m.rotation.set(Math.sin(C*3)*0.3,C*2,Math.cos(C*2)*0.2),Math.random()<0.6)Q.emit(T.m.position,Y.set(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5),K.setRGB(2.4,2.2,1.5),1.2,{drag:1});if(z>=1)J.remove(T.m),F.splice(_,1)}Q.update(k,C)}}}var xq={C:0,D:2,E:4,F:5,G:7,A:9,B:11},hq=(J)=>12*(Number(J.at(-1))+1)+xq[J[0]]+(J[1]==="#"?1:J[1]==="b"?-1:0),eZ=(J)=>440*Math.pow(2,(J-69)/12),bq={C:{v:[55,60,64],b:36},F:{v:[57,60,65],b:41},G:{v:[55,59,62],b:43},G7:{v:[53,59,62],b:43},D7:{v:[54,57,60],b:38},Am:{v:[57,60,64],b:45}};function pW(J){return J.trim().split(/\s+/).map((Z)=>{let[Q,$]=Z.split(":");return[Q==="R"?null:hq(Q),Number($)]})}var gW=[{bpm:132,bar:4,oct:12,melody:pW(`
      E4:1 E4:1 E4:2  E4:1 E4:1 E4:2  E4:1 G4:1 C4:1.5 D4:0.5  E4:4
      F4:1 F4:1 F4:1.5 F4:0.5  F4:1 E4:1 E4:1 E4:0.5 E4:0.5  E4:1 D4:1 D4:1 E4:1  D4:2 G4:2
      E4:1 E4:1 E4:2  E4:1 E4:1 E4:2  E4:1 G4:1 C4:1.5 D4:0.5  E4:4
      F4:1 F4:1 F4:1.5 F4:0.5  F4:1 E4:1 E4:1 E4:0.5 E4:0.5  G4:1 G4:1 F4:1 D4:1  C4:4`),chords:"C C C C F C D7 G C C C C F C G7 C".split(" "),jingle:!0},{bpm:84,bar:3,oct:12,melody:pW(`
      G4:1.5 A4:0.5 G4:1 E4:3  G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 B4:3  C5:2 C5:1 G4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1 E4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 F5:1.5 D5:0.5 B4:1  C5:3 E5:3
      C5:1 G4:1 E4:1 G4:1.5 F4:0.5 D4:1  C4:6`),chords:"C C C C G7 G7 C C F F C C F F C C G7 G7 C C C G7 C C".split(" "),jingle:!1}];function uW(){let J=null,Z,Q,$,W,Y,K=!0,X=null,H={song:0,bar:0,time:0,events:null};function q(){if(J)return;let M=window.AudioContext||window.webkitAudioContext;if(!M)return;J=new M,Z=J.createDynamicsCompressor(),Z.threshold.value=-14,Z.ratio.value=4;let O=J.createGain();O.gain.value=0.85,Z.connect(O).connect(J.destination),W=J.createConvolver();let B=J.sampleRate*3,k=J.createBuffer(2,B,J.sampleRate);for(let T=0;T<2;T++){let z=k.getChannelData(T);for(let L=0;L<B;L++)z[L]=(Math.random()*2-1)*Math.pow(1-L/B,3.2)}W.buffer=k;let C=J.createGain();C.gain.value=0.32,W.connect(C).connect(Z),Q=J.createGain(),Q.gain.value=K?0.42:0,Q.connect(Z),Q.connect(W),$=J.createGain(),$.gain.value=0.7,$.connect(Z),$.connect(W),Y=J.createBuffer(1,J.sampleRate*2,J.sampleRate);let _=Y.getChannelData(0);for(let T=0;T<_.length;T++)_[T]=Math.random()*2-1}function G(M,O,B=0.25,k=1.8,C=Q){let _=eZ(O),T=J.createOscillator();T.frequency.value=_;let z=J.createOscillator();z.frequency.value=_*3.5;let L=J.createGain();L.gain.setValueAtTime(_*2.2,M),L.gain.exponentialRampToValueAtTime(_*0.05,M+k*0.7),z.connect(L).connect(T.frequency);let S=J.createGain();S.gain.setValueAtTime(0,M),S.gain.linearRampToValueAtTime(B,M+0.004),S.gain.exponentialRampToValueAtTime(0.0005,M+k),T.connect(S).connect(C);let y=J.createOscillator();y.frequency.value=_*2;let p=J.createGain();p.gain.setValueAtTime(B*0.25,M),p.gain.exponentialRampToValueAtTime(0.0005,M+k*0.4),y.connect(p).connect(C);for(let u of[T,z,y])u.start(M),u.stop(M+k+0.05)}function V(M,O,B){let k=J.createBiquadFilter();k.type="lowpass",k.frequency.value=1100,k.Q.value=0.4;let C=J.createGain();C.gain.setValueAtTime(0,M),C.gain.linearRampToValueAtTime(0.05,M+0.35),C.gain.setValueAtTime(0.05,M+B-0.2),C.gain.linearRampToValueAtTime(0,M+B+0.25),k.connect(C).connect(Q);for(let _ of O)for(let T of[-7,7]){let z=J.createOscillator();z.type="sawtooth",z.frequency.value=eZ(_),z.detune.value=T,z.connect(k),z.start(M),z.stop(M+B+0.3)}}function U(M,O,B){let k=J.createOscillator();k.type="triangle",k.frequency.value=eZ(O);let C=J.createGain();C.gain.setValueAtTime(0,M),C.gain.linearRampToValueAtTime(0.22,M+0.01),C.gain.exponentialRampToValueAtTime(0.01,M+B),k.connect(C).connect(Q),k.start(M),k.stop(M+B+0.05)}function E(M,O,{type:B="highpass",freq:k=6000,q:C=0.7,vel:_=0.08,dest:T=Q,sweep:z}={}){let L=J.createBufferSource();L.buffer=Y;let S=J.createBiquadFilter();if(S.type=B,S.frequency.setValueAtTime(k,M),z)S.frequency.exponentialRampToValueAtTime(z,M+O);S.Q.value=C;let y=J.createGain();y.gain.setValueAtTime(_,M),y.gain.exponentialRampToValueAtTime(0.0005,M+O),L.connect(S).connect(y).connect(T),L.start(M,Math.random()*1.5),L.stop(M+O+0.02)}function N(M){let O=[],B=0;for(let[k,C]of M.melody){let _=Math.floor(B/M.bar+0.000001);(O[_]||=[]).push({m:k,at:B-_*M.bar,d:C}),B+=C}return O}function R(){let M=gW[H.song];if(!H.events)H.events=N(M);let O=60/M.bpm,B=H.time,k=bq[M.chords[H.bar]],C=M.bar*O;if(V(B,k.v,C),M.bar===4)U(B,k.b,O*1.8),U(B+O*2,k.b+7,O*1.8);else U(B,k.b,C*0.9);for(let _ of H.events[H.bar]||[]){if(_.m===null)continue;G(B+_.at*O,_.m+M.oct,0.2,Math.max(1.2,_.d*O*2))}if(M.jingle)for(let _=0;_<M.bar;_++)E(B+(_+0.5)*O,0.12,{vel:0.05});if(H.time+=C,H.bar++,H.bar>=M.chords.length)H.song=(H.song+1)%gW.length,H.bar=0,H.events=null,H.time+=O*2}function D(){if(!J)return;while(H.time<J.currentTime+0.6)R()}function F(){if(!J||X)return;H.time=J.currentTime+0.2,X=setInterval(D,120),D()}return{init(){if(q(),J?.state==="suspended")J.resume();F()},get musicOn(){return K},toggleMusic(){if(K=!K,J)Q.gain.setTargetAtTime(K?0.42:0,J.currentTime,0.3);return K},chime(){if(!J)return;let M=J.currentTime;[84,88,91,96].forEach((O,B)=>G(M+B*0.07,O,0.18,1.4,$))},magic(){if(!J)return;let M=J.currentTime;[79,83,86,91,95,98].forEach((O,B)=>G(M+B*0.09,O,0.12,1.6,$)),E(M,1.2,{type:"bandpass",freq:3000,sweep:9000,vel:0.05,dest:$})},whoosh(){if(!J)return;E(J.currentTime,1.1,{type:"bandpass",freq:500,sweep:3500,q:1.2,vel:0.12,dest:$})},boom(){if(!J)return;let M=J.currentTime;E(M,1.6,{type:"lowpass",freq:500,sweep:80,q:0.8,vel:0.5,dest:$});let O=J.createOscillator();O.frequency.setValueAtTime(110,M),O.frequency.exponentialRampToValueAtTime(35,M+0.5);let B=J.createGain();B.gain.setValueAtTime(0.4,M),B.gain.exponentialRampToValueAtTime(0.001,M+0.6),O.connect(B).connect($),O.start(M),O.stop(M+0.65);for(let k=0;k<14;k++)E(M+0.35+Math.random()*1.1,0.03,{freq:4000,vel:0.08,dest:$})},sleighBells(M){if(!J)return;let O=J.currentTime;for(let B=0;B<M*4;B++){let k=O+B*0.25+Math.random()*0.04,C=Math.sin(B/(M*4)*Math.PI);if(E(k,0.14,{freq:6500,vel:0.09*C,dest:$}),B%2===0)G(k,96+(B%4?4:0),0.05*C,0.4,$)}},step(){if(!J)return;E(J.currentTime,0.09,{type:"bandpass",freq:1400+Math.random()*900,q:0.9,vel:0.06,dest:$})},blip(M){if(!J)return;let O=J.currentTime;if(M==="good")G(O,88,0.12,0.6,$);else if(M==="great")[88,92,95,100].forEach((B,k)=>G(O+k*0.06,B,0.12,0.9,$));else if(M==="tick")G(O,81,0.1,0.4,$);else if(M==="miss")E(O,0.18,{type:"lowpass",freq:900,vel:0.12,dest:$});else{let B=J.createOscillator();B.type="square",B.frequency.setValueAtTime(180,O),B.frequency.exponentialRampToValueAtTime(70,O+0.25);let k=J.createGain();k.gain.setValueAtTime(0.08,O),k.gain.exponentialRampToValueAtTime(0.001,O+0.3),B.connect(k).connect($),B.start(O),B.stop(O+0.32)}},jump(){if(!J)return;G(J.currentTime,91,0.06,0.4,$)}}}var r8=(J)=>document.getElementById(J);function w0(J,Z={},...Q){let $=document.createElement(J);for(let[W,Y]of Object.entries(Z))if(W==="class")$.className=Y;else if(W==="text")$.textContent=Y;else if(W.startsWith("on"))$.addEventListener(W.slice(2),Y);else if(W==="style")$.style.cssText=Y;else $.setAttribute(W,Y);for(let W of Q)if(W!=null)$.append(W);return $}var pq=null;function o5(...J){let Z=r8("modalBody");Z.replaceChildren(...J),r8("modal").hidden=!1,document.exitPointerLock?.();let Q=Z.querySelector("input, textarea");if(Q&&matchMedia("(pointer: fine)").matches)setTimeout(()=>Q.focus(),50)}function S5(){r8("modal").hidden=!0,pq?.()}function X7(){return!r8("modal").hidden}r8("modalClose").addEventListener("click",S5);r8("modal").addEventListener("pointerdown",(J)=>{if(J.target.id==="modal")S5()});var mW;function d8(J,Z=2600){let Q=r8("toast");Q.textContent=J,Q.hidden=!1,clearTimeout(mW),mW=setTimeout(()=>Q.hidden=!0,Z)}var K7=[{id:"night",name:"눈 내리는 밤",css:"design-night"},{id:"red",name:"산타 레드",css:"design-red"},{id:"forest",name:"눈 덮인 숲",css:"design-forest"}],LJ={to:20,from:20,msg:300};function gq(J){let Z=new TextEncoder().encode(JSON.stringify(J)),Q="";return Z.forEach(($)=>Q+=String.fromCharCode($)),btoa(Q).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function JQ(J){try{let Z=J.replace(/-/g,"+").replace(/_/g,"/"),Q=atob(Z+"=".repeat((4-Z.length%4)%4)),$=Uint8Array.from(Q,(X)=>X.charCodeAt(0)),W=JSON.parse(new TextDecoder().decode($)),Y=(X,H)=>typeof X==="string"?X.slice(0,H):"",K={to:Y(W.to,LJ.to),from:Y(W.from,LJ.from),msg:Y(W.msg,LJ.msg),d:Y(W.d,10)};if(!K7.some((X)=>X.id===K.d))K.d="night";return K.msg?K:null}catch{return null}}function lW(J){return`${location.href.split("#")[0]}#card=${gq(J)}`}function CJ(J,Z){let Q=r8("cardView"),$=r8("card3d");$.classList.remove("open");let W=K7.find((Y)=>Y.id===J.d)||K7[0];r8("ccFront").className=`cc-front ${W.css}`,r8("ciTo").textContent=J.to?`${J.to}에게`:"",r8("ciMsg").textContent=J.msg,r8("ciFrom").textContent=J.from?`— ${J.from}`:"",Q.hidden=!1,$.onclick=()=>$.classList.toggle("open"),setTimeout(()=>$.classList.add("open"),900),r8("cardEnter").onclick=()=>{Q.hidden=!0,Z?.()}}var PJ=LJ,o8={get(J,Z){try{let Q=localStorage.getItem("snowglow."+J);return Q==null?Z:JSON.parse(Q)}catch{return Z}},set(J,Z){try{localStorage.setItem("snowglow."+J,JSON.stringify(Z))}catch{}}};var ZQ=Math.PI*2,v6=(J)=>document.getElementById(J),QQ={gifts:{title:"\uD83C\uDF81 선물 받기",rule:"하늘에서 떨어지는 선물 아래로 달려가 받으세요. 바닥의 동그라미가 떨어질 자리예요. 금 선물 +5, 선물 +1, 석탄 −3. 제한 시간 40초!"},snowball:{title:"☃️ 눈덩이 과녁",rule:"화면을 클릭(탭)한 곳으로 눈덩이가 날아가요. 과녁 가운데일수록 점수가 높아요 (3·2·1점). 눈덩이 20개, 제한 시간 45초!"}};function dW({scene:J,camera:Z,world:Q,player:$,cam:W,effects:Y,audio:K,setFacing:X}){let H=null,q=v6("mgHud");function G(){if(!H){q.hidden=!0;return}q.hidden=!1,v6("mgTitle").textContent=QQ[H.kind].title,v6("mgScore").textContent=`${H.score}점`;let j=H.kind==="snowball"?` · 눈덩이 ${H.balls}`:"";v6("mgTime").textContent=H.count>0?"":`${Math.ceil(H.time)}초${j}`,v6("mgCount").textContent=H.count>0?H.count>1?String(Math.floor(H.count)):"시작!":"",v6("mgCount").hidden=H.count<=0}v6("mgQuit").addEventListener("click",()=>N(!0));function V(j,g,b){if(Math.hypot(j,g)>29)return!0;return Q.colliders.some((Y0)=>Math.hypot(j-Y0.x,g-Y0.z)<Y0.r+b)}function U(j){let g=o8.get(`best.${j}`,0),b=w0("button",{class:"btn-primary",type:"button",text:"시작하기"});b.addEventListener("click",()=>{S5(),E(j)}),o5(w0("h2",{text:QQ[j].title}),w0("p",{class:"lead",text:QQ[j].rule}),w0("p",{class:"lead",text:g?`\uD83C\uDFC6 내 최고 기록: ${g}점`:"\uD83C\uDFC6 아직 기록이 없어요"}),w0("div",{class:"row end"},b))}function E(j){if(H={kind:j,score:0,time:j==="gifts"?40:45,count:3.99,items:[],spawn:0,balls:20},j==="gifts")L();else E0();G()}function N(j=!1){if(!H)return;let g=H;if(R(g),H=null,G(),j)return;let b=`best.${g.kind}`,Y0=o8.get(b,0),l=g.score>Y0;if(l)o8.set(b,g.score);K.chime();let o=w0("button",{class:"btn-primary",type:"button",text:"다시 하기"});o.addEventListener("click",()=>{S5(),E(g.kind)});let w=w0("button",{class:"btn-ghost",type:"button",text:"닫기"});if(w.addEventListener("click",S5),o5(w0("h2",{text:l?"\uD83C\uDFC6 최고 기록 달성!":"게임 끝!"}),w0("p",{class:"mg-score",text:`${g.score}점`}),w0("p",{class:"lead",style:"text-align:center",text:l?`이전 최고 기록 ${Y0}점을 넘었어요!`:`최고 기록 ${Math.max(Y0,g.score)}점`}),w0("div",{class:"row end"},w,o)),l)Y.fireworksShow(new I($.pos.x,0,$.pos.z))}function R(j){for(let g of j.items)if(J.remove(g.mesh),g.marker)J.remove(g.marker);for(let g of j.targets||[])J.remove(g.g);for(let g of j.snowballs||[])J.remove(g.mesh)}let D=["#c8102e","#2d7d46","#2559c9","#9b2fae","#f2f2f2"],F=new A8(0.7,0.6,0.7),M=new A8(0.72,0.62,0.14),O=new k0({color:"#ffd36b",metalness:0.5,roughness:0.35}),B=D.map((j)=>new k0({color:j,roughness:0.5})),k=new k0({color:"#ffd36b",emissive:"#ffb21e",emissiveIntensity:1.6,metalness:0.8,roughness:0.25}),C=new k0({color:"#1c1c22",roughness:0.9}),_=new UJ(0.4,0),T=new FJ(0.75,1,32).rotateX(-Math.PI/2);function z(j){let g;if(j==="coal")g=new W0(_,C);else{g=new f0,g.add(new W0(F,j==="gold"?k:B[Math.floor(Math.random()*B.length)]));let l=new W0(M,j==="gold"?B[0]:O),o=l.clone();o.rotation.y=Math.PI/2,g.add(l,o)}g.traverse((l)=>l.castShadow=!0);let Y0=new W0(T,new x8({color:j==="coal"?"#ff4a4a":j==="gold"?"#ffd36b":"#ffffff",transparent:!0,opacity:0.2,depthWrite:!1}));return{mesh:g,marker:Y0}}function L(){H.update=y}function S(){let j,g,b=0;do{let H0=Math.random()*ZQ,C0=1.5+Math.random()*5.5;j=$.pos.x+Math.cos(H0)*C0,g=$.pos.z+Math.sin(H0)*C0}while(V(j,g,0.9)&&++b<12);if(b>=12)return;let Y0=Math.random(),l=Y0<0.1?"gold":Y0<0.32?"coal":"gift",{mesh:o,marker:w}=z(l),O0=13;o.position.set(j,O0,g),w.position.set(j,0.05,g),J.add(o,w),H.items.push({type:l,mesh:o,marker:w,x:j,z:g,y:O0,vy:-(4.2+Math.random()*1.2+(40-H.time)*0.06),spin:(Math.random()-0.5)*4})}function y(j){if(H.spawn-=j,H.spawn<=0)S(),H.spawn=0.95-(40-H.time)*0.012;for(let g=H.items.length-1;g>=0;g--){let b=H.items[g];b.y+=b.vy*j,b.mesh.position.y=b.y,b.mesh.rotation.y+=b.spin*j,b.marker.material.opacity=0.2+0.7*(1-b.y/13);let Y0=Math.hypot($.pos.x-b.x,$.pos.z-b.z),l=!1;if(b.y<2.3&&b.y>0.3&&Y0<1.25){let o=b.type==="gold"?5:b.type==="coal"?-3:1;H.score=Math.max(0,H.score+o);let w=b.type==="coal"?new z0(0.6,0.6,0.6):b.type==="gold"?new z0(2.4,1.8,0.6):new z0(1.8,1.8,2);Y.sparkle(b.mesh.position,w,b.type==="gold"?80:36),K.blip(o>0?o>1?"great":"good":"bad"),l=!0}else if(b.y<=0.3)Y.sparkle(new I(b.x,0.3,b.z),new z0(0.9,0.95,1.1),14),l=!0;if(l)J.remove(b.mesh,b.marker),H.items.splice(g,1)}}let p=a8(256,256,(j)=>{["#c8102e","#f6efe2","#c8102e","#f6efe2","#ffd36b"].forEach((b,Y0)=>{j.fillStyle=b,j.beginPath(),j.arc(128,128,126-Y0*25,0,ZQ),j.fill()})}),u=new k0({map:p,roughness:0.6}),a=new k0({color:"#5a361f",roughness:0.8}),s=new k0({color:"#f4f8ff",roughness:0.9}),t=new s0(0.16,14,10),d=0.8,V0=new pZ;function E0(){let j=Q.hotspots.find((b)=>b.id==="snowball").pos,g=j.clone().setY(0).normalize();H.station=j.clone().addScaledVector(g,1.6),H.out=g,H.side=new I(-g.z,0,g.x),$.pos.copy(H.station),W.yaw=Math.atan2(-g.x,-g.z),W.pitch=0.18,W.dist=6,X(Math.atan2(g.x,g.z)),H.targets=[],H.snowballs=[];for(let b=0;b<5;b++)H.targets.push(o0(b));H.update=G0}function v0(j){let g,b=0;do g=H.station.clone().addScaledVector(H.out,6+Math.random()*9).addScaledVector(H.side,(Math.random()-0.5)*12);while(V(g.x,g.z,1.2)&&++b<20);j.base.copy(g),j.height=1.2+Math.random()*1.4,j.moving=Math.random()<0.45,j.amp=1+Math.random()*2,j.speed=0.8+Math.random()*1.2,j.phase=Math.random()*ZQ,j.alive=!0,j.respawn=0,j.g.visible=!0,j.g.scale.setScalar(0.01)}function o0(){let j=new f0,g=new W0(new Q5(d,40),u);g.position.z=0.06;let b=new W0(new E8(d+0.05,d+0.05,0.1,40),a);b.rotation.x=Math.PI/2;let Y0=new W0(new E8(0.06,0.08,1,8),a);Y0.name="post",j.add(g,b,Y0),j.traverse((o)=>o.castShadow=!0),J.add(j);let l={g:j,board:g,post:Y0,base:new I};return v0(l),l}function J0(j,g){let b=j.base.clone();if(j.moving)b.addScaledVector(H.side,Math.sin(g*j.speed+j.phase)*j.amp);return b.y=j.height,b}function G0(j,g){for(let b of H.targets){if(!b.alive){if(b.respawn-=j,b.respawn<=0)v0(b);continue}let Y0=J0(b,g);b.g.position.copy(Y0),b.g.lookAt(H.station.x,Y0.y,H.station.z);let l=b.post;l.scale.y=Y0.y,l.position.set(0,-Y0.y/2,0),b.g.scale.setScalar(Math.min(1,b.g.scale.x+j*4))}for(let b=H.snowballs.length-1;b>=0;b--){let Y0=H.snowballs[b];Y0.t+=j/Y0.dur;let l=Math.min(1,Y0.t);if(Y0.mesh.position.lerpVectors(Y0.from,Y0.to,l),Y0.mesh.position.y+=Math.sin(l*Math.PI)*Y0.arc,l>=1)J.remove(Y0.mesh),H.snowballs.splice(b,1),i(Y0,g)}if(H.balls<=0&&H.snowballs.length===0)H.time=0}function i(j,g){Y.sparkle(j.to,new z0(1.6,1.7,1.9),22);for(let b of H.targets){if(!b.alive)continue;let Y0=J0(b,g),l=H.station.clone().setY(Y0.y).sub(Y0).normalize(),o=j.to.clone().sub(Y0),w=Math.abs(o.dot(l)),O0=o.addScaledVector(l,-o.dot(l)).length();if(w<0.6&&O0<d){let H0=O0<d*0.25?3:O0<d*0.6?2:1;H.score+=H0,b.alive=!1,b.respawn=1,b.g.visible=!1,Y.sparkle(Y0,H0===3?new z0(2.4,1.8,0.6):new z0(2.2,0.6,0.6),30+H0*20),K.blip(H0===3?"great":"good");return}}K.blip("miss")}function K0(j,g){if(H.count>0||H.balls<=0)return;let b=new r(j/innerWidth*2-1,-(g/innerHeight)*2+1);V0.setFromCamera(b,Z);let Y0=H.targets.filter((C0)=>C0.alive).map((C0)=>C0.board),l=V0.intersectObjects(Y0,!1)[0],o;if(l)o=l.point.clone();else{let C0=new A5(new I(0,1,0),0);if(o=V0.ray.intersectPlane(C0,new I),!o||o.distanceTo($.pos)>30)o=V0.ray.at(20,new I)}let w=$.pos.clone().add(new I(0,1.6,0)),O0=w.distanceTo(o),H0=new W0(t,s);H0.castShadow=!0,H0.position.copy(w),J.add(H0),H.snowballs.push({mesh:H0,from:w,to:o,t:0,dur:Math.max(0.25,O0/20),arc:Math.min(2.5,O0*0.12)}),H.balls--,X(Math.atan2(o.x-$.pos.x,o.z-$.pos.z)),K.whoosh()}return{get active(){return!!H},debugTargets(){return(H?.targets||[]).filter((j)=>j.alive).map((j)=>{let g=j.g.position.clone().project(Z);return[(g.x+1)/2*innerWidth,(1-g.y)/2*innerHeight]})},get locksMovement(){return H?.kind==="snowball"},intro:U,quit:()=>N(!0),tap(j,g){if(H?.kind==="snowball")K0(j,g)},update(j,g){if(!H)return;if(H.count>0){let b=Math.ceil(H.count);if(H.count-=j,Math.ceil(H.count)!==b&&H.count>0)K.blip("tick");if(H.kind==="snowball")G0(j,g);G();return}if(H.time-=j,H.update(j,g),G(),H.time<=0)N()}}}var v8=(J)=>document.getElementById(J),$Q=()=>new Promise((J)=>requestAnimationFrame(()=>J())),H7=(J)=>v8("loadBar").style.width=`${Math.round(J*100)}%`,cW=location.hash.startsWith("#card=")?JQ(location.hash.slice(6)):null;if(cW)CJ(cW);addEventListener("hashchange",()=>{let J=location.hash.startsWith("#card=")?JQ(location.hash.slice(6)):null;if(J)S5(),CJ(J)});var O9=matchMedia("(pointer: coarse)").matches,W5=o8.get("lowQuality",O9),y6=v8("scene"),K5=new LZ({canvas:y6,antialias:!1,powerPreference:"high-performance"});K5.setPixelRatio(Math.min(devicePixelRatio,W5?1.25:2));K5.setSize(innerWidth,innerHeight);K5.toneMapping=e7;K5.toneMappingExposure=1.05;K5.shadowMap.enabled=!0;K5.shadowMap.type=k$;var B5=new n9;B5.fog=new KJ(new z0().setRGB(0.1,0.09,0.21,f$),0.0042);var uq=new p9(K5);B5.environment=uq.fromScene(new dZ,0.04).texture;B5.environmentIntensity=0.18;var p8=new s8(55,innerWidth/innerHeight,0.1,3000);p8.position.set(0,30,70);var mq=new l8(1,1,{type:W6,samples:W5?0:4}),x6=new uZ(K5,mq);x6.addPass(new mZ(B5,p8));var aW=new w6(new r(innerWidth,innerHeight),0.85,0.55,0.95);x6.addPass(aW);var rW=new e9({uniforms:{tDiffuse:{value:null},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = vUv - 0.5;
      c.rgb *= mix(1.0, 0.55, smoothstep(0.25, 0.85, dot(d, d) * 2.2));
      c.rgb = mix(c.rgb, c.rgb * vec3(1.02, 1.0, 1.06), 0.5);
      c.rgb += (h(vUv * 1000.0 + uTime) - 0.5) * 0.012;
      gl_FragColor = c;
    }`});x6.addPass(rW);x6.addPass(new lZ);function XQ(){let J=Math.min(devicePixelRatio,W5?1.25:2);K5.setPixelRatio(J),K5.setSize(innerWidth,innerHeight),x6.setPixelRatio(J),x6.setSize(innerWidth,innerHeight),p8.aspect=innerWidth/innerHeight,p8.fov=innerWidth<innerHeight?68:55,p8.updateProjectionMatrix()}addEventListener("resize",XQ);XQ();var F5=uW(),t8,YQ,v5,L5,g0={pos:new I(2,0,12),vel:new I,vy:0,grounded:!0,facing:Math.PI,stepDist:0},B8={yaw:0.15,pitch:0.3,dist:O9?11:9.5,target:new I},E9,HQ=[],lq={라온:"santa",봉구리:"rudolph",라비나:"snowqueen",시쟁이:"ginger",마중배:"poop",열매:"berry"},WQ=["라온","봉구리","라비나","시쟁이","마중배","열매"];async function dq(){H7(0.05);try{await Promise.race([Promise.all([document.fonts.load("64px Jua"),document.fonts.load('16px "Gowun Dodum"')]),new Promise((W)=>setTimeout(W,2500))])}catch{}H7(0.15),await $Q(),t8=jW(B5,{lowQuality:W5}),H7(0.55),await $Q(),YQ=fW(W5?4000:12000),B5.add(YQ.points),v5=bW(B5,F5),L5=dW({scene:B5,camera:p8,world:t8,player:g0,cam:B8,effects:v5,audio:F5,setFacing:(W)=>{g0.facing=W}});let J=o8.get("wishes",[]);v5.restoreLanterns(Math.min(40,14+J.length));let Z=o8.get("look",{outfit:0,skin:0});E9=BJ(F6[Z.outfit]||F6[0],s5[Z.skin]||s5[0]),B5.add(E9);let Q=c5(77);for(let W=0;W<WQ.length;W++){let Y=lq[WQ[W]],K=Y?xW(Y,s5[0]):BJ(F6[W%F6.length],s5[W%s5.length]),X=Q()*Math.PI*2,H=9+Q()*12;K.position.set(Math.cos(X)*H,0,Math.sin(X)*H);let q=J7(`${Y?"✨ ":""}요정 ${WQ[W]}`,{scale:0.6,accent:Y?"#ffd36b":"rgba(255,255,255,0.35)"});q.position.y=2.75,K.add(q),B5.add(K),HQ.push({elf:K,tag:q,target:K.position.clone(),wait:Q()*4,speed:1.3+Q()*0.8})}H7(0.7),await $Q();try{await K5.compileAsync(B5,p8)}catch{}H7(1);let $=v8("enterBtn");$.disabled=!1,$.textContent="마을 입장하기",K5.setAnimationLoop(ZG)}var $5=new Set,V5={x:0,y:0,id:null},G7=!1,f6=0,cq=(J)=>/^(INPUT|TEXTAREA)$/.test(J.target.tagName);addEventListener("keydown",(J)=>{if(cq(J)||!G7)return;if(X7()){if(J.code==="Escape")S5();return}if(J.code==="Escape"&&L5.active){L5.quit();return}if($5.add(J.code),J.code==="Space")J.preventDefault(),Q4();if(J.code==="KeyE"||J.code==="Enter")$4();if(J.code==="KeyM")Y4()});addEventListener("keyup",(J)=>$5.delete(J.code));addEventListener("blur",()=>$5.clear());var Y5=null;y6.addEventListener("pointerdown",(J)=>{if(Y5)return;Y5={id:J.pointerId,x:J.clientX,y:J.clientY,sx:J.clientX,sy:J.clientY,t:performance.now()},y6.setPointerCapture(J.pointerId)});y6.addEventListener("pointermove",(J)=>{if(!Y5||Y5.id!==J.pointerId)return;let Z=O9?0.008:0.005;B8.yaw-=(J.clientX-Y5.x)*Z,B8.pitch=QJ.clamp(B8.pitch+(J.clientY-Y5.y)*Z,0.05,1.25),Y5.x=J.clientX,Y5.y=J.clientY});var tW=(J)=>{if(Y5?.id!==J.pointerId)return;if(J.type==="pointerup"&&Math.hypot(J.clientX-Y5.sx,J.clientY-Y5.sy)<8&&performance.now()-Y5.t<450)L5?.tap(J.clientX,J.clientY);Y5=null};y6.addEventListener("pointerup",tW);y6.addEventListener("pointercancel",tW);y6.addEventListener("wheel",(J)=>{B8.dist=QJ.clamp(B8.dist+J.deltaY*0.01,4,24)},{passive:!0});var N9=v8("joystick"),eW=v8("joyKnob");function J4(J){let Z=N9.getBoundingClientRect(),Q=J.clientX-(Z.left+Z.width/2),$=J.clientY-(Z.top+Z.height/2),W=Z.width*0.38,Y=Math.hypot(Q,$);if(Y>W)Q*=W/Y,$*=W/Y;eW.style.transform=`translate(${Q}px, ${$}px)`,V5.x=Q/W,V5.y=$/W}N9.addEventListener("pointerdown",(J)=>{V5.id=J.pointerId,N9.setPointerCapture(J.pointerId),J4(J)});N9.addEventListener("pointermove",(J)=>{if(V5.id===J.pointerId)J4(J)});var Z4=(J)=>{if(V5.id!==J.pointerId)return;V5.id=null,V5.x=V5.y=0,eW.style.transform=""};N9.addEventListener("pointerup",Z4);N9.addEventListener("pointercancel",Z4);v8("jumpBtn").addEventListener("pointerdown",(J)=>{J.preventDefault(),Q4()});function Q4(){if(!g0.grounded)return;g0.vy=7.2,g0.grounded=!1,F5.jump()}var q7=null,AJ=v8("actionBtn");AJ.addEventListener("click",$4);function nq(J){if(J===q7)return;if(q7=J,!J){AJ.hidden=!0;return}AJ.replaceChildren(...O9?[]:[w0("kbd",{text:"E"})],J.label),AJ.hidden=!1}var kJ=0,sq=["반짝반짝 컬러","따뜻한 물결","무지개","빨강·초록 깜빡이","눈꽃 반짝임"];function $4(){if(!q7||X7())return;switch(F5.chime(),q7.id){case"card":return oq();case"letter":return iq();case"wish":return aq();case"mirror":return W4();case"tree":{let J=t8.cycleTree();return d8(`\uD83C\uDF84 트리 불빛: ${sq[J]}`)}case"fireworks":{if(kJ>0)return d8("불꽃을 준비하고 있어요. 잠시 후 다시 눌러 주세요!");return kJ=8,v5.fireworksShow(new I(0,0,0)),d8("\uD83C\uDF86 하늘을 올려다보세요!")}case"gifts":case"snowball":return L5.intro(q7.id);case"sleigh":{if(t8.ringBell(),v5.callSleigh())d8("\uD83D\uDEF7 딸랑딸랑~ 산타 썰매가 마을 위를 날아요!",3500);else d8("산타가 이미 하늘을 날고 있어요!");return}}}function D9(J,Z){return w0("label",{class:"field"},w0("span",{text:J}),Z)}function oq(){let J="night",Z=w0("input",{maxlength:PJ.to,placeholder:"예) 엄마, 지민이"}),Q=w0("input",{maxlength:PJ.from,placeholder:"보내는 사람"}),$=w0("textarea",{rows:5,maxlength:PJ.msg,placeholder:"메리 크리스마스! 올해도 고마웠어요."}),W=w0("div",{class:"designs"});K7.forEach((q)=>{let G=w0("button",{type:"button",class:`${q.css}${q.id===J?" sel":""}`,text:q.name,style:"position:relative;overflow:hidden"});G.addEventListener("click",()=>{J=q.id,W.querySelectorAll("button").forEach((V)=>V.classList.toggle("sel",V===G))}),W.append(G)});let Y=w0("div"),K=()=>({to:Z.value.trim(),from:Q.value.trim(),msg:$.value.trim(),d:J}),X=w0("button",{class:"btn-ghost",type:"button",text:"미리보기"});X.addEventListener("click",()=>{let q=K();if(!q.msg)return d8("카드에 쓸 말을 적어 주세요");S5(),CJ(q)});let H=w0("button",{class:"btn-primary",type:"button",text:"카드 링크 만들기"});H.addEventListener("click",async()=>{let q=K();if(!q.msg)return d8("카드에 쓸 말을 적어 주세요");let G=lW(q),V=w0("button",{class:"btn-primary",type:"button",text:"링크 복사"});V.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(G),d8("링크를 복사했어요. 친구에게 보내 보세요!")}catch{d8("복사가 막혀 있어요. 아래 링크를 직접 복사해 주세요")}});let U=navigator.share?w0("button",{class:"btn-ghost",type:"button",text:"공유하기"}):null;U?.addEventListener("click",()=>navigator.share({title:"크리스마스 카드가 도착했어요",url:G}).catch(()=>{})),Y.replaceChildren(w0("div",{class:"share-box",text:G}),w0("div",{class:"row end"},U,V));let E=t8.hotspots.find((N)=>N.id==="card").pos;v5.sendLetter(E.clone().setY(2),E.clone().setY(40).multiplyScalar(1.2)),F5.magic()}),o5(w0("h2",{text:"\uD83D\uDC8C 크리스마스 카드"}),w0("p",{class:"lead",text:"카드를 쓰면 링크가 만들어져요. 받은 사람이 링크를 열면 카드가 입체로 펼쳐져요. 내용은 링크 안에만 담기고 서버에 저장되지 않아요."}),w0("div",{class:"row"},D9("받는 사람",Z),D9("보내는 사람",Q)),D9("메시지",$),w0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"카드 디자인"}),W,w0("div",{class:"row end"},X,H),Y),Z.parentElement.style.flex=Q.parentElement.style.flex="1"}var nW=[(J)=>`${J}, 편지 정말 잘 받았단다! 올해 착하게 지낸 거 산타는 다 알고 있지. 크리스마스 밤에 루돌프와 함께 꼭 들를게. 호호호!`,(J)=>`사랑하는 ${J}에게. 네 편지를 읽고 요정들이 모두 박수를 쳤단다. 따뜻한 코코아 마시면서 기다려 주렴. 메리 크리스마스!`,(J)=>`${J}의 소원을 선물 목록 맨 위에 적어 두었어. 루돌프 코가 반짝이는 밤, 하늘을 한번 올려다보렴!`,(J)=>`고마워요 ${J}! 북극은 오늘도 눈이 펑펑 온단다. 네가 보낸 따뜻한 마음 덕분에 썰매가 더 빨리 날 것 같구나.`];function iq(){let J=w0("input",{maxlength:20,placeholder:"이름"}),Z=w0("textarea",{rows:6,maxlength:400,placeholder:"산타 할아버지, 저는 올해…"}),Q=w0("div"),$=w0("button",{class:"btn-primary",type:"button",text:"북극으로 보내기"});$.addEventListener("click",()=>{if(!Z.value.trim())return d8("편지 내용을 적어 주세요");$.disabled=!0;let W=t8.hotspots.find((Y)=>Y.id==="letter").pos;v5.sendLetter(W.clone().setY(1.6),t8.moonDir.clone().multiplyScalar(160).setY(70)),F5.magic(),o8.set("letters",o8.get("letters",0)+1),Q.replaceChildren(w0("p",{class:"lead",text:"✉️ 편지가 북극으로 날아가는 중…"})),setTimeout(()=>{let Y=J.value.trim()||"친구",K=nW[Math.floor(Math.random()*nW.length)](Y);Q.replaceChildren(w0("div",{class:"reply"},w0("b",{text:"\uD83C\uDF85 산타의 답장"}),w0("br"),K)),F5.chime()},3800)}),o5(w0("h2",{text:"✉️ 산타에게 편지"}),w0("p",{class:"lead",text:"갖고 싶은 선물이나 올해 있었던 일을 적어 보세요. 산타가 답장을 보내 줄 거예요."}),D9("이름",J),D9("편지",Z),w0("div",{class:"row end"},$),Q)}function aq(){let J=o8.get("wishes",[]),Z=w0("input",{maxlength:60,placeholder:"예) 가족 모두 건강하게"}),Q=w0("ul",{class:"wish-list"}),$=()=>Q.replaceChildren(...J.slice(-6).reverse().map((K)=>w0("li",{text:`\uD83C\uDFEE ${K}`})));$();let W=w0("button",{class:"btn-primary",type:"button",text:"소원 등 날리기"}),Y=()=>{let K=Z.value.trim();if(!K)return d8("소원을 적어 주세요");J.push(K),o8.set("wishes",J.slice(-30)),Z.value="",$();let X=t8.hotspots.find((H)=>H.id==="wish").pos;v5.launchLantern(X),F5.magic(),d8("\uD83C\uDFEE 소원 등이 하늘로 올라가요")};W.addEventListener("click",Y),Z.addEventListener("keydown",(K)=>{if(K.key==="Enter")Y()}),o5(w0("h2",{text:"\uD83C\uDFEE 소원 빌기"}),w0("p",{class:"lead",text:"소원을 적으면 등불이 되어 밤하늘로 올라가요. 내가 날린 등은 다음에 와도 하늘에 떠 있어요."}),D9("나의 소원",Z),w0("div",{class:"row end"},W),J.length?w0("p",{class:"lead",style:"margin:16px 0 0",text:"내가 빈 소원"}):null,Q)}function W4(){let J=o8.get("look",{outfit:0,skin:0}),Z=()=>{yW(E9,F6[J.outfit],s5[J.skin]),o8.set("look",J)},Q=w0("div",{class:"swatches"});F6.forEach((W,Y)=>{let K=w0("button",{type:"button",title:W.name,style:`background:linear-gradient(135deg, ${W.hat} 0 45%, ${W.body} 45%)`});if(Y===J.outfit)K.classList.add("sel");K.addEventListener("click",()=>{J.outfit=Y,Q.querySelectorAll("button").forEach((X)=>X.classList.toggle("sel",X===K)),Z()}),Q.append(K)});let $=w0("div",{class:"swatches"});s5.forEach((W,Y)=>{let K=w0("button",{type:"button",style:`background:${W}`});if(Y===J.skin)K.classList.add("sel");K.addEventListener("click",()=>{J.skin=Y,$.querySelectorAll("button").forEach((X)=>X.classList.toggle("sel",X===K)),Z()}),$.append(K)}),o5(w0("h2",{text:"\uD83E\uDDDD 요정 꾸미기"}),w0("p",{class:"lead",text:"옷과 피부색을 고르면 바로 바뀌어요."}),w0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"옷"}),Q,w0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"피부"}),$)}function rq(){let J=O9?[["이동","왼쪽 조이스틱"],["시점","화면 드래그"],["점프","점프 버튼"],["상호작용","노란 버튼"]]:[["이동","WASD / 방향키 (Shift 달리기)"],["시점","마우스 드래그 · 휠 확대"],["점프","Space"],["상호작용","E / Enter"],["음악","M"]];o5(w0("h2",{text:"❓ 마을 안내"}),w0("div",{class:"help-grid"},...J.flatMap(([Z,Q])=>[w0("b",{text:Z}),w0("span",{text:Q})])),w0("p",{class:"lead",style:"margin-top:16px",text:"광장 곳곳의 빛나는 표지판으로 가면 카드 쓰기, 산타에게 편지, 소원 등, 불꽃놀이, 산타 썰매, 트리 불빛 바꾸기를 할 수 있어요."}))}function Y4(){let J=F5.toggleMusic();v8("btnMusic").classList.toggle("off",!J),d8(J?"\uD83C\uDFB5 음악 켜짐":"\uD83D\uDD07 음악 꺼짐",1200)}v8("btnMusic").addEventListener("click",Y4);v8("btnElf").addEventListener("click",W4);v8("btnHelp").addEventListener("click",rq);v8("btnQuality").addEventListener("click",()=>{W5=!W5,o8.set("lowQuality",W5),t8.setShadowQuality(W5),XQ(),aW.strength=W5?0.7:0.85,v8("btnQuality").classList.toggle("off",W5),d8(W5?"그래픽: 가볍게 (빠름)":"그래픽: 최고 품질",1500)});v8("btnQuality").classList.toggle("off",W5);v8("enterBtn").addEventListener("click",()=>{F5.init(),G7=!0,f6=1,v8("splash").classList.add("fade"),v8("hud").hidden=!1,setTimeout(()=>v8("splash").hidden=!0,1000),setTimeout(()=>d8(O9?"조이스틱으로 걸어서 빛나는 표지판을 찾아가 보세요":"WASD로 걸어서 빛나는 표지판을 찾아가 보세요",4200),2600)});var _5=new I,sW=new I,oW=new I,iW=new t9;function K4(J,Z){for(let $ of t8.colliders){let W=J.x-$.x,Y=J.z-$.z,K=$.r+Z,X=W*W+Y*Y;if(X<K*K&&X>0.00000001){let H=Math.sqrt(X);J.x=$.x+W/H*K,J.z=$.z+Y/H*K}}let Q=Math.hypot(J.x,J.z);if(Q>140)J.multiplyScalar(140/Q)}function KQ(J,Z,Q){let $=(Z-J+Math.PI)%(Math.PI*2)-Math.PI;if($<-Math.PI)$+=Math.PI*2;return J+$*Q}function tq(J){let Z=0,Q=0;if(G7&&!X7()&&!L5.locksMovement){if($5.has("KeyW")||$5.has("ArrowUp"))Q+=1;if($5.has("KeyS")||$5.has("ArrowDown"))Q-=1;if($5.has("KeyA")||$5.has("ArrowLeft"))Z-=1;if($5.has("KeyD")||$5.has("ArrowRight"))Z+=1;Z+=V5.x,Q-=V5.y}let $=Math.hypot(Z,Q);if($>1)Z/=$,Q/=$;sW.set(-Math.sin(B8.yaw),0,-Math.cos(B8.yaw)),oW.set(Math.cos(B8.yaw),0,-Math.sin(B8.yaw));let W=$5.has("ShiftLeft")||$5.has("ShiftRight")||Math.hypot(V5.x,V5.y)>0.95,Y=W?9:5.2;_5.copy(sW).multiplyScalar(Q).addScaledVector(oW,Z).multiplyScalar(Y);let K=1-Math.exp(-J*(g0.grounded?12:3));g0.vel.x+=(_5.x-g0.vel.x)*K,g0.vel.z+=(_5.z-g0.vel.z)*K;let X=g0.pos.clone();g0.pos.x+=g0.vel.x*J,g0.pos.z+=g0.vel.z*J,K4(g0.pos,0.45);let H=d5(g0.pos.x,g0.pos.z);if(g0.vy-=22*J,g0.pos.y+=g0.vy*J,g0.pos.y<=H){if(!g0.grounded&&g0.vy<-4)F5.step();g0.pos.y=H,g0.vy=0,g0.grounded=!0}let q=Math.hypot(g0.vel.x,g0.vel.z);if(q>0.3)g0.facing=KQ(g0.facing,Math.atan2(g0.vel.x,g0.vel.z),1-Math.exp(-J*12));if(E9.position.copy(g0.pos),E9.rotation.y=g0.facing,W7(E9,J,Math.min(1,q/5.2),!g0.grounded),g0.grounded){if(g0.stepDist+=X.distanceTo(g0.pos),g0.stepDist>(W?1.6:1.1))g0.stepDist=0,F5.step()}let G=null,V=1/0;for(let U of t8.hotspots){let E=Math.hypot(g0.pos.x-U.pos.x,g0.pos.z-U.pos.z),N=U.ring?E-U.ring+2:E;if(E<U.radius&&N<V)G=U,V=N}nq(G7&&!L5.active?G:null)}function eq(J,Z){for(let Q of HQ){let $=Q.elf,W=$.position.distanceTo(p8.position);if(Q.tag.material.opacity=QJ.clamp(Math.min((16-W)/5,(W-3)/2),0,1),Q.tag.visible=Q.tag.material.opacity>0,$.position.distanceTo(g0.pos)<3.5){$.rotation.y=KQ($.rotation.y,Math.atan2(g0.pos.x-$.position.x,g0.pos.z-$.position.z),1-Math.exp(-J*6)),W7($,J,0,!1,1);continue}if(Q.wait>0){if(Q.wait-=J,W7($,J,0),Q.wait<=0){let X=Math.random()*Math.PI*2,H=8+Math.random()*14;Q.target.set(Math.cos(X)*H,0,Math.sin(X)*H)}continue}_5.subVectors(Q.target,$.position).setY(0);let K=_5.length();if(K<0.4){Q.wait=2+Math.random()*5;continue}_5.multiplyScalar(Q.speed/K),$.position.addScaledVector(_5,J),K4($.position,0.4),$.rotation.y=KQ($.rotation.y,Math.atan2(_5.x,_5.z),1-Math.exp(-J*8)),W7($,J,Q.speed/5.2)}}var X4=new I(26,34,62),j6=new I;function JG(J){B8.target.lerp(_5.set(g0.pos.x,g0.pos.y+1.5,g0.pos.z),1-Math.exp(-J*10));let Z=Math.cos(B8.pitch);j6.set(B8.target.x+Math.sin(B8.yaw)*Z*B8.dist,B8.target.y+Math.sin(B8.pitch)*B8.dist,B8.target.z+Math.cos(B8.yaw)*Z*B8.dist);let Q=d5(j6.x,j6.z)+0.6;if(j6.y<Q)j6.y=Q;if(f6>0){f6=Math.max(0,f6-J/3.2);let $=f6*f6*(3-2*f6);p8.position.lerpVectors(j6,X4,$),p8.lookAt(_5.lerpVectors(B8.target,new I(0,8,0),$));return}p8.position.lerp(j6,1-Math.exp(-J*10)),p8.lookAt(B8.target)}function ZG(){let J=Math.min(0.05,iW.getDelta()),Z=iW.elapsedTime;if(kJ>0)kJ-=J;if(tq(J),eq(J,Z),G7)JG(J);else{let Q=Z*0.05;p8.position.set(Math.sin(Q)*62,30,Math.cos(Q)*62),p8.lookAt(0,7,0),X4.copy(p8.position)}if(t8.update(Z,J,p8),!X7())L5.update(J,Z);for(let Q of t8.hotspots)Q.sprite.visible=!L5.active;v5.update(J,Z),YQ.update(Z,p8.position,K5.getPixelRatio()),rW.uniforms.uTime.value=Z%100,x6.render(J)}if(new URLSearchParams(location.search).has("debug"))window.__game={player:g0,cam:B8,npcs:HQ,get minigames(){return L5},debugTargets:()=>L5.debugTargets(),get effects(){return v5},get world(){return t8}};dq().catch((J)=>{console.error(J),v8("enterBtn").textContent="3D를 불러오지 못했어요 (WebGL 확인)"});})();
