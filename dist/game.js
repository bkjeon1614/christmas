(()=>{var k$=2;var e7=1,v8=2,I$=0;var m5=2;var w$=1,T$=2,S$=3,JJ=4;var v$=6,j$=7;var ZJ=1000;var W6=1016;var QJ="srgb",y$="srgb-linear";var f$="srgb";var NZ=35048;class C6{addEventListener(J,Z){if(this._listeners===void 0)this._listeners={};let Q=this._listeners;if(Q[J]===void 0)Q[J]=[];if(Q[J].indexOf(Z)===-1)Q[J].push(Z)}hasEventListener(J,Z){if(this._listeners===void 0)return!1;let Q=this._listeners;return Q[J]!==void 0&&Q[J].indexOf(Z)!==-1}removeEventListener(J,Z){if(this._listeners===void 0)return;let $=this._listeners[J];if($!==void 0){let W=$.indexOf(Z);if(W!==-1)$.splice(W,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let Q=this._listeners[J.type];if(Q!==void 0){J.target=this;let $=Q.slice(0);for(let W=0,Y=$.length;W<Y;W++)$[W].call(this,J);J.target=null}}}var u8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],NQ=1234567,y9=Math.PI/180,p9=180/Math.PI;function T5(){let J=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(u8[J&255]+u8[J>>8&255]+u8[J>>16&255]+u8[J>>24&255]+"-"+u8[Z&255]+u8[Z>>8&255]+"-"+u8[Z>>16&15|64]+u8[Z>>24&255]+"-"+u8[Q&63|128]+u8[Q>>8&255]+"-"+u8[Q>>16&255]+u8[Q>>24&255]+u8[$&255]+u8[$>>8&255]+u8[$>>16&255]+u8[$>>24&255]).toLowerCase()}function x8(J,Z,Q){return Math.max(Z,Math.min(Q,J))}function OZ(J,Z){return(J%Z+Z)%Z}function U4(J,Z,Q,$,W){return $+(J-Z)*(W-$)/(Q-Z)}function V4(J,Z,Q){if(J!==Z)return(Q-J)/(Z-J);else return 0}function f9(J,Z,Q){return(1-Q)*J+Q*Z}function F4(J,Z,Q,$){return f9(J,Z,1-Math.exp(-Q*$))}function D4(J,Z=1){return Z-Math.abs(OZ(J,Z*2)-Z)}function E4(J,Z,Q){if(J<=Z)return 0;if(J>=Q)return 1;return J=(J-Z)/(Q-Z),J*J*(3-2*J)}function N4(J,Z,Q){if(J<=Z)return 0;if(J>=Q)return 1;return J=(J-Z)/(Q-Z),J*J*J*(J*(J*6-15)+10)}function O4(J,Z){return J+Math.floor(Math.random()*(Z-J+1))}function R4(J,Z){return J+Math.random()*(Z-J)}function M4(J){return J*(0.5-Math.random())}function z4(J){if(J!==void 0)NQ=J;let Z=NQ+=1831565813;return Z=Math.imul(Z^Z>>>15,Z|1),Z^=Z+Math.imul(Z^Z>>>7,Z|61),((Z^Z>>>14)>>>0)/4294967296}function B4(J){return J*y9}function _4(J){return J*p9}function L4(J){return(J&J-1)===0&&J!==0}function C4(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function P4(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function A4(J,Z,Q,$,W){let{cos:Y,sin:K}=Math,X=Y(Q/2),q=K(Q/2),H=Y((Z+$)/2),G=K((Z+$)/2),V=Y((Z-$)/2),U=K((Z-$)/2),D=Y(($-Z)/2),N=K(($-Z)/2);switch(W){case"XYX":J.set(X*G,q*V,q*U,X*H);break;case"YZY":J.set(q*U,X*G,q*V,X*H);break;case"ZXZ":J.set(q*V,q*U,X*G,X*H);break;case"XZX":J.set(X*G,q*N,q*D,X*H);break;case"YXY":J.set(q*D,X*G,q*N,X*H);break;case"ZYZ":J.set(q*N,q*D,X*G,X*H);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+W)}}function z5(J,Z){switch(Z.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("Invalid component type.")}}function G8(J,Z){switch(Z.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("Invalid component type.")}}var $J={DEG2RAD:y9,RAD2DEG:p9,generateUUID:T5,clamp:x8,euclideanModulo:OZ,mapLinear:U4,inverseLerp:V4,lerp:f9,damp:F4,pingpong:D4,smoothstep:E4,smootherstep:N4,randInt:O4,randFloat:R4,randFloatSpread:M4,seededRandom:z4,degToRad:B4,radToDeg:_4,isPowerOfTwo:L4,ceilPowerOfTwo:C4,floorPowerOfTwo:P4,setQuaternionFromProperEuler:A4,normalize:G8,denormalize:z5};class i{constructor(J=0,Z=0){i.prototype.isVector2=!0,this.x=J,this.y=Z}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Z){return this.x=J,this.y=Z,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Z=this.x,Q=this.y,$=J.elements;return this.x=$[0]*Z+$[3]*Q+$[6],this.y=$[1]*Z+$[4]*Q+$[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let Q=this.dot(J)/Z;return Math.acos(x8(Q,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,Q=this.y-J.y;return Z*Z+Q*Q}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this}rotateAround(J,Z){let Q=Math.cos(Z),$=Math.sin(Z),W=this.x-J.x,Y=this.y-J.y;return this.x=W*Q-Y*$+J.x,this.y=W*$+Y*Q+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class t0{constructor(J,Z,Q,$,W,Y,K,X,q){if(t0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Z,Q,$,W,Y,K,X,q)}set(J,Z,Q,$,W,Y,K,X,q){let H=this.elements;return H[0]=J,H[1]=$,H[2]=K,H[3]=Z,H[4]=W,H[5]=X,H[6]=Q,H[7]=Y,H[8]=q,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Z=this.elements,Q=J.elements;return Z[0]=Q[0],Z[1]=Q[1],Z[2]=Q[2],Z[3]=Q[3],Z[4]=Q[4],Z[5]=Q[5],Z[6]=Q[6],Z[7]=Q[7],Z[8]=Q[8],this}extractBasis(J,Z,Q){return J.setFromMatrix3Column(this,0),Z.setFromMatrix3Column(this,1),Q.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Z=J.elements;return this.set(Z[0],Z[4],Z[8],Z[1],Z[5],Z[9],Z[2],Z[6],Z[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let Q=J.elements,$=Z.elements,W=this.elements,Y=Q[0],K=Q[3],X=Q[6],q=Q[1],H=Q[4],G=Q[7],V=Q[2],U=Q[5],D=Q[8],N=$[0],R=$[3],E=$[6],F=$[1],z=$[4],O=$[7],_=$[2],k=$[5],P=$[8];return W[0]=Y*N+K*F+X*_,W[3]=Y*R+K*z+X*k,W[6]=Y*E+K*O+X*P,W[1]=q*N+H*F+G*_,W[4]=q*R+H*z+G*k,W[7]=q*E+H*O+G*P,W[2]=V*N+U*F+D*_,W[5]=V*R+U*z+D*k,W[8]=V*E+U*O+D*P,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[3]*=J,Z[6]*=J,Z[1]*=J,Z[4]*=J,Z[7]*=J,Z[2]*=J,Z[5]*=J,Z[8]*=J,this}determinant(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],K=J[5],X=J[6],q=J[7],H=J[8];return Z*Y*H-Z*K*q-Q*W*H+Q*K*X+$*W*q-$*Y*X}invert(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],K=J[5],X=J[6],q=J[7],H=J[8],G=H*Y-K*q,V=K*X-H*W,U=q*W-Y*X,D=Z*G+Q*V+$*U;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let N=1/D;return J[0]=G*N,J[1]=($*q-H*Q)*N,J[2]=(K*Q-$*Y)*N,J[3]=V*N,J[4]=(H*Z-$*X)*N,J[5]=($*W-K*Z)*N,J[6]=U*N,J[7]=(Q*X-q*Z)*N,J[8]=(Y*Z-Q*W)*N,this}transpose(){let J,Z=this.elements;return J=Z[1],Z[1]=Z[3],Z[3]=J,J=Z[2],Z[2]=Z[6],Z[6]=J,J=Z[5],Z[5]=Z[7],Z[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Z=this.elements;return J[0]=Z[0],J[1]=Z[3],J[2]=Z[6],J[3]=Z[1],J[4]=Z[4],J[5]=Z[7],J[6]=Z[2],J[7]=Z[5],J[8]=Z[8],this}setUvTransform(J,Z,Q,$,W,Y,K){let X=Math.cos(W),q=Math.sin(W);return this.set(Q*X,Q*q,-Q*(X*Y+q*K)+Y+J,-$*q,$*X,-$*(-q*Y+X*K)+K+Z,0,0,1),this}scale(J,Z){return this.premultiply(vJ.makeScale(J,Z)),this}rotate(J){return this.premultiply(vJ.makeRotation(-J)),this}translate(J,Z){return this.premultiply(vJ.makeTranslation(J,Z)),this}makeTranslation(J,Z){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Z,0,0,1);return this}makeRotation(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,-Q,0,Q,Z,0,0,0,1),this}makeScale(J,Z){return this.set(J,0,0,0,Z,0,0,0,1),this}equals(J){let Z=this.elements,Q=J.elements;for(let $=0;$<9;$++)if(Z[$]!==Q[$])return!1;return!0}fromArray(J,Z=0){for(let Q=0;Q<9;Q++)this.elements[Q]=J[Q+Z];return this}toArray(J=[],Z=0){let Q=this.elements;return J[Z]=Q[0],J[Z+1]=Q[1],J[Z+2]=Q[2],J[Z+3]=Q[3],J[Z+4]=Q[4],J[Z+5]=Q[5],J[Z+6]=Q[6],J[Z+7]=Q[7],J[Z+8]=Q[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var vJ=new t0;function x$(J){for(let Z=J.length-1;Z>=0;--Z)if(J[Z]>=65535)return!0;return!1}function s7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function k4(){let J=s7("canvas");return J.style.display="block",J}var OQ={};function v9(J){if(J in OQ)return;OQ[J]=!0,console.warn(J)}function I4(J,Z,Q){return new Promise(function($,W){function Y(){switch(J.clientWaitSync(Z,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout(Y,Q);break;default:$()}}setTimeout(Y,Q)})}function w4(J){let Z=J.elements;Z[2]=0.5*Z[2]+0.5*Z[3],Z[6]=0.5*Z[6]+0.5*Z[7],Z[10]=0.5*Z[10]+0.5*Z[11],Z[14]=0.5*Z[14]+0.5*Z[15]}function T4(J){let Z=J.elements;if(Z[11]===-1)Z[10]=-Z[10]-1,Z[14]=-Z[14];else Z[10]=-Z[10],Z[14]=-Z[14]+1}var $8={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(J,Z,Q){if(this.enabled===!1||Z===Q||!Z||!Q)return J;if(this.spaces[Z].transfer==="srgb")J.r=u5(J.r),J.g=u5(J.g),J.b=u5(J.b);if(this.spaces[Z].primaries!==this.spaces[Q].primaries)J.applyMatrix3(this.spaces[Z].toXYZ),J.applyMatrix3(this.spaces[Q].fromXYZ);if(this.spaces[Q].transfer==="srgb")J.r=Y9(J.r),J.g=Y9(J.g),J.b=Y9(J.b);return J},fromWorkingColorSpace:function(J,Z){return this.convert(J,this.workingColorSpace,Z)},toWorkingColorSpace:function(J,Z){return this.convert(J,Z,this.workingColorSpace)},getPrimaries:function(J){return this.spaces[J].primaries},getTransfer:function(J){if(J==="")return"linear";return this.spaces[J].transfer},getLuminanceCoefficients:function(J,Z=this.workingColorSpace){return J.fromArray(this.spaces[Z].luminanceCoefficients)},define:function(J){Object.assign(this.spaces,J)},_getMatrix:function(J,Z,Q){return J.copy(this.spaces[Z].toXYZ).multiply(this.spaces[Q].fromXYZ)},_getDrawingBufferColorSpace:function(J){return this.spaces[J].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(J=this.workingColorSpace){return this.spaces[J].workingColorSpaceConfig.unpackColorSpace}};function u5(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function Y9(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var RQ=[0.64,0.33,0.3,0.6,0.15,0.06],MQ=[0.2126,0.7152,0.0722],zQ=[0.3127,0.329],BQ=new t0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),_Q=new t0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);$8.define({["srgb-linear"]:{primaries:RQ,whitePoint:zQ,transfer:"linear",toXYZ:BQ,fromXYZ:_Q,luminanceCoefficients:MQ,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:RQ,whitePoint:zQ,transfer:"srgb",toXYZ:BQ,fromXYZ:_Q,luminanceCoefficients:MQ,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var p6;class h${static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(p6===void 0)p6=s7("canvas");p6.width=J.width,p6.height=J.height;let Q=p6.getContext("2d");if(J instanceof ImageData)Q.putImageData(J,0,0);else Q.drawImage(J,0,0,J.width,J.height);Z=p6}if(Z.width>2048||Z.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Z.toDataURL("image/jpeg",0.6);else return Z.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Z=s7("canvas");Z.width=J.width,Z.height=J.height;let Q=Z.getContext("2d");Q.drawImage(J,0,0,J.width,J.height);let $=Q.getImageData(0,0,J.width,J.height),W=$.data;for(let Y=0;Y<W.length;Y++)W[Y]=u5(W[Y]/255)*255;return Q.putImageData($,0,0),Z}else if(J.data){let Z=J.data.slice(0);for(let Q=0;Q<Z.length;Q++)if(Z instanceof Uint8Array||Z instanceof Uint8ClampedArray)Z[Q]=Math.floor(u5(Z[Q]/255)*255);else Z[Q]=u5(Z[Q]);return{data:Z,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var S4=0;class RZ{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:S4++}),this.uuid=T5(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Q={uuid:this.uuid,url:""},$=this.data;if($!==null){let W;if(Array.isArray($)){W=[];for(let Y=0,K=$.length;Y<K;Y++)if($[Y].isDataTexture)W.push(jJ($[Y].image));else W.push(jJ($[Y]))}else W=jJ($);Q.url=W}if(!Z)J.images[this.uuid]=Q;return Q}}function jJ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return h$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var v4=0;class l8 extends C6{constructor(J=l8.DEFAULT_IMAGE,Z=l8.DEFAULT_MAPPING,Q=1001,$=1001,W=1006,Y=1008,K=1023,X=1009,q=l8.DEFAULT_ANISOTROPY,H=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:v4++}),this.uuid=T5(),this.name="",this.source=new RZ(J),this.mipmaps=[],this.mapping=Z,this.channel=0,this.wrapS=Q,this.wrapT=$,this.magFilter=W,this.minFilter=Y,this.anisotropy=q,this.format=K,this.internalFormat=null,this.type=X,this.offset=new i(0,0),this.repeat=new i(1,1),this.center=new i(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new t0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=H,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Q={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Q.userData=this.userData;if(!Z)J.textures[this.uuid]=Q;return Q}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}l8.DEFAULT_IMAGE=null;l8.DEFAULT_MAPPING=300;l8.DEFAULT_ANISOTROPY=1;class F8{constructor(J=0,Z=0,Q=0,$=1){F8.prototype.isVector4=!0,this.x=J,this.y=Z,this.z=Q,this.w=$}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Z,Q,$){return this.x=J,this.y=Z,this.z=Q,this.w=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;case 3:this.w=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this.w=J.w+Z.w,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this.w+=J.w*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this.w=J.w-Z.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Z=this.x,Q=this.y,$=this.z,W=this.w,Y=J.elements;return this.x=Y[0]*Z+Y[4]*Q+Y[8]*$+Y[12]*W,this.y=Y[1]*Z+Y[5]*Q+Y[9]*$+Y[13]*W,this.z=Y[2]*Z+Y[6]*Q+Y[10]*$+Y[14]*W,this.w=Y[3]*Z+Y[7]*Q+Y[11]*$+Y[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Z=Math.sqrt(1-J.w*J.w);if(Z<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Z,this.y=J.y/Z,this.z=J.z/Z;return this}setAxisAngleFromRotationMatrix(J){let Z,Q,$,W,Y=0.01,K=0.1,X=J.elements,q=X[0],H=X[4],G=X[8],V=X[1],U=X[5],D=X[9],N=X[2],R=X[6],E=X[10];if(Math.abs(H-V)<0.01&&Math.abs(G-N)<0.01&&Math.abs(D-R)<0.01){if(Math.abs(H+V)<0.1&&Math.abs(G+N)<0.1&&Math.abs(D+R)<0.1&&Math.abs(q+U+E-3)<0.1)return this.set(1,0,0,0),this;Z=Math.PI;let z=(q+1)/2,O=(U+1)/2,_=(E+1)/2,k=(H+V)/4,P=(G+N)/4,L=(D+R)/4;if(z>O&&z>_)if(z<0.01)Q=0,$=0.707106781,W=0.707106781;else Q=Math.sqrt(z),$=k/Q,W=P/Q;else if(O>_)if(O<0.01)Q=0.707106781,$=0,W=0.707106781;else $=Math.sqrt(O),Q=k/$,W=L/$;else if(_<0.01)Q=0.707106781,$=0.707106781,W=0;else W=Math.sqrt(_),Q=P/W,$=L/W;return this.set(Q,$,W,Z),this}let F=Math.sqrt((R-D)*(R-D)+(G-N)*(G-N)+(V-H)*(V-H));if(Math.abs(F)<0.001)F=1;return this.x=(R-D)/F,this.y=(G-N)/F,this.z=(V-H)/F,this.w=Math.acos((q+U+E-1)/2),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this.w=Z[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this.z=Math.max(J.z,Math.min(Z.z,this.z)),this.w=Math.max(J.w,Math.min(Z.w,this.w)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this.z=Math.max(J,Math.min(Z,this.z)),this.w=Math.max(J,Math.min(Z,this.w)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this.w+=(J.w-this.w)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this.z=J.z+(Z.z-J.z)*Q,this.w=J.w+(Z.w-J.w)*Q,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this.w=J[Z+3],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J[Z+3]=this.w,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this.w=J.getW(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class b$ extends C6{constructor(J=1,Z=1,Q={}){super();this.isRenderTarget=!0,this.width=J,this.height=Z,this.depth=1,this.scissor=new F8(0,0,J,Z),this.scissorTest=!1,this.viewport=new F8(0,0,J,Z);let $={width:J,height:Z,depth:1};Q=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},Q);let W=new l8($,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace);W.flipY=!1,W.generateMipmaps=Q.generateMipmaps,W.internalFormat=Q.internalFormat,this.textures=[];let Y=Q.count;for(let K=0;K<Y;K++)this.textures[K]=W.clone(),this.textures[K].isRenderTargetTexture=!0;this.depthBuffer=Q.depthBuffer,this.stencilBuffer=Q.stencilBuffer,this.resolveDepthBuffer=Q.resolveDepthBuffer,this.resolveStencilBuffer=Q.resolveStencilBuffer,this.depthTexture=Q.depthTexture,this.samples=Q.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}setSize(J,Z,Q=1){if(this.width!==J||this.height!==Z||this.depth!==Q){this.width=J,this.height=Z,this.depth=Q;for(let $=0,W=this.textures.length;$<W;$++)this.textures[$].image.width=J,this.textures[$].image.height=Z,this.textures[$].image.depth=Q;this.dispose()}this.viewport.set(0,0,J,Z),this.scissor.set(0,0,J,Z)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++)this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0;let Z=Object.assign({},J.texture.image);if(this.texture.source=new RZ(Z),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class d8 extends b${constructor(J=1,Z=1,Q={}){super(J,Z,Q);this.isWebGLRenderTarget=!0}}class MZ extends l8{constructor(J=null,Z=1,Q=1,$=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Z,height:Q,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class p$ extends l8{constructor(J=null,Z=1,Q=1,$=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Z,height:Q,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class P6{constructor(J=0,Z=0,Q=0,$=1){this.isQuaternion=!0,this._x=J,this._y=Z,this._z=Q,this._w=$}static slerpFlat(J,Z,Q,$,W,Y,K){let X=Q[$+0],q=Q[$+1],H=Q[$+2],G=Q[$+3],V=W[Y+0],U=W[Y+1],D=W[Y+2],N=W[Y+3];if(K===0){J[Z+0]=X,J[Z+1]=q,J[Z+2]=H,J[Z+3]=G;return}if(K===1){J[Z+0]=V,J[Z+1]=U,J[Z+2]=D,J[Z+3]=N;return}if(G!==N||X!==V||q!==U||H!==D){let R=1-K,E=X*V+q*U+H*D+G*N,F=E>=0?1:-1,z=1-E*E;if(z>Number.EPSILON){let _=Math.sqrt(z),k=Math.atan2(_,E*F);R=Math.sin(R*k)/_,K=Math.sin(K*k)/_}let O=K*F;if(X=X*R+V*O,q=q*R+U*O,H=H*R+D*O,G=G*R+N*O,R===1-K){let _=1/Math.sqrt(X*X+q*q+H*H+G*G);X*=_,q*=_,H*=_,G*=_}}J[Z]=X,J[Z+1]=q,J[Z+2]=H,J[Z+3]=G}static multiplyQuaternionsFlat(J,Z,Q,$,W,Y){let K=Q[$],X=Q[$+1],q=Q[$+2],H=Q[$+3],G=W[Y],V=W[Y+1],U=W[Y+2],D=W[Y+3];return J[Z]=K*D+H*G+X*U-q*V,J[Z+1]=X*D+H*V+q*G-K*U,J[Z+2]=q*D+H*U+K*V-X*G,J[Z+3]=H*D-K*G-X*V-q*U,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Z,Q,$){return this._x=J,this._y=Z,this._z=Q,this._w=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Z=!0){let{_x:Q,_y:$,_z:W,_order:Y}=J,K=Math.cos,X=Math.sin,q=K(Q/2),H=K($/2),G=K(W/2),V=X(Q/2),U=X($/2),D=X(W/2);switch(Y){case"XYZ":this._x=V*H*G+q*U*D,this._y=q*U*G-V*H*D,this._z=q*H*D+V*U*G,this._w=q*H*G-V*U*D;break;case"YXZ":this._x=V*H*G+q*U*D,this._y=q*U*G-V*H*D,this._z=q*H*D-V*U*G,this._w=q*H*G+V*U*D;break;case"ZXY":this._x=V*H*G-q*U*D,this._y=q*U*G+V*H*D,this._z=q*H*D+V*U*G,this._w=q*H*G-V*U*D;break;case"ZYX":this._x=V*H*G-q*U*D,this._y=q*U*G+V*H*D,this._z=q*H*D-V*U*G,this._w=q*H*G+V*U*D;break;case"YZX":this._x=V*H*G+q*U*D,this._y=q*U*G+V*H*D,this._z=q*H*D-V*U*G,this._w=q*H*G-V*U*D;break;case"XZY":this._x=V*H*G-q*U*D,this._y=q*U*G-V*H*D,this._z=q*H*D+V*U*G,this._w=q*H*G+V*U*D;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+Y)}if(Z===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Z){let Q=Z/2,$=Math.sin(Q);return this._x=J.x*$,this._y=J.y*$,this._z=J.z*$,this._w=Math.cos(Q),this._onChangeCallback(),this}setFromRotationMatrix(J){let Z=J.elements,Q=Z[0],$=Z[4],W=Z[8],Y=Z[1],K=Z[5],X=Z[9],q=Z[2],H=Z[6],G=Z[10],V=Q+K+G;if(V>0){let U=0.5/Math.sqrt(V+1);this._w=0.25/U,this._x=(H-X)*U,this._y=(W-q)*U,this._z=(Y-$)*U}else if(Q>K&&Q>G){let U=2*Math.sqrt(1+Q-K-G);this._w=(H-X)/U,this._x=0.25*U,this._y=($+Y)/U,this._z=(W+q)/U}else if(K>G){let U=2*Math.sqrt(1+K-Q-G);this._w=(W-q)/U,this._x=($+Y)/U,this._y=0.25*U,this._z=(X+H)/U}else{let U=2*Math.sqrt(1+G-Q-K);this._w=(Y-$)/U,this._x=(W+q)/U,this._y=(X+H)/U,this._z=0.25*U}return this._onChangeCallback(),this}setFromUnitVectors(J,Z){let Q=J.dot(Z)+1;if(Q<Number.EPSILON)if(Q=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Q;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Q;else this._x=J.y*Z.z-J.z*Z.y,this._y=J.z*Z.x-J.x*Z.z,this._z=J.x*Z.y-J.y*Z.x,this._w=Q;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(x8(this.dot(J),-1,1)))}rotateTowards(J,Z){let Q=this.angleTo(J);if(Q===0)return this;let $=Math.min(1,Z/Q);return this.slerp(J,$),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Z){let{_x:Q,_y:$,_z:W,_w:Y}=J,K=Z._x,X=Z._y,q=Z._z,H=Z._w;return this._x=Q*H+Y*K+$*q-W*X,this._y=$*H+Y*X+W*K-Q*q,this._z=W*H+Y*q+Q*X-$*K,this._w=Y*H-Q*K-$*X-W*q,this._onChangeCallback(),this}slerp(J,Z){if(Z===0)return this;if(Z===1)return this.copy(J);let Q=this._x,$=this._y,W=this._z,Y=this._w,K=Y*J._w+Q*J._x+$*J._y+W*J._z;if(K<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,K=-K;else this.copy(J);if(K>=1)return this._w=Y,this._x=Q,this._y=$,this._z=W,this;let X=1-K*K;if(X<=Number.EPSILON){let U=1-Z;return this._w=U*Y+Z*this._w,this._x=U*Q+Z*this._x,this._y=U*$+Z*this._y,this._z=U*W+Z*this._z,this.normalize(),this}let q=Math.sqrt(X),H=Math.atan2(q,K),G=Math.sin((1-Z)*H)/q,V=Math.sin(Z*H)/q;return this._w=Y*G+this._w*V,this._x=Q*G+this._x*V,this._y=$*G+this._y*V,this._z=W*G+this._z*V,this._onChangeCallback(),this}slerpQuaternions(J,Z,Q){return this.copy(J).slerp(Z,Q)}random(){let J=2*Math.PI*Math.random(),Z=2*Math.PI*Math.random(),Q=Math.random(),$=Math.sqrt(1-Q),W=Math.sqrt(Q);return this.set($*Math.sin(J),$*Math.cos(J),W*Math.sin(Z),W*Math.cos(Z))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Z=0){return this._x=J[Z],this._y=J[Z+1],this._z=J[Z+2],this._w=J[Z+3],this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._w,J}fromBufferAttribute(J,Z){return this._x=J.getX(Z),this._y=J.getY(Z),this._z=J.getZ(Z),this._w=J.getW(Z),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(J=0,Z=0,Q=0){I.prototype.isVector3=!0,this.x=J,this.y=Z,this.z=Q}set(J,Z,Q){if(Q===void 0)Q=this.z;return this.x=J,this.y=Z,this.z=Q,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Z){return this.x=J.x*Z.x,this.y=J.y*Z.y,this.z=J.z*Z.z,this}applyEuler(J){return this.applyQuaternion(LQ.setFromEuler(J))}applyAxisAngle(J,Z){return this.applyQuaternion(LQ.setFromAxisAngle(J,Z))}applyMatrix3(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements;return this.x=W[0]*Z+W[3]*Q+W[6]*$,this.y=W[1]*Z+W[4]*Q+W[7]*$,this.z=W[2]*Z+W[5]*Q+W[8]*$,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements,Y=1/(W[3]*Z+W[7]*Q+W[11]*$+W[15]);return this.x=(W[0]*Z+W[4]*Q+W[8]*$+W[12])*Y,this.y=(W[1]*Z+W[5]*Q+W[9]*$+W[13])*Y,this.z=(W[2]*Z+W[6]*Q+W[10]*$+W[14])*Y,this}applyQuaternion(J){let Z=this.x,Q=this.y,$=this.z,W=J.x,Y=J.y,K=J.z,X=J.w,q=2*(Y*$-K*Q),H=2*(K*Z-W*$),G=2*(W*Q-Y*Z);return this.x=Z+X*q+Y*G-K*H,this.y=Q+X*H+K*q-W*G,this.z=$+X*G+W*H-Y*q,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements;return this.x=W[0]*Z+W[4]*Q+W[8]*$,this.y=W[1]*Z+W[5]*Q+W[9]*$,this.z=W[2]*Z+W[6]*Q+W[10]*$,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this.z=Math.max(J.z,Math.min(Z.z,this.z)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this.z=Math.max(J,Math.min(Z,this.z)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this.z=J.z+(Z.z-J.z)*Q,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Z){let{x:Q,y:$,z:W}=J,Y=Z.x,K=Z.y,X=Z.z;return this.x=$*X-W*K,this.y=W*Y-Q*X,this.z=Q*K-$*Y,this}projectOnVector(J){let Z=J.lengthSq();if(Z===0)return this.set(0,0,0);let Q=J.dot(this)/Z;return this.copy(J).multiplyScalar(Q)}projectOnPlane(J){return yJ.copy(this).projectOnVector(J),this.sub(yJ)}reflect(J){return this.sub(yJ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let Q=this.dot(J)/Z;return Math.acos(x8(Q,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,Q=this.y-J.y,$=this.z-J.z;return Z*Z+Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Z,Q){let $=Math.sin(Z)*J;return this.x=$*Math.sin(Q),this.y=Math.cos(Z)*J,this.z=$*Math.cos(Q),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Z,Q){return this.x=J*Math.sin(Z),this.y=Q,this.z=J*Math.cos(Z),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this}setFromMatrixScale(J){let Z=this.setFromMatrixColumn(J,0).length(),Q=this.setFromMatrixColumn(J,1).length(),$=this.setFromMatrixColumn(J,2).length();return this.x=Z,this.y=Q,this.z=$,this}setFromMatrixColumn(J,Z){return this.fromArray(J.elements,Z*4)}setFromMatrix3Column(J,Z){return this.fromArray(J.elements,Z*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Z=Math.random()*2-1,Q=Math.sqrt(1-Z*Z);return this.x=Q*Math.cos(J),this.y=Z,this.z=Q*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var yJ=new I,LQ=new P6;class Y6{constructor(J=new I(1/0,1/0,1/0),Z=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Z}set(J,Z){return this.min.copy(J),this.max.copy(Z),this}setFromArray(J){this.makeEmpty();for(let Z=0,Q=J.length;Z<Q;Z+=3)this.expandByPoint(O5.fromArray(J,Z));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Z=0,Q=J.count;Z<Q;Z++)this.expandByPoint(O5.fromBufferAttribute(J,Z));return this}setFromPoints(J){this.makeEmpty();for(let Z=0,Q=J.length;Z<Q;Z++)this.expandByPoint(J[Z]);return this}setFromCenterAndSize(J,Z){let Q=O5.copy(Z).multiplyScalar(0.5);return this.min.copy(J).sub(Q),this.max.copy(J).add(Q),this}setFromObject(J,Z=!1){return this.makeEmpty(),this.expandByObject(J,Z)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Z=!1){J.updateWorldMatrix(!1,!1);let Q=J.geometry;if(Q!==void 0){let W=Q.getAttribute("position");if(Z===!0&&W!==void 0&&J.isInstancedMesh!==!0)for(let Y=0,K=W.count;Y<K;Y++){if(J.isMesh===!0)J.getVertexPosition(Y,O5);else O5.fromBufferAttribute(W,Y);O5.applyMatrix4(J.matrixWorld),this.expandByPoint(O5)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();D7.copy(J.boundingBox)}else{if(Q.boundingBox===null)Q.computeBoundingBox();D7.copy(Q.boundingBox)}D7.applyMatrix4(J.matrixWorld),this.union(D7)}}let $=J.children;for(let W=0,Y=$.length;W<Y;W++)this.expandByObject($[W],Z);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Z){return Z.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,O5),O5.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Z,Q;if(J.normal.x>0)Z=J.normal.x*this.min.x,Q=J.normal.x*this.max.x;else Z=J.normal.x*this.max.x,Q=J.normal.x*this.min.x;if(J.normal.y>0)Z+=J.normal.y*this.min.y,Q+=J.normal.y*this.max.y;else Z+=J.normal.y*this.max.y,Q+=J.normal.y*this.min.y;if(J.normal.z>0)Z+=J.normal.z*this.min.z,Q+=J.normal.z*this.max.z;else Z+=J.normal.z*this.max.z,Q+=J.normal.z*this.min.z;return Z<=-J.constant&&Q>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(B9),E7.subVectors(this.max,B9),g6.subVectors(J.a,B9),u6.subVectors(J.b,B9),m6.subVectors(J.c,B9),r5.subVectors(u6,g6),t5.subVectors(m6,u6),E6.subVectors(g6,m6);let Z=[0,-r5.z,r5.y,0,-t5.z,t5.y,0,-E6.z,E6.y,r5.z,0,-r5.x,t5.z,0,-t5.x,E6.z,0,-E6.x,-r5.y,r5.x,0,-t5.y,t5.x,0,-E6.y,E6.x,0];if(!fJ(Z,g6,u6,m6,E7))return!1;if(Z=[1,0,0,0,1,0,0,0,1],!fJ(Z,g6,u6,m6,E7))return!1;return N7.crossVectors(r5,t5),Z=[N7.x,N7.y,N7.z],fJ(Z,g6,u6,m6,E7)}clampPoint(J,Z){return Z.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,O5).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(O5).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return x5[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),x5[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),x5[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),x5[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),x5[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),x5[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),x5[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),x5[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(x5),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var x5=[new I,new I,new I,new I,new I,new I,new I,new I],O5=new I,D7=new Y6,g6=new I,u6=new I,m6=new I,r5=new I,t5=new I,E6=new I,B9=new I,E7=new I,N7=new I,N6=new I;function fJ(J,Z,Q,$,W){for(let Y=0,K=J.length-3;Y<=K;Y+=3){N6.fromArray(J,Y);let X=W.x*Math.abs(N6.x)+W.y*Math.abs(N6.y)+W.z*Math.abs(N6.z),q=Z.dot(N6),H=Q.dot(N6),G=$.dot(N6);if(Math.max(-Math.max(q,H,G),Math.min(q,H,G))>X)return!1}return!0}var j4=new Y6,_9=new I,xJ=new I;class K6{constructor(J=new I,Z=-1){this.isSphere=!0,this.center=J,this.radius=Z}set(J,Z){return this.center.copy(J),this.radius=Z,this}setFromPoints(J,Z){let Q=this.center;if(Z!==void 0)Q.copy(Z);else j4.setFromPoints(J).getCenter(Q);let $=0;for(let W=0,Y=J.length;W<Y;W++)$=Math.max($,Q.distanceToSquared(J[W]));return this.radius=Math.sqrt($),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Z=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Z*Z}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Z){let Q=this.center.distanceToSquared(J);if(Z.copy(J),Q>this.radius*this.radius)Z.sub(this.center).normalize(),Z.multiplyScalar(this.radius).add(this.center);return Z}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;_9.subVectors(J,this.center);let Z=_9.lengthSq();if(Z>this.radius*this.radius){let Q=Math.sqrt(Z),$=(Q-this.radius)*0.5;this.center.addScaledVector(_9,$/Q),this.radius+=$}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else xJ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(_9.copy(J.center).add(xJ)),this.expandByPoint(_9.copy(J.center).sub(xJ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var h5=new I,hJ=new I,O7=new I,e5=new I,bJ=new I,R7=new I,pJ=new I;class c9{constructor(J=new I,Z=new I(0,0,-1)){this.origin=J,this.direction=Z}set(J,Z){return this.origin.copy(J),this.direction.copy(Z),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Z){return Z.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,h5)),this}closestPointToPoint(J,Z){Z.subVectors(J,this.origin);let Q=Z.dot(this.direction);if(Q<0)return Z.copy(this.origin);return Z.copy(this.origin).addScaledVector(this.direction,Q)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Z=h5.subVectors(J,this.origin).dot(this.direction);if(Z<0)return this.origin.distanceToSquared(J);return h5.copy(this.origin).addScaledVector(this.direction,Z),h5.distanceToSquared(J)}distanceSqToSegment(J,Z,Q,$){hJ.copy(J).add(Z).multiplyScalar(0.5),O7.copy(Z).sub(J).normalize(),e5.copy(this.origin).sub(hJ);let W=J.distanceTo(Z)*0.5,Y=-this.direction.dot(O7),K=e5.dot(this.direction),X=-e5.dot(O7),q=e5.lengthSq(),H=Math.abs(1-Y*Y),G,V,U,D;if(H>0)if(G=Y*X-K,V=Y*K-X,D=W*H,G>=0)if(V>=-D)if(V<=D){let N=1/H;G*=N,V*=N,U=G*(G+Y*V+2*K)+V*(Y*G+V+2*X)+q}else V=W,G=Math.max(0,-(Y*V+K)),U=-G*G+V*(V+2*X)+q;else V=-W,G=Math.max(0,-(Y*V+K)),U=-G*G+V*(V+2*X)+q;else if(V<=-D)G=Math.max(0,-(-Y*W+K)),V=G>0?-W:Math.min(Math.max(-W,-X),W),U=-G*G+V*(V+2*X)+q;else if(V<=D)G=0,V=Math.min(Math.max(-W,-X),W),U=V*(V+2*X)+q;else G=Math.max(0,-(Y*W+K)),V=G>0?W:Math.min(Math.max(-W,-X),W),U=-G*G+V*(V+2*X)+q;else V=Y>0?-W:W,G=Math.max(0,-(Y*V+K)),U=-G*G+V*(V+2*X)+q;if(Q)Q.copy(this.origin).addScaledVector(this.direction,G);if($)$.copy(hJ).addScaledVector(O7,V);return U}intersectSphere(J,Z){h5.subVectors(J.center,this.origin);let Q=h5.dot(this.direction),$=h5.dot(h5)-Q*Q,W=J.radius*J.radius;if($>W)return null;let Y=Math.sqrt(W-$),K=Q-Y,X=Q+Y;if(X<0)return null;if(K<0)return this.at(X,Z);return this.at(K,Z)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Z=J.normal.dot(this.direction);if(Z===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Q=-(this.origin.dot(J.normal)+J.constant)/Z;return Q>=0?Q:null}intersectPlane(J,Z){let Q=this.distanceToPlane(J);if(Q===null)return null;return this.at(Q,Z)}intersectsPlane(J){let Z=J.distanceToPoint(this.origin);if(Z===0)return!0;if(J.normal.dot(this.direction)*Z<0)return!0;return!1}intersectBox(J,Z){let Q,$,W,Y,K,X,q=1/this.direction.x,H=1/this.direction.y,G=1/this.direction.z,V=this.origin;if(q>=0)Q=(J.min.x-V.x)*q,$=(J.max.x-V.x)*q;else Q=(J.max.x-V.x)*q,$=(J.min.x-V.x)*q;if(H>=0)W=(J.min.y-V.y)*H,Y=(J.max.y-V.y)*H;else W=(J.max.y-V.y)*H,Y=(J.min.y-V.y)*H;if(Q>Y||W>$)return null;if(W>Q||isNaN(Q))Q=W;if(Y<$||isNaN($))$=Y;if(G>=0)K=(J.min.z-V.z)*G,X=(J.max.z-V.z)*G;else K=(J.max.z-V.z)*G,X=(J.min.z-V.z)*G;if(Q>X||K>$)return null;if(K>Q||Q!==Q)Q=K;if(X<$||$!==$)$=X;if($<0)return null;return this.at(Q>=0?Q:$,Z)}intersectsBox(J){return this.intersectBox(J,h5)!==null}intersectTriangle(J,Z,Q,$,W){bJ.subVectors(Z,J),R7.subVectors(Q,J),pJ.crossVectors(bJ,R7);let Y=this.direction.dot(pJ),K;if(Y>0){if($)return null;K=1}else if(Y<0)K=-1,Y=-Y;else return null;e5.subVectors(this.origin,J);let X=K*this.direction.dot(R7.crossVectors(e5,R7));if(X<0)return null;let q=K*this.direction.dot(bJ.cross(e5));if(q<0)return null;if(X+q>Y)return null;let H=-K*e5.dot(pJ);if(H<0)return null;return this.at(H/Y,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Y8{constructor(J,Z,Q,$,W,Y,K,X,q,H,G,V,U,D,N,R){if(Y8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Z,Q,$,W,Y,K,X,q,H,G,V,U,D,N,R)}set(J,Z,Q,$,W,Y,K,X,q,H,G,V,U,D,N,R){let E=this.elements;return E[0]=J,E[4]=Z,E[8]=Q,E[12]=$,E[1]=W,E[5]=Y,E[9]=K,E[13]=X,E[2]=q,E[6]=H,E[10]=G,E[14]=V,E[3]=U,E[7]=D,E[11]=N,E[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Y8().fromArray(this.elements)}copy(J){let Z=this.elements,Q=J.elements;return Z[0]=Q[0],Z[1]=Q[1],Z[2]=Q[2],Z[3]=Q[3],Z[4]=Q[4],Z[5]=Q[5],Z[6]=Q[6],Z[7]=Q[7],Z[8]=Q[8],Z[9]=Q[9],Z[10]=Q[10],Z[11]=Q[11],Z[12]=Q[12],Z[13]=Q[13],Z[14]=Q[14],Z[15]=Q[15],this}copyPosition(J){let Z=this.elements,Q=J.elements;return Z[12]=Q[12],Z[13]=Q[13],Z[14]=Q[14],this}setFromMatrix3(J){let Z=J.elements;return this.set(Z[0],Z[3],Z[6],0,Z[1],Z[4],Z[7],0,Z[2],Z[5],Z[8],0,0,0,0,1),this}extractBasis(J,Z,Q){return J.setFromMatrixColumn(this,0),Z.setFromMatrixColumn(this,1),Q.setFromMatrixColumn(this,2),this}makeBasis(J,Z,Q){return this.set(J.x,Z.x,Q.x,0,J.y,Z.y,Q.y,0,J.z,Z.z,Q.z,0,0,0,0,1),this}extractRotation(J){let Z=this.elements,Q=J.elements,$=1/l6.setFromMatrixColumn(J,0).length(),W=1/l6.setFromMatrixColumn(J,1).length(),Y=1/l6.setFromMatrixColumn(J,2).length();return Z[0]=Q[0]*$,Z[1]=Q[1]*$,Z[2]=Q[2]*$,Z[3]=0,Z[4]=Q[4]*W,Z[5]=Q[5]*W,Z[6]=Q[6]*W,Z[7]=0,Z[8]=Q[8]*Y,Z[9]=Q[9]*Y,Z[10]=Q[10]*Y,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromEuler(J){let Z=this.elements,Q=J.x,$=J.y,W=J.z,Y=Math.cos(Q),K=Math.sin(Q),X=Math.cos($),q=Math.sin($),H=Math.cos(W),G=Math.sin(W);if(J.order==="XYZ"){let V=Y*H,U=Y*G,D=K*H,N=K*G;Z[0]=X*H,Z[4]=-X*G,Z[8]=q,Z[1]=U+D*q,Z[5]=V-N*q,Z[9]=-K*X,Z[2]=N-V*q,Z[6]=D+U*q,Z[10]=Y*X}else if(J.order==="YXZ"){let V=X*H,U=X*G,D=q*H,N=q*G;Z[0]=V+N*K,Z[4]=D*K-U,Z[8]=Y*q,Z[1]=Y*G,Z[5]=Y*H,Z[9]=-K,Z[2]=U*K-D,Z[6]=N+V*K,Z[10]=Y*X}else if(J.order==="ZXY"){let V=X*H,U=X*G,D=q*H,N=q*G;Z[0]=V-N*K,Z[4]=-Y*G,Z[8]=D+U*K,Z[1]=U+D*K,Z[5]=Y*H,Z[9]=N-V*K,Z[2]=-Y*q,Z[6]=K,Z[10]=Y*X}else if(J.order==="ZYX"){let V=Y*H,U=Y*G,D=K*H,N=K*G;Z[0]=X*H,Z[4]=D*q-U,Z[8]=V*q+N,Z[1]=X*G,Z[5]=N*q+V,Z[9]=U*q-D,Z[2]=-q,Z[6]=K*X,Z[10]=Y*X}else if(J.order==="YZX"){let V=Y*X,U=Y*q,D=K*X,N=K*q;Z[0]=X*H,Z[4]=N-V*G,Z[8]=D*G+U,Z[1]=G,Z[5]=Y*H,Z[9]=-K*H,Z[2]=-q*H,Z[6]=U*G+D,Z[10]=V-N*G}else if(J.order==="XZY"){let V=Y*X,U=Y*q,D=K*X,N=K*q;Z[0]=X*H,Z[4]=-G,Z[8]=q*H,Z[1]=V*G+N,Z[5]=Y*H,Z[9]=U*G-D,Z[2]=D*G-U,Z[6]=K*H,Z[10]=N*G+V}return Z[3]=0,Z[7]=0,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromQuaternion(J){return this.compose(y4,J,f4)}lookAt(J,Z,Q){let $=this.elements;if(J5.subVectors(J,Z),J5.lengthSq()===0)J5.z=1;if(J5.normalize(),J6.crossVectors(Q,J5),J6.lengthSq()===0){if(Math.abs(Q.z)===1)J5.x+=0.0001;else J5.z+=0.0001;J5.normalize(),J6.crossVectors(Q,J5)}return J6.normalize(),M7.crossVectors(J5,J6),$[0]=J6.x,$[4]=M7.x,$[8]=J5.x,$[1]=J6.y,$[5]=M7.y,$[9]=J5.y,$[2]=J6.z,$[6]=M7.z,$[10]=J5.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let Q=J.elements,$=Z.elements,W=this.elements,Y=Q[0],K=Q[4],X=Q[8],q=Q[12],H=Q[1],G=Q[5],V=Q[9],U=Q[13],D=Q[2],N=Q[6],R=Q[10],E=Q[14],F=Q[3],z=Q[7],O=Q[11],_=Q[15],k=$[0],P=$[4],L=$[8],S=$[12],B=$[1],C=$[5],j=$[9],x=$[13],g=$[2],m=$[6],a=$[10],d=$[14],t=$[3],n=$[7],D0=$[11],N0=$[15];return W[0]=Y*k+K*B+X*g+q*t,W[4]=Y*P+K*C+X*m+q*n,W[8]=Y*L+K*j+X*a+q*D0,W[12]=Y*S+K*x+X*d+q*N0,W[1]=H*k+G*B+V*g+U*t,W[5]=H*P+G*C+V*m+U*n,W[9]=H*L+G*j+V*a+U*D0,W[13]=H*S+G*x+V*d+U*N0,W[2]=D*k+N*B+R*g+E*t,W[6]=D*P+N*C+R*m+E*n,W[10]=D*L+N*j+R*a+E*D0,W[14]=D*S+N*x+R*d+E*N0,W[3]=F*k+z*B+O*g+_*t,W[7]=F*P+z*C+O*m+_*n,W[11]=F*L+z*j+O*a+_*D0,W[15]=F*S+z*x+O*d+_*N0,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[4]*=J,Z[8]*=J,Z[12]*=J,Z[1]*=J,Z[5]*=J,Z[9]*=J,Z[13]*=J,Z[2]*=J,Z[6]*=J,Z[10]*=J,Z[14]*=J,Z[3]*=J,Z[7]*=J,Z[11]*=J,Z[15]*=J,this}determinant(){let J=this.elements,Z=J[0],Q=J[4],$=J[8],W=J[12],Y=J[1],K=J[5],X=J[9],q=J[13],H=J[2],G=J[6],V=J[10],U=J[14],D=J[3],N=J[7],R=J[11],E=J[15];return D*(+W*X*G-$*q*G-W*K*V+Q*q*V+$*K*U-Q*X*U)+N*(+Z*X*U-Z*q*V+W*Y*V-$*Y*U+$*q*H-W*X*H)+R*(+Z*q*G-Z*K*U-W*Y*G+Q*Y*U+W*K*H-Q*q*H)+E*(-$*K*H-Z*X*G+Z*K*V+$*Y*G-Q*Y*V+Q*X*H)}transpose(){let J=this.elements,Z;return Z=J[1],J[1]=J[4],J[4]=Z,Z=J[2],J[2]=J[8],J[8]=Z,Z=J[6],J[6]=J[9],J[9]=Z,Z=J[3],J[3]=J[12],J[12]=Z,Z=J[7],J[7]=J[13],J[13]=Z,Z=J[11],J[11]=J[14],J[14]=Z,this}setPosition(J,Z,Q){let $=this.elements;if(J.isVector3)$[12]=J.x,$[13]=J.y,$[14]=J.z;else $[12]=J,$[13]=Z,$[14]=Q;return this}invert(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],K=J[5],X=J[6],q=J[7],H=J[8],G=J[9],V=J[10],U=J[11],D=J[12],N=J[13],R=J[14],E=J[15],F=G*R*q-N*V*q+N*X*U-K*R*U-G*X*E+K*V*E,z=D*V*q-H*R*q-D*X*U+Y*R*U+H*X*E-Y*V*E,O=H*N*q-D*G*q+D*K*U-Y*N*U-H*K*E+Y*G*E,_=D*G*X-H*N*X-D*K*V+Y*N*V+H*K*R-Y*G*R,k=Z*F+Q*z+$*O+W*_;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/k;return J[0]=F*P,J[1]=(N*V*W-G*R*W-N*$*U+Q*R*U+G*$*E-Q*V*E)*P,J[2]=(K*R*W-N*X*W+N*$*q-Q*R*q-K*$*E+Q*X*E)*P,J[3]=(G*X*W-K*V*W-G*$*q+Q*V*q+K*$*U-Q*X*U)*P,J[4]=z*P,J[5]=(H*R*W-D*V*W+D*$*U-Z*R*U-H*$*E+Z*V*E)*P,J[6]=(D*X*W-Y*R*W-D*$*q+Z*R*q+Y*$*E-Z*X*E)*P,J[7]=(Y*V*W-H*X*W+H*$*q-Z*V*q-Y*$*U+Z*X*U)*P,J[8]=O*P,J[9]=(D*G*W-H*N*W-D*Q*U+Z*N*U+H*Q*E-Z*G*E)*P,J[10]=(Y*N*W-D*K*W+D*Q*q-Z*N*q-Y*Q*E+Z*K*E)*P,J[11]=(H*K*W-Y*G*W-H*Q*q+Z*G*q+Y*Q*U-Z*K*U)*P,J[12]=_*P,J[13]=(H*N*$-D*G*$+D*Q*V-Z*N*V-H*Q*R+Z*G*R)*P,J[14]=(D*K*$-Y*N*$-D*Q*X+Z*N*X+Y*Q*R-Z*K*R)*P,J[15]=(Y*G*$-H*K*$+H*Q*X-Z*G*X-Y*Q*V+Z*K*V)*P,this}scale(J){let Z=this.elements,Q=J.x,$=J.y,W=J.z;return Z[0]*=Q,Z[4]*=$,Z[8]*=W,Z[1]*=Q,Z[5]*=$,Z[9]*=W,Z[2]*=Q,Z[6]*=$,Z[10]*=W,Z[3]*=Q,Z[7]*=$,Z[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Z=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Q=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],$=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Z,Q,$))}makeTranslation(J,Z,Q){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Z,0,0,1,Q,0,0,0,1);return this}makeRotationX(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(1,0,0,0,0,Z,-Q,0,0,Q,Z,0,0,0,0,1),this}makeRotationY(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,0,Q,0,0,1,0,0,-Q,0,Z,0,0,0,0,1),this}makeRotationZ(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,-Q,0,0,Q,Z,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Z){let Q=Math.cos(Z),$=Math.sin(Z),W=1-Q,Y=J.x,K=J.y,X=J.z,q=W*Y,H=W*K;return this.set(q*Y+Q,q*K-$*X,q*X+$*K,0,q*K+$*X,H*K+Q,H*X-$*Y,0,q*X-$*K,H*X+$*Y,W*X*X+Q,0,0,0,0,1),this}makeScale(J,Z,Q){return this.set(J,0,0,0,0,Z,0,0,0,0,Q,0,0,0,0,1),this}makeShear(J,Z,Q,$,W,Y){return this.set(1,Q,W,0,J,1,Y,0,Z,$,1,0,0,0,0,1),this}compose(J,Z,Q){let $=this.elements,W=Z._x,Y=Z._y,K=Z._z,X=Z._w,q=W+W,H=Y+Y,G=K+K,V=W*q,U=W*H,D=W*G,N=Y*H,R=Y*G,E=K*G,F=X*q,z=X*H,O=X*G,_=Q.x,k=Q.y,P=Q.z;return $[0]=(1-(N+E))*_,$[1]=(U+O)*_,$[2]=(D-z)*_,$[3]=0,$[4]=(U-O)*k,$[5]=(1-(V+E))*k,$[6]=(R+F)*k,$[7]=0,$[8]=(D+z)*P,$[9]=(R-F)*P,$[10]=(1-(V+N))*P,$[11]=0,$[12]=J.x,$[13]=J.y,$[14]=J.z,$[15]=1,this}decompose(J,Z,Q){let $=this.elements,W=l6.set($[0],$[1],$[2]).length(),Y=l6.set($[4],$[5],$[6]).length(),K=l6.set($[8],$[9],$[10]).length();if(this.determinant()<0)W=-W;J.x=$[12],J.y=$[13],J.z=$[14],R5.copy(this);let q=1/W,H=1/Y,G=1/K;return R5.elements[0]*=q,R5.elements[1]*=q,R5.elements[2]*=q,R5.elements[4]*=H,R5.elements[5]*=H,R5.elements[6]*=H,R5.elements[8]*=G,R5.elements[9]*=G,R5.elements[10]*=G,Z.setFromRotationMatrix(R5),Q.x=W,Q.y=Y,Q.z=K,this}makePerspective(J,Z,Q,$,W,Y,K=2000){let X=this.elements,q=2*W/(Z-J),H=2*W/(Q-$),G=(Z+J)/(Z-J),V=(Q+$)/(Q-$),U,D;if(K===2000)U=-(Y+W)/(Y-W),D=-2*Y*W/(Y-W);else if(K===2001)U=-Y/(Y-W),D=-Y*W/(Y-W);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+K);return X[0]=q,X[4]=0,X[8]=G,X[12]=0,X[1]=0,X[5]=H,X[9]=V,X[13]=0,X[2]=0,X[6]=0,X[10]=U,X[14]=D,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Z,Q,$,W,Y,K=2000){let X=this.elements,q=1/(Z-J),H=1/(Q-$),G=1/(Y-W),V=(Z+J)*q,U=(Q+$)*H,D,N;if(K===2000)D=(Y+W)*G,N=-2*G;else if(K===2001)D=W*G,N=-1*G;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+K);return X[0]=2*q,X[4]=0,X[8]=0,X[12]=-V,X[1]=0,X[5]=2*H,X[9]=0,X[13]=-U,X[2]=0,X[6]=0,X[10]=N,X[14]=-D,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Z=this.elements,Q=J.elements;for(let $=0;$<16;$++)if(Z[$]!==Q[$])return!1;return!0}fromArray(J,Z=0){for(let Q=0;Q<16;Q++)this.elements[Q]=J[Q+Z];return this}toArray(J=[],Z=0){let Q=this.elements;return J[Z]=Q[0],J[Z+1]=Q[1],J[Z+2]=Q[2],J[Z+3]=Q[3],J[Z+4]=Q[4],J[Z+5]=Q[5],J[Z+6]=Q[6],J[Z+7]=Q[7],J[Z+8]=Q[8],J[Z+9]=Q[9],J[Z+10]=Q[10],J[Z+11]=Q[11],J[Z+12]=Q[12],J[Z+13]=Q[13],J[Z+14]=Q[14],J[Z+15]=Q[15],J}}var l6=new I,R5=new Y8,y4=new I(0,0,0),f4=new I(1,1,1),J6=new I,M7=new I,J5=new I,CQ=new Y8,PQ=new P6;class S5{constructor(J=0,Z=0,Q=0,$=S5.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Z,this._z=Q,this._order=$}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Z,Q,$=this._order){return this._x=J,this._y=Z,this._z=Q,this._order=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Z=this._order,Q=!0){let $=J.elements,W=$[0],Y=$[4],K=$[8],X=$[1],q=$[5],H=$[9],G=$[2],V=$[6],U=$[10];switch(Z){case"XYZ":if(this._y=Math.asin(x8(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(-H,U),this._z=Math.atan2(-Y,W);else this._x=Math.atan2(V,q),this._z=0;break;case"YXZ":if(this._x=Math.asin(-x8(H,-1,1)),Math.abs(H)<0.9999999)this._y=Math.atan2(K,U),this._z=Math.atan2(X,q);else this._y=Math.atan2(-G,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(x8(V,-1,1)),Math.abs(V)<0.9999999)this._y=Math.atan2(-G,U),this._z=Math.atan2(-Y,q);else this._y=0,this._z=Math.atan2(X,W);break;case"ZYX":if(this._y=Math.asin(-x8(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(V,U),this._z=Math.atan2(X,W);else this._x=0,this._z=Math.atan2(-Y,q);break;case"YZX":if(this._z=Math.asin(x8(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-H,q),this._y=Math.atan2(-G,W);else this._x=0,this._y=Math.atan2(K,U);break;case"XZY":if(this._z=Math.asin(-x8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(V,q),this._y=Math.atan2(K,W);else this._x=Math.atan2(-H,U),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Z)}if(this._order=Z,Q===!0)this._onChangeCallback();return this}setFromQuaternion(J,Z,Q){return CQ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(CQ,Z,Q)}setFromVector3(J,Z=this._order){return this.set(J.x,J.y,J.z,Z)}reorder(J){return PQ.setFromEuler(this),this.setFromQuaternion(PQ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}S5.DEFAULT_ORDER="XYZ";class WJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var x4=0,AQ=new I,d6=new P6,b5=new Y8,z7=new I,L9=new I,h4=new I,b4=new P6,kQ=new I(1,0,0),IQ=new I(0,1,0),wQ=new I(0,0,1),TQ={type:"added"},p4={type:"removed"},c6={type:"childadded",child:null},gJ={type:"childremoved",child:null};class z8 extends C6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:x4++}),this.uuid=T5(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=z8.DEFAULT_UP.clone();let J=new I,Z=new S5,Q=new P6,$=new I(1,1,1);function W(){Q.setFromEuler(Z,!1)}function Y(){Z.setFromQuaternion(Q,void 0,!1)}Z._onChange(W),Q._onChange(Y),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Z},quaternion:{configurable:!0,enumerable:!0,value:Q},scale:{configurable:!0,enumerable:!0,value:$},modelViewMatrix:{value:new Y8},normalMatrix:{value:new t0}}),this.matrix=new Y8,this.matrixWorld=new Y8,this.matrixAutoUpdate=z8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=z8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new WJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Z){this.quaternion.setFromAxisAngle(J,Z)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Z){return d6.setFromAxisAngle(J,Z),this.quaternion.multiply(d6),this}rotateOnWorldAxis(J,Z){return d6.setFromAxisAngle(J,Z),this.quaternion.premultiply(d6),this}rotateX(J){return this.rotateOnAxis(kQ,J)}rotateY(J){return this.rotateOnAxis(IQ,J)}rotateZ(J){return this.rotateOnAxis(wQ,J)}translateOnAxis(J,Z){return AQ.copy(J).applyQuaternion(this.quaternion),this.position.add(AQ.multiplyScalar(Z)),this}translateX(J){return this.translateOnAxis(kQ,J)}translateY(J){return this.translateOnAxis(IQ,J)}translateZ(J){return this.translateOnAxis(wQ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(b5.copy(this.matrixWorld).invert())}lookAt(J,Z,Q){if(J.isVector3)z7.copy(J);else z7.set(J,Z,Q);let $=this.parent;if(this.updateWorldMatrix(!0,!1),L9.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)b5.lookAt(L9,z7,this.up);else b5.lookAt(z7,L9,this.up);if(this.quaternion.setFromRotationMatrix(b5),$)b5.extractRotation($.matrixWorld),d6.setFromRotationMatrix(b5),this.quaternion.premultiply(d6.invert())}add(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.add(arguments[Z]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(TQ),c6.child=J,this.dispatchEvent(c6),c6.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.remove(arguments[Q]);return this}let Z=this.children.indexOf(J);if(Z!==-1)J.parent=null,this.children.splice(Z,1),J.dispatchEvent(p4),gJ.child=J,this.dispatchEvent(gJ),gJ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),b5.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),b5.multiply(J.parent.matrixWorld);return J.applyMatrix4(b5),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(TQ),c6.child=J,this.dispatchEvent(c6),c6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Z){if(this[J]===Z)return this;for(let Q=0,$=this.children.length;Q<$;Q++){let Y=this.children[Q].getObjectByProperty(J,Z);if(Y!==void 0)return Y}return}getObjectsByProperty(J,Z,Q=[]){if(this[J]===Z)Q.push(this);let $=this.children;for(let W=0,Y=$.length;W<Y;W++)$[W].getObjectsByProperty(J,Z,Q);return Q}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(L9,J,h4),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(L9,b4,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Z=this.matrixWorld.elements;return J.set(Z[8],Z[9],Z[10]).normalize()}raycast(){}traverse(J){J(this);let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].traverseVisible(J)}traverseAncestors(J){let Z=this.parent;if(Z!==null)J(Z),Z.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].updateMatrixWorld(J)}updateWorldMatrix(J,Z){let Q=this.parent;if(J===!0&&Q!==null)Q.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Z===!0){let $=this.children;for(let W=0,Y=$.length;W<Y;W++)$[W].updateWorldMatrix(!1,!0)}}toJSON(J){let Z=J===void 0||typeof J==="string",Q={};if(Z)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Q.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let $={};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.castShadow===!0)$.castShadow=!0;if(this.receiveShadow===!0)$.receiveShadow=!0;if(this.visible===!1)$.visible=!1;if(this.frustumCulled===!1)$.frustumCulled=!1;if(this.renderOrder!==0)$.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)$.userData=this.userData;if($.layers=this.layers.mask,$.matrix=this.matrix.toArray(),$.up=this.up.toArray(),this.matrixAutoUpdate===!1)$.matrixAutoUpdate=!1;if(this.isInstancedMesh){if($.type="InstancedMesh",$.count=this.count,$.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)$.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if($.type="BatchedMesh",$.perObjectFrustumCulled=this.perObjectFrustumCulled,$.sortObjects=this.sortObjects,$.drawRanges=this._drawRanges,$.reservedRanges=this._reservedRanges,$.visibility=this._visibility,$.active=this._active,$.bounds=this._bounds.map((K)=>({boxInitialized:K.boxInitialized,boxMin:K.box.min.toArray(),boxMax:K.box.max.toArray(),sphereInitialized:K.sphereInitialized,sphereRadius:K.sphere.radius,sphereCenter:K.sphere.center.toArray()})),$.maxInstanceCount=this._maxInstanceCount,$.maxVertexCount=this._maxVertexCount,$.maxIndexCount=this._maxIndexCount,$.geometryInitialized=this._geometryInitialized,$.geometryCount=this._geometryCount,$.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)$.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)$.boundingSphere={center:$.boundingSphere.center.toArray(),radius:$.boundingSphere.radius};if(this.boundingBox!==null)$.boundingBox={min:$.boundingBox.min.toArray(),max:$.boundingBox.max.toArray()}}function W(K,X){if(K[X.uuid]===void 0)K[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)$.background=this.background.toJSON();else if(this.background.isTexture)$.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)$.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){$.geometry=W(J.geometries,this.geometry);let K=this.geometry.parameters;if(K!==void 0&&K.shapes!==void 0){let X=K.shapes;if(Array.isArray(X))for(let q=0,H=X.length;q<H;q++){let G=X[q];W(J.shapes,G)}else W(J.shapes,X)}}if(this.isSkinnedMesh){if($.bindMode=this.bindMode,$.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),$.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let K=[];for(let X=0,q=this.material.length;X<q;X++)K.push(W(J.materials,this.material[X]));$.material=K}else $.material=W(J.materials,this.material);if(this.children.length>0){$.children=[];for(let K=0;K<this.children.length;K++)$.children.push(this.children[K].toJSON(J).object)}if(this.animations.length>0){$.animations=[];for(let K=0;K<this.animations.length;K++){let X=this.animations[K];$.animations.push(W(J.animations,X))}}if(Z){let K=Y(J.geometries),X=Y(J.materials),q=Y(J.textures),H=Y(J.images),G=Y(J.shapes),V=Y(J.skeletons),U=Y(J.animations),D=Y(J.nodes);if(K.length>0)Q.geometries=K;if(X.length>0)Q.materials=X;if(q.length>0)Q.textures=q;if(H.length>0)Q.images=H;if(G.length>0)Q.shapes=G;if(V.length>0)Q.skeletons=V;if(U.length>0)Q.animations=U;if(D.length>0)Q.nodes=D}return Q.object=$,Q;function Y(K){let X=[];for(let q in K){let H=K[q];delete H.metadata,X.push(H)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Z=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Z===!0)for(let Q=0;Q<J.children.length;Q++){let $=J.children[Q];this.add($.clone())}return this}}z8.DEFAULT_UP=new I(0,1,0);z8.DEFAULT_MATRIX_AUTO_UPDATE=!0;z8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var M5=new I,p5=new I,uJ=new I,g5=new I,n6=new I,s6=new I,SQ=new I,mJ=new I,lJ=new I,dJ=new I,cJ=new F8,nJ=new F8,sJ=new F8;class G5{constructor(J=new I,Z=new I,Q=new I){this.a=J,this.b=Z,this.c=Q}static getNormal(J,Z,Q,$){$.subVectors(Q,Z),M5.subVectors(J,Z),$.cross(M5);let W=$.lengthSq();if(W>0)return $.multiplyScalar(1/Math.sqrt(W));return $.set(0,0,0)}static getBarycoord(J,Z,Q,$,W){M5.subVectors($,Z),p5.subVectors(Q,Z),uJ.subVectors(J,Z);let Y=M5.dot(M5),K=M5.dot(p5),X=M5.dot(uJ),q=p5.dot(p5),H=p5.dot(uJ),G=Y*q-K*K;if(G===0)return W.set(0,0,0),null;let V=1/G,U=(q*X-K*H)*V,D=(Y*H-K*X)*V;return W.set(1-U-D,D,U)}static containsPoint(J,Z,Q,$){if(this.getBarycoord(J,Z,Q,$,g5)===null)return!1;return g5.x>=0&&g5.y>=0&&g5.x+g5.y<=1}static getInterpolation(J,Z,Q,$,W,Y,K,X){if(this.getBarycoord(J,Z,Q,$,g5)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(W,g5.x),X.addScaledVector(Y,g5.y),X.addScaledVector(K,g5.z),X}static getInterpolatedAttribute(J,Z,Q,$,W,Y){return cJ.setScalar(0),nJ.setScalar(0),sJ.setScalar(0),cJ.fromBufferAttribute(J,Z),nJ.fromBufferAttribute(J,Q),sJ.fromBufferAttribute(J,$),Y.setScalar(0),Y.addScaledVector(cJ,W.x),Y.addScaledVector(nJ,W.y),Y.addScaledVector(sJ,W.z),Y}static isFrontFacing(J,Z,Q,$){return M5.subVectors(Q,Z),p5.subVectors(J,Z),M5.cross(p5).dot($)<0?!0:!1}set(J,Z,Q){return this.a.copy(J),this.b.copy(Z),this.c.copy(Q),this}setFromPointsAndIndices(J,Z,Q,$){return this.a.copy(J[Z]),this.b.copy(J[Q]),this.c.copy(J[$]),this}setFromAttributeAndIndices(J,Z,Q,$){return this.a.fromBufferAttribute(J,Z),this.b.fromBufferAttribute(J,Q),this.c.fromBufferAttribute(J,$),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return M5.subVectors(this.c,this.b),p5.subVectors(this.a,this.b),M5.cross(p5).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return G5.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Z){return G5.getBarycoord(J,this.a,this.b,this.c,Z)}getInterpolation(J,Z,Q,$,W){return G5.getInterpolation(J,this.a,this.b,this.c,Z,Q,$,W)}containsPoint(J){return G5.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return G5.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Z){let Q=this.a,$=this.b,W=this.c,Y,K;n6.subVectors($,Q),s6.subVectors(W,Q),mJ.subVectors(J,Q);let X=n6.dot(mJ),q=s6.dot(mJ);if(X<=0&&q<=0)return Z.copy(Q);lJ.subVectors(J,$);let H=n6.dot(lJ),G=s6.dot(lJ);if(H>=0&&G<=H)return Z.copy($);let V=X*G-H*q;if(V<=0&&X>=0&&H<=0)return Y=X/(X-H),Z.copy(Q).addScaledVector(n6,Y);dJ.subVectors(J,W);let U=n6.dot(dJ),D=s6.dot(dJ);if(D>=0&&U<=D)return Z.copy(W);let N=U*q-X*D;if(N<=0&&q>=0&&D<=0)return K=q/(q-D),Z.copy(Q).addScaledVector(s6,K);let R=H*D-U*G;if(R<=0&&G-H>=0&&U-D>=0)return SQ.subVectors(W,$),K=(G-H)/(G-H+(U-D)),Z.copy($).addScaledVector(SQ,K);let E=1/(R+N+V);return Y=N*E,K=V*E,Z.copy(Q).addScaledVector(n6,Y).addScaledVector(s6,K)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var g$={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Z6={h:0,s:0,l:0},B7={h:0,s:0,l:0};function oJ(J,Z,Q){if(Q<0)Q+=1;if(Q>1)Q-=1;if(Q<0.16666666666666666)return J+(Z-J)*6*Q;if(Q<0.5)return Z;if(Q<0.6666666666666666)return J+(Z-J)*6*(0.6666666666666666-Q);return J}class _0{constructor(J,Z,Q){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Z,Q)}set(J,Z,Q){if(Z===void 0&&Q===void 0){let $=J;if($&&$.isColor)this.copy($);else if(typeof $==="number")this.setHex($);else if(typeof $==="string")this.setStyle($)}else this.setRGB(J,Z,Q);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Z="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,$8.toWorkingColorSpace(this,Z),this}setRGB(J,Z,Q,$=$8.workingColorSpace){return this.r=J,this.g=Z,this.b=Q,$8.toWorkingColorSpace(this,$),this}setHSL(J,Z,Q,$=$8.workingColorSpace){if(J=OZ(J,1),Z=x8(Z,0,1),Q=x8(Q,0,1),Z===0)this.r=this.g=this.b=Q;else{let W=Q<=0.5?Q*(1+Z):Q+Z-Q*Z,Y=2*Q-W;this.r=oJ(Y,W,J+0.3333333333333333),this.g=oJ(Y,W,J),this.b=oJ(Y,W,J-0.3333333333333333)}return $8.toWorkingColorSpace(this,$),this}setStyle(J,Z="srgb"){function Q(W){if(W===void 0)return;if(parseFloat(W)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let $;if($=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,Y=$[1],K=$[2];switch(Y){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Q(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Z);if(W=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Q(W[4]),this.setRGB(Math.min(100,parseInt(W[1],10))/100,Math.min(100,parseInt(W[2],10))/100,Math.min(100,parseInt(W[3],10))/100,Z);break;case"hsl":case"hsla":if(W=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Q(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Z);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if($=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=$[1],Y=W.length;if(Y===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Z);else if(Y===6)return this.setHex(parseInt(W,16),Z);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Z);return this}setColorName(J,Z="srgb"){let Q=g$[J.toLowerCase()];if(Q!==void 0)this.setHex(Q,Z);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=u5(J.r),this.g=u5(J.g),this.b=u5(J.b),this}copyLinearToSRGB(J){return this.r=Y9(J.r),this.g=Y9(J.g),this.b=Y9(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return $8.fromWorkingColorSpace(m8.copy(this),J),Math.round(x8(m8.r*255,0,255))*65536+Math.round(x8(m8.g*255,0,255))*256+Math.round(x8(m8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Z=$8.workingColorSpace){$8.fromWorkingColorSpace(m8.copy(this),Z);let{r:Q,g:$,b:W}=m8,Y=Math.max(Q,$,W),K=Math.min(Q,$,W),X,q,H=(K+Y)/2;if(K===Y)X=0,q=0;else{let G=Y-K;switch(q=H<=0.5?G/(Y+K):G/(2-Y-K),Y){case Q:X=($-W)/G+($<W?6:0);break;case $:X=(W-Q)/G+2;break;case W:X=(Q-$)/G+4;break}X/=6}return J.h=X,J.s=q,J.l=H,J}getRGB(J,Z=$8.workingColorSpace){return $8.fromWorkingColorSpace(m8.copy(this),Z),J.r=m8.r,J.g=m8.g,J.b=m8.b,J}getStyle(J="srgb"){$8.fromWorkingColorSpace(m8.copy(this),J);let{r:Z,g:Q,b:$}=m8;if(J!=="srgb")return`color(${J} ${Z.toFixed(3)} ${Q.toFixed(3)} ${$.toFixed(3)})`;return`rgb(${Math.round(Z*255)},${Math.round(Q*255)},${Math.round($*255)})`}offsetHSL(J,Z,Q){return this.getHSL(Z6),this.setHSL(Z6.h+J,Z6.s+Z,Z6.l+Q)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Z){return this.r=J.r+Z.r,this.g=J.g+Z.g,this.b=J.b+Z.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Z){return this.r+=(J.r-this.r)*Z,this.g+=(J.g-this.g)*Z,this.b+=(J.b-this.b)*Z,this}lerpColors(J,Z,Q){return this.r=J.r+(Z.r-J.r)*Q,this.g=J.g+(Z.g-J.g)*Q,this.b=J.b+(Z.b-J.b)*Q,this}lerpHSL(J,Z){this.getHSL(Z6),J.getHSL(B7);let Q=f9(Z6.h,B7.h,Z),$=f9(Z6.s,B7.s,Z),W=f9(Z6.l,B7.l,Z);return this.setHSL(Q,$,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Z=this.r,Q=this.g,$=this.b,W=J.elements;return this.r=W[0]*Z+W[3]*Q+W[6]*$,this.g=W[1]*Z+W[4]*Q+W[7]*$,this.b=W[2]*Z+W[5]*Q+W[8]*$,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Z=0){return this.r=J[Z],this.g=J[Z+1],this.b=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.r,J[Z+1]=this.g,J[Z+2]=this.b,J}fromBufferAttribute(J,Z){return this.r=J.getX(Z),this.g=J.getY(Z),this.b=J.getZ(Z),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var m8=new _0;_0.NAMES=g$;var g4=0;class l5 extends C6{static get type(){return"Material"}get type(){return this.constructor.type}set type(J){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:g4++}),this.uuid=T5(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Z in J){let Q=J[Z];if(Q===void 0){console.warn(`THREE.Material: parameter '${Z}' has value of undefined.`);continue}let $=this[Z];if($===void 0){console.warn(`THREE.Material: '${Z}' is not a property of THREE.${this.type}.`);continue}if($&&$.isColor)$.set(Q);else if($&&$.isVector3&&(Q&&Q.isVector3))$.copy(Q);else this[Z]=Q}}toJSON(J){let Z=J===void 0||typeof J==="string";if(Z)J={textures:{},images:{}};let Q={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(Q.uuid=this.uuid,Q.type=this.type,this.name!=="")Q.name=this.name;if(this.color&&this.color.isColor)Q.color=this.color.getHex();if(this.roughness!==void 0)Q.roughness=this.roughness;if(this.metalness!==void 0)Q.metalness=this.metalness;if(this.sheen!==void 0)Q.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Q.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Q.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Q.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Q.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Q.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Q.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Q.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Q.shininess=this.shininess;if(this.clearcoat!==void 0)Q.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Q.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Q.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Q.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Q.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Q.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)Q.dispersion=this.dispersion;if(this.iridescence!==void 0)Q.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Q.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Q.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Q.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Q.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Q.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Q.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Q.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Q.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Q.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Q.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Q.lightMap=this.lightMap.toJSON(J).uuid,Q.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Q.aoMap=this.aoMap.toJSON(J).uuid,Q.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Q.bumpMap=this.bumpMap.toJSON(J).uuid,Q.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Q.normalMap=this.normalMap.toJSON(J).uuid,Q.normalMapType=this.normalMapType,Q.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Q.displacementMap=this.displacementMap.toJSON(J).uuid,Q.displacementScale=this.displacementScale,Q.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Q.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Q.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Q.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Q.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Q.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Q.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Q.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Q.combine=this.combine}if(this.envMapRotation!==void 0)Q.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Q.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Q.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Q.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Q.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Q.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Q.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Q.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Q.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Q.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Q.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Q.size=this.size;if(this.shadowSide!==null)Q.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Q.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Q.blending=this.blending;if(this.side!==0)Q.side=this.side;if(this.vertexColors===!0)Q.vertexColors=!0;if(this.opacity<1)Q.opacity=this.opacity;if(this.transparent===!0)Q.transparent=!0;if(this.blendSrc!==204)Q.blendSrc=this.blendSrc;if(this.blendDst!==205)Q.blendDst=this.blendDst;if(this.blendEquation!==100)Q.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Q.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Q.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Q.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Q.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Q.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Q.depthFunc=this.depthFunc;if(this.depthTest===!1)Q.depthTest=this.depthTest;if(this.depthWrite===!1)Q.depthWrite=this.depthWrite;if(this.colorWrite===!1)Q.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Q.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Q.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Q.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Q.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Q.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Q.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Q.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Q.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Q.rotation=this.rotation;if(this.polygonOffset===!0)Q.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Q.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Q.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Q.linewidth=this.linewidth;if(this.dashSize!==void 0)Q.dashSize=this.dashSize;if(this.gapSize!==void 0)Q.gapSize=this.gapSize;if(this.scale!==void 0)Q.scale=this.scale;if(this.dithering===!0)Q.dithering=!0;if(this.alphaTest>0)Q.alphaTest=this.alphaTest;if(this.alphaHash===!0)Q.alphaHash=!0;if(this.alphaToCoverage===!0)Q.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Q.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Q.forceSinglePass=!0;if(this.wireframe===!0)Q.wireframe=!0;if(this.wireframeLinewidth>1)Q.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Q.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Q.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Q.flatShading=!0;if(this.visible===!1)Q.visible=!1;if(this.toneMapped===!1)Q.toneMapped=!1;if(this.fog===!1)Q.fog=!1;if(Object.keys(this.userData).length>0)Q.userData=this.userData;function $(W){let Y=[];for(let K in W){let X=W[K];delete X.metadata,Y.push(X)}return Y}if(Z){let W=$(J.textures),Y=$(J.images);if(W.length>0)Q.textures=W;if(Y.length>0)Q.images=Y}return Q}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Z=J.clippingPlanes,Q=null;if(Z!==null){let $=Z.length;Q=Array($);for(let W=0;W!==$;++W)Q[W]=Z[W].clone()}return this.clippingPlanes=Q,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class h8 extends l5{static get type(){return"MeshBasicMaterial"}constructor(J){super();this.isMeshBasicMaterial=!0,this.color=new _0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new S5,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var w8=new I,_7=new i;class B8{constructor(J,Z,Q=!1){if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Z,this.count=J!==void 0?J.length/Z:0,this.normalized=Q,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Z,Q){J*=this.itemSize,Q*=Z.itemSize;for(let $=0,W=this.itemSize;$<W;$++)this.array[J+$]=Z.array[Q+$];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Z=0,Q=this.count;Z<Q;Z++)_7.fromBufferAttribute(this,Z),_7.applyMatrix3(J),this.setXY(Z,_7.x,_7.y);else if(this.itemSize===3)for(let Z=0,Q=this.count;Z<Q;Z++)w8.fromBufferAttribute(this,Z),w8.applyMatrix3(J),this.setXYZ(Z,w8.x,w8.y,w8.z);return this}applyMatrix4(J){for(let Z=0,Q=this.count;Z<Q;Z++)w8.fromBufferAttribute(this,Z),w8.applyMatrix4(J),this.setXYZ(Z,w8.x,w8.y,w8.z);return this}applyNormalMatrix(J){for(let Z=0,Q=this.count;Z<Q;Z++)w8.fromBufferAttribute(this,Z),w8.applyNormalMatrix(J),this.setXYZ(Z,w8.x,w8.y,w8.z);return this}transformDirection(J){for(let Z=0,Q=this.count;Z<Q;Z++)w8.fromBufferAttribute(this,Z),w8.transformDirection(J),this.setXYZ(Z,w8.x,w8.y,w8.z);return this}set(J,Z=0){return this.array.set(J,Z),this}getComponent(J,Z){let Q=this.array[J*this.itemSize+Z];if(this.normalized)Q=z5(Q,this.array);return Q}setComponent(J,Z,Q){if(this.normalized)Q=G8(Q,this.array);return this.array[J*this.itemSize+Z]=Q,this}getX(J){let Z=this.array[J*this.itemSize];if(this.normalized)Z=z5(Z,this.array);return Z}setX(J,Z){if(this.normalized)Z=G8(Z,this.array);return this.array[J*this.itemSize]=Z,this}getY(J){let Z=this.array[J*this.itemSize+1];if(this.normalized)Z=z5(Z,this.array);return Z}setY(J,Z){if(this.normalized)Z=G8(Z,this.array);return this.array[J*this.itemSize+1]=Z,this}getZ(J){let Z=this.array[J*this.itemSize+2];if(this.normalized)Z=z5(Z,this.array);return Z}setZ(J,Z){if(this.normalized)Z=G8(Z,this.array);return this.array[J*this.itemSize+2]=Z,this}getW(J){let Z=this.array[J*this.itemSize+3];if(this.normalized)Z=z5(Z,this.array);return Z}setW(J,Z){if(this.normalized)Z=G8(Z,this.array);return this.array[J*this.itemSize+3]=Z,this}setXY(J,Z,Q){if(J*=this.itemSize,this.normalized)Z=G8(Z,this.array),Q=G8(Q,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this}setXYZ(J,Z,Q,$){if(J*=this.itemSize,this.normalized)Z=G8(Z,this.array),Q=G8(Q,this.array),$=G8($,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this.array[J+2]=$,this}setXYZW(J,Z,Q,$,W){if(J*=this.itemSize,this.normalized)Z=G8(Z,this.array),Q=G8(Q,this.array),$=G8($,this.array),W=G8(W,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this.array[J+2]=$,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class zZ extends B8{constructor(J,Z,Q){super(new Uint16Array(J),Z,Q)}}class BZ extends B8{constructor(J,Z,Q){super(new Uint32Array(J),Z,Q)}}class n0 extends B8{constructor(J,Z,Q){super(new Float32Array(J),Z,Q)}}var u4=0,q5=new Y8,iJ=new z8,o6=new I,Z5=new Y6,C9=new Y6,f8=new I;class q8 extends C6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u4++}),this.uuid=T5(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((x$(J))?BZ:zZ)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Z){return this.attributes[J]=Z,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Z,Q=0){this.groups.push({start:J,count:Z,materialIndex:Q})}clearGroups(){this.groups=[]}setDrawRange(J,Z){this.drawRange.start=J,this.drawRange.count=Z}applyMatrix4(J){let Z=this.attributes.position;if(Z!==void 0)Z.applyMatrix4(J),Z.needsUpdate=!0;let Q=this.attributes.normal;if(Q!==void 0){let W=new t0().getNormalMatrix(J);Q.applyNormalMatrix(W),Q.needsUpdate=!0}let $=this.attributes.tangent;if($!==void 0)$.transformDirection(J),$.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return q5.makeRotationFromQuaternion(J),this.applyMatrix4(q5),this}rotateX(J){return q5.makeRotationX(J),this.applyMatrix4(q5),this}rotateY(J){return q5.makeRotationY(J),this.applyMatrix4(q5),this}rotateZ(J){return q5.makeRotationZ(J),this.applyMatrix4(q5),this}translate(J,Z,Q){return q5.makeTranslation(J,Z,Q),this.applyMatrix4(q5),this}scale(J,Z,Q){return q5.makeScale(J,Z,Q),this.applyMatrix4(q5),this}lookAt(J){return iJ.lookAt(J),iJ.updateMatrix(),this.applyMatrix4(iJ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(o6).negate(),this.translate(o6.x,o6.y,o6.z),this}setFromPoints(J){let Z=this.getAttribute("position");if(Z===void 0){let Q=[];for(let $=0,W=J.length;$<W;$++){let Y=J[$];Q.push(Y.x,Y.y,Y.z||0)}this.setAttribute("position",new n0(Q,3))}else{for(let Q=0,$=Z.count;Q<$;Q++){let W=J[Q];Z.setXYZ(Q,W.x,W.y,W.z||0)}if(J.length>Z.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Z.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Y6;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Z)for(let Q=0,$=Z.length;Q<$;Q++){let W=Z[Q];if(Z5.setFromBufferAttribute(W),this.morphTargetsRelative)f8.addVectors(this.boundingBox.min,Z5.min),this.boundingBox.expandByPoint(f8),f8.addVectors(this.boundingBox.max,Z5.max),this.boundingBox.expandByPoint(f8);else this.boundingBox.expandByPoint(Z5.min),this.boundingBox.expandByPoint(Z5.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new K6;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(J){let Q=this.boundingSphere.center;if(Z5.setFromBufferAttribute(J),Z)for(let W=0,Y=Z.length;W<Y;W++){let K=Z[W];if(C9.setFromBufferAttribute(K),this.morphTargetsRelative)f8.addVectors(Z5.min,C9.min),Z5.expandByPoint(f8),f8.addVectors(Z5.max,C9.max),Z5.expandByPoint(f8);else Z5.expandByPoint(C9.min),Z5.expandByPoint(C9.max)}Z5.getCenter(Q);let $=0;for(let W=0,Y=J.count;W<Y;W++)f8.fromBufferAttribute(J,W),$=Math.max($,Q.distanceToSquared(f8));if(Z)for(let W=0,Y=Z.length;W<Y;W++){let K=Z[W],X=this.morphTargetsRelative;for(let q=0,H=K.count;q<H;q++){if(f8.fromBufferAttribute(K,q),X)o6.fromBufferAttribute(J,q),f8.add(o6);$=Math.max($,Q.distanceToSquared(f8))}}if(this.boundingSphere.radius=Math.sqrt($),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Z=this.attributes;if(J===null||Z.position===void 0||Z.normal===void 0||Z.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Q,normal:$,uv:W}=Z;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new B8(new Float32Array(4*Q.count),4));let Y=this.getAttribute("tangent"),K=[],X=[];for(let L=0;L<Q.count;L++)K[L]=new I,X[L]=new I;let q=new I,H=new I,G=new I,V=new i,U=new i,D=new i,N=new I,R=new I;function E(L,S,B){q.fromBufferAttribute(Q,L),H.fromBufferAttribute(Q,S),G.fromBufferAttribute(Q,B),V.fromBufferAttribute(W,L),U.fromBufferAttribute(W,S),D.fromBufferAttribute(W,B),H.sub(q),G.sub(q),U.sub(V),D.sub(V);let C=1/(U.x*D.y-D.x*U.y);if(!isFinite(C))return;N.copy(H).multiplyScalar(D.y).addScaledVector(G,-U.y).multiplyScalar(C),R.copy(G).multiplyScalar(U.x).addScaledVector(H,-D.x).multiplyScalar(C),K[L].add(N),K[S].add(N),K[B].add(N),X[L].add(R),X[S].add(R),X[B].add(R)}let F=this.groups;if(F.length===0)F=[{start:0,count:J.count}];for(let L=0,S=F.length;L<S;++L){let B=F[L],C=B.start,j=B.count;for(let x=C,g=C+j;x<g;x+=3)E(J.getX(x+0),J.getX(x+1),J.getX(x+2))}let z=new I,O=new I,_=new I,k=new I;function P(L){_.fromBufferAttribute($,L),k.copy(_);let S=K[L];z.copy(S),z.sub(_.multiplyScalar(_.dot(S))).normalize(),O.crossVectors(k,S);let C=O.dot(X[L])<0?-1:1;Y.setXYZW(L,z.x,z.y,z.z,C)}for(let L=0,S=F.length;L<S;++L){let B=F[L],C=B.start,j=B.count;for(let x=C,g=C+j;x<g;x+=3)P(J.getX(x+0)),P(J.getX(x+1)),P(J.getX(x+2))}}computeVertexNormals(){let J=this.index,Z=this.getAttribute("position");if(Z!==void 0){let Q=this.getAttribute("normal");if(Q===void 0)Q=new B8(new Float32Array(Z.count*3),3),this.setAttribute("normal",Q);else for(let V=0,U=Q.count;V<U;V++)Q.setXYZ(V,0,0,0);let $=new I,W=new I,Y=new I,K=new I,X=new I,q=new I,H=new I,G=new I;if(J)for(let V=0,U=J.count;V<U;V+=3){let D=J.getX(V+0),N=J.getX(V+1),R=J.getX(V+2);$.fromBufferAttribute(Z,D),W.fromBufferAttribute(Z,N),Y.fromBufferAttribute(Z,R),H.subVectors(Y,W),G.subVectors($,W),H.cross(G),K.fromBufferAttribute(Q,D),X.fromBufferAttribute(Q,N),q.fromBufferAttribute(Q,R),K.add(H),X.add(H),q.add(H),Q.setXYZ(D,K.x,K.y,K.z),Q.setXYZ(N,X.x,X.y,X.z),Q.setXYZ(R,q.x,q.y,q.z)}else for(let V=0,U=Z.count;V<U;V+=3)$.fromBufferAttribute(Z,V+0),W.fromBufferAttribute(Z,V+1),Y.fromBufferAttribute(Z,V+2),H.subVectors(Y,W),G.subVectors($,W),H.cross(G),Q.setXYZ(V+0,H.x,H.y,H.z),Q.setXYZ(V+1,H.x,H.y,H.z),Q.setXYZ(V+2,H.x,H.y,H.z);this.normalizeNormals(),Q.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Z=0,Q=J.count;Z<Q;Z++)f8.fromBufferAttribute(J,Z),f8.normalize(),J.setXYZ(Z,f8.x,f8.y,f8.z)}toNonIndexed(){function J(K,X){let{array:q,itemSize:H,normalized:G}=K,V=new q.constructor(X.length*H),U=0,D=0;for(let N=0,R=X.length;N<R;N++){if(K.isInterleavedBufferAttribute)U=X[N]*K.data.stride+K.offset;else U=X[N]*H;for(let E=0;E<H;E++)V[D++]=q[U++]}return new B8(V,H,G)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Z=new q8,Q=this.index.array,$=this.attributes;for(let K in $){let X=$[K],q=J(X,Q);Z.setAttribute(K,q)}let W=this.morphAttributes;for(let K in W){let X=[],q=W[K];for(let H=0,G=q.length;H<G;H++){let V=q[H],U=J(V,Q);X.push(U)}Z.morphAttributes[K]=X}Z.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;for(let K=0,X=Y.length;K<X;K++){let q=Y[K];Z.addGroup(q.start,q.count,q.materialIndex)}return Z}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let X=this.parameters;for(let q in X)if(X[q]!==void 0)J[q]=X[q];return J}J.data={attributes:{}};let Z=this.index;if(Z!==null)J.data.index={type:Z.array.constructor.name,array:Array.prototype.slice.call(Z.array)};let Q=this.attributes;for(let X in Q){let q=Q[X];J.data.attributes[X]=q.toJSON(J.data)}let $={},W=!1;for(let X in this.morphAttributes){let q=this.morphAttributes[X],H=[];for(let G=0,V=q.length;G<V;G++){let U=q[G];H.push(U.toJSON(J.data))}if(H.length>0)$[X]=H,W=!0}if(W)J.data.morphAttributes=$,J.data.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;if(Y.length>0)J.data.groups=JSON.parse(JSON.stringify(Y));let K=this.boundingSphere;if(K!==null)J.data.boundingSphere={center:K.center.toArray(),radius:K.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Z={};this.name=J.name;let Q=J.index;if(Q!==null)this.setIndex(Q.clone(Z));let $=J.attributes;for(let q in $){let H=$[q];this.setAttribute(q,H.clone(Z))}let W=J.morphAttributes;for(let q in W){let H=[],G=W[q];for(let V=0,U=G.length;V<U;V++)H.push(G[V].clone(Z));this.morphAttributes[q]=H}this.morphTargetsRelative=J.morphTargetsRelative;let Y=J.groups;for(let q=0,H=Y.length;q<H;q++){let G=Y[q];this.addGroup(G.start,G.count,G.materialIndex)}let K=J.boundingBox;if(K!==null)this.boundingBox=K.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var vQ=new Y8,O6=new c9,L7=new K6,jQ=new I,C7=new I,P7=new I,A7=new I,aJ=new I,k7=new I,yQ=new I,I7=new I;class Z0 extends z8{constructor(J=new q8,Z=new h8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){if(super.copy(J,Z),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let K=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=W}}}}getVertexPosition(J,Z){let Q=this.geometry,$=Q.attributes.position,W=Q.morphAttributes.position,Y=Q.morphTargetsRelative;Z.fromBufferAttribute($,J);let K=this.morphTargetInfluences;if(W&&K){k7.set(0,0,0);for(let X=0,q=W.length;X<q;X++){let H=K[X],G=W[X];if(H===0)continue;if(aJ.fromBufferAttribute(G,J),Y)k7.addScaledVector(aJ,H);else k7.addScaledVector(aJ.sub(Z),H)}Z.add(k7)}return Z}raycast(J,Z){let Q=this.geometry,$=this.material,W=this.matrixWorld;if($===void 0)return;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(L7.copy(Q.boundingSphere),L7.applyMatrix4(W),O6.copy(J.ray).recast(J.near),L7.containsPoint(O6.origin)===!1){if(O6.intersectSphere(L7,jQ)===null)return;if(O6.origin.distanceToSquared(jQ)>(J.far-J.near)**2)return}if(vQ.copy(W).invert(),O6.copy(J.ray).applyMatrix4(vQ),Q.boundingBox!==null){if(O6.intersectsBox(Q.boundingBox)===!1)return}this._computeIntersections(J,Z,O6)}_computeIntersections(J,Z,Q){let $,W=this.geometry,Y=this.material,K=W.index,X=W.attributes.position,q=W.attributes.uv,H=W.attributes.uv1,G=W.attributes.normal,V=W.groups,U=W.drawRange;if(K!==null)if(Array.isArray(Y))for(let D=0,N=V.length;D<N;D++){let R=V[D],E=Y[R.materialIndex],F=Math.max(R.start,U.start),z=Math.min(K.count,Math.min(R.start+R.count,U.start+U.count));for(let O=F,_=z;O<_;O+=3){let k=K.getX(O),P=K.getX(O+1),L=K.getX(O+2);if($=w7(this,E,J,Q,q,H,G,k,P,L),$)$.faceIndex=Math.floor(O/3),$.face.materialIndex=R.materialIndex,Z.push($)}}else{let D=Math.max(0,U.start),N=Math.min(K.count,U.start+U.count);for(let R=D,E=N;R<E;R+=3){let F=K.getX(R),z=K.getX(R+1),O=K.getX(R+2);if($=w7(this,Y,J,Q,q,H,G,F,z,O),$)$.faceIndex=Math.floor(R/3),Z.push($)}}else if(X!==void 0)if(Array.isArray(Y))for(let D=0,N=V.length;D<N;D++){let R=V[D],E=Y[R.materialIndex],F=Math.max(R.start,U.start),z=Math.min(X.count,Math.min(R.start+R.count,U.start+U.count));for(let O=F,_=z;O<_;O+=3){let k=O,P=O+1,L=O+2;if($=w7(this,E,J,Q,q,H,G,k,P,L),$)$.faceIndex=Math.floor(O/3),$.face.materialIndex=R.materialIndex,Z.push($)}}else{let D=Math.max(0,U.start),N=Math.min(X.count,U.start+U.count);for(let R=D,E=N;R<E;R+=3){let F=R,z=R+1,O=R+2;if($=w7(this,Y,J,Q,q,H,G,F,z,O),$)$.faceIndex=Math.floor(R/3),Z.push($)}}}}function m4(J,Z,Q,$,W,Y,K,X){let q;if(Z.side===1)q=$.intersectTriangle(K,Y,W,!0,X);else q=$.intersectTriangle(W,Y,K,Z.side===0,X);if(q===null)return null;I7.copy(X),I7.applyMatrix4(J.matrixWorld);let H=Q.ray.origin.distanceTo(I7);if(H<Q.near||H>Q.far)return null;return{distance:H,point:I7.clone(),object:J}}function w7(J,Z,Q,$,W,Y,K,X,q,H){J.getVertexPosition(X,C7),J.getVertexPosition(q,P7),J.getVertexPosition(H,A7);let G=m4(J,Z,Q,$,C7,P7,A7,yQ);if(G){let V=new I;if(G5.getBarycoord(yQ,C7,P7,A7,V),W)G.uv=G5.getInterpolatedAttribute(W,X,q,H,V,new i);if(Y)G.uv1=G5.getInterpolatedAttribute(Y,X,q,H,V,new i);if(K){if(G.normal=G5.getInterpolatedAttribute(K,X,q,H,V,new I),G.normal.dot($.direction)>0)G.normal.multiplyScalar(-1)}let U={a:X,b:q,c:H,normal:new I,materialIndex:0};G5.getNormal(C7,P7,A7,U.normal),G.face=U,G.barycoord=V}return G}class A8 extends q8{constructor(J=1,Z=1,Q=1,$=1,W=1,Y=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Z,depth:Q,widthSegments:$,heightSegments:W,depthSegments:Y};let K=this;$=Math.floor($),W=Math.floor(W),Y=Math.floor(Y);let X=[],q=[],H=[],G=[],V=0,U=0;D("z","y","x",-1,-1,Q,Z,J,Y,W,0),D("z","y","x",1,-1,Q,Z,-J,Y,W,1),D("x","z","y",1,1,J,Q,Z,$,Y,2),D("x","z","y",1,-1,J,Q,-Z,$,Y,3),D("x","y","z",1,-1,J,Z,Q,$,W,4),D("x","y","z",-1,-1,J,Z,-Q,$,W,5),this.setIndex(X),this.setAttribute("position",new n0(q,3)),this.setAttribute("normal",new n0(H,3)),this.setAttribute("uv",new n0(G,2));function D(N,R,E,F,z,O,_,k,P,L,S){let B=O/P,C=_/L,j=O/2,x=_/2,g=k/2,m=P+1,a=L+1,d=0,t=0,n=new I;for(let D0=0;D0<a;D0++){let N0=D0*C-x;for(let x0=0;x0<m;x0++){let a0=x0*B-j;n[N]=a0*F,n[R]=N0*z,n[E]=g,q.push(n.x,n.y,n.z),n[N]=0,n[R]=0,n[E]=k>0?1:-1,H.push(n.x,n.y,n.z),G.push(x0/P),G.push(1-D0/L),d+=1}}for(let D0=0;D0<L;D0++)for(let N0=0;N0<P;N0++){let x0=V+N0+m*D0,a0=V+N0+m*(D0+1),e=V+(N0+1)+m*(D0+1),F0=V+(N0+1)+m*D0;X.push(x0,a0,F0),X.push(a0,e,F0),t+=6}K.addGroup(U,t,S),U+=t,V+=d}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new A8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function K9(J){let Z={};for(let Q in J){Z[Q]={};for(let $ in J[Q]){let W=J[Q][$];if(W&&(W.isColor||W.isMatrix3||W.isMatrix4||W.isVector2||W.isVector3||W.isVector4||W.isTexture||W.isQuaternion))if(W.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Z[Q][$]=null;else Z[Q][$]=W.clone();else if(Array.isArray(W))Z[Q][$]=W.slice();else Z[Q][$]=W}}return Z}function s8(J){let Z={};for(let Q=0;Q<J.length;Q++){let $=K9(J[Q]);for(let W in $)Z[W]=$[W]}return Z}function l4(J){let Z=[];for(let Q=0;Q<J.length;Q++)Z.push(J[Q].clone());return Z}function u$(J){let Z=J.getRenderTarget();if(Z===null)return J.outputColorSpace;if(Z.isXRRenderTarget===!0)return Z.texture.colorSpace;return $8.workingColorSpace}var X6={clone:K9,merge:s8},d4=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c4=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class P8 extends l5{static get type(){return"ShaderMaterial"}constructor(J){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d4,this.fragmentShader=c4,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=K9(J.uniforms),this.uniformsGroups=l4(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Z=super.toJSON(J);Z.glslVersion=this.glslVersion,Z.uniforms={};for(let $ in this.uniforms){let Y=this.uniforms[$].value;if(Y&&Y.isTexture)Z.uniforms[$]={type:"t",value:Y.toJSON(J).uuid};else if(Y&&Y.isColor)Z.uniforms[$]={type:"c",value:Y.getHex()};else if(Y&&Y.isVector2)Z.uniforms[$]={type:"v2",value:Y.toArray()};else if(Y&&Y.isVector3)Z.uniforms[$]={type:"v3",value:Y.toArray()};else if(Y&&Y.isVector4)Z.uniforms[$]={type:"v4",value:Y.toArray()};else if(Y&&Y.isMatrix3)Z.uniforms[$]={type:"m3",value:Y.toArray()};else if(Y&&Y.isMatrix4)Z.uniforms[$]={type:"m4",value:Y.toArray()};else Z.uniforms[$]={value:Y}}if(Object.keys(this.defines).length>0)Z.defines=this.defines;Z.vertexShader=this.vertexShader,Z.fragmentShader=this.fragmentShader,Z.lights=this.lights,Z.clipping=this.clipping;let Q={};for(let $ in this.extensions)if(this.extensions[$]===!0)Q[$]=!0;if(Object.keys(Q).length>0)Z.extensions=Q;return Z}}class _Z extends z8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Y8,this.projectionMatrix=new Y8,this.projectionMatrixInverse=new Y8,this.coordinateSystem=2000}copy(J,Z){return super.copy(J,Z),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Z){super.updateWorldMatrix(J,Z),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Q6=new I,fQ=new i,xQ=new i;class o8 extends _Z{constructor(J=50,Z=1,Q=0.1,$=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Q,this.far=$,this.focus=10,this.aspect=Z,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Z=0.5*this.getFilmHeight()/J;this.fov=p9*2*Math.atan(Z),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(y9*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return p9*2*Math.atan(Math.tan(y9*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Z,Q){Q6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(Q6.x,Q6.y).multiplyScalar(-J/Q6.z),Q6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(Q6.x,Q6.y).multiplyScalar(-J/Q6.z)}getViewSize(J,Z){return this.getViewBounds(J,fQ,xQ),Z.subVectors(xQ,fQ)}setViewOffset(J,Z,Q,$,W,Y){if(this.aspect=J/Z,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=Q,this.view.offsetY=$,this.view.width=W,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Z=J*Math.tan(y9*0.5*this.fov)/this.zoom,Q=2*Z,$=this.aspect*Q,W=-0.5*$,Y=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:q}=Y;W+=Y.offsetX*$/X,Z-=Y.offsetY*Q/q,$*=Y.width/X,Q*=Y.height/q}let K=this.filmOffset;if(K!==0)W+=J*K/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+$,Z,Z-Q,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.fov=this.fov,Z.object.zoom=this.zoom,Z.object.near=this.near,Z.object.far=this.far,Z.object.focus=this.focus,Z.object.aspect=this.aspect,this.view!==null)Z.object.view=Object.assign({},this.view);return Z.object.filmGauge=this.filmGauge,Z.object.filmOffset=this.filmOffset,Z}}var i6=-90,a6=1;class m$ extends z8{constructor(J,Z,Q){super();this.type="CubeCamera",this.renderTarget=Q,this.coordinateSystem=null,this.activeMipmapLevel=0;let $=new o8(i6,a6,J,Z);$.layers=this.layers,this.add($);let W=new o8(i6,a6,J,Z);W.layers=this.layers,this.add(W);let Y=new o8(i6,a6,J,Z);Y.layers=this.layers,this.add(Y);let K=new o8(i6,a6,J,Z);K.layers=this.layers,this.add(K);let X=new o8(i6,a6,J,Z);X.layers=this.layers,this.add(X);let q=new o8(i6,a6,J,Z);q.layers=this.layers,this.add(q)}updateCoordinateSystem(){let J=this.coordinateSystem,Z=this.children.concat(),[Q,$,W,Y,K,X]=Z;for(let q of Z)this.remove(q);if(J===2000)Q.up.set(0,1,0),Q.lookAt(1,0,0),$.up.set(0,1,0),$.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),Y.up.set(0,0,1),Y.lookAt(0,-1,0),K.up.set(0,1,0),K.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)Q.up.set(0,-1,0),Q.lookAt(-1,0,0),$.up.set(0,-1,0),$.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),Y.up.set(0,0,-1),Y.lookAt(0,-1,0),K.up.set(0,-1,0),K.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let q of Z)this.add(q),q.updateMatrixWorld()}update(J,Z){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Q,activeMipmapLevel:$}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,Y,K,X,q,H]=this.children,G=J.getRenderTarget(),V=J.getActiveCubeFace(),U=J.getActiveMipmapLevel(),D=J.xr.enabled;J.xr.enabled=!1;let N=Q.texture.generateMipmaps;Q.texture.generateMipmaps=!1,J.setRenderTarget(Q,0,$),J.render(Z,W),J.setRenderTarget(Q,1,$),J.render(Z,Y),J.setRenderTarget(Q,2,$),J.render(Z,K),J.setRenderTarget(Q,3,$),J.render(Z,X),J.setRenderTarget(Q,4,$),J.render(Z,q),Q.texture.generateMipmaps=N,J.setRenderTarget(Q,5,$),J.render(Z,H),J.setRenderTarget(G,V,U),J.xr.enabled=D,Q.texture.needsPMREMUpdate=!0}}class LZ extends l8{constructor(J,Z,Q,$,W,Y,K,X,q,H){J=J!==void 0?J:[],Z=Z!==void 0?Z:301;super(J,Z,Q,$,W,Y,K,X,q,H);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class l$ extends d8{constructor(J=1,Z={}){super(J,J,Z);this.isWebGLCubeRenderTarget=!0;let Q={width:J,height:J,depth:1},$=[Q,Q,Q,Q,Q,Q];this.texture=new LZ($,Z.mapping,Z.wrapS,Z.wrapT,Z.magFilter,Z.minFilter,Z.format,Z.type,Z.anisotropy,Z.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Z.generateMipmaps!==void 0?Z.generateMipmaps:!1,this.texture.minFilter=Z.minFilter!==void 0?Z.minFilter:1006}fromEquirectangularTexture(J,Z){this.texture.type=Z.type,this.texture.colorSpace=Z.colorSpace,this.texture.generateMipmaps=Z.generateMipmaps,this.texture.minFilter=Z.minFilter,this.texture.magFilter=Z.magFilter;let Q={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},$=new A8(5,5,5),W=new P8({name:"CubemapFromEquirect",uniforms:K9(Q.uniforms),vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader,side:1,blending:0});W.uniforms.tEquirect.value=Z;let Y=new Z0($,W),K=Z.minFilter;if(Z.minFilter===1008)Z.minFilter=1006;return new m$(1,10,this).update(J,Y),Z.minFilter=K,Y.geometry.dispose(),Y.material.dispose(),this}clear(J,Z,Q,$){let W=J.getRenderTarget();for(let Y=0;Y<6;Y++)J.setRenderTarget(this,Y),J.clear(Z,Q,$);J.setRenderTarget(W)}}var rJ=new I,n4=new I,s4=new t0;class I5{constructor(J=new I(1,0,0),Z=0){this.isPlane=!0,this.normal=J,this.constant=Z}set(J,Z){return this.normal.copy(J),this.constant=Z,this}setComponents(J,Z,Q,$){return this.normal.set(J,Z,Q),this.constant=$,this}setFromNormalAndCoplanarPoint(J,Z){return this.normal.copy(J),this.constant=-Z.dot(this.normal),this}setFromCoplanarPoints(J,Z,Q){let $=rJ.subVectors(Q,Z).cross(n4.subVectors(J,Z)).normalize();return this.setFromNormalAndCoplanarPoint($,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Z){return Z.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Z){let Q=J.delta(rJ),$=this.normal.dot(Q);if($===0){if(this.distanceToPoint(J.start)===0)return Z.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/$;if(W<0||W>1)return null;return Z.copy(J.start).addScaledVector(Q,W)}intersectsLine(J){let Z=this.distanceToPoint(J.start),Q=this.distanceToPoint(J.end);return Z<0&&Q>0||Q<0&&Z>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Z){let Q=Z||s4.getNormalMatrix(J),$=this.coplanarPoint(rJ).applyMatrix4(J),W=this.normal.applyMatrix3(Q).normalize();return this.constant=-$.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var R6=new K6,T7=new I;class YJ{constructor(J=new I5,Z=new I5,Q=new I5,$=new I5,W=new I5,Y=new I5){this.planes=[J,Z,Q,$,W,Y]}set(J,Z,Q,$,W,Y){let K=this.planes;return K[0].copy(J),K[1].copy(Z),K[2].copy(Q),K[3].copy($),K[4].copy(W),K[5].copy(Y),this}copy(J){let Z=this.planes;for(let Q=0;Q<6;Q++)Z[Q].copy(J.planes[Q]);return this}setFromProjectionMatrix(J,Z=2000){let Q=this.planes,$=J.elements,W=$[0],Y=$[1],K=$[2],X=$[3],q=$[4],H=$[5],G=$[6],V=$[7],U=$[8],D=$[9],N=$[10],R=$[11],E=$[12],F=$[13],z=$[14],O=$[15];if(Q[0].setComponents(X-W,V-q,R-U,O-E).normalize(),Q[1].setComponents(X+W,V+q,R+U,O+E).normalize(),Q[2].setComponents(X+Y,V+H,R+D,O+F).normalize(),Q[3].setComponents(X-Y,V-H,R-D,O-F).normalize(),Q[4].setComponents(X-K,V-G,R-N,O-z).normalize(),Z===2000)Q[5].setComponents(X+K,V+G,R+N,O+z).normalize();else if(Z===2001)Q[5].setComponents(K,G,N,z).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Z);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();R6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Z=J.geometry;if(Z.boundingSphere===null)Z.computeBoundingSphere();R6.copy(Z.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(R6)}intersectsSprite(J){return R6.center.set(0,0,0),R6.radius=0.7071067811865476,R6.applyMatrix4(J.matrixWorld),this.intersectsSphere(R6)}intersectsSphere(J){let Z=this.planes,Q=J.center,$=-J.radius;for(let W=0;W<6;W++)if(Z[W].distanceToPoint(Q)<$)return!1;return!0}intersectsBox(J){let Z=this.planes;for(let Q=0;Q<6;Q++){let $=Z[Q];if(T7.x=$.normal.x>0?J.max.x:J.min.x,T7.y=$.normal.y>0?J.max.y:J.min.y,T7.z=$.normal.z>0?J.max.z:J.min.z,$.distanceToPoint(T7)<0)return!1}return!0}containsPoint(J){let Z=this.planes;for(let Q=0;Q<6;Q++)if(Z[Q].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function d$(){let J=null,Z=!1,Q=null,$=null;function W(Y,K){Q(Y,K),$=J.requestAnimationFrame(W)}return{start:function(){if(Z===!0)return;if(Q===null)return;$=J.requestAnimationFrame(W),Z=!0},stop:function(){J.cancelAnimationFrame($),Z=!1},setAnimationLoop:function(Y){Q=Y},setContext:function(Y){J=Y}}}function o4(J){let Z=new WeakMap;function Q(X,q){let{array:H,usage:G}=X,V=H.byteLength,U=J.createBuffer();J.bindBuffer(q,U),J.bufferData(q,H,G),X.onUploadCallback();let D;if(H instanceof Float32Array)D=J.FLOAT;else if(H instanceof Uint16Array)if(X.isFloat16BufferAttribute)D=J.HALF_FLOAT;else D=J.UNSIGNED_SHORT;else if(H instanceof Int16Array)D=J.SHORT;else if(H instanceof Uint32Array)D=J.UNSIGNED_INT;else if(H instanceof Int32Array)D=J.INT;else if(H instanceof Int8Array)D=J.BYTE;else if(H instanceof Uint8Array)D=J.UNSIGNED_BYTE;else if(H instanceof Uint8ClampedArray)D=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+H);return{buffer:U,type:D,bytesPerElement:H.BYTES_PER_ELEMENT,version:X.version,size:V}}function $(X,q,H){let{array:G,updateRanges:V}=q;if(J.bindBuffer(H,X),V.length===0)J.bufferSubData(H,0,G);else{V.sort((D,N)=>D.start-N.start);let U=0;for(let D=1;D<V.length;D++){let N=V[U],R=V[D];if(R.start<=N.start+N.count+1)N.count=Math.max(N.count,R.start+R.count-N.start);else++U,V[U]=R}V.length=U+1;for(let D=0,N=V.length;D<N;D++){let R=V[D];J.bufferSubData(H,R.start*G.BYTES_PER_ELEMENT,G,R.start,R.count)}q.clearUpdateRanges()}q.onUploadCallback()}function W(X){if(X.isInterleavedBufferAttribute)X=X.data;return Z.get(X)}function Y(X){if(X.isInterleavedBufferAttribute)X=X.data;let q=Z.get(X);if(q)J.deleteBuffer(q.buffer),Z.delete(X)}function K(X,q){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let G=Z.get(X);if(!G||G.version<X.version)Z.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let H=Z.get(X);if(H===void 0)Z.set(X,Q(X,q));else if(H.version<X.version){if(H.size!==X.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(H.buffer,X,q),H.version=X.version}}return{get:W,remove:Y,update:K}}class Q5 extends q8{constructor(J=1,Z=1,Q=1,$=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Z,widthSegments:Q,heightSegments:$};let W=J/2,Y=Z/2,K=Math.floor(Q),X=Math.floor($),q=K+1,H=X+1,G=J/K,V=Z/X,U=[],D=[],N=[],R=[];for(let E=0;E<H;E++){let F=E*V-Y;for(let z=0;z<q;z++){let O=z*G-W;D.push(O,-F,0),N.push(0,0,1),R.push(z/K),R.push(1-E/X)}}for(let E=0;E<X;E++)for(let F=0;F<K;F++){let z=F+q*E,O=F+q*(E+1),_=F+1+q*(E+1),k=F+1+q*E;U.push(z,O,k),U.push(O,_,k)}this.setIndex(U),this.setAttribute("position",new n0(D,3)),this.setAttribute("normal",new n0(N,3)),this.setAttribute("uv",new n0(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Q5(J.width,J.height,J.widthSegments,J.heightSegments)}}var i4=`#ifdef USE_ALPHAHASH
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
#endif`,D1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f1=`#ifdef USE_FOG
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
#endif`,DY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,EY=`#ifndef FLAT_SHADED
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
}`,yY=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fY=`#ifdef USE_SKINNING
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
}`,DK=`#define NORMAL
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
}`,EK=`#define NORMAL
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
}`,J8={alphahash_fragment:i4,alphahash_pars_fragment:a4,alphamap_fragment:r4,alphamap_pars_fragment:t4,alphatest_fragment:e4,alphatest_pars_fragment:J1,aomap_fragment:Z1,aomap_pars_fragment:Q1,batching_pars_vertex:$1,batching_vertex:W1,begin_vertex:Y1,beginnormal_vertex:K1,bsdfs:X1,iridescence_fragment:H1,bumpmap_pars_fragment:q1,clipping_planes_fragment:G1,clipping_planes_pars_fragment:U1,clipping_planes_pars_vertex:V1,clipping_planes_vertex:F1,color_fragment:D1,color_pars_fragment:E1,color_pars_vertex:N1,color_vertex:O1,common:R1,cube_uv_reflection_fragment:M1,defaultnormal_vertex:z1,displacementmap_pars_vertex:B1,displacementmap_vertex:_1,emissivemap_fragment:L1,emissivemap_pars_fragment:C1,colorspace_fragment:P1,colorspace_pars_fragment:A1,envmap_fragment:k1,envmap_common_pars_fragment:I1,envmap_pars_fragment:w1,envmap_pars_vertex:T1,envmap_physical_pars_fragment:u1,envmap_vertex:S1,fog_vertex:v1,fog_pars_vertex:j1,fog_fragment:y1,fog_pars_fragment:f1,gradientmap_pars_fragment:x1,lightmap_pars_fragment:h1,lights_lambert_fragment:b1,lights_lambert_pars_fragment:p1,lights_pars_begin:g1,lights_toon_fragment:m1,lights_toon_pars_fragment:l1,lights_phong_fragment:d1,lights_phong_pars_fragment:c1,lights_physical_fragment:n1,lights_physical_pars_fragment:s1,lights_fragment_begin:o1,lights_fragment_maps:i1,lights_fragment_end:a1,logdepthbuf_fragment:r1,logdepthbuf_pars_fragment:t1,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:JY,map_fragment:ZY,map_pars_fragment:QY,map_particle_fragment:$Y,map_particle_pars_fragment:WY,metalnessmap_fragment:YY,metalnessmap_pars_fragment:KY,morphinstance_vertex:XY,morphcolor_vertex:HY,morphnormal_vertex:qY,morphtarget_pars_vertex:GY,morphtarget_vertex:UY,normal_fragment_begin:VY,normal_fragment_maps:FY,normal_pars_fragment:DY,normal_pars_vertex:EY,normal_vertex:NY,normalmap_pars_fragment:OY,clearcoat_normal_fragment_begin:RY,clearcoat_normal_fragment_maps:MY,clearcoat_pars_fragment:zY,iridescence_pars_fragment:BY,opaque_fragment:_Y,packing:LY,premultiplied_alpha_fragment:CY,project_vertex:PY,dithering_fragment:AY,dithering_pars_fragment:kY,roughnessmap_fragment:IY,roughnessmap_pars_fragment:wY,shadowmap_pars_fragment:TY,shadowmap_pars_vertex:SY,shadowmap_vertex:vY,shadowmask_pars_fragment:jY,skinbase_vertex:yY,skinning_pars_vertex:fY,skinning_vertex:xY,skinnormal_vertex:hY,specularmap_fragment:bY,specularmap_pars_fragment:pY,tonemapping_fragment:gY,tonemapping_pars_fragment:uY,transmission_fragment:mY,transmission_pars_fragment:lY,uv_pars_fragment:dY,uv_pars_vertex:cY,uv_vertex:nY,worldpos_vertex:sY,background_vert:oY,background_frag:iY,backgroundCube_vert:aY,backgroundCube_frag:rY,cube_vert:tY,cube_frag:eY,depth_vert:JK,depth_frag:ZK,distanceRGBA_vert:QK,distanceRGBA_frag:$K,equirect_vert:WK,equirect_frag:YK,linedashed_vert:KK,linedashed_frag:XK,meshbasic_vert:HK,meshbasic_frag:qK,meshlambert_vert:GK,meshlambert_frag:UK,meshmatcap_vert:VK,meshmatcap_frag:FK,meshnormal_vert:DK,meshnormal_frag:EK,meshphong_vert:NK,meshphong_frag:OK,meshphysical_vert:RK,meshphysical_frag:MK,meshtoon_vert:zK,meshtoon_frag:BK,points_vert:_K,points_frag:LK,shadow_vert:CK,shadow_frag:PK,sprite_vert:AK,sprite_frag:kK},L0={common:{diffuse:{value:new _0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new t0},alphaMap:{value:null},alphaMapTransform:{value:new t0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new t0}},envmap:{envMap:{value:null},envMapRotation:{value:new t0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new t0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new t0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new t0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new t0},normalScale:{value:new i(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new t0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new t0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new t0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new t0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new _0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new t0},alphaTest:{value:0},uvTransform:{value:new t0}},sprite:{diffuse:{value:new _0(16777215)},opacity:{value:1},center:{value:new i(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new t0},alphaMap:{value:null},alphaMapTransform:{value:new t0},alphaTest:{value:0}}},w5={basic:{uniforms:s8([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.fog]),vertexShader:J8.meshbasic_vert,fragmentShader:J8.meshbasic_frag},lambert:{uniforms:s8([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,L0.lights,{emissive:{value:new _0(0)}}]),vertexShader:J8.meshlambert_vert,fragmentShader:J8.meshlambert_frag},phong:{uniforms:s8([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,L0.lights,{emissive:{value:new _0(0)},specular:{value:new _0(1118481)},shininess:{value:30}}]),vertexShader:J8.meshphong_vert,fragmentShader:J8.meshphong_frag},standard:{uniforms:s8([L0.common,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.roughnessmap,L0.metalnessmap,L0.fog,L0.lights,{emissive:{value:new _0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J8.meshphysical_vert,fragmentShader:J8.meshphysical_frag},toon:{uniforms:s8([L0.common,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.gradientmap,L0.fog,L0.lights,{emissive:{value:new _0(0)}}]),vertexShader:J8.meshtoon_vert,fragmentShader:J8.meshtoon_frag},matcap:{uniforms:s8([L0.common,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,{matcap:{value:null}}]),vertexShader:J8.meshmatcap_vert,fragmentShader:J8.meshmatcap_frag},points:{uniforms:s8([L0.points,L0.fog]),vertexShader:J8.points_vert,fragmentShader:J8.points_frag},dashed:{uniforms:s8([L0.common,L0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J8.linedashed_vert,fragmentShader:J8.linedashed_frag},depth:{uniforms:s8([L0.common,L0.displacementmap]),vertexShader:J8.depth_vert,fragmentShader:J8.depth_frag},normal:{uniforms:s8([L0.common,L0.bumpmap,L0.normalmap,L0.displacementmap,{opacity:{value:1}}]),vertexShader:J8.meshnormal_vert,fragmentShader:J8.meshnormal_frag},sprite:{uniforms:s8([L0.sprite,L0.fog]),vertexShader:J8.sprite_vert,fragmentShader:J8.sprite_frag},background:{uniforms:{uvTransform:{value:new t0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J8.background_vert,fragmentShader:J8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new t0}},vertexShader:J8.backgroundCube_vert,fragmentShader:J8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J8.cube_vert,fragmentShader:J8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J8.equirect_vert,fragmentShader:J8.equirect_frag},distanceRGBA:{uniforms:s8([L0.common,L0.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:J8.distanceRGBA_vert,fragmentShader:J8.distanceRGBA_frag},shadow:{uniforms:s8([L0.lights,L0.fog,{color:{value:new _0(0)},opacity:{value:1}}]),vertexShader:J8.shadow_vert,fragmentShader:J8.shadow_frag}};w5.physical={uniforms:s8([w5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new t0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new t0},clearcoatNormalScale:{value:new i(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new t0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new t0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new t0},sheen:{value:0},sheenColor:{value:new _0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new t0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new t0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new t0},transmissionSamplerSize:{value:new i},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new t0},attenuationDistance:{value:0},attenuationColor:{value:new _0(0)},specularColor:{value:new _0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new t0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new t0},anisotropyVector:{value:new i},anisotropyMap:{value:null},anisotropyMapTransform:{value:new t0}}]),vertexShader:J8.meshphysical_vert,fragmentShader:J8.meshphysical_frag};var S7={r:0,b:0,g:0},M6=new S5,IK=new Y8;function wK(J,Z,Q,$,W,Y,K){let X=new _0(0),q=Y===!0?0:1,H,G,V=null,U=0,D=null;function N(z){let O=z.isScene===!0?z.background:null;if(O&&O.isTexture)O=(z.backgroundBlurriness>0?Q:Z).get(O);return O}function R(z){let O=!1,_=N(z);if(_===null)F(X,q);else if(_&&_.isColor)F(_,1),O=!0;let k=J.xr.getEnvironmentBlendMode();if(k==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(k==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||O)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function E(z,O){let _=N(O);if(_&&(_.isCubeTexture||_.mapping===306)){if(G===void 0)G=new Z0(new A8(1,1,1),new P8({name:"BackgroundCubeMaterial",uniforms:K9(w5.backgroundCube.uniforms),vertexShader:w5.backgroundCube.vertexShader,fragmentShader:w5.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),G.geometry.deleteAttribute("normal"),G.geometry.deleteAttribute("uv"),G.onBeforeRender=function(k,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(G.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(G);if(M6.copy(O.backgroundRotation),M6.x*=-1,M6.y*=-1,M6.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1)M6.y*=-1,M6.z*=-1;if(G.material.uniforms.envMap.value=_,G.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,G.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,G.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,G.material.uniforms.backgroundRotation.value.setFromMatrix4(IK.makeRotationFromEuler(M6)),G.material.toneMapped=$8.getTransfer(_.colorSpace)!=="srgb",V!==_||U!==_.version||D!==J.toneMapping)G.material.needsUpdate=!0,V=_,U=_.version,D=J.toneMapping;G.layers.enableAll(),z.unshift(G,G.geometry,G.material,0,0,null)}else if(_&&_.isTexture){if(H===void 0)H=new Z0(new Q5(2,2),new P8({name:"BackgroundMaterial",uniforms:K9(w5.background.uniforms),vertexShader:w5.background.vertexShader,fragmentShader:w5.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),H.geometry.deleteAttribute("normal"),Object.defineProperty(H.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(H);if(H.material.uniforms.t2D.value=_,H.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,H.material.toneMapped=$8.getTransfer(_.colorSpace)!=="srgb",_.matrixAutoUpdate===!0)_.updateMatrix();if(H.material.uniforms.uvTransform.value.copy(_.matrix),V!==_||U!==_.version||D!==J.toneMapping)H.material.needsUpdate=!0,V=_,U=_.version,D=J.toneMapping;H.layers.enableAll(),z.unshift(H,H.geometry,H.material,0,0,null)}}function F(z,O){z.getRGB(S7,u$(J)),$.buffers.color.setClear(S7.r,S7.g,S7.b,O,K)}return{getClearColor:function(){return X},setClearColor:function(z,O=1){X.set(z),q=O,F(X,q)},getClearAlpha:function(){return q},setClearAlpha:function(z){q=z,F(X,q)},render:R,addToRenderList:E}}function TK(J,Z){let Q=J.getParameter(J.MAX_VERTEX_ATTRIBS),$={},W=U(null),Y=W,K=!1;function X(C,j,x,g,m){let a=!1,d=V(g,x,j);if(Y!==d)Y=d,H(Y.object);if(a=D(C,g,x,m),a)N(C,g,x,m);if(m!==null)Z.update(m,J.ELEMENT_ARRAY_BUFFER);if(a||K){if(K=!1,_(C,j,x,g),m!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Z.get(m).buffer)}}function q(){return J.createVertexArray()}function H(C){return J.bindVertexArray(C)}function G(C){return J.deleteVertexArray(C)}function V(C,j,x){let g=x.wireframe===!0,m=$[C.id];if(m===void 0)m={},$[C.id]=m;let a=m[j.id];if(a===void 0)a={},m[j.id]=a;let d=a[g];if(d===void 0)d=U(q()),a[g]=d;return d}function U(C){let j=[],x=[],g=[];for(let m=0;m<Q;m++)j[m]=0,x[m]=0,g[m]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:x,attributeDivisors:g,object:C,attributes:{},index:null}}function D(C,j,x,g){let m=Y.attributes,a=j.attributes,d=0,t=x.getAttributes();for(let n in t)if(t[n].location>=0){let N0=m[n],x0=a[n];if(x0===void 0){if(n==="instanceMatrix"&&C.instanceMatrix)x0=C.instanceMatrix;if(n==="instanceColor"&&C.instanceColor)x0=C.instanceColor}if(N0===void 0)return!0;if(N0.attribute!==x0)return!0;if(x0&&N0.data!==x0.data)return!0;d++}if(Y.attributesNum!==d)return!0;if(Y.index!==g)return!0;return!1}function N(C,j,x,g){let m={},a=j.attributes,d=0,t=x.getAttributes();for(let n in t)if(t[n].location>=0){let N0=a[n];if(N0===void 0){if(n==="instanceMatrix"&&C.instanceMatrix)N0=C.instanceMatrix;if(n==="instanceColor"&&C.instanceColor)N0=C.instanceColor}let x0={};if(x0.attribute=N0,N0&&N0.data)x0.data=N0.data;m[n]=x0,d++}Y.attributes=m,Y.attributesNum=d,Y.index=g}function R(){let C=Y.newAttributes;for(let j=0,x=C.length;j<x;j++)C[j]=0}function E(C){F(C,0)}function F(C,j){let{newAttributes:x,enabledAttributes:g,attributeDivisors:m}=Y;if(x[C]=1,g[C]===0)J.enableVertexAttribArray(C),g[C]=1;if(m[C]!==j)J.vertexAttribDivisor(C,j),m[C]=j}function z(){let{newAttributes:C,enabledAttributes:j}=Y;for(let x=0,g=j.length;x<g;x++)if(j[x]!==C[x])J.disableVertexAttribArray(x),j[x]=0}function O(C,j,x,g,m,a,d){if(d===!0)J.vertexAttribIPointer(C,j,x,m,a);else J.vertexAttribPointer(C,j,x,g,m,a)}function _(C,j,x,g){R();let m=g.attributes,a=x.getAttributes(),d=j.defaultAttributeValues;for(let t in a){let n=a[t];if(n.location>=0){let D0=m[t];if(D0===void 0){if(t==="instanceMatrix"&&C.instanceMatrix)D0=C.instanceMatrix;if(t==="instanceColor"&&C.instanceColor)D0=C.instanceColor}if(D0!==void 0){let{normalized:N0,itemSize:x0}=D0,a0=Z.get(D0);if(a0===void 0)continue;let{buffer:e,type:F0,bytesPerElement:o}=a0,W0=F0===J.INT||F0===J.UNSIGNED_INT||D0.gpuType===1013;if(D0.isInterleavedBufferAttribute){let s=D0.data,U0=s.stride,q0=D0.offset;if(s.isInstancedInterleavedBuffer){for(let S0=0;S0<n.locationSize;S0++)F(n.location+S0,s.meshPerAttribute);if(C.isInstancedMesh!==!0&&g._maxInstanceCount===void 0)g._maxInstanceCount=s.meshPerAttribute*s.count}else for(let S0=0;S0<n.locationSize;S0++)E(n.location+S0);J.bindBuffer(J.ARRAY_BUFFER,e);for(let S0=0;S0<n.locationSize;S0++)O(n.location+S0,x0/n.locationSize,F0,N0,U0*o,(q0+x0/n.locationSize*S0)*o,W0)}else{if(D0.isInstancedBufferAttribute){for(let s=0;s<n.locationSize;s++)F(n.location+s,D0.meshPerAttribute);if(C.isInstancedMesh!==!0&&g._maxInstanceCount===void 0)g._maxInstanceCount=D0.meshPerAttribute*D0.count}else for(let s=0;s<n.locationSize;s++)E(n.location+s);J.bindBuffer(J.ARRAY_BUFFER,e);for(let s=0;s<n.locationSize;s++)O(n.location+s,x0/n.locationSize,F0,N0,x0*o,x0/n.locationSize*s*o,W0)}}else if(d!==void 0){let N0=d[t];if(N0!==void 0)switch(N0.length){case 2:J.vertexAttrib2fv(n.location,N0);break;case 3:J.vertexAttrib3fv(n.location,N0);break;case 4:J.vertexAttrib4fv(n.location,N0);break;default:J.vertexAttrib1fv(n.location,N0)}}}}z()}function k(){S();for(let C in $){let j=$[C];for(let x in j){let g=j[x];for(let m in g)G(g[m].object),delete g[m];delete j[x]}delete $[C]}}function P(C){if($[C.id]===void 0)return;let j=$[C.id];for(let x in j){let g=j[x];for(let m in g)G(g[m].object),delete g[m];delete j[x]}delete $[C.id]}function L(C){for(let j in $){let x=$[j];if(x[C.id]===void 0)continue;let g=x[C.id];for(let m in g)G(g[m].object),delete g[m];delete x[C.id]}}function S(){if(B(),K=!0,Y===W)return;Y=W,H(Y.object)}function B(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:X,reset:S,resetDefaultState:B,dispose:k,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:R,enableAttribute:E,disableUnusedAttributes:z}}function SK(J,Z,Q){let $;function W(H){$=H}function Y(H,G){J.drawArrays($,H,G),Q.update(G,$,1)}function K(H,G,V){if(V===0)return;J.drawArraysInstanced($,H,G,V),Q.update(G,$,V)}function X(H,G,V){if(V===0)return;Z.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,H,0,G,0,V);let D=0;for(let N=0;N<V;N++)D+=G[N];Q.update(D,$,1)}function q(H,G,V,U){if(V===0)return;let D=Z.get("WEBGL_multi_draw");if(D===null)for(let N=0;N<H.length;N++)K(H[N],G[N],U[N]);else{D.multiDrawArraysInstancedWEBGL($,H,0,G,0,U,0,V);let N=0;for(let R=0;R<V;R++)N+=G[R]*U[R];Q.update(N,$,1)}}this.setMode=W,this.render=Y,this.renderInstances=K,this.renderMultiDraw=X,this.renderMultiDrawInstances=q}function vK(J,Z,Q,$){let W;function Y(){if(W!==void 0)return W;if(Z.has("EXT_texture_filter_anisotropic")===!0){let L=Z.get("EXT_texture_filter_anisotropic");W=J.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function K(L){if(L!==1023&&$.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(L){let S=L===1016&&(Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float"));if(L!==1009&&$.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==1015&&!S)return!1;return!0}function q(L){if(L==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";L="mediump"}if(L==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let H=Q.precision!==void 0?Q.precision:"highp",G=q(H);if(G!==H)console.warn("THREE.WebGLRenderer:",H,"not supported, using",G,"instead."),H=G;let V=Q.logarithmicDepthBuffer===!0,U=Q.reverseDepthBuffer===!0&&Z.has("EXT_clip_control"),D=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),N=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),E=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),F=J.getParameter(J.MAX_VERTEX_ATTRIBS),z=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),O=J.getParameter(J.MAX_VARYING_VECTORS),_=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),k=N>0,P=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Y,getMaxPrecision:q,textureFormatReadable:K,textureTypeReadable:X,precision:H,logarithmicDepthBuffer:V,reverseDepthBuffer:U,maxTextures:D,maxVertexTextures:N,maxTextureSize:R,maxCubemapSize:E,maxAttributes:F,maxVertexUniforms:z,maxVaryings:O,maxFragmentUniforms:_,vertexTextures:k,maxSamples:P}}function jK(J){let Z=this,Q=null,$=0,W=!1,Y=!1,K=new I5,X=new t0,q={value:null,needsUpdate:!1};this.uniform=q,this.numPlanes=0,this.numIntersection=0,this.init=function(V,U){let D=V.length!==0||U||$!==0||W;return W=U,$=V.length,D},this.beginShadows=function(){Y=!0,G(null)},this.endShadows=function(){Y=!1},this.setGlobalState=function(V,U){Q=G(V,U,0)},this.setState=function(V,U,D){let{clippingPlanes:N,clipIntersection:R,clipShadows:E}=V,F=J.get(V);if(!W||N===null||N.length===0||Y&&!E)if(Y)G(null);else H();else{let z=Y?0:$,O=z*4,_=F.clippingState||null;q.value=_,_=G(N,U,O,D);for(let k=0;k!==O;++k)_[k]=Q[k];F.clippingState=_,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=z}};function H(){if(q.value!==Q)q.value=Q,q.needsUpdate=$>0;Z.numPlanes=$,Z.numIntersection=0}function G(V,U,D,N){let R=V!==null?V.length:0,E=null;if(R!==0){if(E=q.value,N!==!0||E===null){let F=D+R*4,z=U.matrixWorldInverse;if(X.getNormalMatrix(z),E===null||E.length<F)E=new Float32Array(F);for(let O=0,_=D;O!==R;++O,_+=4)K.copy(V[O]).applyMatrix4(z,X),K.normal.toArray(E,_),E[_+3]=K.constant}q.value=E,q.needsUpdate=!0}return Z.numPlanes=R,Z.numIntersection=0,E}}function yK(J){let Z=new WeakMap;function Q(K,X){if(X===303)K.mapping=301;else if(X===304)K.mapping=302;return K}function $(K){if(K&&K.isTexture){let X=K.mapping;if(X===303||X===304)if(Z.has(K)){let q=Z.get(K).texture;return Q(q,K.mapping)}else{let q=K.image;if(q&&q.height>0){let H=new l$(q.height);return H.fromEquirectangularTexture(J,K),Z.set(K,H),K.addEventListener("dispose",W),Q(H.texture,K.mapping)}else return null}}return K}function W(K){let X=K.target;X.removeEventListener("dispose",W);let q=Z.get(X);if(q!==void 0)Z.delete(X),q.dispose()}function Y(){Z=new WeakMap}return{get:$,dispose:Y}}class n9 extends _Z{constructor(J=-1,Z=1,Q=1,$=-1,W=0.1,Y=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Z,this.top=Q,this.bottom=$,this.near=W,this.far=Y,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Z,Q,$,W,Y){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=Q,this.view.offsetY=$,this.view.width=W,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Z=(this.top-this.bottom)/(2*this.zoom),Q=(this.right+this.left)/2,$=(this.top+this.bottom)/2,W=Q-J,Y=Q+J,K=$+Z,X=$-Z;if(this.view!==null&&this.view.enabled){let q=(this.right-this.left)/this.view.fullWidth/this.zoom,H=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=q*this.view.offsetX,Y=W+q*this.view.width,K-=H*this.view.offsetY,X=K-H*this.view.height}this.projectionMatrix.makeOrthographic(W,Y,K,X,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.zoom=this.zoom,Z.object.left=this.left,Z.object.right=this.right,Z.object.top=this.top,Z.object.bottom=this.bottom,Z.object.near=this.near,Z.object.far=this.far,this.view!==null)Z.object.view=Object.assign({},this.view);return Z}}var $9=4,hQ=[0.125,0.215,0.35,0.446,0.526,0.582],_6=20,tJ=new n9,bQ=new _0,eJ=null,JZ=0,ZZ=0,QZ=!1,B6=(1+Math.sqrt(5))/2,r6=1/B6,pQ=[new I(-B6,r6,0),new I(B6,r6,0),new I(-r6,0,B6),new I(r6,0,B6),new I(0,B6,-r6),new I(0,B6,r6),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class g9{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Z=0,Q=0.1,$=100){eJ=this._renderer.getRenderTarget(),JZ=this._renderer.getActiveCubeFace(),ZZ=this._renderer.getActiveMipmapLevel(),QZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let W=this._allocateTargets();if(W.depthBuffer=!0,this._sceneToCubeUV(J,Q,$,W),Z>0)this._blur(W,0,0,Z);return this._applyPMREM(W),this._cleanup(W),W}fromEquirectangular(J,Z=null){return this._fromTexture(J,Z)}fromCubemap(J,Z=null){return this._fromTexture(J,Z)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=mQ(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=uQ(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(eJ,JZ,ZZ),this._renderer.xr.enabled=QZ,J.scissorTest=!1,v7(J,0,0,J.width,J.height)}_fromTexture(J,Z){if(J.mapping===301||J.mapping===302)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);eJ=this._renderer.getRenderTarget(),JZ=this._renderer.getActiveCubeFace(),ZZ=this._renderer.getActiveMipmapLevel(),QZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Q=Z||this._allocateTargets();return this._textureToCubeUV(J,Q),this._applyPMREM(Q),this._cleanup(Q),Q}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Z=4*this._cubeSize,Q={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},$=gQ(J,Z,Q);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Z){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=gQ(J,Z,Q);let{_lodMax:W}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fK(W)),this._blurMaterial=xK(W,J,Z)}return $}_compileMaterial(J){let Z=new Z0(this._lodPlanes[0],J);this._renderer.compile(Z,tJ)}_sceneToCubeUV(J,Z,Q,$){let K=new o8(90,1,Z,Q),X=[1,-1,1,1,1,1],q=[1,1,1,-1,-1,-1],H=this._renderer,G=H.autoClear,V=H.toneMapping;H.getClearColor(bQ),H.toneMapping=0,H.autoClear=!1;let U=new h8({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),D=new Z0(new A8,U),N=!1,R=J.background;if(R){if(R.isColor)U.color.copy(R),J.background=null,N=!0}else U.color.copy(bQ),N=!0;for(let E=0;E<6;E++){let F=E%3;if(F===0)K.up.set(0,X[E],0),K.lookAt(q[E],0,0);else if(F===1)K.up.set(0,0,X[E]),K.lookAt(0,q[E],0);else K.up.set(0,X[E],0),K.lookAt(0,0,q[E]);let z=this._cubeSize;if(v7($,F*z,E>2?z:0,z,z),H.setRenderTarget($),N)H.render(D,K);H.render(J,K)}D.geometry.dispose(),D.material.dispose(),H.toneMapping=V,H.autoClear=G,J.background=R}_textureToCubeUV(J,Z){let Q=this._renderer,$=J.mapping===301||J.mapping===302;if($){if(this._cubemapMaterial===null)this._cubemapMaterial=mQ();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=uQ();let W=$?this._cubemapMaterial:this._equirectMaterial,Y=new Z0(this._lodPlanes[0],W),K=W.uniforms;K.envMap.value=J;let X=this._cubeSize;v7(Z,0,0,3*X,2*X),Q.setRenderTarget(Z),Q.render(Y,tJ)}_applyPMREM(J){let Z=this._renderer,Q=Z.autoClear;Z.autoClear=!1;let $=this._lodPlanes.length;for(let W=1;W<$;W++){let Y=Math.sqrt(this._sigmas[W]*this._sigmas[W]-this._sigmas[W-1]*this._sigmas[W-1]),K=pQ[($-W-1)%pQ.length];this._blur(J,W-1,W,Y,K)}Z.autoClear=Q}_blur(J,Z,Q,$,W){let Y=this._pingPongRenderTarget;this._halfBlur(J,Y,Z,Q,$,"latitudinal",W),this._halfBlur(Y,J,Q,Q,$,"longitudinal",W)}_halfBlur(J,Z,Q,$,W,Y,K){let X=this._renderer,q=this._blurMaterial;if(Y!=="latitudinal"&&Y!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let H=3,G=new Z0(this._lodPlanes[$],q),V=q.uniforms,U=this._sizeLods[Q]-1,D=isFinite(W)?Math.PI/(2*U):2*Math.PI/(2*_6-1),N=W/D,R=isFinite(W)?1+Math.floor(H*N):_6;if(R>_6)console.warn(`sigmaRadians, ${W}, is too large and will clip, as it requested ${R} samples when the maximum is set to ${_6}`);let E=[],F=0;for(let P=0;P<_6;++P){let L=P/N,S=Math.exp(-L*L/2);if(E.push(S),P===0)F+=S;else if(P<R)F+=2*S}for(let P=0;P<E.length;P++)E[P]=E[P]/F;if(V.envMap.value=J.texture,V.samples.value=R,V.weights.value=E,V.latitudinal.value=Y==="latitudinal",K)V.poleAxis.value=K;let{_lodMax:z}=this;V.dTheta.value=D,V.mipInt.value=z-Q;let O=this._sizeLods[$],_=3*O*($>z-$9?$-z+$9:0),k=4*(this._cubeSize-O);v7(Z,_,k,3*O,2*O),X.setRenderTarget(Z),X.render(G,tJ)}}function fK(J){let Z=[],Q=[],$=[],W=J,Y=J-$9+1+hQ.length;for(let K=0;K<Y;K++){let X=Math.pow(2,W);Q.push(X);let q=1/X;if(K>J-$9)q=hQ[K-J+$9-1];else if(K===0)q=0;$.push(q);let H=1/(X-2),G=-H,V=1+H,U=[G,G,V,G,V,V,G,G,V,V,G,V],D=6,N=6,R=3,E=2,F=1,z=new Float32Array(R*N*D),O=new Float32Array(E*N*D),_=new Float32Array(F*N*D);for(let P=0;P<D;P++){let L=P%3*2/3-1,S=P>2?0:-1,B=[L,S,0,L+0.6666666666666666,S,0,L+0.6666666666666666,S+1,0,L,S,0,L+0.6666666666666666,S+1,0,L,S+1,0];z.set(B,R*N*P),O.set(U,E*N*P);let C=[P,P,P,P,P,P];_.set(C,F*N*P)}let k=new q8;if(k.setAttribute("position",new B8(z,R)),k.setAttribute("uv",new B8(O,E)),k.setAttribute("faceIndex",new B8(_,F)),Z.push(k),W>$9)W--}return{lodPlanes:Z,sizeLods:Q,sigmas:$}}function gQ(J,Z,Q){let $=new d8(J,Z,Q);return $.texture.mapping=306,$.texture.name="PMREM.cubeUv",$.scissorTest=!0,$}function v7(J,Z,Q,$,W){J.viewport.set(Z,Q,$,W),J.scissor.set(Z,Q,$,W)}function xK(J,Z,Q){let $=new Float32Array(_6),W=new I(0,1,0);return new P8({name:"SphericalGaussianBlur",defines:{n:_6,CUBEUV_TEXEL_WIDTH:1/Z,CUBEUV_TEXEL_HEIGHT:1/Q,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:$},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:W}},vertexShader:CZ(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function uQ(){return new P8({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:CZ(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function mQ(){return new P8({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:CZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function CZ(){return`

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
	`}function hK(J){let Z=new WeakMap,Q=null;function $(X){if(X&&X.isTexture){let q=X.mapping,H=q===303||q===304,G=q===301||q===302;if(H||G){let V=Z.get(X),U=V!==void 0?V.texture.pmremVersion:0;if(X.isRenderTargetTexture&&X.pmremVersion!==U){if(Q===null)Q=new g9(J);return V=H?Q.fromEquirectangular(X,V):Q.fromCubemap(X,V),V.texture.pmremVersion=X.pmremVersion,Z.set(X,V),V.texture}else if(V!==void 0)return V.texture;else{let D=X.image;if(H&&D&&D.height>0||G&&D&&W(D)){if(Q===null)Q=new g9(J);return V=H?Q.fromEquirectangular(X):Q.fromCubemap(X),V.texture.pmremVersion=X.pmremVersion,Z.set(X,V),X.addEventListener("dispose",Y),V.texture}else return null}}}return X}function W(X){let q=0,H=6;for(let G=0;G<H;G++)if(X[G]!==void 0)q++;return q===H}function Y(X){let q=X.target;q.removeEventListener("dispose",Y);let H=Z.get(q);if(H!==void 0)Z.delete(q),H.dispose()}function K(){if(Z=new WeakMap,Q!==null)Q.dispose(),Q=null}return{get:$,dispose:K}}function bK(J){let Z={};function Q($){if(Z[$]!==void 0)return Z[$];let W;switch($){case"WEBGL_depth_texture":W=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":W=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":W=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":W=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:W=J.getExtension($)}return Z[$]=W,W}return{has:function($){return Q($)!==null},init:function(){Q("EXT_color_buffer_float"),Q("WEBGL_clip_cull_distance"),Q("OES_texture_float_linear"),Q("EXT_color_buffer_half_float"),Q("WEBGL_multisampled_render_to_texture"),Q("WEBGL_render_shared_exponent")},get:function($){let W=Q($);if(W===null)v9("THREE.WebGLRenderer: "+$+" extension not supported.");return W}}}function pK(J,Z,Q,$){let W={},Y=new WeakMap;function K(V){let U=V.target;if(U.index!==null)Z.remove(U.index);for(let N in U.attributes)Z.remove(U.attributes[N]);for(let N in U.morphAttributes){let R=U.morphAttributes[N];for(let E=0,F=R.length;E<F;E++)Z.remove(R[E])}U.removeEventListener("dispose",K),delete W[U.id];let D=Y.get(U);if(D)Z.remove(D),Y.delete(U);if($.releaseStatesOfGeometry(U),U.isInstancedBufferGeometry===!0)delete U._maxInstanceCount;Q.memory.geometries--}function X(V,U){if(W[U.id]===!0)return U;return U.addEventListener("dispose",K),W[U.id]=!0,Q.memory.geometries++,U}function q(V){let U=V.attributes;for(let N in U)Z.update(U[N],J.ARRAY_BUFFER);let D=V.morphAttributes;for(let N in D){let R=D[N];for(let E=0,F=R.length;E<F;E++)Z.update(R[E],J.ARRAY_BUFFER)}}function H(V){let U=[],D=V.index,N=V.attributes.position,R=0;if(D!==null){let z=D.array;R=D.version;for(let O=0,_=z.length;O<_;O+=3){let k=z[O+0],P=z[O+1],L=z[O+2];U.push(k,P,P,L,L,k)}}else if(N!==void 0){let z=N.array;R=N.version;for(let O=0,_=z.length/3-1;O<_;O+=3){let k=O+0,P=O+1,L=O+2;U.push(k,P,P,L,L,k)}}else return;let E=new((x$(U))?BZ:zZ)(U,1);E.version=R;let F=Y.get(V);if(F)Z.remove(F);Y.set(V,E)}function G(V){let U=Y.get(V);if(U){let D=V.index;if(D!==null){if(U.version<D.version)H(V)}}else H(V);return Y.get(V)}return{get:X,update:q,getWireframeAttribute:G}}function gK(J,Z,Q){let $;function W(U){$=U}let Y,K;function X(U){Y=U.type,K=U.bytesPerElement}function q(U,D){J.drawElements($,D,Y,U*K),Q.update(D,$,1)}function H(U,D,N){if(N===0)return;J.drawElementsInstanced($,D,Y,U*K,N),Q.update(D,$,N)}function G(U,D,N){if(N===0)return;Z.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,D,0,Y,U,0,N);let E=0;for(let F=0;F<N;F++)E+=D[F];Q.update(E,$,1)}function V(U,D,N,R){if(N===0)return;let E=Z.get("WEBGL_multi_draw");if(E===null)for(let F=0;F<U.length;F++)H(U[F]/K,D[F],R[F]);else{E.multiDrawElementsInstancedWEBGL($,D,0,Y,U,0,R,0,N);let F=0;for(let z=0;z<N;z++)F+=D[z]*R[z];Q.update(F,$,1)}}this.setMode=W,this.setIndex=X,this.render=q,this.renderInstances=H,this.renderMultiDraw=G,this.renderMultiDrawInstances=V}function uK(J){let Z={geometries:0,textures:0},Q={frame:0,calls:0,triangles:0,points:0,lines:0};function $(Y,K,X){switch(Q.calls++,K){case J.TRIANGLES:Q.triangles+=X*(Y/3);break;case J.LINES:Q.lines+=X*(Y/2);break;case J.LINE_STRIP:Q.lines+=X*(Y-1);break;case J.LINE_LOOP:Q.lines+=X*Y;break;case J.POINTS:Q.points+=X*Y;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",K);break}}function W(){Q.calls=0,Q.triangles=0,Q.points=0,Q.lines=0}return{memory:Z,render:Q,programs:null,autoReset:!0,reset:W,update:$}}function mK(J,Z,Q){let $=new WeakMap,W=new F8;function Y(K,X,q){let H=K.morphTargetInfluences,G=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,V=G!==void 0?G.length:0,U=$.get(X);if(U===void 0||U.count!==V){let B=function(){L.dispose(),$.delete(X),X.removeEventListener("dispose",B)};if(U!==void 0)U.texture.dispose();let D=X.morphAttributes.position!==void 0,N=X.morphAttributes.normal!==void 0,R=X.morphAttributes.color!==void 0,E=X.morphAttributes.position||[],F=X.morphAttributes.normal||[],z=X.morphAttributes.color||[],O=0;if(D===!0)O=1;if(N===!0)O=2;if(R===!0)O=3;let _=X.attributes.position.count*O,k=1;if(_>Z.maxTextureSize)k=Math.ceil(_/Z.maxTextureSize),_=Z.maxTextureSize;let P=new Float32Array(_*k*4*V),L=new MZ(P,_,k,V);L.type=1015,L.needsUpdate=!0;let S=O*4;for(let C=0;C<V;C++){let j=E[C],x=F[C],g=z[C],m=_*k*4*C;for(let a=0;a<j.count;a++){let d=a*S;if(D===!0)W.fromBufferAttribute(j,a),P[m+d+0]=W.x,P[m+d+1]=W.y,P[m+d+2]=W.z,P[m+d+3]=0;if(N===!0)W.fromBufferAttribute(x,a),P[m+d+4]=W.x,P[m+d+5]=W.y,P[m+d+6]=W.z,P[m+d+7]=0;if(R===!0)W.fromBufferAttribute(g,a),P[m+d+8]=W.x,P[m+d+9]=W.y,P[m+d+10]=W.z,P[m+d+11]=g.itemSize===4?W.w:1}}U={count:V,texture:L,size:new i(_,k)},$.set(X,U),X.addEventListener("dispose",B)}if(K.isInstancedMesh===!0&&K.morphTexture!==null)q.getUniforms().setValue(J,"morphTexture",K.morphTexture,Q);else{let D=0;for(let R=0;R<H.length;R++)D+=H[R];let N=X.morphTargetsRelative?1:1-D;q.getUniforms().setValue(J,"morphTargetBaseInfluence",N),q.getUniforms().setValue(J,"morphTargetInfluences",H)}q.getUniforms().setValue(J,"morphTargetsTexture",U.texture,Q),q.getUniforms().setValue(J,"morphTargetsTextureSize",U.size)}return{update:Y}}function lK(J,Z,Q,$){let W=new WeakMap;function Y(q){let H=$.render.frame,G=q.geometry,V=Z.get(q,G);if(W.get(V)!==H)Z.update(V),W.set(V,H);if(q.isInstancedMesh){if(q.hasEventListener("dispose",X)===!1)q.addEventListener("dispose",X);if(W.get(q)!==H){if(Q.update(q.instanceMatrix,J.ARRAY_BUFFER),q.instanceColor!==null)Q.update(q.instanceColor,J.ARRAY_BUFFER);W.set(q,H)}}if(q.isSkinnedMesh){let U=q.skeleton;if(W.get(U)!==H)U.update(),W.set(U,H)}return V}function K(){W=new WeakMap}function X(q){let H=q.target;if(H.removeEventListener("dispose",X),Q.remove(H.instanceMatrix),H.instanceColor!==null)Q.remove(H.instanceColor)}return{update:Y,dispose:K}}class PZ extends l8{constructor(J,Z,Q,$,W,Y,K,X,q,H=1026){if(H!==1026&&H!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(Q===void 0&&H===1026)Q=1014;if(Q===void 0&&H===1027)Q=1020;super(null,$,W,Y,K,X,H,Q,q);this.isDepthTexture=!0,this.image={width:J,height:Z},this.magFilter=K!==void 0?K:1003,this.minFilter=X!==void 0?X:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Z=super.toJSON(J);if(this.compareFunction!==null)Z.compareFunction=this.compareFunction;return Z}}var c$=new l8,lQ=new PZ(1,1),n$=new MZ,s$=new p$,o$=new LZ,dQ=[],cQ=[],nQ=new Float32Array(16),sQ=new Float32Array(9),oQ=new Float32Array(4);function X9(J,Z,Q){let $=J[0];if($<=0||$>0)return J;let W=Z*Q,Y=dQ[W];if(Y===void 0)Y=new Float32Array(W),dQ[W]=Y;if(Z!==0){$.toArray(Y,0);for(let K=1,X=0;K!==Z;++K)X+=Q,J[K].toArray(Y,X)}return Y}function T8(J,Z){if(J.length!==Z.length)return!1;for(let Q=0,$=J.length;Q<$;Q++)if(J[Q]!==Z[Q])return!1;return!0}function S8(J,Z){for(let Q=0,$=Z.length;Q<$;Q++)J[Q]=Z[Q]}function KJ(J,Z){let Q=cQ[Z];if(Q===void 0)Q=new Int32Array(Z),cQ[Z]=Q;for(let $=0;$!==Z;++$)Q[$]=J.allocateTextureUnit();return Q}function dK(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1f(this.addr,Z),Q[0]=Z}function cK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2f(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(T8(Q,Z))return;J.uniform2fv(this.addr,Z),S8(Q,Z)}}function nK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3f(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else if(Z.r!==void 0){if(Q[0]!==Z.r||Q[1]!==Z.g||Q[2]!==Z.b)J.uniform3f(this.addr,Z.r,Z.g,Z.b),Q[0]=Z.r,Q[1]=Z.g,Q[2]=Z.b}else{if(T8(Q,Z))return;J.uniform3fv(this.addr,Z),S8(Q,Z)}}function sK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4f(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(T8(Q,Z))return;J.uniform4fv(this.addr,Z),S8(Q,Z)}}function oK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(T8(Q,Z))return;J.uniformMatrix2fv(this.addr,!1,Z),S8(Q,Z)}else{if(T8(Q,$))return;oQ.set($),J.uniformMatrix2fv(this.addr,!1,oQ),S8(Q,$)}}function iK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(T8(Q,Z))return;J.uniformMatrix3fv(this.addr,!1,Z),S8(Q,Z)}else{if(T8(Q,$))return;sQ.set($),J.uniformMatrix3fv(this.addr,!1,sQ),S8(Q,$)}}function aK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(T8(Q,Z))return;J.uniformMatrix4fv(this.addr,!1,Z),S8(Q,Z)}else{if(T8(Q,$))return;nQ.set($),J.uniformMatrix4fv(this.addr,!1,nQ),S8(Q,$)}}function rK(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1i(this.addr,Z),Q[0]=Z}function tK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2i(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(T8(Q,Z))return;J.uniform2iv(this.addr,Z),S8(Q,Z)}}function eK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3i(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else{if(T8(Q,Z))return;J.uniform3iv(this.addr,Z),S8(Q,Z)}}function JX(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4i(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(T8(Q,Z))return;J.uniform4iv(this.addr,Z),S8(Q,Z)}}function ZX(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1ui(this.addr,Z),Q[0]=Z}function QX(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2ui(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(T8(Q,Z))return;J.uniform2uiv(this.addr,Z),S8(Q,Z)}}function $X(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3ui(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else{if(T8(Q,Z))return;J.uniform3uiv(this.addr,Z),S8(Q,Z)}}function WX(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4ui(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(T8(Q,Z))return;J.uniform4uiv(this.addr,Z),S8(Q,Z)}}function YX(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;let Y;if(this.type===J.SAMPLER_2D_SHADOW)lQ.compareFunction=515,Y=lQ;else Y=c$;Q.setTexture2D(Z||Y,W)}function KX(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTexture3D(Z||s$,W)}function XX(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTextureCube(Z||o$,W)}function HX(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTexture2DArray(Z||n$,W)}function qX(J){switch(J){case 5126:return dK;case 35664:return cK;case 35665:return nK;case 35666:return sK;case 35674:return oK;case 35675:return iK;case 35676:return aK;case 5124:case 35670:return rK;case 35667:case 35671:return tK;case 35668:case 35672:return eK;case 35669:case 35673:return JX;case 5125:return ZX;case 36294:return QX;case 36295:return $X;case 36296:return WX;case 35678:case 36198:case 36298:case 36306:case 35682:return YX;case 35679:case 36299:case 36307:return KX;case 35680:case 36300:case 36308:case 36293:return XX;case 36289:case 36303:case 36311:case 36292:return HX}}function GX(J,Z){J.uniform1fv(this.addr,Z)}function UX(J,Z){let Q=X9(Z,this.size,2);J.uniform2fv(this.addr,Q)}function VX(J,Z){let Q=X9(Z,this.size,3);J.uniform3fv(this.addr,Q)}function FX(J,Z){let Q=X9(Z,this.size,4);J.uniform4fv(this.addr,Q)}function DX(J,Z){let Q=X9(Z,this.size,4);J.uniformMatrix2fv(this.addr,!1,Q)}function EX(J,Z){let Q=X9(Z,this.size,9);J.uniformMatrix3fv(this.addr,!1,Q)}function NX(J,Z){let Q=X9(Z,this.size,16);J.uniformMatrix4fv(this.addr,!1,Q)}function OX(J,Z){J.uniform1iv(this.addr,Z)}function RX(J,Z){J.uniform2iv(this.addr,Z)}function MX(J,Z){J.uniform3iv(this.addr,Z)}function zX(J,Z){J.uniform4iv(this.addr,Z)}function BX(J,Z){J.uniform1uiv(this.addr,Z)}function _X(J,Z){J.uniform2uiv(this.addr,Z)}function LX(J,Z){J.uniform3uiv(this.addr,Z)}function CX(J,Z){J.uniform4uiv(this.addr,Z)}function PX(J,Z,Q){let $=this.cache,W=Z.length,Y=KJ(Q,W);if(!T8($,Y))J.uniform1iv(this.addr,Y),S8($,Y);for(let K=0;K!==W;++K)Q.setTexture2D(Z[K]||c$,Y[K])}function AX(J,Z,Q){let $=this.cache,W=Z.length,Y=KJ(Q,W);if(!T8($,Y))J.uniform1iv(this.addr,Y),S8($,Y);for(let K=0;K!==W;++K)Q.setTexture3D(Z[K]||s$,Y[K])}function kX(J,Z,Q){let $=this.cache,W=Z.length,Y=KJ(Q,W);if(!T8($,Y))J.uniform1iv(this.addr,Y),S8($,Y);for(let K=0;K!==W;++K)Q.setTextureCube(Z[K]||o$,Y[K])}function IX(J,Z,Q){let $=this.cache,W=Z.length,Y=KJ(Q,W);if(!T8($,Y))J.uniform1iv(this.addr,Y),S8($,Y);for(let K=0;K!==W;++K)Q.setTexture2DArray(Z[K]||n$,Y[K])}function wX(J){switch(J){case 5126:return GX;case 35664:return UX;case 35665:return VX;case 35666:return FX;case 35674:return DX;case 35675:return EX;case 35676:return NX;case 5124:case 35670:return OX;case 35667:case 35671:return RX;case 35668:case 35672:return MX;case 35669:case 35673:return zX;case 5125:return BX;case 36294:return _X;case 36295:return LX;case 36296:return CX;case 35678:case 36198:case 36298:case 36306:case 35682:return PX;case 35679:case 36299:case 36307:return AX;case 35680:case 36300:case 36308:case 36293:return kX;case 36289:case 36303:case 36311:case 36292:return IX}}class i${constructor(J,Z,Q){this.id=J,this.addr=Q,this.cache=[],this.type=Z.type,this.setValue=qX(Z.type)}}class a${constructor(J,Z,Q){this.id=J,this.addr=Q,this.cache=[],this.type=Z.type,this.size=Z.size,this.setValue=wX(Z.type)}}class r${constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Z,Q){let $=this.seq;for(let W=0,Y=$.length;W!==Y;++W){let K=$[W];K.setValue(J,Z[K.id],Q)}}}var $Z=/(\w+)(\])?(\[|\.)?/g;function iQ(J,Z){J.seq.push(Z),J.map[Z.id]=Z}function TX(J,Z,Q){let $=J.name,W=$.length;$Z.lastIndex=0;while(!0){let Y=$Z.exec($),K=$Z.lastIndex,X=Y[1],q=Y[2]==="]",H=Y[3];if(q)X=X|0;if(H===void 0||H==="["&&K+2===W){iQ(Q,H===void 0?new i$(X,J,Z):new a$(X,J,Z));break}else{let V=Q.map[X];if(V===void 0)V=new r$(X),iQ(Q,V);Q=V}}}class x9{constructor(J,Z){this.seq=[],this.map={};let Q=J.getProgramParameter(Z,J.ACTIVE_UNIFORMS);for(let $=0;$<Q;++$){let W=J.getActiveUniform(Z,$),Y=J.getUniformLocation(Z,W.name);TX(W,Y,this)}}setValue(J,Z,Q,$){let W=this.map[Z];if(W!==void 0)W.setValue(J,Q,$)}setOptional(J,Z,Q){let $=Z[Q];if($!==void 0)this.setValue(J,Q,$)}static upload(J,Z,Q,$){for(let W=0,Y=Z.length;W!==Y;++W){let K=Z[W],X=Q[K.id];if(X.needsUpdate!==!1)K.setValue(J,X.value,$)}}static seqWithValue(J,Z){let Q=[];for(let $=0,W=J.length;$!==W;++$){let Y=J[$];if(Y.id in Z)Q.push(Y)}return Q}}function aQ(J,Z,Q){let $=J.createShader(Z);return J.shaderSource($,Q),J.compileShader($),$}var SX=37297,vX=0;function jX(J,Z){let Q=J.split(`
`),$=[],W=Math.max(Z-6,0),Y=Math.min(Z+6,Q.length);for(let K=W;K<Y;K++){let X=K+1;$.push(`${X===Z?">":" "} ${X}: ${Q[K]}`)}return $.join(`
`)}var rQ=new t0;function yX(J){$8._getMatrix(rQ,$8.workingColorSpace,J);let Z=`mat3( ${rQ.elements.map((Q)=>Q.toFixed(4))} )`;switch($8.getTransfer(J)){case"linear":return[Z,"LinearTransferOETF"];case"srgb":return[Z,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Z,"LinearTransferOETF"]}}function tQ(J,Z,Q){let $=J.getShaderParameter(Z,J.COMPILE_STATUS),W=J.getShaderInfoLog(Z).trim();if($&&W==="")return"";let Y=/ERROR: 0:(\d+)/.exec(W);if(Y){let K=parseInt(Y[1]);return Q.toUpperCase()+`

`+W+`

`+jX(J.getShaderSource(Z),K)}else return W}function fX(J,Z){let Q=yX(Z);return[`vec4 ${J}( vec4 value ) {`,`	return ${Q[1]}( vec4( value.rgb * ${Q[0]}, value.a ) );`,"}"].join(`
`)}function xX(J,Z){let Q;switch(Z){case 1:Q="Linear";break;case 2:Q="Reinhard";break;case 3:Q="Cineon";break;case 4:Q="ACESFilmic";break;case 6:Q="AgX";break;case 7:Q="Neutral";break;case 5:Q="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Z),Q="Linear"}return"vec3 "+J+"( vec3 color ) { return "+Q+"ToneMapping( color ); }"}var j7=new I;function hX(){$8.getLuminanceCoefficients(j7);let J=j7.x.toFixed(4),Z=j7.y.toFixed(4),Q=j7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Z}, ${Q} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function bX(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(j9).join(`
`)}function pX(J){let Z=[];for(let Q in J){let $=J[Q];if($===!1)continue;Z.push("#define "+Q+" "+$)}return Z.join(`
`)}function gX(J,Z){let Q={},$=J.getProgramParameter(Z,J.ACTIVE_ATTRIBUTES);for(let W=0;W<$;W++){let Y=J.getActiveAttrib(Z,W),K=Y.name,X=1;if(Y.type===J.FLOAT_MAT2)X=2;if(Y.type===J.FLOAT_MAT3)X=3;if(Y.type===J.FLOAT_MAT4)X=4;Q[K]={type:Y.type,location:J.getAttribLocation(Z,K),locationSize:X}}return Q}function j9(J){return J!==""}function eQ(J,Z){let Q=Z.numSpotLightShadows+Z.numSpotLightMaps-Z.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Z.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Z.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Z.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Q).replace(/NUM_RECT_AREA_LIGHTS/g,Z.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Z.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Z.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Z.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Z.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Z.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Z.numPointLightShadows)}function J$(J,Z){return J.replace(/NUM_CLIPPING_PLANES/g,Z.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Z.numClippingPlanes-Z.numClipIntersection)}var uX=/^[ \t]*#include +<([\w\d./]+)>/gm;function UZ(J){return J.replace(uX,lX)}var mX=new Map;function lX(J,Z){let Q=J8[Z];if(Q===void 0){let $=mX.get(Z);if($!==void 0)Q=J8[$],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Z,$);else throw Error("Can not resolve #include <"+Z+">")}return UZ(Q)}var dX=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Z$(J){return J.replace(dX,cX)}function cX(J,Z,Q,$){let W="";for(let Y=parseInt(Z);Y<parseInt(Q);Y++)W+=$.replace(/\[\s*i\s*\]/g,"[ "+Y+" ]").replace(/UNROLLED_LOOP_INDEX/g,Y);return W}function Q$(J){let Z=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Z}function nX(J){let Z="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===1)Z="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===2)Z="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===3)Z="SHADOWMAP_TYPE_VSM";return Z}function sX(J){let Z="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case 301:case 302:Z="ENVMAP_TYPE_CUBE";break;case 306:Z="ENVMAP_TYPE_CUBE_UV";break}return Z}function oX(J){let Z="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case 302:Z="ENVMAP_MODE_REFRACTION";break}return Z}function iX(J){let Z="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case 0:Z="ENVMAP_BLENDING_MULTIPLY";break;case 1:Z="ENVMAP_BLENDING_MIX";break;case 2:Z="ENVMAP_BLENDING_ADD";break}return Z}function aX(J){let Z=J.envMapCubeUVHeight;if(Z===null)return null;let Q=Math.log2(Z)-2,$=1/Z;return{texelWidth:1/(3*Math.max(Math.pow(2,Q),112)),texelHeight:$,maxMip:Q}}function rX(J,Z,Q,$){let W=J.getContext(),Y=Q.defines,K=Q.vertexShader,X=Q.fragmentShader,q=nX(Q),H=sX(Q),G=oX(Q),V=iX(Q),U=aX(Q),D=bX(Q),N=pX(Y),R=W.createProgram(),E,F,z=Q.glslVersion?"#version "+Q.glslVersion+`
`:"";if(Q.isRawShaderMaterial){if(E=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N].filter(j9).join(`
`),E.length>0)E+=`
`;if(F=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N].filter(j9).join(`
`),F.length>0)F+=`
`}else E=[Q$(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N,Q.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Q.batching?"#define USE_BATCHING":"",Q.batchingColor?"#define USE_BATCHING_COLOR":"",Q.instancing?"#define USE_INSTANCING":"",Q.instancingColor?"#define USE_INSTANCING_COLOR":"",Q.instancingMorph?"#define USE_INSTANCING_MORPH":"",Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.map?"#define USE_MAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+G:"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.displacementMap?"#define USE_DISPLACEMENTMAP":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.mapUv?"#define MAP_UV "+Q.mapUv:"",Q.alphaMapUv?"#define ALPHAMAP_UV "+Q.alphaMapUv:"",Q.lightMapUv?"#define LIGHTMAP_UV "+Q.lightMapUv:"",Q.aoMapUv?"#define AOMAP_UV "+Q.aoMapUv:"",Q.emissiveMapUv?"#define EMISSIVEMAP_UV "+Q.emissiveMapUv:"",Q.bumpMapUv?"#define BUMPMAP_UV "+Q.bumpMapUv:"",Q.normalMapUv?"#define NORMALMAP_UV "+Q.normalMapUv:"",Q.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Q.displacementMapUv:"",Q.metalnessMapUv?"#define METALNESSMAP_UV "+Q.metalnessMapUv:"",Q.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Q.roughnessMapUv:"",Q.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Q.anisotropyMapUv:"",Q.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Q.clearcoatMapUv:"",Q.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Q.clearcoatNormalMapUv:"",Q.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Q.clearcoatRoughnessMapUv:"",Q.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Q.iridescenceMapUv:"",Q.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Q.iridescenceThicknessMapUv:"",Q.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Q.sheenColorMapUv:"",Q.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Q.sheenRoughnessMapUv:"",Q.specularMapUv?"#define SPECULARMAP_UV "+Q.specularMapUv:"",Q.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Q.specularColorMapUv:"",Q.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Q.specularIntensityMapUv:"",Q.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Q.transmissionMapUv:"",Q.thicknessMapUv?"#define THICKNESSMAP_UV "+Q.thicknessMapUv:"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.flatShading?"#define FLAT_SHADED":"",Q.skinning?"#define USE_SKINNING":"",Q.morphTargets?"#define USE_MORPHTARGETS":"",Q.morphNormals&&Q.flatShading===!1?"#define USE_MORPHNORMALS":"",Q.morphColors?"#define USE_MORPHCOLORS":"",Q.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Q.morphTextureStride:"",Q.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Q.morphTargetsCount:"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+q:"",Q.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(j9).join(`
`),F=[Q$(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N,Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Q.map?"#define USE_MAP":"",Q.matcap?"#define USE_MATCAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+H:"",Q.envMap?"#define "+G:"",Q.envMap?"#define "+V:"",U?"#define CUBEUV_TEXEL_WIDTH "+U.texelWidth:"",U?"#define CUBEUV_TEXEL_HEIGHT "+U.texelHeight:"",U?"#define CUBEUV_MAX_MIP "+U.maxMip+".0":"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoat?"#define USE_CLEARCOAT":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.dispersion?"#define USE_DISPERSION":"",Q.iridescence?"#define USE_IRIDESCENCE":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaTest?"#define USE_ALPHATEST":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.sheen?"#define USE_SHEEN":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors||Q.instancingColor||Q.batchingColor?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.gradientMap?"#define USE_GRADIENTMAP":"",Q.flatShading?"#define FLAT_SHADED":"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+q:"",Q.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Q.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Q.toneMapping!==0?"#define TONE_MAPPING":"",Q.toneMapping!==0?J8.tonemapping_pars_fragment:"",Q.toneMapping!==0?xX("toneMapping",Q.toneMapping):"",Q.dithering?"#define DITHERING":"",Q.opaque?"#define OPAQUE":"",J8.colorspace_pars_fragment,fX("linearToOutputTexel",Q.outputColorSpace),hX(),Q.useDepthPacking?"#define DEPTH_PACKING "+Q.depthPacking:"",`
`].filter(j9).join(`
`);if(K=UZ(K),K=eQ(K,Q),K=J$(K,Q),X=UZ(X),X=eQ(X,Q),X=J$(X,Q),K=Z$(K),X=Z$(X),Q.isRawShaderMaterial!==!0)z=`#version 300 es
`,E=[D,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,F=["#define varying in",Q.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",Q.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let O=z+E+K,_=z+F+X,k=aQ(W,W.VERTEX_SHADER,O),P=aQ(W,W.FRAGMENT_SHADER,_);if(W.attachShader(R,k),W.attachShader(R,P),Q.index0AttributeName!==void 0)W.bindAttribLocation(R,0,Q.index0AttributeName);else if(Q.morphTargets===!0)W.bindAttribLocation(R,0,"position");W.linkProgram(R);function L(j){if(J.debug.checkShaderErrors){let x=W.getProgramInfoLog(R).trim(),g=W.getShaderInfoLog(k).trim(),m=W.getShaderInfoLog(P).trim(),a=!0,d=!0;if(W.getProgramParameter(R,W.LINK_STATUS)===!1)if(a=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,R,k,P);else{let t=tQ(W,k,"vertex"),n=tQ(W,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(R,W.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+x+`
`+t+`
`+n)}else if(x!=="")console.warn("THREE.WebGLProgram: Program Info Log:",x);else if(g===""||m==="")d=!1;if(d)j.diagnostics={runnable:a,programLog:x,vertexShader:{log:g,prefix:E},fragmentShader:{log:m,prefix:F}}}W.deleteShader(k),W.deleteShader(P),S=new x9(W,R),B=gX(W,R)}let S;this.getUniforms=function(){if(S===void 0)L(this);return S};let B;this.getAttributes=function(){if(B===void 0)L(this);return B};let C=Q.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=W.getProgramParameter(R,SX);return C},this.destroy=function(){$.releaseStatesOfProgram(this),W.deleteProgram(R),this.program=void 0},this.type=Q.shaderType,this.name=Q.shaderName,this.id=vX++,this.cacheKey=Z,this.usedTimes=1,this.program=R,this.vertexShader=k,this.fragmentShader=P,this}var tX=0;class t${constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Z,fragmentShader:Q}=J,$=this._getShaderStage(Z),W=this._getShaderStage(Q),Y=this._getShaderCacheForMaterial(J);if(Y.has($)===!1)Y.add($),$.usedTimes++;if(Y.has(W)===!1)Y.add(W),W.usedTimes++;return this}remove(J){let Z=this.materialCache.get(J);for(let Q of Z)if(Q.usedTimes--,Q.usedTimes===0)this.shaderCache.delete(Q.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Z=this.materialCache,Q=Z.get(J);if(Q===void 0)Q=new Set,Z.set(J,Q);return Q}_getShaderStage(J){let Z=this.shaderCache,Q=Z.get(J);if(Q===void 0)Q=new e$(J),Z.set(J,Q);return Q}}class e${constructor(J){this.id=tX++,this.code=J,this.usedTimes=0}}function eX(J,Z,Q,$,W,Y,K){let X=new WJ,q=new t$,H=new Set,G=[],V=W.logarithmicDepthBuffer,U=W.vertexTextures,D=W.precision,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(B){if(H.add(B),B===0)return"uv";return`uv${B}`}function E(B,C,j,x,g){let m=x.fog,a=g.geometry,d=B.isMeshStandardMaterial?x.environment:null,t=(B.isMeshStandardMaterial?Q:Z).get(B.envMap||d),n=!!t&&t.mapping===306?t.image.height:null,D0=N[B.type];if(B.precision!==null){if(D=W.getMaxPrecision(B.precision),D!==B.precision)console.warn("THREE.WebGLProgram.getParameters:",B.precision,"not supported, using",D,"instead.")}let N0=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,x0=N0!==void 0?N0.length:0,a0=0;if(a.morphAttributes.position!==void 0)a0=1;if(a.morphAttributes.normal!==void 0)a0=2;if(a.morphAttributes.color!==void 0)a0=3;let e,F0,o,W0;if(D0){let K8=w5[D0];e=K8.vertexShader,F0=K8.fragmentShader}else e=B.vertexShader,F0=B.fragmentShader,q.update(B),o=q.getVertexShaderID(B),W0=q.getFragmentShaderID(B);let s=J.getRenderTarget(),U0=J.state.buffers.depth.getReversed(),q0=g.isInstancedMesh===!0,S0=g.isBatchedMesh===!0,r=!!B.map,Q0=!!B.matcap,T=!!t,B0=!!B.aoMap,E0=!!B.lightMap,v0=!!B.bumpMap,G0=!!B.normalMap,d0=!!B.displacementMap,A0=!!B.emissiveMap,j0=!!B.metalnessMap,v=!!B.roughnessMap,M=B.anisotropy>0,w=B.clearcoat>0,y=B.dispersion>0,p=B.iridescence>0,u=B.sheen>0,Y0=B.transmission>0,X0=M&&!!B.anisotropyMap,O0=w&&!!B.clearcoatMap,T0=w&&!!B.clearcoatNormalMap,K0=w&&!!B.clearcoatRoughnessMap,I0=p&&!!B.iridescenceMap,Z8=p&&!!B.iridescenceThicknessMap,m0=u&&!!B.sheenColorMap,M0=u&&!!B.sheenRoughnessMap,u0=!!B.specularMap,o0=!!B.specularColorMap,N8=!!B.specularIntensityMap,f=Y0&&!!B.transmissionMap,V0=Y0&&!!B.thicknessMap,J0=!!B.gradientMap,$0=!!B.alphaMap,k0=B.alphaTest>0,C0=!!B.alphaHash,e0=!!B.extensions,C8=0;if(B.toneMapped){if(s===null||s.isXRRenderTarget===!0)C8=J.toneMapping}let p8={shaderID:D0,shaderType:B.type,shaderName:B.name,vertexShader:e,fragmentShader:F0,defines:B.defines,customVertexShaderID:o,customFragmentShaderID:W0,isRawShaderMaterial:B.isRawShaderMaterial===!0,glslVersion:B.glslVersion,precision:D,batching:S0,batchingColor:S0&&g._colorsTexture!==null,instancing:q0,instancingColor:q0&&g.instanceColor!==null,instancingMorph:q0&&g.morphTexture!==null,supportsVertexTextures:U,outputColorSpace:s===null?J.outputColorSpace:s.isXRRenderTarget===!0?s.texture.colorSpace:"srgb-linear",alphaToCoverage:!!B.alphaToCoverage,map:r,matcap:Q0,envMap:T,envMapMode:T&&t.mapping,envMapCubeUVHeight:n,aoMap:B0,lightMap:E0,bumpMap:v0,normalMap:G0,displacementMap:U&&d0,emissiveMap:A0,normalMapObjectSpace:G0&&B.normalMapType===1,normalMapTangentSpace:G0&&B.normalMapType===0,metalnessMap:j0,roughnessMap:v,anisotropy:M,anisotropyMap:X0,clearcoat:w,clearcoatMap:O0,clearcoatNormalMap:T0,clearcoatRoughnessMap:K0,dispersion:y,iridescence:p,iridescenceMap:I0,iridescenceThicknessMap:Z8,sheen:u,sheenColorMap:m0,sheenRoughnessMap:M0,specularMap:u0,specularColorMap:o0,specularIntensityMap:N8,transmission:Y0,transmissionMap:f,thicknessMap:V0,gradientMap:J0,opaque:B.transparent===!1&&B.blending===1&&B.alphaToCoverage===!1,alphaMap:$0,alphaTest:k0,alphaHash:C0,combine:B.combine,mapUv:r&&R(B.map.channel),aoMapUv:B0&&R(B.aoMap.channel),lightMapUv:E0&&R(B.lightMap.channel),bumpMapUv:v0&&R(B.bumpMap.channel),normalMapUv:G0&&R(B.normalMap.channel),displacementMapUv:d0&&R(B.displacementMap.channel),emissiveMapUv:A0&&R(B.emissiveMap.channel),metalnessMapUv:j0&&R(B.metalnessMap.channel),roughnessMapUv:v&&R(B.roughnessMap.channel),anisotropyMapUv:X0&&R(B.anisotropyMap.channel),clearcoatMapUv:O0&&R(B.clearcoatMap.channel),clearcoatNormalMapUv:T0&&R(B.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K0&&R(B.clearcoatRoughnessMap.channel),iridescenceMapUv:I0&&R(B.iridescenceMap.channel),iridescenceThicknessMapUv:Z8&&R(B.iridescenceThicknessMap.channel),sheenColorMapUv:m0&&R(B.sheenColorMap.channel),sheenRoughnessMapUv:M0&&R(B.sheenRoughnessMap.channel),specularMapUv:u0&&R(B.specularMap.channel),specularColorMapUv:o0&&R(B.specularColorMap.channel),specularIntensityMapUv:N8&&R(B.specularIntensityMap.channel),transmissionMapUv:f&&R(B.transmissionMap.channel),thicknessMapUv:V0&&R(B.thicknessMap.channel),alphaMapUv:$0&&R(B.alphaMap.channel),vertexTangents:!!a.attributes.tangent&&(G0||M),vertexColors:B.vertexColors,vertexAlphas:B.vertexColors===!0&&!!a.attributes.color&&a.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!a.attributes.uv&&(r||$0),fog:!!m,useFog:B.fog===!0,fogExp2:!!m&&m.isFogExp2,flatShading:B.flatShading===!0,sizeAttenuation:B.sizeAttenuation===!0,logarithmicDepthBuffer:V,reverseDepthBuffer:U0,skinning:g.isSkinnedMesh===!0,morphTargets:a.morphAttributes.position!==void 0,morphNormals:a.morphAttributes.normal!==void 0,morphColors:a.morphAttributes.color!==void 0,morphTargetsCount:x0,morphTextureStride:a0,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:B.dithering,shadowMapEnabled:J.shadowMap.enabled&&j.length>0,shadowMapType:J.shadowMap.type,toneMapping:C8,decodeVideoTexture:r&&B.map.isVideoTexture===!0&&$8.getTransfer(B.map.colorSpace)==="srgb",decodeVideoTextureEmissive:A0&&B.emissiveMap.isVideoTexture===!0&&$8.getTransfer(B.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:B.premultipliedAlpha,doubleSided:B.side===2,flipSided:B.side===1,useDepthPacking:B.depthPacking>=0,depthPacking:B.depthPacking||0,index0AttributeName:B.index0AttributeName,extensionClipCullDistance:e0&&B.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(e0&&B.extensions.multiDraw===!0||S0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:B.customProgramCacheKey()};return p8.vertexUv1s=H.has(1),p8.vertexUv2s=H.has(2),p8.vertexUv3s=H.has(3),H.clear(),p8}function F(B){let C=[];if(B.shaderID)C.push(B.shaderID);else C.push(B.customVertexShaderID),C.push(B.customFragmentShaderID);if(B.defines!==void 0)for(let j in B.defines)C.push(j),C.push(B.defines[j]);if(B.isRawShaderMaterial===!1)z(C,B),O(C,B),C.push(J.outputColorSpace);return C.push(B.customProgramCacheKey),C.join()}function z(B,C){B.push(C.precision),B.push(C.outputColorSpace),B.push(C.envMapMode),B.push(C.envMapCubeUVHeight),B.push(C.mapUv),B.push(C.alphaMapUv),B.push(C.lightMapUv),B.push(C.aoMapUv),B.push(C.bumpMapUv),B.push(C.normalMapUv),B.push(C.displacementMapUv),B.push(C.emissiveMapUv),B.push(C.metalnessMapUv),B.push(C.roughnessMapUv),B.push(C.anisotropyMapUv),B.push(C.clearcoatMapUv),B.push(C.clearcoatNormalMapUv),B.push(C.clearcoatRoughnessMapUv),B.push(C.iridescenceMapUv),B.push(C.iridescenceThicknessMapUv),B.push(C.sheenColorMapUv),B.push(C.sheenRoughnessMapUv),B.push(C.specularMapUv),B.push(C.specularColorMapUv),B.push(C.specularIntensityMapUv),B.push(C.transmissionMapUv),B.push(C.thicknessMapUv),B.push(C.combine),B.push(C.fogExp2),B.push(C.sizeAttenuation),B.push(C.morphTargetsCount),B.push(C.morphAttributeCount),B.push(C.numDirLights),B.push(C.numPointLights),B.push(C.numSpotLights),B.push(C.numSpotLightMaps),B.push(C.numHemiLights),B.push(C.numRectAreaLights),B.push(C.numDirLightShadows),B.push(C.numPointLightShadows),B.push(C.numSpotLightShadows),B.push(C.numSpotLightShadowsWithMaps),B.push(C.numLightProbes),B.push(C.shadowMapType),B.push(C.toneMapping),B.push(C.numClippingPlanes),B.push(C.numClipIntersection),B.push(C.depthPacking)}function O(B,C){if(X.disableAll(),C.supportsVertexTextures)X.enable(0);if(C.instancing)X.enable(1);if(C.instancingColor)X.enable(2);if(C.instancingMorph)X.enable(3);if(C.matcap)X.enable(4);if(C.envMap)X.enable(5);if(C.normalMapObjectSpace)X.enable(6);if(C.normalMapTangentSpace)X.enable(7);if(C.clearcoat)X.enable(8);if(C.iridescence)X.enable(9);if(C.alphaTest)X.enable(10);if(C.vertexColors)X.enable(11);if(C.vertexAlphas)X.enable(12);if(C.vertexUv1s)X.enable(13);if(C.vertexUv2s)X.enable(14);if(C.vertexUv3s)X.enable(15);if(C.vertexTangents)X.enable(16);if(C.anisotropy)X.enable(17);if(C.alphaHash)X.enable(18);if(C.batching)X.enable(19);if(C.dispersion)X.enable(20);if(C.batchingColor)X.enable(21);if(B.push(X.mask),X.disableAll(),C.fog)X.enable(0);if(C.useFog)X.enable(1);if(C.flatShading)X.enable(2);if(C.logarithmicDepthBuffer)X.enable(3);if(C.reverseDepthBuffer)X.enable(4);if(C.skinning)X.enable(5);if(C.morphTargets)X.enable(6);if(C.morphNormals)X.enable(7);if(C.morphColors)X.enable(8);if(C.premultipliedAlpha)X.enable(9);if(C.shadowMapEnabled)X.enable(10);if(C.doubleSided)X.enable(11);if(C.flipSided)X.enable(12);if(C.useDepthPacking)X.enable(13);if(C.dithering)X.enable(14);if(C.transmission)X.enable(15);if(C.sheen)X.enable(16);if(C.opaque)X.enable(17);if(C.pointsUvs)X.enable(18);if(C.decodeVideoTexture)X.enable(19);if(C.decodeVideoTextureEmissive)X.enable(20);if(C.alphaToCoverage)X.enable(21);B.push(X.mask)}function _(B){let C=N[B.type],j;if(C){let x=w5[C];j=X6.clone(x.uniforms)}else j=B.uniforms;return j}function k(B,C){let j;for(let x=0,g=G.length;x<g;x++){let m=G[x];if(m.cacheKey===C){j=m,++j.usedTimes;break}}if(j===void 0)j=new rX(J,C,B,Y),G.push(j);return j}function P(B){if(--B.usedTimes===0){let C=G.indexOf(B);G[C]=G[G.length-1],G.pop(),B.destroy()}}function L(B){q.remove(B)}function S(){q.dispose()}return{getParameters:E,getProgramCacheKey:F,getUniforms:_,acquireProgram:k,releaseProgram:P,releaseShaderCache:L,programs:G,dispose:S}}function JH(){let J=new WeakMap;function Z(K){return J.has(K)}function Q(K){let X=J.get(K);if(X===void 0)X={},J.set(K,X);return X}function $(K){J.delete(K)}function W(K,X,q){J.get(K)[X]=q}function Y(){J=new WeakMap}return{has:Z,get:Q,remove:$,update:W,dispose:Y}}function ZH(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.material.id!==Z.material.id)return J.material.id-Z.material.id;else if(J.z!==Z.z)return J.z-Z.z;else return J.id-Z.id}function $$(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.z!==Z.z)return Z.z-J.z;else return J.id-Z.id}function W$(){let J=[],Z=0,Q=[],$=[],W=[];function Y(){Z=0,Q.length=0,$.length=0,W.length=0}function K(V,U,D,N,R,E){let F=J[Z];if(F===void 0)F={id:V.id,object:V,geometry:U,material:D,groupOrder:N,renderOrder:V.renderOrder,z:R,group:E},J[Z]=F;else F.id=V.id,F.object=V,F.geometry=U,F.material=D,F.groupOrder=N,F.renderOrder=V.renderOrder,F.z=R,F.group=E;return Z++,F}function X(V,U,D,N,R,E){let F=K(V,U,D,N,R,E);if(D.transmission>0)$.push(F);else if(D.transparent===!0)W.push(F);else Q.push(F)}function q(V,U,D,N,R,E){let F=K(V,U,D,N,R,E);if(D.transmission>0)$.unshift(F);else if(D.transparent===!0)W.unshift(F);else Q.unshift(F)}function H(V,U){if(Q.length>1)Q.sort(V||ZH);if($.length>1)$.sort(U||$$);if(W.length>1)W.sort(U||$$)}function G(){for(let V=Z,U=J.length;V<U;V++){let D=J[V];if(D.id===null)break;D.id=null,D.object=null,D.geometry=null,D.material=null,D.group=null}}return{opaque:Q,transmissive:$,transparent:W,init:Y,push:X,unshift:q,finish:G,sort:H}}function QH(){let J=new WeakMap;function Z($,W){let Y=J.get($),K;if(Y===void 0)K=new W$,J.set($,[K]);else if(W>=Y.length)K=new W$,Y.push(K);else K=Y[W];return K}function Q(){J=new WeakMap}return{get:Z,dispose:Q}}function $H(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let Q;switch(Z.type){case"DirectionalLight":Q={direction:new I,color:new _0};break;case"SpotLight":Q={position:new I,direction:new I,color:new _0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Q={position:new I,color:new _0,distance:0,decay:0};break;case"HemisphereLight":Q={direction:new I,skyColor:new _0,groundColor:new _0};break;case"RectAreaLight":Q={color:new _0,position:new I,halfWidth:new I,halfHeight:new I};break}return J[Z.id]=Q,Q}}}function WH(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let Q;switch(Z.type){case"DirectionalLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i};break;case"SpotLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i};break;case"PointLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Z.id]=Q,Q}}}var YH=0;function KH(J,Z){return(Z.castShadow?2:0)-(J.castShadow?2:0)+(Z.map?1:0)-(J.map?1:0)}function XH(J){let Z=new $H,Q=WH(),$={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let H=0;H<9;H++)$.probe.push(new I);let W=new I,Y=new Y8,K=new Y8;function X(H){let G=0,V=0,U=0;for(let B=0;B<9;B++)$.probe[B].set(0,0,0);let D=0,N=0,R=0,E=0,F=0,z=0,O=0,_=0,k=0,P=0,L=0;H.sort(KH);for(let B=0,C=H.length;B<C;B++){let j=H[B],x=j.color,g=j.intensity,m=j.distance,a=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)G+=x.r*g,V+=x.g*g,U+=x.b*g;else if(j.isLightProbe){for(let d=0;d<9;d++)$.probe[d].addScaledVector(j.sh.coefficients[d],g);L++}else if(j.isDirectionalLight){let d=Z.get(j);if(d.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let t=j.shadow,n=Q.get(j);n.shadowIntensity=t.intensity,n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,$.directionalShadow[D]=n,$.directionalShadowMap[D]=a,$.directionalShadowMatrix[D]=j.shadow.matrix,z++}$.directional[D]=d,D++}else if(j.isSpotLight){let d=Z.get(j);d.position.setFromMatrixPosition(j.matrixWorld),d.color.copy(x).multiplyScalar(g),d.distance=m,d.coneCos=Math.cos(j.angle),d.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),d.decay=j.decay,$.spot[R]=d;let t=j.shadow;if(j.map){if($.spotLightMap[k]=j.map,k++,t.updateMatrices(j),j.castShadow)P++}if($.spotLightMatrix[R]=t.matrix,j.castShadow){let n=Q.get(j);n.shadowIntensity=t.intensity,n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,$.spotShadow[R]=n,$.spotShadowMap[R]=a,_++}R++}else if(j.isRectAreaLight){let d=Z.get(j);d.color.copy(x).multiplyScalar(g),d.halfWidth.set(j.width*0.5,0,0),d.halfHeight.set(0,j.height*0.5,0),$.rectArea[E]=d,E++}else if(j.isPointLight){let d=Z.get(j);if(d.color.copy(j.color).multiplyScalar(j.intensity),d.distance=j.distance,d.decay=j.decay,j.castShadow){let t=j.shadow,n=Q.get(j);n.shadowIntensity=t.intensity,n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,n.shadowCameraNear=t.camera.near,n.shadowCameraFar=t.camera.far,$.pointShadow[N]=n,$.pointShadowMap[N]=a,$.pointShadowMatrix[N]=j.shadow.matrix,O++}$.point[N]=d,N++}else if(j.isHemisphereLight){let d=Z.get(j);d.skyColor.copy(j.color).multiplyScalar(g),d.groundColor.copy(j.groundColor).multiplyScalar(g),$.hemi[F]=d,F++}}if(E>0)if(J.has("OES_texture_float_linear")===!0)$.rectAreaLTC1=L0.LTC_FLOAT_1,$.rectAreaLTC2=L0.LTC_FLOAT_2;else $.rectAreaLTC1=L0.LTC_HALF_1,$.rectAreaLTC2=L0.LTC_HALF_2;$.ambient[0]=G,$.ambient[1]=V,$.ambient[2]=U;let S=$.hash;if(S.directionalLength!==D||S.pointLength!==N||S.spotLength!==R||S.rectAreaLength!==E||S.hemiLength!==F||S.numDirectionalShadows!==z||S.numPointShadows!==O||S.numSpotShadows!==_||S.numSpotMaps!==k||S.numLightProbes!==L)$.directional.length=D,$.spot.length=R,$.rectArea.length=E,$.point.length=N,$.hemi.length=F,$.directionalShadow.length=z,$.directionalShadowMap.length=z,$.pointShadow.length=O,$.pointShadowMap.length=O,$.spotShadow.length=_,$.spotShadowMap.length=_,$.directionalShadowMatrix.length=z,$.pointShadowMatrix.length=O,$.spotLightMatrix.length=_+k-P,$.spotLightMap.length=k,$.numSpotLightShadowsWithMaps=P,$.numLightProbes=L,S.directionalLength=D,S.pointLength=N,S.spotLength=R,S.rectAreaLength=E,S.hemiLength=F,S.numDirectionalShadows=z,S.numPointShadows=O,S.numSpotShadows=_,S.numSpotMaps=k,S.numLightProbes=L,$.version=YH++}function q(H,G){let V=0,U=0,D=0,N=0,R=0,E=G.matrixWorldInverse;for(let F=0,z=H.length;F<z;F++){let O=H[F];if(O.isDirectionalLight){let _=$.directional[V];_.direction.setFromMatrixPosition(O.matrixWorld),W.setFromMatrixPosition(O.target.matrixWorld),_.direction.sub(W),_.direction.transformDirection(E),V++}else if(O.isSpotLight){let _=$.spot[D];_.position.setFromMatrixPosition(O.matrixWorld),_.position.applyMatrix4(E),_.direction.setFromMatrixPosition(O.matrixWorld),W.setFromMatrixPosition(O.target.matrixWorld),_.direction.sub(W),_.direction.transformDirection(E),D++}else if(O.isRectAreaLight){let _=$.rectArea[N];_.position.setFromMatrixPosition(O.matrixWorld),_.position.applyMatrix4(E),K.identity(),Y.copy(O.matrixWorld),Y.premultiply(E),K.extractRotation(Y),_.halfWidth.set(O.width*0.5,0,0),_.halfHeight.set(0,O.height*0.5,0),_.halfWidth.applyMatrix4(K),_.halfHeight.applyMatrix4(K),N++}else if(O.isPointLight){let _=$.point[U];_.position.setFromMatrixPosition(O.matrixWorld),_.position.applyMatrix4(E),U++}else if(O.isHemisphereLight){let _=$.hemi[R];_.direction.setFromMatrixPosition(O.matrixWorld),_.direction.transformDirection(E),R++}}}return{setup:X,setupView:q,state:$}}function Y$(J){let Z=new XH(J),Q=[],$=[];function W(G){H.camera=G,Q.length=0,$.length=0}function Y(G){Q.push(G)}function K(G){$.push(G)}function X(){Z.setup(Q)}function q(G){Z.setupView(Q,G)}let H={lightsArray:Q,shadowsArray:$,camera:null,lights:Z,transmissionRenderTarget:{}};return{init:W,state:H,setupLights:X,setupLightsView:q,pushLight:Y,pushShadow:K}}function HH(J){let Z=new WeakMap;function Q(W,Y=0){let K=Z.get(W),X;if(K===void 0)X=new Y$(J),Z.set(W,[X]);else if(Y>=K.length)X=new Y$(J),K.push(X);else X=K[Y];return X}function $(){Z=new WeakMap}return{get:Q,dispose:$}}class JW extends l5{static get type(){return"MeshDepthMaterial"}constructor(J){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class ZW extends l5{static get type(){return"MeshDistanceMaterial"}constructor(J){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}var qH=`void main() {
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
}`;function UH(J,Z,Q){let $=new YJ,W=new i,Y=new i,K=new F8,X=new JW({depthPacking:3201}),q=new ZW,H={},G=Q.maxTextureSize,V={[0]:1,[1]:0,[2]:2},U=new P8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new i},radius:{value:4}},vertexShader:qH,fragmentShader:GH}),D=U.clone();D.defines.HORIZONTAL_PASS=1;let N=new q8;N.setAttribute("position",new B8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new Z0(N,U),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let F=this.type;this.render=function(P,L,S){if(E.enabled===!1)return;if(E.autoUpdate===!1&&E.needsUpdate===!1)return;if(P.length===0)return;let B=J.getRenderTarget(),C=J.getActiveCubeFace(),j=J.getActiveMipmapLevel(),x=J.state;x.setBlending(0),x.buffers.color.setClear(1,1,1,1),x.buffers.depth.setTest(!0),x.setScissorTest(!1);let g=F!==3&&this.type===3,m=F===3&&this.type!==3;for(let a=0,d=P.length;a<d;a++){let t=P[a],n=t.shadow;if(n===void 0){console.warn("THREE.WebGLShadowMap:",t,"has no shadow.");continue}if(n.autoUpdate===!1&&n.needsUpdate===!1)continue;W.copy(n.mapSize);let D0=n.getFrameExtents();if(W.multiply(D0),Y.copy(n.mapSize),W.x>G||W.y>G){if(W.x>G)Y.x=Math.floor(G/D0.x),W.x=Y.x*D0.x,n.mapSize.x=Y.x;if(W.y>G)Y.y=Math.floor(G/D0.y),W.y=Y.y*D0.y,n.mapSize.y=Y.y}if(n.map===null||g===!0||m===!0){let x0=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(n.map!==null)n.map.dispose();n.map=new d8(W.x,W.y,x0),n.map.texture.name=t.name+".shadowMap",n.camera.updateProjectionMatrix()}J.setRenderTarget(n.map),J.clear();let N0=n.getViewportCount();for(let x0=0;x0<N0;x0++){let a0=n.getViewport(x0);K.set(Y.x*a0.x,Y.y*a0.y,Y.x*a0.z,Y.y*a0.w),x.viewport(K),n.updateMatrices(t,x0),$=n.getFrustum(),_(L,S,n.camera,t,this.type)}if(n.isPointLightShadow!==!0&&this.type===3)z(n,S);n.needsUpdate=!1}F=this.type,E.needsUpdate=!1,J.setRenderTarget(B,C,j)};function z(P,L){let S=Z.update(R);if(U.defines.VSM_SAMPLES!==P.blurSamples)U.defines.VSM_SAMPLES=P.blurSamples,D.defines.VSM_SAMPLES=P.blurSamples,U.needsUpdate=!0,D.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new d8(W.x,W.y);U.uniforms.shadow_pass.value=P.map.texture,U.uniforms.resolution.value=P.mapSize,U.uniforms.radius.value=P.radius,J.setRenderTarget(P.mapPass),J.clear(),J.renderBufferDirect(L,null,S,U,R,null),D.uniforms.shadow_pass.value=P.mapPass.texture,D.uniforms.resolution.value=P.mapSize,D.uniforms.radius.value=P.radius,J.setRenderTarget(P.map),J.clear(),J.renderBufferDirect(L,null,S,D,R,null)}function O(P,L,S,B){let C=null,j=S.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(j!==void 0)C=j;else if(C=S.isPointLight===!0?q:X,J.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let x=C.uuid,g=L.uuid,m=H[x];if(m===void 0)m={},H[x]=m;let a=m[g];if(a===void 0)a=C.clone(),m[g]=a,L.addEventListener("dispose",k);C=a}if(C.visible=L.visible,C.wireframe=L.wireframe,B===3)C.side=L.shadowSide!==null?L.shadowSide:L.side;else C.side=L.shadowSide!==null?L.shadowSide:V[L.side];if(C.alphaMap=L.alphaMap,C.alphaTest=L.alphaTest,C.map=L.map,C.clipShadows=L.clipShadows,C.clippingPlanes=L.clippingPlanes,C.clipIntersection=L.clipIntersection,C.displacementMap=L.displacementMap,C.displacementScale=L.displacementScale,C.displacementBias=L.displacementBias,C.wireframeLinewidth=L.wireframeLinewidth,C.linewidth=L.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let x=J.properties.get(C);x.light=S}return C}function _(P,L,S,B,C){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&C===3)&&(!P.frustumCulled||$.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,P.matrixWorld);let g=Z.update(P),m=P.material;if(Array.isArray(m)){let a=g.groups;for(let d=0,t=a.length;d<t;d++){let n=a[d],D0=m[n.materialIndex];if(D0&&D0.visible){let N0=O(P,D0,B,C);P.onBeforeShadow(J,P,L,S,g,N0,n),J.renderBufferDirect(S,null,g,N0,P,n),P.onAfterShadow(J,P,L,S,g,N0,n)}}}else if(m.visible){let a=O(P,m,B,C);P.onBeforeShadow(J,P,L,S,g,a,null),J.renderBufferDirect(S,null,g,a,P,null),P.onAfterShadow(J,P,L,S,g,a,null)}}}let x=P.children;for(let g=0,m=x.length;g<m;g++)_(x[g],L,S,B,C)}function k(P){P.target.removeEventListener("dispose",k);for(let S in H){let B=H[S],C=P.target.uuid;if(C in B)B[C].dispose(),delete B[C]}}}var VH={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function FH(J,Z){function Q(){let f=!1,V0=new F8,J0=null,$0=new F8(0,0,0,0);return{setMask:function(k0){if(J0!==k0&&!f)J.colorMask(k0,k0,k0,k0),J0=k0},setLocked:function(k0){f=k0},setClear:function(k0,C0,e0,C8,p8){if(p8===!0)k0*=C8,C0*=C8,e0*=C8;if(V0.set(k0,C0,e0,C8),$0.equals(V0)===!1)J.clearColor(k0,C0,e0,C8),$0.copy(V0)},reset:function(){f=!1,J0=null,$0.set(-1,0,0,0)}}}function $(){let f=!1,V0=!1,J0=null,$0=null,k0=null;return{setReversed:function(C0){if(V0!==C0){let e0=Z.get("EXT_clip_control");if(V0)e0.clipControlEXT(e0.LOWER_LEFT_EXT,e0.ZERO_TO_ONE_EXT);else e0.clipControlEXT(e0.LOWER_LEFT_EXT,e0.NEGATIVE_ONE_TO_ONE_EXT);let C8=k0;k0=null,this.setClear(C8)}V0=C0},getReversed:function(){return V0},setTest:function(C0){if(C0)s(J.DEPTH_TEST);else U0(J.DEPTH_TEST)},setMask:function(C0){if(J0!==C0&&!f)J.depthMask(C0),J0=C0},setFunc:function(C0){if(V0)C0=VH[C0];if($0!==C0){switch(C0){case 0:J.depthFunc(J.NEVER);break;case 1:J.depthFunc(J.ALWAYS);break;case 2:J.depthFunc(J.LESS);break;case 3:J.depthFunc(J.LEQUAL);break;case 4:J.depthFunc(J.EQUAL);break;case 5:J.depthFunc(J.GEQUAL);break;case 6:J.depthFunc(J.GREATER);break;case 7:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}$0=C0}},setLocked:function(C0){f=C0},setClear:function(C0){if(k0!==C0){if(V0)C0=1-C0;J.clearDepth(C0),k0=C0}},reset:function(){f=!1,J0=null,$0=null,k0=null,V0=!1}}}function W(){let f=!1,V0=null,J0=null,$0=null,k0=null,C0=null,e0=null,C8=null,p8=null;return{setTest:function(K8){if(!f)if(K8)s(J.STENCIL_TEST);else U0(J.STENCIL_TEST)},setMask:function(K8){if(V0!==K8&&!f)J.stencilMask(K8),V0=K8},setFunc:function(K8,y5,A5){if(J0!==K8||$0!==y5||k0!==A5)J.stencilFunc(K8,y5,A5),J0=K8,$0=y5,k0=A5},setOp:function(K8,y5,A5){if(C0!==K8||e0!==y5||C8!==A5)J.stencilOp(K8,y5,A5),C0=K8,e0=y5,C8=A5},setLocked:function(K8){f=K8},setClear:function(K8){if(p8!==K8)J.clearStencil(K8),p8=K8},reset:function(){f=!1,V0=null,J0=null,$0=null,k0=null,C0=null,e0=null,C8=null,p8=null}}}let Y=new Q,K=new $,X=new W,q=new WeakMap,H=new WeakMap,G={},V={},U=new WeakMap,D=[],N=null,R=!1,E=null,F=null,z=null,O=null,_=null,k=null,P=null,L=new _0(0,0,0),S=0,B=!1,C=null,j=null,x=null,g=null,m=null,a=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),d=!1,t=0,n=J.getParameter(J.VERSION);if(n.indexOf("WebGL")!==-1)t=parseFloat(/^WebGL (\d)/.exec(n)[1]),d=t>=1;else if(n.indexOf("OpenGL ES")!==-1)t=parseFloat(/^OpenGL ES (\d)/.exec(n)[1]),d=t>=2;let D0=null,N0={},x0=J.getParameter(J.SCISSOR_BOX),a0=J.getParameter(J.VIEWPORT),e=new F8().fromArray(x0),F0=new F8().fromArray(a0);function o(f,V0,J0,$0){let k0=new Uint8Array(4),C0=J.createTexture();J.bindTexture(f,C0),J.texParameteri(f,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(f,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let e0=0;e0<J0;e0++)if(f===J.TEXTURE_3D||f===J.TEXTURE_2D_ARRAY)J.texImage3D(V0,0,J.RGBA,1,1,$0,0,J.RGBA,J.UNSIGNED_BYTE,k0);else J.texImage2D(V0+e0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,k0);return C0}let W0={};W0[J.TEXTURE_2D]=o(J.TEXTURE_2D,J.TEXTURE_2D,1),W0[J.TEXTURE_CUBE_MAP]=o(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),W0[J.TEXTURE_2D_ARRAY]=o(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),W0[J.TEXTURE_3D]=o(J.TEXTURE_3D,J.TEXTURE_3D,1,1),Y.setClear(0,0,0,1),K.setClear(1),X.setClear(0),s(J.DEPTH_TEST),K.setFunc(3),v0(!1),G0(1),s(J.CULL_FACE),B0(0);function s(f){if(G[f]!==!0)J.enable(f),G[f]=!0}function U0(f){if(G[f]!==!1)J.disable(f),G[f]=!1}function q0(f,V0){if(V[f]!==V0){if(J.bindFramebuffer(f,V0),V[f]=V0,f===J.DRAW_FRAMEBUFFER)V[J.FRAMEBUFFER]=V0;if(f===J.FRAMEBUFFER)V[J.DRAW_FRAMEBUFFER]=V0;return!0}return!1}function S0(f,V0){let J0=D,$0=!1;if(f){if(J0=U.get(V0),J0===void 0)J0=[],U.set(V0,J0);let k0=f.textures;if(J0.length!==k0.length||J0[0]!==J.COLOR_ATTACHMENT0){for(let C0=0,e0=k0.length;C0<e0;C0++)J0[C0]=J.COLOR_ATTACHMENT0+C0;J0.length=k0.length,$0=!0}}else if(J0[0]!==J.BACK)J0[0]=J.BACK,$0=!0;if($0)J.drawBuffers(J0)}function r(f){if(N!==f)return J.useProgram(f),N=f,!0;return!1}let Q0={[100]:J.FUNC_ADD,[101]:J.FUNC_SUBTRACT,[102]:J.FUNC_REVERSE_SUBTRACT};Q0[103]=J.MIN,Q0[104]=J.MAX;let T={[200]:J.ZERO,[201]:J.ONE,[202]:J.SRC_COLOR,[204]:J.SRC_ALPHA,[210]:J.SRC_ALPHA_SATURATE,[208]:J.DST_COLOR,[206]:J.DST_ALPHA,[203]:J.ONE_MINUS_SRC_COLOR,[205]:J.ONE_MINUS_SRC_ALPHA,[209]:J.ONE_MINUS_DST_COLOR,[207]:J.ONE_MINUS_DST_ALPHA,[211]:J.CONSTANT_COLOR,[212]:J.ONE_MINUS_CONSTANT_COLOR,[213]:J.CONSTANT_ALPHA,[214]:J.ONE_MINUS_CONSTANT_ALPHA};function B0(f,V0,J0,$0,k0,C0,e0,C8,p8,K8){if(f===0){if(R===!0)U0(J.BLEND),R=!1;return}if(R===!1)s(J.BLEND),R=!0;if(f!==5){if(f!==E||K8!==B){if(F!==100||_!==100)J.blendEquation(J.FUNC_ADD),F=100,_=100;if(K8)switch(f){case 1:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.ONE,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",f);break}else switch(f){case 1:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",f);break}z=null,O=null,k=null,P=null,L.set(0,0,0),S=0,E=f,B=K8}return}if(k0=k0||V0,C0=C0||J0,e0=e0||$0,V0!==F||k0!==_)J.blendEquationSeparate(Q0[V0],Q0[k0]),F=V0,_=k0;if(J0!==z||$0!==O||C0!==k||e0!==P)J.blendFuncSeparate(T[J0],T[$0],T[C0],T[e0]),z=J0,O=$0,k=C0,P=e0;if(C8.equals(L)===!1||p8!==S)J.blendColor(C8.r,C8.g,C8.b,p8),L.copy(C8),S=p8;E=f,B=!1}function E0(f,V0){f.side===2?U0(J.CULL_FACE):s(J.CULL_FACE);let J0=f.side===1;if(V0)J0=!J0;v0(J0),f.blending===1&&f.transparent===!1?B0(0):B0(f.blending,f.blendEquation,f.blendSrc,f.blendDst,f.blendEquationAlpha,f.blendSrcAlpha,f.blendDstAlpha,f.blendColor,f.blendAlpha,f.premultipliedAlpha),K.setFunc(f.depthFunc),K.setTest(f.depthTest),K.setMask(f.depthWrite),Y.setMask(f.colorWrite);let $0=f.stencilWrite;if(X.setTest($0),$0)X.setMask(f.stencilWriteMask),X.setFunc(f.stencilFunc,f.stencilRef,f.stencilFuncMask),X.setOp(f.stencilFail,f.stencilZFail,f.stencilZPass);A0(f.polygonOffset,f.polygonOffsetFactor,f.polygonOffsetUnits),f.alphaToCoverage===!0?s(J.SAMPLE_ALPHA_TO_COVERAGE):U0(J.SAMPLE_ALPHA_TO_COVERAGE)}function v0(f){if(C!==f){if(f)J.frontFace(J.CW);else J.frontFace(J.CCW);C=f}}function G0(f){if(f!==0){if(s(J.CULL_FACE),f!==j)if(f===1)J.cullFace(J.BACK);else if(f===2)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else U0(J.CULL_FACE);j=f}function d0(f){if(f!==x){if(d)J.lineWidth(f);x=f}}function A0(f,V0,J0){if(f){if(s(J.POLYGON_OFFSET_FILL),g!==V0||m!==J0)J.polygonOffset(V0,J0),g=V0,m=J0}else U0(J.POLYGON_OFFSET_FILL)}function j0(f){if(f)s(J.SCISSOR_TEST);else U0(J.SCISSOR_TEST)}function v(f){if(f===void 0)f=J.TEXTURE0+a-1;if(D0!==f)J.activeTexture(f),D0=f}function M(f,V0,J0){if(J0===void 0)if(D0===null)J0=J.TEXTURE0+a-1;else J0=D0;let $0=N0[J0];if($0===void 0)$0={type:void 0,texture:void 0},N0[J0]=$0;if($0.type!==f||$0.texture!==V0){if(D0!==J0)J.activeTexture(J0),D0=J0;J.bindTexture(f,V0||W0[f]),$0.type=f,$0.texture=V0}}function w(){let f=N0[D0];if(f!==void 0&&f.type!==void 0)J.bindTexture(f.type,null),f.type=void 0,f.texture=void 0}function y(){try{J.compressedTexImage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function p(){try{J.compressedTexImage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function u(){try{J.texSubImage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function Y0(){try{J.texSubImage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function X0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function O0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function T0(){try{J.texStorage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function K0(){try{J.texStorage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function I0(){try{J.texImage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function Z8(){try{J.texImage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function m0(f){if(e.equals(f)===!1)J.scissor(f.x,f.y,f.z,f.w),e.copy(f)}function M0(f){if(F0.equals(f)===!1)J.viewport(f.x,f.y,f.z,f.w),F0.copy(f)}function u0(f,V0){let J0=H.get(V0);if(J0===void 0)J0=new WeakMap,H.set(V0,J0);let $0=J0.get(f);if($0===void 0)$0=J.getUniformBlockIndex(V0,f.name),J0.set(f,$0)}function o0(f,V0){let $0=H.get(V0).get(f);if(q.get(V0)!==$0)J.uniformBlockBinding(V0,$0,f.__bindingPointIndex),q.set(V0,$0)}function N8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),K.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),G={},D0=null,N0={},V={},U=new WeakMap,D=[],N=null,R=!1,E=null,F=null,z=null,O=null,_=null,k=null,P=null,L=new _0(0,0,0),S=0,B=!1,C=null,j=null,x=null,g=null,m=null,e.set(0,0,J.canvas.width,J.canvas.height),F0.set(0,0,J.canvas.width,J.canvas.height),Y.reset(),K.reset(),X.reset()}return{buffers:{color:Y,depth:K,stencil:X},enable:s,disable:U0,bindFramebuffer:q0,drawBuffers:S0,useProgram:r,setBlending:B0,setMaterial:E0,setFlipSided:v0,setCullFace:G0,setLineWidth:d0,setPolygonOffset:A0,setScissorTest:j0,activeTexture:v,bindTexture:M,unbindTexture:w,compressedTexImage2D:y,compressedTexImage3D:p,texImage2D:I0,texImage3D:Z8,updateUBOMapping:u0,uniformBlockBinding:o0,texStorage2D:T0,texStorage3D:K0,texSubImage2D:u,texSubImage3D:Y0,compressedTexSubImage2D:X0,compressedTexSubImage3D:O0,scissor:m0,viewport:M0,reset:N8}}function K$(J,Z,Q,$){let W=DH($);switch(Q){case 1021:return J*Z;case 1024:return J*Z;case 1025:return J*Z*2;case 1028:return J*Z/W.components*W.byteLength;case 1029:return J*Z/W.components*W.byteLength;case 1030:return J*Z*2/W.components*W.byteLength;case 1031:return J*Z*2/W.components*W.byteLength;case 1022:return J*Z*3/W.components*W.byteLength;case 1023:return J*Z*4/W.components*W.byteLength;case 1033:return J*Z*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Z,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Z,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Z+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Z+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Z+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Z+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Z+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Z+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Z+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Z+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Z+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Z+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Z+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Z+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Z+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Z/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Z/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Z/4)*16}throw Error(`Unable to determine texture byte length for ${Q} format.`)}function DH(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${J}.`)}function EH(J,Z,Q,$,W,Y,K){let X=Z.has("WEBGL_multisampled_render_to_texture")?Z.get("WEBGL_multisampled_render_to_texture"):null,q=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),H=new i,G=new WeakMap,V,U=new WeakMap,D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(v){}function N(v,M){return D?new OffscreenCanvas(v,M):s7("canvas")}function R(v,M,w){let y=1,p=j0(v);if(p.width>w||p.height>w)y=w/Math.max(p.width,p.height);if(y<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let u=Math.floor(y*p.width),Y0=Math.floor(y*p.height);if(V===void 0)V=N(u,Y0);let X0=M?N(u,Y0):V;return X0.width=u,X0.height=Y0,X0.getContext("2d").drawImage(v,0,0,u,Y0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+p.width+"x"+p.height+") to ("+u+"x"+Y0+")."),X0}else{if("data"in v)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+p.width+"x"+p.height+").");return v}return v}function E(v){return v.generateMipmaps}function F(v){J.generateMipmap(v)}function z(v){if(v.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(v.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function O(v,M,w,y,p=!1){if(v!==null){if(J[v]!==void 0)return J[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let u=M;if(M===J.RED){if(w===J.FLOAT)u=J.R32F;if(w===J.HALF_FLOAT)u=J.R16F;if(w===J.UNSIGNED_BYTE)u=J.R8}if(M===J.RED_INTEGER){if(w===J.UNSIGNED_BYTE)u=J.R8UI;if(w===J.UNSIGNED_SHORT)u=J.R16UI;if(w===J.UNSIGNED_INT)u=J.R32UI;if(w===J.BYTE)u=J.R8I;if(w===J.SHORT)u=J.R16I;if(w===J.INT)u=J.R32I}if(M===J.RG){if(w===J.FLOAT)u=J.RG32F;if(w===J.HALF_FLOAT)u=J.RG16F;if(w===J.UNSIGNED_BYTE)u=J.RG8}if(M===J.RG_INTEGER){if(w===J.UNSIGNED_BYTE)u=J.RG8UI;if(w===J.UNSIGNED_SHORT)u=J.RG16UI;if(w===J.UNSIGNED_INT)u=J.RG32UI;if(w===J.BYTE)u=J.RG8I;if(w===J.SHORT)u=J.RG16I;if(w===J.INT)u=J.RG32I}if(M===J.RGB_INTEGER){if(w===J.UNSIGNED_BYTE)u=J.RGB8UI;if(w===J.UNSIGNED_SHORT)u=J.RGB16UI;if(w===J.UNSIGNED_INT)u=J.RGB32UI;if(w===J.BYTE)u=J.RGB8I;if(w===J.SHORT)u=J.RGB16I;if(w===J.INT)u=J.RGB32I}if(M===J.RGBA_INTEGER){if(w===J.UNSIGNED_BYTE)u=J.RGBA8UI;if(w===J.UNSIGNED_SHORT)u=J.RGBA16UI;if(w===J.UNSIGNED_INT)u=J.RGBA32UI;if(w===J.BYTE)u=J.RGBA8I;if(w===J.SHORT)u=J.RGBA16I;if(w===J.INT)u=J.RGBA32I}if(M===J.RGB){if(w===J.UNSIGNED_INT_5_9_9_9_REV)u=J.RGB9_E5}if(M===J.RGBA){let Y0=p?"linear":$8.getTransfer(y);if(w===J.FLOAT)u=J.RGBA32F;if(w===J.HALF_FLOAT)u=J.RGBA16F;if(w===J.UNSIGNED_BYTE)u=Y0==="srgb"?J.SRGB8_ALPHA8:J.RGBA8;if(w===J.UNSIGNED_SHORT_4_4_4_4)u=J.RGBA4;if(w===J.UNSIGNED_SHORT_5_5_5_1)u=J.RGB5_A1}if(u===J.R16F||u===J.R32F||u===J.RG16F||u===J.RG32F||u===J.RGBA16F||u===J.RGBA32F)Z.get("EXT_color_buffer_float");return u}function _(v,M){let w;if(v){if(M===null||M===1014||M===1020)w=J.DEPTH24_STENCIL8;else if(M===1015)w=J.DEPTH32F_STENCIL8;else if(M===1012)w=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===1014||M===1020)w=J.DEPTH_COMPONENT24;else if(M===1015)w=J.DEPTH_COMPONENT32F;else if(M===1012)w=J.DEPTH_COMPONENT16;return w}function k(v,M){if(E(v)===!0||v.isFramebufferTexture&&v.minFilter!==1003&&v.minFilter!==1006)return Math.log2(Math.max(M.width,M.height))+1;else if(v.mipmaps!==void 0&&v.mipmaps.length>0)return v.mipmaps.length;else if(v.isCompressedTexture&&Array.isArray(v.image))return M.mipmaps.length;else return 1}function P(v){let M=v.target;if(M.removeEventListener("dispose",P),S(M),M.isVideoTexture)G.delete(M)}function L(v){let M=v.target;M.removeEventListener("dispose",L),C(M)}function S(v){let M=$.get(v);if(M.__webglInit===void 0)return;let w=v.source,y=U.get(w);if(y){let p=y[M.__cacheKey];if(p.usedTimes--,p.usedTimes===0)B(v);if(Object.keys(y).length===0)U.delete(w)}$.remove(v)}function B(v){let M=$.get(v);J.deleteTexture(M.__webglTexture);let w=v.source,y=U.get(w);delete y[M.__cacheKey],K.memory.textures--}function C(v){let M=$.get(v);if(v.depthTexture)v.depthTexture.dispose(),$.remove(v.depthTexture);if(v.isWebGLCubeRenderTarget)for(let y=0;y<6;y++){if(Array.isArray(M.__webglFramebuffer[y]))for(let p=0;p<M.__webglFramebuffer[y].length;p++)J.deleteFramebuffer(M.__webglFramebuffer[y][p]);else J.deleteFramebuffer(M.__webglFramebuffer[y]);if(M.__webglDepthbuffer)J.deleteRenderbuffer(M.__webglDepthbuffer[y])}else{if(Array.isArray(M.__webglFramebuffer))for(let y=0;y<M.__webglFramebuffer.length;y++)J.deleteFramebuffer(M.__webglFramebuffer[y]);else J.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)J.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)J.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let y=0;y<M.__webglColorRenderbuffer.length;y++)if(M.__webglColorRenderbuffer[y])J.deleteRenderbuffer(M.__webglColorRenderbuffer[y])}if(M.__webglDepthRenderbuffer)J.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let w=v.textures;for(let y=0,p=w.length;y<p;y++){let u=$.get(w[y]);if(u.__webglTexture)J.deleteTexture(u.__webglTexture),K.memory.textures--;$.remove(w[y])}$.remove(v)}let j=0;function x(){j=0}function g(){let v=j;if(v>=W.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+W.maxTextures);return j+=1,v}function m(v){let M=[];return M.push(v.wrapS),M.push(v.wrapT),M.push(v.wrapR||0),M.push(v.magFilter),M.push(v.minFilter),M.push(v.anisotropy),M.push(v.internalFormat),M.push(v.format),M.push(v.type),M.push(v.generateMipmaps),M.push(v.premultiplyAlpha),M.push(v.flipY),M.push(v.unpackAlignment),M.push(v.colorSpace),M.join()}function a(v,M){let w=$.get(v);if(v.isVideoTexture)d0(v);if(v.isRenderTargetTexture===!1&&v.version>0&&w.__version!==v.version){let y=v.image;if(y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F0(w,v,M);return}}Q.bindTexture(J.TEXTURE_2D,w.__webglTexture,J.TEXTURE0+M)}function d(v,M){let w=$.get(v);if(v.version>0&&w.__version!==v.version){F0(w,v,M);return}Q.bindTexture(J.TEXTURE_2D_ARRAY,w.__webglTexture,J.TEXTURE0+M)}function t(v,M){let w=$.get(v);if(v.version>0&&w.__version!==v.version){F0(w,v,M);return}Q.bindTexture(J.TEXTURE_3D,w.__webglTexture,J.TEXTURE0+M)}function n(v,M){let w=$.get(v);if(v.version>0&&w.__version!==v.version){o(w,v,M);return}Q.bindTexture(J.TEXTURE_CUBE_MAP,w.__webglTexture,J.TEXTURE0+M)}let D0={[1000]:J.REPEAT,[1001]:J.CLAMP_TO_EDGE,[1002]:J.MIRRORED_REPEAT},N0={[1003]:J.NEAREST,[1004]:J.NEAREST_MIPMAP_NEAREST,[1005]:J.NEAREST_MIPMAP_LINEAR,[1006]:J.LINEAR,[1007]:J.LINEAR_MIPMAP_NEAREST,[1008]:J.LINEAR_MIPMAP_LINEAR},x0={[512]:J.NEVER,[519]:J.ALWAYS,[513]:J.LESS,[515]:J.LEQUAL,[514]:J.EQUAL,[518]:J.GEQUAL,[516]:J.GREATER,[517]:J.NOTEQUAL};function a0(v,M){if(M.type===1015&&Z.has("OES_texture_float_linear")===!1&&(M.magFilter===1006||M.magFilter===1007||M.magFilter===1005||M.magFilter===1008||M.minFilter===1006||M.minFilter===1007||M.minFilter===1005||M.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(v,J.TEXTURE_WRAP_S,D0[M.wrapS]),J.texParameteri(v,J.TEXTURE_WRAP_T,D0[M.wrapT]),v===J.TEXTURE_3D||v===J.TEXTURE_2D_ARRAY)J.texParameteri(v,J.TEXTURE_WRAP_R,D0[M.wrapR]);if(J.texParameteri(v,J.TEXTURE_MAG_FILTER,N0[M.magFilter]),J.texParameteri(v,J.TEXTURE_MIN_FILTER,N0[M.minFilter]),M.compareFunction)J.texParameteri(v,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(v,J.TEXTURE_COMPARE_FUNC,x0[M.compareFunction]);if(Z.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===1003)return;if(M.minFilter!==1005&&M.minFilter!==1008)return;if(M.type===1015&&Z.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||$.get(M).__currentAnisotropy){let w=Z.get("EXT_texture_filter_anisotropic");J.texParameterf(v,w.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,W.getMaxAnisotropy())),$.get(M).__currentAnisotropy=M.anisotropy}}}function e(v,M){let w=!1;if(v.__webglInit===void 0)v.__webglInit=!0,M.addEventListener("dispose",P);let y=M.source,p=U.get(y);if(p===void 0)p={},U.set(y,p);let u=m(M);if(u!==v.__cacheKey){if(p[u]===void 0)p[u]={texture:J.createTexture(),usedTimes:0},K.memory.textures++,w=!0;p[u].usedTimes++;let Y0=p[v.__cacheKey];if(Y0!==void 0){if(p[v.__cacheKey].usedTimes--,Y0.usedTimes===0)B(M)}v.__cacheKey=u,v.__webglTexture=p[u].texture}return w}function F0(v,M,w){let y=J.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)y=J.TEXTURE_2D_ARRAY;if(M.isData3DTexture)y=J.TEXTURE_3D;let p=e(v,M),u=M.source;Q.bindTexture(y,v.__webglTexture,J.TEXTURE0+w);let Y0=$.get(u);if(u.version!==Y0.__version||p===!0){Q.activeTexture(J.TEXTURE0+w);let X0=$8.getPrimaries($8.workingColorSpace),O0=M.colorSpace===""?null:$8.getPrimaries(M.colorSpace),T0=M.colorSpace===""||X0===O0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,T0);let K0=R(M.image,!1,W.maxTextureSize);K0=A0(M,K0);let I0=Y.convert(M.format,M.colorSpace),Z8=Y.convert(M.type),m0=O(M.internalFormat,I0,Z8,M.colorSpace,M.isVideoTexture);a0(y,M);let M0,u0=M.mipmaps,o0=M.isVideoTexture!==!0,N8=Y0.__version===void 0||p===!0,f=u.dataReady,V0=k(M,K0);if(M.isDepthTexture){if(m0=_(M.format===1027,M.type),N8)if(o0)Q.texStorage2D(J.TEXTURE_2D,1,m0,K0.width,K0.height);else Q.texImage2D(J.TEXTURE_2D,0,m0,K0.width,K0.height,0,I0,Z8,null)}else if(M.isDataTexture)if(u0.length>0){if(o0&&N8)Q.texStorage2D(J.TEXTURE_2D,V0,m0,u0[0].width,u0[0].height);for(let J0=0,$0=u0.length;J0<$0;J0++)if(M0=u0[J0],o0){if(f)Q.texSubImage2D(J.TEXTURE_2D,J0,0,0,M0.width,M0.height,I0,Z8,M0.data)}else Q.texImage2D(J.TEXTURE_2D,J0,m0,M0.width,M0.height,0,I0,Z8,M0.data);M.generateMipmaps=!1}else if(o0){if(N8)Q.texStorage2D(J.TEXTURE_2D,V0,m0,K0.width,K0.height);if(f)Q.texSubImage2D(J.TEXTURE_2D,0,0,0,K0.width,K0.height,I0,Z8,K0.data)}else Q.texImage2D(J.TEXTURE_2D,0,m0,K0.width,K0.height,0,I0,Z8,K0.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(o0&&N8)Q.texStorage3D(J.TEXTURE_2D_ARRAY,V0,m0,u0[0].width,u0[0].height,K0.depth);for(let J0=0,$0=u0.length;J0<$0;J0++)if(M0=u0[J0],M.format!==1023)if(I0!==null)if(o0){if(f)if(M.layerUpdates.size>0){let k0=K$(M0.width,M0.height,M.format,M.type);for(let C0 of M.layerUpdates){let e0=M0.data.subarray(C0*k0/M0.data.BYTES_PER_ELEMENT,(C0+1)*k0/M0.data.BYTES_PER_ELEMENT);Q.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,J0,0,0,C0,M0.width,M0.height,1,I0,e0)}M.clearLayerUpdates()}else Q.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,J0,0,0,0,M0.width,M0.height,K0.depth,I0,M0.data)}else Q.compressedTexImage3D(J.TEXTURE_2D_ARRAY,J0,m0,M0.width,M0.height,K0.depth,0,M0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(o0){if(f)Q.texSubImage3D(J.TEXTURE_2D_ARRAY,J0,0,0,0,M0.width,M0.height,K0.depth,I0,Z8,M0.data)}else Q.texImage3D(J.TEXTURE_2D_ARRAY,J0,m0,M0.width,M0.height,K0.depth,0,I0,Z8,M0.data)}else{if(o0&&N8)Q.texStorage2D(J.TEXTURE_2D,V0,m0,u0[0].width,u0[0].height);for(let J0=0,$0=u0.length;J0<$0;J0++)if(M0=u0[J0],M.format!==1023)if(I0!==null)if(o0){if(f)Q.compressedTexSubImage2D(J.TEXTURE_2D,J0,0,0,M0.width,M0.height,I0,M0.data)}else Q.compressedTexImage2D(J.TEXTURE_2D,J0,m0,M0.width,M0.height,0,M0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(o0){if(f)Q.texSubImage2D(J.TEXTURE_2D,J0,0,0,M0.width,M0.height,I0,Z8,M0.data)}else Q.texImage2D(J.TEXTURE_2D,J0,m0,M0.width,M0.height,0,I0,Z8,M0.data)}else if(M.isDataArrayTexture)if(o0){if(N8)Q.texStorage3D(J.TEXTURE_2D_ARRAY,V0,m0,K0.width,K0.height,K0.depth);if(f)if(M.layerUpdates.size>0){let J0=K$(K0.width,K0.height,M.format,M.type);for(let $0 of M.layerUpdates){let k0=K0.data.subarray($0*J0/K0.data.BYTES_PER_ELEMENT,($0+1)*J0/K0.data.BYTES_PER_ELEMENT);Q.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,$0,K0.width,K0.height,1,I0,Z8,k0)}M.clearLayerUpdates()}else Q.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,K0.width,K0.height,K0.depth,I0,Z8,K0.data)}else Q.texImage3D(J.TEXTURE_2D_ARRAY,0,m0,K0.width,K0.height,K0.depth,0,I0,Z8,K0.data);else if(M.isData3DTexture)if(o0){if(N8)Q.texStorage3D(J.TEXTURE_3D,V0,m0,K0.width,K0.height,K0.depth);if(f)Q.texSubImage3D(J.TEXTURE_3D,0,0,0,0,K0.width,K0.height,K0.depth,I0,Z8,K0.data)}else Q.texImage3D(J.TEXTURE_3D,0,m0,K0.width,K0.height,K0.depth,0,I0,Z8,K0.data);else if(M.isFramebufferTexture){if(N8)if(o0)Q.texStorage2D(J.TEXTURE_2D,V0,m0,K0.width,K0.height);else{let{width:J0,height:$0}=K0;for(let k0=0;k0<V0;k0++)Q.texImage2D(J.TEXTURE_2D,k0,m0,J0,$0,0,I0,Z8,null),J0>>=1,$0>>=1}}else if(u0.length>0){if(o0&&N8){let J0=j0(u0[0]);Q.texStorage2D(J.TEXTURE_2D,V0,m0,J0.width,J0.height)}for(let J0=0,$0=u0.length;J0<$0;J0++)if(M0=u0[J0],o0){if(f)Q.texSubImage2D(J.TEXTURE_2D,J0,0,0,I0,Z8,M0)}else Q.texImage2D(J.TEXTURE_2D,J0,m0,I0,Z8,M0);M.generateMipmaps=!1}else if(o0){if(N8){let J0=j0(K0);Q.texStorage2D(J.TEXTURE_2D,V0,m0,J0.width,J0.height)}if(f)Q.texSubImage2D(J.TEXTURE_2D,0,0,0,I0,Z8,K0)}else Q.texImage2D(J.TEXTURE_2D,0,m0,I0,Z8,K0);if(E(M))F(y);if(Y0.__version=u.version,M.onUpdate)M.onUpdate(M)}v.__version=M.version}function o(v,M,w){if(M.image.length!==6)return;let y=e(v,M),p=M.source;Q.bindTexture(J.TEXTURE_CUBE_MAP,v.__webglTexture,J.TEXTURE0+w);let u=$.get(p);if(p.version!==u.__version||y===!0){Q.activeTexture(J.TEXTURE0+w);let Y0=$8.getPrimaries($8.workingColorSpace),X0=M.colorSpace===""?null:$8.getPrimaries(M.colorSpace),O0=M.colorSpace===""||Y0===X0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,O0);let T0=M.isCompressedTexture||M.image[0].isCompressedTexture,K0=M.image[0]&&M.image[0].isDataTexture,I0=[];for(let $0=0;$0<6;$0++){if(!T0&&!K0)I0[$0]=R(M.image[$0],!0,W.maxCubemapSize);else I0[$0]=K0?M.image[$0].image:M.image[$0];I0[$0]=A0(M,I0[$0])}let Z8=I0[0],m0=Y.convert(M.format,M.colorSpace),M0=Y.convert(M.type),u0=O(M.internalFormat,m0,M0,M.colorSpace),o0=M.isVideoTexture!==!0,N8=u.__version===void 0||y===!0,f=p.dataReady,V0=k(M,Z8);a0(J.TEXTURE_CUBE_MAP,M);let J0;if(T0){if(o0&&N8)Q.texStorage2D(J.TEXTURE_CUBE_MAP,V0,u0,Z8.width,Z8.height);for(let $0=0;$0<6;$0++){J0=I0[$0].mipmaps;for(let k0=0;k0<J0.length;k0++){let C0=J0[k0];if(M.format!==1023)if(m0!==null)if(o0){if(f)Q.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,k0,0,0,C0.width,C0.height,m0,C0.data)}else Q.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,k0,u0,C0.width,C0.height,0,C0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(o0){if(f)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,k0,0,0,C0.width,C0.height,m0,M0,C0.data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,k0,u0,C0.width,C0.height,0,m0,M0,C0.data)}}}else{if(J0=M.mipmaps,o0&&N8){if(J0.length>0)V0++;let $0=j0(I0[0]);Q.texStorage2D(J.TEXTURE_CUBE_MAP,V0,u0,$0.width,$0.height)}for(let $0=0;$0<6;$0++)if(K0){if(o0){if(f)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,0,0,0,I0[$0].width,I0[$0].height,m0,M0,I0[$0].data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,0,u0,I0[$0].width,I0[$0].height,0,m0,M0,I0[$0].data);for(let k0=0;k0<J0.length;k0++){let e0=J0[k0].image[$0].image;if(o0){if(f)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,k0+1,0,0,e0.width,e0.height,m0,M0,e0.data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,k0+1,u0,e0.width,e0.height,0,m0,M0,e0.data)}}else{if(o0){if(f)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,0,0,0,m0,M0,I0[$0])}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,0,u0,m0,M0,I0[$0]);for(let k0=0;k0<J0.length;k0++){let C0=J0[k0];if(o0){if(f)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,k0+1,0,0,m0,M0,C0.image[$0])}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,k0+1,u0,m0,M0,C0.image[$0])}}}if(E(M))F(J.TEXTURE_CUBE_MAP);if(u.__version=p.version,M.onUpdate)M.onUpdate(M)}v.__version=M.version}function W0(v,M,w,y,p,u){let Y0=Y.convert(w.format,w.colorSpace),X0=Y.convert(w.type),O0=O(w.internalFormat,Y0,X0,w.colorSpace),T0=$.get(M),K0=$.get(w);if(K0.__renderTarget=M,!T0.__hasExternalTextures){let I0=Math.max(1,M.width>>u),Z8=Math.max(1,M.height>>u);if(p===J.TEXTURE_3D||p===J.TEXTURE_2D_ARRAY)Q.texImage3D(p,u,O0,I0,Z8,M.depth,0,Y0,X0,null);else Q.texImage2D(p,u,O0,I0,Z8,0,Y0,X0,null)}if(Q.bindFramebuffer(J.FRAMEBUFFER,v),G0(M))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,y,p,K0.__webglTexture,0,v0(M));else if(p===J.TEXTURE_2D||p>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&p<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,y,p,K0.__webglTexture,u);Q.bindFramebuffer(J.FRAMEBUFFER,null)}function s(v,M,w){if(J.bindRenderbuffer(J.RENDERBUFFER,v),M.depthBuffer){let y=M.depthTexture,p=y&&y.isDepthTexture?y.type:null,u=_(M.stencilBuffer,p),Y0=M.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=v0(M);if(G0(M))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,X0,u,M.width,M.height);else if(w)J.renderbufferStorageMultisample(J.RENDERBUFFER,X0,u,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,u,M.width,M.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,Y0,J.RENDERBUFFER,v)}else{let y=M.textures;for(let p=0;p<y.length;p++){let u=y[p],Y0=Y.convert(u.format,u.colorSpace),X0=Y.convert(u.type),O0=O(u.internalFormat,Y0,X0,u.colorSpace),T0=v0(M);if(w&&G0(M)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,T0,O0,M.width,M.height);else if(G0(M))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,T0,O0,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,O0,M.width,M.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function U0(v,M){if(M&&M.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Q.bindFramebuffer(J.FRAMEBUFFER,v),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let y=$.get(M.depthTexture);if(y.__renderTarget=M,!y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0;a(M.depthTexture,0);let p=y.__webglTexture,u=v0(M);if(M.depthTexture.format===1026)if(G0(M))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,p,0,u);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,p,0);else if(M.depthTexture.format===1027)if(G0(M))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,p,0,u);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,p,0);else throw Error("Unknown depthTexture format")}function q0(v){let M=$.get(v),w=v.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==v.depthTexture){let y=v.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(y){let p=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,y.removeEventListener("dispose",p)};y.addEventListener("dispose",p),M.__depthDisposeCallback=p}M.__boundDepthTexture=y}if(v.depthTexture&&!M.__autoAllocateDepthBuffer){if(w)throw Error("target.depthTexture not supported in Cube render targets");U0(M.__webglFramebuffer,v)}else if(w){M.__webglDepthbuffer=[];for(let y=0;y<6;y++)if(Q.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer[y]),M.__webglDepthbuffer[y]===void 0)M.__webglDepthbuffer[y]=J.createRenderbuffer(),s(M.__webglDepthbuffer[y],v,!1);else{let p=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,u=M.__webglDepthbuffer[y];J.bindRenderbuffer(J.RENDERBUFFER,u),J.framebufferRenderbuffer(J.FRAMEBUFFER,p,J.RENDERBUFFER,u)}}else if(Q.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=J.createRenderbuffer(),s(M.__webglDepthbuffer,v,!1);else{let y=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,p=M.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,p),J.framebufferRenderbuffer(J.FRAMEBUFFER,y,J.RENDERBUFFER,p)}Q.bindFramebuffer(J.FRAMEBUFFER,null)}function S0(v,M,w){let y=$.get(v);if(M!==void 0)W0(y.__webglFramebuffer,v,v.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(w!==void 0)q0(v)}function r(v){let M=v.texture,w=$.get(v),y=$.get(M);v.addEventListener("dispose",L);let p=v.textures,u=v.isWebGLCubeRenderTarget===!0,Y0=p.length>1;if(!Y0){if(y.__webglTexture===void 0)y.__webglTexture=J.createTexture();y.__version=M.version,K.memory.textures++}if(u){w.__webglFramebuffer=[];for(let X0=0;X0<6;X0++)if(M.mipmaps&&M.mipmaps.length>0){w.__webglFramebuffer[X0]=[];for(let O0=0;O0<M.mipmaps.length;O0++)w.__webglFramebuffer[X0][O0]=J.createFramebuffer()}else w.__webglFramebuffer[X0]=J.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){w.__webglFramebuffer=[];for(let X0=0;X0<M.mipmaps.length;X0++)w.__webglFramebuffer[X0]=J.createFramebuffer()}else w.__webglFramebuffer=J.createFramebuffer();if(Y0)for(let X0=0,O0=p.length;X0<O0;X0++){let T0=$.get(p[X0]);if(T0.__webglTexture===void 0)T0.__webglTexture=J.createTexture(),K.memory.textures++}if(v.samples>0&&G0(v)===!1){w.__webglMultisampledFramebuffer=J.createFramebuffer(),w.__webglColorRenderbuffer=[],Q.bindFramebuffer(J.FRAMEBUFFER,w.__webglMultisampledFramebuffer);for(let X0=0;X0<p.length;X0++){let O0=p[X0];w.__webglColorRenderbuffer[X0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,w.__webglColorRenderbuffer[X0]);let T0=Y.convert(O0.format,O0.colorSpace),K0=Y.convert(O0.type),I0=O(O0.internalFormat,T0,K0,O0.colorSpace,v.isXRRenderTarget===!0),Z8=v0(v);J.renderbufferStorageMultisample(J.RENDERBUFFER,Z8,I0,v.width,v.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.RENDERBUFFER,w.__webglColorRenderbuffer[X0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),v.depthBuffer)w.__webglDepthRenderbuffer=J.createRenderbuffer(),s(w.__webglDepthRenderbuffer,v,!0);Q.bindFramebuffer(J.FRAMEBUFFER,null)}}if(u){Q.bindTexture(J.TEXTURE_CUBE_MAP,y.__webglTexture),a0(J.TEXTURE_CUBE_MAP,M);for(let X0=0;X0<6;X0++)if(M.mipmaps&&M.mipmaps.length>0)for(let O0=0;O0<M.mipmaps.length;O0++)W0(w.__webglFramebuffer[X0][O0],v,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+X0,O0);else W0(w.__webglFramebuffer[X0],v,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+X0,0);if(E(M))F(J.TEXTURE_CUBE_MAP);Q.unbindTexture()}else if(Y0){for(let X0=0,O0=p.length;X0<O0;X0++){let T0=p[X0],K0=$.get(T0);if(Q.bindTexture(J.TEXTURE_2D,K0.__webglTexture),a0(J.TEXTURE_2D,T0),W0(w.__webglFramebuffer,v,T0,J.COLOR_ATTACHMENT0+X0,J.TEXTURE_2D,0),E(T0))F(J.TEXTURE_2D)}Q.unbindTexture()}else{let X0=J.TEXTURE_2D;if(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)X0=v.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Q.bindTexture(X0,y.__webglTexture),a0(X0,M),M.mipmaps&&M.mipmaps.length>0)for(let O0=0;O0<M.mipmaps.length;O0++)W0(w.__webglFramebuffer[O0],v,M,J.COLOR_ATTACHMENT0,X0,O0);else W0(w.__webglFramebuffer,v,M,J.COLOR_ATTACHMENT0,X0,0);if(E(M))F(X0);Q.unbindTexture()}if(v.depthBuffer)q0(v)}function Q0(v){let M=v.textures;for(let w=0,y=M.length;w<y;w++){let p=M[w];if(E(p)){let u=z(v),Y0=$.get(p).__webglTexture;Q.bindTexture(u,Y0),F(u),Q.unbindTexture()}}}let T=[],B0=[];function E0(v){if(v.samples>0){if(G0(v)===!1){let{textures:M,width:w,height:y}=v,p=J.COLOR_BUFFER_BIT,u=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Y0=$.get(v),X0=M.length>1;if(X0)for(let O0=0;O0<M.length;O0++)Q.bindFramebuffer(J.FRAMEBUFFER,Y0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.RENDERBUFFER,null),Q.bindFramebuffer(J.FRAMEBUFFER,Y0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.TEXTURE_2D,null,0);Q.bindFramebuffer(J.READ_FRAMEBUFFER,Y0.__webglMultisampledFramebuffer),Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,Y0.__webglFramebuffer);for(let O0=0;O0<M.length;O0++){if(v.resolveDepthBuffer){if(v.depthBuffer)p|=J.DEPTH_BUFFER_BIT;if(v.stencilBuffer&&v.resolveStencilBuffer)p|=J.STENCIL_BUFFER_BIT}if(X0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,Y0.__webglColorRenderbuffer[O0]);let T0=$.get(M[O0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,T0,0)}if(J.blitFramebuffer(0,0,w,y,0,0,w,y,p,J.NEAREST),q===!0){if(T.length=0,B0.length=0,T.push(J.COLOR_ATTACHMENT0+O0),v.depthBuffer&&v.resolveDepthBuffer===!1)T.push(u),B0.push(u),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,B0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,T)}}if(Q.bindFramebuffer(J.READ_FRAMEBUFFER,null),Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),X0)for(let O0=0;O0<M.length;O0++){Q.bindFramebuffer(J.FRAMEBUFFER,Y0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.RENDERBUFFER,Y0.__webglColorRenderbuffer[O0]);let T0=$.get(M[O0]).__webglTexture;Q.bindFramebuffer(J.FRAMEBUFFER,Y0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.TEXTURE_2D,T0,0)}Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,Y0.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&q){let M=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[M])}}}function v0(v){return Math.min(W.maxSamples,v.samples)}function G0(v){let M=$.get(v);return v.samples>0&&Z.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function d0(v){let M=K.render.frame;if(G.get(v)!==M)G.set(v,M),v.update()}function A0(v,M){let{colorSpace:w,format:y,type:p}=v;if(v.isCompressedTexture===!0||v.isVideoTexture===!0)return M;if(w!=="srgb-linear"&&w!=="")if($8.getTransfer(w)==="srgb"){if(y!==1023||p!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",w);return M}function j0(v){if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement)H.width=v.naturalWidth||v.width,H.height=v.naturalHeight||v.height;else if(typeof VideoFrame<"u"&&v instanceof VideoFrame)H.width=v.displayWidth,H.height=v.displayHeight;else H.width=v.width,H.height=v.height;return H}this.allocateTextureUnit=g,this.resetTextureUnits=x,this.setTexture2D=a,this.setTexture2DArray=d,this.setTexture3D=t,this.setTextureCube=n,this.rebindTextures=S0,this.setupRenderTarget=r,this.updateRenderTargetMipmap=Q0,this.updateMultisampleRenderTarget=E0,this.setupDepthRenderbuffer=q0,this.setupFrameBufferTexture=W0,this.useMultisampledRTT=G0}function NH(J,Z){function Q($,W=""){let Y,K=$8.getTransfer(W);if($===1009)return J.UNSIGNED_BYTE;if($===1017)return J.UNSIGNED_SHORT_4_4_4_4;if($===1018)return J.UNSIGNED_SHORT_5_5_5_1;if($===35902)return J.UNSIGNED_INT_5_9_9_9_REV;if($===1010)return J.BYTE;if($===1011)return J.SHORT;if($===1012)return J.UNSIGNED_SHORT;if($===1013)return J.INT;if($===1014)return J.UNSIGNED_INT;if($===1015)return J.FLOAT;if($===1016)return J.HALF_FLOAT;if($===1021)return J.ALPHA;if($===1022)return J.RGB;if($===1023)return J.RGBA;if($===1024)return J.LUMINANCE;if($===1025)return J.LUMINANCE_ALPHA;if($===1026)return J.DEPTH_COMPONENT;if($===1027)return J.DEPTH_STENCIL;if($===1028)return J.RED;if($===1029)return J.RED_INTEGER;if($===1030)return J.RG;if($===1031)return J.RG_INTEGER;if($===1033)return J.RGBA_INTEGER;if($===33776||$===33777||$===33778||$===33779)if(K==="srgb")if(Y=Z.get("WEBGL_compressed_texture_s3tc_srgb"),Y!==null){if($===33776)return Y.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===33777)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===33778)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===33779)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Y=Z.get("WEBGL_compressed_texture_s3tc"),Y!==null){if($===33776)return Y.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===33777)return Y.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===33778)return Y.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===33779)return Y.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===35840||$===35841||$===35842||$===35843)if(Y=Z.get("WEBGL_compressed_texture_pvrtc"),Y!==null){if($===35840)return Y.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===35841)return Y.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===35842)return Y.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===35843)return Y.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===36196||$===37492||$===37496)if(Y=Z.get("WEBGL_compressed_texture_etc"),Y!==null){if($===36196||$===37492)return K==="srgb"?Y.COMPRESSED_SRGB8_ETC2:Y.COMPRESSED_RGB8_ETC2;if($===37496)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Y.COMPRESSED_RGBA8_ETC2_EAC}else return null;if($===37808||$===37809||$===37810||$===37811||$===37812||$===37813||$===37814||$===37815||$===37816||$===37817||$===37818||$===37819||$===37820||$===37821)if(Y=Z.get("WEBGL_compressed_texture_astc"),Y!==null){if($===37808)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Y.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===37809)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Y.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===37810)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Y.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===37811)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Y.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===37812)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Y.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===37813)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Y.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===37814)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Y.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===37815)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Y.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===37816)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Y.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===37817)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Y.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===37818)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Y.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===37819)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Y.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===37820)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Y.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===37821)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Y.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===36492||$===36494||$===36495)if(Y=Z.get("EXT_texture_compression_bptc"),Y!==null){if($===36492)return K==="srgb"?Y.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Y.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===36494)return Y.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===36495)return Y.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===36283||$===36284||$===36285||$===36286)if(Y=Z.get("EXT_texture_compression_rgtc"),Y!==null){if($===36492)return Y.COMPRESSED_RED_RGTC1_EXT;if($===36284)return Y.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===36285)return Y.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===36286)return Y.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if($===1020)return J.UNSIGNED_INT_24_8;return J[$]!==void 0?J[$]:null}return{convert:Q}}class QW extends o8{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}class f0 extends z8{constructor(){super();this.isGroup=!0,this.type="Group"}}var OH={type:"move"};class n7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new f0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new f0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new f0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Z=this._hand;if(Z)for(let Q of J.hand.values())this._getHandJoint(Z,Q)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Z,Q){let $=null,W=null,Y=null,K=this._targetRay,X=this._grip,q=this._hand;if(J&&Z.session.visibilityState!=="visible-blurred"){if(q&&J.hand){Y=!0;for(let N of J.hand.values()){let R=Z.getJointPose(N,Q),E=this._getHandJoint(q,N);if(R!==null)E.matrix.fromArray(R.transform.matrix),E.matrix.decompose(E.position,E.rotation,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=R.radius;E.visible=R!==null}let H=q.joints["index-finger-tip"],G=q.joints["thumb-tip"],V=H.position.distanceTo(G.position),U=0.02,D=0.005;if(q.inputState.pinching&&V>U+D)q.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!q.inputState.pinching&&V<=U-D)q.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(W=Z.getPose(J.gripSpace,Q),W!==null){if(X.matrix.fromArray(W.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,W.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(W.linearVelocity);else X.hasLinearVelocity=!1;if(W.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(W.angularVelocity);else X.hasAngularVelocity=!1}}if(K!==null){if($=Z.getPose(J.targetRaySpace,Q),$===null&&W!==null)$=W;if($!==null){if(K.matrix.fromArray($.transform.matrix),K.matrix.decompose(K.position,K.rotation,K.scale),K.matrixWorldNeedsUpdate=!0,$.linearVelocity)K.hasLinearVelocity=!0,K.linearVelocity.copy($.linearVelocity);else K.hasLinearVelocity=!1;if($.angularVelocity)K.hasAngularVelocity=!0,K.angularVelocity.copy($.angularVelocity);else K.hasAngularVelocity=!1;this.dispatchEvent(OH)}}}if(K!==null)K.visible=$!==null;if(X!==null)X.visible=W!==null;if(q!==null)q.visible=Y!==null;return this}_getHandJoint(J,Z){if(J.joints[Z.jointName]===void 0){let Q=new f0;Q.matrixAutoUpdate=!1,Q.visible=!1,J.joints[Z.jointName]=Q,J.add(Q)}return J.joints[Z.jointName]}}var RH=`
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

}`;class $W{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Z,Q){if(this.texture===null){let $=new l8,W=J.properties.get($);if(W.__webglTexture=Z.texture,Z.depthNear!=Q.depthNear||Z.depthFar!=Q.depthFar)this.depthNear=Z.depthNear,this.depthFar=Z.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Z=J.cameras[0].viewport,Q=new P8({vertexShader:RH,fragmentShader:MH,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Z.z},depthHeight:{value:Z.w}}});this.mesh=new Z0(new Q5(20,20),Q)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class WW extends C6{constructor(J,Z){super();let Q=this,$=null,W=1,Y=null,K="local-floor",X=1,q=null,H=null,G=null,V=null,U=null,D=null,N=new $W,R=Z.getContextAttributes(),E=null,F=null,z=[],O=[],_=new i,k=null,P=new o8;P.viewport=new F8;let L=new o8;L.viewport=new F8;let S=[P,L],B=new QW,C=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let F0=z[e];if(F0===void 0)F0=new n7,z[e]=F0;return F0.getTargetRaySpace()},this.getControllerGrip=function(e){let F0=z[e];if(F0===void 0)F0=new n7,z[e]=F0;return F0.getGripSpace()},this.getHand=function(e){let F0=z[e];if(F0===void 0)F0=new n7,z[e]=F0;return F0.getHandSpace()};function x(e){let F0=O.indexOf(e.inputSource);if(F0===-1)return;let o=z[F0];if(o!==void 0)o.update(e.inputSource,e.frame,q||Y),o.dispatchEvent({type:e.type,data:e.inputSource})}function g(){$.removeEventListener("select",x),$.removeEventListener("selectstart",x),$.removeEventListener("selectend",x),$.removeEventListener("squeeze",x),$.removeEventListener("squeezestart",x),$.removeEventListener("squeezeend",x),$.removeEventListener("end",g),$.removeEventListener("inputsourceschange",m);for(let e=0;e<z.length;e++){let F0=O[e];if(F0===null)continue;O[e]=null,z[e].disconnect(F0)}C=null,j=null,N.reset(),J.setRenderTarget(E),U=null,V=null,G=null,$=null,F=null,a0.stop(),Q.isPresenting=!1,J.setPixelRatio(k),J.setSize(_.width,_.height,!1),Q.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(e){if(W=e,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(e){if(K=e,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return q||Y},this.setReferenceSpace=function(e){q=e},this.getBaseLayer=function(){return V!==null?V:U},this.getBinding=function(){return G},this.getFrame=function(){return D},this.getSession=function(){return $},this.setSession=async function(e){if($=e,$!==null){if(E=J.getRenderTarget(),$.addEventListener("select",x),$.addEventListener("selectstart",x),$.addEventListener("selectend",x),$.addEventListener("squeeze",x),$.addEventListener("squeezestart",x),$.addEventListener("squeezeend",x),$.addEventListener("end",g),$.addEventListener("inputsourceschange",m),R.xrCompatible!==!0)await Z.makeXRCompatible();if(k=J.getPixelRatio(),J.getSize(_),$.renderState.layers===void 0){let F0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:W};U=new XRWebGLLayer($,Z,F0),$.updateRenderState({baseLayer:U}),J.setPixelRatio(1),J.setSize(U.framebufferWidth,U.framebufferHeight,!1),F=new d8(U.framebufferWidth,U.framebufferHeight,{format:1023,type:1009,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil})}else{let F0=null,o=null,W0=null;if(R.depth)W0=R.stencil?Z.DEPTH24_STENCIL8:Z.DEPTH_COMPONENT24,F0=R.stencil?1027:1026,o=R.stencil?1020:1014;let s={colorFormat:Z.RGBA8,depthFormat:W0,scaleFactor:W};G=new XRWebGLBinding($,Z),V=G.createProjectionLayer(s),$.updateRenderState({layers:[V]}),J.setPixelRatio(1),J.setSize(V.textureWidth,V.textureHeight,!1),F=new d8(V.textureWidth,V.textureHeight,{format:1023,type:1009,depthTexture:new PZ(V.textureWidth,V.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,F0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:V.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(X),q=null,Y=await $.requestReferenceSpace(K),a0.setContext($),a0.start(),Q.isPresenting=!0,Q.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if($!==null)return $.environmentBlendMode},this.getDepthTexture=function(){return N.getDepthTexture()};function m(e){for(let F0=0;F0<e.removed.length;F0++){let o=e.removed[F0],W0=O.indexOf(o);if(W0>=0)O[W0]=null,z[W0].disconnect(o)}for(let F0=0;F0<e.added.length;F0++){let o=e.added[F0],W0=O.indexOf(o);if(W0===-1){for(let U0=0;U0<z.length;U0++)if(U0>=O.length){O.push(o),W0=U0;break}else if(O[U0]===null){O[U0]=o,W0=U0;break}if(W0===-1)break}let s=z[W0];if(s)s.connect(o)}}let a=new I,d=new I;function t(e,F0,o){a.setFromMatrixPosition(F0.matrixWorld),d.setFromMatrixPosition(o.matrixWorld);let W0=a.distanceTo(d),s=F0.projectionMatrix.elements,U0=o.projectionMatrix.elements,q0=s[14]/(s[10]-1),S0=s[14]/(s[10]+1),r=(s[9]+1)/s[5],Q0=(s[9]-1)/s[5],T=(s[8]-1)/s[0],B0=(U0[8]+1)/U0[0],E0=q0*T,v0=q0*B0,G0=W0/(-T+B0),d0=G0*-T;if(F0.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(d0),e.translateZ(G0),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),s[10]===-1)e.projectionMatrix.copy(F0.projectionMatrix),e.projectionMatrixInverse.copy(F0.projectionMatrixInverse);else{let A0=q0+G0,j0=S0+G0,v=E0-d0,M=v0+(W0-d0),w=r*S0/j0*A0,y=Q0*S0/j0*A0;e.projectionMatrix.makePerspective(v,M,w,y,A0,j0),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function n(e,F0){if(F0===null)e.matrixWorld.copy(e.matrix);else e.matrixWorld.multiplyMatrices(F0.matrixWorld,e.matrix);e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if($===null)return;let{near:F0,far:o}=e;if(N.texture!==null){if(N.depthNear>0)F0=N.depthNear;if(N.depthFar>0)o=N.depthFar}if(B.near=L.near=P.near=F0,B.far=L.far=P.far=o,C!==B.near||j!==B.far)$.updateRenderState({depthNear:B.near,depthFar:B.far}),C=B.near,j=B.far;P.layers.mask=e.layers.mask|2,L.layers.mask=e.layers.mask|4,B.layers.mask=P.layers.mask|L.layers.mask;let W0=e.parent,s=B.cameras;n(B,W0);for(let U0=0;U0<s.length;U0++)n(s[U0],W0);if(s.length===2)t(B,P,L);else B.projectionMatrix.copy(P.projectionMatrix);D0(e,B,W0)};function D0(e,F0,o){if(o===null)e.matrix.copy(F0.matrixWorld);else e.matrix.copy(o.matrixWorld),e.matrix.invert(),e.matrix.multiply(F0.matrixWorld);if(e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(F0.projectionMatrix),e.projectionMatrixInverse.copy(F0.projectionMatrixInverse),e.isPerspectiveCamera)e.fov=p9*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1}this.getCamera=function(){return B},this.getFoveation=function(){if(V===null&&U===null)return;return X},this.setFoveation=function(e){if(X=e,V!==null)V.fixedFoveation=e;if(U!==null&&U.fixedFoveation!==void 0)U.fixedFoveation=e},this.hasDepthSensing=function(){return N.texture!==null},this.getDepthSensingMesh=function(){return N.getMesh(B)};let N0=null;function x0(e,F0){if(H=F0.getViewerPose(q||Y),D=F0,H!==null){let o=H.views;if(U!==null)J.setRenderTargetFramebuffer(F,U.framebuffer),J.setRenderTarget(F);let W0=!1;if(o.length!==B.cameras.length)B.cameras.length=0,W0=!0;for(let U0=0;U0<o.length;U0++){let q0=o[U0],S0=null;if(U!==null)S0=U.getViewport(q0);else{let Q0=G.getViewSubImage(V,q0);if(S0=Q0.viewport,U0===0)J.setRenderTargetTextures(F,Q0.colorTexture,V.ignoreDepthValues?void 0:Q0.depthStencilTexture),J.setRenderTarget(F)}let r=S[U0];if(r===void 0)r=new o8,r.layers.enable(U0),r.viewport=new F8,S[U0]=r;if(r.matrix.fromArray(q0.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.projectionMatrix.fromArray(q0.projectionMatrix),r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.viewport.set(S0.x,S0.y,S0.width,S0.height),U0===0)B.matrix.copy(r.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale);if(W0===!0)B.cameras.push(r)}let s=$.enabledFeatures;if(s&&s.includes("depth-sensing")){let U0=G.getDepthInformation(o[0]);if(U0&&U0.isValid&&U0.texture)N.init(J,U0,$.renderState)}}for(let o=0;o<z.length;o++){let W0=O[o],s=z[o];if(W0!==null&&s!==void 0)s.update(W0,F0,q||Y)}if(N0)N0(e,F0);if(F0.detectedPlanes)Q.dispatchEvent({type:"planesdetected",data:F0});D=null}let a0=new d$;a0.setAnimationLoop(x0),this.setAnimationLoop=function(e){N0=e},this.dispose=function(){}}}var z6=new S5,zH=new Y8;function BH(J,Z){function Q(E,F){if(E.matrixAutoUpdate===!0)E.updateMatrix();F.value.copy(E.matrix)}function $(E,F){if(F.color.getRGB(E.fogColor.value,u$(J)),F.isFog)E.fogNear.value=F.near,E.fogFar.value=F.far;else if(F.isFogExp2)E.fogDensity.value=F.density}function W(E,F,z,O,_){if(F.isMeshBasicMaterial)Y(E,F);else if(F.isMeshLambertMaterial)Y(E,F);else if(F.isMeshToonMaterial)Y(E,F),V(E,F);else if(F.isMeshPhongMaterial)Y(E,F),G(E,F);else if(F.isMeshStandardMaterial){if(Y(E,F),U(E,F),F.isMeshPhysicalMaterial)D(E,F,_)}else if(F.isMeshMatcapMaterial)Y(E,F),N(E,F);else if(F.isMeshDepthMaterial)Y(E,F);else if(F.isMeshDistanceMaterial)Y(E,F),R(E,F);else if(F.isMeshNormalMaterial)Y(E,F);else if(F.isLineBasicMaterial){if(K(E,F),F.isLineDashedMaterial)X(E,F)}else if(F.isPointsMaterial)q(E,F,z,O);else if(F.isSpriteMaterial)H(E,F);else if(F.isShadowMaterial)E.color.value.copy(F.color),E.opacity.value=F.opacity;else if(F.isShaderMaterial)F.uniformsNeedUpdate=!1}function Y(E,F){if(E.opacity.value=F.opacity,F.color)E.diffuse.value.copy(F.color);if(F.emissive)E.emissive.value.copy(F.emissive).multiplyScalar(F.emissiveIntensity);if(F.map)E.map.value=F.map,Q(F.map,E.mapTransform);if(F.alphaMap)E.alphaMap.value=F.alphaMap,Q(F.alphaMap,E.alphaMapTransform);if(F.bumpMap){if(E.bumpMap.value=F.bumpMap,Q(F.bumpMap,E.bumpMapTransform),E.bumpScale.value=F.bumpScale,F.side===1)E.bumpScale.value*=-1}if(F.normalMap){if(E.normalMap.value=F.normalMap,Q(F.normalMap,E.normalMapTransform),E.normalScale.value.copy(F.normalScale),F.side===1)E.normalScale.value.negate()}if(F.displacementMap)E.displacementMap.value=F.displacementMap,Q(F.displacementMap,E.displacementMapTransform),E.displacementScale.value=F.displacementScale,E.displacementBias.value=F.displacementBias;if(F.emissiveMap)E.emissiveMap.value=F.emissiveMap,Q(F.emissiveMap,E.emissiveMapTransform);if(F.specularMap)E.specularMap.value=F.specularMap,Q(F.specularMap,E.specularMapTransform);if(F.alphaTest>0)E.alphaTest.value=F.alphaTest;let z=Z.get(F),O=z.envMap,_=z.envMapRotation;if(O){if(E.envMap.value=O,z6.copy(_),z6.x*=-1,z6.y*=-1,z6.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1)z6.y*=-1,z6.z*=-1;E.envMapRotation.value.setFromMatrix4(zH.makeRotationFromEuler(z6)),E.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,E.reflectivity.value=F.reflectivity,E.ior.value=F.ior,E.refractionRatio.value=F.refractionRatio}if(F.lightMap)E.lightMap.value=F.lightMap,E.lightMapIntensity.value=F.lightMapIntensity,Q(F.lightMap,E.lightMapTransform);if(F.aoMap)E.aoMap.value=F.aoMap,E.aoMapIntensity.value=F.aoMapIntensity,Q(F.aoMap,E.aoMapTransform)}function K(E,F){if(E.diffuse.value.copy(F.color),E.opacity.value=F.opacity,F.map)E.map.value=F.map,Q(F.map,E.mapTransform)}function X(E,F){E.dashSize.value=F.dashSize,E.totalSize.value=F.dashSize+F.gapSize,E.scale.value=F.scale}function q(E,F,z,O){if(E.diffuse.value.copy(F.color),E.opacity.value=F.opacity,E.size.value=F.size*z,E.scale.value=O*0.5,F.map)E.map.value=F.map,Q(F.map,E.uvTransform);if(F.alphaMap)E.alphaMap.value=F.alphaMap,Q(F.alphaMap,E.alphaMapTransform);if(F.alphaTest>0)E.alphaTest.value=F.alphaTest}function H(E,F){if(E.diffuse.value.copy(F.color),E.opacity.value=F.opacity,E.rotation.value=F.rotation,F.map)E.map.value=F.map,Q(F.map,E.mapTransform);if(F.alphaMap)E.alphaMap.value=F.alphaMap,Q(F.alphaMap,E.alphaMapTransform);if(F.alphaTest>0)E.alphaTest.value=F.alphaTest}function G(E,F){E.specular.value.copy(F.specular),E.shininess.value=Math.max(F.shininess,0.0001)}function V(E,F){if(F.gradientMap)E.gradientMap.value=F.gradientMap}function U(E,F){if(E.metalness.value=F.metalness,F.metalnessMap)E.metalnessMap.value=F.metalnessMap,Q(F.metalnessMap,E.metalnessMapTransform);if(E.roughness.value=F.roughness,F.roughnessMap)E.roughnessMap.value=F.roughnessMap,Q(F.roughnessMap,E.roughnessMapTransform);if(F.envMap)E.envMapIntensity.value=F.envMapIntensity}function D(E,F,z){if(E.ior.value=F.ior,F.sheen>0){if(E.sheenColor.value.copy(F.sheenColor).multiplyScalar(F.sheen),E.sheenRoughness.value=F.sheenRoughness,F.sheenColorMap)E.sheenColorMap.value=F.sheenColorMap,Q(F.sheenColorMap,E.sheenColorMapTransform);if(F.sheenRoughnessMap)E.sheenRoughnessMap.value=F.sheenRoughnessMap,Q(F.sheenRoughnessMap,E.sheenRoughnessMapTransform)}if(F.clearcoat>0){if(E.clearcoat.value=F.clearcoat,E.clearcoatRoughness.value=F.clearcoatRoughness,F.clearcoatMap)E.clearcoatMap.value=F.clearcoatMap,Q(F.clearcoatMap,E.clearcoatMapTransform);if(F.clearcoatRoughnessMap)E.clearcoatRoughnessMap.value=F.clearcoatRoughnessMap,Q(F.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform);if(F.clearcoatNormalMap){if(E.clearcoatNormalMap.value=F.clearcoatNormalMap,Q(F.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(F.clearcoatNormalScale),F.side===1)E.clearcoatNormalScale.value.negate()}}if(F.dispersion>0)E.dispersion.value=F.dispersion;if(F.iridescence>0){if(E.iridescence.value=F.iridescence,E.iridescenceIOR.value=F.iridescenceIOR,E.iridescenceThicknessMinimum.value=F.iridescenceThicknessRange[0],E.iridescenceThicknessMaximum.value=F.iridescenceThicknessRange[1],F.iridescenceMap)E.iridescenceMap.value=F.iridescenceMap,Q(F.iridescenceMap,E.iridescenceMapTransform);if(F.iridescenceThicknessMap)E.iridescenceThicknessMap.value=F.iridescenceThicknessMap,Q(F.iridescenceThicknessMap,E.iridescenceThicknessMapTransform)}if(F.transmission>0){if(E.transmission.value=F.transmission,E.transmissionSamplerMap.value=z.texture,E.transmissionSamplerSize.value.set(z.width,z.height),F.transmissionMap)E.transmissionMap.value=F.transmissionMap,Q(F.transmissionMap,E.transmissionMapTransform);if(E.thickness.value=F.thickness,F.thicknessMap)E.thicknessMap.value=F.thicknessMap,Q(F.thicknessMap,E.thicknessMapTransform);E.attenuationDistance.value=F.attenuationDistance,E.attenuationColor.value.copy(F.attenuationColor)}if(F.anisotropy>0){if(E.anisotropyVector.value.set(F.anisotropy*Math.cos(F.anisotropyRotation),F.anisotropy*Math.sin(F.anisotropyRotation)),F.anisotropyMap)E.anisotropyMap.value=F.anisotropyMap,Q(F.anisotropyMap,E.anisotropyMapTransform)}if(E.specularIntensity.value=F.specularIntensity,E.specularColor.value.copy(F.specularColor),F.specularColorMap)E.specularColorMap.value=F.specularColorMap,Q(F.specularColorMap,E.specularColorMapTransform);if(F.specularIntensityMap)E.specularIntensityMap.value=F.specularIntensityMap,Q(F.specularIntensityMap,E.specularIntensityMapTransform)}function N(E,F){if(F.matcap)E.matcap.value=F.matcap}function R(E,F){let z=Z.get(F).light;E.referencePosition.value.setFromMatrixPosition(z.matrixWorld),E.nearDistance.value=z.shadow.camera.near,E.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:W}}function _H(J,Z,Q,$){let W={},Y={},K=[],X=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function q(z,O){let _=O.program;$.uniformBlockBinding(z,_)}function H(z,O){let _=W[z.id];if(_===void 0)N(z),_=G(z),W[z.id]=_,z.addEventListener("dispose",E);let k=O.program;$.updateUBOMapping(z,k);let P=Z.render.frame;if(Y[z.id]!==P)U(z),Y[z.id]=P}function G(z){let O=V();z.__bindingPointIndex=O;let _=J.createBuffer(),k=z.__size,P=z.usage;return J.bindBuffer(J.UNIFORM_BUFFER,_),J.bufferData(J.UNIFORM_BUFFER,k,P),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,O,_),_}function V(){for(let z=0;z<X;z++)if(K.indexOf(z)===-1)return K.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function U(z){let O=W[z.id],_=z.uniforms,k=z.__cache;J.bindBuffer(J.UNIFORM_BUFFER,O);for(let P=0,L=_.length;P<L;P++){let S=Array.isArray(_[P])?_[P]:[_[P]];for(let B=0,C=S.length;B<C;B++){let j=S[B];if(D(j,P,B,k)===!0){let x=j.__offset,g=Array.isArray(j.value)?j.value:[j.value],m=0;for(let a=0;a<g.length;a++){let d=g[a],t=R(d);if(typeof d==="number"||typeof d==="boolean")j.__data[0]=d,J.bufferSubData(J.UNIFORM_BUFFER,x+m,j.__data);else if(d.isMatrix3)j.__data[0]=d.elements[0],j.__data[1]=d.elements[1],j.__data[2]=d.elements[2],j.__data[3]=0,j.__data[4]=d.elements[3],j.__data[5]=d.elements[4],j.__data[6]=d.elements[5],j.__data[7]=0,j.__data[8]=d.elements[6],j.__data[9]=d.elements[7],j.__data[10]=d.elements[8],j.__data[11]=0;else d.toArray(j.__data,m),m+=t.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,x,j.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function D(z,O,_,k){let P=z.value,L=O+"_"+_;if(k[L]===void 0){if(typeof P==="number"||typeof P==="boolean")k[L]=P;else k[L]=P.clone();return!0}else{let S=k[L];if(typeof P==="number"||typeof P==="boolean"){if(S!==P)return k[L]=P,!0}else if(S.equals(P)===!1)return S.copy(P),!0}return!1}function N(z){let O=z.uniforms,_=0,k=16;for(let L=0,S=O.length;L<S;L++){let B=Array.isArray(O[L])?O[L]:[O[L]];for(let C=0,j=B.length;C<j;C++){let x=B[C],g=Array.isArray(x.value)?x.value:[x.value];for(let m=0,a=g.length;m<a;m++){let d=g[m],t=R(d),n=_%k,D0=n%t.boundary,N0=n+D0;if(_+=D0,N0!==0&&k-N0<t.storage)_+=k-N0;x.__data=new Float32Array(t.storage/Float32Array.BYTES_PER_ELEMENT),x.__offset=_,_+=t.storage}}}let P=_%k;if(P>0)_+=k-P;return z.__size=_,z.__cache={},this}function R(z){let O={boundary:0,storage:0};if(typeof z==="number"||typeof z==="boolean")O.boundary=4,O.storage=4;else if(z.isVector2)O.boundary=8,O.storage=8;else if(z.isVector3||z.isColor)O.boundary=16,O.storage=12;else if(z.isVector4)O.boundary=16,O.storage=16;else if(z.isMatrix3)O.boundary=48,O.storage=48;else if(z.isMatrix4)O.boundary=64,O.storage=64;else if(z.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z);return O}function E(z){let O=z.target;O.removeEventListener("dispose",E);let _=K.indexOf(O.__bindingPointIndex);K.splice(_,1),J.deleteBuffer(W[O.id]),delete W[O.id],delete Y[O.id]}function F(){for(let z in W)J.deleteBuffer(W[z]);K=[],W={},Y={}}return{bind:q,update:H,dispose:F}}class AZ{constructor(J={}){let{canvas:Z=k4(),context:Q=null,depth:$=!0,stencil:W=!1,alpha:Y=!1,antialias:K=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:q=!1,powerPreference:H="default",failIfMajorPerformanceCaveat:G=!1,reverseDepthBuffer:V=!1}=J;this.isWebGLRenderer=!0;let U;if(Q!==null){if(typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");U=Q.getContextAttributes().alpha}else U=Y;let D=new Uint32Array(4),N=new Int32Array(4),R=null,E=null,F=[],z=[];this.domElement=Z,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let O=this,_=!1,k=0,P=0,L=null,S=-1,B=null,C=new F8,j=new F8,x=null,g=new _0(0),m=0,a=Z.width,d=Z.height,t=1,n=null,D0=null,N0=new F8(0,0,a,d),x0=new F8(0,0,a,d),a0=!1,e=new YJ,F0=!1,o=!1,W0=new Y8,s=new Y8,U0=new I,q0=new F8,S0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},r=!1;function Q0(){return L===null?t:1}let T=Q;function B0(A,b){return Z.getContext(A,b)}try{let A={alpha:!0,depth:$,stencil:W,antialias:K,premultipliedAlpha:X,preserveDrawingBuffer:q,powerPreference:H,failIfMajorPerformanceCaveat:G};if("setAttribute"in Z)Z.setAttribute("data-engine","three.js r170");if(Z.addEventListener("webglcontextlost",J0,!1),Z.addEventListener("webglcontextrestored",$0,!1),Z.addEventListener("webglcontextcreationerror",k0,!1),T===null){if(T=B0("webgl2",A),T===null)if(B0("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let E0,v0,G0,d0,A0,j0,v,M,w,y,p,u,Y0,X0,O0,T0,K0,I0,Z8,m0,M0,u0,o0,N8;function f(){if(E0=new bK(T),E0.init(),u0=new NH(T,E0),v0=new vK(T,E0,J,u0),G0=new FH(T,E0),v0.reverseDepthBuffer&&V)G0.buffers.depth.setReversed(!0);d0=new uK(T),A0=new JH,j0=new EH(T,E0,G0,A0,v0,u0,d0),v=new yK(O),M=new hK(O),w=new o4(T),o0=new TK(T,w),y=new pK(T,w,d0,o0),p=new lK(T,y,w,d0),Z8=new mK(T,v0,j0),T0=new jK(A0),u=new eX(O,v,M,E0,v0,o0,T0),Y0=new BH(O,A0),X0=new QH,O0=new HH(E0),I0=new wK(O,v,M,G0,p,U,X),K0=new UH(O,p,v0),N8=new _H(T,d0,v0,G0),m0=new SK(T,E0,d0),M0=new gK(T,E0,d0),d0.programs=u.programs,O.capabilities=v0,O.extensions=E0,O.properties=A0,O.renderLists=X0,O.shadowMap=K0,O.state=G0,O.info=d0}f();let V0=new WW(O,T);this.xr=V0,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let A=E0.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=E0.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return t},this.setPixelRatio=function(A){if(A===void 0)return;t=A,this.setSize(a,d,!1)},this.getSize=function(A){return A.set(a,d)},this.setSize=function(A,b,l=!0){if(V0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(a=A,d=b,Z.width=Math.floor(A*t),Z.height=Math.floor(b*t),l===!0)Z.style.width=A+"px",Z.style.height=b+"px";this.setViewport(0,0,A,b)},this.getDrawingBufferSize=function(A){return A.set(a*t,d*t).floor()},this.setDrawingBufferSize=function(A,b,l){a=A,d=b,t=l,Z.width=Math.floor(A*l),Z.height=Math.floor(b*l),this.setViewport(0,0,A,b)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(N0)},this.setViewport=function(A,b,l,c){if(A.isVector4)N0.set(A.x,A.y,A.z,A.w);else N0.set(A,b,l,c);G0.viewport(C.copy(N0).multiplyScalar(t).round())},this.getScissor=function(A){return A.copy(x0)},this.setScissor=function(A,b,l,c){if(A.isVector4)x0.set(A.x,A.y,A.z,A.w);else x0.set(A,b,l,c);G0.scissor(j.copy(x0).multiplyScalar(t).round())},this.getScissorTest=function(){return a0},this.setScissorTest=function(A){G0.setScissorTest(a0=A)},this.setOpaqueSort=function(A){n=A},this.setTransparentSort=function(A){D0=A},this.getClearColor=function(A){return A.copy(I0.getClearColor())},this.setClearColor=function(){I0.setClearColor.apply(I0,arguments)},this.getClearAlpha=function(){return I0.getClearAlpha()},this.setClearAlpha=function(){I0.setClearAlpha.apply(I0,arguments)},this.clear=function(A=!0,b=!0,l=!0){let c=0;if(A){let h=!1;if(L!==null){let R0=L.texture.format;h=R0===1033||R0===1031||R0===1029}if(h){let R0=L.texture.type,P0=R0===1009||R0===1014||R0===1012||R0===1020||R0===1017||R0===1018,h0=I0.getClearColor(),b0=I0.getClearAlpha(),i0=h0.r,r0=h0.g,p0=h0.b;if(P0)D[0]=i0,D[1]=r0,D[2]=p0,D[3]=b0,T.clearBufferuiv(T.COLOR,0,D);else N[0]=i0,N[1]=r0,N[2]=p0,N[3]=b0,T.clearBufferiv(T.COLOR,0,N)}else c|=T.COLOR_BUFFER_BIT}if(b)c|=T.DEPTH_BUFFER_BIT;if(l)c|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);T.clear(c)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Z.removeEventListener("webglcontextlost",J0,!1),Z.removeEventListener("webglcontextrestored",$0,!1),Z.removeEventListener("webglcontextcreationerror",k0,!1),X0.dispose(),O0.dispose(),A0.dispose(),v.dispose(),M.dispose(),p.dispose(),o0.dispose(),N8.dispose(),u.dispose(),V0.dispose(),V0.removeEventListener("sessionstart",A5),V0.removeEventListener("sessionend",qQ),D6.stop()};function J0(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function $0(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let A=d0.autoReset,b=K0.enabled,l=K0.autoUpdate,c=K0.needsUpdate,h=K0.type;f(),d0.autoReset=A,K0.enabled=b,K0.autoUpdate=l,K0.needsUpdate=c,K0.type=h}function k0(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function C0(A){let b=A.target;b.removeEventListener("dispose",C0),e0(b)}function e0(A){C8(A),A0.remove(A)}function C8(A){let b=A0.get(A).programs;if(b!==void 0){if(b.forEach(function(l){u.releaseProgram(l)}),A.isShaderMaterial)u.releaseShaderCache(A)}}this.renderBufferDirect=function(A,b,l,c,h,R0){if(b===null)b=S0;let P0=h.isMesh&&h.matrixWorld.determinant()<0,h0=H4(A,b,l,c,h);G0.setMaterial(c,P0);let b0=l.index,i0=1;if(c.wireframe===!0){if(b0=y.getWireframeAttribute(l),b0===void 0)return;i0=2}let r0=l.drawRange,p0=l.attributes.position,W8=r0.start*i0,O8=(r0.start+r0.count)*i0;if(R0!==null)W8=Math.max(W8,R0.start*i0),O8=Math.min(O8,(R0.start+R0.count)*i0);if(b0!==null)W8=Math.max(W8,0),O8=Math.min(O8,b0.count);else if(p0!==void 0&&p0!==null)W8=Math.max(W8,0),O8=Math.min(O8,p0.count);let R8=O8-W8;if(R8<0||R8===1/0)return;o0.setup(h,c,h0,l,b0);let i8,X8=m0;if(b0!==null)i8=w.get(b0),X8=M0,X8.setIndex(i8);if(h.isMesh)if(c.wireframe===!0)G0.setLineWidth(c.wireframeLinewidth*Q0()),X8.setMode(T.LINES);else X8.setMode(T.TRIANGLES);else if(h.isLine){let g0=c.linewidth;if(g0===void 0)g0=1;if(G0.setLineWidth(g0*Q0()),h.isLineSegments)X8.setMode(T.LINES);else if(h.isLineLoop)X8.setMode(T.LINE_LOOP);else X8.setMode(T.LINE_STRIP)}else if(h.isPoints)X8.setMode(T.POINTS);else if(h.isSprite)X8.setMode(T.TRIANGLES);if(h.isBatchedMesh)if(h._multiDrawInstances!==null)X8.renderMultiDrawInstances(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount,h._multiDrawInstances);else if(!E0.get("WEBGL_multi_draw")){let{_multiDrawStarts:g0,_multiDrawCounts:f5,_multiDrawCount:H8}=h,N5=b0?w.get(b0).bytesPerElement:1,b6=A0.get(c).currentProgram.getUniforms();for(let e8=0;e8<H8;e8++)b6.setValue(T,"_gl_DrawID",e8),X8.render(g0[e8]/N5,f5[e8])}else X8.renderMultiDraw(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount);else if(h.isInstancedMesh)X8.renderInstances(W8,R8,h.count);else if(l.isInstancedBufferGeometry){let g0=l._maxInstanceCount!==void 0?l._maxInstanceCount:1/0,f5=Math.min(l.instanceCount,g0);X8.renderInstances(W8,R8,f5)}else X8.render(W8,R8)};function p8(A,b,l){if(A.transparent===!0&&A.side===2&&A.forceSinglePass===!1)A.side=1,A.needsUpdate=!0,F7(A,b,l),A.side=0,A.needsUpdate=!0,F7(A,b,l),A.side=2;else F7(A,b,l)}this.compile=function(A,b,l=null){if(l===null)l=A;if(E=O0.get(l),E.init(b),z.push(E),l.traverseVisible(function(h){if(h.isLight&&h.layers.test(b.layers)){if(E.pushLight(h),h.castShadow)E.pushShadow(h)}}),A!==l)A.traverseVisible(function(h){if(h.isLight&&h.layers.test(b.layers)){if(E.pushLight(h),h.castShadow)E.pushShadow(h)}});E.setupLights();let c=new Set;return A.traverse(function(h){if(!(h.isMesh||h.isPoints||h.isLine||h.isSprite))return;let R0=h.material;if(R0)if(Array.isArray(R0))for(let P0=0;P0<R0.length;P0++){let h0=R0[P0];p8(h0,l,h),c.add(h0)}else p8(R0,l,h),c.add(R0)}),z.pop(),E=null,c},this.compileAsync=function(A,b,l=null){let c=this.compile(A,b,l);return new Promise((h)=>{function R0(){if(c.forEach(function(P0){if(A0.get(P0).currentProgram.isReady())c.delete(P0)}),c.size===0){h(A);return}setTimeout(R0,10)}if(E0.get("KHR_parallel_shader_compile")!==null)R0();else setTimeout(R0,10)})};let K8=null;function y5(A){if(K8)K8(A)}function A5(){D6.stop()}function qQ(){D6.start()}let D6=new d$;if(D6.setAnimationLoop(y5),typeof self<"u")D6.setContext(self);this.setAnimationLoop=function(A){K8=A,V0.setAnimationLoop(A),A===null?D6.stop():D6.start()},V0.addEventListener("sessionstart",A5),V0.addEventListener("sessionend",qQ),this.render=function(A,b){if(b!==void 0&&b.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(b.parent===null&&b.matrixWorldAutoUpdate===!0)b.updateMatrixWorld();if(V0.enabled===!0&&V0.isPresenting===!0){if(V0.cameraAutoUpdate===!0)V0.updateCamera(b);b=V0.getCamera()}if(A.isScene===!0)A.onBeforeRender(O,A,b,L);if(E=O0.get(A,z.length),E.init(b),z.push(E),s.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),e.setFromProjectionMatrix(s),o=this.localClippingEnabled,F0=T0.init(this.clippingPlanes,o),R=X0.get(A,F.length),R.init(),F.push(R),V0.enabled===!0&&V0.isPresenting===!0){let R0=O.xr.getDepthSensingMesh();if(R0!==null)SJ(R0,b,-1/0,O.sortObjects)}if(SJ(A,b,0,O.sortObjects),R.finish(),O.sortObjects===!0)R.sort(n,D0);if(r=V0.enabled===!1||V0.isPresenting===!1||V0.hasDepthSensing()===!1,r)I0.addToRenderList(R,A);if(this.info.render.frame++,F0===!0)T0.beginShadows();let l=E.state.shadowsArray;if(K0.render(l,A,b),F0===!0)T0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:c,transmissive:h}=R;if(E.setupLights(),b.isArrayCamera){let R0=b.cameras;if(h.length>0)for(let P0=0,h0=R0.length;P0<h0;P0++){let b0=R0[P0];UQ(c,h,A,b0)}if(r)I0.render(A);for(let P0=0,h0=R0.length;P0<h0;P0++){let b0=R0[P0];GQ(R,A,b0,b0.viewport)}}else{if(h.length>0)UQ(c,h,A,b);if(r)I0.render(A);GQ(R,A,b)}if(L!==null)j0.updateMultisampleRenderTarget(L),j0.updateRenderTargetMipmap(L);if(A.isScene===!0)A.onAfterRender(O,A,b);if(o0.resetDefaultState(),S=-1,B=null,z.pop(),z.length>0){if(E=z[z.length-1],F0===!0)T0.setGlobalState(O.clippingPlanes,E.state.camera)}else E=null;if(F.pop(),F.length>0)R=F[F.length-1];else R=null};function SJ(A,b,l,c){if(A.visible===!1)return;if(A.layers.test(b.layers)){if(A.isGroup)l=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(b)}else if(A.isLight){if(E.pushLight(A),A.castShadow)E.pushShadow(A)}else if(A.isSprite){if(!A.frustumCulled||e.intersectsSprite(A)){if(c)q0.setFromMatrixPosition(A.matrixWorld).applyMatrix4(s);let P0=p.update(A),h0=A.material;if(h0.visible)R.push(A,P0,h0,l,q0.z,null)}}else if(A.isMesh||A.isLine||A.isPoints){if(!A.frustumCulled||e.intersectsObject(A)){let P0=p.update(A),h0=A.material;if(c){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();q0.copy(A.boundingSphere.center)}else{if(P0.boundingSphere===null)P0.computeBoundingSphere();q0.copy(P0.boundingSphere.center)}q0.applyMatrix4(A.matrixWorld).applyMatrix4(s)}if(Array.isArray(h0)){let b0=P0.groups;for(let i0=0,r0=b0.length;i0<r0;i0++){let p0=b0[i0],W8=h0[p0.materialIndex];if(W8&&W8.visible)R.push(A,P0,W8,l,q0.z,p0)}}else if(h0.visible)R.push(A,P0,h0,l,q0.z,null)}}}let R0=A.children;for(let P0=0,h0=R0.length;P0<h0;P0++)SJ(R0[P0],b,l,c)}function GQ(A,b,l,c){let{opaque:h,transmissive:R0,transparent:P0}=A;if(E.setupLightsView(l),F0===!0)T0.setGlobalState(O.clippingPlanes,l);if(c)G0.viewport(C.copy(c));if(h.length>0)V7(h,b,l);if(R0.length>0)V7(R0,b,l);if(P0.length>0)V7(P0,b,l);G0.buffers.depth.setTest(!0),G0.buffers.depth.setMask(!0),G0.buffers.color.setMask(!0),G0.setPolygonOffset(!1)}function UQ(A,b,l,c){if((l.isScene===!0?l.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[c.id]===void 0)E.state.transmissionRenderTarget[c.id]=new d8(1,1,{generateMipmaps:!0,type:E0.has("EXT_color_buffer_half_float")||E0.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$8.workingColorSpace});let R0=E.state.transmissionRenderTarget[c.id],P0=c.viewport||C;R0.setSize(P0.z,P0.w);let h0=O.getRenderTarget();if(O.setRenderTarget(R0),O.getClearColor(g),m=O.getClearAlpha(),m<1)O.setClearColor(16777215,0.5);if(O.clear(),r)I0.render(l);let b0=O.toneMapping;O.toneMapping=0;let i0=c.viewport;if(c.viewport!==void 0)c.viewport=void 0;if(E.setupLightsView(c),F0===!0)T0.setGlobalState(O.clippingPlanes,c);if(V7(A,l,c),j0.updateMultisampleRenderTarget(R0),j0.updateRenderTargetMipmap(R0),E0.has("WEBGL_multisampled_render_to_texture")===!1){let r0=!1;for(let p0=0,W8=b.length;p0<W8;p0++){let O8=b[p0],R8=O8.object,i8=O8.geometry,X8=O8.material,g0=O8.group;if(X8.side===2&&R8.layers.test(c.layers)){let f5=X8.side;X8.side=1,X8.needsUpdate=!0,VQ(R8,l,c,i8,X8,g0),X8.side=f5,X8.needsUpdate=!0,r0=!0}}if(r0===!0)j0.updateMultisampleRenderTarget(R0),j0.updateRenderTargetMipmap(R0)}if(O.setRenderTarget(h0),O.setClearColor(g,m),i0!==void 0)c.viewport=i0;O.toneMapping=b0}function V7(A,b,l){let c=b.isScene===!0?b.overrideMaterial:null;for(let h=0,R0=A.length;h<R0;h++){let P0=A[h],h0=P0.object,b0=P0.geometry,i0=c===null?P0.material:c,r0=P0.group;if(h0.layers.test(l.layers))VQ(h0,b,l,b0,i0,r0)}}function VQ(A,b,l,c,h,R0){if(A.onBeforeRender(O,b,l,c,h,R0),A.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),h.onBeforeRender(O,b,l,c,A,R0),h.transparent===!0&&h.side===2&&h.forceSinglePass===!1)h.side=1,h.needsUpdate=!0,O.renderBufferDirect(l,b,c,h,A,R0),h.side=0,h.needsUpdate=!0,O.renderBufferDirect(l,b,c,h,A,R0),h.side=2;else O.renderBufferDirect(l,b,c,h,A,R0);A.onAfterRender(O,b,l,c,h,R0)}function F7(A,b,l){if(b.isScene!==!0)b=S0;let c=A0.get(A),h=E.state.lights,R0=E.state.shadowsArray,P0=h.state.version,h0=u.getParameters(A,h.state,R0,b,l),b0=u.getProgramCacheKey(h0),i0=c.programs;if(c.environment=A.isMeshStandardMaterial?b.environment:null,c.fog=b.fog,c.envMap=(A.isMeshStandardMaterial?M:v).get(A.envMap||c.environment),c.envMapRotation=c.environment!==null&&A.envMap===null?b.environmentRotation:A.envMapRotation,i0===void 0)A.addEventListener("dispose",C0),i0=new Map,c.programs=i0;let r0=i0.get(b0);if(r0!==void 0){if(c.currentProgram===r0&&c.lightsStateVersion===P0)return DQ(A,h0),r0}else h0.uniforms=u.getUniforms(A),A.onBeforeCompile(h0,O),r0=u.acquireProgram(h0,b0),i0.set(b0,r0),c.uniforms=h0.uniforms;let p0=c.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)p0.clippingPlanes=T0.uniform;if(DQ(A,h0),c.needsLights=G4(A),c.lightsStateVersion=P0,c.needsLights)p0.ambientLightColor.value=h.state.ambient,p0.lightProbe.value=h.state.probe,p0.directionalLights.value=h.state.directional,p0.directionalLightShadows.value=h.state.directionalShadow,p0.spotLights.value=h.state.spot,p0.spotLightShadows.value=h.state.spotShadow,p0.rectAreaLights.value=h.state.rectArea,p0.ltc_1.value=h.state.rectAreaLTC1,p0.ltc_2.value=h.state.rectAreaLTC2,p0.pointLights.value=h.state.point,p0.pointLightShadows.value=h.state.pointShadow,p0.hemisphereLights.value=h.state.hemi,p0.directionalShadowMap.value=h.state.directionalShadowMap,p0.directionalShadowMatrix.value=h.state.directionalShadowMatrix,p0.spotShadowMap.value=h.state.spotShadowMap,p0.spotLightMatrix.value=h.state.spotLightMatrix,p0.spotLightMap.value=h.state.spotLightMap,p0.pointShadowMap.value=h.state.pointShadowMap,p0.pointShadowMatrix.value=h.state.pointShadowMatrix;return c.currentProgram=r0,c.uniformsList=null,r0}function FQ(A){if(A.uniformsList===null){let b=A.currentProgram.getUniforms();A.uniformsList=x9.seqWithValue(b.seq,A.uniforms)}return A.uniformsList}function DQ(A,b){let l=A0.get(A);l.outputColorSpace=b.outputColorSpace,l.batching=b.batching,l.batchingColor=b.batchingColor,l.instancing=b.instancing,l.instancingColor=b.instancingColor,l.instancingMorph=b.instancingMorph,l.skinning=b.skinning,l.morphTargets=b.morphTargets,l.morphNormals=b.morphNormals,l.morphColors=b.morphColors,l.morphTargetsCount=b.morphTargetsCount,l.numClippingPlanes=b.numClippingPlanes,l.numIntersection=b.numClipIntersection,l.vertexAlphas=b.vertexAlphas,l.vertexTangents=b.vertexTangents,l.toneMapping=b.toneMapping}function H4(A,b,l,c,h){if(b.isScene!==!0)b=S0;j0.resetTextureUnits();let R0=b.fog,P0=c.isMeshStandardMaterial?b.environment:null,h0=L===null?O.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:"srgb-linear",b0=(c.isMeshStandardMaterial?M:v).get(c.envMap||P0),i0=c.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,r0=!!l.attributes.tangent&&(!!c.normalMap||c.anisotropy>0),p0=!!l.morphAttributes.position,W8=!!l.morphAttributes.normal,O8=!!l.morphAttributes.color,R8=0;if(c.toneMapped){if(L===null||L.isXRRenderTarget===!0)R8=O.toneMapping}let i8=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,X8=i8!==void 0?i8.length:0,g0=A0.get(c),f5=E.state.lights;if(F0===!0){if(o===!0||A!==B){let H5=A===B&&c.id===S;T0.setState(c,A,H5)}}let H8=!1;if(c.version===g0.__version){if(g0.needsLights&&g0.lightsStateVersion!==f5.state.version)H8=!0;else if(g0.outputColorSpace!==h0)H8=!0;else if(h.isBatchedMesh&&g0.batching===!1)H8=!0;else if(!h.isBatchedMesh&&g0.batching===!0)H8=!0;else if(h.isBatchedMesh&&g0.batchingColor===!0&&h.colorTexture===null)H8=!0;else if(h.isBatchedMesh&&g0.batchingColor===!1&&h.colorTexture!==null)H8=!0;else if(h.isInstancedMesh&&g0.instancing===!1)H8=!0;else if(!h.isInstancedMesh&&g0.instancing===!0)H8=!0;else if(h.isSkinnedMesh&&g0.skinning===!1)H8=!0;else if(!h.isSkinnedMesh&&g0.skinning===!0)H8=!0;else if(h.isInstancedMesh&&g0.instancingColor===!0&&h.instanceColor===null)H8=!0;else if(h.isInstancedMesh&&g0.instancingColor===!1&&h.instanceColor!==null)H8=!0;else if(h.isInstancedMesh&&g0.instancingMorph===!0&&h.morphTexture===null)H8=!0;else if(h.isInstancedMesh&&g0.instancingMorph===!1&&h.morphTexture!==null)H8=!0;else if(g0.envMap!==b0)H8=!0;else if(c.fog===!0&&g0.fog!==R0)H8=!0;else if(g0.numClippingPlanes!==void 0&&(g0.numClippingPlanes!==T0.numPlanes||g0.numIntersection!==T0.numIntersection))H8=!0;else if(g0.vertexAlphas!==i0)H8=!0;else if(g0.vertexTangents!==r0)H8=!0;else if(g0.morphTargets!==p0)H8=!0;else if(g0.morphNormals!==W8)H8=!0;else if(g0.morphColors!==O8)H8=!0;else if(g0.toneMapping!==R8)H8=!0;else if(g0.morphTargetsCount!==X8)H8=!0}else H8=!0,g0.__version=c.version;let N5=g0.currentProgram;if(H8===!0)N5=F7(c,b,h);let b6=!1,e8=!1,M9=!1,M8=N5.getUniforms(),k5=g0.uniforms;if(G0.useProgram(N5.program))b6=!0,e8=!0,M9=!0;if(c.id!==S)S=c.id,e8=!0;if(b6||B!==A){if(G0.buffers.depth.getReversed())W0.copy(A.projectionMatrix),w4(W0),T4(W0),M8.setValue(T,"projectionMatrix",W0);else M8.setValue(T,"projectionMatrix",A.projectionMatrix);M8.setValue(T,"viewMatrix",A.matrixWorldInverse);let i5=M8.map.cameraPosition;if(i5!==void 0)i5.setValue(T,U0.setFromMatrixPosition(A.matrixWorld));if(v0.logarithmicDepthBuffer)M8.setValue(T,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(c.isMeshPhongMaterial||c.isMeshToonMaterial||c.isMeshLambertMaterial||c.isMeshBasicMaterial||c.isMeshStandardMaterial||c.isShaderMaterial)M8.setValue(T,"isOrthographic",A.isOrthographicCamera===!0);if(B!==A)B=A,e8=!0,M9=!0}if(h.isSkinnedMesh){M8.setOptional(T,h,"bindMatrix"),M8.setOptional(T,h,"bindMatrixInverse");let H5=h.skeleton;if(H5){if(H5.boneTexture===null)H5.computeBoneTexture();M8.setValue(T,"boneTexture",H5.boneTexture,j0)}}if(h.isBatchedMesh){if(M8.setOptional(T,h,"batchingTexture"),M8.setValue(T,"batchingTexture",h._matricesTexture,j0),M8.setOptional(T,h,"batchingIdTexture"),M8.setValue(T,"batchingIdTexture",h._indirectTexture,j0),M8.setOptional(T,h,"batchingColorTexture"),h._colorsTexture!==null)M8.setValue(T,"batchingColorTexture",h._colorsTexture,j0)}let z9=l.morphAttributes;if(z9.position!==void 0||z9.normal!==void 0||z9.color!==void 0)Z8.update(h,l,N5);if(e8||g0.receiveShadow!==h.receiveShadow)g0.receiveShadow=h.receiveShadow,M8.setValue(T,"receiveShadow",h.receiveShadow);if(c.isMeshGouraudMaterial&&c.envMap!==null)k5.envMap.value=b0,k5.flipEnvMap.value=b0.isCubeTexture&&b0.isRenderTargetTexture===!1?-1:1;if(c.isMeshStandardMaterial&&c.envMap===null&&b.environment!==null)k5.envMapIntensity.value=b.environmentIntensity;if(e8){if(M8.setValue(T,"toneMappingExposure",O.toneMappingExposure),g0.needsLights)q4(k5,M9);if(R0&&c.fog===!0)Y0.refreshFogUniforms(k5,R0);Y0.refreshMaterialUniforms(k5,c,t,d,E.state.transmissionRenderTarget[A.id]),x9.upload(T,FQ(g0),k5,j0)}if(c.isShaderMaterial&&c.uniformsNeedUpdate===!0)x9.upload(T,FQ(g0),k5,j0),c.uniformsNeedUpdate=!1;if(c.isSpriteMaterial)M8.setValue(T,"center",h.center);if(M8.setValue(T,"modelViewMatrix",h.modelViewMatrix),M8.setValue(T,"normalMatrix",h.normalMatrix),M8.setValue(T,"modelMatrix",h.matrixWorld),c.isShaderMaterial||c.isRawShaderMaterial){let H5=c.uniformsGroups;for(let i5=0,a5=H5.length;i5<a5;i5++){let EQ=H5[i5];N8.update(EQ,N5),N8.bind(EQ,N5)}}return N5}function q4(A,b){A.ambientLightColor.needsUpdate=b,A.lightProbe.needsUpdate=b,A.directionalLights.needsUpdate=b,A.directionalLightShadows.needsUpdate=b,A.pointLights.needsUpdate=b,A.pointLightShadows.needsUpdate=b,A.spotLights.needsUpdate=b,A.spotLightShadows.needsUpdate=b,A.rectAreaLights.needsUpdate=b,A.hemisphereLights.needsUpdate=b}function G4(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}if(this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(A,b,l){A0.get(A.texture).__webglTexture=b,A0.get(A.depthTexture).__webglTexture=l;let c=A0.get(A);if(c.__hasExternalTextures=!0,c.__autoAllocateDepthBuffer=l===void 0,!c.__autoAllocateDepthBuffer){if(E0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),c.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(A,b){let l=A0.get(A);l.__webglFramebuffer=b,l.__useDefaultFramebuffer=b===void 0},this.setRenderTarget=function(A,b=0,l=0){L=A,k=b,P=l;let c=!0,h=null,R0=!1,P0=!1;if(A){let b0=A0.get(A);if(b0.__useDefaultFramebuffer!==void 0)G0.bindFramebuffer(T.FRAMEBUFFER,null),c=!1;else if(b0.__webglFramebuffer===void 0)j0.setupRenderTarget(A);else if(b0.__hasExternalTextures)j0.rebindTextures(A,A0.get(A.texture).__webglTexture,A0.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let p0=A.depthTexture;if(b0.__boundDepthTexture!==p0){if(p0!==null&&A0.has(p0)&&(A.width!==p0.image.width||A.height!==p0.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j0.setupDepthRenderbuffer(A)}}let i0=A.texture;if(i0.isData3DTexture||i0.isDataArrayTexture||i0.isCompressedArrayTexture)P0=!0;let r0=A0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(r0[b]))h=r0[b][l];else h=r0[b];R0=!0}else if(A.samples>0&&j0.useMultisampledRTT(A)===!1)h=A0.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(r0))h=r0[l];else h=r0;C.copy(A.viewport),j.copy(A.scissor),x=A.scissorTest}else C.copy(N0).multiplyScalar(t).floor(),j.copy(x0).multiplyScalar(t).floor(),x=a0;if(G0.bindFramebuffer(T.FRAMEBUFFER,h)&&c)G0.drawBuffers(A,h);if(G0.viewport(C),G0.scissor(j),G0.setScissorTest(x),R0){let b0=A0.get(A.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+b,b0.__webglTexture,l)}else if(P0){let b0=A0.get(A.texture),i0=b||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,b0.__webglTexture,l||0,i0)}S=-1},this.readRenderTargetPixels=function(A,b,l,c,h,R0,P0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let h0=A0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&P0!==void 0)h0=h0[P0];if(h0){G0.bindFramebuffer(T.FRAMEBUFFER,h0);try{let b0=A.texture,i0=b0.format,r0=b0.type;if(!v0.textureFormatReadable(i0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!v0.textureTypeReadable(r0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(b>=0&&b<=A.width-c&&(l>=0&&l<=A.height-h))T.readPixels(b,l,c,h,u0.convert(i0),u0.convert(r0),R0)}finally{let b0=L!==null?A0.get(L).__webglFramebuffer:null;G0.bindFramebuffer(T.FRAMEBUFFER,b0)}}},this.readRenderTargetPixelsAsync=async function(A,b,l,c,h,R0,P0){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let h0=A0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&P0!==void 0)h0=h0[P0];if(h0){let b0=A.texture,i0=b0.format,r0=b0.type;if(!v0.textureFormatReadable(i0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!v0.textureTypeReadable(r0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(b>=0&&b<=A.width-c&&(l>=0&&l<=A.height-h)){G0.bindFramebuffer(T.FRAMEBUFFER,h0);let p0=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,p0),T.bufferData(T.PIXEL_PACK_BUFFER,R0.byteLength,T.STREAM_READ),T.readPixels(b,l,c,h,u0.convert(i0),u0.convert(r0),0);let W8=L!==null?A0.get(L).__webglFramebuffer:null;G0.bindFramebuffer(T.FRAMEBUFFER,W8);let O8=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await I4(T,O8,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,p0),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,R0),T.deleteBuffer(p0),T.deleteSync(O8),R0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,b=null,l=0){if(A.isTexture!==!0)v9("WebGLRenderer: copyFramebufferToTexture function signature has changed."),b=arguments[0]||null,A=arguments[1];let c=Math.pow(2,-l),h=Math.floor(A.image.width*c),R0=Math.floor(A.image.height*c),P0=b!==null?b.x:0,h0=b!==null?b.y:0;j0.setTexture2D(A,0),T.copyTexSubImage2D(T.TEXTURE_2D,l,0,0,P0,h0,h,R0),G0.unbindTexture()},this.copyTextureToTexture=function(A,b,l=null,c=null,h=0){if(A.isTexture!==!0)v9("WebGLRenderer: copyTextureToTexture function signature has changed."),c=arguments[0]||null,A=arguments[1],b=arguments[2],h=arguments[3]||0,l=null;let R0,P0,h0,b0,i0,r0,p0,W8,O8,R8=A.isCompressedTexture?A.mipmaps[h]:A.image;if(l!==null)R0=l.max.x-l.min.x,P0=l.max.y-l.min.y,h0=l.isBox3?l.max.z-l.min.z:1,b0=l.min.x,i0=l.min.y,r0=l.isBox3?l.min.z:0;else R0=R8.width,P0=R8.height,h0=R8.depth||1,b0=0,i0=0,r0=0;if(c!==null)p0=c.x,W8=c.y,O8=c.z;else p0=0,W8=0,O8=0;let i8=u0.convert(b.format),X8=u0.convert(b.type),g0;if(b.isData3DTexture)j0.setTexture3D(b,0),g0=T.TEXTURE_3D;else if(b.isDataArrayTexture||b.isCompressedArrayTexture)j0.setTexture2DArray(b,0),g0=T.TEXTURE_2D_ARRAY;else j0.setTexture2D(b,0),g0=T.TEXTURE_2D;T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,b.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,b.unpackAlignment);let f5=T.getParameter(T.UNPACK_ROW_LENGTH),H8=T.getParameter(T.UNPACK_IMAGE_HEIGHT),N5=T.getParameter(T.UNPACK_SKIP_PIXELS),b6=T.getParameter(T.UNPACK_SKIP_ROWS),e8=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,R8.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,R8.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,b0),T.pixelStorei(T.UNPACK_SKIP_ROWS,i0),T.pixelStorei(T.UNPACK_SKIP_IMAGES,r0);let M9=A.isDataArrayTexture||A.isData3DTexture,M8=b.isDataArrayTexture||b.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let k5=A0.get(A),z9=A0.get(b),H5=A0.get(k5.__renderTarget),i5=A0.get(z9.__renderTarget);G0.bindFramebuffer(T.READ_FRAMEBUFFER,H5.__webglFramebuffer),G0.bindFramebuffer(T.DRAW_FRAMEBUFFER,i5.__webglFramebuffer);for(let a5=0;a5<h0;a5++){if(M9)T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,A0.get(A).__webglTexture,h,r0+a5);if(A.isDepthTexture){if(M8)T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,A0.get(b).__webglTexture,h,O8+a5);T.blitFramebuffer(b0,i0,R0,P0,p0,W8,R0,P0,T.DEPTH_BUFFER_BIT,T.NEAREST)}else if(M8)T.copyTexSubImage3D(g0,h,p0,W8,O8+a5,b0,i0,R0,P0);else T.copyTexSubImage2D(g0,h,p0,W8,O8+a5,b0,i0,R0,P0)}G0.bindFramebuffer(T.READ_FRAMEBUFFER,null),G0.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(M8)if(A.isDataTexture||A.isData3DTexture)T.texSubImage3D(g0,h,p0,W8,O8,R0,P0,h0,i8,X8,R8.data);else if(b.isCompressedArrayTexture)T.compressedTexSubImage3D(g0,h,p0,W8,O8,R0,P0,h0,i8,R8.data);else T.texSubImage3D(g0,h,p0,W8,O8,R0,P0,h0,i8,X8,R8);else if(A.isDataTexture)T.texSubImage2D(T.TEXTURE_2D,h,p0,W8,R0,P0,i8,X8,R8.data);else if(A.isCompressedTexture)T.compressedTexSubImage2D(T.TEXTURE_2D,h,p0,W8,R8.width,R8.height,i8,R8.data);else T.texSubImage2D(T.TEXTURE_2D,h,p0,W8,R0,P0,i8,X8,R8);if(T.pixelStorei(T.UNPACK_ROW_LENGTH,f5),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,H8),T.pixelStorei(T.UNPACK_SKIP_PIXELS,N5),T.pixelStorei(T.UNPACK_SKIP_ROWS,b6),T.pixelStorei(T.UNPACK_SKIP_IMAGES,e8),h===0&&b.generateMipmaps)T.generateMipmap(g0);G0.unbindTexture()},this.copyTextureToTexture3D=function(A,b,l=null,c=null,h=0){if(A.isTexture!==!0)v9("WebGLRenderer: copyTextureToTexture3D function signature has changed."),l=arguments[0]||null,c=arguments[1]||null,A=arguments[2],b=arguments[3],h=arguments[4]||0;return v9('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,b,l,c,h)},this.initRenderTarget=function(A){if(A0.get(A).__webglFramebuffer===void 0)j0.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)j0.setTextureCube(A,0);else if(A.isData3DTexture)j0.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)j0.setTexture2DArray(A,0);else j0.setTexture2D(A,0);G0.unbindTexture()},this.resetState=function(){k=0,P=0,L=null,G0.reset(),o0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Z=this.getContext();Z.drawingBufferColorspace=$8._getDrawingBufferColorSpace(J),Z.unpackColorSpace=$8._getUnpackColorSpace()}}class XJ{constructor(J,Z=0.00025){this.isFogExp2=!0,this.name="",this.color=new _0(J),this.density=Z}clone(){return new XJ(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class s9 extends z8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new S5,this.environmentIntensity=1,this.environmentRotation=new S5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Z){if(super.copy(J,Z),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Z=super.toJSON(J);if(this.fog!==null)Z.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Z.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Z.object.backgroundIntensity=this.backgroundIntensity;if(Z.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Z.object.environmentIntensity=this.environmentIntensity;return Z.object.environmentRotation=this.environmentRotation.toArray(),Z}}class kZ{constructor(J,Z){this.isInterleavedBuffer=!0,this.array=J,this.stride=Z,this.count=J!==void 0?J.length/Z:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=T5()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Z,Q){J*=this.stride,Q*=Z.stride;for(let $=0,W=this.stride;$<W;$++)this.array[J+$]=Z.array[Q+$];return this}set(J,Z=0){return this.array.set(J,Z),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=T5();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let Z=new this.array.constructor(J.arrayBuffers[this.array.buffer._uuid]),Q=new this.constructor(Z,this.stride);return Q.setUsage(this.usage),Q}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=T5();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var n8=new I;class u9{constructor(J,Z,Q,$=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Z,this.offset=Q,this.normalized=$}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Z=0,Q=this.data.count;Z<Q;Z++)n8.fromBufferAttribute(this,Z),n8.applyMatrix4(J),this.setXYZ(Z,n8.x,n8.y,n8.z);return this}applyNormalMatrix(J){for(let Z=0,Q=this.count;Z<Q;Z++)n8.fromBufferAttribute(this,Z),n8.applyNormalMatrix(J),this.setXYZ(Z,n8.x,n8.y,n8.z);return this}transformDirection(J){for(let Z=0,Q=this.count;Z<Q;Z++)n8.fromBufferAttribute(this,Z),n8.transformDirection(J),this.setXYZ(Z,n8.x,n8.y,n8.z);return this}getComponent(J,Z){let Q=this.array[J*this.data.stride+this.offset+Z];if(this.normalized)Q=z5(Q,this.array);return Q}setComponent(J,Z,Q){if(this.normalized)Q=G8(Q,this.array);return this.data.array[J*this.data.stride+this.offset+Z]=Q,this}setX(J,Z){if(this.normalized)Z=G8(Z,this.array);return this.data.array[J*this.data.stride+this.offset]=Z,this}setY(J,Z){if(this.normalized)Z=G8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+1]=Z,this}setZ(J,Z){if(this.normalized)Z=G8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+2]=Z,this}setW(J,Z){if(this.normalized)Z=G8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+3]=Z,this}getX(J){let Z=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Z=z5(Z,this.array);return Z}getY(J){let Z=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Z=z5(Z,this.array);return Z}getZ(J){let Z=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Z=z5(Z,this.array);return Z}getW(J){let Z=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Z=z5(Z,this.array);return Z}setXY(J,Z,Q){if(J=J*this.data.stride+this.offset,this.normalized)Z=G8(Z,this.array),Q=G8(Q,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this}setXYZ(J,Z,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Z=G8(Z,this.array),Q=G8(Q,this.array),$=G8($,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this.data.array[J+2]=$,this}setXYZW(J,Z,Q,$,W){if(J=J*this.data.stride+this.offset,this.normalized)Z=G8(Z,this.array),Q=G8(Q,this.array),$=G8($,this.array),W=G8(W,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this.data.array[J+2]=$,this.data.array[J+3]=W,this}clone(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Z=[];for(let Q=0;Q<this.count;Q++){let $=Q*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Z.push(this.data.array[$+W])}return new B8(new this.array.constructor(Z),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new u9(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Z=[];for(let Q=0;Q<this.count;Q++){let $=Q*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Z.push(this.data.array[$+W])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Z,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class A6 extends l5{static get type(){return"SpriteMaterial"}constructor(J){super();this.isSpriteMaterial=!0,this.color=new _0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var t6,P9=new I,e6=new I,J9=new I,Z9=new i,A9=new i,YW=new Y8,y7=new I,k9=new I,f7=new I,X$=new i,WZ=new i,H$=new i;class H9 extends z8{constructor(J=new A6){super();if(this.isSprite=!0,this.type="Sprite",t6===void 0){t6=new q8;let Z=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),Q=new kZ(Z,5);t6.setIndex([0,1,2,0,2,3]),t6.setAttribute("position",new u9(Q,3,0,!1)),t6.setAttribute("uv",new u9(Q,2,3,!1))}this.geometry=t6,this.material=J,this.center=new i(0.5,0.5)}raycast(J,Z){if(J.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(e6.setFromMatrixScale(this.matrixWorld),YW.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),J9.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)e6.multiplyScalar(-J9.z);let Q=this.material.rotation,$,W;if(Q!==0)W=Math.cos(Q),$=Math.sin(Q);let Y=this.center;x7(y7.set(-0.5,-0.5,0),J9,Y,e6,$,W),x7(k9.set(0.5,-0.5,0),J9,Y,e6,$,W),x7(f7.set(0.5,0.5,0),J9,Y,e6,$,W),X$.set(0,0),WZ.set(1,0),H$.set(1,1);let K=J.ray.intersectTriangle(y7,k9,f7,!1,P9);if(K===null){if(x7(k9.set(-0.5,0.5,0),J9,Y,e6,$,W),WZ.set(0,1),K=J.ray.intersectTriangle(y7,f7,k9,!1,P9),K===null)return}let X=J.ray.origin.distanceTo(P9);if(X<J.near||X>J.far)return;Z.push({distance:X,point:P9.clone(),uv:G5.getInterpolation(P9,y7,k9,f7,X$,WZ,H$,new i),face:null,object:this})}copy(J,Z){if(super.copy(J,Z),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}}function x7(J,Z,Q,$,W,Y){if(Z9.subVectors(J,Q).addScalar(0.5).multiply($),W!==void 0)A9.x=Y*Z9.x-W*Z9.y,A9.y=W*Z9.x+Y*Z9.y;else A9.copy(Z9);J.copy(Z),J.x+=A9.x,J.y+=A9.y,J.applyMatrix4(YW)}class KW extends l8{constructor(J=null,Z=1,Q=1,$,W,Y,K,X,q=1003,H=1003,G,V){super(null,Y,K,X,q,H,$,W,G,V);this.isDataTexture=!0,this.image={data:J,width:Z,height:Q},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class o7 extends B8{constructor(J,Z,Q,$=1){super(J,Z,Q);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=$}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var Q9=new Y8,q$=new Y8,h7=[],G$=new Y6,LH=new Y8,I9=new Z0,w9=new K6;class q9 extends Z0{constructor(J,Z,Q){super(J,Z);this.isInstancedMesh=!0,this.instanceMatrix=new o7(new Float32Array(Q*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Q,this.boundingBox=null,this.boundingSphere=null;for(let $=0;$<Q;$++)this.setMatrixAt($,LH)}computeBoundingBox(){let J=this.geometry,Z=this.count;if(this.boundingBox===null)this.boundingBox=new Y6;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let Q=0;Q<Z;Q++)this.getMatrixAt(Q,Q9),G$.copy(J.boundingBox).applyMatrix4(Q9),this.boundingBox.union(G$)}computeBoundingSphere(){let J=this.geometry,Z=this.count;if(this.boundingSphere===null)this.boundingSphere=new K6;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Q=0;Q<Z;Q++)this.getMatrixAt(Q,Q9),w9.copy(J.boundingSphere).applyMatrix4(Q9),this.boundingSphere.union(w9)}copy(J,Z){if(super.copy(J,Z),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Z){Z.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Z){Z.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Z){let Q=Z.morphTargetInfluences,$=this.morphTexture.source.data.data,W=Q.length+1,Y=J*W+1;for(let K=0;K<Q.length;K++)Q[K]=$[Y+K]}raycast(J,Z){let Q=this.matrixWorld,$=this.count;if(I9.geometry=this.geometry,I9.material=this.material,I9.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(w9.copy(this.boundingSphere),w9.applyMatrix4(Q),J.ray.intersectsSphere(w9)===!1)return;for(let W=0;W<$;W++){this.getMatrixAt(W,Q9),q$.multiplyMatrices(Q,Q9),I9.matrixWorld=q$,I9.raycast(J,h7);for(let Y=0,K=h7.length;Y<K;Y++){let X=h7[Y];X.instanceId=W,X.object=this,Z.push(X)}h7.length=0}}setColorAt(J,Z){if(this.instanceColor===null)this.instanceColor=new o7(new Float32Array(this.instanceMatrix.count*3).fill(1),3);Z.toArray(this.instanceColor.array,J*3)}setMatrixAt(J,Z){Z.toArray(this.instanceMatrix.array,J*16)}setMorphAt(J,Z){let Q=Z.morphTargetInfluences,$=Q.length+1;if(this.morphTexture===null)this.morphTexture=new KW(new Float32Array($*this.count),$,this.count,1028,1015);let W=this.morphTexture.source.data.data,Y=0;for(let q=0;q<Q.length;q++)Y+=Q[q];let K=this.geometry.morphTargetsRelative?1:1-Y,X=$*J;W[X]=K,W.set(Q,X+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class HJ extends l5{static get type(){return"LineBasicMaterial"}constructor(J){super();this.isLineBasicMaterial=!0,this.color=new _0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var i7=new I,a7=new I,U$=new Y8,T9=new c9,b7=new K6,YZ=new I,V$=new I;class XW extends z8{constructor(J=new q8,Z=new HJ){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){return super.copy(J,Z),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Z=J.attributes.position,Q=[0];for(let $=1,W=Z.count;$<W;$++)i7.fromBufferAttribute(Z,$-1),a7.fromBufferAttribute(Z,$),Q[$]=Q[$-1],Q[$]+=i7.distanceTo(a7);J.setAttribute("lineDistance",new n0(Q,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(J,Z){let Q=this.geometry,$=this.matrixWorld,W=J.params.Line.threshold,Y=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(b7.copy(Q.boundingSphere),b7.applyMatrix4($),b7.radius+=W,J.ray.intersectsSphere(b7)===!1)return;U$.copy($).invert(),T9.copy(J.ray).applyMatrix4(U$);let K=W/((this.scale.x+this.scale.y+this.scale.z)/3),X=K*K,q=this.isLineSegments?2:1,H=Q.index,V=Q.attributes.position;if(H!==null){let U=Math.max(0,Y.start),D=Math.min(H.count,Y.start+Y.count);for(let N=U,R=D-1;N<R;N+=q){let E=H.getX(N),F=H.getX(N+1),z=p7(this,J,T9,X,E,F);if(z)Z.push(z)}if(this.isLineLoop){let N=H.getX(D-1),R=H.getX(U),E=p7(this,J,T9,X,N,R);if(E)Z.push(E)}}else{let U=Math.max(0,Y.start),D=Math.min(V.count,Y.start+Y.count);for(let N=U,R=D-1;N<R;N+=q){let E=p7(this,J,T9,X,N,N+1);if(E)Z.push(E)}if(this.isLineLoop){let N=p7(this,J,T9,X,D-1,U);if(N)Z.push(N)}}}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let K=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=W}}}}}function p7(J,Z,Q,$,W,Y){let K=J.geometry.attributes.position;if(i7.fromBufferAttribute(K,W),a7.fromBufferAttribute(K,Y),Q.distanceSqToSegment(i7,a7,YZ,V$)>$)return;YZ.applyMatrix4(J.matrixWorld);let q=Z.ray.origin.distanceTo(YZ);if(q<Z.near||q>Z.far)return;return{distance:q,point:V$.clone().applyMatrix4(J.matrixWorld),index:W,face:null,faceIndex:null,barycoord:null,object:J}}var F$=new I,D$=new I;class IZ extends XW{constructor(J,Z){super(J,Z);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Z=J.attributes.position,Q=[];for(let $=0,W=Z.count;$<W;$+=2)F$.fromBufferAttribute(Z,$),D$.fromBufferAttribute(Z,$+1),Q[$]=$===0?0:Q[$-1],Q[$+1]=Q[$]+F$.distanceTo(D$);J.setAttribute("lineDistance",new n0(Q,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qJ extends l5{static get type(){return"PointsMaterial"}constructor(J){super();this.isPointsMaterial=!0,this.color=new _0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var E$=new Y8,VZ=new c9,g7=new K6,u7=new I;class o9 extends z8{constructor(J=new q8,Z=new qJ){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){return super.copy(J,Z),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}raycast(J,Z){let Q=this.geometry,$=this.matrixWorld,W=J.params.Points.threshold,Y=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(g7.copy(Q.boundingSphere),g7.applyMatrix4($),g7.radius+=W,J.ray.intersectsSphere(g7)===!1)return;E$.copy($).invert(),VZ.copy(J.ray).applyMatrix4(E$);let K=W/((this.scale.x+this.scale.y+this.scale.z)/3),X=K*K,q=Q.index,G=Q.attributes.position;if(q!==null){let V=Math.max(0,Y.start),U=Math.min(q.count,Y.start+Y.count);for(let D=V,N=U;D<N;D++){let R=q.getX(D);u7.fromBufferAttribute(G,R),N$(u7,R,X,$,J,Z,this)}}else{let V=Math.max(0,Y.start),U=Math.min(G.count,Y.start+Y.count);for(let D=V,N=U;D<N;D++)u7.fromBufferAttribute(G,D),N$(u7,D,X,$,J,Z,this)}}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let K=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=W}}}}}function N$(J,Z,Q,$,W,Y,K){let X=VZ.distanceSqToPoint(J);if(X<Q){let q=new I;VZ.closestPointToPoint(J,q),q.applyMatrix4($);let H=W.ray.origin.distanceTo(q);if(H<W.near||H>W.far)return;Y.push({distance:H,distanceToRay:Math.sqrt(X),point:q,index:Z,face:null,faceIndex:null,barycoord:null,object:K})}}class i9 extends l8{constructor(J,Z,Q,$,W,Y,K,X,q){super(J,Z,Q,$,W,Y,K,X,q);this.isCanvasTexture=!0,this.needsUpdate=!0}}class B5{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Z){let Q=this.getUtoTmapping(J);return this.getPoint(Q,Z)}getPoints(J=5){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPoint(Q/J));return Z}getSpacedPoints(J=5){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPointAt(Q/J));return Z}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Z=[],Q,$=this.getPoint(0),W=0;Z.push(0);for(let Y=1;Y<=J;Y++)Q=this.getPoint(Y/J),W+=Q.distanceTo($),Z.push(W),$=Q;return this.cacheArcLengths=Z,Z}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Z){let Q=this.getLengths(),$=0,W=Q.length,Y;if(Z)Y=Z;else Y=J*Q[W-1];let K=0,X=W-1,q;while(K<=X)if($=Math.floor(K+(X-K)/2),q=Q[$]-Y,q<0)K=$+1;else if(q>0)X=$-1;else{X=$;break}if($=X,Q[$]===Y)return $/(W-1);let H=Q[$],V=Q[$+1]-H,U=(Y-H)/V;return($+U)/(W-1)}getTangent(J,Z){let $=J-0.0001,W=J+0.0001;if($<0)$=0;if(W>1)W=1;let Y=this.getPoint($),K=this.getPoint(W),X=Z||(Y.isVector2?new i:new I);return X.copy(K).sub(Y).normalize(),X}getTangentAt(J,Z){let Q=this.getUtoTmapping(J);return this.getTangent(Q,Z)}computeFrenetFrames(J,Z){let Q=new I,$=[],W=[],Y=[],K=new I,X=new Y8;for(let U=0;U<=J;U++){let D=U/J;$[U]=this.getTangentAt(D,new I)}W[0]=new I,Y[0]=new I;let q=Number.MAX_VALUE,H=Math.abs($[0].x),G=Math.abs($[0].y),V=Math.abs($[0].z);if(H<=q)q=H,Q.set(1,0,0);if(G<=q)q=G,Q.set(0,1,0);if(V<=q)Q.set(0,0,1);K.crossVectors($[0],Q).normalize(),W[0].crossVectors($[0],K),Y[0].crossVectors($[0],W[0]);for(let U=1;U<=J;U++){if(W[U]=W[U-1].clone(),Y[U]=Y[U-1].clone(),K.crossVectors($[U-1],$[U]),K.length()>Number.EPSILON){K.normalize();let D=Math.acos(x8($[U-1].dot($[U]),-1,1));W[U].applyMatrix4(X.makeRotationAxis(K,D))}Y[U].crossVectors($[U],W[U])}if(Z===!0){let U=Math.acos(x8(W[0].dot(W[J]),-1,1));if(U/=J,$[0].dot(K.crossVectors(W[0],W[J]))>0)U=-U;for(let D=1;D<=J;D++)W[D].applyMatrix4(X.makeRotationAxis($[D],U*D)),Y[D].crossVectors($[D],W[D])}return{tangents:$,normals:W,binormals:Y}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class GJ extends B5{constructor(J=0,Z=0,Q=1,$=1,W=0,Y=Math.PI*2,K=!1,X=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Z,this.xRadius=Q,this.yRadius=$,this.aStartAngle=W,this.aEndAngle=Y,this.aClockwise=K,this.aRotation=X}getPoint(J,Z=new i){let Q=Z,$=Math.PI*2,W=this.aEndAngle-this.aStartAngle,Y=Math.abs(W)<Number.EPSILON;while(W<0)W+=$;while(W>$)W-=$;if(W<Number.EPSILON)if(Y)W=0;else W=$;if(this.aClockwise===!0&&!Y)if(W===$)W=-$;else W=W-$;let K=this.aStartAngle+J*W,X=this.aX+this.xRadius*Math.cos(K),q=this.aY+this.yRadius*Math.sin(K);if(this.aRotation!==0){let H=Math.cos(this.aRotation),G=Math.sin(this.aRotation),V=X-this.aX,U=q-this.aY;X=V*H-U*G+this.aX,q=V*G+U*H+this.aY}return Q.set(X,q)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class HW extends GJ{constructor(J,Z,Q,$,W,Y){super(J,Z,Q,Q,$,W,Y);this.isArcCurve=!0,this.type="ArcCurve"}}function wZ(){let J=0,Z=0,Q=0,$=0;function W(Y,K,X,q){J=Y,Z=X,Q=-3*Y+3*K-2*X-q,$=2*Y-2*K+X+q}return{initCatmullRom:function(Y,K,X,q,H){W(K,X,H*(X-Y),H*(q-K))},initNonuniformCatmullRom:function(Y,K,X,q,H,G,V){let U=(K-Y)/H-(X-Y)/(H+G)+(X-K)/G,D=(X-K)/G-(q-K)/(G+V)+(q-X)/V;U*=G,D*=G,W(K,X,U,D)},calc:function(Y){let K=Y*Y,X=K*Y;return J+Z*Y+Q*K+$*X}}}var m7=new I,KZ=new wZ,XZ=new wZ,HZ=new wZ;class G9 extends B5{constructor(J=[],Z=!1,Q="centripetal",$=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Z,this.curveType=Q,this.tension=$}getPoint(J,Z=new I){let Q=Z,$=this.points,W=$.length,Y=(W-(this.closed?0:1))*J,K=Math.floor(Y),X=Y-K;if(this.closed)K+=K>0?0:(Math.floor(Math.abs(K)/W)+1)*W;else if(X===0&&K===W-1)K=W-2,X=1;let q,H;if(this.closed||K>0)q=$[(K-1)%W];else m7.subVectors($[0],$[1]).add($[0]),q=m7;let G=$[K%W],V=$[(K+1)%W];if(this.closed||K+2<W)H=$[(K+2)%W];else m7.subVectors($[W-1],$[W-2]).add($[W-1]),H=m7;if(this.curveType==="centripetal"||this.curveType==="chordal"){let U=this.curveType==="chordal"?0.5:0.25,D=Math.pow(q.distanceToSquared(G),U),N=Math.pow(G.distanceToSquared(V),U),R=Math.pow(V.distanceToSquared(H),U);if(N<0.0001)N=1;if(D<0.0001)D=N;if(R<0.0001)R=N;KZ.initNonuniformCatmullRom(q.x,G.x,V.x,H.x,D,N,R),XZ.initNonuniformCatmullRom(q.y,G.y,V.y,H.y,D,N,R),HZ.initNonuniformCatmullRom(q.z,G.z,V.z,H.z,D,N,R)}else if(this.curveType==="catmullrom")KZ.initCatmullRom(q.x,G.x,V.x,H.x,this.tension),XZ.initCatmullRom(q.y,G.y,V.y,H.y,this.tension),HZ.initCatmullRom(q.z,G.z,V.z,H.z,this.tension);return Q.set(KZ.calc(X),XZ.calc(X),HZ.calc(X)),Q}copy(J){super.copy(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push($.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,Q=this.points.length;Z<Q;Z++){let $=this.points[Z];J.points.push($.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push(new I().fromArray($))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function O$(J,Z,Q,$,W){let Y=($-Z)*0.5,K=(W-Q)*0.5,X=J*J,q=J*X;return(2*Q-2*$+Y+K)*q+(-3*Q+3*$-2*Y-K)*X+Y*J+Q}function CH(J,Z){let Q=1-J;return Q*Q*Z}function PH(J,Z){return 2*(1-J)*J*Z}function AH(J,Z){return J*J*Z}function h9(J,Z,Q,$){return CH(J,Z)+PH(J,Q)+AH(J,$)}function kH(J,Z){let Q=1-J;return Q*Q*Q*Z}function IH(J,Z){let Q=1-J;return 3*Q*Q*J*Z}function wH(J,Z){return 3*(1-J)*J*J*Z}function TH(J,Z){return J*J*J*Z}function b9(J,Z,Q,$,W){return kH(J,Z)+IH(J,Q)+wH(J,$)+TH(J,W)}class TZ extends B5{constructor(J=new i,Z=new i,Q=new i,$=new i){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Z,this.v2=Q,this.v3=$}getPoint(J,Z=new i){let Q=Z,$=this.v0,W=this.v1,Y=this.v2,K=this.v3;return Q.set(b9(J,$.x,W.x,Y.x,K.x),b9(J,$.y,W.y,Y.y,K.y)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class qW extends B5{constructor(J=new I,Z=new I,Q=new I,$=new I){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Z,this.v2=Q,this.v3=$}getPoint(J,Z=new I){let Q=Z,$=this.v0,W=this.v1,Y=this.v2,K=this.v3;return Q.set(b9(J,$.x,W.x,Y.x,K.x),b9(J,$.y,W.y,Y.y,K.y),b9(J,$.z,W.z,Y.z,K.z)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class SZ extends B5{constructor(J=new i,Z=new i){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Z}getPoint(J,Z=new i){let Q=Z;if(J===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar(J).add(this.v1);return Q}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new i){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class GW extends B5{constructor(J=new I,Z=new I){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Z}getPoint(J,Z=new I){let Q=Z;if(J===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar(J).add(this.v1);return Q}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new I){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class vZ extends B5{constructor(J=new i,Z=new i,Q=new i){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Z,this.v2=Q}getPoint(J,Z=new i){let Q=Z,$=this.v0,W=this.v1,Y=this.v2;return Q.set(h9(J,$.x,W.x,Y.x),h9(J,$.y,W.y,Y.y)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class jZ extends B5{constructor(J=new I,Z=new I,Q=new I){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Z,this.v2=Q}getPoint(J,Z=new I){let Q=Z,$=this.v0,W=this.v1,Y=this.v2;return Q.set(h9(J,$.x,W.x,Y.x),h9(J,$.y,W.y,Y.y),h9(J,$.z,W.z,Y.z)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class yZ extends B5{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Z=new i){let Q=Z,$=this.points,W=($.length-1)*J,Y=Math.floor(W),K=W-Y,X=$[Y===0?Y:Y-1],q=$[Y],H=$[Y>$.length-2?$.length-1:Y+1],G=$[Y>$.length-3?$.length-1:Y+2];return Q.set(O$(K,X.x,q.x,H.x,G.x),O$(K,X.y,q.y,H.y,G.y)),Q}copy(J){super.copy(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push($.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,Q=this.points.length;Z<Q;Z++){let $=this.points[Z];J.points.push($.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push(new i().fromArray($))}return this}}var r7=Object.freeze({__proto__:null,ArcCurve:HW,CatmullRomCurve3:G9,CubicBezierCurve:TZ,CubicBezierCurve3:qW,EllipseCurve:GJ,LineCurve:SZ,LineCurve3:GW,QuadraticBezierCurve:vZ,QuadraticBezierCurve3:jZ,SplineCurve:yZ});class UW extends B5{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Z=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Z)){let Q=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new r7[Q](Z,J))}return this}getPoint(J,Z){let Q=J*this.getLength(),$=this.getCurveLengths(),W=0;while(W<$.length){if($[W]>=Q){let Y=$[W]-Q,K=this.curves[W],X=K.getLength(),q=X===0?0:1-Y/X;return K.getPointAt(q,Z)}W++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Z=0;for(let Q=0,$=this.curves.length;Q<$;Q++)Z+=this.curves[Q].getLength(),J.push(Z);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPoint(Q/J));if(this.autoClose)Z.push(Z[0]);return Z}getPoints(J=12){let Z=[],Q;for(let $=0,W=this.curves;$<W.length;$++){let Y=W[$],K=Y.isEllipseCurve?J*2:Y.isLineCurve||Y.isLineCurve3?1:Y.isSplineCurve?J*Y.points.length:J,X=Y.getPoints(K);for(let q=0;q<X.length;q++){let H=X[q];if(Q&&Q.equals(H))continue;Z.push(H),Q=H}}if(this.autoClose&&Z.length>1&&!Z[Z.length-1].equals(Z[0]))Z.push(Z[0]);return Z}copy(J){super.copy(J),this.curves=[];for(let Z=0,Q=J.curves.length;Z<Q;Z++){let $=J.curves[Z];this.curves.push($.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Z=0,Q=this.curves.length;Z<Q;Z++){let $=this.curves[Z];J.curves.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Z=0,Q=J.curves.length;Z<Q;Z++){let $=J.curves[Z];this.curves.push(new r7[$.type]().fromJSON($))}return this}}class t7 extends UW{constructor(J){super();if(this.type="Path",this.currentPoint=new i,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Z=1,Q=J.length;Z<Q;Z++)this.lineTo(J[Z].x,J[Z].y);return this}moveTo(J,Z){return this.currentPoint.set(J,Z),this}lineTo(J,Z){let Q=new SZ(this.currentPoint.clone(),new i(J,Z));return this.curves.push(Q),this.currentPoint.set(J,Z),this}quadraticCurveTo(J,Z,Q,$){let W=new vZ(this.currentPoint.clone(),new i(J,Z),new i(Q,$));return this.curves.push(W),this.currentPoint.set(Q,$),this}bezierCurveTo(J,Z,Q,$,W,Y){let K=new TZ(this.currentPoint.clone(),new i(J,Z),new i(Q,$),new i(W,Y));return this.curves.push(K),this.currentPoint.set(W,Y),this}splineThru(J){let Z=[this.currentPoint.clone()].concat(J),Q=new yZ(Z);return this.curves.push(Q),this.currentPoint.copy(J[J.length-1]),this}arc(J,Z,Q,$,W,Y){let K=this.currentPoint.x,X=this.currentPoint.y;return this.absarc(J+K,Z+X,Q,$,W,Y),this}absarc(J,Z,Q,$,W,Y){return this.absellipse(J,Z,Q,Q,$,W,Y),this}ellipse(J,Z,Q,$,W,Y,K,X){let q=this.currentPoint.x,H=this.currentPoint.y;return this.absellipse(J+q,Z+H,Q,$,W,Y,K,X),this}absellipse(J,Z,Q,$,W,Y,K,X){let q=new GJ(J,Z,Q,$,W,Y,K,X);if(this.curves.length>0){let G=q.getPoint(0);if(!G.equals(this.currentPoint))this.lineTo(G.x,G.y)}this.curves.push(q);let H=q.getPoint(1);return this.currentPoint.copy(H),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class H6 extends q8{constructor(J=[new i(0,-0.5),new i(0.5,0),new i(0,0.5)],Z=12,Q=0,$=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Z,phiStart:Q,phiLength:$},Z=Math.floor(Z),$=x8($,0,Math.PI*2);let W=[],Y=[],K=[],X=[],q=[],H=1/Z,G=new I,V=new i,U=new I,D=new I,N=new I,R=0,E=0;for(let F=0;F<=J.length-1;F++)switch(F){case 0:R=J[F+1].x-J[F].x,E=J[F+1].y-J[F].y,U.x=E*1,U.y=-R,U.z=E*0,N.copy(U),U.normalize(),X.push(U.x,U.y,U.z);break;case J.length-1:X.push(N.x,N.y,N.z);break;default:R=J[F+1].x-J[F].x,E=J[F+1].y-J[F].y,U.x=E*1,U.y=-R,U.z=E*0,D.copy(U),U.x+=N.x,U.y+=N.y,U.z+=N.z,U.normalize(),X.push(U.x,U.y,U.z),N.copy(D)}for(let F=0;F<=Z;F++){let z=Q+F*H*$,O=Math.sin(z),_=Math.cos(z);for(let k=0;k<=J.length-1;k++){G.x=J[k].x*O,G.y=J[k].y,G.z=J[k].x*_,Y.push(G.x,G.y,G.z),V.x=F/Z,V.y=k/(J.length-1),K.push(V.x,V.y);let P=X[3*k+0]*O,L=X[3*k+1],S=X[3*k+0]*_;q.push(P,L,S)}}for(let F=0;F<Z;F++)for(let z=0;z<J.length-1;z++){let O=z+F*J.length,_=O,k=O+J.length,P=O+J.length+1,L=O+1;W.push(_,k,L),W.push(P,L,k)}this.setIndex(W),this.setAttribute("position",new n0(Y,3)),this.setAttribute("uv",new n0(K,2)),this.setAttribute("normal",new n0(q,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new H6(J.points,J.segments,J.phiStart,J.phiLength)}}class _5 extends H6{constructor(J=1,Z=1,Q=4,$=8){let W=new t7;W.absarc(0,-Z/2,J,Math.PI*1.5,0),W.absarc(0,Z/2,J,0,Math.PI*0.5);super(W.getPoints(Q),$);this.type="CapsuleGeometry",this.parameters={radius:J,length:Z,capSegments:Q,radialSegments:$}}static fromJSON(J){return new _5(J.radius,J.length,J.capSegments,J.radialSegments)}}class $5 extends q8{constructor(J=1,Z=32,Q=0,$=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Z,thetaStart:Q,thetaLength:$},Z=Math.max(3,Z);let W=[],Y=[],K=[],X=[],q=new I,H=new i;Y.push(0,0,0),K.push(0,0,1),X.push(0.5,0.5);for(let G=0,V=3;G<=Z;G++,V+=3){let U=Q+G/Z*$;q.x=J*Math.cos(U),q.y=J*Math.sin(U),Y.push(q.x,q.y,q.z),K.push(0,0,1),H.x=(Y[V]/J+1)/2,H.y=(Y[V+1]/J+1)/2,X.push(H.x,H.y)}for(let G=1;G<=Z;G++)W.push(G,G+1,0);this.setIndex(W),this.setAttribute("position",new n0(Y,3)),this.setAttribute("normal",new n0(K,3)),this.setAttribute("uv",new n0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new $5(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class D8 extends q8{constructor(J=1,Z=1,Q=1,$=32,W=1,Y=!1,K=0,X=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Z,height:Q,radialSegments:$,heightSegments:W,openEnded:Y,thetaStart:K,thetaLength:X};let q=this;$=Math.floor($),W=Math.floor(W);let H=[],G=[],V=[],U=[],D=0,N=[],R=Q/2,E=0;if(F(),Y===!1){if(J>0)z(!0);if(Z>0)z(!1)}this.setIndex(H),this.setAttribute("position",new n0(G,3)),this.setAttribute("normal",new n0(V,3)),this.setAttribute("uv",new n0(U,2));function F(){let O=new I,_=new I,k=0,P=(Z-J)/Q;for(let L=0;L<=W;L++){let S=[],B=L/W,C=B*(Z-J)+J;for(let j=0;j<=$;j++){let x=j/$,g=x*X+K,m=Math.sin(g),a=Math.cos(g);_.x=C*m,_.y=-B*Q+R,_.z=C*a,G.push(_.x,_.y,_.z),O.set(m,P,a).normalize(),V.push(O.x,O.y,O.z),U.push(x,1-B),S.push(D++)}N.push(S)}for(let L=0;L<$;L++)for(let S=0;S<W;S++){let B=N[S][L],C=N[S+1][L],j=N[S+1][L+1],x=N[S][L+1];if(J>0||S!==0)H.push(B,C,x),k+=3;if(Z>0||S!==W-1)H.push(C,j,x),k+=3}q.addGroup(E,k,0),E+=k}function z(O){let _=D,k=new i,P=new I,L=0,S=O===!0?J:Z,B=O===!0?1:-1;for(let j=1;j<=$;j++)G.push(0,R*B,0),V.push(0,B,0),U.push(0.5,0.5),D++;let C=D;for(let j=0;j<=$;j++){let g=j/$*X+K,m=Math.cos(g),a=Math.sin(g);P.x=S*a,P.y=R*B,P.z=S*m,G.push(P.x,P.y,P.z),V.push(0,B,0),k.x=m*0.5+0.5,k.y=a*0.5*B+0.5,U.push(k.x,k.y),D++}for(let j=0;j<$;j++){let x=_+j,g=C+j;if(O===!0)H.push(g,g+1,x);else H.push(g+1,g,x);L+=3}q.addGroup(E,L,O===!0?1:2),E+=L}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new D8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class k8 extends D8{constructor(J=1,Z=1,Q=32,$=1,W=!1,Y=0,K=Math.PI*2){super(0,J,Z,Q,$,W,Y,K);this.type="ConeGeometry",this.parameters={radius:J,height:Z,radialSegments:Q,heightSegments:$,openEnded:W,thetaStart:Y,thetaLength:K}}static fromJSON(J){return new k8(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class UJ extends q8{constructor(J=[],Z=[],Q=1,$=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Z,radius:Q,detail:$};let W=[],Y=[];if(K($),q(Q),H(),this.setAttribute("position",new n0(W,3)),this.setAttribute("normal",new n0(W.slice(),3)),this.setAttribute("uv",new n0(Y,2)),$===0)this.computeVertexNormals();else this.normalizeNormals();function K(F){let z=new I,O=new I,_=new I;for(let k=0;k<Z.length;k+=3)U(Z[k+0],z),U(Z[k+1],O),U(Z[k+2],_),X(z,O,_,F)}function X(F,z,O,_){let k=_+1,P=[];for(let L=0;L<=k;L++){P[L]=[];let S=F.clone().lerp(O,L/k),B=z.clone().lerp(O,L/k),C=k-L;for(let j=0;j<=C;j++)if(j===0&&L===k)P[L][j]=S;else P[L][j]=S.clone().lerp(B,j/C)}for(let L=0;L<k;L++)for(let S=0;S<2*(k-L)-1;S++){let B=Math.floor(S/2);if(S%2===0)V(P[L][B+1]),V(P[L+1][B]),V(P[L][B]);else V(P[L][B+1]),V(P[L+1][B+1]),V(P[L+1][B])}}function q(F){let z=new I;for(let O=0;O<W.length;O+=3)z.x=W[O+0],z.y=W[O+1],z.z=W[O+2],z.normalize().multiplyScalar(F),W[O+0]=z.x,W[O+1]=z.y,W[O+2]=z.z}function H(){let F=new I;for(let z=0;z<W.length;z+=3){F.x=W[z+0],F.y=W[z+1],F.z=W[z+2];let O=R(F)/2/Math.PI+0.5,_=E(F)/Math.PI+0.5;Y.push(O,1-_)}D(),G()}function G(){for(let F=0;F<Y.length;F+=6){let z=Y[F+0],O=Y[F+2],_=Y[F+4],k=Math.max(z,O,_),P=Math.min(z,O,_);if(k>0.9&&P<0.1){if(z<0.2)Y[F+0]+=1;if(O<0.2)Y[F+2]+=1;if(_<0.2)Y[F+4]+=1}}}function V(F){W.push(F.x,F.y,F.z)}function U(F,z){let O=F*3;z.x=J[O+0],z.y=J[O+1],z.z=J[O+2]}function D(){let F=new I,z=new I,O=new I,_=new I,k=new i,P=new i,L=new i;for(let S=0,B=0;S<W.length;S+=9,B+=6){F.set(W[S+0],W[S+1],W[S+2]),z.set(W[S+3],W[S+4],W[S+5]),O.set(W[S+6],W[S+7],W[S+8]),k.set(Y[B+0],Y[B+1]),P.set(Y[B+2],Y[B+3]),L.set(Y[B+4],Y[B+5]),_.copy(F).add(z).add(O).divideScalar(3);let C=R(_);N(k,B+0,F,C),N(P,B+2,z,C),N(L,B+4,O,C)}}function N(F,z,O,_){if(_<0&&F.x===1)Y[z]=F.x-1;if(O.x===0&&O.z===0)Y[z]=_/2/Math.PI+0.5}function R(F){return Math.atan2(F.z,-F.x)}function E(F){return Math.atan2(-F.y,Math.sqrt(F.x*F.x+F.z*F.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new UJ(J.vertices,J.indices,J.radius,J.details)}}class VJ extends UJ{constructor(J=1,Z=0){let Q=(1+Math.sqrt(5))/2,$=1/Q,W=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-$,-Q,0,-$,Q,0,$,-Q,0,$,Q,-$,-Q,0,-$,Q,0,$,-Q,0,$,Q,0,-Q,0,-$,Q,0,-$,-Q,0,$,Q,0,$],Y=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(W,Y,J,Z);this.type="DodecahedronGeometry",this.parameters={radius:J,detail:Z}}static fromJSON(J){return new VJ(J.radius,J.detail)}}class q6 extends t7{constructor(J){super(J);this.uuid=T5(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Z=[];for(let Q=0,$=this.holes.length;Q<$;Q++)Z[Q]=this.holes[Q].getPoints(J);return Z}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Z=0,Q=J.holes.length;Z<Q;Z++){let $=J.holes[Z];this.holes.push($.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Z=0,Q=this.holes.length;Z<Q;Z++){let $=this.holes[Z];J.holes.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Z=0,Q=J.holes.length;Z<Q;Z++){let $=J.holes[Z];this.holes.push(new t7().fromJSON($))}return this}}var SH={triangulate:function(J,Z,Q=2){let $=Z&&Z.length,W=$?Z[0]*Q:J.length,Y=VW(J,0,W,Q,!0),K=[];if(!Y||Y.next===Y.prev)return K;let X,q,H,G,V,U,D;if($)Y=xH(J,Z,Y,Q);if(J.length>80*Q){X=H=J[0],q=G=J[1];for(let N=Q;N<W;N+=Q){if(V=J[N],U=J[N+1],V<X)X=V;if(U<q)q=U;if(V>H)H=V;if(U>G)G=U}D=Math.max(H-X,G-q),D=D!==0?32767/D:0}return m9(Y,K,Q,X,q,D,0),K}};function VW(J,Z,Q,$,W){let Y,K;if(W===sH(J,Z,Q,$)>0)for(Y=Z;Y<Q;Y+=$)K=R$(Y,J[Y],J[Y+1],K);else for(Y=Q-$;Y>=Z;Y-=$)K=R$(Y,J[Y],J[Y+1],K);if(K&&FJ(K,K.next))d9(K),K=K.next;return K}function L6(J,Z){if(!J)return J;if(!Z)Z=J;let Q=J,$;do if($=!1,!Q.steiner&&(FJ(Q,Q.next)||L8(Q.prev,Q,Q.next)===0)){if(d9(Q),Q=Z=Q.prev,Q===Q.next)break;$=!0}else Q=Q.next;while($||Q!==Z);return Z}function m9(J,Z,Q,$,W,Y,K){if(!J)return;if(!K&&Y)uH(J,$,W,Y);let X=J,q,H;while(J.prev!==J.next){if(q=J.prev,H=J.next,Y?jH(J,$,W,Y):vH(J)){Z.push(q.i/Q|0),Z.push(J.i/Q|0),Z.push(H.i/Q|0),d9(J),J=H.next,X=H.next;continue}if(J=H,J===X){if(!K)m9(L6(J),Z,Q,$,W,Y,1);else if(K===1)J=yH(L6(J),Z,Q),m9(J,Z,Q,$,W,Y,2);else if(K===2)fH(J,Z,Q,$,W,Y);break}}}function vH(J){let Z=J.prev,Q=J,$=J.next;if(L8(Z,Q,$)>=0)return!1;let W=Z.x,Y=Q.x,K=$.x,X=Z.y,q=Q.y,H=$.y,G=W<Y?W<K?W:K:Y<K?Y:K,V=X<q?X<H?X:H:q<H?q:H,U=W>Y?W>K?W:K:Y>K?Y:K,D=X>q?X>H?X:H:q>H?q:H,N=$.next;while(N!==Z){if(N.x>=G&&N.x<=U&&N.y>=V&&N.y<=D&&W9(W,X,Y,q,K,H,N.x,N.y)&&L8(N.prev,N,N.next)>=0)return!1;N=N.next}return!0}function jH(J,Z,Q,$){let W=J.prev,Y=J,K=J.next;if(L8(W,Y,K)>=0)return!1;let X=W.x,q=Y.x,H=K.x,G=W.y,V=Y.y,U=K.y,D=X<q?X<H?X:H:q<H?q:H,N=G<V?G<U?G:U:V<U?V:U,R=X>q?X>H?X:H:q>H?q:H,E=G>V?G>U?G:U:V>U?V:U,F=FZ(D,N,Z,Q,$),z=FZ(R,E,Z,Q,$),O=J.prevZ,_=J.nextZ;while(O&&O.z>=F&&_&&_.z<=z){if(O.x>=D&&O.x<=R&&O.y>=N&&O.y<=E&&O!==W&&O!==K&&W9(X,G,q,V,H,U,O.x,O.y)&&L8(O.prev,O,O.next)>=0)return!1;if(O=O.prevZ,_.x>=D&&_.x<=R&&_.y>=N&&_.y<=E&&_!==W&&_!==K&&W9(X,G,q,V,H,U,_.x,_.y)&&L8(_.prev,_,_.next)>=0)return!1;_=_.nextZ}while(O&&O.z>=F){if(O.x>=D&&O.x<=R&&O.y>=N&&O.y<=E&&O!==W&&O!==K&&W9(X,G,q,V,H,U,O.x,O.y)&&L8(O.prev,O,O.next)>=0)return!1;O=O.prevZ}while(_&&_.z<=z){if(_.x>=D&&_.x<=R&&_.y>=N&&_.y<=E&&_!==W&&_!==K&&W9(X,G,q,V,H,U,_.x,_.y)&&L8(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function yH(J,Z,Q){let $=J;do{let W=$.prev,Y=$.next.next;if(!FJ(W,Y)&&FW(W,$,$.next,Y)&&l9(W,Y)&&l9(Y,W))Z.push(W.i/Q|0),Z.push($.i/Q|0),Z.push(Y.i/Q|0),d9($),d9($.next),$=J=Y;$=$.next}while($!==J);return L6($)}function fH(J,Z,Q,$,W,Y){let K=J;do{let X=K.next.next;while(X!==K.prev){if(K.i!==X.i&&dH(K,X)){let q=DW(K,X);K=L6(K,K.next),q=L6(q,q.next),m9(K,Z,Q,$,W,Y,0),m9(q,Z,Q,$,W,Y,0);return}X=X.next}K=K.next}while(K!==J)}function xH(J,Z,Q,$){let W=[],Y,K,X,q,H;for(Y=0,K=Z.length;Y<K;Y++){if(X=Z[Y]*$,q=Y<K-1?Z[Y+1]*$:J.length,H=VW(J,X,q,$,!1),H===H.next)H.steiner=!0;W.push(lH(H))}W.sort(hH);for(Y=0;Y<W.length;Y++)Q=bH(W[Y],Q);return Q}function hH(J,Z){return J.x-Z.x}function bH(J,Z){let Q=pH(J,Z);if(!Q)return Z;let $=DW(Q,J);return L6($,$.next),L6(Q,Q.next)}function pH(J,Z){let Q=Z,$=-1/0,W,Y=J.x,K=J.y;do{if(K<=Q.y&&K>=Q.next.y&&Q.next.y!==Q.y){let U=Q.x+(K-Q.y)*(Q.next.x-Q.x)/(Q.next.y-Q.y);if(U<=Y&&U>$){if($=U,W=Q.x<Q.next.x?Q:Q.next,U===Y)return W}}Q=Q.next}while(Q!==Z);if(!W)return null;let X=W,q=W.x,H=W.y,G=1/0,V;Q=W;do{if(Y>=Q.x&&Q.x>=q&&Y!==Q.x&&W9(K<H?Y:$,K,q,H,K<H?$:Y,K,Q.x,Q.y)){if(V=Math.abs(K-Q.y)/(Y-Q.x),l9(Q,J)&&(V<G||V===G&&(Q.x>W.x||Q.x===W.x&&gH(W,Q))))W=Q,G=V}Q=Q.next}while(Q!==X);return W}function gH(J,Z){return L8(J.prev,J,Z.prev)<0&&L8(Z.next,J,J.next)<0}function uH(J,Z,Q,$){let W=J;do{if(W.z===0)W.z=FZ(W.x,W.y,Z,Q,$);W.prevZ=W.prev,W.nextZ=W.next,W=W.next}while(W!==J);W.prevZ.nextZ=null,W.prevZ=null,mH(W)}function mH(J){let Z,Q,$,W,Y,K,X,q,H=1;do{Q=J,J=null,Y=null,K=0;while(Q){K++,$=Q,X=0;for(Z=0;Z<H;Z++)if(X++,$=$.nextZ,!$)break;q=H;while(X>0||q>0&&$){if(X!==0&&(q===0||!$||Q.z<=$.z))W=Q,Q=Q.nextZ,X--;else W=$,$=$.nextZ,q--;if(Y)Y.nextZ=W;else J=W;W.prevZ=Y,Y=W}Q=$}Y.nextZ=null,H*=2}while(K>1);return J}function FZ(J,Z,Q,$,W){return J=(J-Q)*W|0,Z=(Z-$)*W|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Z=(Z|Z<<8)&16711935,Z=(Z|Z<<4)&252645135,Z=(Z|Z<<2)&858993459,Z=(Z|Z<<1)&1431655765,J|Z<<1}function lH(J){let Z=J,Q=J;do{if(Z.x<Q.x||Z.x===Q.x&&Z.y<Q.y)Q=Z;Z=Z.next}while(Z!==J);return Q}function W9(J,Z,Q,$,W,Y,K,X){return(W-K)*(Z-X)>=(J-K)*(Y-X)&&(J-K)*($-X)>=(Q-K)*(Z-X)&&(Q-K)*(Y-X)>=(W-K)*($-X)}function dH(J,Z){return J.next.i!==Z.i&&J.prev.i!==Z.i&&!cH(J,Z)&&(l9(J,Z)&&l9(Z,J)&&nH(J,Z)&&(L8(J.prev,J,Z.prev)||L8(J,Z.prev,Z))||FJ(J,Z)&&L8(J.prev,J,J.next)>0&&L8(Z.prev,Z,Z.next)>0)}function L8(J,Z,Q){return(Z.y-J.y)*(Q.x-Z.x)-(Z.x-J.x)*(Q.y-Z.y)}function FJ(J,Z){return J.x===Z.x&&J.y===Z.y}function FW(J,Z,Q,$){let W=d7(L8(J,Z,Q)),Y=d7(L8(J,Z,$)),K=d7(L8(Q,$,J)),X=d7(L8(Q,$,Z));if(W!==Y&&K!==X)return!0;if(W===0&&l7(J,Q,Z))return!0;if(Y===0&&l7(J,$,Z))return!0;if(K===0&&l7(Q,J,$))return!0;if(X===0&&l7(Q,Z,$))return!0;return!1}function l7(J,Z,Q){return Z.x<=Math.max(J.x,Q.x)&&Z.x>=Math.min(J.x,Q.x)&&Z.y<=Math.max(J.y,Q.y)&&Z.y>=Math.min(J.y,Q.y)}function d7(J){return J>0?1:J<0?-1:0}function cH(J,Z){let Q=J;do{if(Q.i!==J.i&&Q.next.i!==J.i&&Q.i!==Z.i&&Q.next.i!==Z.i&&FW(Q,Q.next,J,Z))return!0;Q=Q.next}while(Q!==J);return!1}function l9(J,Z){return L8(J.prev,J,J.next)<0?L8(J,Z,J.next)>=0&&L8(J,J.prev,Z)>=0:L8(J,Z,J.prev)<0||L8(J,J.next,Z)<0}function nH(J,Z){let Q=J,$=!1,W=(J.x+Z.x)/2,Y=(J.y+Z.y)/2;do{if(Q.y>Y!==Q.next.y>Y&&Q.next.y!==Q.y&&W<(Q.next.x-Q.x)*(Y-Q.y)/(Q.next.y-Q.y)+Q.x)$=!$;Q=Q.next}while(Q!==J);return $}function DW(J,Z){let Q=new DZ(J.i,J.x,J.y),$=new DZ(Z.i,Z.x,Z.y),W=J.next,Y=Z.prev;return J.next=Z,Z.prev=J,Q.next=W,W.prev=Q,$.next=Q,Q.prev=$,Y.next=$,$.prev=Y,$}function R$(J,Z,Q,$){let W=new DZ(J,Z,Q);if(!$)W.prev=W,W.next=W;else W.next=$.next,W.prev=$,$.next.prev=W,$.next=W;return W}function d9(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function DZ(J,Z,Q){this.i=J,this.x=Z,this.y=Q,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function sH(J,Z,Q,$){let W=0;for(let Y=Z,K=Q-$;Y<Q;Y+=$)W+=(J[K]-J[Y])*(J[Y+1]+J[K+1]),K=Y;return W}class $6{static area(J){let Z=J.length,Q=0;for(let $=Z-1,W=0;W<Z;$=W++)Q+=J[$].x*J[W].y-J[W].x*J[$].y;return Q*0.5}static isClockWise(J){return $6.area(J)<0}static triangulateShape(J,Z){let Q=[],$=[],W=[];M$(J),z$(Q,J);let Y=J.length;Z.forEach(M$);for(let X=0;X<Z.length;X++)$.push(Y),Y+=Z[X].length,z$(Q,Z[X]);let K=SH.triangulate(Q,$);for(let X=0;X<K.length;X+=3)W.push(K.slice(X,X+3));return W}}function M$(J){let Z=J.length;if(Z>2&&J[Z-1].equals(J[0]))J.pop()}function z$(J,Z){for(let Q=0;Q<Z.length;Q++)J.push(Z[Q].x),J.push(Z[Q].y)}class a9 extends q8{constructor(J=new q6([new i(0.5,0.5),new i(-0.5,0.5),new i(-0.5,-0.5),new i(0.5,-0.5)]),Z={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Z},J=Array.isArray(J)?J:[J];let Q=this,$=[],W=[];for(let K=0,X=J.length;K<X;K++){let q=J[K];Y(q)}this.setAttribute("position",new n0($,3)),this.setAttribute("uv",new n0(W,2)),this.computeVertexNormals();function Y(K){let X=[],q=Z.curveSegments!==void 0?Z.curveSegments:12,H=Z.steps!==void 0?Z.steps:1,G=Z.depth!==void 0?Z.depth:1,V=Z.bevelEnabled!==void 0?Z.bevelEnabled:!0,U=Z.bevelThickness!==void 0?Z.bevelThickness:0.2,D=Z.bevelSize!==void 0?Z.bevelSize:U-0.1,N=Z.bevelOffset!==void 0?Z.bevelOffset:0,R=Z.bevelSegments!==void 0?Z.bevelSegments:3,E=Z.extrudePath,F=Z.UVGenerator!==void 0?Z.UVGenerator:oH,z,O=!1,_,k,P,L;if(E)z=E.getSpacedPoints(H),O=!0,V=!1,_=E.computeFrenetFrames(H,!1),k=new I,P=new I,L=new I;if(!V)R=0,U=0,D=0,N=0;let S=K.extractPoints(q),B=S.shape,C=S.holes;if(!$6.isClockWise(B)){B=B.reverse();for(let r=0,Q0=C.length;r<Q0;r++){let T=C[r];if($6.isClockWise(T))C[r]=T.reverse()}}let x=$6.triangulateShape(B,C),g=B;for(let r=0,Q0=C.length;r<Q0;r++){let T=C[r];B=B.concat(T)}function m(r,Q0,T){if(!Q0)console.error("THREE.ExtrudeGeometry: vec does not exist");return r.clone().addScaledVector(Q0,T)}let a=B.length,d=x.length;function t(r,Q0,T){let B0,E0,v0,G0=r.x-Q0.x,d0=r.y-Q0.y,A0=T.x-r.x,j0=T.y-r.y,v=G0*G0+d0*d0,M=G0*j0-d0*A0;if(Math.abs(M)>Number.EPSILON){let w=Math.sqrt(v),y=Math.sqrt(A0*A0+j0*j0),p=Q0.x-d0/w,u=Q0.y+G0/w,Y0=T.x-j0/y,X0=T.y+A0/y,O0=((Y0-p)*j0-(X0-u)*A0)/(G0*j0-d0*A0);B0=p+G0*O0-r.x,E0=u+d0*O0-r.y;let T0=B0*B0+E0*E0;if(T0<=2)return new i(B0,E0);else v0=Math.sqrt(T0/2)}else{let w=!1;if(G0>Number.EPSILON){if(A0>Number.EPSILON)w=!0}else if(G0<-Number.EPSILON){if(A0<-Number.EPSILON)w=!0}else if(Math.sign(d0)===Math.sign(j0))w=!0;if(w)B0=-d0,E0=G0,v0=Math.sqrt(v);else B0=G0,E0=d0,v0=Math.sqrt(v/2)}return new i(B0/v0,E0/v0)}let n=[];for(let r=0,Q0=g.length,T=Q0-1,B0=r+1;r<Q0;r++,T++,B0++){if(T===Q0)T=0;if(B0===Q0)B0=0;n[r]=t(g[r],g[T],g[B0])}let D0=[],N0,x0=n.concat();for(let r=0,Q0=C.length;r<Q0;r++){let T=C[r];N0=[];for(let B0=0,E0=T.length,v0=E0-1,G0=B0+1;B0<E0;B0++,v0++,G0++){if(v0===E0)v0=0;if(G0===E0)G0=0;N0[B0]=t(T[B0],T[v0],T[G0])}D0.push(N0),x0=x0.concat(N0)}for(let r=0;r<R;r++){let Q0=r/R,T=U*Math.cos(Q0*Math.PI/2),B0=D*Math.sin(Q0*Math.PI/2)+N;for(let E0=0,v0=g.length;E0<v0;E0++){let G0=m(g[E0],n[E0],B0);W0(G0.x,G0.y,-T)}for(let E0=0,v0=C.length;E0<v0;E0++){let G0=C[E0];N0=D0[E0];for(let d0=0,A0=G0.length;d0<A0;d0++){let j0=m(G0[d0],N0[d0],B0);W0(j0.x,j0.y,-T)}}}let a0=D+N;for(let r=0;r<a;r++){let Q0=V?m(B[r],x0[r],a0):B[r];if(!O)W0(Q0.x,Q0.y,0);else P.copy(_.normals[0]).multiplyScalar(Q0.x),k.copy(_.binormals[0]).multiplyScalar(Q0.y),L.copy(z[0]).add(P).add(k),W0(L.x,L.y,L.z)}for(let r=1;r<=H;r++)for(let Q0=0;Q0<a;Q0++){let T=V?m(B[Q0],x0[Q0],a0):B[Q0];if(!O)W0(T.x,T.y,G/H*r);else P.copy(_.normals[r]).multiplyScalar(T.x),k.copy(_.binormals[r]).multiplyScalar(T.y),L.copy(z[r]).add(P).add(k),W0(L.x,L.y,L.z)}for(let r=R-1;r>=0;r--){let Q0=r/R,T=U*Math.cos(Q0*Math.PI/2),B0=D*Math.sin(Q0*Math.PI/2)+N;for(let E0=0,v0=g.length;E0<v0;E0++){let G0=m(g[E0],n[E0],B0);W0(G0.x,G0.y,G+T)}for(let E0=0,v0=C.length;E0<v0;E0++){let G0=C[E0];N0=D0[E0];for(let d0=0,A0=G0.length;d0<A0;d0++){let j0=m(G0[d0],N0[d0],B0);if(!O)W0(j0.x,j0.y,G+T);else W0(j0.x,j0.y+z[H-1].y,z[H-1].x+T)}}}e(),F0();function e(){let r=$.length/3;if(V){let Q0=0,T=a*Q0;for(let B0=0;B0<d;B0++){let E0=x[B0];s(E0[2]+T,E0[1]+T,E0[0]+T)}Q0=H+R*2,T=a*Q0;for(let B0=0;B0<d;B0++){let E0=x[B0];s(E0[0]+T,E0[1]+T,E0[2]+T)}}else{for(let Q0=0;Q0<d;Q0++){let T=x[Q0];s(T[2],T[1],T[0])}for(let Q0=0;Q0<d;Q0++){let T=x[Q0];s(T[0]+a*H,T[1]+a*H,T[2]+a*H)}}Q.addGroup(r,$.length/3-r,0)}function F0(){let r=$.length/3,Q0=0;o(g,Q0),Q0+=g.length;for(let T=0,B0=C.length;T<B0;T++){let E0=C[T];o(E0,Q0),Q0+=E0.length}Q.addGroup(r,$.length/3-r,1)}function o(r,Q0){let T=r.length;while(--T>=0){let B0=T,E0=T-1;if(E0<0)E0=r.length-1;for(let v0=0,G0=H+R*2;v0<G0;v0++){let d0=a*v0,A0=a*(v0+1),j0=Q0+B0+d0,v=Q0+E0+d0,M=Q0+E0+A0,w=Q0+B0+A0;U0(j0,v,M,w)}}}function W0(r,Q0,T){X.push(r),X.push(Q0),X.push(T)}function s(r,Q0,T){q0(r),q0(Q0),q0(T);let B0=$.length/3,E0=F.generateTopUV(Q,$,B0-3,B0-2,B0-1);S0(E0[0]),S0(E0[1]),S0(E0[2])}function U0(r,Q0,T,B0){q0(r),q0(Q0),q0(B0),q0(Q0),q0(T),q0(B0);let E0=$.length/3,v0=F.generateSideWallUV(Q,$,E0-6,E0-3,E0-2,E0-1);S0(v0[0]),S0(v0[1]),S0(v0[3]),S0(v0[1]),S0(v0[2]),S0(v0[3])}function q0(r){$.push(X[r*3+0]),$.push(X[r*3+1]),$.push(X[r*3+2])}function S0(r){W.push(r.x),W.push(r.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Z=this.parameters.shapes,Q=this.parameters.options;return iH(Z,Q,J)}static fromJSON(J,Z){let Q=[];for(let W=0,Y=J.shapes.length;W<Y;W++){let K=Z[J.shapes[W]];Q.push(K)}let $=J.options.extrudePath;if($!==void 0)J.options.extrudePath=new r7[$.type]().fromJSON($);return new a9(Q,J.options)}}var oH={generateTopUV:function(J,Z,Q,$,W){let Y=Z[Q*3],K=Z[Q*3+1],X=Z[$*3],q=Z[$*3+1],H=Z[W*3],G=Z[W*3+1];return[new i(Y,K),new i(X,q),new i(H,G)]},generateSideWallUV:function(J,Z,Q,$,W,Y){let K=Z[Q*3],X=Z[Q*3+1],q=Z[Q*3+2],H=Z[$*3],G=Z[$*3+1],V=Z[$*3+2],U=Z[W*3],D=Z[W*3+1],N=Z[W*3+2],R=Z[Y*3],E=Z[Y*3+1],F=Z[Y*3+2];if(Math.abs(X-G)<Math.abs(K-H))return[new i(K,1-q),new i(H,1-V),new i(U,1-N),new i(R,1-F)];else return[new i(X,1-q),new i(G,1-V),new i(D,1-N),new i(E,1-F)]}};function iH(J,Z,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,W=J.length;$<W;$++){let Y=J[$];Q.shapes.push(Y.uuid)}else Q.shapes.push(J.uuid);if(Q.options=Object.assign({},Z),Z.extrudePath!==void 0)Q.options.extrudePath=Z.extrudePath.toJSON();return Q}class r9 extends UJ{constructor(J=1,Z=0){let Q=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],$=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(Q,$,J,Z);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Z}}static fromJSON(J){return new r9(J.radius,J.detail)}}class DJ extends q8{constructor(J=0.5,Z=1,Q=32,$=1,W=0,Y=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Z,thetaSegments:Q,phiSegments:$,thetaStart:W,thetaLength:Y},Q=Math.max(3,Q),$=Math.max(1,$);let K=[],X=[],q=[],H=[],G=J,V=(Z-J)/$,U=new I,D=new i;for(let N=0;N<=$;N++){for(let R=0;R<=Q;R++){let E=W+R/Q*Y;U.x=G*Math.cos(E),U.y=G*Math.sin(E),X.push(U.x,U.y,U.z),q.push(0,0,1),D.x=(U.x/Z+1)/2,D.y=(U.y/Z+1)/2,H.push(D.x,D.y)}G+=V}for(let N=0;N<$;N++){let R=N*(Q+1);for(let E=0;E<Q;E++){let F=E+R,z=F,O=F+Q+1,_=F+Q+2,k=F+1;K.push(z,O,k),K.push(O,_,k)}}this.setIndex(K),this.setAttribute("position",new n0(X,3)),this.setAttribute("normal",new n0(q,3)),this.setAttribute("uv",new n0(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new DJ(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class EJ extends q8{constructor(J=new q6([new i(0,0.5),new i(-0.5,-0.5),new i(0.5,-0.5)]),Z=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Z};let Q=[],$=[],W=[],Y=[],K=0,X=0;if(Array.isArray(J)===!1)q(J);else for(let H=0;H<J.length;H++)q(J[H]),this.addGroup(K,X,H),K+=X,X=0;this.setIndex(Q),this.setAttribute("position",new n0($,3)),this.setAttribute("normal",new n0(W,3)),this.setAttribute("uv",new n0(Y,2));function q(H){let G=$.length/3,V=H.extractPoints(Z),U=V.shape,D=V.holes;if($6.isClockWise(U)===!1)U=U.reverse();for(let R=0,E=D.length;R<E;R++){let F=D[R];if($6.isClockWise(F)===!0)D[R]=F.reverse()}let N=$6.triangulateShape(U,D);for(let R=0,E=D.length;R<E;R++){let F=D[R];U=U.concat(F)}for(let R=0,E=U.length;R<E;R++){let F=U[R];$.push(F.x,F.y,0),W.push(0,0,1),Y.push(F.x,F.y)}for(let R=0,E=N.length;R<E;R++){let F=N[R],z=F[0]+G,O=F[1]+G,_=F[2]+G;Q.push(z,O,_),X+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Z=this.parameters.shapes;return aH(Z,J)}static fromJSON(J,Z){let Q=[];for(let $=0,W=J.shapes.length;$<W;$++){let Y=Z[J.shapes[$]];Q.push(Y)}return new EJ(Q,J.curveSegments)}}function aH(J,Z){if(Z.shapes=[],Array.isArray(J))for(let Q=0,$=J.length;Q<$;Q++){let W=J[Q];Z.shapes.push(W.uuid)}else Z.shapes.push(J.uuid);return Z}class s0 extends q8{constructor(J=1,Z=32,Q=16,$=0,W=Math.PI*2,Y=0,K=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Z,heightSegments:Q,phiStart:$,phiLength:W,thetaStart:Y,thetaLength:K},Z=Math.max(3,Math.floor(Z)),Q=Math.max(2,Math.floor(Q));let X=Math.min(Y+K,Math.PI),q=0,H=[],G=new I,V=new I,U=[],D=[],N=[],R=[];for(let E=0;E<=Q;E++){let F=[],z=E/Q,O=0;if(E===0&&Y===0)O=0.5/Z;else if(E===Q&&X===Math.PI)O=-0.5/Z;for(let _=0;_<=Z;_++){let k=_/Z;G.x=-J*Math.cos($+k*W)*Math.sin(Y+z*K),G.y=J*Math.cos(Y+z*K),G.z=J*Math.sin($+k*W)*Math.sin(Y+z*K),D.push(G.x,G.y,G.z),V.copy(G).normalize(),N.push(V.x,V.y,V.z),R.push(k+O,1-z),F.push(q++)}H.push(F)}for(let E=0;E<Q;E++)for(let F=0;F<Z;F++){let z=H[E][F+1],O=H[E][F],_=H[E+1][F],k=H[E+1][F+1];if(E!==0||Y>0)U.push(z,O,k);if(E!==Q-1||X<Math.PI)U.push(O,_,k)}this.setIndex(U),this.setAttribute("position",new n0(D,3)),this.setAttribute("normal",new n0(N,3)),this.setAttribute("uv",new n0(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new s0(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class U8 extends q8{constructor(J=1,Z=0.4,Q=12,$=48,W=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Z,radialSegments:Q,tubularSegments:$,arc:W},Q=Math.floor(Q),$=Math.floor($);let Y=[],K=[],X=[],q=[],H=new I,G=new I,V=new I;for(let U=0;U<=Q;U++)for(let D=0;D<=$;D++){let N=D/$*W,R=U/Q*Math.PI*2;G.x=(J+Z*Math.cos(R))*Math.cos(N),G.y=(J+Z*Math.cos(R))*Math.sin(N),G.z=Z*Math.sin(R),K.push(G.x,G.y,G.z),H.x=J*Math.cos(N),H.y=J*Math.sin(N),V.subVectors(G,H).normalize(),X.push(V.x,V.y,V.z),q.push(D/$),q.push(U/Q)}for(let U=1;U<=Q;U++)for(let D=1;D<=$;D++){let N=($+1)*U+D-1,R=($+1)*(U-1)+D-1,E=($+1)*(U-1)+D,F=($+1)*U+D;Y.push(N,R,F),Y.push(R,E,F)}this.setIndex(Y),this.setAttribute("position",new n0(K,3)),this.setAttribute("normal",new n0(X,3)),this.setAttribute("uv",new n0(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new U8(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class U9 extends q8{constructor(J=new jZ(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),Z=64,Q=1,$=8,W=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Z,radius:Q,radialSegments:$,closed:W};let Y=J.computeFrenetFrames(Z,W);this.tangents=Y.tangents,this.normals=Y.normals,this.binormals=Y.binormals;let K=new I,X=new I,q=new i,H=new I,G=[],V=[],U=[],D=[];N(),this.setIndex(D),this.setAttribute("position",new n0(G,3)),this.setAttribute("normal",new n0(V,3)),this.setAttribute("uv",new n0(U,2));function N(){for(let z=0;z<Z;z++)R(z);R(W===!1?Z:0),F(),E()}function R(z){H=J.getPointAt(z/Z,H);let O=Y.normals[z],_=Y.binormals[z];for(let k=0;k<=$;k++){let P=k/$*Math.PI*2,L=Math.sin(P),S=-Math.cos(P);X.x=S*O.x+L*_.x,X.y=S*O.y+L*_.y,X.z=S*O.z+L*_.z,X.normalize(),V.push(X.x,X.y,X.z),K.x=H.x+Q*X.x,K.y=H.y+Q*X.y,K.z=H.z+Q*X.z,G.push(K.x,K.y,K.z)}}function E(){for(let z=1;z<=Z;z++)for(let O=1;O<=$;O++){let _=($+1)*(z-1)+(O-1),k=($+1)*z+(O-1),P=($+1)*z+O,L=($+1)*(z-1)+O;D.push(_,k,L),D.push(k,P,L)}}function F(){for(let z=0;z<=Z;z++)for(let O=0;O<=$;O++)q.x=z/Z,q.y=O/$,U.push(q.x,q.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new U9(new r7[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class fZ extends P8{static get type(){return"RawShaderMaterial"}constructor(J){super(J);this.isRawShaderMaterial=!0}}class w0 extends l5{static get type(){return"MeshStandardMaterial"}constructor(J){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new i(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new S5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}function c7(J,Z,Q){if(!J||!Q&&J.constructor===Z)return J;if(typeof Z.BYTES_PER_ELEMENT==="number")return new Z(J);return Array.prototype.slice.call(J)}function rH(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class t9{constructor(J,Z,Q,$){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=$!==void 0?$:new Z.constructor(Q),this.sampleValues=Z,this.valueSize=Q,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Z=this.parameterPositions,Q=this._cachedIndex,$=Z[Q],W=Z[Q-1];Q:{J:{let Y;Z:{$:if(!(J<$)){for(let K=Q+2;;){if($===void 0){if(J<W)break $;return Q=Z.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}if(Q===K)break;if(W=$,$=Z[++Q],J<$)break J}Y=Z.length;break Z}if(!(J>=W)){let K=Z[1];if(J<K)Q=2,W=K;for(let X=Q-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Q===X)break;if($=W,W=Z[--Q-1],J>=W)break J}Y=Q,Q=0;break Z}break Q}while(Q<Y){let K=Q+Y>>>1;if(J<Z[K])Y=K;else Q=K+1}if($=Z[Q],W=Z[Q-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===void 0)return Q=Z.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}this._cachedIndex=Q,this.intervalChanged_(Q,W,$)}return this.interpolate_(Q,W,J,$)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Z=this.resultBuffer,Q=this.sampleValues,$=this.valueSize,W=J*$;for(let Y=0;Y!==$;++Y)Z[Y]=Q[W+Y];return Z}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class EW extends t9{constructor(J,Z,Q,$){super(J,Z,Q,$);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Z,Q){let $=this.parameterPositions,W=J-2,Y=J+1,K=$[W],X=$[Y];if(K===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,K=2*Z-Q;break;case 2402:W=$.length-2,K=Z+$[W]-$[W+1];break;default:W=J,K=Q}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:Y=J,X=2*Q-Z;break;case 2402:Y=1,X=Q+$[1]-$[0];break;default:Y=J-1,X=Z}let q=(Q-Z)*0.5,H=this.valueSize;this._weightPrev=q/(Z-K),this._weightNext=q/(X-Q),this._offsetPrev=W*H,this._offsetNext=Y*H}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,K=this.valueSize,X=J*K,q=X-K,H=this._offsetPrev,G=this._offsetNext,V=this._weightPrev,U=this._weightNext,D=(Q-Z)/($-Z),N=D*D,R=N*D,E=-V*R+2*V*N-V*D,F=(1+V)*R+(-1.5-2*V)*N+(-0.5+V)*D+1,z=(-1-U)*R+(1.5+U)*N+0.5*D,O=U*R-U*N;for(let _=0;_!==K;++_)W[_]=E*Y[H+_]+F*Y[q+_]+z*Y[X+_]+O*Y[G+_];return W}}class NW extends t9{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,K=this.valueSize,X=J*K,q=X-K,H=(Q-Z)/($-Z),G=1-H;for(let V=0;V!==K;++V)W[V]=Y[q+V]*G+Y[X+V]*H;return W}}class OW extends t9{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J){return this.copySampleValue_(J-1)}}class v5{constructor(J,Z,Q,$){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Z===void 0||Z.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=c7(Z,this.TimeBufferType),this.values=c7(Q,this.ValueBufferType),this.setInterpolation($||this.DefaultInterpolation)}static toJSON(J){let Z=J.constructor,Q;if(Z.toJSON!==this.toJSON)Q=Z.toJSON(J);else{Q={name:J.name,times:c7(J.times,Array),values:c7(J.values,Array)};let $=J.getInterpolation();if($!==J.DefaultInterpolation)Q.interpolation=$}return Q.type=J.ValueTypeName,Q}InterpolantFactoryMethodDiscrete(J){return new OW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new NW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new EW(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Z;switch(J){case 2300:Z=this.InterpolantFactoryMethodDiscrete;break;case 2301:Z=this.InterpolantFactoryMethodLinear;break;case 2302:Z=this.InterpolantFactoryMethodSmooth;break}if(Z===void 0){let Q="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Q);return console.warn("THREE.KeyframeTrack:",Q),this}return this.createInterpolant=Z,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Z=this.times;for(let Q=0,$=Z.length;Q!==$;++Q)Z[Q]+=J}return this}scale(J){if(J!==1){let Z=this.times;for(let Q=0,$=Z.length;Q!==$;++Q)Z[Q]*=J}return this}trim(J,Z){let Q=this.times,$=Q.length,W=0,Y=$-1;while(W!==$&&Q[W]<J)++W;while(Y!==-1&&Q[Y]>Z)--Y;if(++Y,W!==0||Y!==$){if(W>=Y)Y=Math.max(Y,1),W=Y-1;let K=this.getValueSize();this.times=Q.slice(W,Y),this.values=this.values.slice(W*K,Y*K)}return this}validate(){let J=!0,Z=this.getValueSize();if(Z-Math.floor(Z)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let Q=this.times,$=this.values,W=Q.length;if(W===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let Y=null;for(let K=0;K!==W;K++){let X=Q[K];if(typeof X==="number"&&isNaN(X)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,K,X),J=!1;break}if(Y!==null&&Y>X){console.error("THREE.KeyframeTrack: Out of order keys.",this,K,X,Y),J=!1;break}Y=X}if($!==void 0){if(rH($))for(let K=0,X=$.length;K!==X;++K){let q=$[K];if(isNaN(q)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,K,q),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Z=this.values.slice(),Q=this.getValueSize(),$=this.getInterpolation()===2302,W=J.length-1,Y=1;for(let K=1;K<W;++K){let X=!1,q=J[K],H=J[K+1];if(q!==H&&(K!==1||q!==J[0]))if(!$){let G=K*Q,V=G-Q,U=G+Q;for(let D=0;D!==Q;++D){let N=Z[G+D];if(N!==Z[V+D]||N!==Z[U+D]){X=!0;break}}}else X=!0;if(X){if(K!==Y){J[Y]=J[K];let G=K*Q,V=Y*Q;for(let U=0;U!==Q;++U)Z[V+U]=Z[G+U]}++Y}}if(W>0){J[Y]=J[W];for(let K=W*Q,X=Y*Q,q=0;q!==Q;++q)Z[X+q]=Z[K+q];++Y}if(Y!==J.length)this.times=J.slice(0,Y),this.values=Z.slice(0,Y*Q);else this.times=J,this.values=Z;return this}clone(){let J=this.times.slice(),Z=this.values.slice(),$=new this.constructor(this.name,J,Z);return $.createInterpolant=this.createInterpolant,$}}v5.prototype.TimeBufferType=Float32Array;v5.prototype.ValueBufferType=Float32Array;v5.prototype.DefaultInterpolation=2301;class V9 extends v5{constructor(J,Z,Q){super(J,Z,Q)}}V9.prototype.ValueTypeName="bool";V9.prototype.ValueBufferType=Array;V9.prototype.DefaultInterpolation=2300;V9.prototype.InterpolantFactoryMethodLinear=void 0;V9.prototype.InterpolantFactoryMethodSmooth=void 0;class RW extends v5{}RW.prototype.ValueTypeName="color";class MW extends v5{}MW.prototype.ValueTypeName="number";class zW extends t9{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,K=this.valueSize,X=(Q-Z)/($-Z),q=J*K;for(let H=q+K;q!==H;q+=4)P6.slerpFlat(W,0,Y,q-K,Y,q,X);return W}}class xZ extends v5{InterpolantFactoryMethodLinear(J){return new zW(this.times,this.values,this.getValueSize(),J)}}xZ.prototype.ValueTypeName="quaternion";xZ.prototype.InterpolantFactoryMethodSmooth=void 0;class F9 extends v5{constructor(J,Z,Q){super(J,Z,Q)}}F9.prototype.ValueTypeName="string";F9.prototype.ValueBufferType=Array;F9.prototype.DefaultInterpolation=2300;F9.prototype.InterpolantFactoryMethodLinear=void 0;F9.prototype.InterpolantFactoryMethodSmooth=void 0;class BW extends v5{}BW.prototype.ValueTypeName="vector";class _W{constructor(J,Z,Q){let $=this,W=!1,Y=0,K=0,X=void 0,q=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Z,this.onError=Q,this.itemStart=function(H){if(K++,W===!1){if($.onStart!==void 0)$.onStart(H,Y,K)}W=!0},this.itemEnd=function(H){if(Y++,$.onProgress!==void 0)$.onProgress(H,Y,K);if(Y===K){if(W=!1,$.onLoad!==void 0)$.onLoad()}},this.itemError=function(H){if($.onError!==void 0)$.onError(H)},this.resolveURL=function(H){if(X)return X(H);return H},this.setURLModifier=function(H){return X=H,this},this.addHandler=function(H,G){return q.push(H,G),this},this.removeHandler=function(H){let G=q.indexOf(H);if(G!==-1)q.splice(G,2);return this},this.getHandler=function(H){for(let G=0,V=q.length;G<V;G+=2){let U=q[G],D=q[G+1];if(U.global)U.lastIndex=0;if(U.test(H))return D}return null}}}var tH=new _W;class LW{constructor(J){this.manager=J!==void 0?J:tH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Z){let Q=this;return new Promise(function($,W){Q.load(J,$,Z,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}LW.DEFAULT_MATERIAL_NAME="__DEFAULT";class NJ extends z8{constructor(J,Z=1){super();this.isLight=!0,this.type="Light",this.color=new _0(J),this.intensity=Z}dispose(){}copy(J,Z){return super.copy(J,Z),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Z=super.toJSON(J);if(Z.object.color=this.color.getHex(),Z.object.intensity=this.intensity,this.groundColor!==void 0)Z.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Z.object.distance=this.distance;if(this.angle!==void 0)Z.object.angle=this.angle;if(this.decay!==void 0)Z.object.decay=this.decay;if(this.penumbra!==void 0)Z.object.penumbra=this.penumbra;if(this.shadow!==void 0)Z.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Z.object.target=this.target.uuid;return Z}}class hZ extends NJ{constructor(J,Z,Q){super(J,Q);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(z8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _0(Z)}copy(J,Z){return super.copy(J,Z),this.groundColor.copy(J.groundColor),this}}var qZ=new Y8,B$=new I,_$=new I;class bZ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new i(512,512),this.map=null,this.mapPass=null,this.matrix=new Y8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new YJ,this._frameExtents=new i(1,1),this._viewportCount=1,this._viewports=[new F8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Z=this.camera,Q=this.matrix;B$.setFromMatrixPosition(J.matrixWorld),Z.position.copy(B$),_$.setFromMatrixPosition(J.target.matrixWorld),Z.lookAt(_$),Z.updateMatrixWorld(),qZ.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qZ),Q.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),Q.multiply(qZ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var L$=new Y8,S9=new I,GZ=new I;class CW extends bZ{constructor(){super(new o8(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new i(4,2),this._viewportCount=6,this._viewports=[new F8(2,1,1,1),new F8(0,1,1,1),new F8(3,1,1,1),new F8(1,1,1,1),new F8(3,0,1,1),new F8(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(J,Z=0){let Q=this.camera,$=this.matrix,W=J.distance||Q.far;if(W!==Q.far)Q.far=W,Q.updateProjectionMatrix();S9.setFromMatrixPosition(J.matrixWorld),Q.position.copy(S9),GZ.copy(Q.position),GZ.add(this._cubeDirections[Z]),Q.up.copy(this._cubeUps[Z]),Q.lookAt(GZ),Q.updateMatrixWorld(),$.makeTranslation(-S9.x,-S9.y,-S9.z),L$.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(L$)}}class d5 extends NJ{constructor(J,Z,Q=0,$=2){super(J,Z);this.isPointLight=!0,this.type="PointLight",this.distance=Q,this.decay=$,this.shadow=new CW}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Z){return super.copy(J,Z),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class PW extends bZ{constructor(){super(new n9(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class pZ extends NJ{constructor(J,Z){super(J,Z);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(z8.DEFAULT_UP),this.updateMatrix(),this.target=new z8,this.shadow=new PW}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class e9{constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=C$(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Z=C$();J=(Z-this.oldTime)/1000,this.oldTime=Z,this.elapsedTime+=J}return J}}function C$(){return performance.now()}var gZ="\\[\\]\\.:\\/",eH=new RegExp("["+gZ+"]","g"),uZ="[^"+gZ+"]",Jq="[^"+gZ.replace("\\.","")+"]",Zq=/((?:WC+[\/:])*)/.source.replace("WC",uZ),Qq=/(WCOD+)?/.source.replace("WCOD",Jq),$q=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uZ),Wq=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uZ),Yq=new RegExp("^"+Zq+Qq+$q+Wq+"$"),Kq=["material","materials","bones","map"];class AW{constructor(J,Z,Q){let $=Q||V8.parseTrackName(Z);this._targetGroup=J,this._bindings=J.subscribe_(Z,$)}getValue(J,Z){this.bind();let Q=this._targetGroup.nCachedObjects_,$=this._bindings[Q];if($!==void 0)$.getValue(J,Z)}setValue(J,Z){let Q=this._bindings;for(let $=this._targetGroup.nCachedObjects_,W=Q.length;$!==W;++$)Q[$].setValue(J,Z)}bind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,Q=J.length;Z!==Q;++Z)J[Z].bind()}unbind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,Q=J.length;Z!==Q;++Z)J[Z].unbind()}}class V8{constructor(J,Z,Q){this.path=Z,this.parsedPath=Q||V8.parseTrackName(Z),this.node=V8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Z,Q){if(!(J&&J.isAnimationObjectGroup))return new V8(J,Z,Q);else return new V8.Composite(J,Z,Q)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(eH,"")}static parseTrackName(J){let Z=Yq.exec(J);if(Z===null)throw Error("PropertyBinding: Cannot parse trackName: "+J);let Q={nodeName:Z[2],objectName:Z[3],objectIndex:Z[4],propertyName:Z[5],propertyIndex:Z[6]},$=Q.nodeName&&Q.nodeName.lastIndexOf(".");if($!==void 0&&$!==-1){let W=Q.nodeName.substring($+1);if(Kq.indexOf(W)!==-1)Q.nodeName=Q.nodeName.substring(0,$),Q.objectName=W}if(Q.propertyName===null||Q.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+J);return Q}static findNode(J,Z){if(Z===void 0||Z===""||Z==="."||Z===-1||Z===J.name||Z===J.uuid)return J;if(J.skeleton){let Q=J.skeleton.getBoneByName(Z);if(Q!==void 0)return Q}if(J.children){let Q=function(W){for(let Y=0;Y<W.length;Y++){let K=W[Y];if(K.name===Z||K.uuid===Z)return K;let X=Q(K.children);if(X)return X}return null},$=Q(J.children);if($)return $}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Z){J[Z]=this.targetObject[this.propertyName]}_getValue_array(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)J[Z++]=Q[$]}_getValue_arrayElement(J,Z){J[Z]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Z){this.resolvedProperty.toArray(J,Z)}_setValue_direct(J,Z){this.targetObject[this.propertyName]=J[Z]}_setValue_direct_setNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++]}_setValue_array_setNeedsUpdate(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z]}_setValue_arrayElement_setNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Z){this.resolvedProperty.fromArray(J,Z)}_setValue_fromArray_setNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Z){this.bind(),this.getValue(J,Z)}_setValue_unbound(J,Z){this.bind(),this.setValue(J,Z)}bind(){let J=this.node,Z=this.parsedPath,Q=Z.objectName,$=Z.propertyName,W=Z.propertyIndex;if(!J)J=V8.findNode(this.rootNode,Z.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Q){let q=Z.objectIndex;switch(Q){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let H=0;H<J.length;H++)if(J[H].name===q){q=H;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Q]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Q]}if(q!==void 0){if(J[q]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[q]}}let Y=J[$];if(Y===void 0){let q=Z.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+q+"."+$+" but it wasn't found.",J);return}let K=this.Versioning.None;if(this.targetObject=J,J.needsUpdate!==void 0)K=this.Versioning.NeedsUpdate;else if(J.matrixWorldNeedsUpdate!==void 0)K=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(W!==void 0){if($==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}X=this.BindingType.ArrayElement,this.resolvedProperty=Y,this.propertyIndex=W}else if(Y.fromArray!==void 0&&Y.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=Y;else if(Array.isArray(Y))X=this.BindingType.EntireArray,this.resolvedProperty=Y;else this.propertyName=$;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][K]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}V8.Composite=AW;V8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};V8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};V8.prototype.GetterByBindingType=[V8.prototype._getValue_direct,V8.prototype._getValue_array,V8.prototype._getValue_arrayElement,V8.prototype._getValue_toArray];V8.prototype.SetterByBindingTypeAndVersioning=[[V8.prototype._setValue_direct,V8.prototype._setValue_direct_setNeedsUpdate,V8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[V8.prototype._setValue_array,V8.prototype._setValue_array_setNeedsUpdate,V8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[V8.prototype._setValue_arrayElement,V8.prototype._setValue_arrayElement_setNeedsUpdate,V8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[V8.prototype._setValue_fromArray,V8.prototype._setValue_fromArray_setNeedsUpdate,V8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $G=new Float32Array(1);var P$=new Y8;class mZ{constructor(J,Z,Q=0,$=1/0){this.ray=new c9(J,Z),this.near=Q,this.far=$,this.camera=null,this.layers=new WJ,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Z){this.ray.set(J,Z)}setFromCamera(J,Z){if(Z.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Z.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Z).sub(this.ray.origin).normalize(),this.camera=Z;else if(Z.isOrthographicCamera)this.ray.origin.set(J.x,J.y,(Z.near+Z.far)/(Z.near-Z.far)).unproject(Z),this.ray.direction.set(0,0,-1).transformDirection(Z.matrixWorld),this.camera=Z;else console.error("THREE.Raycaster: Unsupported camera type: "+Z.type)}setFromXRController(J){return P$.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(P$),this}intersectObject(J,Z=!0,Q=[]){return EZ(J,this,Q,Z),Q.sort(A$),Q}intersectObjects(J,Z=!0,Q=[]){for(let $=0,W=J.length;$<W;$++)EZ(J[$],this,Q,Z);return Q.sort(A$),Q}}function A$(J,Z){return J.distance-Z.distance}function EZ(J,Z,Q,$){let W=!0;if(J.layers.test(Z.layers)){if(J.raycast(Z,Q)===!1)W=!1}if(W===!0&&$===!0){let Y=J.children;for(let K=0,X=Y.length;K<X;K++)EZ(Y[K],Z,Q,!0)}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";var OJ={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class U5{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var Xq=new n9(-1,1,1,-1,0,1);class kW extends q8{constructor(){super();this.setAttribute("position",new n0([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new n0([0,2,0,0,2,0],2))}}var Hq=new kW;class I6{constructor(J){this._mesh=new Z0(Hq,J)}dispose(){this._mesh.geometry.dispose()}render(J){J.render(this._mesh,Xq)}get material(){return this._mesh.material}set material(J){this._mesh.material=J}}class J7 extends U5{constructor(J,Z){super();if(this.textureID=Z!==void 0?Z:"tDiffuse",J instanceof P8)this.uniforms=J.uniforms,this.material=J;else if(J)this.uniforms=X6.clone(J.uniforms),this.material=new P8({name:J.name!==void 0?J.name:"unspecified",defines:Object.assign({},J.defines),uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader});this.fsQuad=new I6(this.material)}render(J,Z,Q){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=Q.texture;if(this.fsQuad.material=this.material,this.renderToScreen)J.setRenderTarget(null),this.fsQuad.render(J);else{if(J.setRenderTarget(Z),this.clear)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);this.fsQuad.render(J)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class RJ extends U5{constructor(J,Z){super();this.scene=J,this.camera=Z,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(J,Z,Q){let $=J.getContext(),W=J.state;W.buffers.color.setMask(!1),W.buffers.depth.setMask(!1),W.buffers.color.setLocked(!0),W.buffers.depth.setLocked(!0);let Y,K;if(this.inverse)Y=0,K=1;else Y=1,K=0;if(W.buffers.stencil.setTest(!0),W.buffers.stencil.setOp($.REPLACE,$.REPLACE,$.REPLACE),W.buffers.stencil.setFunc($.ALWAYS,Y,4294967295),W.buffers.stencil.setClear(K),W.buffers.stencil.setLocked(!0),J.setRenderTarget(Q),this.clear)J.clear();if(J.render(this.scene,this.camera),J.setRenderTarget(Z),this.clear)J.clear();J.render(this.scene,this.camera),W.buffers.color.setLocked(!1),W.buffers.depth.setLocked(!1),W.buffers.color.setMask(!0),W.buffers.depth.setMask(!0),W.buffers.stencil.setLocked(!1),W.buffers.stencil.setFunc($.EQUAL,1,4294967295),W.buffers.stencil.setOp($.KEEP,$.KEEP,$.KEEP),W.buffers.stencil.setLocked(!0)}}class lZ extends U5{constructor(){super();this.needsSwap=!1}render(J){J.state.buffers.stencil.setLocked(!1),J.state.buffers.stencil.setTest(!1)}}class dZ{constructor(J,Z){if(this.renderer=J,this._pixelRatio=J.getPixelRatio(),Z===void 0){let Q=J.getSize(new i);this._width=Q.width,this._height=Q.height,Z=new d8(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:W6}),Z.texture.name="EffectComposer.rt1"}else this._width=Z.width,this._height=Z.height;this.renderTarget1=Z,this.renderTarget2=Z.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new J7(OJ),this.copyPass.material.blending=I$,this.clock=new e9}swapBuffers(){let J=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=J}addPass(J){this.passes.push(J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(J,Z){this.passes.splice(Z,0,J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(J){let Z=this.passes.indexOf(J);if(Z!==-1)this.passes.splice(Z,1)}isLastEnabledPass(J){for(let Z=J+1;Z<this.passes.length;Z++)if(this.passes[Z].enabled)return!1;return!0}render(J){if(J===void 0)J=this.clock.getDelta();let Z=this.renderer.getRenderTarget(),Q=!1;for(let $=0,W=this.passes.length;$<W;$++){let Y=this.passes[$];if(Y.enabled===!1)continue;if(Y.renderToScreen=this.renderToScreen&&this.isLastEnabledPass($),Y.render(this.renderer,this.writeBuffer,this.readBuffer,J,Q),Y.needsSwap){if(Q){let K=this.renderer.getContext(),X=this.renderer.state.buffers.stencil;X.setFunc(K.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,J),X.setFunc(K.EQUAL,1,4294967295)}this.swapBuffers()}if(RJ!==void 0){if(Y instanceof RJ)Q=!0;else if(Y instanceof lZ)Q=!1}}this.renderer.setRenderTarget(Z)}reset(J){if(J===void 0){let Z=this.renderer.getSize(new i);this._pixelRatio=this.renderer.getPixelRatio(),this._width=Z.width,this._height=Z.height,J=this.renderTarget1.clone(),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=J,this.renderTarget2=J.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(J,Z){this._width=J,this._height=Z;let Q=this._width*this._pixelRatio,$=this._height*this._pixelRatio;this.renderTarget1.setSize(Q,$),this.renderTarget2.setSize(Q,$);for(let W=0;W<this.passes.length;W++)this.passes[W].setSize(Q,$)}setPixelRatio(J){this._pixelRatio=J,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class cZ extends U5{constructor(J,Z,Q=null,$=null,W=null){super();this.scene=J,this.camera=Z,this.overrideMaterial=Q,this.clearColor=$,this.clearAlpha=W,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new _0}render(J,Z,Q){let $=J.autoClear;J.autoClear=!1;let W,Y;if(this.overrideMaterial!==null)Y=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)J.getClearColor(this._oldClearColor),J.setClearColor(this.clearColor,J.getClearAlpha());if(this.clearAlpha!==null)W=J.getClearAlpha(),J.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)J.clearDepth();if(J.setRenderTarget(this.renderToScreen?null:Q),this.clear===!0)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);if(J.render(this.scene,this.camera),this.clearColor!==null)J.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)J.setClearAlpha(W);if(this.overrideMaterial!==null)this.scene.overrideMaterial=Y;J.autoClear=$}}var IW={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _0(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class w6 extends U5{constructor(J,Z,Q,$){super();this.strength=Z!==void 0?Z:1,this.radius=Q,this.threshold=$,this.resolution=J!==void 0?new i(J.x,J.y):new i(256,256),this.clearColor=new _0(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let W=Math.round(this.resolution.x/2),Y=Math.round(this.resolution.y/2);this.renderTargetBright=new d8(W,Y,{type:W6}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let G=0;G<this.nMips;G++){let V=new d8(W,Y,{type:W6});V.texture.name="UnrealBloomPass.h"+G,V.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(V);let U=new d8(W,Y,{type:W6});U.texture.name="UnrealBloomPass.v"+G,U.texture.generateMipmaps=!1,this.renderTargetsVertical.push(U),W=Math.round(W/2),Y=Math.round(Y/2)}let K=IW;this.highPassUniforms=X6.clone(K.uniforms),this.highPassUniforms.luminosityThreshold.value=$,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new P8({uniforms:this.highPassUniforms,vertexShader:K.vertexShader,fragmentShader:K.fragmentShader}),this.separableBlurMaterials=[];let X=[3,5,7,9,11];W=Math.round(this.resolution.x/2),Y=Math.round(this.resolution.y/2);for(let G=0;G<this.nMips;G++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(X[G])),this.separableBlurMaterials[G].uniforms.invSize.value=new i(1/W,1/Y),W=Math.round(W/2),Y=Math.round(Y/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=Z,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let q=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=q,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let H=OJ;this.copyUniforms=X6.clone(H.uniforms),this.blendMaterial=new P8({uniforms:this.copyUniforms,vertexShader:H.vertexShader,fragmentShader:H.fragmentShader,blending:m5,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new _0,this.oldClearAlpha=1,this.basic=new h8,this.fsQuad=new I6(null)}dispose(){for(let J=0;J<this.renderTargetsHorizontal.length;J++)this.renderTargetsHorizontal[J].dispose();for(let J=0;J<this.renderTargetsVertical.length;J++)this.renderTargetsVertical[J].dispose();this.renderTargetBright.dispose();for(let J=0;J<this.separableBlurMaterials.length;J++)this.separableBlurMaterials[J].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(J,Z){let Q=Math.round(J/2),$=Math.round(Z/2);this.renderTargetBright.setSize(Q,$);for(let W=0;W<this.nMips;W++)this.renderTargetsHorizontal[W].setSize(Q,$),this.renderTargetsVertical[W].setSize(Q,$),this.separableBlurMaterials[W].uniforms.invSize.value=new i(1/Q,1/$),Q=Math.round(Q/2),$=Math.round($/2)}render(J,Z,Q,$,W){J.getClearColor(this._oldClearColor),this.oldClearAlpha=J.getClearAlpha();let Y=J.autoClear;if(J.autoClear=!1,J.setClearColor(this.clearColor,0),W)J.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this.fsQuad.material=this.basic,this.basic.map=Q.texture,J.setRenderTarget(null),J.clear(),this.fsQuad.render(J);this.highPassUniforms.tDiffuse.value=Q.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,J.setRenderTarget(this.renderTargetBright),J.clear(),this.fsQuad.render(J);let K=this.renderTargetBright;for(let X=0;X<this.nMips;X++)this.fsQuad.material=this.separableBlurMaterials[X],this.separableBlurMaterials[X].uniforms.colorTexture.value=K.texture,this.separableBlurMaterials[X].uniforms.direction.value=w6.BlurDirectionX,J.setRenderTarget(this.renderTargetsHorizontal[X]),J.clear(),this.fsQuad.render(J),this.separableBlurMaterials[X].uniforms.colorTexture.value=this.renderTargetsHorizontal[X].texture,this.separableBlurMaterials[X].uniforms.direction.value=w6.BlurDirectionY,J.setRenderTarget(this.renderTargetsVertical[X]),J.clear(),this.fsQuad.render(J),K=this.renderTargetsVertical[X];if(this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,J.setRenderTarget(this.renderTargetsHorizontal[0]),J.clear(),this.fsQuad.render(J),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,W)J.state.buffers.stencil.setTest(!0);if(this.renderToScreen)J.setRenderTarget(null),this.fsQuad.render(J);else J.setRenderTarget(Q),this.fsQuad.render(J);J.setClearColor(this._oldClearColor,this.oldClearAlpha),J.autoClear=Y}getSeperableBlurMaterial(J){let Z=[];for(let Q=0;Q<J;Q++)Z.push(0.39894*Math.exp(-0.5*Q*Q/(J*J))/J);return new P8({defines:{KERNEL_RADIUS:J},uniforms:{colorTexture:{value:null},invSize:{value:new i(0.5,0.5)},direction:{value:new i(0.5,0.5)},gaussianCoefficients:{value:Z}},vertexShader:`varying vec2 vUv;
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
				}`})}}w6.BlurDirectionX=new i(1,0);w6.BlurDirectionY=new i(0,1);var wW={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class nZ extends U5{constructor(){super();let J=wW;this.uniforms=X6.clone(J.uniforms),this.material=new fZ({name:J.name,uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader}),this.fsQuad=new I6(this.material),this._outputColorSpace=null,this._toneMapping=null}render(J,Z,Q){if(this.uniforms.tDiffuse.value=Q.texture,this.uniforms.toneMappingExposure.value=J.toneMappingExposure,this._outputColorSpace!==J.outputColorSpace||this._toneMapping!==J.toneMapping){if(this._outputColorSpace=J.outputColorSpace,this._toneMapping=J.toneMapping,this.material.defines={},$8.getTransfer(this._outputColorSpace)===f$)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===w$)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===T$)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===S$)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===JJ)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===v$)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===j$)this.material.defines.NEUTRAL_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)J.setRenderTarget(null),this.fsQuad.render(J);else{if(J.setRenderTarget(Z),this.clear)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);this.fsQuad.render(J)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class sZ extends s9{constructor(){super();let J=new A8;J.deleteAttribute("uv");let Z=new w0({side:e7}),Q=new w0,$=new d5(16777215,900,28,2);$.position.set(0.418,16.199,0.3),this.add($);let W=new Z0(J,Z);W.position.set(-0.757,13.219,0.717),W.scale.set(31.713,28.305,28.591),this.add(W);let Y=new Z0(J,Q);Y.position.set(-10.906,2.009,1.846),Y.rotation.set(0,-0.195,0),Y.scale.set(2.328,7.905,4.651),this.add(Y);let K=new Z0(J,Q);K.position.set(-5.607,-0.754,-0.758),K.rotation.set(0,0.994,0),K.scale.set(1.97,1.534,3.955),this.add(K);let X=new Z0(J,Q);X.position.set(6.167,0.857,7.803),X.rotation.set(0,0.561,0),X.scale.set(3.927,6.285,3.687),this.add(X);let q=new Z0(J,Q);q.position.set(-2.017,0.018,6.124),q.rotation.set(0,0.333,0),q.scale.set(2.002,4.566,2.064),this.add(q);let H=new Z0(J,Q);H.position.set(2.291,-0.756,-2.621),H.rotation.set(0,-0.286,0),H.scale.set(1.546,1.552,1.496),this.add(H);let G=new Z0(J,Q);G.position.set(-2.193,-0.369,-5.547),G.rotation.set(0,0.516,0),G.scale.set(3.875,3.487,2.986),this.add(G);let V=new Z0(J,D9(50));V.position.set(-16.116,14.37,8.208),V.scale.set(0.1,2.428,2.739),this.add(V);let U=new Z0(J,D9(50));U.position.set(-16.109,18.021,-8.207),U.scale.set(0.1,2.425,2.751),this.add(U);let D=new Z0(J,D9(17));D.position.set(14.904,12.198,-1.832),D.scale.set(0.15,4.265,6.331),this.add(D);let N=new Z0(J,D9(43));N.position.set(-0.462,8.89,14.52),N.scale.set(4.38,5.441,0.088),this.add(N);let R=new Z0(J,D9(20));R.position.set(3.235,11.486,-12.541),R.scale.set(2.5,2,0.1),this.add(R);let E=new Z0(J,D9(100));E.position.set(0,20,0),E.scale.set(1,0.1,1),this.add(E)}dispose(){let J=new Set;this.traverse((Z)=>{if(Z.isMesh)J.add(Z.geometry),J.add(Z.material)});for(let Z of J)Z.dispose()}}function D9(J){let Z=new h8;return Z.color.setScalar(J),Z}function oZ(J,Z=!1){let Q=J[0].index!==null,$=new Set(Object.keys(J[0].attributes)),W=new Set(Object.keys(J[0].morphAttributes)),Y={},K={},X=J[0].morphTargetsRelative,q=new q8,H=0;for(let G=0;G<J.length;++G){let V=J[G],U=0;if(Q!==(V.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let D in V.attributes){if(!$.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+D+'" attribute exists among all geometries, or in none of them.'),null;if(Y[D]===void 0)Y[D]=[];Y[D].push(V.attributes[D]),U++}if(U!==$.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(X!==V.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let D in V.morphAttributes){if(!W.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(K[D]===void 0)K[D]=[];K[D].push(V.morphAttributes[D])}if(Z){let D;if(Q)D=V.index.count;else if(V.attributes.position!==void 0)D=V.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;q.addGroup(H,D,G),H+=D}}if(Q){let G=0,V=[];for(let U=0;U<J.length;++U){let D=J[U].index;for(let N=0;N<D.count;++N)V.push(D.getX(N)+G);G+=J[U].attributes.position.count}q.setIndex(V)}for(let G in Y){let V=TW(Y[G]);if(!V)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;q.setAttribute(G,V)}for(let G in K){let V=K[G][0].length;if(V===0)break;q.morphAttributes=q.morphAttributes||{},q.morphAttributes[G]=[];for(let U=0;U<V;++U){let D=[];for(let R=0;R<K[G].length;++R)D.push(K[G][R][U]);let N=TW(D);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;q.morphAttributes[G].push(N)}}return q}function TW(J){let Z,Q,$,W=-1,Y=0;for(let H=0;H<J.length;++H){let G=J[H];if(Z===void 0)Z=G.array.constructor;if(Z!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(Q===void 0)Q=G.itemSize;if(Q!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if($===void 0)$=G.normalized;if($!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(W===-1)W=G.gpuType;if(W!==G.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Y+=G.count*Q}let K=new Z(Y),X=new B8(K,Q,$),q=0;for(let H=0;H<J.length;++H){let G=J[H];if(G.isInterleavedBufferAttribute){let V=q/Q;for(let U=0,D=G.count;U<D;U++)for(let N=0;N<Q;N++){let R=G.getComponent(U,N);X.setComponent(U+V,N,R)}}else K.set(G.array,q);q+=G.count*Q}if(W!==void 0)X.gpuType=W;return X}var qq=(J,Z,Q)=>{let $=Math.min(1,Math.max(0,(Q-J)/(Z-J)));return $*$*(3-2*$)};function c5(J,Z){let Q=Math.hypot(J,Z),$=qq(48,95,Q);if($===0)return 0;return(Math.sin(J*0.035)*Math.cos(Z*0.03)*4+Math.sin(J*0.012+1.3)*Math.sin(Z*0.017+0.4)*8+Math.sin((J+Z)*0.08)*0.7+6)*$}function n5(J){let Z=J>>>0;return()=>{Z=Z+1831565813>>>0;let Q=Z;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}}function a8(J,Z,Q,{repeat:$,srgb:W=!0}={}){let Y=document.createElement("canvas");Y.width=J,Y.height=Z,Q(Y.getContext("2d"),J,Z);let K=new i9(Y);if(W)K.colorSpace=QJ;if(K.anisotropy=8,$)K.wrapS=K.wrapT=ZJ,K.repeat.set($,$);return K}var iZ="'Jua', 'Gowun Dodum', sans-serif";function Z7(J,{color:Z="#fff",bg:Q="rgba(10,14,40,0.78)",accent:$="#ffd36b",scale:W=1}={}){let K=document.createElement("canvas").getContext("2d");K.font=`64px ${iZ}`;let q=Math.ceil(K.measureText(J).width)+72,H=112,G=a8(q,H,(N)=>{N.fillStyle=Q,N.strokeStyle=$,N.lineWidth=5,N.beginPath(),N.roundRect(4,4,q-8,H-8,(H-8)/2),N.fill(),N.stroke(),N.font=`64px ${iZ}`,N.fillStyle=Z,N.textAlign="center",N.textBaseline="middle",N.fillText(J,q/2,H/2+4)}),V=new A6({map:G,color:new _0(0.78,0.78,0.78),transparent:!0,depthWrite:!1,toneMapped:!1}),U=new H9(V),D=0.0078*W;return U.scale.set(q*D,H*D,1),U.renderOrder=10,U}function SW(J,Z="#5b3a22",Q="#ffe7b0"){return a8(512,128,($,W,Y)=>{let K=$.createLinearGradient(0,0,0,Y);K.addColorStop(0,Z),K.addColorStop(1,zJ(Z,-0.35)),$.fillStyle=K,$.fillRect(0,0,W,Y),$.strokeStyle="rgba(0,0,0,0.25)";for(let X=0;X<6;X++)$.beginPath(),$.moveTo(0,20+X*18),$.bezierCurveTo(W*0.3,14+X*18,W*0.6,28+X*18,W,18+X*18),$.stroke();$.strokeStyle="#e8c27a",$.lineWidth=6,$.strokeRect(6,6,W-12,Y-12),$.font=`58px ${iZ}`,$.textAlign="center",$.textBaseline="middle",$.fillStyle=Q,$.shadowColor="rgba(255,200,100,0.8)",$.shadowBlur=14,$.fillText(J,W/2,Y/2+4,W-40)})}function zJ(J,Z){let Q=new _0(J);return Q.offsetHSL(0,0,Z*0.5),"#"+Q.getHexString()}var MJ;function T6(){if(MJ)return MJ;return MJ=a8(64,64,(J)=>{let Z=J.createRadialGradient(32,32,0,32,32,32);Z.addColorStop(0,"rgba(255,255,255,1)"),Z.addColorStop(0.35,"rgba(255,255,255,0.8)"),Z.addColorStop(1,"rgba(255,255,255,0)"),J.fillStyle=Z,J.fillRect(0,0,64,64)},{srgb:!1}),MJ}var b8=Math.PI*2,$7=Math.PI/180,G6=(J,Z)=>new I(Math.cos(J*$7)*Z,0,Math.sin(J*$7)*Z),rZ=(J,Z,Q)=>{let $=Math.sin(J*12.9898+Z*78.233+Q*37.719)*43758.5453;return $-Math.floor($)},aZ=new Map;function H0(J,Z={}){let Q=J+JSON.stringify(Z,($,W)=>W&&W.isTexture?W.uuid:W);if(!aZ.has(Q))aZ.set(Q,new w0({color:J,roughness:0.85,...Z}));return aZ.get(Q)}var E8={};function Gq(){E8.plank=a8(256,256,(J,Z,Q)=>{J.fillStyle="#e8e2d8",J.fillRect(0,0,Z,Q);let $=n5(3);for(let W=0;W<8;W++){let Y=200+Math.floor($()*40);J.fillStyle=`rgb(${Y},${Y-6},${Y-14})`,J.fillRect(W*32+1,0,30,Q),J.strokeStyle="rgba(80,50,30,0.18)";for(let K=0;K<4;K++){J.beginPath();let X=W*32+5+$()*22;J.moveTo(X,0),J.bezierCurveTo(X+4,Q*0.3,X-4,Q*0.6,X+2,Q),J.stroke()}J.fillStyle="rgba(40,25,10,0.55)",J.fillRect(W*32,0,2,Q)}}),E8.brick=a8(256,256,(J,Z,Q)=>{J.fillStyle="#d8d0c8",J.fillRect(0,0,Z,Q);let $=n5(11);for(let W=0;W<8;W++)for(let Y=-1;Y<5;Y++){let K=Y*64+W%2*32,X=150+Math.floor($()*70);J.fillStyle=`rgb(${X},${X-8},${X-12})`,J.beginPath(),J.roundRect(K+3,W*32+3,58,26,6),J.fill()}}),E8.cobble=a8(512,512,(J,Z,Q)=>{J.fillStyle="#3d4152",J.fillRect(0,0,Z,Q);let $=n5(5);for(let W=0;W<12;W++){let Y=-$()*30;while(Y<Z){let K=30+$()*26,X=105+Math.floor($()*50);J.fillStyle=`rgb(${X-10},${X-4},${X+12})`,J.beginPath(),J.roundRect(Y+3,W*42.6+3,K-6,36,12),J.fill(),Y+=K}}for(let W=0;W<160;W++){let Y=$()*Z,K=$()*Q,X=10+$()*46,q=J.createRadialGradient(Y,K,0,Y,K,X);q.addColorStop(0,`rgba(235,242,255,${0.55+$()*0.4})`),q.addColorStop(1,"rgba(235,242,255,0)"),J.fillStyle=q,J.fillRect(Y-X,K-X,X*2,X*2)}},{repeat:9}),E8.snowBump=a8(256,256,(J,Z,Q)=>{let $=J.createImageData(Z,Q),W=n5(9),Y=[];for(let X=0;X<289;X++)Y.push(W());let K=(X,q)=>Y[q%16*17+X%16];for(let X=0;X<Q;X++)for(let q=0;q<Z;q++){let H=q/Z*16,G=X/Q*16,V=Math.floor(H),U=Math.floor(G),D=H-V,N=G-U,R=D*D*(3-2*D),E=N*N*(3-2*N),F=(K(V,U)*(1-R)+K(V+1,U)*R)*(1-E)+(K(V,U+1)*(1-R)+K(V+1,U+1)*R)*E,z=Math.floor((F*0.8+W()*0.2)*255),O=(X*Z+q)*4;$.data[O]=$.data[O+1]=$.data[O+2]=z,$.data[O+3]=255}J.putImageData($,0,0)},{repeat:70,srgb:!1})}class W7{constructor(J=0.09){this.size=J,this.pos=[],this.base=[],this.phase=[],this.tmp=new _0}add(J,Z){this.pos.push(J.clone()),this.base.push(new _0(Z)),this.phase.push(Math.random()*b8)}build(J,Z=5){if(!this.pos.length)return null;let Q=new s0(this.size,10,8),$=new q9(Q,new h8({color:16777215}),this.pos.length),W=new z8;return this.pos.forEach((Y,K)=>{W.position.copy(Y),W.updateMatrix(),$.setMatrixAt(K,W.matrix),$.setColorAt(K,this.base[K].clone().multiplyScalar(Z))}),$.instanceMatrix.needsUpdate=!0,$.computeBoundingSphere(),this.mesh=$,this.intensity=Z,J.add($),$}update(J){if(!this.mesh)return;for(let Z=0;Z<this.pos.length;Z++)J(Z,this.tmp,this.base[Z],this.phase[Z]),this.tmp.multiplyScalar(this.intensity),this.mesh.setColorAt(Z,this.tmp);this.mesh.instanceColor.needsUpdate=!0}}var U6=["#ffc46b","#ff5a4f","#ffd36b","#5bd38a","#6fa8ff","#ff9bd2"];function y0(J,Z,Q,$,W=0,Y=0,K=0,X){let q=new Z0(new A8(J,Z,Q),$);return q.position.set(W,Y,K),X?.add(q),q}function Q8(J,Z,Q,$,W,Y=0,K=0,X=0,q){let H=new Z0(new D8(J,Z,Q,$),W);return H.position.set(Y,K,X),q?.add(H),H}function I8(J,Z,Q=0,$=0,W=0,Y,K=16){let X=new Z0(new s0(J,K,Math.max(8,K*0.75)),Z);return X.position.set(Q,$,W),Y?.add(X),X}function Uq(){let J={uTime:{value:0}},Z=new P8({uniforms:J,side:e7,depthWrite:!1,fog:!1,vertexShader:`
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
      }`}),Q=new Z0(new s0(900,48,24),Z);return Q.frustumCulled=!1,Q.renderOrder=-10,{mesh:Q,uniforms:J}}function Vq(J){let Z=new Q5(700,700,220,220);Z.rotateX(-Math.PI/2);let Q=Z.attributes.position;for(let Y=0;Y<Q.count;Y++)Q.setY(Y,c5(Q.getX(Y),Q.getZ(Y)));Z.computeVertexNormals();let $=new w0({color:"#dfe7f6",roughness:0.92,bumpMap:E8.snowBump,bumpScale:1.2});$.onBeforeCompile=(Y)=>{Y.uniforms.uTime=J,Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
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
        }`)};let W=new Z0(Z,$);return W.receiveShadow=!0,W}function Fq(){let J=a8(256,256,($)=>{let W=$.createRadialGradient(128,128,0,128,128,128);W.addColorStop(0,"#fff"),W.addColorStop(0.82,"#fff"),W.addColorStop(1,"#000"),$.fillStyle=W,$.fillRect(0,0,256,256)},{srgb:!1}),Z=new w0({map:E8.cobble,alphaMap:J,transparent:!0,roughness:0.75,metalness:0.05,polygonOffset:!0,polygonOffsetFactor:-2}),Q=new Z0(new $5(31,96),Z);return Q.rotation.x=-Math.PI/2,Q.position.y=0.02,Q.receiveShadow=!0,Q}function BJ(J,Z,Q,$,W=0.28){let Y=new k8(J,Z,30,4),K=Y.attributes.position;for(let D=0;D<K.count;D++){let N=K.getX(D),R=K.getY(D),E=K.getZ(D);if(Math.hypot(N,E)<0.0001)continue;let F=rZ(Math.round(N*100)/100+Q,Math.round(R*100)/100,Math.round(E*100)/100),z=1+(F-0.5)*0.2;if(R<-Z/2+0.001)z+=0.1,R-=F*Z*0.16;K.setXYZ(D,N*z,R,E*z)}let X=Y.toNonIndexed(),q=X.attributes.position.count,H=new Float32Array(q*3),G=["#123f24","#18532f","#1f663a","#2a7444"].map((D)=>new _0(D)),V=new _0("#e4ecf8"),U=X.attributes.position;for(let D=0;D<q/3;D++){let R=((U.getY(D*3)+U.getY(D*3+1)+U.getY(D*3+2))/3+Z/2)/Z,E=$()<W*(0.5+R)?V:G[Math.floor($()*G.length)];for(let F=0;F<3;F++)H.set([E.r,E.g,E.b],(D*3+F)*3)}return X.setAttribute("color",new B8(H,3)),X.computeVertexNormals(),X}function Dq(J,Z){let Q=J.index?J.toNonIndexed():J,$=new _0(Z),W=new Float32Array(Q.attributes.position.count*3);for(let Y=0;Y<W.length;Y+=3)W.set([$.r,$.g,$.b],Y);return Q.setAttribute("color",new B8(W,3)),Q}function Eq(J){let Z=new f0,Q=n5(7),$=new w0({vertexColors:!0,flatShading:!0,roughness:0.8});Q8(0.7,1,3,14,H0("#4a2f1d",{map:E8.plank}),0,1.5,0,Z),Q8(2.2,2.5,1.2,24,H0("#8a1c24",{roughness:0.5}),0,0.6,0,Z);let W=new Z0(new U8(2.25,0.12,8,40),H0("#e8b64a",{metalness:0.9,roughness:0.3}));W.rotation.x=Math.PI/2,W.position.y=1.2,Z.add(W);let Y=[];for(let O=0;O<7;O++){let _=6.6-O*0.84,k=4.4-O*0.24,P=2.2+O*2.25,L=new Z0(BJ(_,k,O*3.1,Q),$);L.position.y=P+k/2,Z.add(L),Y.push({R:_,H:k,yb:P})}let K=Y[6].yb+Y[6].H,X=new s0(0.3,20,14),q=new w0({metalness:0.85,roughness:0.16}),H=["#c8102e","#e8b64a","#d9dde8","#2559c9","#b3166b","#c8102e"],G=new q9(X,q,150),V=new z8;for(let O=0;O<G.count;O++){let _=Y[Math.floor(Q()*Y.length)],k=0.06+Q()*0.6,P=Q()*b8,L=_.R*(1-k)*1.05+0.12;V.position.set(Math.cos(P)*L,_.yb+k*_.H-0.15,Math.sin(P)*L),V.scale.setScalar(0.75+Q()*0.6),V.updateMatrix(),G.setMatrixAt(O,V.matrix),G.setColorAt(O,new _0(H[O%H.length]))}G.castShadow=!0,Z.add(G);let U=360;for(let O=0;O<U;O++){let _=O/U,k=2.6+_*(K-3.2),P=Y.reduce((C,j)=>k>=j.yb?j:C,Y[0]),L=Math.min(0.95,(k-P.yb)/P.H),S=P.R*(1-L)*1.06+0.2,B=_*b8*8.5;J.add(new I(Math.cos(B)*S,k,Math.sin(B)*S),U6[O%U6.length])}let D=new q6;for(let O=0;O<10;O++){let _=O%2?0.55:1.35,k=O/10*b8+Math.PI/2;O?D.lineTo(Math.cos(k)*_,Math.sin(k)*_):D.moveTo(Math.cos(k)*_,Math.sin(k)*_)}let N=new a9(D,{depth:0.3,bevelEnabled:!0,bevelThickness:0.12,bevelSize:0.08,bevelSegments:2});N.center();let R=new Z0(N,new w0({color:"#ffd36b",emissive:"#ffb21e",emissiveIntensity:2.2,metalness:0.4,roughness:0.3}));R.position.y=K+0.9,R.userData.dynamic=!0,Z.add(R);let E=new H9(new A6({map:T6(),color:new _0(0.9,0.65,0.3),blending:m5,depthWrite:!1,transparent:!0}));E.scale.setScalar(4.5),E.position.y=K+0.9,Z.add(E);let F=["#c8102e","#2d7d46","#2559c9","#e8b64a","#f2f2f2","#9b2fae"];for(let O=0;O<14;O++){let _=O/14*b8+Q()*0.3,k=3+Q()*1.6,P=0.55+Q()*0.55,L=new f0,S=F[O%F.length];y0(P,P*0.85,P,H0(S,{roughness:0.55}),0,P*0.425,0,L);let B=H0(S==="#e8b64a"?"#c8102e":"#ffd36b",{metalness:0.5,roughness:0.35});y0(P+0.02,P*0.86,0.1,B,0,P*0.425,0,L),y0(0.1,P*0.86,P+0.02,B,0,P*0.425,0,L);let C=new Z0(new U8(0.13,0.05,6,12),B);if(C.position.y=P*0.85+0.08,L.add(C),L.position.set(Math.cos(_)*k,1.2,Math.sin(_)*k),k>4)L.position.y=0;L.rotation.y=Q()*b8,Z.add(L)}let z=new d5("#ffb867",90,34,2);return z.position.set(0,7,0),Z.add(z),{group:Z,star:R,top:K}}function tZ({len:J,half:Z,pitch:Q,eaveY:$,roofMat:W,gableMat:Y,wallHalf:K,wallLen:X}){let q=new f0,H=Math.tan(Q),G=Z/Math.cos(Q),V=$;$=K?V-(Z-K)*H:V;let U=H0("#eef3fb",{roughness:1});for(let D of[1,-1]){let N=new f0;N.position.set(0,$+Z/2*H,D*Z/2),N.rotation.x=D*Q,y0(J,0.14,G+0.05,W,0,0,0,N),y0(J+0.06,0.2,G+0.1,U,0,0.16,0,N);let R=new Z0(new D8(0.14,0.14,J+0.06,10),U);R.rotation.z=Math.PI/2,R.position.set(0,0.1,D*G/2),N.add(R),q.add(N)}if(Y){let D=new q6;D.moveTo(-K,0),D.lineTo(K,0),D.lineTo(0,K*H),D.closePath();let N=new a9(D,{depth:0.14,bevelEnabled:!1});for(let R of[1,-1]){let E=new Z0(N,Y);E.rotation.y=Math.PI/2,E.position.set(R>0?X/2-0.14:-X/2,V,0),q.add(E)}}return{group:q,ridgeY:$+Z*H,eave:$}}var Nq=[["눈꽃 베이커리","#b8432f"],["루돌프 핫초코","#7a3b26"],["별빛 오너먼트","#2b4a8b"],["털실 뜨개 공방","#7d2f6b"],["캔디케인 상점","#c42036"],["호두까기 장난감","#2f6b4a"],["은방울 종 가게","#8a6a1f"],["촛불 공방","#a0522d"],["진저 쿠키","#9c5a2c"],["겨울 모자점","#3b5f8a"],["리본 포장소","#b3245a"],["군밤 군고구마","#6b4423"]];function Oq(J){return a8(512,96,(Z,Q,$)=>{let Y=Q/10;for(let K=0;K<10;K++)Z.fillStyle=K%2?"#f6efe2":J,Z.fillRect(K*Y,0,Y,$*0.6),Z.beginPath(),Z.arc(K*Y+Y/2,$*0.6,Y/2,0,Math.PI),Z.fill()})}function Rq(J,Z,Q){let $=new f0,W=4.6,Y=3,K=2.8,X=H0("#6b4428",{map:E8.plank}),q=H0(zJ(Z,0.05),{map:E8.plank}),H=H0("#3b2616",{map:E8.plank});y0(4.6,0.2,3,H,0,0.1,0,$),y0(4.6,2.8,0.15,q,0,1.4,-1.425,$);for(let P of[1,-1])y0(0.15,2.8,3,q,P*2.2249999999999996,1.4,0,$);y0(4.3,1.05,0.7,X,0,0.525,1.15,$),y0(4.5,0.08,0.86,H,0,1.09,1.15,$);for(let P of[1.5,2.1])y0(3.9999999999999996,0.06,0.35,H,0,P,-1.2,$);let G=["#c8102e","#ffd36b","#2d7d46","#f2f2f2","#2559c9","#e86a92","#8b5a2b"];for(let P=0;P<18;P++){let L=H0(G[Math.floor(Q()*G.length)],{roughness:0.5,metalness:Q()<0.3?0.6:0}),S=P>=7,B=-1.6999999999999997+Q()*3.3999999999999995,C=S?P%2?1.53:2.13:1.13,j=S?-1.2:1.15+(Q()-0.5)*0.4,x=Q(),g=0.12+Q()*0.12;if(x<0.4)y0(g*1.4,g*1.4,g*1.4,L,B,C+g*0.7,j,$);else if(x<0.75)I8(g,L,B,C+g,j,$,12);else Q8(g*0.7,g*0.7,g*2,10,L,B,C+g,j,$)}let V=new Z0(new Q5(4.1,1.4),H0("#ffb26b",{emissive:"#ff9a3c",emissiveIntensity:0.9}));V.position.set(0,1.8,-1.34),$.add(V),I8(0.14,H0("#fff2c4",{emissive:"#ffcf7a",emissiveIntensity:8}),0,2.55,0.2,$,10);let U=1.95,D=28*$7,N=tZ({len:5.3,half:U,pitch:D,eaveY:2.8,roofMat:H0(zJ(Z,-0.25),{map:E8.plank}),gableMat:q,wallHalf:1.5,wallLen:4.6});$.add(N.group);let R=new Z0(new Q5(5.199999999999999,0.55),new w0({map:Oq(Z),alphaTest:0.5,side:v8,roughness:0.8})),E=N.eave;R.position.set(0,E-0.3,U-0.02),$.add(R);let F=Array(6).fill(H),z=SW(J);F[4]=new w0({map:z,emissive:"#ffffff",emissiveMap:z,emissiveIntensity:0.35,roughness:0.7});let O=new Z0(new A8(3.1,0.75,0.1),F);O.position.set(0,N.ridgeY+0.45,0.15),$.add(O);for(let P of[1,-1])y0(0.08,0.5,0.08,H,P*1.2,N.ridgeY+0.05,0.15,$);let _=[],k=[];for(let P=0;P<=14;P++){let L=P/14,S=-2.5999999999999996+L*5.199999999999999;_.push({p:new I(S,E-0.08-Math.sin(L*Math.PI*3)**2*0.14,U+0.06),c:U6[P%3===0?0:P%U6.length]})}for(let P=0;P<22;P++){let L=-2.5999999999999996+Q()*5.199999999999999;k.push({p:new I(L,E+0.02,-U-0.05),s:0.15+Q()*0.4})}return{group:$,bulbs:_,icicles:k,lamp:new I(0,2.3,0.6)}}var vW=["#b8574a","#d7c19c","#6f86b0","#4f7d63","#c99a3e","#8d5a7a","#a8b8c8","#c4744c"];function Q7(J,Z,Q,$,W,Y,K=0){let X=new f0,q=new Z0(new Q5(J,Z),H0("#ffcf8a",{emissive:"#ffb04a",emissiveIntensity:2.4,roughness:0.4}));X.add(q);let H=H0("#f1ead9",{roughness:0.7});y0(J+0.16,0.08,0.1,H,0,Z/2+0.04,0.02,X),y0(J+0.3,0.1,0.22,H0("#eef3fb",{roughness:1}),0,-Z/2-0.02,0.07,X),y0(0.08,Z,0.1,H,-J/2-0.04,0,0.02,X),y0(0.08,Z,0.1,H,J/2+0.04,0,0.02,X),y0(0.05,Z,0.06,H,0,0,0.02,X),y0(J,0.05,0.06,H,0,0,0.02,X),X.position.set($,W,Y),X.rotation.y=K,Q.add(X)}function Mq(J,Z){let Q=new f0,$=4.2+J()*2.4,W=4.2+J()*2,Y=3.4+J()*1.8,K=vW[Z%vW.length],X=H0(K,{map:E8.plank});if(y0($,Y,W,X,0,Y/2,0,Q),y0($+0.3,0.5,W+0.3,H0("#5d5f6e",{map:E8.brick}),0,0.25,0,Q),J()<0.5){let L=H0("#3b2616");y0($+0.04,0.16,0.06,L,0,Y*0.55,W/2+0.03,Q);for(let S of[1,-1])y0(0.16,Y,0.06,L,S*($/2-0.08),Y/2,W/2+0.03,Q)}let q=["#7a2a2a","#3b4a5e","#5b3b2b","#2f4a3a"][Math.floor(J()*4)],H=(34+J()*10)*$7,G=$/2+0.4,V=tZ({len:W+0.6,half:G,pitch:H,eaveY:Y,roofMat:H0(q,{map:E8.plank,roughness:0.7}),gableMat:X,wallHalf:$/2,wallLen:W});V.group.rotation.y=Math.PI/2,Q.add(V.group);let U=["#7a1e24","#2a4f3a","#2b3d66","#5b3418"][Math.floor(J()*4)];y0(1,1.9,0.12,H0(U,{map:E8.plank,roughness:0.6}),0,1.45,W/2+0.04,Q),I8(0.06,H0("#e8b64a",{metalness:1,roughness:0.3}),0.35,1.4,W/2+0.13,Q,8);let D=new Z0(new U8(0.28,0.09,8,20),H0("#1d5e33",{roughness:0.9}));D.position.set(0,2.05,W/2+0.14),Q.add(D),y0(0.16,0.12,0.06,H0("#c8102e"),0,1.8,W/2+0.2,Q),I8(0.11,H0("#fff0c0",{emissive:"#ffc670",emissiveIntensity:6}),0,2.55,W/2+0.3,Q,10);let N=Math.min(Y-1,2);if($>4.6)Q7(0.85,1,Q,-$/2+0.95,N,W/2+0.01),Q7(0.85,1,Q,$/2-0.95,N,W/2+0.01);else Q7(0.7,0.9,Q,-$/2+0.75,N,W/2+0.01);if(Y>4.2)Q7(0.7,0.8,Q,0,Y+0.5,W/2+0.01);for(let L of[1,-1])Q7(0.8,1,Q,L*($/2+0.01),N,0,L*Math.PI/2);let R=(J()-0.5)*$*0.4,E=-W/4,F=V.ridgeY+0.6;y0(0.6,F-Y+0.5,0.6,H0("#7a4a3a",{map:E8.brick}),R,Y-0.5+(F-Y+0.5)/2,E,Q),y0(0.72,0.18,0.72,H0("#eef3fb",{roughness:1}),R,F+0.1,E,Q);let z=[],O=[],_=W/2+0.3+0.02,k=V.ridgeY,P=J()<0.5;for(let L=0;L<=20;L++){let S=L/20,B=-G+S*G*2,C=V.eave+(G-Math.abs(B))*Math.tan(H)+0.22;z.push({p:new I(B,C,_),c:P?"#ffc46b":U6[L%U6.length]})}for(let L of[1,-1])for(let S=0;S<16;S++)O.push({p:new I(L*(G+0.02),V.eave-0.02,-W/2-0.3+J()*(W+0.6)),s:0.15+J()*0.5});return{group:Q,bulbs:z,icicles:O,w:$,d:W,ridge:k}}function zq(){let J=new f0,Z=H0("#1e2230",{metalness:0.6,roughness:0.45});Q8(0.28,0.34,0.4,12,Z,0,0.2,0,J),Q8(0.07,0.11,3.6,10,Z,0,2,0,J),y0(0.42,0.06,0.42,Z,0,3.8,0,J),y0(0.36,0.55,0.36,H0("#ffe2a8",{emissive:"#ffbf5e",emissiveIntensity:4,roughness:0.3}),0,4.1,0,J);for(let[W,Y]of[[1,1],[1,-1],[-1,1],[-1,-1]])y0(0.04,0.56,0.04,Z,W*0.19,4.1,Y*0.19,J);let Q=new Z0(new k8(0.34,0.35,4),Z);Q.rotation.y=Math.PI/4,Q.position.y=4.55,J.add(Q),I8(0.07,Z,0,4.78,0,J,8),y0(0.3,0.18,0.06,H0("#c8102e",{roughness:0.5}),0,3,0.1,J);let $=new Z0(new U8(0.22,0.07,6,16),H0("#1d5e33"));return $.position.set(0,3.25,0.12),J.add($),J}function Bq(J){let Z=new f0,Q=H0("#f2f6fc",{roughness:0.95});I8(0.95,Q,0,0.8,0,Z,24),I8(0.68,Q,0,2,0,Z,24),I8(0.48,Q,0,2.95,0,Z,24);let $=H0("#141414",{roughness:0.4});for(let X of[1,-1])I8(0.06,$,X*0.16,3.05,0.42,Z,8);for(let X=0;X<3;X++)I8(0.07,$,0,1.75+X*0.28,0.66-Math.abs(X-1)*0.04,Z,8);let W=new Z0(new k8(0.07,0.45,10),H0("#ff7a1a",{roughness:0.6}));W.rotation.x=Math.PI/2,W.position.set(0,2.95,0.65),Z.add(W);let Y=H0("#1b1b22",{roughness:0.5});Q8(0.5,0.5,0.06,20,Y,0,3.36,0,Z),Q8(0.32,0.34,0.55,20,Y,0,3.65,0,Z),Q8(0.345,0.345,0.1,20,H0("#c8102e"),0,3.45,0,Z);let K=new Z0(new U8(0.5,0.12,8,24),H0(J()<0.5?"#c8102e":"#2d7d46",{roughness:0.9}));K.rotation.x=Math.PI/2,K.position.y=2.5,Z.add(K);for(let X of[1,-1]){let q=Q8(0.03,0.04,1.1,6,H0("#4a2f1d"),X*0.9,2.2,0,Z);q.rotation.z=X*-1}return Z}function _q(){let J=new f0,Z=H0("#c41e2e",{roughness:0.35,metalness:0.2});Q8(0.08,0.1,1,10,H0("#222630",{metalness:0.6,roughness:0.4}),0,0.5,0,J),y0(0.9,1,0.7,Z,0,1.5,0,J);let Q=new Z0(new D8(0.45,0.45,0.7,20,1,!1,0,Math.PI),Z);return Q.rotation.z=Math.PI/2,Q.rotation.y=Math.PI/2,Q.position.y=2,J.add(Q),y0(0.5,0.06,0.04,H0("#e8b64a",{metalness:1,roughness:0.25}),0,1.75,0.36,J),y0(0.92,0.12,0.72,H0("#eef3fb",{roughness:1}),0,2.42,0,J).scale.set(0.7,1,0.9),y0(0.42,0.28,0.03,H0("#fff6e4"),0,1.35,0.36,J),J}function Lq(){let J=new f0,Z=H0("#5a361f",{map:E8.plank,roughness:0.6});y0(2.4,0.12,1.1,Z,0,1,0,J);for(let[Y,K]of[[1,1],[1,-1],[-1,1],[-1,-1]])y0(0.1,1,0.1,Z,Y*1.1,0.5,K*0.45,J);y0(2.3,0.5,0.06,Z,0,0.7,-0.5,J);for(let Y=0;Y<8;Y++){let K=y0(0.4,0.03,0.28,H0(Y%3?"#fff6e4":"#f3d9b0"),-0.7+Y%3*0.06,1.08+Y*0.03,-0.1+Y%2*0.05,J);K.rotation.y=Y*0.37%0.6-0.3}Q8(0.08,0.1,0.16,10,H0("#1a2a5a",{roughness:0.2,metalness:0.3}),0.55,1.14,0.1,J);let Q=Q8(0.01,0.05,0.6,6,H0("#f7f2e6"),0.55,1.4,0.1,J);Q.rotation.z=-0.35,Q8(0.12,0.16,0.05,12,H0("#e8b64a",{metalness:1,roughness:0.3}),0.9,1.08,-0.25,J),Q8(0.02,0.02,0.45,6,H0("#e8b64a",{metalness:1,roughness:0.3}),0.9,1.3,-0.25,J);let $=new Z0(new k8(0.2,0.22,16,1,!0),H0("#2d7d46",{side:v8,emissive:"#ffcf7a",emissiveIntensity:0.5}));$.position.set(0.9,1.55,-0.25),J.add($),I8(0.07,H0("#fff2c4",{emissive:"#ffcf7a",emissiveIntensity:8}),0.9,1.47,-0.25,J,8),y0(0.7,0.08,0.7,Z,0,0.6,-1,J),y0(0.7,0.9,0.08,Z,0,1.05,-1.32,J);for(let[Y,K]of[[1,1],[1,-1],[-1,1],[-1,-1]])y0(0.06,0.6,0.06,Z,Y*0.3,0.3,-1+K*0.3,J);Q8(0.08,0.1,3.2,8,H0("#f2f2f2"),1.6,1.6,-0.6,J);for(let Y=0;Y<6;Y++){let K=Q8(0.105,0.105,0.2,8,H0("#c8102e"),1.6,0.3+Y*0.5,-0.6,J);K.rotation.y=Y}I8(0.16,H0("#e8b64a",{metalness:1,roughness:0.25}),1.6,3.3,-0.6,J,12);let W=y0(1.3,0.32,0.06,H0("#7a2a2a",{map:E8.plank}),2.1,2.7,-0.6,J);return W.rotation.y=0.2,J}function Cq(){let J=new f0,Z=H0("#8a8fa0",{map:E8.brick,roughness:0.9,side:v8}),Q=new Z0(new D8(1.4,1.5,1,28,1,!0),Z);Q.position.y=0.5,J.add(Q);let $=new Z0(new U8(1.45,0.16,8,32),H0("#eef3fb",{roughness:1}));$.rotation.x=Math.PI/2,$.position.y=1.02,J.add($);let W=new Z0(new $5(1.35,32),H0("#2e6fb0",{emissive:"#2a6dd8",emissiveIntensity:1.6,roughness:0.1,metalness:0.3}));W.rotation.x=-Math.PI/2,W.position.y=0.7,J.add(W);let Y=H0("#5a361f",{map:E8.plank});for(let X of[1,-1])y0(0.16,2.6,0.16,Y,X*1.3,1.3,0,J);y0(2.9,0.12,0.12,Y,0,2.3,0,J);let K=tZ({len:3.3,half:1.3,pitch:35*$7,eaveY:2.5,roofMat:H0("#7a2a2a",{map:E8.plank})});return J.add(K.group),Q8(0.25,0.2,0.35,12,H0("#6b4428",{map:E8.plank}),0.4,1.6,0,J),J}function Pq(){let J=new f0,Z=H0("#5a361f",{map:E8.plank});for(let Y of[1,-1])y0(0.22,3.6,0.22,Z,Y*1,1.8,0,J);y0(2.5,0.25,0.3,Z,0,3.6,0,J);let Q=[];for(let Y=0;Y<=12;Y++){let K=Y/12;Q.push(new i(0.12+Math.pow(K,2.2)*0.62+(K>0.92?0.06:0),0.9-K*0.9))}let $=new Z0(new H6(Q,32),H0("#e8b64a",{metalness:1,roughness:0.22,side:v8}));$.position.y=2.45,J.add($),I8(0.12,H0("#c9952e",{metalness:1,roughness:0.3}),0,2.4,0,J,10),y0(0.6,0.2,0.08,H0("#c8102e",{roughness:0.5}),0,3.35,0.15,J);let W=eZ(!1);return W.position.set(1.9,0,0.6),W.rotation.y=-0.6,W.scale.setScalar(1.25),J.add(W),{group:J,bell:$}}function eZ(J){let Z=new f0,Q=H0("#8a5a36",{roughness:0.9}),$=H0("#d9bf9a",{roughness:0.9}),W=new Z0(new _5(0.32,0.9,6,12),Q);W.rotation.z=Math.PI/2,W.position.y=1.1,Z.add(W);for(let[q,H]of[[0.45,0.18],[0.45,-0.18],[-0.45,0.18],[-0.45,-0.18]])Q8(0.06,0.05,0.85,8,Q,q,0.45,H,Z);let Y=Q8(0.14,0.18,0.6,10,Q,0.68,1.45,0,Z);Y.rotation.z=-0.6,I8(0.24,Q,0.92,1.75,0,Z,14),I8(0.15,$,1.12,1.7,0,Z,12).scale.set(1.3,0.9,0.9),I8(0.07,J?H0("#ff2a2a",{emissive:"#ff1a1a",emissiveIntensity:9}):H0("#222"),1.3,1.72,0,Z,10);let X=H0("#d9c7a6",{roughness:0.7});for(let q of[1,-1]){let H=Q8(0.03,0.04,0.55,6,X,0.85,2.15,q*0.14,Z);H.rotation.x=q*0.4;let G=Q8(0.025,0.03,0.3,6,X,0.95,2.3,q*0.24,Z);G.rotation.z=-0.8}return I8(0.09,$,-0.75,1.25,0,Z,8),Z}function Aq(){let J=new f0;y0(1.5,0.8,1.1,H0("#6b4428",{map:E8.plank}),0,0.4,0,J),y0(1.56,0.12,1.16,H0("#eef3fb",{roughness:1}),0,0.82,0,J);let Z=["#c8102e","#2559c9","#e8b64a","#2d7d46","#9b2fae"];for(let Q=0;Q<5;Q++){let $=-0.5+Q*0.25,W=Q8(0.09,0.09,1,10,H0(Z[Q],{roughness:0.4}),$,1.3,Q%2*0.2-0.1,J);W.rotation.z=(Q-2)*0.08;let Y=new Z0(new k8(0.11,0.25,10),H0("#f2f2f2"));Y.position.set($+(Q-2)*-0.07,1.92,Q%2*0.2-0.1),J.add(Y)}return J}function kq(){let J=new f0,Z=new Z0(new s0(0.85,20,16),H0("#8a1c24",{roughness:0.9}));Z.scale.set(1,1.15,1),Z.position.y=0.9,J.add(Z);let Q=Q8(0.25,0.45,0.4,14,H0("#8a1c24",{roughness:0.9}),0,1.95,0,J);Q.rotation.z=0.1;let $=new Z0(new U8(0.27,0.06,8,16),H0("#e8b64a",{metalness:0.8,roughness:0.3}));$.rotation.x=Math.PI/2,$.position.y=1.85,J.add($);let W=["#2d7d46","#2559c9","#e8b64a","#f2f2f2"];for(let Y=0;Y<4;Y++){let K=0.35+Y%2*0.15,X=y0(K,K,K,H0(W[Y],{roughness:0.5}),Math.cos(Y*1.7)*1.1,K/2,Math.sin(Y*1.7)*1.1,J);X.rotation.y=Y,y0(K+0.02,K+0.02,0.06,H0("#c8102e"),X.position.x,K/2,X.position.z,J).rotation.y=Y}return J}function Iq(){let J=new f0,Z=H0("#f2f6fc",{roughness:0.95}),Q=new Z0(new s0(1,20,12,0,Math.PI*2,0,Math.PI/2),Z);Q.scale.set(1.2,0.45,1),J.add(Q);for(let Y=0;Y<9;Y++){let K=Y<5?0:Y<8?1:2,X=Y/(K===0?5:3)*Math.PI*2,q=K===0?0.42:K===1?0.22:0;I8(0.2,Z,Math.cos(X)*q,0.5+K*0.3,Math.sin(X)*q,J,12)}let $=Q8(0.3,0.24,0.5,14,H0("#2559c9",{roughness:0.4,metalness:0.3}),1.1,0.25,0.3,J);$.rotation.z=0.15,Q8(0.06,0.08,2.2,8,H0("#5a361f"),-1,1.1,0,J);let W=new Z0(new $5(0.45,28),new w0({map:a8(128,128,(Y)=>{["#c8102e","#f6efe2","#c8102e","#ffd36b"].forEach((K,X)=>{Y.fillStyle=K,Y.beginPath(),Y.arc(64,64,62-X*16,0,Math.PI*2),Y.fill()})}),side:v8}));return W.position.set(-1,2.2,0.08),J.add(W),J}function wq(){let J=new f0,Z=H0("#eef3fb",{roughness:0.95});for(let $=0;$<3;$++)for(let W=0;W<4-$;W++){let Y=y0(0.55,0.4,0.45,Z,(W-(3-$)/2)*0.58,0.2+$*0.4,0,J);Y.rotation.y=W%2?0.05:-0.05}Q8(0.03,0.03,2.4,6,H0("#5a361f"),0.9,1.2,-0.1,J);let Q=new Z0(new Q5(0.6,0.38),H0("#c8102e",{side:v8}));Q.position.set(1.2,2.2,-0.1),J.add(Q);for(let $=0;$<5;$++)I8(0.16,Z,-0.6+$*0.3,0.16,0.45+$%2*0.12,J,10);return J}function Tq(){let J=new f0,Z=H0("#e8b64a",{metalness:1,roughness:0.25}),Q=new Z0(new U8(0.8,0.09,10,40),Z);Q.scale.set(0.75,1.2,1),Q.position.y=1.9,J.add(Q);let $=new Z0(new $5(0.8,40),new w0({color:"#cfe2ff",metalness:1,roughness:0.04}));$.scale.set(0.75,1.2,1),$.position.set(0,1.9,0.01),J.add($);for(let W of[1,-1]){let Y=y0(0.08,1,0.08,Z,W*0.45,0.5,-0.15,J);Y.rotation.x=0.2}return I8(0.12,Z,0,3,0,J,12),J}function Sq(J){let Z=new f0,Q=new W7(0.08),$=H0("#e8b64a",{metalness:1,roughness:0.25});Q8(5.3,5.5,0.5,40,H0("#8a8fa0",{map:E8.brick}),0,0.25,0,Z);let W=new f0;W.userData.dynamic=!0,Z.add(W),Q8(5,5,0.22,40,H0("#7a1e24",{map:E8.plank,roughness:0.5}),0,0.6,0,W),Q8(0.55,0.55,4,20,H0("#f1ead9",{roughness:0.4}),0,2.6,0,W);let Y=a8(512,64,(V,U,D)=>{for(let N=0;N<16;N++)V.fillStyle=N%2?"#f6efe2":"#c42036",V.fillRect(N*U/16,0,U/16,D)}),K=new Z0(new k8(5.8,2.4,32,1,!0),new w0({map:Y,side:v8,roughness:0.7}));K.position.y=5.75,W.add(K);let X=new Z0(new D8(5.8,5.8,0.6,40,1,!0),H0("#e8b64a",{metalness:0.8,roughness:0.35,side:v8}));X.position.y=4.55,W.add(X),I8(0.35,$,0,7.1,0,W,16);let q=[],H=["#f4efe6","#e9c6d8","#d8c9a8","#cfdcf0"];for(let V=0;V<10;V++){let U=V/10*b8,D=3.7;Q8(0.05,0.05,4,8,$,Math.cos(U)*3.7,2.6,Math.sin(U)*3.7,W);let N=new f0,R=H0(H[V%H.length],{roughness:0.45}),E=new Z0(new _5(0.28,0.8,6,12),R);E.rotation.z=Math.PI/2,N.add(E);let F=Q8(0.13,0.17,0.6,10,R,0.55,0.35,0,N);F.rotation.z=-0.5;let z=y0(0.5,0.25,0.24,R,0.85,0.62,0,N);z.rotation.z=-0.4,y0(0.4,0.08,0.3,H0("#c42036"),0,0.3,0,N);for(let[_,k]of[[0.35,0.12],[0.35,-0.12],[-0.35,0.12],[-0.35,-0.12]]){let P=Q8(0.05,0.04,0.6,6,R,_,-0.4,k,N);P.rotation.z=_>0?0.5:-0.5}let O=Q8(0.03,0.08,0.5,6,H0("#e8b64a",{metalness:0.6,roughness:0.4}),-0.6,0.1,0,N);O.rotation.z=0.9,N.position.set(Math.cos(U)*3.7,1.8,Math.sin(U)*3.7),N.rotation.y=-U-Math.PI,N.userData.phase=J()*b8,W.add(N),q.push(N)}for(let V=0;V<40;V++){let U=V/40*b8;Q.add(new I(Math.cos(U)*5.86,4.3,Math.sin(U)*5.86),V%2?"#ffd36b":"#fff1d6"),Q.add(new I(Math.cos(U)*5.86,4.8,Math.sin(U)*5.86),V%2?"#fff1d6":"#ff5a4f")}Q.build(W,5);let G=new d5("#ffcf8a",40,16,2);return G.position.y=3.5,Z.add(G),{group:Z,update(V){W.rotation.y=V*0.35;for(let U of q)U.position.y=1.8+Math.sin(V*2.2+U.userData.phase)*0.35;Q.update((U,D,N)=>D.copy(N).multiplyScalar((Math.floor(V*4)+U)%4<2?1:0.35))}}}function vq(){let J=new f0,Z=15,Q=12,$=H0("#d9dde8",{metalness:0.8,roughness:0.35});for(let U of[1.8,-1.8])for(let D of[1,-1]){let N=Math.hypot(6,15),R=y0(0.4,N,0.4,$,D*3,7.5,U,J);R.rotation.z=D*Math.atan2(6,15)}y0(8,0.4,0.4,$,0,2.5,1.8,J),y0(8,0.4,0.4,$,0,2.5,-1.8,J),y0(9,0.4,5,H0("#5d5f6e",{map:E8.brick}),0,0.2,0,J);let W=new f0;W.userData.dynamic=!0,W.position.y=15,J.add(W);let Y=Q8(0.5,0.5,4,16,$,0,0,0,W);Y.rotation.x=Math.PI/2;let K=new W7(0.1),X=16;for(let U of[1,-1]){let D=new Z0(new U8(12,0.14,8,120),$);D.position.z=U,W.add(D);let N=new Z0(new U8(7.4399999999999995,0.08,6,80),$);N.position.z=U,W.add(N);for(let R=0;R<X;R++){let E=R/X*b8,F=Q8(0.06,0.06,12,6,$,Math.cos(E)*12/2,Math.sin(E)*12/2,U,W);F.rotation.z=E-Math.PI/2;for(let z=1;z<=6;z++){let O=z/6.5*12;K.add(new I(Math.cos(E)*O,Math.sin(E)*O,U*1.08),"#ffffff")}}for(let R=0;R<96;R++){let E=R/96*b8;K.add(new I(Math.cos(E)*12,Math.sin(E)*12,U*1.12),"#ffffff")}}let q=[],H=["#c42036","#2559c9","#e8b64a","#2d7d46","#e86a92","#f2f2f2"];for(let U=0;U<X;U++){let D=U/X*b8,N=new f0;N.position.set(Math.cos(D)*12,Math.sin(D)*12,0);let R=new f0;R.position.y=-1,y0(1.4,1.1,1.3,H0(H[U%H.length],{roughness:0.4,metalness:0.2}),0,0,0,R),y0(1.2,0.5,1.32,H0("#ffe2a8",{emissive:"#ffbf5e",emissiveIntensity:1.6}),0,0.15,0,R);let E=new Z0(new D8(0.1,0.85,0.4,4),H0("#eef3fb",{roughness:1}));E.rotation.y=Math.PI/4,E.position.y=0.75,R.add(E),Q8(0.04,0.04,1.6,6,$,0,0.9,0,R),N.add(R),W.add(N),q.push(N)}K.build(W,4);let G=K.pos.map((U)=>Math.atan2(U.y,U.x)/b8+0.5),V=K.pos.map((U)=>Math.hypot(U.x,U.y)/12);return{group:J,update(U){W.rotation.z=U*0.06;for(let N of q)N.rotation.z=-W.rotation.z;let D=Math.floor(U/12)%2;K.update((N,R)=>{if(D===0)R.setHSL((G[N]+U*0.08)%1,0.9,0.6);else R.setHSL((V[N]*0.6-U*0.25+10)%1,0.85,0.6)})}}}function jq(J,Z,Q){let $=[BJ(2.4,3.2,1,Z,0.35).translate(0,2.6,0),BJ(1.85,2.8,2,Z,0.35).translate(0,4.3,0),BJ(1.25,2.4,3,Z,0.45).translate(0,5.8,0),Dq(new D8(0.22,0.32,1.4,8).translate(0,0.7,0),"#3b2616")];$[3].computeVertexNormals();let W=oZ($),Y=new w0({vertexColors:!0,flatShading:!0,roughness:0.85}),K=[...Q],X=0;while(K.length<J+Q.length&&X++<J*20){let G=Z()*b8,V=64+Math.pow(Z(),0.7)*190,U=Math.cos(G)*V,D=Math.sin(G)*V;if(Math.hypot(U-49.5,D+49.5)<18)continue;K.push({x:U,z:D,s:0.9+Z()*1.5})}let q=new q9(W,Y,K.length),H=new z8;return K.forEach((G,V)=>{H.position.set(G.x,c5(G.x,G.z)-0.2,G.z),H.rotation.set((Z()-0.5)*0.06,Z()*b8,(Z()-0.5)*0.06),H.scale.set(G.s*(0.9+Z()*0.2),G.s*(0.85+Z()*0.35),G.s*(0.9+Z()*0.2)),H.updateMatrix(),q.setMatrixAt(V,H.matrix)}),q.castShadow=!0,q.receiveShadow=!0,q.computeBoundingSphere(),q}function yq(J){let Z=new f0,Q=new w0({color:"#c7d3ea",flatShading:!0,roughness:1,fog:!0});for(let $=0;$<26;$++){let W=$/26*b8+J()*0.2,Y=380+J()*120,K=70+J()*110,X=new k8(60+J()*70,K,7,3),q=X.attributes.position;for(let G=0;G<q.count;G++)if(q.getY(G)<K/2-0.1)q.setXYZ(G,q.getX(G)*(0.85+rZ(q.getX(G),q.getY(G),$)*0.4),q.getY(G),q.getZ(G)*(0.85+rZ(q.getZ(G),$,q.getY(G))*0.4));X.computeVertexNormals();let H=new Z0(X,Q);H.position.set(Math.cos(W)*Y,K/2-12,Math.sin(W)*Y),Z.add(H)}return Z}function fq(J){J.updateMatrixWorld(!0);let Z=new Map,Q=[];J.traverse((W)=>{if(!W.isMesh||W.isInstancedMesh||Array.isArray(W.material))return;for(let q=W;q;q=q.parent)if(q.userData.dynamic)return;let Y=W.geometry.index?W.geometry.toNonIndexed():W.geometry.clone();Y.applyMatrix4(W.matrixWorld);let K=["position","normal","uv"];if(W.material.vertexColors)K.push("color");for(let q of Object.keys(Y.attributes))if(!K.includes(q))Y.deleteAttribute(q);if(!Y.attributes.uv)Y.setAttribute("uv",new n0(new Float32Array(Y.attributes.position.count*2),2));if(!Y.attributes.normal)Y.computeVertexNormals();Y.clearGroups();let X=W.material.uuid;if(!Z.has(X))Z.set(X,{mat:W.material,list:[],shadow:W.castShadow!==!1});Z.get(X).list.push(Y),Q.push(W)});let $=new f0;for(let{mat:W,list:Y}of Z.values()){let K=oZ(Y,!1);if(!K)continue;let X=new Z0(K,W);X.castShadow=!W.emissiveIntensity||W.emissiveIntensity<1,X.receiveShadow=!0,$.add(X)}return Q.forEach((W)=>W.removeFromParent()),$}function jW(J,{lowQuality:Z}){Gq();let Q=n5(2025),$={value:0},W=[],Y=[],K=[],X=[],q=Uq();J.add(q.mesh),J.add(Vq($)),J.add(Fq()),J.add(yq(Q));let H=new I(-0.42,0.5,-0.76).normalize(),G=new Z0(new s0(26,32,16),new h8({color:new _0(2.4,2.35,2.1),fog:!1}));G.position.copy(H).multiplyScalar(820),J.add(G);let V=new H9(new A6({map:T6(),color:new _0(0.5,0.55,0.8),blending:m5,depthWrite:!1,fog:!1,transparent:!0}));V.position.copy(G.position),V.scale.setScalar(260),J.add(V),J.add(new hZ("#5468b8","#1a1c34",1.1));let U=new pZ("#b4c6ff",1.4);U.position.copy(H).multiplyScalar(90),U.castShadow=!0,U.shadow.mapSize.setScalar(Z?1024:4096);let D=U.shadow.camera;D.left=D.bottom=-62,D.right=D.top=62,D.near=10,D.far=220,U.shadow.bias=-0.0004,U.shadow.normalBias=0.04,J.add(U);let N=new f0;J.add(N);let R=new W7(0.085),E=new W7(0.1),F=[],z=Eq(E);N.add(z.group),W.push({x:0,z:0,r:5.2});let O=[],_=[];for(let o=0;o<12;o++){let W0=15+o*30,s=G6(W0,15),U0=zq();U0.position.copy(s),N.add(U0),W.push({x:s.x,z:s.z,r:0.35}),O.push(new I(s.x,3.75,s.z))}for(let o=0;o<12;o++){let W0=O[o],s=O[(o+1)%12],U0=16,q0=null;for(let Q0=0;Q0<=16;Q0++){let T=Q0/16,B0=W0.clone().lerp(s,T);if(B0.y-=Math.sin(T*Math.PI)*1.1,Q0>0&&Q0<16)R.add(B0.clone().setY(B0.y-0.1),U6[(o+Q0)%U6.length]);if(q0)_.push(q0,B0);q0=B0}let S0=new I(0,z.top-1.5,0),r=W0;for(let Q0=1;Q0<26;Q0++){let T=Q0/26,B0=S0.clone().lerp(r,T);if(B0.y-=Math.sin(T*Math.PI)*2.2,Math.hypot(B0.x,B0.z)>7.5&&Q0%2===0)R.add(B0,o%2?"#fff1d6":"#ffd36b")}}let k=new IZ(new q8().setFromPoints(_),new HJ({color:"#15161d"}));J.add(k);let P=[];for(let o=0;o<4;o++)for(let W0 of[22.5,45,67.5])P.push(o*90+W0);let L=Z?4:12;P.forEach((o,W0)=>{let[s,U0]=Nq[W0],q0=Rq(s,U0,Q),S0=G6(o,25);if(q0.group.position.copy(S0),q0.group.lookAt(0,0,0),N.add(q0.group),q0.group.updateMatrixWorld(!0),q0.bulbs.forEach((r)=>R.add(q0.group.localToWorld(r.p.clone()),r.c)),q0.icicles.forEach((r)=>F.push({p:q0.group.localToWorld(r.p.clone()),s:r.s})),W0%(12/L)===0){let r=new d5("#ffb867",14,10,2);r.position.copy(q0.group.localToWorld(q0.lamp.clone())),J.add(r)}W.push({x:S0.x,z:S0.z,r:2.7})});let S=[];for(let o=0;o<16;o++){let W0=11.25+o*22.5,s=(U0)=>Math.abs((W0-U0+540)%360-180)<13;if(s(0)||s(90)||s(180)||s(270)||s(135))continue;S.push({a:W0,r:41})}for(let o=0;o<18;o++){let W0=10+o*20;if(((U0,q0)=>Math.abs((W0-U0+540)%360-180)<q0)(315,24))continue;S.push({a:W0,r:54+Q()*3})}S.forEach((o,W0)=>{let s=Mq(Q,W0),U0=G6(o.a,o.r);U0.y=c5(U0.x,U0.z),s.group.position.copy(U0),s.group.lookAt(0,U0.y,0),s.group.rotateY((Q()-0.5)*0.3),N.add(s.group),s.group.updateMatrixWorld(!0),s.bulbs.forEach((q0)=>R.add(s.group.localToWorld(q0.p.clone()),q0.c)),s.icicles.forEach((q0)=>F.push({p:s.group.localToWorld(q0.p.clone()),s:q0.s})),W.push({x:U0.x,z:U0.z,r:Math.max(s.w,s.d)/2+0.6})});let B=Sq(Q),C=G6(135,37);B.group.position.copy(C),N.add(B.group),W.push({x:C.x,z:C.z,r:5.6}),X.push(B.update);let j=vq(),x=G6(315,70);x.y=c5(x.x,x.z),j.group.position.copy(x),j.group.lookAt(0,x.y,0),N.add(j.group),W.push({x:x.x,z:x.z,r:5}),X.push(j.update);for(let[o,W0]of[[160,11],[300,32],[40,33],[205,47]]){let s=Bq(Q),U0=G6(o,W0);U0.y=c5(U0.x,U0.z),s.position.copy(U0),s.lookAt(0,U0.y,0),N.add(s),W.push({x:U0.x,z:U0.z,r:1.1})}let g=[];for(let o=0;o<24;o++){let W0=o*15+7.5,s=(q0,S0)=>Math.abs((W0-q0+540)%360-180)<S0;if(s(0,9)||s(90,9)||s(180,9)||s(270,9)||s(135,14))continue;let U0=G6(W0,32+Q()*2);g.push({x:U0.x,z:U0.z,s:0.55+Q()*0.3}),W.push({x:U0.x,z:U0.z,r:1})}J.add(jq(Z?380:900,Q,g));let m=new q9(new k8(0.045,1,6).rotateX(Math.PI).translate(0,-0.5,0),new w0({color:"#dff3ff",roughness:0.08,metalness:0.1,transparent:!0,opacity:0.85,emissive:"#7fb6ff",emissiveIntensity:0.15}),F.length),a=new z8;F.forEach((o,W0)=>{a.position.copy(o.p),a.scale.set(1,o.s,1),a.updateMatrix(),m.setMatrixAt(W0,a.matrix)}),m.computeBoundingSphere(),J.add(m);let d=(o,W0,s,U0,q0,S0=3.2,r=3.2)=>{let Q0=G6(U0,q0);s.position.copy(Q0),s.lookAt(0,0,0),N.add(s);let T=Z7(W0);return T.position.set(Q0.x,r,Q0.z),T.userData.baseY=r,J.add(T),K.push(T),Y.push({id:o,label:W0,pos:Q0,radius:S0,sprite:T}),Q0},t=d("letter","✉️ 산타에게 편지",Lq(),0,19.5,4,3.8);W.push({x:t.x,z:t.z,r:1.4}),t=d("card","\uD83D\uDC8C 크리스마스 카드",_q(),90,19.5,3.8,3.4),W.push({x:t.x,z:t.z,r:0.7}),t=d("wish","\uD83C\uDFEE 소원 등 날리기",Cq(),180,19.5,4.2,4.2),W.push({x:t.x,z:t.z,r:1.7});let n=Pq();t=d("sleigh","\uD83D\uDEF7 산타 썰매 부르기",n.group,270,19.5,4,4.6),W.push({x:t.x,z:t.z,r:1.3}),t=d("fireworks","\uD83C\uDF86 불꽃놀이",Aq(),45,10,3.4,2.9),W.push({x:t.x,z:t.z,r:0.9}),t=d("mirror","\uD83E\uDDDD 요정 꾸미기",Tq(),225,10,3.2,3.7),W.push({x:t.x,z:t.z,r:0.6}),t=d("gifts","\uD83C\uDF81 미니게임: 선물 받기",kq(),315,10,3.4,3.4),W.push({x:t.x,z:t.z,r:1.1}),t=d("snowball","☃️ 미니게임: 눈덩이 과녁",Iq(),135,10,3.4,3.4),W.push({x:t.x,z:t.z,r:1.2}),t=d("duel","⚔️ 미니게임: 눈싸움 결투",wq(),270,8.6,3.2,3.4),W.push({x:t.x,z:t.z,r:0.9});{let o=Z7("\uD83C\uDF84 트리 불빛 바꾸기");o.position.set(0,4.2,7.3),o.userData.baseY=4.2,J.add(o),K.push(o),Y.push({id:"tree",label:"\uD83C\uDF84 트리 불빛 바꾸기",pos:new I(0,0,0),radius:9,sprite:o,ring:5.2})}R.build(J,5),E.build(z.group,5),N.add(fq(N));let D0=0,N0=0,x0=E.pos.map((o)=>o.y/z.top),a0=E.pos.map((o)=>Math.atan2(o.z,o.x)/b8+0.5),e=[(o,W0,s,U0,q0)=>W0.copy(s).multiplyScalar(0.55+0.45*Math.sin(q0*2.2+U0)),(o,W0,s,U0,q0)=>W0.setRGB(1,0.78,0.45).multiplyScalar(0.25+0.75*Math.max(0,Math.sin(x0[o]*18-q0*4))**2),(o,W0,s,U0,q0)=>W0.setHSL((x0[o]*0.8+q0*0.15)%1,0.95,0.55),(o,W0,s,U0,q0)=>W0.set((o+Math.floor(q0*2))%2?"#ff2a3a":"#2aff7a").multiplyScalar(0.8),(o,W0,s,U0,q0)=>W0.setRGB(0.75,0.85,1).multiplyScalar(Math.sin(q0*5+U0*3)>0.92?2:0.25+0.2*Math.sin(a0[o]*b8*3+q0))];function F0(o,W0,s){q.uniforms.uTime.value=o,$.value=o,z.star.rotation.y=o*0.6;let U0=e[D0];E.update((q0,S0,r,Q0)=>U0(q0,S0,r,Q0,o)),R.update((q0,S0,r,Q0)=>S0.copy(r).multiplyScalar(0.62+0.38*Math.sin(o*1.6+Q0)));for(let q0 of X)q0(o);for(let q0 of K)q0.position.y=q0.userData.baseY+Math.sin(o*2+q0.position.x)*0.08;if(N0>0)N0=Math.max(0,N0-W0*0.5),n.bell.rotation.z=Math.sin(o*9)*0.35*N0;if(s){let q0=U.target.position;q0.set(s.position.x*0.5,0,s.position.z*0.5),q0.x=Math.max(-40,Math.min(40,q0.x)),q0.z=Math.max(-40,Math.min(40,q0.z)),U.position.copy(q0).addScaledVector(H,90),U.target.updateMatrixWorld()}}return{update:F0,colliders:W,hotspots:Y,moonDir:H,treeTop:z.top,cycleTree(){return D0=(D0+1)%e.length,D0},ringBell(){N0=1},setShadowQuality(o){U.shadow.mapSize.setScalar(o?1024:4096),U.shadow.map?.dispose(),U.shadow.map=null}}}function yW(J){let $=new q8,W=new Float32Array(J*4);for(let q=0;q<J*4;q++)W[q]=Math.random();$.setAttribute("position",new B8(new Float32Array(J*3),3)),$.setAttribute("seed",new B8(W,4));let Y={uTime:{value:0},uCenter:{value:new I},uMap:{value:T6()},uScale:{value:1},uWind:{value:1}},K=new P8({uniforms:Y,transparent:!0,depthWrite:!1,blending:m5,vertexShader:`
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
      }`}),X=new o9($,K);return X.frustumCulled=!1,{points:X,update(q,H,G){Y.uTime.value=q,Y.uCenter.value.copy(H),Y.uScale.value=G}}}var F6=[{name:"숲속 초록",body:"#2d8a4e",hat:"#c8102e",legs:"#f2f2f2"},{name:"산타 빨강",body:"#c8102e",hat:"#2d8a4e",legs:"#f2f2f2"},{name:"눈꽃 파랑",body:"#2f6fd0",hat:"#f2f2f2",legs:"#1b2b55"},{name:"라벤더",body:"#8e5bd6",hat:"#ffd36b",legs:"#f2f2f2"},{name:"진저 브라운",body:"#a0612d",hat:"#c8102e",legs:"#f6e3c4"},{name:"핑크 캔디",body:"#e86a92",hat:"#f2f2f2",legs:"#c8102e"},{name:"골드",body:"#d9a433",hat:"#7a1e24",legs:"#f2f2f2"},{name:"한밤 네이비",body:"#1d2a55",hat:"#ffd36b",legs:"#c8102e"}],o5=["#ffd9c0","#f1c19a","#d79b6e","#a56a43","#7a4a2a"],s5=(J,Z={})=>new w0({color:J,roughness:0.6,...Z});function _J(J=F6[0],Z=o5[0]){let Q=new f0,$=new f0;Q.add($);let W={body:s5(J.body,{roughness:0.75}),hat:s5(J.hat,{roughness:0.8}),legs:s5(J.legs,{roughness:0.7}),skin:s5(Z,{roughness:0.55}),white:s5("#f7f7f2",{roughness:0.95}),dark:s5("#1a1414",{roughness:0.4}),gold:s5("#e8b64a",{metalness:1,roughness:0.3}),cheek:s5("#ff8f9a",{roughness:0.6,transparent:!0,opacity:0.55}),shoe:s5("#5b2f1a",{roughness:0.5})},Y=(F,z,O,_,k,P=$)=>{let L=new Z0(F,z);return L.position.set(O,_,k),L.castShadow=!0,P.add(L),L},K=[];for(let F of[1,-1]){let z=new f0;z.position.set(F*0.13,0.62,0),$.add(z),Y(new _5(0.1,0.32,4,10),W.legs,0,-0.26,0,z);let O=Y(new _5(0.09,0.16,4,10),W.shoe,0,-0.5,0.06,z);O.rotation.x=Math.PI/2;let _=Y(new k8(0.06,0.18,8),W.shoe,0,-0.44,0.25,z);_.rotation.x=-0.6,K.push(z)}let X=Y(new H6([new i(0,0),new i(0.4,0),new i(0.36,0.2),new i(0.3,0.45),new i(0.26,0.62),new i(0.12,0.7),new i(0,0.7)],20),W.body,0,0.6,0);for(let F=0;F<10;F++){let z=F/10*Math.PI*2,O=Y(new k8(0.09,0.16,4),W.body,Math.sin(z)*0.36,0.56,Math.cos(z)*0.36);O.rotation.x=Math.PI}Y(new D8(0.33,0.33,0.08,20),W.dark,0,0.83,0),Y(new A8(0.14,0.11,0.04),W.gold,0,0.83,0.33);for(let F=0;F<3;F++)Y(new s0(0.03,8,6),W.gold,0,0.98+F*0.1,0.27-F*0.03);let q=Y(new U8(0.15,0.06,8,16),W.white,0,1.28,0);q.rotation.x=Math.PI/2;let H=[];for(let F of[1,-1]){let z=new f0;z.position.set(F*0.3,1.18,0),$.add(z);let O=Y(new _5(0.075,0.3,4,10),W.body,F*0.04,-0.2,0,z);O.rotation.z=F*0.15,Y(new s0(0.08,12,10),W.skin,F*0.07,-0.44,0,z),Y(new U8(0.07,0.03,6,12),W.white,F*0.065,-0.37,0,z).rotation.x=Math.PI/2,H.push(z)}let G=new f0;G.position.y=1.62,$.add(G),Y(new s0(0.32,24,18),W.skin,0,0,0,G);for(let F of[1,-1]){Y(new s0(0.045,10,8),W.dark,F*0.11,0.03,0.28,G),Y(new s0(0.015,6,4),W.white,F*0.1+0.012,0.05,0.32,G);let z=Y(new s0(0.06,10,8),W.cheek,F*0.19,-0.07,0.24,G);z.scale.set(1,0.6,0.4),z.castShadow=!1;let O=Y(new k8(0.08,0.32,10),W.skin,F*0.34,0.06,-0.02,G);O.rotation.z=F*-1.25,O.rotation.x=-0.25}Y(new s0(0.05,10,8),W.skin,0,-0.03,0.31,G);let V=Y(new U8(0.07,0.014,6,16,Math.PI),W.dark,0,-0.1,0.285,G);V.rotation.z=Math.PI;let U=new f0;U.position.y=0.18,G.add(U);let D=Y(new U8(0.3,0.07,10,24),W.white,0,0,0,U);D.rotation.x=Math.PI/2;let N=new f0;U.add(N),Y(new k8(0.3,0.75,20,3),W.hat,0,0.37,0,N);let R=Y(new s0(0.09,12,10),W.white,0,0.76,0,N);N.rotation.x=-0.35;let E=Y(new s0(0.05,10,8),W.gold,0,0.82,0,N);return E.visible=!1,Q.userData={body:$,legs:K,arms:H,head:G,hat:U,hatTip:N,pom:R,mats:W,phase:Math.random()*10},Q}function fW(J,Z,Q){let $=J.userData.mats;if($.body.color.set(Z.body),$.hat.color.set(Z.hat),$.legs.color.set(Z.legs),Q)$.skin.color.set(Q)}function S6(J,Z,Q,$=!1,W=0){let Y=J.userData;Y.phase+=Z*(4+Q*8)*(Q>0.02?1:0.3);let K=Y.phase,X=Math.sin(K)*0.7*Q;if($)Y.legs[0].rotation.x=-0.5,Y.legs[1].rotation.x=0.3,Y.arms[0].rotation.z=2.4,Y.arms[1].rotation.z=-2.4;else Y.legs[0].rotation.x=X,Y.legs[1].rotation.x=-X,Y.arms[0].rotation.x=-X*0.8,Y.arms[1].rotation.x=X*0.8,Y.arms[0].rotation.z=0.08,Y.arms[1].rotation.z=W>0?-2.6+Math.sin(K*3)*0.35:-0.08;Y.body.position.y=$?0:Math.abs(Math.sin(K))*0.07*Q+Math.sin(K*0.5)*0.01,Y.body.rotation.z=Math.sin(K)*0.04*Q,Y.head.rotation.y=Math.sin(K*0.21)*0.15*(1-Q),Y.hatTip.rotation.z=Math.sin(K)*0.18*Q+Math.sin(K*0.3)*0.05,Y.hatTip.rotation.x=-0.35-Q*0.25,Y.extra?.(Z,K,Q)}var JQ=(J,Z)=>new w0({color:J,emissive:J,emissiveIntensity:Z,roughness:0.3});function c0(J,Z,Q,$=0,W=0,Y=0){let K=new Z0(J,Z);return K.position.set($,W,Y),K.castShadow=!0,Q.add(K),K}function ZQ(J,Z,Q){let $=new s0(J,24,18,Math.PI/2+Z,Math.PI*2-Z*2,0,Math.PI*0.62),W=Q.clone();return W.side=v8,new Z0($,W)}var Y7={rudolph:{outfit:{body:"#7a4a2a",hat:"#7a4a2a",legs:"#5a3520"},dress(J){let Z=J.userData,Q=new w0({color:"#7a4a2a",roughness:0.95}),$=new w0({color:"#f3e2c4",roughness:0.95}),W=new w0({color:"#d9c09a",roughness:0.7});Z.hat.visible=!1;let Y=ZQ(0.37,1.05,Q);Y.position.set(0,0.03,-0.02),Y.castShadow=!0,Z.head.add(Y);for(let H of[1,-1]){let G=new f0;G.position.set(H*0.17,0.3,-0.04),G.rotation.z=H*-0.45,Z.head.add(G),c0(new D8(0.03,0.045,0.5,8),W,G,0,0.25,0);for(let[U,D,N]of[[0.18,0.22,0.9],[0.34,0.18,0.8],[0.42,0.16,-0.7]]){let R=c0(new D8(0.02,0.028,D,6),W,G,H*Math.sin(N)*D*0.5,U+Math.cos(Math.abs(N))*D*0.5,0);R.rotation.z=-H*N}let V=c0(new s0(0.08,10,8),Q,Z.head,H*0.3,0.2,-0.05);V.scale.set(0.5,1.2,0.35),V.rotation.z=H*-0.8}c0(new s0(0.075,14,12),JQ("#ff2a2a",7),Z.head,0,-0.03,0.33),c0(new s0(0.2,16,12),$,Z.body,0,1,0.24).scale.set(1,1.3,0.35),c0(new s0(0.09,10,8),$,Z.body,0,0.72,-0.36);let X=c0(new U8(0.17,0.035,8,20),new w0({color:"#c8102e",roughness:0.5}),Z.body,0,1.27,0);X.rotation.x=Math.PI/2;let q=c0(new s0(0.065,14,10),new w0({color:"#f2c14e",metalness:1,roughness:0.25}),Z.body,0,1.19,0.18);Z.extra=(H,G,V)=>{q.position.x=Math.sin(G*2)*0.02*(0.3+V)}}},snowqueen:{outfit:{body:"#bfe3ff",hat:"#ffffff",legs:"#8fc1ff"},dress(J){let Z=J.userData,Q=new w0({color:"#eef3ff",roughness:0.55}),$=JQ("#9fdcff",2.2),W=new w0({color:"#e6ecf5",metalness:1,roughness:0.18});Z.hat.visible=!1;let Y=ZQ(0.345,0.85,Q);Y.position.set(0,0.03,-0.01),Z.head.add(Y),c0(new _5(0.2,0.55,6,14),Q,Z.head,0,-0.38,-0.16).scale.set(1.25,1,0.6);let X=new f0;X.position.set(0,0.24,-0.02),X.rotation.x=-0.15,Z.head.add(X);let q=c0(new U8(0.2,0.022,8,28),W,X);q.rotation.x=Math.PI/2;for(let z=0;z<7;z++){let O=z/7*Math.PI*2,_=z===0?0.32:0.14+z%2*0.08;c0(new k8(0.035,_,6),$,X,Math.sin(O)*0.2,_/2,Math.cos(O)*0.2).rotation.set(Math.cos(O)*0.25,0,-Math.sin(O)*0.25)}let H=new H6([new i(0.27,0),new i(0.33,-0.15),new i(0.45,-0.45),new i(0.58,-0.75),new i(0.62,-0.8),new i(0,-0.8)],28),G=new w0({color:"#cbe9ff",roughness:0.35,metalness:0.15,emissive:"#5fb6ff",emissiveIntensity:0.18});c0(H,G,Z.body,0,0.85,0);let V=new w0({color:"#a8d8ff",transparent:!0,opacity:0.55,side:v8,roughness:0.2,emissive:"#5fb6ff",emissiveIntensity:0.3}),U=new Z0(new D8(0.3,0.7,1.25,20,1,!0,Math.PI*0.62,Math.PI*0.76),V);U.position.set(0,0.68,-0.04),Z.body.add(U);let D=new f0;D.position.set(0.07,-0.44,0.02),D.rotation.x=-1.1,Z.arms[0].add(D),c0(new D8(0.015,0.02,0.6,8),W,D,0,0.25,0);let N=c0(new r9(0.08),JQ("#e8f6ff",6),D,0,0.58,0),R=new f0;R.position.y=1.2,J.add(R);let E=[];for(let z=0;z<6;z++){let O=c0(new r9(0.045),$,R);O.userData.a=z/6*Math.PI*2,E.push(O)}let F=0;Z.extra=(z)=>{F+=z,N.rotation.y+=z*3,N.scale.setScalar(1+Math.sin(F*6)*0.2);for(let O of E){let _=O.userData.a+F*1.2;O.position.set(Math.cos(_)*0.75,Math.sin(F*2+O.userData.a*2)*0.35,Math.sin(_)*0.75),O.rotation.y+=z*4}}}}};Y7.poop={outfit:{body:"#7a4a24",hat:"#7a4a24",legs:"#5a3418"},dress(J){let Z=J.userData,Q=new w0({color:"#7a4a24",roughness:0.3,metalness:0.05}),$=new w0({color:"#111111",roughness:0.5});Z.hat.visible=!1;let W=new f0;W.position.y=0.2,Z.head.add(W),[[0.3,0.13,0],[0.22,0.11,0.17],[0.13,0.09,0.31]].forEach(([N,R,E])=>{let F=c0(new U8(N,R,12,28),Q,W,0,E,0);F.rotation.x=Math.PI/2});let Y=c0(new k8(0.09,0.22,12),Q,W,0.03,0.47,0);Y.rotation.z=-0.5;let K=c0(new U8(0.34,0.13,12,28),Q,Z.body,0,0.72,0);K.rotation.x=Math.PI/2;let X=new f0;X.position.set(0.07,-0.5,0.06),Z.arms[0].add(X),c0(new D8(0.09,0.09,0.16,16),new w0({color:"#fafafa",roughness:0.9}),X);let q=c0(new Q5(0.14,0.35),new w0({color:"#fafafa",roughness:0.9,side:v8}),X,0.09,-0.17,0);q.rotation.y=Math.PI/2;let H=new w0({color:"#9be36a",emissive:"#7bd04a",emissiveIntensity:0.9,transparent:!0,opacity:0.6}),G=[];for(let N=0;N<3;N++){let R=[];for(let F=0;F<=12;F++)R.push(new I(Math.sin(F*0.9)*0.08,F*0.05,0));let E=new Z0(new U9(new G9(R),24,0.018,6),H);E.position.set((N-1)*0.22,2.55,-0.05),E.userData.phase=N*2.1,J.add(E),G.push(E)}let V=[],U=new h8({color:"#dfe8ff",transparent:!0,opacity:0.7,side:v8});for(let N=0;N<4;N++){let R=new f0;c0(new s0(0.035,8,6),$,R);for(let E of[1,-1]){let F=new Z0(new Q5(0.06,0.035),U);F.position.set(E*0.04,0.02,0),F.userData.side=E,R.add(F)}R.userData={a:N/4*Math.PI*2,r:0.45+N*0.08,h:1.9+N*0.15,sp:2+N*0.7},J.add(R),V.push(R)}let D=0;Z.extra=(N)=>{D+=N;for(let R of G){let E=(D*0.5+R.userData.phase)%1;R.position.y=2.45+E*0.5,R.material.opacity=0.6*Math.sin(E*Math.PI),R.rotation.y=Math.sin(D+R.userData.phase)*0.6}for(let R of V){let E=R.userData,F=E.a+D*E.sp;R.position.set(Math.cos(F)*E.r+Math.sin(D*7+E.a)*0.05,E.h+Math.sin(D*5+E.a)*0.12,Math.sin(F)*E.r),R.rotation.y=-F;for(let z of R.children)if(z.userData.side)z.rotation.y=z.userData.side*Math.sin(D*60)*0.8}}}};Y7.santa={outfit:{body:"#c8102e",hat:"#c8102e",legs:"#c8102e"},dress(J){let Z=J.userData,Q=new w0({color:"#c8102e",roughness:0.7}),$=new w0({color:"#f7f7f2",roughness:1}),W=new w0({color:"#141414",roughness:0.35}),Y=new w0({color:"#f2c14e",metalness:1,roughness:0.25});c0(new s0(0.27,18,14),$,Z.head,0,-0.2,0.15).scale.set(1.1,1.05,0.7);for(let D of[1,-1]){let N=c0(new _5(0.045,0.12,4,8),$,Z.head,D*0.08,-0.08,0.3);N.rotation.z=D*1.2}for(let D of[1,-1])c0(new U8(0.065,0.012,6,18),Y,Z.head,D*0.11,0.03,0.31);c0(new D8(0.008,0.008,0.08,6),Y,Z.head,0,0.04,0.32).rotation.z=Math.PI/2,c0(new s0(0.36,20,16),Q,Z.body,0,0.98,0.08);let X=c0(new U8(0.36,0.06,8,28),W,Z.body,0,0.86,0.05);X.rotation.x=Math.PI/2;let q=c0(new A8(0.2,0.15,0.04),Y,Z.body,0,0.86,0.42);c0(new A8(0.12,0.08,0.05),W,q,0,0,0.005);let H=c0(new U8(0.4,0.07,8,28),$,Z.body,0,0.6,0);H.rotation.x=Math.PI/2;for(let D=0;D<2;D++)c0(new s0(0.04,8,6),$,Z.body,0,1.12+D*0.13,0.4-D*0.05);let G=c0(new s0(0.38,16,12),new w0({color:"#8b5a2b",roughness:1}),Z.body,0,1.05,-0.48);G.scale.set(1,1.15,0.8),["#2d7d46","#2559c9","#f2c14e"].forEach((D,N)=>{c0(new A8(0.16,0.16,0.16),new w0({color:D,roughness:0.5}),Z.body,(N-1)*0.14,1.5,-0.5).rotation.set(0.3*N,N,0.2)});let U=0;Z.extra=(D,N,R)=>{U+=D,G.rotation.z=Math.sin(N)*0.08*R}}};Y7.ginger={outfit:{body:"#b5713a",hat:"#b5713a",legs:"#b5713a"},dress(J){let Z=J.userData;Z.hat.visible=!1,Z.mats.skin.color.set("#c47f45"),Z.mats.cheek.color.set("#ff5a6e");let Q=new w0({color:"#ffffff",roughness:0.4}),$=(q,H,G,V,U,D)=>{let N=[];for(let R=0;R<=G;R++)N.push(new I(-q/2+R/G*q,R%2?H:-H,0));return c0(new U9(new G9(N),G*8,0.018,6),Q,D,0,V,U)};$(0.32,0.025,8,0.2,0.25,Z.head).rotation.x=-0.6;let W=c0(new U8(0.06,0.02,6,16,Math.PI*1.6),Q,Z.head,0,0.33,0);W.rotation.x=Math.PI/2,$(0.5,0.03,10,0.68,0.33,Z.body),$(0.34,0.025,8,1.2,0.2,Z.body),["#e8203a","#2fbf5a","#e8203a"].forEach((q,H)=>{let G=c0(new s0(0.055,12,8,0,Math.PI*2,0,Math.PI/2),new w0({color:q,roughness:0.15,metalness:0.1}),Z.body,0,0.95+H*0.12,0.31-H*0.03);G.rotation.x=Math.PI/2});for(let q of[1,-1]){let H=c0(new k8(0.06,0.12,4),new w0({color:"#e8203a",roughness:0.5}),Z.body,q*0.06,1.28,0.16);H.rotation.z=q*Math.PI/2}for(let q of Z.arms)$(0.16,0.015,6,-0.32,0.08,q);for(let q of Z.legs)$(0.18,0.015,6,-0.38,0.11,q);let Y=xq(),K=new G9([new I(0,-0.25,0),new I(0,0.25,0),new I(0,0.42,0),new I(0.06,0.52,0),new I(0.15,0.52,0),new I(0.2,0.42,0)]),X=new f0;X.position.set(0.07,-0.44,0.04),X.rotation.x=-0.4,Z.arms[0].add(X),c0(new U9(K,40,0.035,10),new w0({map:Y,roughness:0.25}),X)}};Y7.berry={outfit:{body:"#e8323f",hat:"#e8323f",legs:"#fff4f4"},dress(J){let Z=J.userData,Q=new w0({color:"#e8323f",roughness:0.45}),$=new w0({color:"#ffe066",roughness:0.4}),W=new w0({color:"#3cb55a",roughness:0.6,side:v8}),Y=new s0(0.018,6,4);Z.hat.visible=!1;let K=ZQ(0.37,1,Q);K.position.set(0,0.03,-0.02),K.castShadow=!0,Z.head.add(K);for(let E=0;E<26;E++){let F=0.25+E%5*0.2,z=E*2.4,O=Math.sin(F)*Math.sin(z),_=Math.sin(F)*Math.cos(z),k=Math.cos(F);if(_>0.35&&k<0.75)continue;let P=c0(Y,$,Z.head,O*0.375,k*0.375+0.03,_*0.375-0.02);P.scale.set(1,1.6,1),P.lookAt(O*2,k*2,_*2)}let X=new f0;X.position.set(0,0.38,-0.03),Z.head.add(X);for(let E=0;E<6;E++){let F=E/6*Math.PI*2,z=c0(new s0(0.11,10,6),W,X,Math.sin(F)*0.1,0,Math.cos(F)*0.1);z.scale.set(0.45,0.12,1),z.rotation.y=F,z.rotation.x=0.35}let q=c0(new D8(0.018,0.025,0.14,6),W,X,0,0.07,0);q.rotation.z=0.3;for(let E=0;E<22;E++){let F=0.08+E%6*0.085,z=0.4-F*0.27+0.01,O=E*2.2;c0(Y,$,Z.body,Math.sin(O)*z,0.6+F,Math.cos(O)*z).scale.set(1,1.6,1)}for(let E=0;E<8;E++){let F=E/8*Math.PI*2,z=c0(new s0(0.09,10,6),W,Z.body,Math.sin(F)*0.17,1.27,Math.cos(F)*0.17);z.scale.set(0.5,0.15,1),z.rotation.y=F,z.rotation.x=-0.5}let H=new f0;H.position.set(0.08,-0.56,0.05),Z.arms[0].add(H);let G=new w0({color:"#c9915a",roughness:0.9,side:v8});c0(new D8(0.13,0.1,0.12,16,1,!0),G,H),c0(new $5(0.1,16),G,H,0,-0.06,0).rotation.x=-Math.PI/2;let V=c0(new U8(0.11,0.012,6,16,Math.PI),G,H,0,0.06,0);V.rotation.y=Math.PI/2;for(let E=0;E<4;E++){let F=c0(new k8(0.045,0.08,10),Q,H,Math.cos(E*1.6)*0.06,0.06,Math.sin(E*1.6)*0.06);F.rotation.x=Math.PI}let U=new q6;U.moveTo(0,-0.05),U.bezierCurveTo(-0.1,0.02,-0.06,0.09,0,0.04),U.bezierCurveTo(0.06,0.09,0.1,0.02,0,-0.05);let D=new EJ(U),N=[];for(let E=0;E<3;E++){let F=new Z0(D,new h8({color:new _0(2.2,0.7,1.1),transparent:!0,side:v8,depthWrite:!1}));F.userData.phase=E/3,J.add(F),N.push(F)}let R=0;Z.extra=(E)=>{R+=E,X.rotation.y=Math.sin(R*1.5)*0.15;for(let F of N){let z=(R*0.35+F.userData.phase)%1;F.position.set(Math.sin(z*8+F.userData.phase*6)*0.25,2.3+z*0.9,0.1),F.scale.setScalar(0.6+z*0.8),F.material.opacity=Math.sin(z*Math.PI),F.rotation.z=Math.sin(R*3+F.userData.phase*5)*0.3}}}};var V6;function xq(){if(V6)return V6;let J=document.createElement("canvas");J.width=128,J.height=32;let Z=J.getContext("2d");Z.fillStyle="#ffffff",Z.fillRect(0,0,128,32),Z.fillStyle="#e8203a";for(let Q=-32;Q<160;Q+=32)Z.beginPath(),Z.moveTo(Q,32),Z.lineTo(Q+14,32),Z.lineTo(Q+30,0),Z.lineTo(Q+16,0),Z.fill();return V6=new i9(J),V6.colorSpace=QJ,V6.wrapS=V6.wrapT=ZJ,V6.repeat.set(6,1),V6}function xW(J,Z){let Q=Y7[J],$=_J(Q.outfit,Z);return Q.dress($),$}var v6=Math.PI*2;class hW{constructor(J=6000){this.max=J,this.pos=new Float32Array(J*3),this.col=new Float32Array(J*3),this.vel=new Float32Array(J*3),this.base=new Float32Array(J*3),this.life=new Float32Array(J),this.maxLife=new Float32Array(J),this.drag=new Float32Array(J),this.grav=new Float32Array(J),this.next=0;let Z=new q8;Z.setAttribute("position",new B8(this.pos,3).setUsage(NZ)),Z.setAttribute("color",new B8(this.col,3).setUsage(NZ)),this.points=new o9(Z,new qJ({size:0.42,map:T6(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:m5,sizeAttenuation:!0})),this.points.frustumCulled=!1}emit(J,Z,Q,$,{drag:W=0,grav:Y=0}={}){let K=this.next;this.next=(this.next+1)%this.max,this.pos.set([J.x,J.y,J.z],K*3),this.vel.set([Z.x,Z.y,Z.z],K*3),this.base.set([Q.r,Q.g,Q.b],K*3),this.life[K]=$,this.maxLife[K]=$,this.drag[K]=W,this.grav[K]=Y}update(J,Z){for(let Q=0;Q<this.max;Q++){if(this.life[Q]<=0){if(this.col[Q*3]!==0)this.col[Q*3]=this.col[Q*3+1]=this.col[Q*3+2]=0;continue}this.life[Q]-=J;let $=Q*3,W=Math.exp(-this.drag[Q]*J);this.vel[$]*=W,this.vel[$+1]=this.vel[$+1]*W-this.grav[Q]*J,this.vel[$+2]*=W,this.pos[$]+=this.vel[$]*J,this.pos[$+1]+=this.vel[$+1]*J,this.pos[$+2]+=this.vel[$+2]*J;let Y=Math.max(0,this.life[Q]/this.maxLife[Q]),K=Y<0.35?Math.sin(Z*40+Q)>0?1:0.2:1,X=Y*Y*K;this.col[$]=this.base[$]*X,this.col[$+1]=this.base[$+1]*X,this.col[$+2]=this.base[$+2]*X}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0}}var LJ=[[2,0.35,0.35],[2,1.5,0.4],[0.4,1.9,0.8],[0.5,1,2.2],[1.8,0.6,1.9],[1.8,1.8,1.8]];function bW(J,Z){let Q=new hW(9000);J.add(Q.points);let $=[],W=new d5("#ffffff",0,140,1.6);W.userData.t=9,J.add(W);let Y=new I,K=new _0;function X(k,P=0){$.push({p:k.clone(),v:new I((Math.random()-0.5)*4,24+Math.random()*8,(Math.random()-0.5)*4),fuse:1.3+Math.random()*0.6,delay:P,col:LJ[Math.floor(Math.random()*LJ.length)],col2:LJ[Math.floor(Math.random()*LJ.length)],type:Math.floor(Math.random()*4),launched:!1})}function q(k){let[L,S,B]=k.col;W.color.setRGB(L,S,B).multiplyScalar(0.3),W.position.copy(k.p),W.userData.t=0;for(let C=0;C<260;C++){let j;if(k.type===1){let m=C/260*v6;j=Y.set(Math.cos(m),Math.sin(m)*0.3+(Math.random()-0.5)*0.08,Math.sin(m)).normalize()}else if(k.type===2){let m=C/260*v6,a=16*Math.sin(m)**3,d=13*Math.cos(m)-5*Math.cos(2*m)-2*Math.cos(3*m)-Math.cos(4*m);j=Y.set(a/17,d/17,(Math.random()-0.5)*0.1)}else{let m=Math.random()*2-1,a=Math.random()*v6,d=Math.sqrt(1-m*m);j=Y.set(d*Math.cos(a),m,d*Math.sin(a))}let x=k.type===2?11:12+Math.random()*3,g=C%3===0?k.col2:k.col;Q.emit(k.p,j.clone().multiplyScalar(x),K.setRGB(g[0],g[1],g[2]),1.8+Math.random()*0.9,{drag:1.6,grav:3.2})}if(k.type===3)for(let C=0;C<140;C++){let j=Math.random()*2-1,x=Math.random()*v6,g=Math.sqrt(1-j*j);Q.emit(k.p,Y.set(g*Math.cos(x),j,g*Math.sin(x)).multiplyScalar(6),K.setRGB(1.8,1.3,0.5),3.2,{drag:1,grav:2.2})}Z?.boom(k.p)}let H=new D8(0.42,0.3,0.85,14,1,!0),G=new w0({color:"#ffb35c",emissive:"#ff8a2a",emissiveIntensity:3.2,side:v8,roughness:0.6}),V=new h8({color:new _0(6,4,1.5)}),U=[];function D(k,P){let L=new f0;L.add(new Z0(H,G));let S=new Z0(new s0(0.1,8,6),V);if(S.position.y=-0.38,L.add(S),L.position.copy(k),J.add(L),U.push({g:L,rising:P,seed:Math.random()*100,drift:new I((Math.random()-0.5)*0.6,0,(Math.random()-0.5)*0.6),target:38+Math.random()*34}),U.length>80){let B=U.shift();J.remove(B.g)}}let N=new f0;{let k=new w0({color:"#c41e2e",roughness:0.35,metalness:0.25}),P=new w0({color:"#e8b64a",metalness:1,roughness:0.25}),L=new Z0(new A8(2.4,1,1.5),k);L.position.y=0.9,N.add(L);let S=new Z0(new A8(0.4,1,1.5),k);S.position.set(-1.1,1.6,0),N.add(S);let B=new Z0(new D8(0.5,0.5,1.5,16,1,!1,0,Math.PI),k);B.rotation.x=Math.PI/2,B.position.set(1.2,0.9,0),N.add(B);for(let n of[0.6,-0.6]){let D0=new Z0(new U8(1.5,0.06,6,30,Math.PI*0.7),P);D0.rotation.z=Math.PI*1.15,D0.position.set(0.2,1.2,n),N.add(D0)}let C=new f0,j=new Z0(new s0(0.6,16,12),k);j.scale.set(1,1.15,1),C.add(j);let x=new Z0(new s0(0.32,16,12),new w0({color:"#f1c19a"}));x.position.y=0.85,C.add(x);let g=new Z0(new s0(0.32,16,12),new w0({color:"#f7f7f2",roughness:1}));g.scale.set(1,1.2,0.8),g.position.set(0.12,0.62,0),C.add(g);let m=new Z0(new k8(0.3,0.6,16),k);m.position.y=1.25,m.rotation.z=0.4,C.add(m);let a=new Z0(new s0(0.1,8,6),g.material);a.position.set(-0.22,1.5,0),C.add(a),C.position.set(-0.4,1.9,0),N.add(C);let d=new Z0(new s0(0.6,14,10),new w0({color:"#7a5a3a",roughness:1}));d.position.set(-0.9,1.9,0.2),N.add(d),[[8.4,0],[5.9,0.75],[5.9,-0.75],[3.4,0.75],[3.4,-0.75]].forEach(([n,D0],N0)=>{let x0=eZ(N0===0);x0.scale.setScalar(0.9),x0.position.set(n,0.2,D0),x0.userData.phase=N0,N.add(x0)}),N.visible=!1,N.scale.setScalar(1.3),J.add(N)}let R=-1,E=26,F=[],z=new A8(0.6,0.4,0.04),O=new w0({color:"#fff6e4",emissive:"#ffe2a8",emissiveIntensity:0.6});function _(k,P){let L=new Z0(z,O),S=new Z0(new $5(0.07,12),new h8({color:new _0(2.5,0.2,0.2)}));S.position.z=0.025,L.add(S),L.position.copy(k),J.add(L),F.push({m:L,from:k.clone(),to:P.clone(),t:0})}return{fireworksShow(k){for(let L=0;L<9;L++){let S=k.clone().add(new I((Math.random()-0.5)*30,0,(Math.random()-0.5)*30));X(S,L*0.55+Math.random()*0.3)}},launchLantern(k){D(k.clone().add(new I(0,2.2,0)),!0)},restoreLanterns(k){for(let P=0;P<k;P++){let L=Math.random()*v6,S=10+Math.random()*45;D(new I(Math.cos(L)*S,36+Math.random()*34,Math.sin(L)*S),!1)}},callSleigh(){if(R>=0)return!1;return R=0,N.visible=!0,Z?.sleighBells(E),!0},sendLetter:_,sparkle(k,P,L=40){for(let S=0;S<L;S++){let B=Math.random()*2-1,C=Math.random()*v6,j=Math.sqrt(1-B*B),x=2.5+Math.random()*3.5;Q.emit(k,Y.set(j*Math.cos(C)*x,Math.abs(B)*x+1.5,j*Math.sin(C)*x),P,0.7+Math.random()*0.5,{drag:2.2,grav:5})}},update(k,P){for(let L=$.length-1;L>=0;L--){let S=$[L];if(S.delay>0){S.delay-=k;continue}if(!S.launched)S.launched=!0,Z?.whoosh();if(S.v.y-=9*k,S.p.addScaledVector(S.v,k),S.fuse-=k,Q.emit(S.p,Y.set((Math.random()-0.5)*1.5,-2,(Math.random()-0.5)*1.5),K.setRGB(2.5,1.6,0.7),0.6,{drag:2}),S.fuse<=0)q(S),$.splice(L,1)}W.userData.t+=k,W.intensity=Math.max(0,1-W.userData.t/0.9)*700;for(let L of U){let S=L.g.position.y;if(L.rising&&S<L.target)L.g.position.y+=k*(1+Math.min(1.5,(S-2)*0.05));else L.rising=!1,L.g.position.y+=Math.sin(P*0.3+L.seed)*0.004;L.g.position.x+=(L.drift.x+Math.sin(P*0.4+L.seed)*0.25)*k,L.g.position.z+=(L.drift.z+Math.cos(P*0.35+L.seed)*0.25)*k,L.g.rotation.y+=k*0.2,L.g.children[1].scale.setScalar(0.85+Math.sin(P*12+L.seed)*0.15)}if(R>=0){R+=k;let L=R/E,S=L*v6*1.25-Math.PI/2,B=46-L*10,C=16+Math.sin(L*Math.PI)*14+L*30,j=new I(Math.cos(S)*B,C,Math.sin(S)*B),x=new I(Math.cos(S+0.05)*B,C+0.2,Math.sin(S+0.05)*B);N.position.copy(j),N.lookAt(x),N.rotateY(-Math.PI/2),N.rotation.z+=Math.sin(P*2)*0.03;for(let m of N.children)if(m.userData.phase!==void 0)m.position.y=0.2+Math.sin(P*6+m.userData.phase)*0.25;let g=j.clone().addScaledVector(x.sub(j).normalize(),-2);for(let m=0;m<10;m++)Q.emit(g,Y.set((Math.random()-0.5)*1.5,(Math.random()-0.5)*1.5-1,(Math.random()-0.5)*1.5),K.setRGB(3,2.3,0.9),2.4,{drag:0.6,grav:0.4});if(L>=1)R=-1,N.visible=!1}for(let L=F.length-1;L>=0;L--){let S=F[L];S.t+=k/4;let B=Math.min(1,S.t),C=B*B*(3-2*B);if(S.m.position.lerpVectors(S.from,S.to,C),S.m.position.y+=Math.sin(B*Math.PI)*8,S.m.rotation.set(Math.sin(P*3)*0.3,P*2,Math.cos(P*2)*0.2),Math.random()<0.6)Q.emit(S.m.position,Y.set(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5),K.setRGB(2.4,2.2,1.5),1.2,{drag:1});if(B>=1)J.remove(S.m),F.splice(L,1)}Q.update(k,P)}}}var hq={C:0,D:2,E:4,F:5,G:7,A:9,B:11},bq=(J)=>12*(Number(J.at(-1))+1)+hq[J[0]]+(J[1]==="#"?1:J[1]==="b"?-1:0),QQ=(J)=>440*Math.pow(2,(J-69)/12),pq={C:{v:[55,60,64],b:36},F:{v:[57,60,65],b:41},G:{v:[55,59,62],b:43},G7:{v:[53,59,62],b:43},D7:{v:[54,57,60],b:38},Am:{v:[57,60,64],b:45}};function pW(J){return J.trim().split(/\s+/).map((Z)=>{let[Q,$]=Z.split(":");return[Q==="R"?null:bq(Q),Number($)]})}var gW=[{bpm:132,bar:4,oct:12,melody:pW(`
      E4:1 E4:1 E4:2  E4:1 E4:1 E4:2  E4:1 G4:1 C4:1.5 D4:0.5  E4:4
      F4:1 F4:1 F4:1.5 F4:0.5  F4:1 E4:1 E4:1 E4:0.5 E4:0.5  E4:1 D4:1 D4:1 E4:1  D4:2 G4:2
      E4:1 E4:1 E4:2  E4:1 E4:1 E4:2  E4:1 G4:1 C4:1.5 D4:0.5  E4:4
      F4:1 F4:1 F4:1.5 F4:0.5  F4:1 E4:1 E4:1 E4:0.5 E4:0.5  G4:1 G4:1 F4:1 D4:1  C4:4`),chords:"C C C C F C D7 G C C C C F C G7 C".split(" "),jingle:!0},{bpm:84,bar:3,oct:12,melody:pW(`
      G4:1.5 A4:0.5 G4:1 E4:3  G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 B4:3  C5:2 C5:1 G4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1 E4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 F5:1.5 D5:0.5 B4:1  C5:3 E5:3
      C5:1 G4:1 E4:1 G4:1.5 F4:0.5 D4:1  C4:6`),chords:"C C C C G7 G7 C C F F C C F F C C G7 G7 C C C G7 C C".split(" "),jingle:!1}];function uW(){let J=null,Z,Q,$,W,Y,K=!0,X=null,q={song:0,bar:0,time:0,events:null};function H(){if(J)return;let z=window.AudioContext||window.webkitAudioContext;if(!z)return;J=new z,Z=J.createDynamicsCompressor(),Z.threshold.value=-14,Z.ratio.value=4;let O=J.createGain();O.gain.value=0.85,Z.connect(O).connect(J.destination),W=J.createConvolver();let _=J.sampleRate*3,k=J.createBuffer(2,_,J.sampleRate);for(let S=0;S<2;S++){let B=k.getChannelData(S);for(let C=0;C<_;C++)B[C]=(Math.random()*2-1)*Math.pow(1-C/_,3.2)}W.buffer=k;let P=J.createGain();P.gain.value=0.32,W.connect(P).connect(Z),Q=J.createGain(),Q.gain.value=K?0.42:0,Q.connect(Z),Q.connect(W),$=J.createGain(),$.gain.value=0.7,$.connect(Z),$.connect(W),Y=J.createBuffer(1,J.sampleRate*2,J.sampleRate);let L=Y.getChannelData(0);for(let S=0;S<L.length;S++)L[S]=Math.random()*2-1}function G(z,O,_=0.25,k=1.8,P=Q){let L=QQ(O),S=J.createOscillator();S.frequency.value=L;let B=J.createOscillator();B.frequency.value=L*3.5;let C=J.createGain();C.gain.setValueAtTime(L*2.2,z),C.gain.exponentialRampToValueAtTime(L*0.05,z+k*0.7),B.connect(C).connect(S.frequency);let j=J.createGain();j.gain.setValueAtTime(0,z),j.gain.linearRampToValueAtTime(_,z+0.004),j.gain.exponentialRampToValueAtTime(0.0005,z+k),S.connect(j).connect(P);let x=J.createOscillator();x.frequency.value=L*2;let g=J.createGain();g.gain.setValueAtTime(_*0.25,z),g.gain.exponentialRampToValueAtTime(0.0005,z+k*0.4),x.connect(g).connect(P);for(let m of[S,B,x])m.start(z),m.stop(z+k+0.05)}function V(z,O,_){let k=J.createBiquadFilter();k.type="lowpass",k.frequency.value=1100,k.Q.value=0.4;let P=J.createGain();P.gain.setValueAtTime(0,z),P.gain.linearRampToValueAtTime(0.05,z+0.35),P.gain.setValueAtTime(0.05,z+_-0.2),P.gain.linearRampToValueAtTime(0,z+_+0.25),k.connect(P).connect(Q);for(let L of O)for(let S of[-7,7]){let B=J.createOscillator();B.type="sawtooth",B.frequency.value=QQ(L),B.detune.value=S,B.connect(k),B.start(z),B.stop(z+_+0.3)}}function U(z,O,_){let k=J.createOscillator();k.type="triangle",k.frequency.value=QQ(O);let P=J.createGain();P.gain.setValueAtTime(0,z),P.gain.linearRampToValueAtTime(0.22,z+0.01),P.gain.exponentialRampToValueAtTime(0.01,z+_),k.connect(P).connect(Q),k.start(z),k.stop(z+_+0.05)}function D(z,O,{type:_="highpass",freq:k=6000,q:P=0.7,vel:L=0.08,dest:S=Q,sweep:B}={}){let C=J.createBufferSource();C.buffer=Y;let j=J.createBiquadFilter();if(j.type=_,j.frequency.setValueAtTime(k,z),B)j.frequency.exponentialRampToValueAtTime(B,z+O);j.Q.value=P;let x=J.createGain();x.gain.setValueAtTime(L,z),x.gain.exponentialRampToValueAtTime(0.0005,z+O),C.connect(j).connect(x).connect(S),C.start(z,Math.random()*1.5),C.stop(z+O+0.02)}function N(z){let O=[],_=0;for(let[k,P]of z.melody){let L=Math.floor(_/z.bar+0.000001);(O[L]||=[]).push({m:k,at:_-L*z.bar,d:P}),_+=P}return O}function R(){let z=gW[q.song];if(!q.events)q.events=N(z);let O=60/z.bpm,_=q.time,k=pq[z.chords[q.bar]],P=z.bar*O;if(V(_,k.v,P),z.bar===4)U(_,k.b,O*1.8),U(_+O*2,k.b+7,O*1.8);else U(_,k.b,P*0.9);for(let L of q.events[q.bar]||[]){if(L.m===null)continue;G(_+L.at*O,L.m+z.oct,0.2,Math.max(1.2,L.d*O*2))}if(z.jingle)for(let L=0;L<z.bar;L++)D(_+(L+0.5)*O,0.12,{vel:0.05});if(q.time+=P,q.bar++,q.bar>=z.chords.length)q.song=(q.song+1)%gW.length,q.bar=0,q.events=null,q.time+=O*2}function E(){if(!J)return;while(q.time<J.currentTime+0.6)R()}function F(){if(!J||X)return;q.time=J.currentTime+0.2,X=setInterval(E,120),E()}return{init(){if(H(),J?.state==="suspended")J.resume();F()},get musicOn(){return K},toggleMusic(){if(K=!K,J)Q.gain.setTargetAtTime(K?0.42:0,J.currentTime,0.3);return K},chime(){if(!J)return;let z=J.currentTime;[84,88,91,96].forEach((O,_)=>G(z+_*0.07,O,0.18,1.4,$))},magic(){if(!J)return;let z=J.currentTime;[79,83,86,91,95,98].forEach((O,_)=>G(z+_*0.09,O,0.12,1.6,$)),D(z,1.2,{type:"bandpass",freq:3000,sweep:9000,vel:0.05,dest:$})},whoosh(){if(!J)return;D(J.currentTime,1.1,{type:"bandpass",freq:500,sweep:3500,q:1.2,vel:0.12,dest:$})},boom(){if(!J)return;let z=J.currentTime;D(z,1.6,{type:"lowpass",freq:500,sweep:80,q:0.8,vel:0.5,dest:$});let O=J.createOscillator();O.frequency.setValueAtTime(110,z),O.frequency.exponentialRampToValueAtTime(35,z+0.5);let _=J.createGain();_.gain.setValueAtTime(0.4,z),_.gain.exponentialRampToValueAtTime(0.001,z+0.6),O.connect(_).connect($),O.start(z),O.stop(z+0.65);for(let k=0;k<14;k++)D(z+0.35+Math.random()*1.1,0.03,{freq:4000,vel:0.08,dest:$})},sleighBells(z){if(!J)return;let O=J.currentTime;for(let _=0;_<z*4;_++){let k=O+_*0.25+Math.random()*0.04,P=Math.sin(_/(z*4)*Math.PI);if(D(k,0.14,{freq:6500,vel:0.09*P,dest:$}),_%2===0)G(k,96+(_%4?4:0),0.05*P,0.4,$)}},step(){if(!J)return;D(J.currentTime,0.09,{type:"bandpass",freq:1400+Math.random()*900,q:0.9,vel:0.06,dest:$})},blip(z){if(!J)return;let O=J.currentTime;if(z==="good")G(O,88,0.12,0.6,$);else if(z==="great")[88,92,95,100].forEach((_,k)=>G(O+k*0.06,_,0.12,0.9,$));else if(z==="tick")G(O,81,0.1,0.4,$);else if(z==="miss")D(O,0.18,{type:"lowpass",freq:900,vel:0.12,dest:$});else{let _=J.createOscillator();_.type="square",_.frequency.setValueAtTime(180,O),_.frequency.exponentialRampToValueAtTime(70,O+0.25);let k=J.createGain();k.gain.setValueAtTime(0.08,O),k.gain.exponentialRampToValueAtTime(0.001,O+0.3),_.connect(k).connect($),_.start(O),_.stop(O+0.32)}},jump(){if(!J)return;G(J.currentTime,91,0.06,0.4,$)}}}var r8=(J)=>document.getElementById(J);function z0(J,Z={},...Q){let $=document.createElement(J);for(let[W,Y]of Object.entries(Z))if(W==="class")$.className=Y;else if(W==="text")$.textContent=Y;else if(W.startsWith("on"))$.addEventListener(W.slice(2),Y);else if(W==="style")$.style.cssText=Y;else $.setAttribute(W,Y);for(let W of Q)if(W!=null)$.append(W);return $}var gq=null;function L5(...J){let Z=r8("modalBody");Z.replaceChildren(...J),r8("modal").hidden=!1,document.exitPointerLock?.();let Q=Z.querySelector("input, textarea");if(Q&&matchMedia("(pointer: fine)").matches)setTimeout(()=>Q.focus(),50)}function V5(){r8("modal").hidden=!0,gq?.()}function X7(){return!r8("modal").hidden}r8("modalClose").addEventListener("click",V5);r8("modal").addEventListener("pointerdown",(J)=>{if(J.target.id==="modal")V5()});var mW;function c8(J,Z=2600){let Q=r8("toast");Q.textContent=J,Q.hidden=!1,clearTimeout(mW),mW=setTimeout(()=>Q.hidden=!0,Z)}var K7=[{id:"night",name:"눈 내리는 밤",css:"design-night"},{id:"red",name:"산타 레드",css:"design-red"},{id:"forest",name:"눈 덮인 숲",css:"design-forest"}],CJ={to:20,from:20,msg:300};function uq(J){let Z=new TextEncoder().encode(JSON.stringify(J)),Q="";return Z.forEach(($)=>Q+=String.fromCharCode($)),btoa(Q).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function $Q(J){try{let Z=J.replace(/-/g,"+").replace(/_/g,"/"),Q=atob(Z+"=".repeat((4-Z.length%4)%4)),$=Uint8Array.from(Q,(X)=>X.charCodeAt(0)),W=JSON.parse(new TextDecoder().decode($)),Y=(X,q)=>typeof X==="string"?X.slice(0,q):"",K={to:Y(W.to,CJ.to),from:Y(W.from,CJ.from),msg:Y(W.msg,CJ.msg),d:Y(W.d,10)};if(!K7.some((X)=>X.id===K.d))K.d="night";return K.msg?K:null}catch{return null}}function lW(J){return`${location.href.split("#")[0]}#card=${uq(J)}`}function PJ(J,Z){let Q=r8("cardView"),$=r8("card3d");$.classList.remove("open");let W=K7.find((Y)=>Y.id===J.d)||K7[0];r8("ccFront").className=`cc-front ${W.css}`,r8("ciTo").textContent=J.to?`${J.to}에게`:"",r8("ciMsg").textContent=J.msg,r8("ciFrom").textContent=J.from?`— ${J.from}`:"",Q.hidden=!1,$.onclick=()=>$.classList.toggle("open"),setTimeout(()=>$.classList.add("open"),900),r8("cardEnter").onclick=()=>{Q.hidden=!0,Z?.()}}var AJ=CJ,j8={get(J,Z){try{let Q=localStorage.getItem("snowglow."+J);return Q==null?Z:JSON.parse(Q)}catch{return Z}},set(J,Z){try{localStorage.setItem("snowglow."+J,JSON.stringify(Z))}catch{}}};var WQ=Math.PI*2,j6=(J)=>document.getElementById(J),H7={gifts:{title:"\uD83C\uDF81 선물 받기",rule:"하늘에서 떨어지는 선물 아래로 달려가 받으세요. 바닥의 동그라미가 떨어질 자리예요. 금 선물 +5, 선물 +1, 석탄 −3. 제한 시간 40초!"},duel:{title:"⚔️ 눈싸움 결투",rule:"요정과 1:1 눈싸움! 클릭·탭 또는 F 키로 눈덩이를 던지고, WASD로 옆으로 피하거나 Space로 점프해서 피하세요. 가로등 뒤에 숨을 수도 있어요. 하트 5개를 먼저 다 잃으면 져요. 제한 시간 90초."},snowball:{title:"☃️ 눈덩이 과녁",rule:"화면을 클릭(탭)한 곳으로 눈덩이가 날아가요. 과녁 가운데일수록 점수가 높아요 (3·2·1점). 눈덩이 20개, 제한 시간 45초!"}};function dW({scene:J,camera:Z,world:Q,player:$,cam:W,effects:Y,audio:K,setFacing:X,npcs:q}){let H=null,G=j6("mgHud");function V(){if(!H){G.hidden=!0;return}G.hidden=!1,j6("mgTitle").textContent=H7[H.kind].title;let M=(y)=>"❤".repeat(Math.max(0,y))+"♡".repeat(Math.max(0,5-y));j6("mgScore").textContent=H.kind==="duel"?`나 ${M(H.hp)}  vs  ${M(H.foeHp)} ${H.foe.name}`:`${H.score}점`;let w=H.kind==="snowball"?` · 눈덩이 ${H.balls}`:"";j6("mgTime").textContent=H.count>0?"":`${Math.ceil(H.time)}초${w}`,j6("mgCount").textContent=H.count>0?H.count>1?String(Math.floor(H.count)):"시작!":"",j6("mgCount").hidden=H.count<=0}j6("mgQuit").addEventListener("click",()=>R(!0));function U(M,w,y){if(Math.hypot(M,w)>29)return!0;return Q.colliders.some((p)=>Math.hypot(M-p.x,w-p.z)<p.r+y)}function D(M){if(M==="duel")return S();let w=j8.get(`best.${M}`,0),y=z0("button",{class:"btn-primary",type:"button",text:"시작하기"});y.addEventListener("click",()=>{V5(),N(M)}),L5(z0("h2",{text:H7[M].title}),z0("p",{class:"lead",text:H7[M].rule}),z0("p",{class:"lead",text:w?`\uD83C\uDFC6 내 최고 기록: ${w}점`:"\uD83C\uDFC6 아직 기록이 없어요"}),z0("div",{class:"row end"},y))}function N(M,w){if(H={kind:M,score:0,time:M==="gifts"?40:M==="duel"?90:45,count:3.99,items:[],spawn:0,balls:20},M==="gifts")o();else if(M==="duel")B(w);else E0();V()}function R(M=!1){if(!H)return;let w=H;if(E(w),H=null,V(),M)return;if(w.kind==="duel")return m(w);let y=`best.${w.kind}`,p=j8.get(y,0),u=w.score>p;if(u)j8.set(y,w.score);K.chime();let Y0=z0("button",{class:"btn-primary",type:"button",text:"다시 하기"});Y0.addEventListener("click",()=>{V5(),N(w.kind)});let X0=z0("button",{class:"btn-ghost",type:"button",text:"닫기"});if(X0.addEventListener("click",V5),L5(z0("h2",{text:u?"\uD83C\uDFC6 최고 기록 달성!":"게임 끝!"}),z0("p",{class:"mg-score",text:`${w.score}점`}),z0("p",{class:"lead",style:"text-align:center",text:u?`이전 최고 기록 ${p}점을 넘었어요!`:`최고 기록 ${Math.max(p,w.score)}점`}),z0("div",{class:"row end"},X0,Y0)),u)Y.fireworksShow(new I($.pos.x,0,$.pos.z))}function E(M){for(let w of M.items)if(J.remove(w.mesh),w.marker)J.remove(w.marker);for(let w of M.targets||[])J.remove(w.g);for(let w of M.snowballs||[])J.remove(w.mesh);for(let w of M.shots||[])J.remove(w.mesh);if(M.foe)M.foe.npc.dueling=!1,M.foe.npc.wait=1.5}let F={라온:{speed:3,cd:1.6,err:1.1,dodge:0.15,stars:1},열매:{speed:3.4,cd:1.5,err:1,dodge:0.25,stars:1},마중배:{speed:3.6,cd:1.35,err:0.85,dodge:0.3,stars:2},시쟁이:{speed:3.8,cd:1.25,err:0.8,dodge:0.35,stars:2},봉구리:{speed:4.4,cd:1.15,err:0.65,dodge:0.45,stars:3},라비나:{speed:4.6,cd:0.95,err:0.45,dodge:0.55,stars:3}},z={speed:3.5,cd:1.3,err:0.8,dodge:0.3,stars:2},O=new I(0,0,-11.5),_=6.3,k=9.8,P=new s0(0.17,14,10),L=new w0({color:"#f4f8ff",roughness:0.9,emissive:"#bcd6ff",emissiveIntensity:0.25});function S(){let M=z0("div",{class:"duel-list"});q.forEach((w,y)=>{let p=F[w.name]||z,u=j8.get(`duelWins.${w.name}`,0),Y0=z0("button",{type:"button",class:"duel-foe"},z0("b",{text:w.name}),z0("span",{class:"stars",text:"★".repeat(p.stars)+"☆".repeat(3-p.stars)}),z0("small",{text:u?`${u}승`:""}));Y0.addEventListener("click",()=>{V5(),N("duel",y)}),M.append(Y0)}),L5(z0("h2",{text:H7.duel.title}),z0("p",{class:"lead",text:H7.duel.rule}),z0("p",{class:"lead",style:"margin-bottom:8px",text:"누구와 겨룰까요?"}),M)}function B(M){let w=q[M];w.dueling=!0,H.foe={npc:w,name:w.name,elf:w.elf,stat:F[w.name]||z,vel:new I,strafe:1,strafeT:1},H.hp=5,H.foeHp=5,H.cd=0,H.foeCd=1.5,H.shots=[],$.pos.set(O.x-4,0,O.z),w.elf.position.set(O.x+4,0,O.z),W.pitch=0.22,W.dist=7.5,H.update=g}function C(M,w,y){let p=Math.max(0.4,M.distanceTo(w)/14),u=w.clone().sub(M).divideScalar(p);u.y+=0.5*k*p;let Y0=new Z0(P,L);Y0.castShadow=!0,Y0.position.copy(M),J.add(Y0),H.shots.push({mesh:Y0,v:u,owner:y,dodgeChecked:!1}),K.whoosh()}function j(M,w=_){let y=M.x-O.x,p=M.z-O.z,u=Math.hypot(y,p);if(u>w)M.x=O.x+y/u*w,M.z=O.z+p/u*w;for(let Y0 of Q.colliders){let X0=M.x-Y0.x,O0=M.z-Y0.z,T0=Y0.r+0.4,K0=Math.hypot(X0,O0);if(K0<T0&&K0>0.000001)M.x=Y0.x+X0/K0*T0,M.z=Y0.z+O0/K0*T0}}function x(){if(!H||H.kind!=="duel"||H.count>0||H.cd>0)return;let M=H.foe.elf.position;C($.pos.clone().setY($.pos.y+1.6),new I(M.x,1.1,M.z),"me"),H.cd=0.55}function g(M){let w=H.foe,y=w.elf.position,p=w.stat,u=y.x-$.pos.x,Y0=y.z-$.pos.z,X0=Math.atan2(-u,-Y0)-W.yaw;if(X0=Math.atan2(Math.sin(X0),Math.cos(X0)),W.yaw+=X0*(1-Math.exp(-M*5)),Math.hypot($.vel.x,$.vel.z)<0.5)X(Math.atan2(u,Y0));j($.pos),H.cd-=M;let O0=$.pos.clone().sub(y).setY(0),T0=O0.length();O0.normalize();let K0=new I(-O0.z,0,O0.x).multiplyScalar(w.strafe),I0=T0<5?-1:T0>9?1:0;if(w.strafeT-=M,w.strafeT<=0)w.strafe=Math.random()<0.5?-1:1,w.strafeT=0.6+Math.random()*1.4;let Z8=K0.multiplyScalar(p.speed).addScaledVector(O0,I0*p.speed*0.6);if(w.vel.lerp(Z8,1-Math.exp(-M*6)),y.addScaledVector(w.vel,M),j(y),w.elf.rotation.y=Math.atan2($.pos.x-y.x,$.pos.z-y.z),S6(w.elf,M,Math.min(1,w.vel.length()/5)),w.npc.wait=1,H.foeCd-=M,H.foeCd<=0){let m0=y.clone().setY(1.6),M0=Math.max(0.4,m0.distanceTo($.pos)/14),u0=$.pos.clone().addScaledVector($.vel,M0*0.7);u0.x+=(Math.random()-0.5)*2*p.err,u0.z+=(Math.random()-0.5)*2*p.err,u0.y=1.1,C(m0,u0,"foe"),H.foeCd=p.cd*(0.8+Math.random()*0.5)}for(let m0=H.shots.length-1;m0>=0;m0--){let M0=H.shots[m0];M0.v.y-=k*M,M0.mesh.position.addScaledVector(M0.v,M);let u0=M0.mesh.position,o0=M0.owner==="me"?y:$.pos,N8=u0.x-o0.x,f=u0.z-o0.z;if(M0.owner==="me"&&!M0.dodgeChecked&&Math.hypot(N8,f)<4){if(M0.dodgeChecked=!0,Math.random()<p.dodge)w.strafe*=-1,w.strafeT=0.8,w.vel.multiplyScalar(-1)}let V0=!1;if(Math.hypot(N8,f)<0.55&&u0.y>o0.y+0.1&&u0.y<o0.y+2.1){if(M0.owner==="me")H.foeHp--;else H.hp--;Y.sparkle(u0,M0.owner==="me"?new _0(2.4,1.8,0.6):new _0(2.2,0.5,0.5),40),K.blip(M0.owner==="me"?"great":"bad");let J0=M0.v.clone().setY(0).normalize().multiplyScalar(0.6);o0.add(J0),V0=!0}else if(u0.y<0.05)Y.sparkle(u0.setY(0.1),new _0(0.9,0.95,1.1),12),V0=!0;if(V0)J.remove(M0.mesh),H.shots.splice(m0,1)}if(H.hp<=0||H.foeHp<=0)H.time=0}function m(M){let w=M.foeHp<M.hp,y=M.foeHp===M.hp,p=M.foe.name;if(w)j8.set(`duelWins.${p}`,j8.get(`duelWins.${p}`,0)+1);K.chime();let u=q.indexOf(M.foe.npc),Y0=z0("button",{class:"btn-primary",type:"button",text:"다시 겨루기"});Y0.addEventListener("click",()=>{V5(),N("duel",u)});let X0=z0("button",{class:"btn-ghost",type:"button",text:"다른 상대"});if(X0.addEventListener("click",S),L5(z0("h2",{text:w?`\uD83C\uDFC6 ${p}에게 이겼어요!`:y?"\uD83E\uDD1D 무승부!":`\uD83D\uDE35 ${p}에게 졌어요`}),z0("p",{class:"mg-score",text:`${M.hp} : ${M.foeHp}`}),z0("p",{class:"lead",style:"text-align:center",text:`${p} 상대 ${j8.get(`duelWins.${p}`,0)}승`}),z0("div",{class:"row end"},X0,Y0)),w)Y.fireworksShow(new I($.pos.x,0,$.pos.z))}let a=["#c8102e","#2d7d46","#2559c9","#9b2fae","#f2f2f2"],d=new A8(0.7,0.6,0.7),t=new A8(0.72,0.62,0.14),n=new w0({color:"#ffd36b",metalness:0.5,roughness:0.35}),D0=a.map((M)=>new w0({color:M,roughness:0.5})),N0=new w0({color:"#ffd36b",emissive:"#ffb21e",emissiveIntensity:1.6,metalness:0.8,roughness:0.25}),x0=new w0({color:"#1c1c22",roughness:0.9}),a0=new VJ(0.4,0),e=new DJ(0.75,1,32).rotateX(-Math.PI/2);function F0(M){let w;if(M==="coal")w=new Z0(a0,x0);else{w=new f0,w.add(new Z0(d,M==="gold"?N0:D0[Math.floor(Math.random()*D0.length)]));let u=new Z0(t,M==="gold"?D0[0]:n),Y0=u.clone();Y0.rotation.y=Math.PI/2,w.add(u,Y0)}w.traverse((u)=>u.castShadow=!0);let p=new Z0(e,new h8({color:M==="coal"?"#ff4a4a":M==="gold"?"#ffd36b":"#ffffff",transparent:!0,opacity:0.2,depthWrite:!1}));return{mesh:w,marker:p}}function o(){H.update=s}function W0(){let M,w,y=0;do{let T0=Math.random()*WQ,K0=1.5+Math.random()*5.5;M=$.pos.x+Math.cos(T0)*K0,w=$.pos.z+Math.sin(T0)*K0}while(U(M,w,0.9)&&++y<12);if(y>=12)return;let p=Math.random(),u=p<0.1?"gold":p<0.32?"coal":"gift",{mesh:Y0,marker:X0}=F0(u),O0=13;Y0.position.set(M,O0,w),X0.position.set(M,0.05,w),J.add(Y0,X0),H.items.push({type:u,mesh:Y0,marker:X0,x:M,z:w,y:O0,vy:-(4.2+Math.random()*1.2+(40-H.time)*0.06),spin:(Math.random()-0.5)*4})}function s(M){if(H.spawn-=M,H.spawn<=0)W0(),H.spawn=0.95-(40-H.time)*0.012;for(let w=H.items.length-1;w>=0;w--){let y=H.items[w];y.y+=y.vy*M,y.mesh.position.y=y.y,y.mesh.rotation.y+=y.spin*M,y.marker.material.opacity=0.2+0.7*(1-y.y/13);let p=Math.hypot($.pos.x-y.x,$.pos.z-y.z),u=!1;if(y.y<2.3&&y.y>0.3&&p<1.25){let Y0=y.type==="gold"?5:y.type==="coal"?-3:1;H.score=Math.max(0,H.score+Y0);let X0=y.type==="coal"?new _0(0.6,0.6,0.6):y.type==="gold"?new _0(2.4,1.8,0.6):new _0(1.8,1.8,2);Y.sparkle(y.mesh.position,X0,y.type==="gold"?80:36),K.blip(Y0>0?Y0>1?"great":"good":"bad"),u=!0}else if(y.y<=0.3)Y.sparkle(new I(y.x,0.3,y.z),new _0(0.9,0.95,1.1),14),u=!0;if(u)J.remove(y.mesh,y.marker),H.items.splice(w,1)}}let U0=a8(256,256,(M)=>{["#c8102e","#f6efe2","#c8102e","#f6efe2","#ffd36b"].forEach((y,p)=>{M.fillStyle=y,M.beginPath(),M.arc(128,128,126-p*25,0,WQ),M.fill()})}),q0=new w0({map:U0,roughness:0.6}),S0=new w0({color:"#5a361f",roughness:0.8}),r=new w0({color:"#f4f8ff",roughness:0.9}),Q0=new s0(0.16,14,10),T=0.8,B0=new mZ;function E0(){let M=Q.hotspots.find((y)=>y.id==="snowball").pos,w=M.clone().setY(0).normalize();H.station=M.clone().addScaledVector(w,1.6),H.out=w,H.side=new I(-w.z,0,w.x),$.pos.copy(H.station),W.yaw=Math.atan2(-w.x,-w.z),W.pitch=0.18,W.dist=6,X(Math.atan2(w.x,w.z)),H.targets=[],H.snowballs=[];for(let y=0;y<5;y++)H.targets.push(G0(y));H.update=A0}function v0(M){let w,y=0;do w=H.station.clone().addScaledVector(H.out,6+Math.random()*9).addScaledVector(H.side,(Math.random()-0.5)*12);while(U(w.x,w.z,1.2)&&++y<20);M.base.copy(w),M.height=1.2+Math.random()*1.4,M.moving=Math.random()<0.45,M.amp=1+Math.random()*2,M.speed=0.8+Math.random()*1.2,M.phase=Math.random()*WQ,M.alive=!0,M.respawn=0,M.g.visible=!0,M.g.scale.setScalar(0.01)}function G0(){let M=new f0,w=new Z0(new $5(T,40),q0);w.position.z=0.06;let y=new Z0(new D8(T+0.05,T+0.05,0.1,40),S0);y.rotation.x=Math.PI/2;let p=new Z0(new D8(0.06,0.08,1,8),S0);p.name="post",M.add(w,y,p),M.traverse((Y0)=>Y0.castShadow=!0),J.add(M);let u={g:M,board:w,post:p,base:new I};return v0(u),u}function d0(M,w){let y=M.base.clone();if(M.moving)y.addScaledVector(H.side,Math.sin(w*M.speed+M.phase)*M.amp);return y.y=M.height,y}function A0(M,w){for(let y of H.targets){if(!y.alive){if(y.respawn-=M,y.respawn<=0)v0(y);continue}let p=d0(y,w);y.g.position.copy(p),y.g.lookAt(H.station.x,p.y,H.station.z);let u=y.post;u.scale.y=p.y,u.position.set(0,-p.y/2,0),y.g.scale.setScalar(Math.min(1,y.g.scale.x+M*4))}for(let y=H.snowballs.length-1;y>=0;y--){let p=H.snowballs[y];p.t+=M/p.dur;let u=Math.min(1,p.t);if(p.mesh.position.lerpVectors(p.from,p.to,u),p.mesh.position.y+=Math.sin(u*Math.PI)*p.arc,u>=1)J.remove(p.mesh),H.snowballs.splice(y,1),j0(p,w)}if(H.balls<=0&&H.snowballs.length===0)H.time=0}function j0(M,w){Y.sparkle(M.to,new _0(1.6,1.7,1.9),22);for(let y of H.targets){if(!y.alive)continue;let p=d0(y,w),u=H.station.clone().setY(p.y).sub(p).normalize(),Y0=M.to.clone().sub(p),X0=Math.abs(Y0.dot(u)),O0=Y0.addScaledVector(u,-Y0.dot(u)).length();if(X0<0.6&&O0<T){let T0=O0<T*0.25?3:O0<T*0.6?2:1;H.score+=T0,y.alive=!1,y.respawn=1,y.g.visible=!1,Y.sparkle(p,T0===3?new _0(2.4,1.8,0.6):new _0(2.2,0.6,0.6),30+T0*20),K.blip(T0===3?"great":"good");return}}K.blip("miss")}function v(M,w){if(H.count>0||H.balls<=0)return;let y=new i(M/innerWidth*2-1,-(w/innerHeight)*2+1);B0.setFromCamera(y,Z);let p=H.targets.filter((K0)=>K0.alive).map((K0)=>K0.board),u=B0.intersectObjects(p,!1)[0],Y0;if(u)Y0=u.point.clone();else{let K0=new I5(new I(0,1,0),0);if(Y0=B0.ray.intersectPlane(K0,new I),!Y0||Y0.distanceTo($.pos)>30)Y0=B0.ray.at(20,new I)}let X0=$.pos.clone().add(new I(0,1.6,0)),O0=X0.distanceTo(Y0),T0=new Z0(Q0,r);T0.castShadow=!0,T0.position.copy(X0),J.add(T0),H.snowballs.push({mesh:T0,from:X0,to:Y0,t:0,dur:Math.max(0.25,O0/20),arc:Math.min(2.5,O0*0.12)}),H.balls--,X(Math.atan2(Y0.x-$.pos.x,Y0.z-$.pos.z)),K.whoosh()}return{get active(){return!!H},debugTargets(){return(H?.targets||[]).filter((M)=>M.alive).map((M)=>{let w=M.g.position.clone().project(Z);return[(w.x+1)/2*innerWidth,(1-w.y)/2*innerHeight]})},get locksMovement(){return H?.kind==="snowball"},intro:D,quit:()=>R(!0),tap(M,w){if(H?.kind==="snowball")v(M,w);else if(H?.kind==="duel")x()},update(M,w){if(!H)return;if(H.count>0){let y=Math.ceil(H.count);if(H.count-=M,Math.ceil(H.count)!==y&&H.count>0)K.blip("tick");if(H.kind==="snowball")A0(M,w);V();return}if(H.time-=M,H.update(M,w),V(),H.time<=0)R()}}}var y8=(J)=>document.getElementById(J),YQ=()=>new Promise((J)=>requestAnimationFrame(()=>J())),q7=(J)=>y8("loadBar").style.width=`${Math.round(J*100)}%`,cW=location.hash.startsWith("#card=")?$Q(location.hash.slice(6)):null;if(cW)PJ(cW);addEventListener("hashchange",()=>{let J=location.hash.startsWith("#card=")?$Q(location.hash.slice(6)):null;if(J)V5(),PJ(J)});var R9=matchMedia("(pointer: coarse)").matches,Y5=j8.get("lowQuality",R9),x6=y8("scene"),X5=new AZ({canvas:x6,antialias:!1,powerPreference:"high-performance"});X5.setPixelRatio(Math.min(devicePixelRatio,Y5?1.25:2));X5.setSize(innerWidth,innerHeight);X5.toneMapping=JJ;X5.toneMappingExposure=1.05;X5.shadowMap.enabled=!0;X5.shadowMap.type=k$;var C5=new s9;C5.fog=new XJ(new _0().setRGB(0.1,0.09,0.21,y$),0.0042);var mq=new g9(X5);C5.environment=mq.fromScene(new sZ,0.04).texture;C5.environmentIntensity=0.18;var g8=new o8(55,innerWidth/innerHeight,0.1,3000);g8.position.set(0,30,70);var lq=new d8(1,1,{type:W6,samples:Y5?0:4}),h6=new dZ(X5,lq);h6.addPass(new cZ(C5,g8));var aW=new w6(new i(innerWidth,innerHeight),0.85,0.55,0.95);h6.addPass(aW);var rW=new J7({uniforms:{tDiffuse:{value:null},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = vUv - 0.5;
      c.rgb *= mix(1.0, 0.55, smoothstep(0.25, 0.85, dot(d, d) * 2.2));
      c.rgb = mix(c.rgb, c.rgb * vec3(1.02, 1.0, 1.06), 0.5);
      c.rgb += (h(vUv * 1000.0 + uTime) - 0.5) * 0.012;
      gl_FragColor = c;
    }`});h6.addPass(rW);h6.addPass(new nZ);function HQ(){let J=Math.min(devicePixelRatio,Y5?1.25:2);X5.setPixelRatio(J),X5.setSize(innerWidth,innerHeight),h6.setPixelRatio(J),h6.setSize(innerWidth,innerHeight),g8.aspect=innerWidth/innerHeight,g8.fov=innerWidth<innerHeight?68:55,g8.updateProjectionMatrix()}addEventListener("resize",HQ);HQ();var E5=uW(),t8,KQ,j5,D5,l0={pos:new I(2,0,12),vel:new I,vy:0,grounded:!0,facing:Math.PI,stepDist:0},_8={yaw:0.15,pitch:0.3,dist:R9?11:9.5,target:new I},E9,wJ=[],dq={라온:"santa",봉구리:"rudolph",라비나:"snowqueen",시쟁이:"ginger",마중배:"poop",열매:"berry"},kJ=["라온","봉구리","라비나","시쟁이","마중배","열매"];async function cq(){q7(0.05);try{await Promise.race([Promise.all([document.fonts.load("64px Jua"),document.fonts.load('16px "Gowun Dodum"')]),new Promise((W)=>setTimeout(W,2500))])}catch{}q7(0.15),await YQ(),t8=jW(C5,{lowQuality:Y5}),q7(0.55),await YQ(),KQ=yW(Y5?4000:12000),C5.add(KQ.points),j5=bW(C5,E5),D5=dW({scene:C5,camera:g8,world:t8,player:l0,cam:_8,effects:j5,audio:E5,setFacing:(W)=>{l0.facing=W},npcs:wJ});let J=j8.get("wishes",[]);j5.restoreLanterns(Math.min(40,14+J.length));let Z=j8.get("look",{outfit:0,skin:0});E9=_J(F6[Z.outfit]||F6[0],o5[Z.skin]||o5[0]),C5.add(E9);let Q=n5(77);for(let W=0;W<kJ.length;W++){let Y=dq[kJ[W]],K=Y?xW(Y,o5[0]):_J(F6[W%F6.length],o5[W%o5.length]),X=Q()*Math.PI*2,q=9+Q()*12;K.position.set(Math.cos(X)*q,0,Math.sin(X)*q);let H=Z7(`${Y?"✨ ":""}요정 ${kJ[W]}`,{scale:0.6,accent:Y?"#ffd36b":"rgba(255,255,255,0.35)"});H.position.y=2.75,K.add(H),C5.add(K),wJ.push({name:kJ[W],elf:K,tag:H,target:K.position.clone(),wait:Q()*4,speed:1.3+Q()*0.8})}q7(0.7),await YQ();try{await X5.compileAsync(C5,g8)}catch{}q7(1);let $=y8("enterBtn");$.disabled=!1,$.textContent="마을 입장하기",X5.setAnimationLoop(QG)}var W5=new Set,F5={x:0,y:0,id:null},U7=!1,f6=0,nq=(J)=>/^(INPUT|TEXTAREA)$/.test(J.target.tagName);addEventListener("keydown",(J)=>{if(nq(J)||!U7)return;if(X7()){if(J.code==="Escape")V5();return}if(J.code==="Escape"&&D5.active){D5.quit();return}if(W5.add(J.code),J.code==="Space")J.preventDefault(),Q4();if(J.code==="KeyE"||J.code==="Enter")$4();if(J.code==="KeyM")Y4();if(J.code==="KeyF")D5.tap()});addEventListener("keyup",(J)=>W5.delete(J.code));addEventListener("blur",()=>W5.clear());var K5=null;x6.addEventListener("pointerdown",(J)=>{if(K5)return;K5={id:J.pointerId,x:J.clientX,y:J.clientY,sx:J.clientX,sy:J.clientY,t:performance.now()},x6.setPointerCapture(J.pointerId)});x6.addEventListener("pointermove",(J)=>{if(!K5||K5.id!==J.pointerId)return;let Z=R9?0.008:0.005;_8.yaw-=(J.clientX-K5.x)*Z,_8.pitch=$J.clamp(_8.pitch+(J.clientY-K5.y)*Z,0.05,1.25),K5.x=J.clientX,K5.y=J.clientY});var tW=(J)=>{if(K5?.id!==J.pointerId)return;if(J.type==="pointerup"&&Math.hypot(J.clientX-K5.sx,J.clientY-K5.sy)<8&&performance.now()-K5.t<450)D5?.tap(J.clientX,J.clientY);K5=null};x6.addEventListener("pointerup",tW);x6.addEventListener("pointercancel",tW);x6.addEventListener("wheel",(J)=>{_8.dist=$J.clamp(_8.dist+J.deltaY*0.01,4,24)},{passive:!0});var O9=y8("joystick"),eW=y8("joyKnob");function J4(J){let Z=O9.getBoundingClientRect(),Q=J.clientX-(Z.left+Z.width/2),$=J.clientY-(Z.top+Z.height/2),W=Z.width*0.38,Y=Math.hypot(Q,$);if(Y>W)Q*=W/Y,$*=W/Y;eW.style.transform=`translate(${Q}px, ${$}px)`,F5.x=Q/W,F5.y=$/W}O9.addEventListener("pointerdown",(J)=>{F5.id=J.pointerId,O9.setPointerCapture(J.pointerId),J4(J)});O9.addEventListener("pointermove",(J)=>{if(F5.id===J.pointerId)J4(J)});var Z4=(J)=>{if(F5.id!==J.pointerId)return;F5.id=null,F5.x=F5.y=0,eW.style.transform=""};O9.addEventListener("pointerup",Z4);O9.addEventListener("pointercancel",Z4);y8("jumpBtn").addEventListener("pointerdown",(J)=>{J.preventDefault(),Q4()});function Q4(){if(!l0.grounded)return;l0.vy=7.2,l0.grounded=!1,E5.jump()}var G7=null,IJ=y8("actionBtn");IJ.addEventListener("click",$4);function sq(J){if(J===G7)return;if(G7=J,!J){IJ.hidden=!0;return}IJ.replaceChildren(...R9?[]:[z0("kbd",{text:"E"})],J.label),IJ.hidden=!1}var TJ=0,oq=["반짝반짝 컬러","따뜻한 물결","무지개","빨강·초록 깜빡이","눈꽃 반짝임"];function $4(){if(!G7||X7())return;switch(E5.chime(),G7.id){case"card":return iq();case"letter":return aq();case"wish":return rq();case"mirror":return W4();case"tree":{let J=t8.cycleTree();return c8(`\uD83C\uDF84 트리 불빛: ${oq[J]}`)}case"fireworks":{if(TJ>0)return c8("불꽃을 준비하고 있어요. 잠시 후 다시 눌러 주세요!");return TJ=8,j5.fireworksShow(new I(0,0,0)),c8("\uD83C\uDF86 하늘을 올려다보세요!")}case"gifts":case"snowball":case"duel":return D5.intro(G7.id);case"sleigh":{if(t8.ringBell(),j5.callSleigh())c8("\uD83D\uDEF7 딸랑딸랑~ 산타 썰매가 마을 위를 날아요!",3500);else c8("산타가 이미 하늘을 날고 있어요!");return}}}function N9(J,Z){return z0("label",{class:"field"},z0("span",{text:J}),Z)}function iq(){let J="night",Z=z0("input",{maxlength:AJ.to,placeholder:"예) 엄마, 지민이"}),Q=z0("input",{maxlength:AJ.from,placeholder:"보내는 사람"}),$=z0("textarea",{rows:5,maxlength:AJ.msg,placeholder:"메리 크리스마스! 올해도 고마웠어요."}),W=z0("div",{class:"designs"});K7.forEach((H)=>{let G=z0("button",{type:"button",class:`${H.css}${H.id===J?" sel":""}`,text:H.name,style:"position:relative;overflow:hidden"});G.addEventListener("click",()=>{J=H.id,W.querySelectorAll("button").forEach((V)=>V.classList.toggle("sel",V===G))}),W.append(G)});let Y=z0("div"),K=()=>({to:Z.value.trim(),from:Q.value.trim(),msg:$.value.trim(),d:J}),X=z0("button",{class:"btn-ghost",type:"button",text:"미리보기"});X.addEventListener("click",()=>{let H=K();if(!H.msg)return c8("카드에 쓸 말을 적어 주세요");V5(),PJ(H)});let q=z0("button",{class:"btn-primary",type:"button",text:"카드 링크 만들기"});q.addEventListener("click",async()=>{let H=K();if(!H.msg)return c8("카드에 쓸 말을 적어 주세요");let G=lW(H),V=z0("button",{class:"btn-primary",type:"button",text:"링크 복사"});V.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(G),c8("링크를 복사했어요. 친구에게 보내 보세요!")}catch{c8("복사가 막혀 있어요. 아래 링크를 직접 복사해 주세요")}});let U=navigator.share?z0("button",{class:"btn-ghost",type:"button",text:"공유하기"}):null;U?.addEventListener("click",()=>navigator.share({title:"크리스마스 카드가 도착했어요",url:G}).catch(()=>{})),Y.replaceChildren(z0("div",{class:"share-box",text:G}),z0("div",{class:"row end"},U,V));let D=t8.hotspots.find((N)=>N.id==="card").pos;j5.sendLetter(D.clone().setY(2),D.clone().setY(40).multiplyScalar(1.2)),E5.magic()}),L5(z0("h2",{text:"\uD83D\uDC8C 크리스마스 카드"}),z0("p",{class:"lead",text:"카드를 쓰면 링크가 만들어져요. 받은 사람이 링크를 열면 카드가 입체로 펼쳐져요. 내용은 링크 안에만 담기고 서버에 저장되지 않아요."}),z0("div",{class:"row"},N9("받는 사람",Z),N9("보내는 사람",Q)),N9("메시지",$),z0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"카드 디자인"}),W,z0("div",{class:"row end"},X,q),Y),Z.parentElement.style.flex=Q.parentElement.style.flex="1"}var nW=[(J)=>`${J}, 편지 정말 잘 받았단다! 올해 착하게 지낸 거 산타는 다 알고 있지. 크리스마스 밤에 루돌프와 함께 꼭 들를게. 호호호!`,(J)=>`사랑하는 ${J}에게. 네 편지를 읽고 요정들이 모두 박수를 쳤단다. 따뜻한 코코아 마시면서 기다려 주렴. 메리 크리스마스!`,(J)=>`${J}의 소원을 선물 목록 맨 위에 적어 두었어. 루돌프 코가 반짝이는 밤, 하늘을 한번 올려다보렴!`,(J)=>`고마워요 ${J}! 북극은 오늘도 눈이 펑펑 온단다. 네가 보낸 따뜻한 마음 덕분에 썰매가 더 빨리 날 것 같구나.`];function aq(){let J=z0("input",{maxlength:20,placeholder:"이름"}),Z=z0("textarea",{rows:6,maxlength:400,placeholder:"산타 할아버지, 저는 올해…"}),Q=z0("div"),$=z0("button",{class:"btn-primary",type:"button",text:"북극으로 보내기"});$.addEventListener("click",()=>{if(!Z.value.trim())return c8("편지 내용을 적어 주세요");$.disabled=!0;let W=t8.hotspots.find((Y)=>Y.id==="letter").pos;j5.sendLetter(W.clone().setY(1.6),t8.moonDir.clone().multiplyScalar(160).setY(70)),E5.magic(),j8.set("letters",j8.get("letters",0)+1),Q.replaceChildren(z0("p",{class:"lead",text:"✉️ 편지가 북극으로 날아가는 중…"})),setTimeout(()=>{let Y=J.value.trim()||"친구",K=nW[Math.floor(Math.random()*nW.length)](Y);Q.replaceChildren(z0("div",{class:"reply"},z0("b",{text:"\uD83C\uDF85 산타의 답장"}),z0("br"),K)),E5.chime()},3800)}),L5(z0("h2",{text:"✉️ 산타에게 편지"}),z0("p",{class:"lead",text:"갖고 싶은 선물이나 올해 있었던 일을 적어 보세요. 산타가 답장을 보내 줄 거예요."}),N9("이름",J),N9("편지",Z),z0("div",{class:"row end"},$),Q)}function rq(){let J=j8.get("wishes",[]),Z=z0("input",{maxlength:60,placeholder:"예) 가족 모두 건강하게"}),Q=z0("ul",{class:"wish-list"}),$=()=>Q.replaceChildren(...J.slice(-6).reverse().map((K)=>z0("li",{text:`\uD83C\uDFEE ${K}`})));$();let W=z0("button",{class:"btn-primary",type:"button",text:"소원 등 날리기"}),Y=()=>{let K=Z.value.trim();if(!K)return c8("소원을 적어 주세요");J.push(K),j8.set("wishes",J.slice(-30)),Z.value="",$();let X=t8.hotspots.find((q)=>q.id==="wish").pos;j5.launchLantern(X),E5.magic(),c8("\uD83C\uDFEE 소원 등이 하늘로 올라가요")};W.addEventListener("click",Y),Z.addEventListener("keydown",(K)=>{if(K.key==="Enter")Y()}),L5(z0("h2",{text:"\uD83C\uDFEE 소원 빌기"}),z0("p",{class:"lead",text:"소원을 적으면 등불이 되어 밤하늘로 올라가요. 내가 날린 등은 다음에 와도 하늘에 떠 있어요."}),N9("나의 소원",Z),z0("div",{class:"row end"},W),J.length?z0("p",{class:"lead",style:"margin:16px 0 0",text:"내가 빈 소원"}):null,Q)}function W4(){let J=j8.get("look",{outfit:0,skin:0}),Z=()=>{fW(E9,F6[J.outfit],o5[J.skin]),j8.set("look",J)},Q=z0("div",{class:"swatches"});F6.forEach((W,Y)=>{let K=z0("button",{type:"button",title:W.name,style:`background:linear-gradient(135deg, ${W.hat} 0 45%, ${W.body} 45%)`});if(Y===J.outfit)K.classList.add("sel");K.addEventListener("click",()=>{J.outfit=Y,Q.querySelectorAll("button").forEach((X)=>X.classList.toggle("sel",X===K)),Z()}),Q.append(K)});let $=z0("div",{class:"swatches"});o5.forEach((W,Y)=>{let K=z0("button",{type:"button",style:`background:${W}`});if(Y===J.skin)K.classList.add("sel");K.addEventListener("click",()=>{J.skin=Y,$.querySelectorAll("button").forEach((X)=>X.classList.toggle("sel",X===K)),Z()}),$.append(K)}),L5(z0("h2",{text:"\uD83E\uDDDD 요정 꾸미기"}),z0("p",{class:"lead",text:"옷과 피부색을 고르면 바로 바뀌어요."}),z0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"옷"}),Q,z0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"피부"}),$)}function tq(){let J=R9?[["이동","왼쪽 조이스틱"],["시점","화면 드래그"],["점프","점프 버튼"],["상호작용","노란 버튼"]]:[["이동","WASD / 방향키 (Shift 달리기)"],["시점","마우스 드래그 · 휠 확대"],["점프","Space"],["상호작용","E / Enter"],["음악","M"]];L5(z0("h2",{text:"❓ 마을 안내"}),z0("div",{class:"help-grid"},...J.flatMap(([Z,Q])=>[z0("b",{text:Z}),z0("span",{text:Q})])),z0("p",{class:"lead",style:"margin-top:16px",text:"광장 곳곳의 빛나는 표지판으로 가면 카드 쓰기, 산타에게 편지, 소원 등, 불꽃놀이, 산타 썰매, 트리 불빛 바꾸기를 할 수 있어요."}))}function Y4(){let J=E5.toggleMusic();y8("btnMusic").classList.toggle("off",!J),c8(J?"\uD83C\uDFB5 음악 켜짐":"\uD83D\uDD07 음악 꺼짐",1200)}y8("btnMusic").addEventListener("click",Y4);y8("btnElf").addEventListener("click",W4);y8("btnHelp").addEventListener("click",tq);y8("btnQuality").addEventListener("click",()=>{Y5=!Y5,j8.set("lowQuality",Y5),t8.setShadowQuality(Y5),HQ(),aW.strength=Y5?0.7:0.85,y8("btnQuality").classList.toggle("off",Y5),c8(Y5?"그래픽: 가볍게 (빠름)":"그래픽: 최고 품질",1500)});y8("btnQuality").classList.toggle("off",Y5);y8("enterBtn").addEventListener("click",()=>{E5.init(),U7=!0,f6=1,y8("splash").classList.add("fade"),y8("hud").hidden=!1,setTimeout(()=>y8("splash").hidden=!0,1000),setTimeout(()=>c8(R9?"조이스틱으로 걸어서 빛나는 표지판을 찾아가 보세요":"WASD로 걸어서 빛나는 표지판을 찾아가 보세요",4200),2600)});var P5=new I,sW=new I,oW=new I,iW=new e9;function K4(J,Z){for(let $ of t8.colliders){let W=J.x-$.x,Y=J.z-$.z,K=$.r+Z,X=W*W+Y*Y;if(X<K*K&&X>0.00000001){let q=Math.sqrt(X);J.x=$.x+W/q*K,J.z=$.z+Y/q*K}}let Q=Math.hypot(J.x,J.z);if(Q>140)J.multiplyScalar(140/Q)}function XQ(J,Z,Q){let $=(Z-J+Math.PI)%(Math.PI*2)-Math.PI;if($<-Math.PI)$+=Math.PI*2;return J+$*Q}function eq(J){let Z=0,Q=0;if(U7&&!X7()&&!D5.locksMovement){if(W5.has("KeyW")||W5.has("ArrowUp"))Q+=1;if(W5.has("KeyS")||W5.has("ArrowDown"))Q-=1;if(W5.has("KeyA")||W5.has("ArrowLeft"))Z-=1;if(W5.has("KeyD")||W5.has("ArrowRight"))Z+=1;Z+=F5.x,Q-=F5.y}let $=Math.hypot(Z,Q);if($>1)Z/=$,Q/=$;sW.set(-Math.sin(_8.yaw),0,-Math.cos(_8.yaw)),oW.set(Math.cos(_8.yaw),0,-Math.sin(_8.yaw));let W=W5.has("ShiftLeft")||W5.has("ShiftRight")||Math.hypot(F5.x,F5.y)>0.95,Y=W?9:5.2;P5.copy(sW).multiplyScalar(Q).addScaledVector(oW,Z).multiplyScalar(Y);let K=1-Math.exp(-J*(l0.grounded?12:3));l0.vel.x+=(P5.x-l0.vel.x)*K,l0.vel.z+=(P5.z-l0.vel.z)*K;let X=l0.pos.clone();l0.pos.x+=l0.vel.x*J,l0.pos.z+=l0.vel.z*J,K4(l0.pos,0.45);let q=c5(l0.pos.x,l0.pos.z);if(l0.vy-=22*J,l0.pos.y+=l0.vy*J,l0.pos.y<=q){if(!l0.grounded&&l0.vy<-4)E5.step();l0.pos.y=q,l0.vy=0,l0.grounded=!0}let H=Math.hypot(l0.vel.x,l0.vel.z);if(H>0.3)l0.facing=XQ(l0.facing,Math.atan2(l0.vel.x,l0.vel.z),1-Math.exp(-J*12));if(E9.position.copy(l0.pos),E9.rotation.y=l0.facing,S6(E9,J,Math.min(1,H/5.2),!l0.grounded),l0.grounded){if(l0.stepDist+=X.distanceTo(l0.pos),l0.stepDist>(W?1.6:1.1))l0.stepDist=0,E5.step()}let G=null,V=1/0;for(let U of t8.hotspots){let D=Math.hypot(l0.pos.x-U.pos.x,l0.pos.z-U.pos.z),N=U.ring?D-U.ring+2:D;if(D<U.radius&&N<V)G=U,V=N}sq(U7&&!D5.active?G:null)}function JG(J,Z){for(let Q of wJ){let $=Q.elf,W=$.position.distanceTo(g8.position);if(Q.tag.material.opacity=$J.clamp(Math.min((16-W)/5,(W-3)/2),0,1),Q.tag.visible=Q.tag.material.opacity>0,Q.dueling)continue;if($.position.distanceTo(l0.pos)<3.5){$.rotation.y=XQ($.rotation.y,Math.atan2(l0.pos.x-$.position.x,l0.pos.z-$.position.z),1-Math.exp(-J*6)),S6($,J,0,!1,1);continue}if(Q.wait>0){if(Q.wait-=J,S6($,J,0),Q.wait<=0){let X=Math.random()*Math.PI*2,q=8+Math.random()*14;Q.target.set(Math.cos(X)*q,0,Math.sin(X)*q)}continue}P5.subVectors(Q.target,$.position).setY(0);let K=P5.length();if(K<0.4){Q.wait=2+Math.random()*5;continue}P5.multiplyScalar(Q.speed/K),$.position.addScaledVector(P5,J),K4($.position,0.4),$.rotation.y=XQ($.rotation.y,Math.atan2(P5.x,P5.z),1-Math.exp(-J*8)),S6($,J,Q.speed/5.2)}}var X4=new I(26,34,62),y6=new I;function ZG(J){_8.target.lerp(P5.set(l0.pos.x,l0.pos.y+1.5,l0.pos.z),1-Math.exp(-J*10));let Z=Math.cos(_8.pitch);y6.set(_8.target.x+Math.sin(_8.yaw)*Z*_8.dist,_8.target.y+Math.sin(_8.pitch)*_8.dist,_8.target.z+Math.cos(_8.yaw)*Z*_8.dist);let Q=c5(y6.x,y6.z)+0.6;if(y6.y<Q)y6.y=Q;if(f6>0){f6=Math.max(0,f6-J/3.2);let $=f6*f6*(3-2*f6);g8.position.lerpVectors(y6,X4,$),g8.lookAt(P5.lerpVectors(_8.target,new I(0,8,0),$));return}g8.position.lerp(y6,1-Math.exp(-J*10)),g8.lookAt(_8.target)}function QG(){let J=Math.min(0.05,iW.getDelta()),Z=iW.elapsedTime;if(TJ>0)TJ-=J;if(eq(J),JG(J,Z),U7)ZG(J);else{let Q=Z*0.05;g8.position.set(Math.sin(Q)*62,30,Math.cos(Q)*62),g8.lookAt(0,7,0),X4.copy(g8.position)}if(t8.update(Z,J,g8),!X7())D5.update(J,Z);for(let Q of t8.hotspots)Q.sprite.visible=!D5.active;j5.update(J,Z),KQ.update(Z,g8.position,X5.getPixelRatio()),rW.uniforms.uTime.value=Z%100,h6.render(J)}if(new URLSearchParams(location.search).has("debug"))window.__game={player:l0,cam:_8,npcs:wJ,get minigames(){return D5},debugTargets:()=>D5.debugTargets(),get effects(){return j5},get world(){return t8}};cq().catch((J)=>{console.error(J),y8("enterBtn").textContent="3D를 불러오지 못했어요 (WebGL 확인)"});})();
