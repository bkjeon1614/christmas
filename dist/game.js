(()=>{var v$=2;var GJ=1,u8=2,j$=0;var f5=2;var y$=1,f$=2,x$=3,FJ=4;var h$=6,b$=7;var DJ=1000;var O6=1016;var EJ="srgb",NJ="srgb-linear";var p$="srgb";var kZ=35048;class h6{addEventListener(J,Z){if(this._listeners===void 0)this._listeners={};let Q=this._listeners;if(Q[J]===void 0)Q[J]=[];if(Q[J].indexOf(Z)===-1)Q[J].push(Z)}hasEventListener(J,Z){if(this._listeners===void 0)return!1;let Q=this._listeners;return Q[J]!==void 0&&Q[J].indexOf(Z)!==-1}removeEventListener(J,Z){if(this._listeners===void 0)return;let $=this._listeners[J];if($!==void 0){let W=$.indexOf(Z);if(W!==-1)$.splice(W,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let Q=this._listeners[J.type];if(Q!==void 0){J.target=this;let $=Q.slice(0);for(let W=0,Y=$.length;W<Y;W++)$[W].call(this,J);J.target=null}}}var t8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],BQ=1234567,s9=Math.PI/180,t9=180/Math.PI;function d5(){let J=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(t8[J&255]+t8[J>>8&255]+t8[J>>16&255]+t8[J>>24&255]+"-"+t8[Z&255]+t8[Z>>8&255]+"-"+t8[Z>>16&15|64]+t8[Z>>24&255]+"-"+t8[Q&63|128]+t8[Q>>8&255]+"-"+t8[Q>>16&255]+t8[Q>>24&255]+t8[$&255]+t8[$>>8&255]+t8[$>>16&255]+t8[$>>24&255]).toLowerCase()}function a8(J,Z,Q){return Math.max(Z,Math.min(Q,J))}function wZ(J,Z){return(J%Z+Z)%Z}function G4(J,Z,Q,$,W){return $+(J-Z)*(W-$)/(Q-Z)}function F4(J,Z,Q){if(J!==Z)return(Q-J)/(Z-J);else return 0}function i9(J,Z,Q){return(1-Q)*J+Q*Z}function D4(J,Z,Q,$){return i9(J,Z,1-Math.exp(-Q*$))}function E4(J,Z=1){return Z-Math.abs(wZ(J,Z*2)-Z)}function N4(J,Z,Q){if(J<=Z)return 0;if(J>=Q)return 1;return J=(J-Z)/(Q-Z),J*J*(3-2*J)}function O4(J,Z,Q){if(J<=Z)return 0;if(J>=Q)return 1;return J=(J-Z)/(Q-Z),J*J*J*(J*(J*6-15)+10)}function R4(J,Z){return J+Math.floor(Math.random()*(Z-J+1))}function M4(J,Z){return J+Math.random()*(Z-J)}function z4(J){return J*(0.5-Math.random())}function B4(J){if(J!==void 0)BQ=J;let Z=BQ+=1831565813;return Z=Math.imul(Z^Z>>>15,Z|1),Z^=Z+Math.imul(Z^Z>>>7,Z|61),((Z^Z>>>14)>>>0)/4294967296}function _4(J){return J*s9}function L4(J){return J*t9}function C4(J){return(J&J-1)===0&&J!==0}function P4(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function A4(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function I4(J,Z,Q,$,W){let{cos:Y,sin:X}=Math,K=Y(Q/2),q=X(Q/2),H=Y((Z+$)/2),U=X((Z+$)/2),G=Y((Z-$)/2),V=X((Z-$)/2),D=Y(($-Z)/2),O=X(($-Z)/2);switch(W){case"XYX":J.set(K*U,q*G,q*V,K*H);break;case"YZY":J.set(q*V,K*U,q*G,K*H);break;case"ZXZ":J.set(q*G,q*V,K*U,K*H);break;case"XZX":J.set(K*U,q*O,q*D,K*H);break;case"YXY":J.set(q*D,K*U,q*O,K*H);break;case"ZYZ":J.set(q*O,q*D,K*U,K*H);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+W)}}function y5(J,Z){switch(Z.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("Invalid component type.")}}function z8(J,Z){switch(Z.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("Invalid component type.")}}var OJ={DEG2RAD:s9,RAD2DEG:t9,generateUUID:d5,clamp:a8,euclideanModulo:wZ,mapLinear:G4,inverseLerp:F4,lerp:i9,damp:D4,pingpong:E4,smoothstep:N4,smootherstep:O4,randInt:R4,randFloat:M4,randFloatSpread:z4,seededRandom:B4,degToRad:_4,radToDeg:L4,isPowerOfTwo:C4,ceilPowerOfTwo:P4,floorPowerOfTwo:A4,setQuaternionFromProperEuler:I4,normalize:z8,denormalize:y5};class e{constructor(J=0,Z=0){e.prototype.isVector2=!0,this.x=J,this.y=Z}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Z){return this.x=J,this.y=Z,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Z=this.x,Q=this.y,$=J.elements;return this.x=$[0]*Z+$[3]*Q+$[6],this.y=$[1]*Z+$[4]*Q+$[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let Q=this.dot(J)/Z;return Math.acos(a8(Q,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,Q=this.y-J.y;return Z*Z+Q*Q}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this}rotateAround(J,Z){let Q=Math.cos(Z),$=Math.sin(Z),W=this.x-J.x,Y=this.y-J.y;return this.x=W*Q-Y*$+J.x,this.y=W*$+Y*Q+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class K8{constructor(J,Z,Q,$,W,Y,X,K,q){if(K8.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Z,Q,$,W,Y,X,K,q)}set(J,Z,Q,$,W,Y,X,K,q){let H=this.elements;return H[0]=J,H[1]=$,H[2]=X,H[3]=Z,H[4]=W,H[5]=K,H[6]=Q,H[7]=Y,H[8]=q,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Z=this.elements,Q=J.elements;return Z[0]=Q[0],Z[1]=Q[1],Z[2]=Q[2],Z[3]=Q[3],Z[4]=Q[4],Z[5]=Q[5],Z[6]=Q[6],Z[7]=Q[7],Z[8]=Q[8],this}extractBasis(J,Z,Q){return J.setFromMatrix3Column(this,0),Z.setFromMatrix3Column(this,1),Q.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Z=J.elements;return this.set(Z[0],Z[4],Z[8],Z[1],Z[5],Z[9],Z[2],Z[6],Z[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let Q=J.elements,$=Z.elements,W=this.elements,Y=Q[0],X=Q[3],K=Q[6],q=Q[1],H=Q[4],U=Q[7],G=Q[2],V=Q[5],D=Q[8],O=$[0],R=$[3],E=$[6],F=$[1],_=$[4],N=$[7],z=$[2],A=$[5],P=$[8];return W[0]=Y*O+X*F+K*z,W[3]=Y*R+X*_+K*A,W[6]=Y*E+X*N+K*P,W[1]=q*O+H*F+U*z,W[4]=q*R+H*_+U*A,W[7]=q*E+H*N+U*P,W[2]=G*O+V*F+D*z,W[5]=G*R+V*_+D*A,W[8]=G*E+V*N+D*P,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[3]*=J,Z[6]*=J,Z[1]*=J,Z[4]*=J,Z[7]*=J,Z[2]*=J,Z[5]*=J,Z[8]*=J,this}determinant(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],X=J[5],K=J[6],q=J[7],H=J[8];return Z*Y*H-Z*X*q-Q*W*H+Q*X*K+$*W*q-$*Y*K}invert(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],X=J[5],K=J[6],q=J[7],H=J[8],U=H*Y-X*q,G=X*K-H*W,V=q*W-Y*K,D=Z*U+Q*G+$*V;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let O=1/D;return J[0]=U*O,J[1]=($*q-H*Q)*O,J[2]=(X*Q-$*Y)*O,J[3]=G*O,J[4]=(H*Z-$*K)*O,J[5]=($*W-X*Z)*O,J[6]=V*O,J[7]=(Q*K-q*Z)*O,J[8]=(Y*Z-Q*W)*O,this}transpose(){let J,Z=this.elements;return J=Z[1],Z[1]=Z[3],Z[3]=J,J=Z[2],Z[2]=Z[6],Z[6]=J,J=Z[5],Z[5]=Z[7],Z[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Z=this.elements;return J[0]=Z[0],J[1]=Z[3],J[2]=Z[6],J[3]=Z[1],J[4]=Z[4],J[5]=Z[7],J[6]=Z[2],J[7]=Z[5],J[8]=Z[8],this}setUvTransform(J,Z,Q,$,W,Y,X){let K=Math.cos(W),q=Math.sin(W);return this.set(Q*K,Q*q,-Q*(K*Y+q*X)+Y+J,-$*q,$*K,-$*(-q*Y+K*X)+X+Z,0,0,1),this}scale(J,Z){return this.premultiply(dJ.makeScale(J,Z)),this}rotate(J){return this.premultiply(dJ.makeRotation(-J)),this}translate(J,Z){return this.premultiply(dJ.makeTranslation(J,Z)),this}makeTranslation(J,Z){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Z,0,0,1);return this}makeRotation(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,-Q,0,Q,Z,0,0,0,1),this}makeScale(J,Z){return this.set(J,0,0,0,Z,0,0,0,1),this}equals(J){let Z=this.elements,Q=J.elements;for(let $=0;$<9;$++)if(Z[$]!==Q[$])return!1;return!0}fromArray(J,Z=0){for(let Q=0;Q<9;Q++)this.elements[Q]=J[Q+Z];return this}toArray(J=[],Z=0){let Q=this.elements;return J[Z]=Q[0],J[Z+1]=Q[1],J[Z+2]=Q[2],J[Z+3]=Q[3],J[Z+4]=Q[4],J[Z+5]=Q[5],J[Z+6]=Q[6],J[Z+7]=Q[7],J[Z+8]=Q[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var dJ=new K8;function g$(J){for(let Z=J.length-1;Z>=0;--Z)if(J[Z]>=65535)return!0;return!1}function XJ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function k4(){let J=XJ("canvas");return J.style.display="block",J}var _Q={};function c9(J){if(J in _Q)return;_Q[J]=!0,console.warn(J)}function w4(J,Z,Q){return new Promise(function($,W){function Y(){switch(J.clientWaitSync(Z,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout(Y,Q);break;default:$()}}setTimeout(Y,Q)})}function T4(J){let Z=J.elements;Z[2]=0.5*Z[2]+0.5*Z[3],Z[6]=0.5*Z[6]+0.5*Z[7],Z[10]=0.5*Z[10]+0.5*Z[11],Z[14]=0.5*Z[14]+0.5*Z[15]}function S4(J){let Z=J.elements;if(Z[11]===-1)Z[10]=-Z[10]-1,Z[14]=-Z[14];else Z[10]=-Z[10],Z[14]=-Z[14]+1}var G8={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(J,Z,Q){if(this.enabled===!1||Z===Q||!Z||!Q)return J;if(this.spaces[Z].transfer==="srgb")J.r=J6(J.r),J.g=J6(J.g),J.b=J6(J.b);if(this.spaces[Z].primaries!==this.spaces[Q].primaries)J.applyMatrix3(this.spaces[Z].toXYZ),J.applyMatrix3(this.spaces[Q].fromXYZ);if(this.spaces[Q].transfer==="srgb")J.r=R9(J.r),J.g=R9(J.g),J.b=R9(J.b);return J},fromWorkingColorSpace:function(J,Z){return this.convert(J,this.workingColorSpace,Z)},toWorkingColorSpace:function(J,Z){return this.convert(J,Z,this.workingColorSpace)},getPrimaries:function(J){return this.spaces[J].primaries},getTransfer:function(J){if(J==="")return"linear";return this.spaces[J].transfer},getLuminanceCoefficients:function(J,Z=this.workingColorSpace){return J.fromArray(this.spaces[Z].luminanceCoefficients)},define:function(J){Object.assign(this.spaces,J)},_getMatrix:function(J,Z,Q){return J.copy(this.spaces[Z].toXYZ).multiply(this.spaces[Q].fromXYZ)},_getDrawingBufferColorSpace:function(J){return this.spaces[J].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(J=this.workingColorSpace){return this.spaces[J].workingColorSpaceConfig.unpackColorSpace}};function J6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function R9(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var LQ=[0.64,0.33,0.3,0.6,0.15,0.06],CQ=[0.2126,0.7152,0.0722],PQ=[0.3127,0.329],AQ=new K8().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),IQ=new K8().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);G8.define({["srgb-linear"]:{primaries:LQ,whitePoint:PQ,transfer:"linear",toXYZ:AQ,fromXYZ:IQ,luminanceCoefficients:CQ,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:LQ,whitePoint:PQ,transfer:"srgb",toXYZ:AQ,fromXYZ:IQ,luminanceCoefficients:CQ,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var t6;class u${static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(t6===void 0)t6=XJ("canvas");t6.width=J.width,t6.height=J.height;let Q=t6.getContext("2d");if(J instanceof ImageData)Q.putImageData(J,0,0);else Q.drawImage(J,0,0,J.width,J.height);Z=t6}if(Z.width>2048||Z.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Z.toDataURL("image/jpeg",0.6);else return Z.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Z=XJ("canvas");Z.width=J.width,Z.height=J.height;let Q=Z.getContext("2d");Q.drawImage(J,0,0,J.width,J.height);let $=Q.getImageData(0,0,J.width,J.height),W=$.data;for(let Y=0;Y<W.length;Y++)W[Y]=J6(W[Y]/255)*255;return Q.putImageData($,0,0),Z}else if(J.data){let Z=J.data.slice(0);for(let Q=0;Q<Z.length;Q++)if(Z instanceof Uint8Array||Z instanceof Uint8ClampedArray)Z[Q]=Math.floor(J6(Z[Q]/255)*255);else Z[Q]=J6(Z[Q]);return{data:Z,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var v4=0;class TZ{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v4++}),this.uuid=d5(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Q={uuid:this.uuid,url:""},$=this.data;if($!==null){let W;if(Array.isArray($)){W=[];for(let Y=0,X=$.length;Y<X;Y++)if($[Y].isDataTexture)W.push(cJ($[Y].image));else W.push(cJ($[Y]))}else W=cJ($);Q.url=W}if(!Z)J.images[this.uuid]=Q;return Q}}function cJ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return u$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var j4=0;class J5 extends h6{constructor(J=J5.DEFAULT_IMAGE,Z=J5.DEFAULT_MAPPING,Q=1001,$=1001,W=1006,Y=1008,X=1023,K=1009,q=J5.DEFAULT_ANISOTROPY,H=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:j4++}),this.uuid=d5(),this.name="",this.source=new TZ(J),this.mipmaps=[],this.mapping=Z,this.channel=0,this.wrapS=Q,this.wrapT=$,this.magFilter=W,this.minFilter=Y,this.anisotropy=q,this.format=X,this.internalFormat=null,this.type=K,this.offset=new e(0,0),this.repeat=new e(1,1),this.center=new e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K8,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=H,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Q={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Q.userData=this.userData;if(!Z)J.textures[this.uuid]=Q;return Q}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}J5.DEFAULT_IMAGE=null;J5.DEFAULT_MAPPING=300;J5.DEFAULT_ANISOTROPY=1;class C8{constructor(J=0,Z=0,Q=0,$=1){C8.prototype.isVector4=!0,this.x=J,this.y=Z,this.z=Q,this.w=$}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Z,Q,$){return this.x=J,this.y=Z,this.z=Q,this.w=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;case 3:this.w=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this.w=J.w+Z.w,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this.w+=J.w*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this.w=J.w-Z.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Z=this.x,Q=this.y,$=this.z,W=this.w,Y=J.elements;return this.x=Y[0]*Z+Y[4]*Q+Y[8]*$+Y[12]*W,this.y=Y[1]*Z+Y[5]*Q+Y[9]*$+Y[13]*W,this.z=Y[2]*Z+Y[6]*Q+Y[10]*$+Y[14]*W,this.w=Y[3]*Z+Y[7]*Q+Y[11]*$+Y[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Z=Math.sqrt(1-J.w*J.w);if(Z<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Z,this.y=J.y/Z,this.z=J.z/Z;return this}setAxisAngleFromRotationMatrix(J){let Z,Q,$,W,Y=0.01,X=0.1,K=J.elements,q=K[0],H=K[4],U=K[8],G=K[1],V=K[5],D=K[9],O=K[2],R=K[6],E=K[10];if(Math.abs(H-G)<0.01&&Math.abs(U-O)<0.01&&Math.abs(D-R)<0.01){if(Math.abs(H+G)<0.1&&Math.abs(U+O)<0.1&&Math.abs(D+R)<0.1&&Math.abs(q+V+E-3)<0.1)return this.set(1,0,0,0),this;Z=Math.PI;let _=(q+1)/2,N=(V+1)/2,z=(E+1)/2,A=(H+G)/4,P=(U+O)/4,C=(D+R)/4;if(_>N&&_>z)if(_<0.01)Q=0,$=0.707106781,W=0.707106781;else Q=Math.sqrt(_),$=A/Q,W=P/Q;else if(N>z)if(N<0.01)Q=0.707106781,$=0,W=0.707106781;else $=Math.sqrt(N),Q=A/$,W=C/$;else if(z<0.01)Q=0.707106781,$=0.707106781,W=0;else W=Math.sqrt(z),Q=P/W,$=C/W;return this.set(Q,$,W,Z),this}let F=Math.sqrt((R-D)*(R-D)+(U-O)*(U-O)+(G-H)*(G-H));if(Math.abs(F)<0.001)F=1;return this.x=(R-D)/F,this.y=(U-O)/F,this.z=(G-H)/F,this.w=Math.acos((q+V+E-1)/2),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this.w=Z[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this.z=Math.max(J.z,Math.min(Z.z,this.z)),this.w=Math.max(J.w,Math.min(Z.w,this.w)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this.z=Math.max(J,Math.min(Z,this.z)),this.w=Math.max(J,Math.min(Z,this.w)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this.w+=(J.w-this.w)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this.z=J.z+(Z.z-J.z)*Q,this.w=J.w+(Z.w-J.w)*Q,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this.w=J[Z+3],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J[Z+3]=this.w,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this.w=J.getW(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class m$ extends h6{constructor(J=1,Z=1,Q={}){super();this.isRenderTarget=!0,this.width=J,this.height=Z,this.depth=1,this.scissor=new C8(0,0,J,Z),this.scissorTest=!1,this.viewport=new C8(0,0,J,Z);let $={width:J,height:Z,depth:1};Q=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},Q);let W=new J5($,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace);W.flipY=!1,W.generateMipmaps=Q.generateMipmaps,W.internalFormat=Q.internalFormat,this.textures=[];let Y=Q.count;for(let X=0;X<Y;X++)this.textures[X]=W.clone(),this.textures[X].isRenderTargetTexture=!0;this.depthBuffer=Q.depthBuffer,this.stencilBuffer=Q.stencilBuffer,this.resolveDepthBuffer=Q.resolveDepthBuffer,this.resolveStencilBuffer=Q.resolveStencilBuffer,this.depthTexture=Q.depthTexture,this.samples=Q.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}setSize(J,Z,Q=1){if(this.width!==J||this.height!==Z||this.depth!==Q){this.width=J,this.height=Z,this.depth=Q;for(let $=0,W=this.textures.length;$<W;$++)this.textures[$].image.width=J,this.textures[$].image.height=Z,this.textures[$].image.depth=Q;this.dispose()}this.viewport.set(0,0,J,Z),this.scissor.set(0,0,J,Z)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++)this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0;let Z=Object.assign({},J.texture.image);if(this.texture.source=new TZ(Z),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Z5 extends m${constructor(J=1,Z=1,Q={}){super(J,Z,Q);this.isWebGLRenderTarget=!0}}class SZ extends J5{constructor(J=null,Z=1,Q=1,$=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Z,height:Q,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class l$ extends J5{constructor(J=null,Z=1,Q=1,$=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Z,height:Q,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class b6{constructor(J=0,Z=0,Q=0,$=1){this.isQuaternion=!0,this._x=J,this._y=Z,this._z=Q,this._w=$}static slerpFlat(J,Z,Q,$,W,Y,X){let K=Q[$+0],q=Q[$+1],H=Q[$+2],U=Q[$+3],G=W[Y+0],V=W[Y+1],D=W[Y+2],O=W[Y+3];if(X===0){J[Z+0]=K,J[Z+1]=q,J[Z+2]=H,J[Z+3]=U;return}if(X===1){J[Z+0]=G,J[Z+1]=V,J[Z+2]=D,J[Z+3]=O;return}if(U!==O||K!==G||q!==V||H!==D){let R=1-X,E=K*G+q*V+H*D+U*O,F=E>=0?1:-1,_=1-E*E;if(_>Number.EPSILON){let z=Math.sqrt(_),A=Math.atan2(z,E*F);R=Math.sin(R*A)/z,X=Math.sin(X*A)/z}let N=X*F;if(K=K*R+G*N,q=q*R+V*N,H=H*R+D*N,U=U*R+O*N,R===1-X){let z=1/Math.sqrt(K*K+q*q+H*H+U*U);K*=z,q*=z,H*=z,U*=z}}J[Z]=K,J[Z+1]=q,J[Z+2]=H,J[Z+3]=U}static multiplyQuaternionsFlat(J,Z,Q,$,W,Y){let X=Q[$],K=Q[$+1],q=Q[$+2],H=Q[$+3],U=W[Y],G=W[Y+1],V=W[Y+2],D=W[Y+3];return J[Z]=X*D+H*U+K*V-q*G,J[Z+1]=K*D+H*G+q*U-X*V,J[Z+2]=q*D+H*V+X*G-K*U,J[Z+3]=H*D-X*U-K*G-q*V,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Z,Q,$){return this._x=J,this._y=Z,this._z=Q,this._w=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Z=!0){let{_x:Q,_y:$,_z:W,_order:Y}=J,X=Math.cos,K=Math.sin,q=X(Q/2),H=X($/2),U=X(W/2),G=K(Q/2),V=K($/2),D=K(W/2);switch(Y){case"XYZ":this._x=G*H*U+q*V*D,this._y=q*V*U-G*H*D,this._z=q*H*D+G*V*U,this._w=q*H*U-G*V*D;break;case"YXZ":this._x=G*H*U+q*V*D,this._y=q*V*U-G*H*D,this._z=q*H*D-G*V*U,this._w=q*H*U+G*V*D;break;case"ZXY":this._x=G*H*U-q*V*D,this._y=q*V*U+G*H*D,this._z=q*H*D+G*V*U,this._w=q*H*U-G*V*D;break;case"ZYX":this._x=G*H*U-q*V*D,this._y=q*V*U+G*H*D,this._z=q*H*D-G*V*U,this._w=q*H*U+G*V*D;break;case"YZX":this._x=G*H*U+q*V*D,this._y=q*V*U+G*H*D,this._z=q*H*D-G*V*U,this._w=q*H*U-G*V*D;break;case"XZY":this._x=G*H*U-q*V*D,this._y=q*V*U-G*H*D,this._z=q*H*D+G*V*U,this._w=q*H*U+G*V*D;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+Y)}if(Z===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Z){let Q=Z/2,$=Math.sin(Q);return this._x=J.x*$,this._y=J.y*$,this._z=J.z*$,this._w=Math.cos(Q),this._onChangeCallback(),this}setFromRotationMatrix(J){let Z=J.elements,Q=Z[0],$=Z[4],W=Z[8],Y=Z[1],X=Z[5],K=Z[9],q=Z[2],H=Z[6],U=Z[10],G=Q+X+U;if(G>0){let V=0.5/Math.sqrt(G+1);this._w=0.25/V,this._x=(H-K)*V,this._y=(W-q)*V,this._z=(Y-$)*V}else if(Q>X&&Q>U){let V=2*Math.sqrt(1+Q-X-U);this._w=(H-K)/V,this._x=0.25*V,this._y=($+Y)/V,this._z=(W+q)/V}else if(X>U){let V=2*Math.sqrt(1+X-Q-U);this._w=(W-q)/V,this._x=($+Y)/V,this._y=0.25*V,this._z=(K+H)/V}else{let V=2*Math.sqrt(1+U-Q-X);this._w=(Y-$)/V,this._x=(W+q)/V,this._y=(K+H)/V,this._z=0.25*V}return this._onChangeCallback(),this}setFromUnitVectors(J,Z){let Q=J.dot(Z)+1;if(Q<Number.EPSILON)if(Q=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Q;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Q;else this._x=J.y*Z.z-J.z*Z.y,this._y=J.z*Z.x-J.x*Z.z,this._z=J.x*Z.y-J.y*Z.x,this._w=Q;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(a8(this.dot(J),-1,1)))}rotateTowards(J,Z){let Q=this.angleTo(J);if(Q===0)return this;let $=Math.min(1,Z/Q);return this.slerp(J,$),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Z){let{_x:Q,_y:$,_z:W,_w:Y}=J,X=Z._x,K=Z._y,q=Z._z,H=Z._w;return this._x=Q*H+Y*X+$*q-W*K,this._y=$*H+Y*K+W*X-Q*q,this._z=W*H+Y*q+Q*K-$*X,this._w=Y*H-Q*X-$*K-W*q,this._onChangeCallback(),this}slerp(J,Z){if(Z===0)return this;if(Z===1)return this.copy(J);let Q=this._x,$=this._y,W=this._z,Y=this._w,X=Y*J._w+Q*J._x+$*J._y+W*J._z;if(X<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,X=-X;else this.copy(J);if(X>=1)return this._w=Y,this._x=Q,this._y=$,this._z=W,this;let K=1-X*X;if(K<=Number.EPSILON){let V=1-Z;return this._w=V*Y+Z*this._w,this._x=V*Q+Z*this._x,this._y=V*$+Z*this._y,this._z=V*W+Z*this._z,this.normalize(),this}let q=Math.sqrt(K),H=Math.atan2(q,X),U=Math.sin((1-Z)*H)/q,G=Math.sin(Z*H)/q;return this._w=Y*U+this._w*G,this._x=Q*U+this._x*G,this._y=$*U+this._y*G,this._z=W*U+this._z*G,this._onChangeCallback(),this}slerpQuaternions(J,Z,Q){return this.copy(J).slerp(Z,Q)}random(){let J=2*Math.PI*Math.random(),Z=2*Math.PI*Math.random(),Q=Math.random(),$=Math.sqrt(1-Q),W=Math.sqrt(Q);return this.set($*Math.sin(J),$*Math.cos(J),W*Math.sin(Z),W*Math.cos(Z))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Z=0){return this._x=J[Z],this._y=J[Z+1],this._z=J[Z+2],this._w=J[Z+3],this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._w,J}fromBufferAttribute(J,Z){return this._x=J.getX(Z),this._y=J.getY(Z),this._z=J.getZ(Z),this._w=J.getW(Z),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(J=0,Z=0,Q=0){k.prototype.isVector3=!0,this.x=J,this.y=Z,this.z=Q}set(J,Z,Q){if(Q===void 0)Q=this.z;return this.x=J,this.y=Z,this.z=Q,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Z){return this.x=J.x*Z.x,this.y=J.y*Z.y,this.z=J.z*Z.z,this}applyEuler(J){return this.applyQuaternion(kQ.setFromEuler(J))}applyAxisAngle(J,Z){return this.applyQuaternion(kQ.setFromAxisAngle(J,Z))}applyMatrix3(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements;return this.x=W[0]*Z+W[3]*Q+W[6]*$,this.y=W[1]*Z+W[4]*Q+W[7]*$,this.z=W[2]*Z+W[5]*Q+W[8]*$,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements,Y=1/(W[3]*Z+W[7]*Q+W[11]*$+W[15]);return this.x=(W[0]*Z+W[4]*Q+W[8]*$+W[12])*Y,this.y=(W[1]*Z+W[5]*Q+W[9]*$+W[13])*Y,this.z=(W[2]*Z+W[6]*Q+W[10]*$+W[14])*Y,this}applyQuaternion(J){let Z=this.x,Q=this.y,$=this.z,W=J.x,Y=J.y,X=J.z,K=J.w,q=2*(Y*$-X*Q),H=2*(X*Z-W*$),U=2*(W*Q-Y*Z);return this.x=Z+K*q+Y*U-X*H,this.y=Q+K*H+X*q-W*U,this.z=$+K*U+W*H-Y*q,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements;return this.x=W[0]*Z+W[4]*Q+W[8]*$,this.y=W[1]*Z+W[5]*Q+W[9]*$,this.z=W[2]*Z+W[6]*Q+W[10]*$,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this.z=Math.max(J.z,Math.min(Z.z,this.z)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this.z=Math.max(J,Math.min(Z,this.z)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this.z=J.z+(Z.z-J.z)*Q,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Z){let{x:Q,y:$,z:W}=J,Y=Z.x,X=Z.y,K=Z.z;return this.x=$*K-W*X,this.y=W*Y-Q*K,this.z=Q*X-$*Y,this}projectOnVector(J){let Z=J.lengthSq();if(Z===0)return this.set(0,0,0);let Q=J.dot(this)/Z;return this.copy(J).multiplyScalar(Q)}projectOnPlane(J){return nJ.copy(this).projectOnVector(J),this.sub(nJ)}reflect(J){return this.sub(nJ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let Q=this.dot(J)/Z;return Math.acos(a8(Q,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,Q=this.y-J.y,$=this.z-J.z;return Z*Z+Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Z,Q){let $=Math.sin(Z)*J;return this.x=$*Math.sin(Q),this.y=Math.cos(Z)*J,this.z=$*Math.cos(Q),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Z,Q){return this.x=J*Math.sin(Z),this.y=Q,this.z=J*Math.cos(Z),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this}setFromMatrixScale(J){let Z=this.setFromMatrixColumn(J,0).length(),Q=this.setFromMatrixColumn(J,1).length(),$=this.setFromMatrixColumn(J,2).length();return this.x=Z,this.y=Q,this.z=$,this}setFromMatrixColumn(J,Z){return this.fromArray(J.elements,Z*4)}setFromMatrix3Column(J,Z){return this.fromArray(J.elements,Z*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Z=Math.random()*2-1,Q=Math.sqrt(1-Z*Z);return this.x=Q*Math.cos(J),this.y=Z,this.z=Q*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var nJ=new k,kQ=new b6;class R6{constructor(J=new k(1/0,1/0,1/0),Z=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Z}set(J,Z){return this.min.copy(J),this.max.copy(Z),this}setFromArray(J){this.makeEmpty();for(let Z=0,Q=J.length;Z<Q;Z+=3)this.expandByPoint(S5.fromArray(J,Z));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Z=0,Q=J.count;Z<Q;Z++)this.expandByPoint(S5.fromBufferAttribute(J,Z));return this}setFromPoints(J){this.makeEmpty();for(let Z=0,Q=J.length;Z<Q;Z++)this.expandByPoint(J[Z]);return this}setFromCenterAndSize(J,Z){let Q=S5.copy(Z).multiplyScalar(0.5);return this.min.copy(J).sub(Q),this.max.copy(J).add(Q),this}setFromObject(J,Z=!1){return this.makeEmpty(),this.expandByObject(J,Z)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Z=!1){J.updateWorldMatrix(!1,!1);let Q=J.geometry;if(Q!==void 0){let W=Q.getAttribute("position");if(Z===!0&&W!==void 0&&J.isInstancedMesh!==!0)for(let Y=0,X=W.count;Y<X;Y++){if(J.isMesh===!0)J.getVertexPosition(Y,S5);else S5.fromBufferAttribute(W,Y);S5.applyMatrix4(J.matrixWorld),this.expandByPoint(S5)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();I7.copy(J.boundingBox)}else{if(Q.boundingBox===null)Q.computeBoundingBox();I7.copy(Q.boundingBox)}I7.applyMatrix4(J.matrixWorld),this.union(I7)}}let $=J.children;for(let W=0,Y=$.length;W<Y;W++)this.expandByObject($[W],Z);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Z){return Z.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,S5),S5.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Z,Q;if(J.normal.x>0)Z=J.normal.x*this.min.x,Q=J.normal.x*this.max.x;else Z=J.normal.x*this.max.x,Q=J.normal.x*this.min.x;if(J.normal.y>0)Z+=J.normal.y*this.min.y,Q+=J.normal.y*this.max.y;else Z+=J.normal.y*this.max.y,Q+=J.normal.y*this.min.y;if(J.normal.z>0)Z+=J.normal.z*this.min.z,Q+=J.normal.z*this.max.z;else Z+=J.normal.z*this.max.z,Q+=J.normal.z*this.min.z;return Z<=-J.constant&&Q>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(y9),k7.subVectors(this.max,y9),e6.subVectors(J.a,y9),J9.subVectors(J.b,y9),Z9.subVectors(J.c,y9),U6.subVectors(J9,e6),V6.subVectors(Z9,J9),k6.subVectors(e6,Z9);let Z=[0,-U6.z,U6.y,0,-V6.z,V6.y,0,-k6.z,k6.y,U6.z,0,-U6.x,V6.z,0,-V6.x,k6.z,0,-k6.x,-U6.y,U6.x,0,-V6.y,V6.x,0,-k6.y,k6.x,0];if(!sJ(Z,e6,J9,Z9,k7))return!1;if(Z=[1,0,0,0,1,0,0,0,1],!sJ(Z,e6,J9,Z9,k7))return!1;return w7.crossVectors(U6,V6),Z=[w7.x,w7.y,w7.z],sJ(Z,e6,J9,Z9,k7)}clampPoint(J,Z){return Z.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,S5).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(S5).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return o5[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),o5[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),o5[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),o5[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),o5[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),o5[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),o5[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),o5[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(o5),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var o5=[new k,new k,new k,new k,new k,new k,new k,new k],S5=new k,I7=new R6,e6=new k,J9=new k,Z9=new k,U6=new k,V6=new k,k6=new k,y9=new k,k7=new k,w7=new k,w6=new k;function sJ(J,Z,Q,$,W){for(let Y=0,X=J.length-3;Y<=X;Y+=3){w6.fromArray(J,Y);let K=W.x*Math.abs(w6.x)+W.y*Math.abs(w6.y)+W.z*Math.abs(w6.z),q=Z.dot(w6),H=Q.dot(w6),U=$.dot(w6);if(Math.max(-Math.max(q,H,U),Math.min(q,H,U))>K)return!1}return!0}var y4=new R6,f9=new k,iJ=new k;class M6{constructor(J=new k,Z=-1){this.isSphere=!0,this.center=J,this.radius=Z}set(J,Z){return this.center.copy(J),this.radius=Z,this}setFromPoints(J,Z){let Q=this.center;if(Z!==void 0)Q.copy(Z);else y4.setFromPoints(J).getCenter(Q);let $=0;for(let W=0,Y=J.length;W<Y;W++)$=Math.max($,Q.distanceToSquared(J[W]));return this.radius=Math.sqrt($),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Z=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Z*Z}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Z){let Q=this.center.distanceToSquared(J);if(Z.copy(J),Q>this.radius*this.radius)Z.sub(this.center).normalize(),Z.multiplyScalar(this.radius).add(this.center);return Z}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;f9.subVectors(J,this.center);let Z=f9.lengthSq();if(Z>this.radius*this.radius){let Q=Math.sqrt(Z),$=(Q-this.radius)*0.5;this.center.addScaledVector(f9,$/Q),this.radius+=$}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else iJ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(f9.copy(J.center).add(iJ)),this.expandByPoint(f9.copy(J.center).sub(iJ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var a5=new k,oJ=new k,T7=new k,G6=new k,aJ=new k,S7=new k,rJ=new k;class W7{constructor(J=new k,Z=new k(0,0,-1)){this.origin=J,this.direction=Z}set(J,Z){return this.origin.copy(J),this.direction.copy(Z),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Z){return Z.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,a5)),this}closestPointToPoint(J,Z){Z.subVectors(J,this.origin);let Q=Z.dot(this.direction);if(Q<0)return Z.copy(this.origin);return Z.copy(this.origin).addScaledVector(this.direction,Q)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Z=a5.subVectors(J,this.origin).dot(this.direction);if(Z<0)return this.origin.distanceToSquared(J);return a5.copy(this.origin).addScaledVector(this.direction,Z),a5.distanceToSquared(J)}distanceSqToSegment(J,Z,Q,$){oJ.copy(J).add(Z).multiplyScalar(0.5),T7.copy(Z).sub(J).normalize(),G6.copy(this.origin).sub(oJ);let W=J.distanceTo(Z)*0.5,Y=-this.direction.dot(T7),X=G6.dot(this.direction),K=-G6.dot(T7),q=G6.lengthSq(),H=Math.abs(1-Y*Y),U,G,V,D;if(H>0)if(U=Y*K-X,G=Y*X-K,D=W*H,U>=0)if(G>=-D)if(G<=D){let O=1/H;U*=O,G*=O,V=U*(U+Y*G+2*X)+G*(Y*U+G+2*K)+q}else G=W,U=Math.max(0,-(Y*G+X)),V=-U*U+G*(G+2*K)+q;else G=-W,U=Math.max(0,-(Y*G+X)),V=-U*U+G*(G+2*K)+q;else if(G<=-D)U=Math.max(0,-(-Y*W+X)),G=U>0?-W:Math.min(Math.max(-W,-K),W),V=-U*U+G*(G+2*K)+q;else if(G<=D)U=0,G=Math.min(Math.max(-W,-K),W),V=G*(G+2*K)+q;else U=Math.max(0,-(Y*W+X)),G=U>0?W:Math.min(Math.max(-W,-K),W),V=-U*U+G*(G+2*K)+q;else G=Y>0?-W:W,U=Math.max(0,-(Y*G+X)),V=-U*U+G*(G+2*K)+q;if(Q)Q.copy(this.origin).addScaledVector(this.direction,U);if($)$.copy(oJ).addScaledVector(T7,G);return V}intersectSphere(J,Z){a5.subVectors(J.center,this.origin);let Q=a5.dot(this.direction),$=a5.dot(a5)-Q*Q,W=J.radius*J.radius;if($>W)return null;let Y=Math.sqrt(W-$),X=Q-Y,K=Q+Y;if(K<0)return null;if(X<0)return this.at(K,Z);return this.at(X,Z)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Z=J.normal.dot(this.direction);if(Z===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Q=-(this.origin.dot(J.normal)+J.constant)/Z;return Q>=0?Q:null}intersectPlane(J,Z){let Q=this.distanceToPlane(J);if(Q===null)return null;return this.at(Q,Z)}intersectsPlane(J){let Z=J.distanceToPoint(this.origin);if(Z===0)return!0;if(J.normal.dot(this.direction)*Z<0)return!0;return!1}intersectBox(J,Z){let Q,$,W,Y,X,K,q=1/this.direction.x,H=1/this.direction.y,U=1/this.direction.z,G=this.origin;if(q>=0)Q=(J.min.x-G.x)*q,$=(J.max.x-G.x)*q;else Q=(J.max.x-G.x)*q,$=(J.min.x-G.x)*q;if(H>=0)W=(J.min.y-G.y)*H,Y=(J.max.y-G.y)*H;else W=(J.max.y-G.y)*H,Y=(J.min.y-G.y)*H;if(Q>Y||W>$)return null;if(W>Q||isNaN(Q))Q=W;if(Y<$||isNaN($))$=Y;if(U>=0)X=(J.min.z-G.z)*U,K=(J.max.z-G.z)*U;else X=(J.max.z-G.z)*U,K=(J.min.z-G.z)*U;if(Q>K||X>$)return null;if(X>Q||Q!==Q)Q=X;if(K<$||$!==$)$=K;if($<0)return null;return this.at(Q>=0?Q:$,Z)}intersectsBox(J){return this.intersectBox(J,a5)!==null}intersectTriangle(J,Z,Q,$,W){aJ.subVectors(Z,J),S7.subVectors(Q,J),rJ.crossVectors(aJ,S7);let Y=this.direction.dot(rJ),X;if(Y>0){if($)return null;X=1}else if(Y<0)X=-1,Y=-Y;else return null;G6.subVectors(this.origin,J);let K=X*this.direction.dot(S7.crossVectors(G6,S7));if(K<0)return null;let q=X*this.direction.dot(aJ.cross(G6));if(q<0)return null;if(K+q>Y)return null;let H=-X*G6.dot(rJ);if(H<0)return null;return this.at(H/Y,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class N8{constructor(J,Z,Q,$,W,Y,X,K,q,H,U,G,V,D,O,R){if(N8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Z,Q,$,W,Y,X,K,q,H,U,G,V,D,O,R)}set(J,Z,Q,$,W,Y,X,K,q,H,U,G,V,D,O,R){let E=this.elements;return E[0]=J,E[4]=Z,E[8]=Q,E[12]=$,E[1]=W,E[5]=Y,E[9]=X,E[13]=K,E[2]=q,E[6]=H,E[10]=U,E[14]=G,E[3]=V,E[7]=D,E[11]=O,E[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new N8().fromArray(this.elements)}copy(J){let Z=this.elements,Q=J.elements;return Z[0]=Q[0],Z[1]=Q[1],Z[2]=Q[2],Z[3]=Q[3],Z[4]=Q[4],Z[5]=Q[5],Z[6]=Q[6],Z[7]=Q[7],Z[8]=Q[8],Z[9]=Q[9],Z[10]=Q[10],Z[11]=Q[11],Z[12]=Q[12],Z[13]=Q[13],Z[14]=Q[14],Z[15]=Q[15],this}copyPosition(J){let Z=this.elements,Q=J.elements;return Z[12]=Q[12],Z[13]=Q[13],Z[14]=Q[14],this}setFromMatrix3(J){let Z=J.elements;return this.set(Z[0],Z[3],Z[6],0,Z[1],Z[4],Z[7],0,Z[2],Z[5],Z[8],0,0,0,0,1),this}extractBasis(J,Z,Q){return J.setFromMatrixColumn(this,0),Z.setFromMatrixColumn(this,1),Q.setFromMatrixColumn(this,2),this}makeBasis(J,Z,Q){return this.set(J.x,Z.x,Q.x,0,J.y,Z.y,Q.y,0,J.z,Z.z,Q.z,0,0,0,0,1),this}extractRotation(J){let Z=this.elements,Q=J.elements,$=1/Q9.setFromMatrixColumn(J,0).length(),W=1/Q9.setFromMatrixColumn(J,1).length(),Y=1/Q9.setFromMatrixColumn(J,2).length();return Z[0]=Q[0]*$,Z[1]=Q[1]*$,Z[2]=Q[2]*$,Z[3]=0,Z[4]=Q[4]*W,Z[5]=Q[5]*W,Z[6]=Q[6]*W,Z[7]=0,Z[8]=Q[8]*Y,Z[9]=Q[9]*Y,Z[10]=Q[10]*Y,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromEuler(J){let Z=this.elements,Q=J.x,$=J.y,W=J.z,Y=Math.cos(Q),X=Math.sin(Q),K=Math.cos($),q=Math.sin($),H=Math.cos(W),U=Math.sin(W);if(J.order==="XYZ"){let G=Y*H,V=Y*U,D=X*H,O=X*U;Z[0]=K*H,Z[4]=-K*U,Z[8]=q,Z[1]=V+D*q,Z[5]=G-O*q,Z[9]=-X*K,Z[2]=O-G*q,Z[6]=D+V*q,Z[10]=Y*K}else if(J.order==="YXZ"){let G=K*H,V=K*U,D=q*H,O=q*U;Z[0]=G+O*X,Z[4]=D*X-V,Z[8]=Y*q,Z[1]=Y*U,Z[5]=Y*H,Z[9]=-X,Z[2]=V*X-D,Z[6]=O+G*X,Z[10]=Y*K}else if(J.order==="ZXY"){let G=K*H,V=K*U,D=q*H,O=q*U;Z[0]=G-O*X,Z[4]=-Y*U,Z[8]=D+V*X,Z[1]=V+D*X,Z[5]=Y*H,Z[9]=O-G*X,Z[2]=-Y*q,Z[6]=X,Z[10]=Y*K}else if(J.order==="ZYX"){let G=Y*H,V=Y*U,D=X*H,O=X*U;Z[0]=K*H,Z[4]=D*q-V,Z[8]=G*q+O,Z[1]=K*U,Z[5]=O*q+G,Z[9]=V*q-D,Z[2]=-q,Z[6]=X*K,Z[10]=Y*K}else if(J.order==="YZX"){let G=Y*K,V=Y*q,D=X*K,O=X*q;Z[0]=K*H,Z[4]=O-G*U,Z[8]=D*U+V,Z[1]=U,Z[5]=Y*H,Z[9]=-X*H,Z[2]=-q*H,Z[6]=V*U+D,Z[10]=G-O*U}else if(J.order==="XZY"){let G=Y*K,V=Y*q,D=X*K,O=X*q;Z[0]=K*H,Z[4]=-U,Z[8]=q*H,Z[1]=G*U+O,Z[5]=Y*H,Z[9]=V*U-D,Z[2]=D*U-V,Z[6]=X*H,Z[10]=O*U+G}return Z[3]=0,Z[7]=0,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromQuaternion(J){return this.compose(f4,J,x4)}lookAt(J,Z,Q){let $=this.elements;if(D5.subVectors(J,Z),D5.lengthSq()===0)D5.z=1;if(D5.normalize(),F6.crossVectors(Q,D5),F6.lengthSq()===0){if(Math.abs(Q.z)===1)D5.x+=0.0001;else D5.z+=0.0001;D5.normalize(),F6.crossVectors(Q,D5)}return F6.normalize(),v7.crossVectors(D5,F6),$[0]=F6.x,$[4]=v7.x,$[8]=D5.x,$[1]=F6.y,$[5]=v7.y,$[9]=D5.y,$[2]=F6.z,$[6]=v7.z,$[10]=D5.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let Q=J.elements,$=Z.elements,W=this.elements,Y=Q[0],X=Q[4],K=Q[8],q=Q[12],H=Q[1],U=Q[5],G=Q[9],V=Q[13],D=Q[2],O=Q[6],R=Q[10],E=Q[14],F=Q[3],_=Q[7],N=Q[11],z=Q[15],A=$[0],P=$[4],C=$[8],S=$[12],L=$[1],M=$[5],T=$[9],j=$[13],y=$[2],h=$[6],s=$[10],n=$[14],q0=$[3],l=$[7],J0=$[11],_0=$[15];return W[0]=Y*A+X*L+K*y+q*q0,W[4]=Y*P+X*M+K*h+q*l,W[8]=Y*C+X*T+K*s+q*J0,W[12]=Y*S+X*j+K*n+q*_0,W[1]=H*A+U*L+G*y+V*q0,W[5]=H*P+U*M+G*h+V*l,W[9]=H*C+U*T+G*s+V*J0,W[13]=H*S+U*j+G*n+V*_0,W[2]=D*A+O*L+R*y+E*q0,W[6]=D*P+O*M+R*h+E*l,W[10]=D*C+O*T+R*s+E*J0,W[14]=D*S+O*j+R*n+E*_0,W[3]=F*A+_*L+N*y+z*q0,W[7]=F*P+_*M+N*h+z*l,W[11]=F*C+_*T+N*s+z*J0,W[15]=F*S+_*j+N*n+z*_0,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[4]*=J,Z[8]*=J,Z[12]*=J,Z[1]*=J,Z[5]*=J,Z[9]*=J,Z[13]*=J,Z[2]*=J,Z[6]*=J,Z[10]*=J,Z[14]*=J,Z[3]*=J,Z[7]*=J,Z[11]*=J,Z[15]*=J,this}determinant(){let J=this.elements,Z=J[0],Q=J[4],$=J[8],W=J[12],Y=J[1],X=J[5],K=J[9],q=J[13],H=J[2],U=J[6],G=J[10],V=J[14],D=J[3],O=J[7],R=J[11],E=J[15];return D*(+W*K*U-$*q*U-W*X*G+Q*q*G+$*X*V-Q*K*V)+O*(+Z*K*V-Z*q*G+W*Y*G-$*Y*V+$*q*H-W*K*H)+R*(+Z*q*U-Z*X*V-W*Y*U+Q*Y*V+W*X*H-Q*q*H)+E*(-$*X*H-Z*K*U+Z*X*G+$*Y*U-Q*Y*G+Q*K*H)}transpose(){let J=this.elements,Z;return Z=J[1],J[1]=J[4],J[4]=Z,Z=J[2],J[2]=J[8],J[8]=Z,Z=J[6],J[6]=J[9],J[9]=Z,Z=J[3],J[3]=J[12],J[12]=Z,Z=J[7],J[7]=J[13],J[13]=Z,Z=J[11],J[11]=J[14],J[14]=Z,this}setPosition(J,Z,Q){let $=this.elements;if(J.isVector3)$[12]=J.x,$[13]=J.y,$[14]=J.z;else $[12]=J,$[13]=Z,$[14]=Q;return this}invert(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],X=J[5],K=J[6],q=J[7],H=J[8],U=J[9],G=J[10],V=J[11],D=J[12],O=J[13],R=J[14],E=J[15],F=U*R*q-O*G*q+O*K*V-X*R*V-U*K*E+X*G*E,_=D*G*q-H*R*q-D*K*V+Y*R*V+H*K*E-Y*G*E,N=H*O*q-D*U*q+D*X*V-Y*O*V-H*X*E+Y*U*E,z=D*U*K-H*O*K-D*X*G+Y*O*G+H*X*R-Y*U*R,A=Z*F+Q*_+$*N+W*z;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return J[0]=F*P,J[1]=(O*G*W-U*R*W-O*$*V+Q*R*V+U*$*E-Q*G*E)*P,J[2]=(X*R*W-O*K*W+O*$*q-Q*R*q-X*$*E+Q*K*E)*P,J[3]=(U*K*W-X*G*W-U*$*q+Q*G*q+X*$*V-Q*K*V)*P,J[4]=_*P,J[5]=(H*R*W-D*G*W+D*$*V-Z*R*V-H*$*E+Z*G*E)*P,J[6]=(D*K*W-Y*R*W-D*$*q+Z*R*q+Y*$*E-Z*K*E)*P,J[7]=(Y*G*W-H*K*W+H*$*q-Z*G*q-Y*$*V+Z*K*V)*P,J[8]=N*P,J[9]=(D*U*W-H*O*W-D*Q*V+Z*O*V+H*Q*E-Z*U*E)*P,J[10]=(Y*O*W-D*X*W+D*Q*q-Z*O*q-Y*Q*E+Z*X*E)*P,J[11]=(H*X*W-Y*U*W-H*Q*q+Z*U*q+Y*Q*V-Z*X*V)*P,J[12]=z*P,J[13]=(H*O*$-D*U*$+D*Q*G-Z*O*G-H*Q*R+Z*U*R)*P,J[14]=(D*X*$-Y*O*$-D*Q*K+Z*O*K+Y*Q*R-Z*X*R)*P,J[15]=(Y*U*$-H*X*$+H*Q*K-Z*U*K-Y*Q*G+Z*X*G)*P,this}scale(J){let Z=this.elements,Q=J.x,$=J.y,W=J.z;return Z[0]*=Q,Z[4]*=$,Z[8]*=W,Z[1]*=Q,Z[5]*=$,Z[9]*=W,Z[2]*=Q,Z[6]*=$,Z[10]*=W,Z[3]*=Q,Z[7]*=$,Z[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Z=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Q=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],$=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Z,Q,$))}makeTranslation(J,Z,Q){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Z,0,0,1,Q,0,0,0,1);return this}makeRotationX(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(1,0,0,0,0,Z,-Q,0,0,Q,Z,0,0,0,0,1),this}makeRotationY(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,0,Q,0,0,1,0,0,-Q,0,Z,0,0,0,0,1),this}makeRotationZ(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,-Q,0,0,Q,Z,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Z){let Q=Math.cos(Z),$=Math.sin(Z),W=1-Q,Y=J.x,X=J.y,K=J.z,q=W*Y,H=W*X;return this.set(q*Y+Q,q*X-$*K,q*K+$*X,0,q*X+$*K,H*X+Q,H*K-$*Y,0,q*K-$*X,H*K+$*Y,W*K*K+Q,0,0,0,0,1),this}makeScale(J,Z,Q){return this.set(J,0,0,0,0,Z,0,0,0,0,Q,0,0,0,0,1),this}makeShear(J,Z,Q,$,W,Y){return this.set(1,Q,W,0,J,1,Y,0,Z,$,1,0,0,0,0,1),this}compose(J,Z,Q){let $=this.elements,W=Z._x,Y=Z._y,X=Z._z,K=Z._w,q=W+W,H=Y+Y,U=X+X,G=W*q,V=W*H,D=W*U,O=Y*H,R=Y*U,E=X*U,F=K*q,_=K*H,N=K*U,z=Q.x,A=Q.y,P=Q.z;return $[0]=(1-(O+E))*z,$[1]=(V+N)*z,$[2]=(D-_)*z,$[3]=0,$[4]=(V-N)*A,$[5]=(1-(G+E))*A,$[6]=(R+F)*A,$[7]=0,$[8]=(D+_)*P,$[9]=(R-F)*P,$[10]=(1-(G+O))*P,$[11]=0,$[12]=J.x,$[13]=J.y,$[14]=J.z,$[15]=1,this}decompose(J,Z,Q){let $=this.elements,W=Q9.set($[0],$[1],$[2]).length(),Y=Q9.set($[4],$[5],$[6]).length(),X=Q9.set($[8],$[9],$[10]).length();if(this.determinant()<0)W=-W;J.x=$[12],J.y=$[13],J.z=$[14],v5.copy(this);let q=1/W,H=1/Y,U=1/X;return v5.elements[0]*=q,v5.elements[1]*=q,v5.elements[2]*=q,v5.elements[4]*=H,v5.elements[5]*=H,v5.elements[6]*=H,v5.elements[8]*=U,v5.elements[9]*=U,v5.elements[10]*=U,Z.setFromRotationMatrix(v5),Q.x=W,Q.y=Y,Q.z=X,this}makePerspective(J,Z,Q,$,W,Y,X=2000){let K=this.elements,q=2*W/(Z-J),H=2*W/(Q-$),U=(Z+J)/(Z-J),G=(Q+$)/(Q-$),V,D;if(X===2000)V=-(Y+W)/(Y-W),D=-2*Y*W/(Y-W);else if(X===2001)V=-Y/(Y-W),D=-Y*W/(Y-W);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+X);return K[0]=q,K[4]=0,K[8]=U,K[12]=0,K[1]=0,K[5]=H,K[9]=G,K[13]=0,K[2]=0,K[6]=0,K[10]=V,K[14]=D,K[3]=0,K[7]=0,K[11]=-1,K[15]=0,this}makeOrthographic(J,Z,Q,$,W,Y,X=2000){let K=this.elements,q=1/(Z-J),H=1/(Q-$),U=1/(Y-W),G=(Z+J)*q,V=(Q+$)*H,D,O;if(X===2000)D=(Y+W)*U,O=-2*U;else if(X===2001)D=W*U,O=-1*U;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+X);return K[0]=2*q,K[4]=0,K[8]=0,K[12]=-G,K[1]=0,K[5]=2*H,K[9]=0,K[13]=-V,K[2]=0,K[6]=0,K[10]=O,K[14]=-D,K[3]=0,K[7]=0,K[11]=0,K[15]=1,this}equals(J){let Z=this.elements,Q=J.elements;for(let $=0;$<16;$++)if(Z[$]!==Q[$])return!1;return!0}fromArray(J,Z=0){for(let Q=0;Q<16;Q++)this.elements[Q]=J[Q+Z];return this}toArray(J=[],Z=0){let Q=this.elements;return J[Z]=Q[0],J[Z+1]=Q[1],J[Z+2]=Q[2],J[Z+3]=Q[3],J[Z+4]=Q[4],J[Z+5]=Q[5],J[Z+6]=Q[6],J[Z+7]=Q[7],J[Z+8]=Q[8],J[Z+9]=Q[9],J[Z+10]=Q[10],J[Z+11]=Q[11],J[Z+12]=Q[12],J[Z+13]=Q[13],J[Z+14]=Q[14],J[Z+15]=Q[15],J}}var Q9=new k,v5=new N8,f4=new k(0,0,0),x4=new k(1,1,1),F6=new k,v7=new k,D5=new k,wQ=new N8,TQ=new b6;class c5{constructor(J=0,Z=0,Q=0,$=c5.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Z,this._z=Q,this._order=$}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Z,Q,$=this._order){return this._x=J,this._y=Z,this._z=Q,this._order=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Z=this._order,Q=!0){let $=J.elements,W=$[0],Y=$[4],X=$[8],K=$[1],q=$[5],H=$[9],U=$[2],G=$[6],V=$[10];switch(Z){case"XYZ":if(this._y=Math.asin(a8(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-H,V),this._z=Math.atan2(-Y,W);else this._x=Math.atan2(G,q),this._z=0;break;case"YXZ":if(this._x=Math.asin(-a8(H,-1,1)),Math.abs(H)<0.9999999)this._y=Math.atan2(X,V),this._z=Math.atan2(K,q);else this._y=Math.atan2(-U,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(a8(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(-U,V),this._z=Math.atan2(-Y,q);else this._y=0,this._z=Math.atan2(K,W);break;case"ZYX":if(this._y=Math.asin(-a8(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(G,V),this._z=Math.atan2(K,W);else this._x=0,this._z=Math.atan2(-Y,q);break;case"YZX":if(this._z=Math.asin(a8(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(-H,q),this._y=Math.atan2(-U,W);else this._x=0,this._y=Math.atan2(X,V);break;case"XZY":if(this._z=Math.asin(-a8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(G,q),this._y=Math.atan2(X,W);else this._x=Math.atan2(-H,V),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Z)}if(this._order=Z,Q===!0)this._onChangeCallback();return this}setFromQuaternion(J,Z,Q){return wQ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(wQ,Z,Q)}setFromVector3(J,Z=this._order){return this.set(J.x,J.y,J.z,Z)}reorder(J){return TQ.setFromEuler(this),this.setFromQuaternion(TQ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}c5.DEFAULT_ORDER="XYZ";class RJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var h4=0,SQ=new k,$9=new b6,r5=new N8,j7=new k,x9=new k,b4=new k,p4=new b6,vQ=new k(1,0,0),jQ=new k(0,1,0),yQ=new k(0,0,1),fQ={type:"added"},g4={type:"removed"},W9={type:"childadded",child:null},tJ={type:"childremoved",child:null};class T8 extends h6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:h4++}),this.uuid=d5(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=T8.DEFAULT_UP.clone();let J=new k,Z=new c5,Q=new b6,$=new k(1,1,1);function W(){Q.setFromEuler(Z,!1)}function Y(){Z.setFromQuaternion(Q,void 0,!1)}Z._onChange(W),Q._onChange(Y),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Z},quaternion:{configurable:!0,enumerable:!0,value:Q},scale:{configurable:!0,enumerable:!0,value:$},modelViewMatrix:{value:new N8},normalMatrix:{value:new K8}}),this.matrix=new N8,this.matrixWorld=new N8,this.matrixAutoUpdate=T8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=T8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new RJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Z){this.quaternion.setFromAxisAngle(J,Z)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Z){return $9.setFromAxisAngle(J,Z),this.quaternion.multiply($9),this}rotateOnWorldAxis(J,Z){return $9.setFromAxisAngle(J,Z),this.quaternion.premultiply($9),this}rotateX(J){return this.rotateOnAxis(vQ,J)}rotateY(J){return this.rotateOnAxis(jQ,J)}rotateZ(J){return this.rotateOnAxis(yQ,J)}translateOnAxis(J,Z){return SQ.copy(J).applyQuaternion(this.quaternion),this.position.add(SQ.multiplyScalar(Z)),this}translateX(J){return this.translateOnAxis(vQ,J)}translateY(J){return this.translateOnAxis(jQ,J)}translateZ(J){return this.translateOnAxis(yQ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(r5.copy(this.matrixWorld).invert())}lookAt(J,Z,Q){if(J.isVector3)j7.copy(J);else j7.set(J,Z,Q);let $=this.parent;if(this.updateWorldMatrix(!0,!1),x9.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)r5.lookAt(x9,j7,this.up);else r5.lookAt(j7,x9,this.up);if(this.quaternion.setFromRotationMatrix(r5),$)r5.extractRotation($.matrixWorld),$9.setFromRotationMatrix(r5),this.quaternion.premultiply($9.invert())}add(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.add(arguments[Z]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(fQ),W9.child=J,this.dispatchEvent(W9),W9.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.remove(arguments[Q]);return this}let Z=this.children.indexOf(J);if(Z!==-1)J.parent=null,this.children.splice(Z,1),J.dispatchEvent(g4),tJ.child=J,this.dispatchEvent(tJ),tJ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),r5.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),r5.multiply(J.parent.matrixWorld);return J.applyMatrix4(r5),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(fQ),W9.child=J,this.dispatchEvent(W9),W9.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Z){if(this[J]===Z)return this;for(let Q=0,$=this.children.length;Q<$;Q++){let Y=this.children[Q].getObjectByProperty(J,Z);if(Y!==void 0)return Y}return}getObjectsByProperty(J,Z,Q=[]){if(this[J]===Z)Q.push(this);let $=this.children;for(let W=0,Y=$.length;W<Y;W++)$[W].getObjectsByProperty(J,Z,Q);return Q}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(x9,J,b4),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(x9,p4,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Z=this.matrixWorld.elements;return J.set(Z[8],Z[9],Z[10]).normalize()}raycast(){}traverse(J){J(this);let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].traverseVisible(J)}traverseAncestors(J){let Z=this.parent;if(Z!==null)J(Z),Z.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].updateMatrixWorld(J)}updateWorldMatrix(J,Z){let Q=this.parent;if(J===!0&&Q!==null)Q.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Z===!0){let $=this.children;for(let W=0,Y=$.length;W<Y;W++)$[W].updateWorldMatrix(!1,!0)}}toJSON(J){let Z=J===void 0||typeof J==="string",Q={};if(Z)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Q.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let $={};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.castShadow===!0)$.castShadow=!0;if(this.receiveShadow===!0)$.receiveShadow=!0;if(this.visible===!1)$.visible=!1;if(this.frustumCulled===!1)$.frustumCulled=!1;if(this.renderOrder!==0)$.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)$.userData=this.userData;if($.layers=this.layers.mask,$.matrix=this.matrix.toArray(),$.up=this.up.toArray(),this.matrixAutoUpdate===!1)$.matrixAutoUpdate=!1;if(this.isInstancedMesh){if($.type="InstancedMesh",$.count=this.count,$.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)$.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if($.type="BatchedMesh",$.perObjectFrustumCulled=this.perObjectFrustumCulled,$.sortObjects=this.sortObjects,$.drawRanges=this._drawRanges,$.reservedRanges=this._reservedRanges,$.visibility=this._visibility,$.active=this._active,$.bounds=this._bounds.map((X)=>({boxInitialized:X.boxInitialized,boxMin:X.box.min.toArray(),boxMax:X.box.max.toArray(),sphereInitialized:X.sphereInitialized,sphereRadius:X.sphere.radius,sphereCenter:X.sphere.center.toArray()})),$.maxInstanceCount=this._maxInstanceCount,$.maxVertexCount=this._maxVertexCount,$.maxIndexCount=this._maxIndexCount,$.geometryInitialized=this._geometryInitialized,$.geometryCount=this._geometryCount,$.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)$.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)$.boundingSphere={center:$.boundingSphere.center.toArray(),radius:$.boundingSphere.radius};if(this.boundingBox!==null)$.boundingBox={min:$.boundingBox.min.toArray(),max:$.boundingBox.max.toArray()}}function W(X,K){if(X[K.uuid]===void 0)X[K.uuid]=K.toJSON(J);return K.uuid}if(this.isScene){if(this.background){if(this.background.isColor)$.background=this.background.toJSON();else if(this.background.isTexture)$.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)$.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){$.geometry=W(J.geometries,this.geometry);let X=this.geometry.parameters;if(X!==void 0&&X.shapes!==void 0){let K=X.shapes;if(Array.isArray(K))for(let q=0,H=K.length;q<H;q++){let U=K[q];W(J.shapes,U)}else W(J.shapes,K)}}if(this.isSkinnedMesh){if($.bindMode=this.bindMode,$.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),$.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let X=[];for(let K=0,q=this.material.length;K<q;K++)X.push(W(J.materials,this.material[K]));$.material=X}else $.material=W(J.materials,this.material);if(this.children.length>0){$.children=[];for(let X=0;X<this.children.length;X++)$.children.push(this.children[X].toJSON(J).object)}if(this.animations.length>0){$.animations=[];for(let X=0;X<this.animations.length;X++){let K=this.animations[X];$.animations.push(W(J.animations,K))}}if(Z){let X=Y(J.geometries),K=Y(J.materials),q=Y(J.textures),H=Y(J.images),U=Y(J.shapes),G=Y(J.skeletons),V=Y(J.animations),D=Y(J.nodes);if(X.length>0)Q.geometries=X;if(K.length>0)Q.materials=K;if(q.length>0)Q.textures=q;if(H.length>0)Q.images=H;if(U.length>0)Q.shapes=U;if(G.length>0)Q.skeletons=G;if(V.length>0)Q.animations=V;if(D.length>0)Q.nodes=D}return Q.object=$,Q;function Y(X){let K=[];for(let q in X){let H=X[q];delete H.metadata,K.push(H)}return K}}clone(J){return new this.constructor().copy(this,J)}copy(J,Z=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Z===!0)for(let Q=0;Q<J.children.length;Q++){let $=J.children[Q];this.add($.clone())}return this}}T8.DEFAULT_UP=new k(0,1,0);T8.DEFAULT_MATRIX_AUTO_UPDATE=!0;T8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var j5=new k,t5=new k,eJ=new k,e5=new k,Y9=new k,X9=new k,xQ=new k,JZ=new k,ZZ=new k,QZ=new k,$Z=new C8,WZ=new C8,YZ=new C8;class P5{constructor(J=new k,Z=new k,Q=new k){this.a=J,this.b=Z,this.c=Q}static getNormal(J,Z,Q,$){$.subVectors(Q,Z),j5.subVectors(J,Z),$.cross(j5);let W=$.lengthSq();if(W>0)return $.multiplyScalar(1/Math.sqrt(W));return $.set(0,0,0)}static getBarycoord(J,Z,Q,$,W){j5.subVectors($,Z),t5.subVectors(Q,Z),eJ.subVectors(J,Z);let Y=j5.dot(j5),X=j5.dot(t5),K=j5.dot(eJ),q=t5.dot(t5),H=t5.dot(eJ),U=Y*q-X*X;if(U===0)return W.set(0,0,0),null;let G=1/U,V=(q*K-X*H)*G,D=(Y*H-X*K)*G;return W.set(1-V-D,D,V)}static containsPoint(J,Z,Q,$){if(this.getBarycoord(J,Z,Q,$,e5)===null)return!1;return e5.x>=0&&e5.y>=0&&e5.x+e5.y<=1}static getInterpolation(J,Z,Q,$,W,Y,X,K){if(this.getBarycoord(J,Z,Q,$,e5)===null){if(K.x=0,K.y=0,"z"in K)K.z=0;if("w"in K)K.w=0;return null}return K.setScalar(0),K.addScaledVector(W,e5.x),K.addScaledVector(Y,e5.y),K.addScaledVector(X,e5.z),K}static getInterpolatedAttribute(J,Z,Q,$,W,Y){return $Z.setScalar(0),WZ.setScalar(0),YZ.setScalar(0),$Z.fromBufferAttribute(J,Z),WZ.fromBufferAttribute(J,Q),YZ.fromBufferAttribute(J,$),Y.setScalar(0),Y.addScaledVector($Z,W.x),Y.addScaledVector(WZ,W.y),Y.addScaledVector(YZ,W.z),Y}static isFrontFacing(J,Z,Q,$){return j5.subVectors(Q,Z),t5.subVectors(J,Z),j5.cross(t5).dot($)<0?!0:!1}set(J,Z,Q){return this.a.copy(J),this.b.copy(Z),this.c.copy(Q),this}setFromPointsAndIndices(J,Z,Q,$){return this.a.copy(J[Z]),this.b.copy(J[Q]),this.c.copy(J[$]),this}setFromAttributeAndIndices(J,Z,Q,$){return this.a.fromBufferAttribute(J,Z),this.b.fromBufferAttribute(J,Q),this.c.fromBufferAttribute(J,$),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return j5.subVectors(this.c,this.b),t5.subVectors(this.a,this.b),j5.cross(t5).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return P5.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Z){return P5.getBarycoord(J,this.a,this.b,this.c,Z)}getInterpolation(J,Z,Q,$,W){return P5.getInterpolation(J,this.a,this.b,this.c,Z,Q,$,W)}containsPoint(J){return P5.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return P5.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Z){let Q=this.a,$=this.b,W=this.c,Y,X;Y9.subVectors($,Q),X9.subVectors(W,Q),JZ.subVectors(J,Q);let K=Y9.dot(JZ),q=X9.dot(JZ);if(K<=0&&q<=0)return Z.copy(Q);ZZ.subVectors(J,$);let H=Y9.dot(ZZ),U=X9.dot(ZZ);if(H>=0&&U<=H)return Z.copy($);let G=K*U-H*q;if(G<=0&&K>=0&&H<=0)return Y=K/(K-H),Z.copy(Q).addScaledVector(Y9,Y);QZ.subVectors(J,W);let V=Y9.dot(QZ),D=X9.dot(QZ);if(D>=0&&V<=D)return Z.copy(W);let O=V*q-K*D;if(O<=0&&q>=0&&D<=0)return X=q/(q-D),Z.copy(Q).addScaledVector(X9,X);let R=H*D-V*U;if(R<=0&&U-H>=0&&V-D>=0)return xQ.subVectors(W,$),X=(U-H)/(U-H+(V-D)),Z.copy($).addScaledVector(xQ,X);let E=1/(R+O+G);return Y=O*E,X=G*E,Z.copy(Q).addScaledVector(Y9,Y).addScaledVector(X9,X)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var d$={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},D6={h:0,s:0,l:0},y7={h:0,s:0,l:0};function XZ(J,Z,Q){if(Q<0)Q+=1;if(Q>1)Q-=1;if(Q<0.16666666666666666)return J+(Z-J)*6*Q;if(Q<0.5)return Z;if(Q<0.6666666666666666)return J+(Z-J)*6*(0.6666666666666666-Q);return J}class H0{constructor(J,Z,Q){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Z,Q)}set(J,Z,Q){if(Z===void 0&&Q===void 0){let $=J;if($&&$.isColor)this.copy($);else if(typeof $==="number")this.setHex($);else if(typeof $==="string")this.setStyle($)}else this.setRGB(J,Z,Q);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Z="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,G8.toWorkingColorSpace(this,Z),this}setRGB(J,Z,Q,$=G8.workingColorSpace){return this.r=J,this.g=Z,this.b=Q,G8.toWorkingColorSpace(this,$),this}setHSL(J,Z,Q,$=G8.workingColorSpace){if(J=wZ(J,1),Z=a8(Z,0,1),Q=a8(Q,0,1),Z===0)this.r=this.g=this.b=Q;else{let W=Q<=0.5?Q*(1+Z):Q+Z-Q*Z,Y=2*Q-W;this.r=XZ(Y,W,J+0.3333333333333333),this.g=XZ(Y,W,J),this.b=XZ(Y,W,J-0.3333333333333333)}return G8.toWorkingColorSpace(this,$),this}setStyle(J,Z="srgb"){function Q(W){if(W===void 0)return;if(parseFloat(W)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let $;if($=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,Y=$[1],X=$[2];switch(Y){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return Q(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Z);if(W=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return Q(W[4]),this.setRGB(Math.min(100,parseInt(W[1],10))/100,Math.min(100,parseInt(W[2],10))/100,Math.min(100,parseInt(W[3],10))/100,Z);break;case"hsl":case"hsla":if(W=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return Q(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Z);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if($=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=$[1],Y=W.length;if(Y===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Z);else if(Y===6)return this.setHex(parseInt(W,16),Z);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Z);return this}setColorName(J,Z="srgb"){let Q=d$[J.toLowerCase()];if(Q!==void 0)this.setHex(Q,Z);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=J6(J.r),this.g=J6(J.g),this.b=J6(J.b),this}copyLinearToSRGB(J){return this.r=R9(J.r),this.g=R9(J.g),this.b=R9(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return G8.fromWorkingColorSpace(e8.copy(this),J),Math.round(a8(e8.r*255,0,255))*65536+Math.round(a8(e8.g*255,0,255))*256+Math.round(a8(e8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Z=G8.workingColorSpace){G8.fromWorkingColorSpace(e8.copy(this),Z);let{r:Q,g:$,b:W}=e8,Y=Math.max(Q,$,W),X=Math.min(Q,$,W),K,q,H=(X+Y)/2;if(X===Y)K=0,q=0;else{let U=Y-X;switch(q=H<=0.5?U/(Y+X):U/(2-Y-X),Y){case Q:K=($-W)/U+($<W?6:0);break;case $:K=(W-Q)/U+2;break;case W:K=(Q-$)/U+4;break}K/=6}return J.h=K,J.s=q,J.l=H,J}getRGB(J,Z=G8.workingColorSpace){return G8.fromWorkingColorSpace(e8.copy(this),Z),J.r=e8.r,J.g=e8.g,J.b=e8.b,J}getStyle(J="srgb"){G8.fromWorkingColorSpace(e8.copy(this),J);let{r:Z,g:Q,b:$}=e8;if(J!=="srgb")return`color(${J} ${Z.toFixed(3)} ${Q.toFixed(3)} ${$.toFixed(3)})`;return`rgb(${Math.round(Z*255)},${Math.round(Q*255)},${Math.round($*255)})`}offsetHSL(J,Z,Q){return this.getHSL(D6),this.setHSL(D6.h+J,D6.s+Z,D6.l+Q)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Z){return this.r=J.r+Z.r,this.g=J.g+Z.g,this.b=J.b+Z.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Z){return this.r+=(J.r-this.r)*Z,this.g+=(J.g-this.g)*Z,this.b+=(J.b-this.b)*Z,this}lerpColors(J,Z,Q){return this.r=J.r+(Z.r-J.r)*Q,this.g=J.g+(Z.g-J.g)*Q,this.b=J.b+(Z.b-J.b)*Q,this}lerpHSL(J,Z){this.getHSL(D6),J.getHSL(y7);let Q=i9(D6.h,y7.h,Z),$=i9(D6.s,y7.s,Z),W=i9(D6.l,y7.l,Z);return this.setHSL(Q,$,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Z=this.r,Q=this.g,$=this.b,W=J.elements;return this.r=W[0]*Z+W[3]*Q+W[6]*$,this.g=W[1]*Z+W[4]*Q+W[7]*$,this.b=W[2]*Z+W[5]*Q+W[8]*$,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Z=0){return this.r=J[Z],this.g=J[Z+1],this.b=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.r,J[Z+1]=this.g,J[Z+2]=this.b,J}fromBufferAttribute(J,Z){return this.r=J.getX(Z),this.g=J.getY(Z),this.b=J.getZ(Z),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var e8=new H0;H0.NAMES=d$;var u4=0;class Z6 extends h6{static get type(){return"Material"}get type(){return this.constructor.type}set type(J){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:u4++}),this.uuid=d5(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Z in J){let Q=J[Z];if(Q===void 0){console.warn(`THREE.Material: parameter '${Z}' has value of undefined.`);continue}let $=this[Z];if($===void 0){console.warn(`THREE.Material: '${Z}' is not a property of THREE.${this.type}.`);continue}if($&&$.isColor)$.set(Q);else if($&&$.isVector3&&(Q&&Q.isVector3))$.copy(Q);else this[Z]=Q}}toJSON(J){let Z=J===void 0||typeof J==="string";if(Z)J={textures:{},images:{}};let Q={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(Q.uuid=this.uuid,Q.type=this.type,this.name!=="")Q.name=this.name;if(this.color&&this.color.isColor)Q.color=this.color.getHex();if(this.roughness!==void 0)Q.roughness=this.roughness;if(this.metalness!==void 0)Q.metalness=this.metalness;if(this.sheen!==void 0)Q.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Q.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Q.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Q.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Q.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Q.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Q.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Q.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Q.shininess=this.shininess;if(this.clearcoat!==void 0)Q.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Q.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Q.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Q.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Q.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Q.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)Q.dispersion=this.dispersion;if(this.iridescence!==void 0)Q.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Q.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Q.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Q.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Q.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Q.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Q.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Q.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Q.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Q.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Q.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Q.lightMap=this.lightMap.toJSON(J).uuid,Q.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Q.aoMap=this.aoMap.toJSON(J).uuid,Q.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Q.bumpMap=this.bumpMap.toJSON(J).uuid,Q.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Q.normalMap=this.normalMap.toJSON(J).uuid,Q.normalMapType=this.normalMapType,Q.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Q.displacementMap=this.displacementMap.toJSON(J).uuid,Q.displacementScale=this.displacementScale,Q.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Q.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Q.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Q.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Q.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Q.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Q.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Q.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Q.combine=this.combine}if(this.envMapRotation!==void 0)Q.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Q.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Q.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Q.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Q.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Q.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Q.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Q.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Q.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Q.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Q.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Q.size=this.size;if(this.shadowSide!==null)Q.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Q.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Q.blending=this.blending;if(this.side!==0)Q.side=this.side;if(this.vertexColors===!0)Q.vertexColors=!0;if(this.opacity<1)Q.opacity=this.opacity;if(this.transparent===!0)Q.transparent=!0;if(this.blendSrc!==204)Q.blendSrc=this.blendSrc;if(this.blendDst!==205)Q.blendDst=this.blendDst;if(this.blendEquation!==100)Q.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Q.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Q.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Q.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Q.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Q.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Q.depthFunc=this.depthFunc;if(this.depthTest===!1)Q.depthTest=this.depthTest;if(this.depthWrite===!1)Q.depthWrite=this.depthWrite;if(this.colorWrite===!1)Q.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Q.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Q.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Q.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Q.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Q.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Q.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Q.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Q.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Q.rotation=this.rotation;if(this.polygonOffset===!0)Q.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Q.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Q.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Q.linewidth=this.linewidth;if(this.dashSize!==void 0)Q.dashSize=this.dashSize;if(this.gapSize!==void 0)Q.gapSize=this.gapSize;if(this.scale!==void 0)Q.scale=this.scale;if(this.dithering===!0)Q.dithering=!0;if(this.alphaTest>0)Q.alphaTest=this.alphaTest;if(this.alphaHash===!0)Q.alphaHash=!0;if(this.alphaToCoverage===!0)Q.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Q.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Q.forceSinglePass=!0;if(this.wireframe===!0)Q.wireframe=!0;if(this.wireframeLinewidth>1)Q.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Q.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Q.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Q.flatShading=!0;if(this.visible===!1)Q.visible=!1;if(this.toneMapped===!1)Q.toneMapped=!1;if(this.fog===!1)Q.fog=!1;if(Object.keys(this.userData).length>0)Q.userData=this.userData;function $(W){let Y=[];for(let X in W){let K=W[X];delete K.metadata,Y.push(K)}return Y}if(Z){let W=$(J.textures),Y=$(J.images);if(W.length>0)Q.textures=W;if(Y.length>0)Q.images=Y}return Q}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Z=J.clippingPlanes,Q=null;if(Z!==null){let $=Z.length;Q=Array($);for(let W=0;W!==$;++W)Q[W]=Z[W].clone()}return this.clippingPlanes=Q,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class B8 extends Z6{static get type(){return"MeshBasicMaterial"}constructor(J){super();this.isMeshBasicMaterial=!0,this.color=new H0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new c5,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var m8=new k,f7=new e;class x8{constructor(J,Z,Q=!1){if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Z,this.count=J!==void 0?J.length/Z:0,this.normalized=Q,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Z,Q){J*=this.itemSize,Q*=Z.itemSize;for(let $=0,W=this.itemSize;$<W;$++)this.array[J+$]=Z.array[Q+$];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Z=0,Q=this.count;Z<Q;Z++)f7.fromBufferAttribute(this,Z),f7.applyMatrix3(J),this.setXY(Z,f7.x,f7.y);else if(this.itemSize===3)for(let Z=0,Q=this.count;Z<Q;Z++)m8.fromBufferAttribute(this,Z),m8.applyMatrix3(J),this.setXYZ(Z,m8.x,m8.y,m8.z);return this}applyMatrix4(J){for(let Z=0,Q=this.count;Z<Q;Z++)m8.fromBufferAttribute(this,Z),m8.applyMatrix4(J),this.setXYZ(Z,m8.x,m8.y,m8.z);return this}applyNormalMatrix(J){for(let Z=0,Q=this.count;Z<Q;Z++)m8.fromBufferAttribute(this,Z),m8.applyNormalMatrix(J),this.setXYZ(Z,m8.x,m8.y,m8.z);return this}transformDirection(J){for(let Z=0,Q=this.count;Z<Q;Z++)m8.fromBufferAttribute(this,Z),m8.transformDirection(J),this.setXYZ(Z,m8.x,m8.y,m8.z);return this}set(J,Z=0){return this.array.set(J,Z),this}getComponent(J,Z){let Q=this.array[J*this.itemSize+Z];if(this.normalized)Q=y5(Q,this.array);return Q}setComponent(J,Z,Q){if(this.normalized)Q=z8(Q,this.array);return this.array[J*this.itemSize+Z]=Q,this}getX(J){let Z=this.array[J*this.itemSize];if(this.normalized)Z=y5(Z,this.array);return Z}setX(J,Z){if(this.normalized)Z=z8(Z,this.array);return this.array[J*this.itemSize]=Z,this}getY(J){let Z=this.array[J*this.itemSize+1];if(this.normalized)Z=y5(Z,this.array);return Z}setY(J,Z){if(this.normalized)Z=z8(Z,this.array);return this.array[J*this.itemSize+1]=Z,this}getZ(J){let Z=this.array[J*this.itemSize+2];if(this.normalized)Z=y5(Z,this.array);return Z}setZ(J,Z){if(this.normalized)Z=z8(Z,this.array);return this.array[J*this.itemSize+2]=Z,this}getW(J){let Z=this.array[J*this.itemSize+3];if(this.normalized)Z=y5(Z,this.array);return Z}setW(J,Z){if(this.normalized)Z=z8(Z,this.array);return this.array[J*this.itemSize+3]=Z,this}setXY(J,Z,Q){if(J*=this.itemSize,this.normalized)Z=z8(Z,this.array),Q=z8(Q,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this}setXYZ(J,Z,Q,$){if(J*=this.itemSize,this.normalized)Z=z8(Z,this.array),Q=z8(Q,this.array),$=z8($,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this.array[J+2]=$,this}setXYZW(J,Z,Q,$,W){if(J*=this.itemSize,this.normalized)Z=z8(Z,this.array),Q=z8(Q,this.array),$=z8($,this.array),W=z8(W,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this.array[J+2]=$,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class vZ extends x8{constructor(J,Z,Q){super(new Uint16Array(J),Z,Q)}}class jZ extends x8{constructor(J,Z,Q){super(new Uint32Array(J),Z,Q)}}class Z8 extends x8{constructor(J,Z,Q){super(new Float32Array(J),Z,Q)}}var m4=0,C5=new N8,KZ=new T8,K9=new k,E5=new R6,h9=new R6,o8=new k;class M8 extends h6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m4++}),this.uuid=d5(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((g$(J))?jZ:vZ)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Z){return this.attributes[J]=Z,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Z,Q=0){this.groups.push({start:J,count:Z,materialIndex:Q})}clearGroups(){this.groups=[]}setDrawRange(J,Z){this.drawRange.start=J,this.drawRange.count=Z}applyMatrix4(J){let Z=this.attributes.position;if(Z!==void 0)Z.applyMatrix4(J),Z.needsUpdate=!0;let Q=this.attributes.normal;if(Q!==void 0){let W=new K8().getNormalMatrix(J);Q.applyNormalMatrix(W),Q.needsUpdate=!0}let $=this.attributes.tangent;if($!==void 0)$.transformDirection(J),$.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return C5.makeRotationFromQuaternion(J),this.applyMatrix4(C5),this}rotateX(J){return C5.makeRotationX(J),this.applyMatrix4(C5),this}rotateY(J){return C5.makeRotationY(J),this.applyMatrix4(C5),this}rotateZ(J){return C5.makeRotationZ(J),this.applyMatrix4(C5),this}translate(J,Z,Q){return C5.makeTranslation(J,Z,Q),this.applyMatrix4(C5),this}scale(J,Z,Q){return C5.makeScale(J,Z,Q),this.applyMatrix4(C5),this}lookAt(J){return KZ.lookAt(J),KZ.updateMatrix(),this.applyMatrix4(KZ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(K9).negate(),this.translate(K9.x,K9.y,K9.z),this}setFromPoints(J){let Z=this.getAttribute("position");if(Z===void 0){let Q=[];for(let $=0,W=J.length;$<W;$++){let Y=J[$];Q.push(Y.x,Y.y,Y.z||0)}this.setAttribute("position",new Z8(Q,3))}else{for(let Q=0,$=Z.count;Q<$;Q++){let W=J[Q];Z.setXYZ(Q,W.x,W.y,W.z||0)}if(J.length>Z.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Z.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new R6;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Z)for(let Q=0,$=Z.length;Q<$;Q++){let W=Z[Q];if(E5.setFromBufferAttribute(W),this.morphTargetsRelative)o8.addVectors(this.boundingBox.min,E5.min),this.boundingBox.expandByPoint(o8),o8.addVectors(this.boundingBox.max,E5.max),this.boundingBox.expandByPoint(o8);else this.boundingBox.expandByPoint(E5.min),this.boundingBox.expandByPoint(E5.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new M6;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(J){let Q=this.boundingSphere.center;if(E5.setFromBufferAttribute(J),Z)for(let W=0,Y=Z.length;W<Y;W++){let X=Z[W];if(h9.setFromBufferAttribute(X),this.morphTargetsRelative)o8.addVectors(E5.min,h9.min),E5.expandByPoint(o8),o8.addVectors(E5.max,h9.max),E5.expandByPoint(o8);else E5.expandByPoint(h9.min),E5.expandByPoint(h9.max)}E5.getCenter(Q);let $=0;for(let W=0,Y=J.count;W<Y;W++)o8.fromBufferAttribute(J,W),$=Math.max($,Q.distanceToSquared(o8));if(Z)for(let W=0,Y=Z.length;W<Y;W++){let X=Z[W],K=this.morphTargetsRelative;for(let q=0,H=X.count;q<H;q++){if(o8.fromBufferAttribute(X,q),K)K9.fromBufferAttribute(J,q),o8.add(K9);$=Math.max($,Q.distanceToSquared(o8))}}if(this.boundingSphere.radius=Math.sqrt($),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Z=this.attributes;if(J===null||Z.position===void 0||Z.normal===void 0||Z.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Q,normal:$,uv:W}=Z;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new x8(new Float32Array(4*Q.count),4));let Y=this.getAttribute("tangent"),X=[],K=[];for(let C=0;C<Q.count;C++)X[C]=new k,K[C]=new k;let q=new k,H=new k,U=new k,G=new e,V=new e,D=new e,O=new k,R=new k;function E(C,S,L){q.fromBufferAttribute(Q,C),H.fromBufferAttribute(Q,S),U.fromBufferAttribute(Q,L),G.fromBufferAttribute(W,C),V.fromBufferAttribute(W,S),D.fromBufferAttribute(W,L),H.sub(q),U.sub(q),V.sub(G),D.sub(G);let M=1/(V.x*D.y-D.x*V.y);if(!isFinite(M))return;O.copy(H).multiplyScalar(D.y).addScaledVector(U,-V.y).multiplyScalar(M),R.copy(U).multiplyScalar(V.x).addScaledVector(H,-D.x).multiplyScalar(M),X[C].add(O),X[S].add(O),X[L].add(O),K[C].add(R),K[S].add(R),K[L].add(R)}let F=this.groups;if(F.length===0)F=[{start:0,count:J.count}];for(let C=0,S=F.length;C<S;++C){let L=F[C],M=L.start,T=L.count;for(let j=M,y=M+T;j<y;j+=3)E(J.getX(j+0),J.getX(j+1),J.getX(j+2))}let _=new k,N=new k,z=new k,A=new k;function P(C){z.fromBufferAttribute($,C),A.copy(z);let S=X[C];_.copy(S),_.sub(z.multiplyScalar(z.dot(S))).normalize(),N.crossVectors(A,S);let M=N.dot(K[C])<0?-1:1;Y.setXYZW(C,_.x,_.y,_.z,M)}for(let C=0,S=F.length;C<S;++C){let L=F[C],M=L.start,T=L.count;for(let j=M,y=M+T;j<y;j+=3)P(J.getX(j+0)),P(J.getX(j+1)),P(J.getX(j+2))}}computeVertexNormals(){let J=this.index,Z=this.getAttribute("position");if(Z!==void 0){let Q=this.getAttribute("normal");if(Q===void 0)Q=new x8(new Float32Array(Z.count*3),3),this.setAttribute("normal",Q);else for(let G=0,V=Q.count;G<V;G++)Q.setXYZ(G,0,0,0);let $=new k,W=new k,Y=new k,X=new k,K=new k,q=new k,H=new k,U=new k;if(J)for(let G=0,V=J.count;G<V;G+=3){let D=J.getX(G+0),O=J.getX(G+1),R=J.getX(G+2);$.fromBufferAttribute(Z,D),W.fromBufferAttribute(Z,O),Y.fromBufferAttribute(Z,R),H.subVectors(Y,W),U.subVectors($,W),H.cross(U),X.fromBufferAttribute(Q,D),K.fromBufferAttribute(Q,O),q.fromBufferAttribute(Q,R),X.add(H),K.add(H),q.add(H),Q.setXYZ(D,X.x,X.y,X.z),Q.setXYZ(O,K.x,K.y,K.z),Q.setXYZ(R,q.x,q.y,q.z)}else for(let G=0,V=Z.count;G<V;G+=3)$.fromBufferAttribute(Z,G+0),W.fromBufferAttribute(Z,G+1),Y.fromBufferAttribute(Z,G+2),H.subVectors(Y,W),U.subVectors($,W),H.cross(U),Q.setXYZ(G+0,H.x,H.y,H.z),Q.setXYZ(G+1,H.x,H.y,H.z),Q.setXYZ(G+2,H.x,H.y,H.z);this.normalizeNormals(),Q.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Z=0,Q=J.count;Z<Q;Z++)o8.fromBufferAttribute(J,Z),o8.normalize(),J.setXYZ(Z,o8.x,o8.y,o8.z)}toNonIndexed(){function J(X,K){let{array:q,itemSize:H,normalized:U}=X,G=new q.constructor(K.length*H),V=0,D=0;for(let O=0,R=K.length;O<R;O++){if(X.isInterleavedBufferAttribute)V=K[O]*X.data.stride+X.offset;else V=K[O]*H;for(let E=0;E<H;E++)G[D++]=q[V++]}return new x8(G,H,U)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Z=new M8,Q=this.index.array,$=this.attributes;for(let X in $){let K=$[X],q=J(K,Q);Z.setAttribute(X,q)}let W=this.morphAttributes;for(let X in W){let K=[],q=W[X];for(let H=0,U=q.length;H<U;H++){let G=q[H],V=J(G,Q);K.push(V)}Z.morphAttributes[X]=K}Z.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;for(let X=0,K=Y.length;X<K;X++){let q=Y[X];Z.addGroup(q.start,q.count,q.materialIndex)}return Z}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let K=this.parameters;for(let q in K)if(K[q]!==void 0)J[q]=K[q];return J}J.data={attributes:{}};let Z=this.index;if(Z!==null)J.data.index={type:Z.array.constructor.name,array:Array.prototype.slice.call(Z.array)};let Q=this.attributes;for(let K in Q){let q=Q[K];J.data.attributes[K]=q.toJSON(J.data)}let $={},W=!1;for(let K in this.morphAttributes){let q=this.morphAttributes[K],H=[];for(let U=0,G=q.length;U<G;U++){let V=q[U];H.push(V.toJSON(J.data))}if(H.length>0)$[K]=H,W=!0}if(W)J.data.morphAttributes=$,J.data.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;if(Y.length>0)J.data.groups=JSON.parse(JSON.stringify(Y));let X=this.boundingSphere;if(X!==null)J.data.boundingSphere={center:X.center.toArray(),radius:X.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Z={};this.name=J.name;let Q=J.index;if(Q!==null)this.setIndex(Q.clone(Z));let $=J.attributes;for(let q in $){let H=$[q];this.setAttribute(q,H.clone(Z))}let W=J.morphAttributes;for(let q in W){let H=[],U=W[q];for(let G=0,V=U.length;G<V;G++)H.push(U[G].clone(Z));this.morphAttributes[q]=H}this.morphTargetsRelative=J.morphTargetsRelative;let Y=J.groups;for(let q=0,H=Y.length;q<H;q++){let U=Y[q];this.addGroup(U.start,U.count,U.materialIndex)}let X=J.boundingBox;if(X!==null)this.boundingBox=X.clone();let K=J.boundingSphere;if(K!==null)this.boundingSphere=K.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var hQ=new N8,T6=new W7,x7=new M6,bQ=new k,h7=new k,b7=new k,p7=new k,HZ=new k,g7=new k,pQ=new k,u7=new k;class t extends T8{constructor(J=new M8,Z=new B8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){if(super.copy(J,Z),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let X=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=W}}}}getVertexPosition(J,Z){let Q=this.geometry,$=Q.attributes.position,W=Q.morphAttributes.position,Y=Q.morphTargetsRelative;Z.fromBufferAttribute($,J);let X=this.morphTargetInfluences;if(W&&X){g7.set(0,0,0);for(let K=0,q=W.length;K<q;K++){let H=X[K],U=W[K];if(H===0)continue;if(HZ.fromBufferAttribute(U,J),Y)g7.addScaledVector(HZ,H);else g7.addScaledVector(HZ.sub(Z),H)}Z.add(g7)}return Z}raycast(J,Z){let Q=this.geometry,$=this.material,W=this.matrixWorld;if($===void 0)return;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(x7.copy(Q.boundingSphere),x7.applyMatrix4(W),T6.copy(J.ray).recast(J.near),x7.containsPoint(T6.origin)===!1){if(T6.intersectSphere(x7,bQ)===null)return;if(T6.origin.distanceToSquared(bQ)>(J.far-J.near)**2)return}if(hQ.copy(W).invert(),T6.copy(J.ray).applyMatrix4(hQ),Q.boundingBox!==null){if(T6.intersectsBox(Q.boundingBox)===!1)return}this._computeIntersections(J,Z,T6)}_computeIntersections(J,Z,Q){let $,W=this.geometry,Y=this.material,X=W.index,K=W.attributes.position,q=W.attributes.uv,H=W.attributes.uv1,U=W.attributes.normal,G=W.groups,V=W.drawRange;if(X!==null)if(Array.isArray(Y))for(let D=0,O=G.length;D<O;D++){let R=G[D],E=Y[R.materialIndex],F=Math.max(R.start,V.start),_=Math.min(X.count,Math.min(R.start+R.count,V.start+V.count));for(let N=F,z=_;N<z;N+=3){let A=X.getX(N),P=X.getX(N+1),C=X.getX(N+2);if($=m7(this,E,J,Q,q,H,U,A,P,C),$)$.faceIndex=Math.floor(N/3),$.face.materialIndex=R.materialIndex,Z.push($)}}else{let D=Math.max(0,V.start),O=Math.min(X.count,V.start+V.count);for(let R=D,E=O;R<E;R+=3){let F=X.getX(R),_=X.getX(R+1),N=X.getX(R+2);if($=m7(this,Y,J,Q,q,H,U,F,_,N),$)$.faceIndex=Math.floor(R/3),Z.push($)}}else if(K!==void 0)if(Array.isArray(Y))for(let D=0,O=G.length;D<O;D++){let R=G[D],E=Y[R.materialIndex],F=Math.max(R.start,V.start),_=Math.min(K.count,Math.min(R.start+R.count,V.start+V.count));for(let N=F,z=_;N<z;N+=3){let A=N,P=N+1,C=N+2;if($=m7(this,E,J,Q,q,H,U,A,P,C),$)$.faceIndex=Math.floor(N/3),$.face.materialIndex=R.materialIndex,Z.push($)}}else{let D=Math.max(0,V.start),O=Math.min(K.count,V.start+V.count);for(let R=D,E=O;R<E;R+=3){let F=R,_=R+1,N=R+2;if($=m7(this,Y,J,Q,q,H,U,F,_,N),$)$.faceIndex=Math.floor(R/3),Z.push($)}}}}function l4(J,Z,Q,$,W,Y,X,K){let q;if(Z.side===1)q=$.intersectTriangle(X,Y,W,!0,K);else q=$.intersectTriangle(W,Y,X,Z.side===0,K);if(q===null)return null;u7.copy(K),u7.applyMatrix4(J.matrixWorld);let H=Q.ray.origin.distanceTo(u7);if(H<Q.near||H>Q.far)return null;return{distance:H,point:u7.clone(),object:J}}function m7(J,Z,Q,$,W,Y,X,K,q,H){J.getVertexPosition(K,h7),J.getVertexPosition(q,b7),J.getVertexPosition(H,p7);let U=l4(J,Z,Q,$,h7,b7,p7,pQ);if(U){let G=new k;if(P5.getBarycoord(pQ,h7,b7,p7,G),W)U.uv=P5.getInterpolatedAttribute(W,K,q,H,G,new e);if(Y)U.uv1=P5.getInterpolatedAttribute(Y,K,q,H,G,new e);if(X){if(U.normal=P5.getInterpolatedAttribute(X,K,q,H,G,new k),U.normal.dot($.direction)>0)U.normal.multiplyScalar(-1)}let V={a:K,b:q,c:H,normal:new k,materialIndex:0};P5.getNormal(h7,b7,p7,V.normal),U.face=V,U.barycoord=G}return U}class p8 extends M8{constructor(J=1,Z=1,Q=1,$=1,W=1,Y=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Z,depth:Q,widthSegments:$,heightSegments:W,depthSegments:Y};let X=this;$=Math.floor($),W=Math.floor(W),Y=Math.floor(Y);let K=[],q=[],H=[],U=[],G=0,V=0;D("z","y","x",-1,-1,Q,Z,J,Y,W,0),D("z","y","x",1,-1,Q,Z,-J,Y,W,1),D("x","z","y",1,1,J,Q,Z,$,Y,2),D("x","z","y",1,-1,J,Q,-Z,$,Y,3),D("x","y","z",1,-1,J,Z,Q,$,W,4),D("x","y","z",-1,-1,J,Z,-Q,$,W,5),this.setIndex(K),this.setAttribute("position",new Z8(q,3)),this.setAttribute("normal",new Z8(H,3)),this.setAttribute("uv",new Z8(U,2));function D(O,R,E,F,_,N,z,A,P,C,S){let L=N/P,M=z/C,T=N/2,j=z/2,y=A/2,h=P+1,s=C+1,n=0,q0=0,l=new k;for(let J0=0;J0<s;J0++){let _0=J0*M-j;for(let b0=0;b0<h;b0++){let t0=b0*L-T;l[O]=t0*F,l[R]=_0*_,l[E]=y,q.push(l.x,l.y,l.z),l[O]=0,l[R]=0,l[E]=A>0?1:-1,H.push(l.x,l.y,l.z),U.push(b0/P),U.push(1-J0/C),n+=1}}for(let J0=0;J0<C;J0++)for(let _0=0;_0<P;_0++){let b0=G+_0+h*J0,t0=G+_0+h*(J0+1),Z0=G+(_0+1)+h*(J0+1),F0=G+(_0+1)+h*J0;K.push(b0,t0,F0),K.push(t0,Z0,F0),q0+=6}X.addGroup(V,q0,S),V+=q0,G+=n}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new p8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function M9(J){let Z={};for(let Q in J){Z[Q]={};for(let $ in J[Q]){let W=J[Q][$];if(W&&(W.isColor||W.isMatrix3||W.isMatrix4||W.isVector2||W.isVector3||W.isVector4||W.isTexture||W.isQuaternion))if(W.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Z[Q][$]=null;else Z[Q][$]=W.clone();else if(Array.isArray(W))Z[Q][$]=W.slice();else Z[Q][$]=W}}return Z}function K5(J){let Z={};for(let Q=0;Q<J.length;Q++){let $=M9(J[Q]);for(let W in $)Z[W]=$[W]}return Z}function d4(J){let Z=[];for(let Q=0;Q<J.length;Q++)Z.push(J[Q].clone());return Z}function c$(J){let Z=J.getRenderTarget();if(Z===null)return J.outputColorSpace;if(Z.isXRRenderTarget===!0)return Z.texture.colorSpace;return G8.workingColorSpace}var z6={clone:M9,merge:K5},c4=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n4=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class b8 extends Z6{static get type(){return"ShaderMaterial"}constructor(J){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c4,this.fragmentShader=n4,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=M9(J.uniforms),this.uniformsGroups=d4(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Z=super.toJSON(J);Z.glslVersion=this.glslVersion,Z.uniforms={};for(let $ in this.uniforms){let Y=this.uniforms[$].value;if(Y&&Y.isTexture)Z.uniforms[$]={type:"t",value:Y.toJSON(J).uuid};else if(Y&&Y.isColor)Z.uniforms[$]={type:"c",value:Y.getHex()};else if(Y&&Y.isVector2)Z.uniforms[$]={type:"v2",value:Y.toArray()};else if(Y&&Y.isVector3)Z.uniforms[$]={type:"v3",value:Y.toArray()};else if(Y&&Y.isVector4)Z.uniforms[$]={type:"v4",value:Y.toArray()};else if(Y&&Y.isMatrix3)Z.uniforms[$]={type:"m3",value:Y.toArray()};else if(Y&&Y.isMatrix4)Z.uniforms[$]={type:"m4",value:Y.toArray()};else Z.uniforms[$]={value:Y}}if(Object.keys(this.defines).length>0)Z.defines=this.defines;Z.vertexShader=this.vertexShader,Z.fragmentShader=this.fragmentShader,Z.lights=this.lights,Z.clipping=this.clipping;let Q={};for(let $ in this.extensions)if(this.extensions[$]===!0)Q[$]=!0;if(Object.keys(Q).length>0)Z.extensions=Q;return Z}}class yZ extends T8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new N8,this.projectionMatrix=new N8,this.projectionMatrixInverse=new N8,this.coordinateSystem=2000}copy(J,Z){return super.copy(J,Z),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Z){super.updateWorldMatrix(J,Z),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var E6=new k,gQ=new e,uQ=new e;class H5 extends yZ{constructor(J=50,Z=1,Q=0.1,$=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Q,this.far=$,this.focus=10,this.aspect=Z,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Z=0.5*this.getFilmHeight()/J;this.fov=t9*2*Math.atan(Z),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(s9*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return t9*2*Math.atan(Math.tan(s9*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Z,Q){E6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(E6.x,E6.y).multiplyScalar(-J/E6.z),E6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(E6.x,E6.y).multiplyScalar(-J/E6.z)}getViewSize(J,Z){return this.getViewBounds(J,gQ,uQ),Z.subVectors(uQ,gQ)}setViewOffset(J,Z,Q,$,W,Y){if(this.aspect=J/Z,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=Q,this.view.offsetY=$,this.view.width=W,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Z=J*Math.tan(s9*0.5*this.fov)/this.zoom,Q=2*Z,$=this.aspect*Q,W=-0.5*$,Y=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:K,fullHeight:q}=Y;W+=Y.offsetX*$/K,Z-=Y.offsetY*Q/q,$*=Y.width/K,Q*=Y.height/q}let X=this.filmOffset;if(X!==0)W+=J*X/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+$,Z,Z-Q,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.fov=this.fov,Z.object.zoom=this.zoom,Z.object.near=this.near,Z.object.far=this.far,Z.object.focus=this.focus,Z.object.aspect=this.aspect,this.view!==null)Z.object.view=Object.assign({},this.view);return Z.object.filmGauge=this.filmGauge,Z.object.filmOffset=this.filmOffset,Z}}var H9=-90,q9=1;class n$ extends T8{constructor(J,Z,Q){super();this.type="CubeCamera",this.renderTarget=Q,this.coordinateSystem=null,this.activeMipmapLevel=0;let $=new H5(H9,q9,J,Z);$.layers=this.layers,this.add($);let W=new H5(H9,q9,J,Z);W.layers=this.layers,this.add(W);let Y=new H5(H9,q9,J,Z);Y.layers=this.layers,this.add(Y);let X=new H5(H9,q9,J,Z);X.layers=this.layers,this.add(X);let K=new H5(H9,q9,J,Z);K.layers=this.layers,this.add(K);let q=new H5(H9,q9,J,Z);q.layers=this.layers,this.add(q)}updateCoordinateSystem(){let J=this.coordinateSystem,Z=this.children.concat(),[Q,$,W,Y,X,K]=Z;for(let q of Z)this.remove(q);if(J===2000)Q.up.set(0,1,0),Q.lookAt(1,0,0),$.up.set(0,1,0),$.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),Y.up.set(0,0,1),Y.lookAt(0,-1,0),X.up.set(0,1,0),X.lookAt(0,0,1),K.up.set(0,1,0),K.lookAt(0,0,-1);else if(J===2001)Q.up.set(0,-1,0),Q.lookAt(-1,0,0),$.up.set(0,-1,0),$.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),Y.up.set(0,0,-1),Y.lookAt(0,-1,0),X.up.set(0,-1,0),X.lookAt(0,0,1),K.up.set(0,-1,0),K.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let q of Z)this.add(q),q.updateMatrixWorld()}update(J,Z){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Q,activeMipmapLevel:$}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,Y,X,K,q,H]=this.children,U=J.getRenderTarget(),G=J.getActiveCubeFace(),V=J.getActiveMipmapLevel(),D=J.xr.enabled;J.xr.enabled=!1;let O=Q.texture.generateMipmaps;Q.texture.generateMipmaps=!1,J.setRenderTarget(Q,0,$),J.render(Z,W),J.setRenderTarget(Q,1,$),J.render(Z,Y),J.setRenderTarget(Q,2,$),J.render(Z,X),J.setRenderTarget(Q,3,$),J.render(Z,K),J.setRenderTarget(Q,4,$),J.render(Z,q),Q.texture.generateMipmaps=O,J.setRenderTarget(Q,5,$),J.render(Z,H),J.setRenderTarget(U,G,V),J.xr.enabled=D,Q.texture.needsPMREMUpdate=!0}}class fZ extends J5{constructor(J,Z,Q,$,W,Y,X,K,q,H){J=J!==void 0?J:[],Z=Z!==void 0?Z:301;super(J,Z,Q,$,W,Y,X,K,q,H);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class s$ extends Z5{constructor(J=1,Z={}){super(J,J,Z);this.isWebGLCubeRenderTarget=!0;let Q={width:J,height:J,depth:1},$=[Q,Q,Q,Q,Q,Q];this.texture=new fZ($,Z.mapping,Z.wrapS,Z.wrapT,Z.magFilter,Z.minFilter,Z.format,Z.type,Z.anisotropy,Z.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Z.generateMipmaps!==void 0?Z.generateMipmaps:!1,this.texture.minFilter=Z.minFilter!==void 0?Z.minFilter:1006}fromEquirectangularTexture(J,Z){this.texture.type=Z.type,this.texture.colorSpace=Z.colorSpace,this.texture.generateMipmaps=Z.generateMipmaps,this.texture.minFilter=Z.minFilter,this.texture.magFilter=Z.magFilter;let Q={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},$=new p8(5,5,5),W=new b8({name:"CubemapFromEquirect",uniforms:M9(Q.uniforms),vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader,side:1,blending:0});W.uniforms.tEquirect.value=Z;let Y=new t($,W),X=Z.minFilter;if(Z.minFilter===1008)Z.minFilter=1006;return new n$(1,10,this).update(J,Y),Z.minFilter=X,Y.geometry.dispose(),Y.material.dispose(),this}clear(J,Z,Q,$){let W=J.getRenderTarget();for(let Y=0;Y<6;Y++)J.setRenderTarget(this,Y),J.clear(Z,Q,$);J.setRenderTarget(W)}}var qZ=new k,s4=new k,i4=new K8;class m5{constructor(J=new k(1,0,0),Z=0){this.isPlane=!0,this.normal=J,this.constant=Z}set(J,Z){return this.normal.copy(J),this.constant=Z,this}setComponents(J,Z,Q,$){return this.normal.set(J,Z,Q),this.constant=$,this}setFromNormalAndCoplanarPoint(J,Z){return this.normal.copy(J),this.constant=-Z.dot(this.normal),this}setFromCoplanarPoints(J,Z,Q){let $=qZ.subVectors(Q,Z).cross(s4.subVectors(J,Z)).normalize();return this.setFromNormalAndCoplanarPoint($,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Z){return Z.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Z){let Q=J.delta(qZ),$=this.normal.dot(Q);if($===0){if(this.distanceToPoint(J.start)===0)return Z.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/$;if(W<0||W>1)return null;return Z.copy(J.start).addScaledVector(Q,W)}intersectsLine(J){let Z=this.distanceToPoint(J.start),Q=this.distanceToPoint(J.end);return Z<0&&Q>0||Q<0&&Z>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Z){let Q=Z||i4.getNormalMatrix(J),$=this.coplanarPoint(qZ).applyMatrix4(J),W=this.normal.applyMatrix3(Q).normalize();return this.constant=-$.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var S6=new M6,l7=new k;class MJ{constructor(J=new m5,Z=new m5,Q=new m5,$=new m5,W=new m5,Y=new m5){this.planes=[J,Z,Q,$,W,Y]}set(J,Z,Q,$,W,Y){let X=this.planes;return X[0].copy(J),X[1].copy(Z),X[2].copy(Q),X[3].copy($),X[4].copy(W),X[5].copy(Y),this}copy(J){let Z=this.planes;for(let Q=0;Q<6;Q++)Z[Q].copy(J.planes[Q]);return this}setFromProjectionMatrix(J,Z=2000){let Q=this.planes,$=J.elements,W=$[0],Y=$[1],X=$[2],K=$[3],q=$[4],H=$[5],U=$[6],G=$[7],V=$[8],D=$[9],O=$[10],R=$[11],E=$[12],F=$[13],_=$[14],N=$[15];if(Q[0].setComponents(K-W,G-q,R-V,N-E).normalize(),Q[1].setComponents(K+W,G+q,R+V,N+E).normalize(),Q[2].setComponents(K+Y,G+H,R+D,N+F).normalize(),Q[3].setComponents(K-Y,G-H,R-D,N-F).normalize(),Q[4].setComponents(K-X,G-U,R-O,N-_).normalize(),Z===2000)Q[5].setComponents(K+X,G+U,R+O,N+_).normalize();else if(Z===2001)Q[5].setComponents(X,U,O,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Z);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();S6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Z=J.geometry;if(Z.boundingSphere===null)Z.computeBoundingSphere();S6.copy(Z.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(S6)}intersectsSprite(J){return S6.center.set(0,0,0),S6.radius=0.7071067811865476,S6.applyMatrix4(J.matrixWorld),this.intersectsSphere(S6)}intersectsSphere(J){let Z=this.planes,Q=J.center,$=-J.radius;for(let W=0;W<6;W++)if(Z[W].distanceToPoint(Q)<$)return!1;return!0}intersectsBox(J){let Z=this.planes;for(let Q=0;Q<6;Q++){let $=Z[Q];if(l7.x=$.normal.x>0?J.max.x:J.min.x,l7.y=$.normal.y>0?J.max.y:J.min.y,l7.z=$.normal.z>0?J.max.z:J.min.z,$.distanceToPoint(l7)<0)return!1}return!0}containsPoint(J){let Z=this.planes;for(let Q=0;Q<6;Q++)if(Z[Q].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function i$(){let J=null,Z=!1,Q=null,$=null;function W(Y,X){Q(Y,X),$=J.requestAnimationFrame(W)}return{start:function(){if(Z===!0)return;if(Q===null)return;$=J.requestAnimationFrame(W),Z=!0},stop:function(){J.cancelAnimationFrame($),Z=!1},setAnimationLoop:function(Y){Q=Y},setContext:function(Y){J=Y}}}function o4(J){let Z=new WeakMap;function Q(K,q){let{array:H,usage:U}=K,G=H.byteLength,V=J.createBuffer();J.bindBuffer(q,V),J.bufferData(q,H,U),K.onUploadCallback();let D;if(H instanceof Float32Array)D=J.FLOAT;else if(H instanceof Uint16Array)if(K.isFloat16BufferAttribute)D=J.HALF_FLOAT;else D=J.UNSIGNED_SHORT;else if(H instanceof Int16Array)D=J.SHORT;else if(H instanceof Uint32Array)D=J.UNSIGNED_INT;else if(H instanceof Int32Array)D=J.INT;else if(H instanceof Int8Array)D=J.BYTE;else if(H instanceof Uint8Array)D=J.UNSIGNED_BYTE;else if(H instanceof Uint8ClampedArray)D=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+H);return{buffer:V,type:D,bytesPerElement:H.BYTES_PER_ELEMENT,version:K.version,size:G}}function $(K,q,H){let{array:U,updateRanges:G}=q;if(J.bindBuffer(H,K),G.length===0)J.bufferSubData(H,0,U);else{G.sort((D,O)=>D.start-O.start);let V=0;for(let D=1;D<G.length;D++){let O=G[V],R=G[D];if(R.start<=O.start+O.count+1)O.count=Math.max(O.count,R.start+R.count-O.start);else++V,G[V]=R}G.length=V+1;for(let D=0,O=G.length;D<O;D++){let R=G[D];J.bufferSubData(H,R.start*U.BYTES_PER_ELEMENT,U,R.start,R.count)}q.clearUpdateRanges()}q.onUploadCallback()}function W(K){if(K.isInterleavedBufferAttribute)K=K.data;return Z.get(K)}function Y(K){if(K.isInterleavedBufferAttribute)K=K.data;let q=Z.get(K);if(q)J.deleteBuffer(q.buffer),Z.delete(K)}function X(K,q){if(K.isInterleavedBufferAttribute)K=K.data;if(K.isGLBufferAttribute){let U=Z.get(K);if(!U||U.version<K.version)Z.set(K,{buffer:K.buffer,type:K.type,bytesPerElement:K.elementSize,version:K.version});return}let H=Z.get(K);if(H===void 0)Z.set(K,Q(K,q));else if(H.version<K.version){if(H.size!==K.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(H.buffer,K,q),H.version=K.version}}return{get:W,remove:Y,update:X}}class N5 extends M8{constructor(J=1,Z=1,Q=1,$=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Z,widthSegments:Q,heightSegments:$};let W=J/2,Y=Z/2,X=Math.floor(Q),K=Math.floor($),q=X+1,H=K+1,U=J/X,G=Z/K,V=[],D=[],O=[],R=[];for(let E=0;E<H;E++){let F=E*G-Y;for(let _=0;_<q;_++){let N=_*U-W;D.push(N,-F,0),O.push(0,0,1),R.push(_/X),R.push(1-E/K)}}for(let E=0;E<K;E++)for(let F=0;F<X;F++){let _=F+q*E,N=F+q*(E+1),z=F+1+q*(E+1),A=F+1+q*E;V.push(_,N,A),V.push(N,z,A)}this.setIndex(V),this.setAttribute("position",new Z8(D,3)),this.setAttribute("normal",new Z8(O,3)),this.setAttribute("uv",new Z8(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new N5(J.width,J.height,J.widthSegments,J.heightSegments)}}var a4=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r4=`#ifdef USE_ALPHAHASH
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
#endif`,t4=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e4=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q1=`#ifdef USE_AOMAP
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
#endif`,$1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W1=`#ifdef USE_BATCHING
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
#endif`,Y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q1=`#ifdef USE_IRIDESCENCE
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
#endif`,U1=`#ifdef USE_BUMPMAP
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
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,N1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,R1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,M1=`#define PI 3.141592653589793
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
} // validated`,z1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,B1=`vec3 transformedNormal = objectNormal;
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
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A1="gl_FragColor = linearToOutputTexel( gl_FragColor );",I1=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,w1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,j1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h1=`#ifdef USE_GRADIENTMAP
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
}`,b1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u1=`uniform bool receiveShadow;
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
#endif`,m1=`#ifdef USE_ENVMAP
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
#endif`,l1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s1=`PhysicalMaterial material;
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
#endif`,i1=`struct PhysicalMaterial {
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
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
#endif`,r1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JY=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZY=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QY=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$Y=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,WY=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,YY=`#if defined( USE_POINTS_UV )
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
#endif`,XY=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,KY=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HY=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qY=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,UY=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VY=`#ifdef USE_MORPHTARGETS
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
#endif`,GY=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FY=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,DY=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,NY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OY=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,RY=`#ifdef USE_NORMALMAP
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
#endif`,MY=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zY=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,BY=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_Y=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,LY=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CY=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,PY=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AY=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IY=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kY=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wY=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TY=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,SY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jY=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yY=`float getShadowMask() {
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
#endif`,xY=`#ifdef USE_SKINNING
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
#endif`,hY=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bY=`#ifdef USE_SKINNING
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
#endif`,pY=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gY=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uY=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mY=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lY=`#ifdef USE_TRANSMISSION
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
#endif`,dY=`#ifdef USE_TRANSMISSION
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
#endif`,cY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iY=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,aY=`uniform sampler2D t2D;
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
}`,rY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tY=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JX=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZX=`#include <common>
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
}`,QX=`#if DEPTH_PACKING == 3200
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
}`,$X=`#define DISTANCE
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
}`,WX=`#define DISTANCE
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
}`,YX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,XX=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KX=`uniform float scale;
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
}`,HX=`uniform vec3 diffuse;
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
}`,qX=`#include <common>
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
}`,UX=`uniform vec3 diffuse;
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
}`,VX=`#define LAMBERT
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
}`,GX=`#define LAMBERT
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
}`,FX=`#define MATCAP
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
}`,DX=`#define MATCAP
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
}`,EX=`#define NORMAL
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
}`,NX=`#define NORMAL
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
}`,OX=`#define PHONG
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
}`,RX=`#define PHONG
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
}`,MX=`#define STANDARD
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
}`,zX=`#define STANDARD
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
}`,BX=`#define TOON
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
}`,_X=`#define TOON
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
}`,LX=`uniform float size;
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
}`,CX=`uniform vec3 diffuse;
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
}`,PX=`#include <common>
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
}`,AX=`uniform vec3 color;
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
}`,IX=`uniform float rotation;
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
}`,kX=`uniform vec3 diffuse;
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
}`,U8={alphahash_fragment:a4,alphahash_pars_fragment:r4,alphamap_fragment:t4,alphamap_pars_fragment:e4,alphatest_fragment:J1,alphatest_pars_fragment:Z1,aomap_fragment:Q1,aomap_pars_fragment:$1,batching_pars_vertex:W1,batching_vertex:Y1,begin_vertex:X1,beginnormal_vertex:K1,bsdfs:H1,iridescence_fragment:q1,bumpmap_pars_fragment:U1,clipping_planes_fragment:V1,clipping_planes_pars_fragment:G1,clipping_planes_pars_vertex:F1,clipping_planes_vertex:D1,color_fragment:E1,color_pars_fragment:N1,color_pars_vertex:O1,color_vertex:R1,common:M1,cube_uv_reflection_fragment:z1,defaultnormal_vertex:B1,displacementmap_pars_vertex:_1,displacementmap_vertex:L1,emissivemap_fragment:C1,emissivemap_pars_fragment:P1,colorspace_fragment:A1,colorspace_pars_fragment:I1,envmap_fragment:k1,envmap_common_pars_fragment:w1,envmap_pars_fragment:T1,envmap_pars_vertex:S1,envmap_physical_pars_fragment:m1,envmap_vertex:v1,fog_vertex:j1,fog_pars_vertex:y1,fog_fragment:f1,fog_pars_fragment:x1,gradientmap_pars_fragment:h1,lightmap_pars_fragment:b1,lights_lambert_fragment:p1,lights_lambert_pars_fragment:g1,lights_pars_begin:u1,lights_toon_fragment:l1,lights_toon_pars_fragment:d1,lights_phong_fragment:c1,lights_phong_pars_fragment:n1,lights_physical_fragment:s1,lights_physical_pars_fragment:i1,lights_fragment_begin:o1,lights_fragment_maps:a1,lights_fragment_end:r1,logdepthbuf_fragment:t1,logdepthbuf_pars_fragment:e1,logdepthbuf_pars_vertex:JY,logdepthbuf_vertex:ZY,map_fragment:QY,map_pars_fragment:$Y,map_particle_fragment:WY,map_particle_pars_fragment:YY,metalnessmap_fragment:XY,metalnessmap_pars_fragment:KY,morphinstance_vertex:HY,morphcolor_vertex:qY,morphnormal_vertex:UY,morphtarget_pars_vertex:VY,morphtarget_vertex:GY,normal_fragment_begin:FY,normal_fragment_maps:DY,normal_pars_fragment:EY,normal_pars_vertex:NY,normal_vertex:OY,normalmap_pars_fragment:RY,clearcoat_normal_fragment_begin:MY,clearcoat_normal_fragment_maps:zY,clearcoat_pars_fragment:BY,iridescence_pars_fragment:_Y,opaque_fragment:LY,packing:CY,premultiplied_alpha_fragment:PY,project_vertex:AY,dithering_fragment:IY,dithering_pars_fragment:kY,roughnessmap_fragment:wY,roughnessmap_pars_fragment:TY,shadowmap_pars_fragment:SY,shadowmap_pars_vertex:vY,shadowmap_vertex:jY,shadowmask_pars_fragment:yY,skinbase_vertex:fY,skinning_pars_vertex:xY,skinning_vertex:hY,skinnormal_vertex:bY,specularmap_fragment:pY,specularmap_pars_fragment:gY,tonemapping_fragment:uY,tonemapping_pars_fragment:mY,transmission_fragment:lY,transmission_pars_fragment:dY,uv_pars_fragment:cY,uv_pars_vertex:nY,uv_vertex:sY,worldpos_vertex:iY,background_vert:oY,background_frag:aY,backgroundCube_vert:rY,backgroundCube_frag:tY,cube_vert:eY,cube_frag:JX,depth_vert:ZX,depth_frag:QX,distanceRGBA_vert:$X,distanceRGBA_frag:WX,equirect_vert:YX,equirect_frag:XX,linedashed_vert:KX,linedashed_frag:HX,meshbasic_vert:qX,meshbasic_frag:UX,meshlambert_vert:VX,meshlambert_frag:GX,meshmatcap_vert:FX,meshmatcap_frag:DX,meshnormal_vert:EX,meshnormal_frag:NX,meshphong_vert:OX,meshphong_frag:RX,meshphysical_vert:MX,meshphysical_frag:zX,meshtoon_vert:BX,meshtoon_frag:_X,points_vert:LX,points_frag:CX,shadow_vert:PX,shadow_frag:AX,sprite_vert:IX,sprite_frag:kX},C0={common:{diffuse:{value:new H0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new K8},alphaMap:{value:null},alphaMapTransform:{value:new K8},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K8}},envmap:{envMap:{value:null},envMapRotation:{value:new K8},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K8}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K8}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K8},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K8},normalScale:{value:new e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K8},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K8}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K8}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K8}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new H0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new H0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K8},alphaTest:{value:0},uvTransform:{value:new K8}},sprite:{diffuse:{value:new H0(16777215)},opacity:{value:1},center:{value:new e(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K8},alphaMap:{value:null},alphaMapTransform:{value:new K8},alphaTest:{value:0}}},l5={basic:{uniforms:K5([C0.common,C0.specularmap,C0.envmap,C0.aomap,C0.lightmap,C0.fog]),vertexShader:U8.meshbasic_vert,fragmentShader:U8.meshbasic_frag},lambert:{uniforms:K5([C0.common,C0.specularmap,C0.envmap,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.fog,C0.lights,{emissive:{value:new H0(0)}}]),vertexShader:U8.meshlambert_vert,fragmentShader:U8.meshlambert_frag},phong:{uniforms:K5([C0.common,C0.specularmap,C0.envmap,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.fog,C0.lights,{emissive:{value:new H0(0)},specular:{value:new H0(1118481)},shininess:{value:30}}]),vertexShader:U8.meshphong_vert,fragmentShader:U8.meshphong_frag},standard:{uniforms:K5([C0.common,C0.envmap,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.roughnessmap,C0.metalnessmap,C0.fog,C0.lights,{emissive:{value:new H0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U8.meshphysical_vert,fragmentShader:U8.meshphysical_frag},toon:{uniforms:K5([C0.common,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.gradientmap,C0.fog,C0.lights,{emissive:{value:new H0(0)}}]),vertexShader:U8.meshtoon_vert,fragmentShader:U8.meshtoon_frag},matcap:{uniforms:K5([C0.common,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.fog,{matcap:{value:null}}]),vertexShader:U8.meshmatcap_vert,fragmentShader:U8.meshmatcap_frag},points:{uniforms:K5([C0.points,C0.fog]),vertexShader:U8.points_vert,fragmentShader:U8.points_frag},dashed:{uniforms:K5([C0.common,C0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U8.linedashed_vert,fragmentShader:U8.linedashed_frag},depth:{uniforms:K5([C0.common,C0.displacementmap]),vertexShader:U8.depth_vert,fragmentShader:U8.depth_frag},normal:{uniforms:K5([C0.common,C0.bumpmap,C0.normalmap,C0.displacementmap,{opacity:{value:1}}]),vertexShader:U8.meshnormal_vert,fragmentShader:U8.meshnormal_frag},sprite:{uniforms:K5([C0.sprite,C0.fog]),vertexShader:U8.sprite_vert,fragmentShader:U8.sprite_frag},background:{uniforms:{uvTransform:{value:new K8},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U8.background_vert,fragmentShader:U8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K8}},vertexShader:U8.backgroundCube_vert,fragmentShader:U8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U8.cube_vert,fragmentShader:U8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U8.equirect_vert,fragmentShader:U8.equirect_frag},distanceRGBA:{uniforms:K5([C0.common,C0.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:U8.distanceRGBA_vert,fragmentShader:U8.distanceRGBA_frag},shadow:{uniforms:K5([C0.lights,C0.fog,{color:{value:new H0(0)},opacity:{value:1}}]),vertexShader:U8.shadow_vert,fragmentShader:U8.shadow_frag}};l5.physical={uniforms:K5([l5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K8},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K8},clearcoatNormalScale:{value:new e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K8},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K8},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K8},sheen:{value:0},sheenColor:{value:new H0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K8},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K8},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K8},transmissionSamplerSize:{value:new e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K8},attenuationDistance:{value:0},attenuationColor:{value:new H0(0)},specularColor:{value:new H0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K8},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K8},anisotropyVector:{value:new e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K8}}]),vertexShader:U8.meshphysical_vert,fragmentShader:U8.meshphysical_frag};var d7={r:0,b:0,g:0},v6=new c5,wX=new N8;function TX(J,Z,Q,$,W,Y,X){let K=new H0(0),q=Y===!0?0:1,H,U,G=null,V=0,D=null;function O(_){let N=_.isScene===!0?_.background:null;if(N&&N.isTexture)N=(_.backgroundBlurriness>0?Q:Z).get(N);return N}function R(_){let N=!1,z=O(_);if(z===null)F(K,q);else if(z&&z.isColor)F(z,1),N=!0;let A=J.xr.getEnvironmentBlendMode();if(A==="additive")$.buffers.color.setClear(0,0,0,1,X);else if(A==="alpha-blend")$.buffers.color.setClear(0,0,0,0,X);if(J.autoClear||N)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function E(_,N){let z=O(N);if(z&&(z.isCubeTexture||z.mapping===306)){if(U===void 0)U=new t(new p8(1,1,1),new b8({name:"BackgroundCubeMaterial",uniforms:M9(l5.backgroundCube.uniforms),vertexShader:l5.backgroundCube.vertexShader,fragmentShader:l5.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(A,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(U);if(v6.copy(N.backgroundRotation),v6.x*=-1,v6.y*=-1,v6.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1)v6.y*=-1,v6.z*=-1;if(U.material.uniforms.envMap.value=z,U.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,U.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(wX.makeRotationFromEuler(v6)),U.material.toneMapped=G8.getTransfer(z.colorSpace)!=="srgb",G!==z||V!==z.version||D!==J.toneMapping)U.material.needsUpdate=!0,G=z,V=z.version,D=J.toneMapping;U.layers.enableAll(),_.unshift(U,U.geometry,U.material,0,0,null)}else if(z&&z.isTexture){if(H===void 0)H=new t(new N5(2,2),new b8({name:"BackgroundMaterial",uniforms:M9(l5.background.uniforms),vertexShader:l5.background.vertexShader,fragmentShader:l5.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),H.geometry.deleteAttribute("normal"),Object.defineProperty(H.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(H);if(H.material.uniforms.t2D.value=z,H.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,H.material.toneMapped=G8.getTransfer(z.colorSpace)!=="srgb",z.matrixAutoUpdate===!0)z.updateMatrix();if(H.material.uniforms.uvTransform.value.copy(z.matrix),G!==z||V!==z.version||D!==J.toneMapping)H.material.needsUpdate=!0,G=z,V=z.version,D=J.toneMapping;H.layers.enableAll(),_.unshift(H,H.geometry,H.material,0,0,null)}}function F(_,N){_.getRGB(d7,c$(J)),$.buffers.color.setClear(d7.r,d7.g,d7.b,N,X)}return{getClearColor:function(){return K},setClearColor:function(_,N=1){K.set(_),q=N,F(K,q)},getClearAlpha:function(){return q},setClearAlpha:function(_){q=_,F(K,q)},render:R,addToRenderList:E}}function SX(J,Z){let Q=J.getParameter(J.MAX_VERTEX_ATTRIBS),$={},W=V(null),Y=W,X=!1;function K(M,T,j,y,h){let s=!1,n=G(y,j,T);if(Y!==n)Y=n,H(Y.object);if(s=D(M,y,j,h),s)O(M,y,j,h);if(h!==null)Z.update(h,J.ELEMENT_ARRAY_BUFFER);if(s||X){if(X=!1,z(M,T,j,y),h!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Z.get(h).buffer)}}function q(){return J.createVertexArray()}function H(M){return J.bindVertexArray(M)}function U(M){return J.deleteVertexArray(M)}function G(M,T,j){let y=j.wireframe===!0,h=$[M.id];if(h===void 0)h={},$[M.id]=h;let s=h[T.id];if(s===void 0)s={},h[T.id]=s;let n=s[y];if(n===void 0)n=V(q()),s[y]=n;return n}function V(M){let T=[],j=[],y=[];for(let h=0;h<Q;h++)T[h]=0,j[h]=0,y[h]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:j,attributeDivisors:y,object:M,attributes:{},index:null}}function D(M,T,j,y){let h=Y.attributes,s=T.attributes,n=0,q0=j.getAttributes();for(let l in q0)if(q0[l].location>=0){let _0=h[l],b0=s[l];if(b0===void 0){if(l==="instanceMatrix"&&M.instanceMatrix)b0=M.instanceMatrix;if(l==="instanceColor"&&M.instanceColor)b0=M.instanceColor}if(_0===void 0)return!0;if(_0.attribute!==b0)return!0;if(b0&&_0.data!==b0.data)return!0;n++}if(Y.attributesNum!==n)return!0;if(Y.index!==y)return!0;return!1}function O(M,T,j,y){let h={},s=T.attributes,n=0,q0=j.getAttributes();for(let l in q0)if(q0[l].location>=0){let _0=s[l];if(_0===void 0){if(l==="instanceMatrix"&&M.instanceMatrix)_0=M.instanceMatrix;if(l==="instanceColor"&&M.instanceColor)_0=M.instanceColor}let b0={};if(b0.attribute=_0,_0&&_0.data)b0.data=_0.data;h[l]=b0,n++}Y.attributes=h,Y.attributesNum=n,Y.index=y}function R(){let M=Y.newAttributes;for(let T=0,j=M.length;T<j;T++)M[T]=0}function E(M){F(M,0)}function F(M,T){let{newAttributes:j,enabledAttributes:y,attributeDivisors:h}=Y;if(j[M]=1,y[M]===0)J.enableVertexAttribArray(M),y[M]=1;if(h[M]!==T)J.vertexAttribDivisor(M,T),h[M]=T}function _(){let{newAttributes:M,enabledAttributes:T}=Y;for(let j=0,y=T.length;j<y;j++)if(T[j]!==M[j])J.disableVertexAttribArray(j),T[j]=0}function N(M,T,j,y,h,s,n){if(n===!0)J.vertexAttribIPointer(M,T,j,h,s);else J.vertexAttribPointer(M,T,j,y,h,s)}function z(M,T,j,y){R();let h=y.attributes,s=j.getAttributes(),n=T.defaultAttributeValues;for(let q0 in s){let l=s[q0];if(l.location>=0){let J0=h[q0];if(J0===void 0){if(q0==="instanceMatrix"&&M.instanceMatrix)J0=M.instanceMatrix;if(q0==="instanceColor"&&M.instanceColor)J0=M.instanceColor}if(J0!==void 0){let{normalized:_0,itemSize:b0}=J0,t0=Z.get(J0);if(t0===void 0)continue;let{buffer:Z0,type:F0,bytesPerElement:p0}=t0,S0=F0===J.INT||F0===J.UNSIGNED_INT||J0.gpuType===1013;if(J0.isInterleavedBufferAttribute){let L0=J0.data,c0=L0.stride,W8=J0.offset;if(L0.isInstancedInterleavedBuffer){for(let s0=0;s0<l.locationSize;s0++)F(l.location+s0,L0.meshPerAttribute);if(M.isInstancedMesh!==!0&&y._maxInstanceCount===void 0)y._maxInstanceCount=L0.meshPerAttribute*L0.count}else for(let s0=0;s0<l.locationSize;s0++)E(l.location+s0);J.bindBuffer(J.ARRAY_BUFFER,Z0);for(let s0=0;s0<l.locationSize;s0++)N(l.location+s0,b0/l.locationSize,F0,_0,c0*p0,(W8+b0/l.locationSize*s0)*p0,S0)}else{if(J0.isInstancedBufferAttribute){for(let L0=0;L0<l.locationSize;L0++)F(l.location+L0,J0.meshPerAttribute);if(M.isInstancedMesh!==!0&&y._maxInstanceCount===void 0)y._maxInstanceCount=J0.meshPerAttribute*J0.count}else for(let L0=0;L0<l.locationSize;L0++)E(l.location+L0);J.bindBuffer(J.ARRAY_BUFFER,Z0);for(let L0=0;L0<l.locationSize;L0++)N(l.location+L0,b0/l.locationSize,F0,_0,b0*p0,b0/l.locationSize*L0*p0,S0)}}else if(n!==void 0){let _0=n[q0];if(_0!==void 0)switch(_0.length){case 2:J.vertexAttrib2fv(l.location,_0);break;case 3:J.vertexAttrib3fv(l.location,_0);break;case 4:J.vertexAttrib4fv(l.location,_0);break;default:J.vertexAttrib1fv(l.location,_0)}}}}_()}function A(){S();for(let M in $){let T=$[M];for(let j in T){let y=T[j];for(let h in y)U(y[h].object),delete y[h];delete T[j]}delete $[M]}}function P(M){if($[M.id]===void 0)return;let T=$[M.id];for(let j in T){let y=T[j];for(let h in y)U(y[h].object),delete y[h];delete T[j]}delete $[M.id]}function C(M){for(let T in $){let j=$[T];if(j[M.id]===void 0)continue;let y=j[M.id];for(let h in y)U(y[h].object),delete y[h];delete j[M.id]}}function S(){if(L(),X=!0,Y===W)return;Y=W,H(Y.object)}function L(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:K,reset:S,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:P,releaseStatesOfProgram:C,initAttributes:R,enableAttribute:E,disableUnusedAttributes:_}}function vX(J,Z,Q){let $;function W(H){$=H}function Y(H,U){J.drawArrays($,H,U),Q.update(U,$,1)}function X(H,U,G){if(G===0)return;J.drawArraysInstanced($,H,U,G),Q.update(U,$,G)}function K(H,U,G){if(G===0)return;Z.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,H,0,U,0,G);let D=0;for(let O=0;O<G;O++)D+=U[O];Q.update(D,$,1)}function q(H,U,G,V){if(G===0)return;let D=Z.get("WEBGL_multi_draw");if(D===null)for(let O=0;O<H.length;O++)X(H[O],U[O],V[O]);else{D.multiDrawArraysInstancedWEBGL($,H,0,U,0,V,0,G);let O=0;for(let R=0;R<G;R++)O+=U[R]*V[R];Q.update(O,$,1)}}this.setMode=W,this.render=Y,this.renderInstances=X,this.renderMultiDraw=K,this.renderMultiDrawInstances=q}function jX(J,Z,Q,$){let W;function Y(){if(W!==void 0)return W;if(Z.has("EXT_texture_filter_anisotropic")===!0){let C=Z.get("EXT_texture_filter_anisotropic");W=J.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function X(C){if(C!==1023&&$.convert(C)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function K(C){let S=C===1016&&(Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float"));if(C!==1009&&$.convert(C)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==1015&&!S)return!1;return!0}function q(C){if(C==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";C="mediump"}if(C==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let H=Q.precision!==void 0?Q.precision:"highp",U=q(H);if(U!==H)console.warn("THREE.WebGLRenderer:",H,"not supported, using",U,"instead."),H=U;let G=Q.logarithmicDepthBuffer===!0,V=Q.reverseDepthBuffer===!0&&Z.has("EXT_clip_control"),D=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),O=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),E=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),F=J.getParameter(J.MAX_VERTEX_ATTRIBS),_=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),N=J.getParameter(J.MAX_VARYING_VECTORS),z=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),A=O>0,P=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Y,getMaxPrecision:q,textureFormatReadable:X,textureTypeReadable:K,precision:H,logarithmicDepthBuffer:G,reverseDepthBuffer:V,maxTextures:D,maxVertexTextures:O,maxTextureSize:R,maxCubemapSize:E,maxAttributes:F,maxVertexUniforms:_,maxVaryings:N,maxFragmentUniforms:z,vertexTextures:A,maxSamples:P}}function yX(J){let Z=this,Q=null,$=0,W=!1,Y=!1,X=new m5,K=new K8,q={value:null,needsUpdate:!1};this.uniform=q,this.numPlanes=0,this.numIntersection=0,this.init=function(G,V){let D=G.length!==0||V||$!==0||W;return W=V,$=G.length,D},this.beginShadows=function(){Y=!0,U(null)},this.endShadows=function(){Y=!1},this.setGlobalState=function(G,V){Q=U(G,V,0)},this.setState=function(G,V,D){let{clippingPlanes:O,clipIntersection:R,clipShadows:E}=G,F=J.get(G);if(!W||O===null||O.length===0||Y&&!E)if(Y)U(null);else H();else{let _=Y?0:$,N=_*4,z=F.clippingState||null;q.value=z,z=U(O,V,N,D);for(let A=0;A!==N;++A)z[A]=Q[A];F.clippingState=z,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=_}};function H(){if(q.value!==Q)q.value=Q,q.needsUpdate=$>0;Z.numPlanes=$,Z.numIntersection=0}function U(G,V,D,O){let R=G!==null?G.length:0,E=null;if(R!==0){if(E=q.value,O!==!0||E===null){let F=D+R*4,_=V.matrixWorldInverse;if(K.getNormalMatrix(_),E===null||E.length<F)E=new Float32Array(F);for(let N=0,z=D;N!==R;++N,z+=4)X.copy(G[N]).applyMatrix4(_,K),X.normal.toArray(E,z),E[z+3]=X.constant}q.value=E,q.needsUpdate=!0}return Z.numPlanes=R,Z.numIntersection=0,E}}function fX(J){let Z=new WeakMap;function Q(X,K){if(K===303)X.mapping=301;else if(K===304)X.mapping=302;return X}function $(X){if(X&&X.isTexture){let K=X.mapping;if(K===303||K===304)if(Z.has(X)){let q=Z.get(X).texture;return Q(q,X.mapping)}else{let q=X.image;if(q&&q.height>0){let H=new s$(q.height);return H.fromEquirectangularTexture(J,X),Z.set(X,H),X.addEventListener("dispose",W),Q(H.texture,X.mapping)}else return null}}return X}function W(X){let K=X.target;K.removeEventListener("dispose",W);let q=Z.get(K);if(q!==void 0)Z.delete(K),q.dispose()}function Y(){Z=new WeakMap}return{get:$,dispose:Y}}class Y7 extends yZ{constructor(J=-1,Z=1,Q=1,$=-1,W=0.1,Y=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Z,this.top=Q,this.bottom=$,this.near=W,this.far=Y,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Z,Q,$,W,Y){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=Q,this.view.offsetY=$,this.view.width=W,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Z=(this.top-this.bottom)/(2*this.zoom),Q=(this.right+this.left)/2,$=(this.top+this.bottom)/2,W=Q-J,Y=Q+J,X=$+Z,K=$-Z;if(this.view!==null&&this.view.enabled){let q=(this.right-this.left)/this.view.fullWidth/this.zoom,H=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=q*this.view.offsetX,Y=W+q*this.view.width,X-=H*this.view.offsetY,K=X-H*this.view.height}this.projectionMatrix.makeOrthographic(W,Y,X,K,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.zoom=this.zoom,Z.object.left=this.left,Z.object.right=this.right,Z.object.top=this.top,Z.object.bottom=this.bottom,Z.object.near=this.near,Z.object.far=this.far,this.view!==null)Z.object.view=Object.assign({},this.view);return Z}}var N9=4,mQ=[0.125,0.215,0.35,0.446,0.526,0.582],f6=20,UZ=new Y7,lQ=new H0,VZ=null,GZ=0,FZ=0,DZ=!1,y6=(1+Math.sqrt(5))/2,U9=1/y6,dQ=[new k(-y6,U9,0),new k(y6,U9,0),new k(-U9,0,y6),new k(U9,0,y6),new k(0,y6,-U9),new k(0,y6,U9),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class e9{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Z=0,Q=0.1,$=100){VZ=this._renderer.getRenderTarget(),GZ=this._renderer.getActiveCubeFace(),FZ=this._renderer.getActiveMipmapLevel(),DZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let W=this._allocateTargets();if(W.depthBuffer=!0,this._sceneToCubeUV(J,Q,$,W),Z>0)this._blur(W,0,0,Z);return this._applyPMREM(W),this._cleanup(W),W}fromEquirectangular(J,Z=null){return this._fromTexture(J,Z)}fromCubemap(J,Z=null){return this._fromTexture(J,Z)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=sQ(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=nQ(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(VZ,GZ,FZ),this._renderer.xr.enabled=DZ,J.scissorTest=!1,c7(J,0,0,J.width,J.height)}_fromTexture(J,Z){if(J.mapping===301||J.mapping===302)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);VZ=this._renderer.getRenderTarget(),GZ=this._renderer.getActiveCubeFace(),FZ=this._renderer.getActiveMipmapLevel(),DZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Q=Z||this._allocateTargets();return this._textureToCubeUV(J,Q),this._applyPMREM(Q),this._cleanup(Q),Q}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Z=4*this._cubeSize,Q={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},$=cQ(J,Z,Q);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Z){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=cQ(J,Z,Q);let{_lodMax:W}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xX(W)),this._blurMaterial=hX(W,J,Z)}return $}_compileMaterial(J){let Z=new t(this._lodPlanes[0],J);this._renderer.compile(Z,UZ)}_sceneToCubeUV(J,Z,Q,$){let X=new H5(90,1,Z,Q),K=[1,-1,1,1,1,1],q=[1,1,1,-1,-1,-1],H=this._renderer,U=H.autoClear,G=H.toneMapping;H.getClearColor(lQ),H.toneMapping=0,H.autoClear=!1;let V=new B8({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),D=new t(new p8,V),O=!1,R=J.background;if(R){if(R.isColor)V.color.copy(R),J.background=null,O=!0}else V.color.copy(lQ),O=!0;for(let E=0;E<6;E++){let F=E%3;if(F===0)X.up.set(0,K[E],0),X.lookAt(q[E],0,0);else if(F===1)X.up.set(0,0,K[E]),X.lookAt(0,q[E],0);else X.up.set(0,K[E],0),X.lookAt(0,0,q[E]);let _=this._cubeSize;if(c7($,F*_,E>2?_:0,_,_),H.setRenderTarget($),O)H.render(D,X);H.render(J,X)}D.geometry.dispose(),D.material.dispose(),H.toneMapping=G,H.autoClear=U,J.background=R}_textureToCubeUV(J,Z){let Q=this._renderer,$=J.mapping===301||J.mapping===302;if($){if(this._cubemapMaterial===null)this._cubemapMaterial=sQ();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=nQ();let W=$?this._cubemapMaterial:this._equirectMaterial,Y=new t(this._lodPlanes[0],W),X=W.uniforms;X.envMap.value=J;let K=this._cubeSize;c7(Z,0,0,3*K,2*K),Q.setRenderTarget(Z),Q.render(Y,UZ)}_applyPMREM(J){let Z=this._renderer,Q=Z.autoClear;Z.autoClear=!1;let $=this._lodPlanes.length;for(let W=1;W<$;W++){let Y=Math.sqrt(this._sigmas[W]*this._sigmas[W]-this._sigmas[W-1]*this._sigmas[W-1]),X=dQ[($-W-1)%dQ.length];this._blur(J,W-1,W,Y,X)}Z.autoClear=Q}_blur(J,Z,Q,$,W){let Y=this._pingPongRenderTarget;this._halfBlur(J,Y,Z,Q,$,"latitudinal",W),this._halfBlur(Y,J,Q,Q,$,"longitudinal",W)}_halfBlur(J,Z,Q,$,W,Y,X){let K=this._renderer,q=this._blurMaterial;if(Y!=="latitudinal"&&Y!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let H=3,U=new t(this._lodPlanes[$],q),G=q.uniforms,V=this._sizeLods[Q]-1,D=isFinite(W)?Math.PI/(2*V):2*Math.PI/(2*f6-1),O=W/D,R=isFinite(W)?1+Math.floor(H*O):f6;if(R>f6)console.warn(`sigmaRadians, ${W}, is too large and will clip, as it requested ${R} samples when the maximum is set to ${f6}`);let E=[],F=0;for(let P=0;P<f6;++P){let C=P/O,S=Math.exp(-C*C/2);if(E.push(S),P===0)F+=S;else if(P<R)F+=2*S}for(let P=0;P<E.length;P++)E[P]=E[P]/F;if(G.envMap.value=J.texture,G.samples.value=R,G.weights.value=E,G.latitudinal.value=Y==="latitudinal",X)G.poleAxis.value=X;let{_lodMax:_}=this;G.dTheta.value=D,G.mipInt.value=_-Q;let N=this._sizeLods[$],z=3*N*($>_-N9?$-_+N9:0),A=4*(this._cubeSize-N);c7(Z,z,A,3*N,2*N),K.setRenderTarget(Z),K.render(U,UZ)}}function xX(J){let Z=[],Q=[],$=[],W=J,Y=J-N9+1+mQ.length;for(let X=0;X<Y;X++){let K=Math.pow(2,W);Q.push(K);let q=1/K;if(X>J-N9)q=mQ[X-J+N9-1];else if(X===0)q=0;$.push(q);let H=1/(K-2),U=-H,G=1+H,V=[U,U,G,U,G,G,U,U,G,G,U,G],D=6,O=6,R=3,E=2,F=1,_=new Float32Array(R*O*D),N=new Float32Array(E*O*D),z=new Float32Array(F*O*D);for(let P=0;P<D;P++){let C=P%3*2/3-1,S=P>2?0:-1,L=[C,S,0,C+0.6666666666666666,S,0,C+0.6666666666666666,S+1,0,C,S,0,C+0.6666666666666666,S+1,0,C,S+1,0];_.set(L,R*O*P),N.set(V,E*O*P);let M=[P,P,P,P,P,P];z.set(M,F*O*P)}let A=new M8;if(A.setAttribute("position",new x8(_,R)),A.setAttribute("uv",new x8(N,E)),A.setAttribute("faceIndex",new x8(z,F)),Z.push(A),W>N9)W--}return{lodPlanes:Z,sizeLods:Q,sigmas:$}}function cQ(J,Z,Q){let $=new Z5(J,Z,Q);return $.texture.mapping=306,$.texture.name="PMREM.cubeUv",$.scissorTest=!0,$}function c7(J,Z,Q,$,W){J.viewport.set(Z,Q,$,W),J.scissor.set(Z,Q,$,W)}function hX(J,Z,Q){let $=new Float32Array(f6),W=new k(0,1,0);return new b8({name:"SphericalGaussianBlur",defines:{n:f6,CUBEUV_TEXEL_WIDTH:1/Z,CUBEUV_TEXEL_HEIGHT:1/Q,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:$},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:W}},vertexShader:xZ(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function nQ(){return new b8({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xZ(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function sQ(){return new b8({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function xZ(){return`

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
	`}function bX(J){let Z=new WeakMap,Q=null;function $(K){if(K&&K.isTexture){let q=K.mapping,H=q===303||q===304,U=q===301||q===302;if(H||U){let G=Z.get(K),V=G!==void 0?G.texture.pmremVersion:0;if(K.isRenderTargetTexture&&K.pmremVersion!==V){if(Q===null)Q=new e9(J);return G=H?Q.fromEquirectangular(K,G):Q.fromCubemap(K,G),G.texture.pmremVersion=K.pmremVersion,Z.set(K,G),G.texture}else if(G!==void 0)return G.texture;else{let D=K.image;if(H&&D&&D.height>0||U&&D&&W(D)){if(Q===null)Q=new e9(J);return G=H?Q.fromEquirectangular(K):Q.fromCubemap(K),G.texture.pmremVersion=K.pmremVersion,Z.set(K,G),K.addEventListener("dispose",Y),G.texture}else return null}}}return K}function W(K){let q=0,H=6;for(let U=0;U<H;U++)if(K[U]!==void 0)q++;return q===H}function Y(K){let q=K.target;q.removeEventListener("dispose",Y);let H=Z.get(q);if(H!==void 0)Z.delete(q),H.dispose()}function X(){if(Z=new WeakMap,Q!==null)Q.dispose(),Q=null}return{get:$,dispose:X}}function pX(J){let Z={};function Q($){if(Z[$]!==void 0)return Z[$];let W;switch($){case"WEBGL_depth_texture":W=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":W=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":W=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":W=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:W=J.getExtension($)}return Z[$]=W,W}return{has:function($){return Q($)!==null},init:function(){Q("EXT_color_buffer_float"),Q("WEBGL_clip_cull_distance"),Q("OES_texture_float_linear"),Q("EXT_color_buffer_half_float"),Q("WEBGL_multisampled_render_to_texture"),Q("WEBGL_render_shared_exponent")},get:function($){let W=Q($);if(W===null)c9("THREE.WebGLRenderer: "+$+" extension not supported.");return W}}}function gX(J,Z,Q,$){let W={},Y=new WeakMap;function X(G){let V=G.target;if(V.index!==null)Z.remove(V.index);for(let O in V.attributes)Z.remove(V.attributes[O]);for(let O in V.morphAttributes){let R=V.morphAttributes[O];for(let E=0,F=R.length;E<F;E++)Z.remove(R[E])}V.removeEventListener("dispose",X),delete W[V.id];let D=Y.get(V);if(D)Z.remove(D),Y.delete(V);if($.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;Q.memory.geometries--}function K(G,V){if(W[V.id]===!0)return V;return V.addEventListener("dispose",X),W[V.id]=!0,Q.memory.geometries++,V}function q(G){let V=G.attributes;for(let O in V)Z.update(V[O],J.ARRAY_BUFFER);let D=G.morphAttributes;for(let O in D){let R=D[O];for(let E=0,F=R.length;E<F;E++)Z.update(R[E],J.ARRAY_BUFFER)}}function H(G){let V=[],D=G.index,O=G.attributes.position,R=0;if(D!==null){let _=D.array;R=D.version;for(let N=0,z=_.length;N<z;N+=3){let A=_[N+0],P=_[N+1],C=_[N+2];V.push(A,P,P,C,C,A)}}else if(O!==void 0){let _=O.array;R=O.version;for(let N=0,z=_.length/3-1;N<z;N+=3){let A=N+0,P=N+1,C=N+2;V.push(A,P,P,C,C,A)}}else return;let E=new((g$(V))?jZ:vZ)(V,1);E.version=R;let F=Y.get(G);if(F)Z.remove(F);Y.set(G,E)}function U(G){let V=Y.get(G);if(V){let D=G.index;if(D!==null){if(V.version<D.version)H(G)}}else H(G);return Y.get(G)}return{get:K,update:q,getWireframeAttribute:U}}function uX(J,Z,Q){let $;function W(V){$=V}let Y,X;function K(V){Y=V.type,X=V.bytesPerElement}function q(V,D){J.drawElements($,D,Y,V*X),Q.update(D,$,1)}function H(V,D,O){if(O===0)return;J.drawElementsInstanced($,D,Y,V*X,O),Q.update(D,$,O)}function U(V,D,O){if(O===0)return;Z.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,D,0,Y,V,0,O);let E=0;for(let F=0;F<O;F++)E+=D[F];Q.update(E,$,1)}function G(V,D,O,R){if(O===0)return;let E=Z.get("WEBGL_multi_draw");if(E===null)for(let F=0;F<V.length;F++)H(V[F]/X,D[F],R[F]);else{E.multiDrawElementsInstancedWEBGL($,D,0,Y,V,0,R,0,O);let F=0;for(let _=0;_<O;_++)F+=D[_]*R[_];Q.update(F,$,1)}}this.setMode=W,this.setIndex=K,this.render=q,this.renderInstances=H,this.renderMultiDraw=U,this.renderMultiDrawInstances=G}function mX(J){let Z={geometries:0,textures:0},Q={frame:0,calls:0,triangles:0,points:0,lines:0};function $(Y,X,K){switch(Q.calls++,X){case J.TRIANGLES:Q.triangles+=K*(Y/3);break;case J.LINES:Q.lines+=K*(Y/2);break;case J.LINE_STRIP:Q.lines+=K*(Y-1);break;case J.LINE_LOOP:Q.lines+=K*Y;break;case J.POINTS:Q.points+=K*Y;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",X);break}}function W(){Q.calls=0,Q.triangles=0,Q.points=0,Q.lines=0}return{memory:Z,render:Q,programs:null,autoReset:!0,reset:W,update:$}}function lX(J,Z,Q){let $=new WeakMap,W=new C8;function Y(X,K,q){let H=X.morphTargetInfluences,U=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,G=U!==void 0?U.length:0,V=$.get(K);if(V===void 0||V.count!==G){let L=function(){C.dispose(),$.delete(K),K.removeEventListener("dispose",L)};if(V!==void 0)V.texture.dispose();let D=K.morphAttributes.position!==void 0,O=K.morphAttributes.normal!==void 0,R=K.morphAttributes.color!==void 0,E=K.morphAttributes.position||[],F=K.morphAttributes.normal||[],_=K.morphAttributes.color||[],N=0;if(D===!0)N=1;if(O===!0)N=2;if(R===!0)N=3;let z=K.attributes.position.count*N,A=1;if(z>Z.maxTextureSize)A=Math.ceil(z/Z.maxTextureSize),z=Z.maxTextureSize;let P=new Float32Array(z*A*4*G),C=new SZ(P,z,A,G);C.type=1015,C.needsUpdate=!0;let S=N*4;for(let M=0;M<G;M++){let T=E[M],j=F[M],y=_[M],h=z*A*4*M;for(let s=0;s<T.count;s++){let n=s*S;if(D===!0)W.fromBufferAttribute(T,s),P[h+n+0]=W.x,P[h+n+1]=W.y,P[h+n+2]=W.z,P[h+n+3]=0;if(O===!0)W.fromBufferAttribute(j,s),P[h+n+4]=W.x,P[h+n+5]=W.y,P[h+n+6]=W.z,P[h+n+7]=0;if(R===!0)W.fromBufferAttribute(y,s),P[h+n+8]=W.x,P[h+n+9]=W.y,P[h+n+10]=W.z,P[h+n+11]=y.itemSize===4?W.w:1}}V={count:G,texture:C,size:new e(z,A)},$.set(K,V),K.addEventListener("dispose",L)}if(X.isInstancedMesh===!0&&X.morphTexture!==null)q.getUniforms().setValue(J,"morphTexture",X.morphTexture,Q);else{let D=0;for(let R=0;R<H.length;R++)D+=H[R];let O=K.morphTargetsRelative?1:1-D;q.getUniforms().setValue(J,"morphTargetBaseInfluence",O),q.getUniforms().setValue(J,"morphTargetInfluences",H)}q.getUniforms().setValue(J,"morphTargetsTexture",V.texture,Q),q.getUniforms().setValue(J,"morphTargetsTextureSize",V.size)}return{update:Y}}function dX(J,Z,Q,$){let W=new WeakMap;function Y(q){let H=$.render.frame,U=q.geometry,G=Z.get(q,U);if(W.get(G)!==H)Z.update(G),W.set(G,H);if(q.isInstancedMesh){if(q.hasEventListener("dispose",K)===!1)q.addEventListener("dispose",K);if(W.get(q)!==H){if(Q.update(q.instanceMatrix,J.ARRAY_BUFFER),q.instanceColor!==null)Q.update(q.instanceColor,J.ARRAY_BUFFER);W.set(q,H)}}if(q.isSkinnedMesh){let V=q.skeleton;if(W.get(V)!==H)V.update(),W.set(V,H)}return G}function X(){W=new WeakMap}function K(q){let H=q.target;if(H.removeEventListener("dispose",K),Q.remove(H.instanceMatrix),H.instanceColor!==null)Q.remove(H.instanceColor)}return{update:Y,dispose:X}}class hZ extends J5{constructor(J,Z,Q,$,W,Y,X,K,q,H=1026){if(H!==1026&&H!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(Q===void 0&&H===1026)Q=1014;if(Q===void 0&&H===1027)Q=1020;super(null,$,W,Y,X,K,H,Q,q);this.isDepthTexture=!0,this.image={width:J,height:Z},this.magFilter=X!==void 0?X:1003,this.minFilter=K!==void 0?K:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Z=super.toJSON(J);if(this.compareFunction!==null)Z.compareFunction=this.compareFunction;return Z}}var o$=new J5,iQ=new hZ(1,1),a$=new SZ,r$=new l$,t$=new fZ,oQ=[],aQ=[],rQ=new Float32Array(16),tQ=new Float32Array(9),eQ=new Float32Array(4);function z9(J,Z,Q){let $=J[0];if($<=0||$>0)return J;let W=Z*Q,Y=oQ[W];if(Y===void 0)Y=new Float32Array(W),oQ[W]=Y;if(Z!==0){$.toArray(Y,0);for(let X=1,K=0;X!==Z;++X)K+=Q,J[X].toArray(Y,K)}return Y}function c8(J,Z){if(J.length!==Z.length)return!1;for(let Q=0,$=J.length;Q<$;Q++)if(J[Q]!==Z[Q])return!1;return!0}function n8(J,Z){for(let Q=0,$=Z.length;Q<$;Q++)J[Q]=Z[Q]}function zJ(J,Z){let Q=aQ[Z];if(Q===void 0)Q=new Int32Array(Z),aQ[Z]=Q;for(let $=0;$!==Z;++$)Q[$]=J.allocateTextureUnit();return Q}function cX(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1f(this.addr,Z),Q[0]=Z}function nX(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2f(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(c8(Q,Z))return;J.uniform2fv(this.addr,Z),n8(Q,Z)}}function sX(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3f(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else if(Z.r!==void 0){if(Q[0]!==Z.r||Q[1]!==Z.g||Q[2]!==Z.b)J.uniform3f(this.addr,Z.r,Z.g,Z.b),Q[0]=Z.r,Q[1]=Z.g,Q[2]=Z.b}else{if(c8(Q,Z))return;J.uniform3fv(this.addr,Z),n8(Q,Z)}}function iX(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4f(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(c8(Q,Z))return;J.uniform4fv(this.addr,Z),n8(Q,Z)}}function oX(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(c8(Q,Z))return;J.uniformMatrix2fv(this.addr,!1,Z),n8(Q,Z)}else{if(c8(Q,$))return;eQ.set($),J.uniformMatrix2fv(this.addr,!1,eQ),n8(Q,$)}}function aX(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(c8(Q,Z))return;J.uniformMatrix3fv(this.addr,!1,Z),n8(Q,Z)}else{if(c8(Q,$))return;tQ.set($),J.uniformMatrix3fv(this.addr,!1,tQ),n8(Q,$)}}function rX(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(c8(Q,Z))return;J.uniformMatrix4fv(this.addr,!1,Z),n8(Q,Z)}else{if(c8(Q,$))return;rQ.set($),J.uniformMatrix4fv(this.addr,!1,rQ),n8(Q,$)}}function tX(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1i(this.addr,Z),Q[0]=Z}function eX(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2i(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(c8(Q,Z))return;J.uniform2iv(this.addr,Z),n8(Q,Z)}}function JK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3i(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else{if(c8(Q,Z))return;J.uniform3iv(this.addr,Z),n8(Q,Z)}}function ZK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4i(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(c8(Q,Z))return;J.uniform4iv(this.addr,Z),n8(Q,Z)}}function QK(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1ui(this.addr,Z),Q[0]=Z}function $K(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2ui(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(c8(Q,Z))return;J.uniform2uiv(this.addr,Z),n8(Q,Z)}}function WK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3ui(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else{if(c8(Q,Z))return;J.uniform3uiv(this.addr,Z),n8(Q,Z)}}function YK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4ui(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(c8(Q,Z))return;J.uniform4uiv(this.addr,Z),n8(Q,Z)}}function XK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;let Y;if(this.type===J.SAMPLER_2D_SHADOW)iQ.compareFunction=515,Y=iQ;else Y=o$;Q.setTexture2D(Z||Y,W)}function KK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTexture3D(Z||r$,W)}function HK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTextureCube(Z||t$,W)}function qK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTexture2DArray(Z||a$,W)}function UK(J){switch(J){case 5126:return cX;case 35664:return nX;case 35665:return sX;case 35666:return iX;case 35674:return oX;case 35675:return aX;case 35676:return rX;case 5124:case 35670:return tX;case 35667:case 35671:return eX;case 35668:case 35672:return JK;case 35669:case 35673:return ZK;case 5125:return QK;case 36294:return $K;case 36295:return WK;case 36296:return YK;case 35678:case 36198:case 36298:case 36306:case 35682:return XK;case 35679:case 36299:case 36307:return KK;case 35680:case 36300:case 36308:case 36293:return HK;case 36289:case 36303:case 36311:case 36292:return qK}}function VK(J,Z){J.uniform1fv(this.addr,Z)}function GK(J,Z){let Q=z9(Z,this.size,2);J.uniform2fv(this.addr,Q)}function FK(J,Z){let Q=z9(Z,this.size,3);J.uniform3fv(this.addr,Q)}function DK(J,Z){let Q=z9(Z,this.size,4);J.uniform4fv(this.addr,Q)}function EK(J,Z){let Q=z9(Z,this.size,4);J.uniformMatrix2fv(this.addr,!1,Q)}function NK(J,Z){let Q=z9(Z,this.size,9);J.uniformMatrix3fv(this.addr,!1,Q)}function OK(J,Z){let Q=z9(Z,this.size,16);J.uniformMatrix4fv(this.addr,!1,Q)}function RK(J,Z){J.uniform1iv(this.addr,Z)}function MK(J,Z){J.uniform2iv(this.addr,Z)}function zK(J,Z){J.uniform3iv(this.addr,Z)}function BK(J,Z){J.uniform4iv(this.addr,Z)}function _K(J,Z){J.uniform1uiv(this.addr,Z)}function LK(J,Z){J.uniform2uiv(this.addr,Z)}function CK(J,Z){J.uniform3uiv(this.addr,Z)}function PK(J,Z){J.uniform4uiv(this.addr,Z)}function AK(J,Z,Q){let $=this.cache,W=Z.length,Y=zJ(Q,W);if(!c8($,Y))J.uniform1iv(this.addr,Y),n8($,Y);for(let X=0;X!==W;++X)Q.setTexture2D(Z[X]||o$,Y[X])}function IK(J,Z,Q){let $=this.cache,W=Z.length,Y=zJ(Q,W);if(!c8($,Y))J.uniform1iv(this.addr,Y),n8($,Y);for(let X=0;X!==W;++X)Q.setTexture3D(Z[X]||r$,Y[X])}function kK(J,Z,Q){let $=this.cache,W=Z.length,Y=zJ(Q,W);if(!c8($,Y))J.uniform1iv(this.addr,Y),n8($,Y);for(let X=0;X!==W;++X)Q.setTextureCube(Z[X]||t$,Y[X])}function wK(J,Z,Q){let $=this.cache,W=Z.length,Y=zJ(Q,W);if(!c8($,Y))J.uniform1iv(this.addr,Y),n8($,Y);for(let X=0;X!==W;++X)Q.setTexture2DArray(Z[X]||a$,Y[X])}function TK(J){switch(J){case 5126:return VK;case 35664:return GK;case 35665:return FK;case 35666:return DK;case 35674:return EK;case 35675:return NK;case 35676:return OK;case 5124:case 35670:return RK;case 35667:case 35671:return MK;case 35668:case 35672:return zK;case 35669:case 35673:return BK;case 5125:return _K;case 36294:return LK;case 36295:return CK;case 36296:return PK;case 35678:case 36198:case 36298:case 36306:case 35682:return AK;case 35679:case 36299:case 36307:return IK;case 35680:case 36300:case 36308:case 36293:return kK;case 36289:case 36303:case 36311:case 36292:return wK}}class e${constructor(J,Z,Q){this.id=J,this.addr=Q,this.cache=[],this.type=Z.type,this.setValue=UK(Z.type)}}class JW{constructor(J,Z,Q){this.id=J,this.addr=Q,this.cache=[],this.type=Z.type,this.size=Z.size,this.setValue=TK(Z.type)}}class ZW{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Z,Q){let $=this.seq;for(let W=0,Y=$.length;W!==Y;++W){let X=$[W];X.setValue(J,Z[X.id],Q)}}}var EZ=/(\w+)(\])?(\[|\.)?/g;function J$(J,Z){J.seq.push(Z),J.map[Z.id]=Z}function SK(J,Z,Q){let $=J.name,W=$.length;EZ.lastIndex=0;while(!0){let Y=EZ.exec($),X=EZ.lastIndex,K=Y[1],q=Y[2]==="]",H=Y[3];if(q)K=K|0;if(H===void 0||H==="["&&X+2===W){J$(Q,H===void 0?new e$(K,J,Z):new JW(K,J,Z));break}else{let G=Q.map[K];if(G===void 0)G=new ZW(K),J$(Q,G);Q=G}}}class o9{constructor(J,Z){this.seq=[],this.map={};let Q=J.getProgramParameter(Z,J.ACTIVE_UNIFORMS);for(let $=0;$<Q;++$){let W=J.getActiveUniform(Z,$),Y=J.getUniformLocation(Z,W.name);SK(W,Y,this)}}setValue(J,Z,Q,$){let W=this.map[Z];if(W!==void 0)W.setValue(J,Q,$)}setOptional(J,Z,Q){let $=Z[Q];if($!==void 0)this.setValue(J,Q,$)}static upload(J,Z,Q,$){for(let W=0,Y=Z.length;W!==Y;++W){let X=Z[W],K=Q[X.id];if(K.needsUpdate!==!1)X.setValue(J,K.value,$)}}static seqWithValue(J,Z){let Q=[];for(let $=0,W=J.length;$!==W;++$){let Y=J[$];if(Y.id in Z)Q.push(Y)}return Q}}function Z$(J,Z,Q){let $=J.createShader(Z);return J.shaderSource($,Q),J.compileShader($),$}var vK=37297,jK=0;function yK(J,Z){let Q=J.split(`
`),$=[],W=Math.max(Z-6,0),Y=Math.min(Z+6,Q.length);for(let X=W;X<Y;X++){let K=X+1;$.push(`${K===Z?">":" "} ${K}: ${Q[X]}`)}return $.join(`
`)}var Q$=new K8;function fK(J){G8._getMatrix(Q$,G8.workingColorSpace,J);let Z=`mat3( ${Q$.elements.map((Q)=>Q.toFixed(4))} )`;switch(G8.getTransfer(J)){case"linear":return[Z,"LinearTransferOETF"];case"srgb":return[Z,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Z,"LinearTransferOETF"]}}function $$(J,Z,Q){let $=J.getShaderParameter(Z,J.COMPILE_STATUS),W=J.getShaderInfoLog(Z).trim();if($&&W==="")return"";let Y=/ERROR: 0:(\d+)/.exec(W);if(Y){let X=parseInt(Y[1]);return Q.toUpperCase()+`

`+W+`

`+yK(J.getShaderSource(Z),X)}else return W}function xK(J,Z){let Q=fK(Z);return[`vec4 ${J}( vec4 value ) {`,`	return ${Q[1]}( vec4( value.rgb * ${Q[0]}, value.a ) );`,"}"].join(`
`)}function hK(J,Z){let Q;switch(Z){case 1:Q="Linear";break;case 2:Q="Reinhard";break;case 3:Q="Cineon";break;case 4:Q="ACESFilmic";break;case 6:Q="AgX";break;case 7:Q="Neutral";break;case 5:Q="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Z),Q="Linear"}return"vec3 "+J+"( vec3 color ) { return "+Q+"ToneMapping( color ); }"}var n7=new k;function bK(){G8.getLuminanceCoefficients(n7);let J=n7.x.toFixed(4),Z=n7.y.toFixed(4),Q=n7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Z}, ${Q} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function pK(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(n9).join(`
`)}function gK(J){let Z=[];for(let Q in J){let $=J[Q];if($===!1)continue;Z.push("#define "+Q+" "+$)}return Z.join(`
`)}function uK(J,Z){let Q={},$=J.getProgramParameter(Z,J.ACTIVE_ATTRIBUTES);for(let W=0;W<$;W++){let Y=J.getActiveAttrib(Z,W),X=Y.name,K=1;if(Y.type===J.FLOAT_MAT2)K=2;if(Y.type===J.FLOAT_MAT3)K=3;if(Y.type===J.FLOAT_MAT4)K=4;Q[X]={type:Y.type,location:J.getAttribLocation(Z,X),locationSize:K}}return Q}function n9(J){return J!==""}function W$(J,Z){let Q=Z.numSpotLightShadows+Z.numSpotLightMaps-Z.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Z.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Z.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Z.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Q).replace(/NUM_RECT_AREA_LIGHTS/g,Z.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Z.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Z.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Z.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Z.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Z.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Z.numPointLightShadows)}function Y$(J,Z){return J.replace(/NUM_CLIPPING_PLANES/g,Z.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Z.numClippingPlanes-Z.numClipIntersection)}var mK=/^[ \t]*#include +<([\w\d./]+)>/gm;function LZ(J){return J.replace(mK,dK)}var lK=new Map;function dK(J,Z){let Q=U8[Z];if(Q===void 0){let $=lK.get(Z);if($!==void 0)Q=U8[$],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Z,$);else throw Error("Can not resolve #include <"+Z+">")}return LZ(Q)}var cK=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X$(J){return J.replace(cK,nK)}function nK(J,Z,Q,$){let W="";for(let Y=parseInt(Z);Y<parseInt(Q);Y++)W+=$.replace(/\[\s*i\s*\]/g,"[ "+Y+" ]").replace(/UNROLLED_LOOP_INDEX/g,Y);return W}function K$(J){let Z=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Z}function sK(J){let Z="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===1)Z="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===2)Z="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===3)Z="SHADOWMAP_TYPE_VSM";return Z}function iK(J){let Z="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case 301:case 302:Z="ENVMAP_TYPE_CUBE";break;case 306:Z="ENVMAP_TYPE_CUBE_UV";break}return Z}function oK(J){let Z="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case 302:Z="ENVMAP_MODE_REFRACTION";break}return Z}function aK(J){let Z="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case 0:Z="ENVMAP_BLENDING_MULTIPLY";break;case 1:Z="ENVMAP_BLENDING_MIX";break;case 2:Z="ENVMAP_BLENDING_ADD";break}return Z}function rK(J){let Z=J.envMapCubeUVHeight;if(Z===null)return null;let Q=Math.log2(Z)-2,$=1/Z;return{texelWidth:1/(3*Math.max(Math.pow(2,Q),112)),texelHeight:$,maxMip:Q}}function tK(J,Z,Q,$){let W=J.getContext(),Y=Q.defines,X=Q.vertexShader,K=Q.fragmentShader,q=sK(Q),H=iK(Q),U=oK(Q),G=aK(Q),V=rK(Q),D=pK(Q),O=gK(Y),R=W.createProgram(),E,F,_=Q.glslVersion?"#version "+Q.glslVersion+`
`:"";if(Q.isRawShaderMaterial){if(E=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,O].filter(n9).join(`
`),E.length>0)E+=`
`;if(F=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,O].filter(n9).join(`
`),F.length>0)F+=`
`}else E=[K$(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,O,Q.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Q.batching?"#define USE_BATCHING":"",Q.batchingColor?"#define USE_BATCHING_COLOR":"",Q.instancing?"#define USE_INSTANCING":"",Q.instancingColor?"#define USE_INSTANCING_COLOR":"",Q.instancingMorph?"#define USE_INSTANCING_MORPH":"",Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.map?"#define USE_MAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+U:"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.displacementMap?"#define USE_DISPLACEMENTMAP":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.mapUv?"#define MAP_UV "+Q.mapUv:"",Q.alphaMapUv?"#define ALPHAMAP_UV "+Q.alphaMapUv:"",Q.lightMapUv?"#define LIGHTMAP_UV "+Q.lightMapUv:"",Q.aoMapUv?"#define AOMAP_UV "+Q.aoMapUv:"",Q.emissiveMapUv?"#define EMISSIVEMAP_UV "+Q.emissiveMapUv:"",Q.bumpMapUv?"#define BUMPMAP_UV "+Q.bumpMapUv:"",Q.normalMapUv?"#define NORMALMAP_UV "+Q.normalMapUv:"",Q.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Q.displacementMapUv:"",Q.metalnessMapUv?"#define METALNESSMAP_UV "+Q.metalnessMapUv:"",Q.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Q.roughnessMapUv:"",Q.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Q.anisotropyMapUv:"",Q.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Q.clearcoatMapUv:"",Q.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Q.clearcoatNormalMapUv:"",Q.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Q.clearcoatRoughnessMapUv:"",Q.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Q.iridescenceMapUv:"",Q.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Q.iridescenceThicknessMapUv:"",Q.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Q.sheenColorMapUv:"",Q.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Q.sheenRoughnessMapUv:"",Q.specularMapUv?"#define SPECULARMAP_UV "+Q.specularMapUv:"",Q.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Q.specularColorMapUv:"",Q.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Q.specularIntensityMapUv:"",Q.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Q.transmissionMapUv:"",Q.thicknessMapUv?"#define THICKNESSMAP_UV "+Q.thicknessMapUv:"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.flatShading?"#define FLAT_SHADED":"",Q.skinning?"#define USE_SKINNING":"",Q.morphTargets?"#define USE_MORPHTARGETS":"",Q.morphNormals&&Q.flatShading===!1?"#define USE_MORPHNORMALS":"",Q.morphColors?"#define USE_MORPHCOLORS":"",Q.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Q.morphTextureStride:"",Q.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Q.morphTargetsCount:"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+q:"",Q.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(n9).join(`
`),F=[K$(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,O,Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Q.map?"#define USE_MAP":"",Q.matcap?"#define USE_MATCAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+H:"",Q.envMap?"#define "+U:"",Q.envMap?"#define "+G:"",V?"#define CUBEUV_TEXEL_WIDTH "+V.texelWidth:"",V?"#define CUBEUV_TEXEL_HEIGHT "+V.texelHeight:"",V?"#define CUBEUV_MAX_MIP "+V.maxMip+".0":"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoat?"#define USE_CLEARCOAT":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.dispersion?"#define USE_DISPERSION":"",Q.iridescence?"#define USE_IRIDESCENCE":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaTest?"#define USE_ALPHATEST":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.sheen?"#define USE_SHEEN":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors||Q.instancingColor||Q.batchingColor?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.gradientMap?"#define USE_GRADIENTMAP":"",Q.flatShading?"#define FLAT_SHADED":"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+q:"",Q.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Q.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Q.toneMapping!==0?"#define TONE_MAPPING":"",Q.toneMapping!==0?U8.tonemapping_pars_fragment:"",Q.toneMapping!==0?hK("toneMapping",Q.toneMapping):"",Q.dithering?"#define DITHERING":"",Q.opaque?"#define OPAQUE":"",U8.colorspace_pars_fragment,xK("linearToOutputTexel",Q.outputColorSpace),bK(),Q.useDepthPacking?"#define DEPTH_PACKING "+Q.depthPacking:"",`
`].filter(n9).join(`
`);if(X=LZ(X),X=W$(X,Q),X=Y$(X,Q),K=LZ(K),K=W$(K,Q),K=Y$(K,Q),X=X$(X),K=X$(K),Q.isRawShaderMaterial!==!0)_=`#version 300 es
`,E=[D,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,F=["#define varying in",Q.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",Q.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let N=_+E+X,z=_+F+K,A=Z$(W,W.VERTEX_SHADER,N),P=Z$(W,W.FRAGMENT_SHADER,z);if(W.attachShader(R,A),W.attachShader(R,P),Q.index0AttributeName!==void 0)W.bindAttribLocation(R,0,Q.index0AttributeName);else if(Q.morphTargets===!0)W.bindAttribLocation(R,0,"position");W.linkProgram(R);function C(T){if(J.debug.checkShaderErrors){let j=W.getProgramInfoLog(R).trim(),y=W.getShaderInfoLog(A).trim(),h=W.getShaderInfoLog(P).trim(),s=!0,n=!0;if(W.getProgramParameter(R,W.LINK_STATUS)===!1)if(s=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,R,A,P);else{let q0=$$(W,A,"vertex"),l=$$(W,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(R,W.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+j+`
`+q0+`
`+l)}else if(j!=="")console.warn("THREE.WebGLProgram: Program Info Log:",j);else if(y===""||h==="")n=!1;if(n)T.diagnostics={runnable:s,programLog:j,vertexShader:{log:y,prefix:E},fragmentShader:{log:h,prefix:F}}}W.deleteShader(A),W.deleteShader(P),S=new o9(W,R),L=uK(W,R)}let S;this.getUniforms=function(){if(S===void 0)C(this);return S};let L;this.getAttributes=function(){if(L===void 0)C(this);return L};let M=Q.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(M===!1)M=W.getProgramParameter(R,vK);return M},this.destroy=function(){$.releaseStatesOfProgram(this),W.deleteProgram(R),this.program=void 0},this.type=Q.shaderType,this.name=Q.shaderName,this.id=jK++,this.cacheKey=Z,this.usedTimes=1,this.program=R,this.vertexShader=A,this.fragmentShader=P,this}var eK=0;class QW{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Z,fragmentShader:Q}=J,$=this._getShaderStage(Z),W=this._getShaderStage(Q),Y=this._getShaderCacheForMaterial(J);if(Y.has($)===!1)Y.add($),$.usedTimes++;if(Y.has(W)===!1)Y.add(W),W.usedTimes++;return this}remove(J){let Z=this.materialCache.get(J);for(let Q of Z)if(Q.usedTimes--,Q.usedTimes===0)this.shaderCache.delete(Q.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Z=this.materialCache,Q=Z.get(J);if(Q===void 0)Q=new Set,Z.set(J,Q);return Q}_getShaderStage(J){let Z=this.shaderCache,Q=Z.get(J);if(Q===void 0)Q=new $W(J),Z.set(J,Q);return Q}}class $W{constructor(J){this.id=eK++,this.code=J,this.usedTimes=0}}function JH(J,Z,Q,$,W,Y,X){let K=new RJ,q=new QW,H=new Set,U=[],G=W.logarithmicDepthBuffer,V=W.vertexTextures,D=W.precision,O={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(L){if(H.add(L),L===0)return"uv";return`uv${L}`}function E(L,M,T,j,y){let h=j.fog,s=y.geometry,n=L.isMeshStandardMaterial?j.environment:null,q0=(L.isMeshStandardMaterial?Q:Z).get(L.envMap||n),l=!!q0&&q0.mapping===306?q0.image.height:null,J0=O[L.type];if(L.precision!==null){if(D=W.getMaxPrecision(L.precision),D!==L.precision)console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",D,"instead.")}let _0=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,b0=_0!==void 0?_0.length:0,t0=0;if(s.morphAttributes.position!==void 0)t0=1;if(s.morphAttributes.normal!==void 0)t0=2;if(s.morphAttributes.color!==void 0)t0=3;let Z0,F0,p0,S0;if(J0){let D8=l5[J0];Z0=D8.vertexShader,F0=D8.fragmentShader}else Z0=L.vertexShader,F0=L.fragmentShader,q.update(L),p0=q.getVertexShaderID(L),S0=q.getFragmentShaderID(L);let L0=J.getRenderTarget(),c0=J.state.buffers.depth.getReversed(),W8=y.isInstancedMesh===!0,s0=y.isBatchedMesh===!0,K0=!!L.map,M0=!!L.matcap,v=!!q0,k0=!!L.aoMap,E0=!!L.lightMap,f0=!!L.bumpMap,G0=!!L.normalMap,r=!!L.displacementMap,$0=!!L.emissiveMap,Q0=!!L.metalnessMap,w=!!L.roughnessMap,B=L.anisotropy>0,b=L.clearcoat>0,i=L.dispersion>0,a=L.iridescence>0,o=L.sheen>0,x0=L.transmission>0,B0=B&&!!L.anisotropyMap,T0=b&&!!L.clearcoatMap,e0=b&&!!L.clearcoatNormalMap,O0=b&&!!L.clearcoatRoughnessMap,v0=a&&!!L.iridescenceMap,q8=a&&!!L.iridescenceThicknessMap,a0=o&&!!L.sheenColorMap,y0=o&&!!L.sheenRoughnessMap,J8=!!L.specularMap,Y8=!!L.specularColorMap,k8=!!L.specularIntensityMap,p=x0&&!!L.transmissionMap,N0=x0&&!!L.thicknessMap,W0=!!L.gradientMap,Y0=!!L.alphaMap,A0=L.alphaTest>0,I0=!!L.alphaHash,$8=!!L.extensions,f8=0;if(L.toneMapped){if(L0===null||L0.isXRRenderTarget===!0)f8=J.toneMapping}let d8={shaderID:J0,shaderType:L.type,shaderName:L.name,vertexShader:Z0,fragmentShader:F0,defines:L.defines,customVertexShaderID:p0,customFragmentShaderID:S0,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:D,batching:s0,batchingColor:s0&&y._colorsTexture!==null,instancing:W8,instancingColor:W8&&y.instanceColor!==null,instancingMorph:W8&&y.morphTexture!==null,supportsVertexTextures:V,outputColorSpace:L0===null?J.outputColorSpace:L0.isXRRenderTarget===!0?L0.texture.colorSpace:"srgb-linear",alphaToCoverage:!!L.alphaToCoverage,map:K0,matcap:M0,envMap:v,envMapMode:v&&q0.mapping,envMapCubeUVHeight:l,aoMap:k0,lightMap:E0,bumpMap:f0,normalMap:G0,displacementMap:V&&r,emissiveMap:$0,normalMapObjectSpace:G0&&L.normalMapType===1,normalMapTangentSpace:G0&&L.normalMapType===0,metalnessMap:Q0,roughnessMap:w,anisotropy:B,anisotropyMap:B0,clearcoat:b,clearcoatMap:T0,clearcoatNormalMap:e0,clearcoatRoughnessMap:O0,dispersion:i,iridescence:a,iridescenceMap:v0,iridescenceThicknessMap:q8,sheen:o,sheenColorMap:a0,sheenRoughnessMap:y0,specularMap:J8,specularColorMap:Y8,specularIntensityMap:k8,transmission:x0,transmissionMap:p,thicknessMap:N0,gradientMap:W0,opaque:L.transparent===!1&&L.blending===1&&L.alphaToCoverage===!1,alphaMap:Y0,alphaTest:A0,alphaHash:I0,combine:L.combine,mapUv:K0&&R(L.map.channel),aoMapUv:k0&&R(L.aoMap.channel),lightMapUv:E0&&R(L.lightMap.channel),bumpMapUv:f0&&R(L.bumpMap.channel),normalMapUv:G0&&R(L.normalMap.channel),displacementMapUv:r&&R(L.displacementMap.channel),emissiveMapUv:$0&&R(L.emissiveMap.channel),metalnessMapUv:Q0&&R(L.metalnessMap.channel),roughnessMapUv:w&&R(L.roughnessMap.channel),anisotropyMapUv:B0&&R(L.anisotropyMap.channel),clearcoatMapUv:T0&&R(L.clearcoatMap.channel),clearcoatNormalMapUv:e0&&R(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O0&&R(L.clearcoatRoughnessMap.channel),iridescenceMapUv:v0&&R(L.iridescenceMap.channel),iridescenceThicknessMapUv:q8&&R(L.iridescenceThicknessMap.channel),sheenColorMapUv:a0&&R(L.sheenColorMap.channel),sheenRoughnessMapUv:y0&&R(L.sheenRoughnessMap.channel),specularMapUv:J8&&R(L.specularMap.channel),specularColorMapUv:Y8&&R(L.specularColorMap.channel),specularIntensityMapUv:k8&&R(L.specularIntensityMap.channel),transmissionMapUv:p&&R(L.transmissionMap.channel),thicknessMapUv:N0&&R(L.thicknessMap.channel),alphaMapUv:Y0&&R(L.alphaMap.channel),vertexTangents:!!s.attributes.tangent&&(G0||B),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!s.attributes.color&&s.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!s.attributes.uv&&(K0||Y0),fog:!!h,useFog:L.fog===!0,fogExp2:!!h&&h.isFogExp2,flatShading:L.flatShading===!0,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:G,reverseDepthBuffer:c0,skinning:y.isSkinnedMesh===!0,morphTargets:s.morphAttributes.position!==void 0,morphNormals:s.morphAttributes.normal!==void 0,morphColors:s.morphAttributes.color!==void 0,morphTargetsCount:b0,morphTextureStride:t0,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:X.numPlanes,numClipIntersection:X.numIntersection,dithering:L.dithering,shadowMapEnabled:J.shadowMap.enabled&&T.length>0,shadowMapType:J.shadowMap.type,toneMapping:f8,decodeVideoTexture:K0&&L.map.isVideoTexture===!0&&G8.getTransfer(L.map.colorSpace)==="srgb",decodeVideoTextureEmissive:$0&&L.emissiveMap.isVideoTexture===!0&&G8.getTransfer(L.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===2,flipSided:L.side===1,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:$8&&L.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($8&&L.extensions.multiDraw===!0||s0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return d8.vertexUv1s=H.has(1),d8.vertexUv2s=H.has(2),d8.vertexUv3s=H.has(3),H.clear(),d8}function F(L){let M=[];if(L.shaderID)M.push(L.shaderID);else M.push(L.customVertexShaderID),M.push(L.customFragmentShaderID);if(L.defines!==void 0)for(let T in L.defines)M.push(T),M.push(L.defines[T]);if(L.isRawShaderMaterial===!1)_(M,L),N(M,L),M.push(J.outputColorSpace);return M.push(L.customProgramCacheKey),M.join()}function _(L,M){L.push(M.precision),L.push(M.outputColorSpace),L.push(M.envMapMode),L.push(M.envMapCubeUVHeight),L.push(M.mapUv),L.push(M.alphaMapUv),L.push(M.lightMapUv),L.push(M.aoMapUv),L.push(M.bumpMapUv),L.push(M.normalMapUv),L.push(M.displacementMapUv),L.push(M.emissiveMapUv),L.push(M.metalnessMapUv),L.push(M.roughnessMapUv),L.push(M.anisotropyMapUv),L.push(M.clearcoatMapUv),L.push(M.clearcoatNormalMapUv),L.push(M.clearcoatRoughnessMapUv),L.push(M.iridescenceMapUv),L.push(M.iridescenceThicknessMapUv),L.push(M.sheenColorMapUv),L.push(M.sheenRoughnessMapUv),L.push(M.specularMapUv),L.push(M.specularColorMapUv),L.push(M.specularIntensityMapUv),L.push(M.transmissionMapUv),L.push(M.thicknessMapUv),L.push(M.combine),L.push(M.fogExp2),L.push(M.sizeAttenuation),L.push(M.morphTargetsCount),L.push(M.morphAttributeCount),L.push(M.numDirLights),L.push(M.numPointLights),L.push(M.numSpotLights),L.push(M.numSpotLightMaps),L.push(M.numHemiLights),L.push(M.numRectAreaLights),L.push(M.numDirLightShadows),L.push(M.numPointLightShadows),L.push(M.numSpotLightShadows),L.push(M.numSpotLightShadowsWithMaps),L.push(M.numLightProbes),L.push(M.shadowMapType),L.push(M.toneMapping),L.push(M.numClippingPlanes),L.push(M.numClipIntersection),L.push(M.depthPacking)}function N(L,M){if(K.disableAll(),M.supportsVertexTextures)K.enable(0);if(M.instancing)K.enable(1);if(M.instancingColor)K.enable(2);if(M.instancingMorph)K.enable(3);if(M.matcap)K.enable(4);if(M.envMap)K.enable(5);if(M.normalMapObjectSpace)K.enable(6);if(M.normalMapTangentSpace)K.enable(7);if(M.clearcoat)K.enable(8);if(M.iridescence)K.enable(9);if(M.alphaTest)K.enable(10);if(M.vertexColors)K.enable(11);if(M.vertexAlphas)K.enable(12);if(M.vertexUv1s)K.enable(13);if(M.vertexUv2s)K.enable(14);if(M.vertexUv3s)K.enable(15);if(M.vertexTangents)K.enable(16);if(M.anisotropy)K.enable(17);if(M.alphaHash)K.enable(18);if(M.batching)K.enable(19);if(M.dispersion)K.enable(20);if(M.batchingColor)K.enable(21);if(L.push(K.mask),K.disableAll(),M.fog)K.enable(0);if(M.useFog)K.enable(1);if(M.flatShading)K.enable(2);if(M.logarithmicDepthBuffer)K.enable(3);if(M.reverseDepthBuffer)K.enable(4);if(M.skinning)K.enable(5);if(M.morphTargets)K.enable(6);if(M.morphNormals)K.enable(7);if(M.morphColors)K.enable(8);if(M.premultipliedAlpha)K.enable(9);if(M.shadowMapEnabled)K.enable(10);if(M.doubleSided)K.enable(11);if(M.flipSided)K.enable(12);if(M.useDepthPacking)K.enable(13);if(M.dithering)K.enable(14);if(M.transmission)K.enable(15);if(M.sheen)K.enable(16);if(M.opaque)K.enable(17);if(M.pointsUvs)K.enable(18);if(M.decodeVideoTexture)K.enable(19);if(M.decodeVideoTextureEmissive)K.enable(20);if(M.alphaToCoverage)K.enable(21);L.push(K.mask)}function z(L){let M=O[L.type],T;if(M){let j=l5[M];T=z6.clone(j.uniforms)}else T=L.uniforms;return T}function A(L,M){let T;for(let j=0,y=U.length;j<y;j++){let h=U[j];if(h.cacheKey===M){T=h,++T.usedTimes;break}}if(T===void 0)T=new tK(J,M,L,Y),U.push(T);return T}function P(L){if(--L.usedTimes===0){let M=U.indexOf(L);U[M]=U[U.length-1],U.pop(),L.destroy()}}function C(L){q.remove(L)}function S(){q.dispose()}return{getParameters:E,getProgramCacheKey:F,getUniforms:z,acquireProgram:A,releaseProgram:P,releaseShaderCache:C,programs:U,dispose:S}}function ZH(){let J=new WeakMap;function Z(X){return J.has(X)}function Q(X){let K=J.get(X);if(K===void 0)K={},J.set(X,K);return K}function $(X){J.delete(X)}function W(X,K,q){J.get(X)[K]=q}function Y(){J=new WeakMap}return{has:Z,get:Q,remove:$,update:W,dispose:Y}}function QH(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.material.id!==Z.material.id)return J.material.id-Z.material.id;else if(J.z!==Z.z)return J.z-Z.z;else return J.id-Z.id}function H$(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.z!==Z.z)return Z.z-J.z;else return J.id-Z.id}function q$(){let J=[],Z=0,Q=[],$=[],W=[];function Y(){Z=0,Q.length=0,$.length=0,W.length=0}function X(G,V,D,O,R,E){let F=J[Z];if(F===void 0)F={id:G.id,object:G,geometry:V,material:D,groupOrder:O,renderOrder:G.renderOrder,z:R,group:E},J[Z]=F;else F.id=G.id,F.object=G,F.geometry=V,F.material=D,F.groupOrder=O,F.renderOrder=G.renderOrder,F.z=R,F.group=E;return Z++,F}function K(G,V,D,O,R,E){let F=X(G,V,D,O,R,E);if(D.transmission>0)$.push(F);else if(D.transparent===!0)W.push(F);else Q.push(F)}function q(G,V,D,O,R,E){let F=X(G,V,D,O,R,E);if(D.transmission>0)$.unshift(F);else if(D.transparent===!0)W.unshift(F);else Q.unshift(F)}function H(G,V){if(Q.length>1)Q.sort(G||QH);if($.length>1)$.sort(V||H$);if(W.length>1)W.sort(V||H$)}function U(){for(let G=Z,V=J.length;G<V;G++){let D=J[G];if(D.id===null)break;D.id=null,D.object=null,D.geometry=null,D.material=null,D.group=null}}return{opaque:Q,transmissive:$,transparent:W,init:Y,push:K,unshift:q,finish:U,sort:H}}function $H(){let J=new WeakMap;function Z($,W){let Y=J.get($),X;if(Y===void 0)X=new q$,J.set($,[X]);else if(W>=Y.length)X=new q$,Y.push(X);else X=Y[W];return X}function Q(){J=new WeakMap}return{get:Z,dispose:Q}}function WH(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let Q;switch(Z.type){case"DirectionalLight":Q={direction:new k,color:new H0};break;case"SpotLight":Q={position:new k,direction:new k,color:new H0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Q={position:new k,color:new H0,distance:0,decay:0};break;case"HemisphereLight":Q={direction:new k,skyColor:new H0,groundColor:new H0};break;case"RectAreaLight":Q={color:new H0,position:new k,halfWidth:new k,halfHeight:new k};break}return J[Z.id]=Q,Q}}}function YH(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let Q;switch(Z.type){case"DirectionalLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new e};break;case"SpotLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new e};break;case"PointLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new e,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Z.id]=Q,Q}}}var XH=0;function KH(J,Z){return(Z.castShadow?2:0)-(J.castShadow?2:0)+(Z.map?1:0)-(J.map?1:0)}function HH(J){let Z=new WH,Q=YH(),$={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let H=0;H<9;H++)$.probe.push(new k);let W=new k,Y=new N8,X=new N8;function K(H){let U=0,G=0,V=0;for(let L=0;L<9;L++)$.probe[L].set(0,0,0);let D=0,O=0,R=0,E=0,F=0,_=0,N=0,z=0,A=0,P=0,C=0;H.sort(KH);for(let L=0,M=H.length;L<M;L++){let T=H[L],j=T.color,y=T.intensity,h=T.distance,s=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)U+=j.r*y,G+=j.g*y,V+=j.b*y;else if(T.isLightProbe){for(let n=0;n<9;n++)$.probe[n].addScaledVector(T.sh.coefficients[n],y);C++}else if(T.isDirectionalLight){let n=Z.get(T);if(n.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let q0=T.shadow,l=Q.get(T);l.shadowIntensity=q0.intensity,l.shadowBias=q0.bias,l.shadowNormalBias=q0.normalBias,l.shadowRadius=q0.radius,l.shadowMapSize=q0.mapSize,$.directionalShadow[D]=l,$.directionalShadowMap[D]=s,$.directionalShadowMatrix[D]=T.shadow.matrix,_++}$.directional[D]=n,D++}else if(T.isSpotLight){let n=Z.get(T);n.position.setFromMatrixPosition(T.matrixWorld),n.color.copy(j).multiplyScalar(y),n.distance=h,n.coneCos=Math.cos(T.angle),n.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),n.decay=T.decay,$.spot[R]=n;let q0=T.shadow;if(T.map){if($.spotLightMap[A]=T.map,A++,q0.updateMatrices(T),T.castShadow)P++}if($.spotLightMatrix[R]=q0.matrix,T.castShadow){let l=Q.get(T);l.shadowIntensity=q0.intensity,l.shadowBias=q0.bias,l.shadowNormalBias=q0.normalBias,l.shadowRadius=q0.radius,l.shadowMapSize=q0.mapSize,$.spotShadow[R]=l,$.spotShadowMap[R]=s,z++}R++}else if(T.isRectAreaLight){let n=Z.get(T);n.color.copy(j).multiplyScalar(y),n.halfWidth.set(T.width*0.5,0,0),n.halfHeight.set(0,T.height*0.5,0),$.rectArea[E]=n,E++}else if(T.isPointLight){let n=Z.get(T);if(n.color.copy(T.color).multiplyScalar(T.intensity),n.distance=T.distance,n.decay=T.decay,T.castShadow){let q0=T.shadow,l=Q.get(T);l.shadowIntensity=q0.intensity,l.shadowBias=q0.bias,l.shadowNormalBias=q0.normalBias,l.shadowRadius=q0.radius,l.shadowMapSize=q0.mapSize,l.shadowCameraNear=q0.camera.near,l.shadowCameraFar=q0.camera.far,$.pointShadow[O]=l,$.pointShadowMap[O]=s,$.pointShadowMatrix[O]=T.shadow.matrix,N++}$.point[O]=n,O++}else if(T.isHemisphereLight){let n=Z.get(T);n.skyColor.copy(T.color).multiplyScalar(y),n.groundColor.copy(T.groundColor).multiplyScalar(y),$.hemi[F]=n,F++}}if(E>0)if(J.has("OES_texture_float_linear")===!0)$.rectAreaLTC1=C0.LTC_FLOAT_1,$.rectAreaLTC2=C0.LTC_FLOAT_2;else $.rectAreaLTC1=C0.LTC_HALF_1,$.rectAreaLTC2=C0.LTC_HALF_2;$.ambient[0]=U,$.ambient[1]=G,$.ambient[2]=V;let S=$.hash;if(S.directionalLength!==D||S.pointLength!==O||S.spotLength!==R||S.rectAreaLength!==E||S.hemiLength!==F||S.numDirectionalShadows!==_||S.numPointShadows!==N||S.numSpotShadows!==z||S.numSpotMaps!==A||S.numLightProbes!==C)$.directional.length=D,$.spot.length=R,$.rectArea.length=E,$.point.length=O,$.hemi.length=F,$.directionalShadow.length=_,$.directionalShadowMap.length=_,$.pointShadow.length=N,$.pointShadowMap.length=N,$.spotShadow.length=z,$.spotShadowMap.length=z,$.directionalShadowMatrix.length=_,$.pointShadowMatrix.length=N,$.spotLightMatrix.length=z+A-P,$.spotLightMap.length=A,$.numSpotLightShadowsWithMaps=P,$.numLightProbes=C,S.directionalLength=D,S.pointLength=O,S.spotLength=R,S.rectAreaLength=E,S.hemiLength=F,S.numDirectionalShadows=_,S.numPointShadows=N,S.numSpotShadows=z,S.numSpotMaps=A,S.numLightProbes=C,$.version=XH++}function q(H,U){let G=0,V=0,D=0,O=0,R=0,E=U.matrixWorldInverse;for(let F=0,_=H.length;F<_;F++){let N=H[F];if(N.isDirectionalLight){let z=$.directional[G];z.direction.setFromMatrixPosition(N.matrixWorld),W.setFromMatrixPosition(N.target.matrixWorld),z.direction.sub(W),z.direction.transformDirection(E),G++}else if(N.isSpotLight){let z=$.spot[D];z.position.setFromMatrixPosition(N.matrixWorld),z.position.applyMatrix4(E),z.direction.setFromMatrixPosition(N.matrixWorld),W.setFromMatrixPosition(N.target.matrixWorld),z.direction.sub(W),z.direction.transformDirection(E),D++}else if(N.isRectAreaLight){let z=$.rectArea[O];z.position.setFromMatrixPosition(N.matrixWorld),z.position.applyMatrix4(E),X.identity(),Y.copy(N.matrixWorld),Y.premultiply(E),X.extractRotation(Y),z.halfWidth.set(N.width*0.5,0,0),z.halfHeight.set(0,N.height*0.5,0),z.halfWidth.applyMatrix4(X),z.halfHeight.applyMatrix4(X),O++}else if(N.isPointLight){let z=$.point[V];z.position.setFromMatrixPosition(N.matrixWorld),z.position.applyMatrix4(E),V++}else if(N.isHemisphereLight){let z=$.hemi[R];z.direction.setFromMatrixPosition(N.matrixWorld),z.direction.transformDirection(E),R++}}}return{setup:K,setupView:q,state:$}}function U$(J){let Z=new HH(J),Q=[],$=[];function W(U){H.camera=U,Q.length=0,$.length=0}function Y(U){Q.push(U)}function X(U){$.push(U)}function K(){Z.setup(Q)}function q(U){Z.setupView(Q,U)}let H={lightsArray:Q,shadowsArray:$,camera:null,lights:Z,transmissionRenderTarget:{}};return{init:W,state:H,setupLights:K,setupLightsView:q,pushLight:Y,pushShadow:X}}function qH(J){let Z=new WeakMap;function Q(W,Y=0){let X=Z.get(W),K;if(X===void 0)K=new U$(J),Z.set(W,[K]);else if(Y>=X.length)K=new U$(J),X.push(K);else K=X[Y];return K}function $(){Z=new WeakMap}return{get:Q,dispose:$}}class WW extends Z6{static get type(){return"MeshDepthMaterial"}constructor(J){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class YW extends Z6{static get type(){return"MeshDistanceMaterial"}constructor(J){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}var UH=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VH=`uniform sampler2D shadow_pass;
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
}`;function GH(J,Z,Q){let $=new MJ,W=new e,Y=new e,X=new C8,K=new WW({depthPacking:3201}),q=new YW,H={},U=Q.maxTextureSize,G={[0]:1,[1]:0,[2]:2},V=new b8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new e},radius:{value:4}},vertexShader:UH,fragmentShader:VH}),D=V.clone();D.defines.HORIZONTAL_PASS=1;let O=new M8;O.setAttribute("position",new x8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new t(O,V),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let F=this.type;this.render=function(P,C,S){if(E.enabled===!1)return;if(E.autoUpdate===!1&&E.needsUpdate===!1)return;if(P.length===0)return;let L=J.getRenderTarget(),M=J.getActiveCubeFace(),T=J.getActiveMipmapLevel(),j=J.state;j.setBlending(0),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let y=F!==3&&this.type===3,h=F===3&&this.type!==3;for(let s=0,n=P.length;s<n;s++){let q0=P[s],l=q0.shadow;if(l===void 0){console.warn("THREE.WebGLShadowMap:",q0,"has no shadow.");continue}if(l.autoUpdate===!1&&l.needsUpdate===!1)continue;W.copy(l.mapSize);let J0=l.getFrameExtents();if(W.multiply(J0),Y.copy(l.mapSize),W.x>U||W.y>U){if(W.x>U)Y.x=Math.floor(U/J0.x),W.x=Y.x*J0.x,l.mapSize.x=Y.x;if(W.y>U)Y.y=Math.floor(U/J0.y),W.y=Y.y*J0.y,l.mapSize.y=Y.y}if(l.map===null||y===!0||h===!0){let b0=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(l.map!==null)l.map.dispose();l.map=new Z5(W.x,W.y,b0),l.map.texture.name=q0.name+".shadowMap",l.camera.updateProjectionMatrix()}J.setRenderTarget(l.map),J.clear();let _0=l.getViewportCount();for(let b0=0;b0<_0;b0++){let t0=l.getViewport(b0);X.set(Y.x*t0.x,Y.y*t0.y,Y.x*t0.z,Y.y*t0.w),j.viewport(X),l.updateMatrices(q0,b0),$=l.getFrustum(),z(C,S,l.camera,q0,this.type)}if(l.isPointLightShadow!==!0&&this.type===3)_(l,S);l.needsUpdate=!1}F=this.type,E.needsUpdate=!1,J.setRenderTarget(L,M,T)};function _(P,C){let S=Z.update(R);if(V.defines.VSM_SAMPLES!==P.blurSamples)V.defines.VSM_SAMPLES=P.blurSamples,D.defines.VSM_SAMPLES=P.blurSamples,V.needsUpdate=!0,D.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new Z5(W.x,W.y);V.uniforms.shadow_pass.value=P.map.texture,V.uniforms.resolution.value=P.mapSize,V.uniforms.radius.value=P.radius,J.setRenderTarget(P.mapPass),J.clear(),J.renderBufferDirect(C,null,S,V,R,null),D.uniforms.shadow_pass.value=P.mapPass.texture,D.uniforms.resolution.value=P.mapSize,D.uniforms.radius.value=P.radius,J.setRenderTarget(P.map),J.clear(),J.renderBufferDirect(C,null,S,D,R,null)}function N(P,C,S,L){let M=null,T=S.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(T!==void 0)M=T;else if(M=S.isPointLight===!0?q:K,J.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let j=M.uuid,y=C.uuid,h=H[j];if(h===void 0)h={},H[j]=h;let s=h[y];if(s===void 0)s=M.clone(),h[y]=s,C.addEventListener("dispose",A);M=s}if(M.visible=C.visible,M.wireframe=C.wireframe,L===3)M.side=C.shadowSide!==null?C.shadowSide:C.side;else M.side=C.shadowSide!==null?C.shadowSide:G[C.side];if(M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let j=J.properties.get(M);j.light=S}return M}function z(P,C,S,L,M){if(P.visible===!1)return;if(P.layers.test(C.layers)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&M===3)&&(!P.frustumCulled||$.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,P.matrixWorld);let y=Z.update(P),h=P.material;if(Array.isArray(h)){let s=y.groups;for(let n=0,q0=s.length;n<q0;n++){let l=s[n],J0=h[l.materialIndex];if(J0&&J0.visible){let _0=N(P,J0,L,M);P.onBeforeShadow(J,P,C,S,y,_0,l),J.renderBufferDirect(S,null,y,_0,P,l),P.onAfterShadow(J,P,C,S,y,_0,l)}}}else if(h.visible){let s=N(P,h,L,M);P.onBeforeShadow(J,P,C,S,y,s,null),J.renderBufferDirect(S,null,y,s,P,null),P.onAfterShadow(J,P,C,S,y,s,null)}}}let j=P.children;for(let y=0,h=j.length;y<h;y++)z(j[y],C,S,L,M)}function A(P){P.target.removeEventListener("dispose",A);for(let S in H){let L=H[S],M=P.target.uuid;if(M in L)L[M].dispose(),delete L[M]}}}var FH={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function DH(J,Z){function Q(){let p=!1,N0=new C8,W0=null,Y0=new C8(0,0,0,0);return{setMask:function(A0){if(W0!==A0&&!p)J.colorMask(A0,A0,A0,A0),W0=A0},setLocked:function(A0){p=A0},setClear:function(A0,I0,$8,f8,d8){if(d8===!0)A0*=f8,I0*=f8,$8*=f8;if(N0.set(A0,I0,$8,f8),Y0.equals(N0)===!1)J.clearColor(A0,I0,$8,f8),Y0.copy(N0)},reset:function(){p=!1,W0=null,Y0.set(-1,0,0,0)}}}function $(){let p=!1,N0=!1,W0=null,Y0=null,A0=null;return{setReversed:function(I0){if(N0!==I0){let $8=Z.get("EXT_clip_control");if(N0)$8.clipControlEXT($8.LOWER_LEFT_EXT,$8.ZERO_TO_ONE_EXT);else $8.clipControlEXT($8.LOWER_LEFT_EXT,$8.NEGATIVE_ONE_TO_ONE_EXT);let f8=A0;A0=null,this.setClear(f8)}N0=I0},getReversed:function(){return N0},setTest:function(I0){if(I0)L0(J.DEPTH_TEST);else c0(J.DEPTH_TEST)},setMask:function(I0){if(W0!==I0&&!p)J.depthMask(I0),W0=I0},setFunc:function(I0){if(N0)I0=FH[I0];if(Y0!==I0){switch(I0){case 0:J.depthFunc(J.NEVER);break;case 1:J.depthFunc(J.ALWAYS);break;case 2:J.depthFunc(J.LESS);break;case 3:J.depthFunc(J.LEQUAL);break;case 4:J.depthFunc(J.EQUAL);break;case 5:J.depthFunc(J.GEQUAL);break;case 6:J.depthFunc(J.GREATER);break;case 7:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}Y0=I0}},setLocked:function(I0){p=I0},setClear:function(I0){if(A0!==I0){if(N0)I0=1-I0;J.clearDepth(I0),A0=I0}},reset:function(){p=!1,W0=null,Y0=null,A0=null,N0=!1}}}function W(){let p=!1,N0=null,W0=null,Y0=null,A0=null,I0=null,$8=null,f8=null,d8=null;return{setTest:function(D8){if(!p)if(D8)L0(J.STENCIL_TEST);else c0(J.STENCIL_TEST)},setMask:function(D8){if(N0!==D8&&!p)J.stencilMask(D8),N0=D8},setFunc:function(D8,f,x){if(W0!==D8||Y0!==f||A0!==x)J.stencilFunc(D8,f,x),W0=D8,Y0=f,A0=x},setOp:function(D8,f,x){if(I0!==D8||$8!==f||f8!==x)J.stencilOp(D8,f,x),I0=D8,$8=f,f8=x},setLocked:function(D8){p=D8},setClear:function(D8){if(d8!==D8)J.clearStencil(D8),d8=D8},reset:function(){p=!1,N0=null,W0=null,Y0=null,A0=null,I0=null,$8=null,f8=null,d8=null}}}let Y=new Q,X=new $,K=new W,q=new WeakMap,H=new WeakMap,U={},G={},V=new WeakMap,D=[],O=null,R=!1,E=null,F=null,_=null,N=null,z=null,A=null,P=null,C=new H0(0,0,0),S=0,L=!1,M=null,T=null,j=null,y=null,h=null,s=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),n=!1,q0=0,l=J.getParameter(J.VERSION);if(l.indexOf("WebGL")!==-1)q0=parseFloat(/^WebGL (\d)/.exec(l)[1]),n=q0>=1;else if(l.indexOf("OpenGL ES")!==-1)q0=parseFloat(/^OpenGL ES (\d)/.exec(l)[1]),n=q0>=2;let J0=null,_0={},b0=J.getParameter(J.SCISSOR_BOX),t0=J.getParameter(J.VIEWPORT),Z0=new C8().fromArray(b0),F0=new C8().fromArray(t0);function p0(p,N0,W0,Y0){let A0=new Uint8Array(4),I0=J.createTexture();J.bindTexture(p,I0),J.texParameteri(p,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(p,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let $8=0;$8<W0;$8++)if(p===J.TEXTURE_3D||p===J.TEXTURE_2D_ARRAY)J.texImage3D(N0,0,J.RGBA,1,1,Y0,0,J.RGBA,J.UNSIGNED_BYTE,A0);else J.texImage2D(N0+$8,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,A0);return I0}let S0={};S0[J.TEXTURE_2D]=p0(J.TEXTURE_2D,J.TEXTURE_2D,1),S0[J.TEXTURE_CUBE_MAP]=p0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),S0[J.TEXTURE_2D_ARRAY]=p0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),S0[J.TEXTURE_3D]=p0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),Y.setClear(0,0,0,1),X.setClear(1),K.setClear(0),L0(J.DEPTH_TEST),X.setFunc(3),f0(!1),G0(1),L0(J.CULL_FACE),k0(0);function L0(p){if(U[p]!==!0)J.enable(p),U[p]=!0}function c0(p){if(U[p]!==!1)J.disable(p),U[p]=!1}function W8(p,N0){if(G[p]!==N0){if(J.bindFramebuffer(p,N0),G[p]=N0,p===J.DRAW_FRAMEBUFFER)G[J.FRAMEBUFFER]=N0;if(p===J.FRAMEBUFFER)G[J.DRAW_FRAMEBUFFER]=N0;return!0}return!1}function s0(p,N0){let W0=D,Y0=!1;if(p){if(W0=V.get(N0),W0===void 0)W0=[],V.set(N0,W0);let A0=p.textures;if(W0.length!==A0.length||W0[0]!==J.COLOR_ATTACHMENT0){for(let I0=0,$8=A0.length;I0<$8;I0++)W0[I0]=J.COLOR_ATTACHMENT0+I0;W0.length=A0.length,Y0=!0}}else if(W0[0]!==J.BACK)W0[0]=J.BACK,Y0=!0;if(Y0)J.drawBuffers(W0)}function K0(p){if(O!==p)return J.useProgram(p),O=p,!0;return!1}let M0={[100]:J.FUNC_ADD,[101]:J.FUNC_SUBTRACT,[102]:J.FUNC_REVERSE_SUBTRACT};M0[103]=J.MIN,M0[104]=J.MAX;let v={[200]:J.ZERO,[201]:J.ONE,[202]:J.SRC_COLOR,[204]:J.SRC_ALPHA,[210]:J.SRC_ALPHA_SATURATE,[208]:J.DST_COLOR,[206]:J.DST_ALPHA,[203]:J.ONE_MINUS_SRC_COLOR,[205]:J.ONE_MINUS_SRC_ALPHA,[209]:J.ONE_MINUS_DST_COLOR,[207]:J.ONE_MINUS_DST_ALPHA,[211]:J.CONSTANT_COLOR,[212]:J.ONE_MINUS_CONSTANT_COLOR,[213]:J.CONSTANT_ALPHA,[214]:J.ONE_MINUS_CONSTANT_ALPHA};function k0(p,N0,W0,Y0,A0,I0,$8,f8,d8,D8){if(p===0){if(R===!0)c0(J.BLEND),R=!1;return}if(R===!1)L0(J.BLEND),R=!0;if(p!==5){if(p!==E||D8!==L){if(F!==100||z!==100)J.blendEquation(J.FUNC_ADD),F=100,z=100;if(D8)switch(p){case 1:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.ONE,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",p);break}else switch(p){case 1:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",p);break}_=null,N=null,A=null,P=null,C.set(0,0,0),S=0,E=p,L=D8}return}if(A0=A0||N0,I0=I0||W0,$8=$8||Y0,N0!==F||A0!==z)J.blendEquationSeparate(M0[N0],M0[A0]),F=N0,z=A0;if(W0!==_||Y0!==N||I0!==A||$8!==P)J.blendFuncSeparate(v[W0],v[Y0],v[I0],v[$8]),_=W0,N=Y0,A=I0,P=$8;if(f8.equals(C)===!1||d8!==S)J.blendColor(f8.r,f8.g,f8.b,d8),C.copy(f8),S=d8;E=p,L=!1}function E0(p,N0){p.side===2?c0(J.CULL_FACE):L0(J.CULL_FACE);let W0=p.side===1;if(N0)W0=!W0;f0(W0),p.blending===1&&p.transparent===!1?k0(0):k0(p.blending,p.blendEquation,p.blendSrc,p.blendDst,p.blendEquationAlpha,p.blendSrcAlpha,p.blendDstAlpha,p.blendColor,p.blendAlpha,p.premultipliedAlpha),X.setFunc(p.depthFunc),X.setTest(p.depthTest),X.setMask(p.depthWrite),Y.setMask(p.colorWrite);let Y0=p.stencilWrite;if(K.setTest(Y0),Y0)K.setMask(p.stencilWriteMask),K.setFunc(p.stencilFunc,p.stencilRef,p.stencilFuncMask),K.setOp(p.stencilFail,p.stencilZFail,p.stencilZPass);$0(p.polygonOffset,p.polygonOffsetFactor,p.polygonOffsetUnits),p.alphaToCoverage===!0?L0(J.SAMPLE_ALPHA_TO_COVERAGE):c0(J.SAMPLE_ALPHA_TO_COVERAGE)}function f0(p){if(M!==p){if(p)J.frontFace(J.CW);else J.frontFace(J.CCW);M=p}}function G0(p){if(p!==0){if(L0(J.CULL_FACE),p!==T)if(p===1)J.cullFace(J.BACK);else if(p===2)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else c0(J.CULL_FACE);T=p}function r(p){if(p!==j){if(n)J.lineWidth(p);j=p}}function $0(p,N0,W0){if(p){if(L0(J.POLYGON_OFFSET_FILL),y!==N0||h!==W0)J.polygonOffset(N0,W0),y=N0,h=W0}else c0(J.POLYGON_OFFSET_FILL)}function Q0(p){if(p)L0(J.SCISSOR_TEST);else c0(J.SCISSOR_TEST)}function w(p){if(p===void 0)p=J.TEXTURE0+s-1;if(J0!==p)J.activeTexture(p),J0=p}function B(p,N0,W0){if(W0===void 0)if(J0===null)W0=J.TEXTURE0+s-1;else W0=J0;let Y0=_0[W0];if(Y0===void 0)Y0={type:void 0,texture:void 0},_0[W0]=Y0;if(Y0.type!==p||Y0.texture!==N0){if(J0!==W0)J.activeTexture(W0),J0=W0;J.bindTexture(p,N0||S0[p]),Y0.type=p,Y0.texture=N0}}function b(){let p=_0[J0];if(p!==void 0&&p.type!==void 0)J.bindTexture(p.type,null),p.type=void 0,p.texture=void 0}function i(){try{J.compressedTexImage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function a(){try{J.compressedTexImage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function o(){try{J.texSubImage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function x0(){try{J.texSubImage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function B0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function T0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function e0(){try{J.texStorage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function O0(){try{J.texStorage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function v0(){try{J.texImage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function q8(){try{J.texImage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function a0(p){if(Z0.equals(p)===!1)J.scissor(p.x,p.y,p.z,p.w),Z0.copy(p)}function y0(p){if(F0.equals(p)===!1)J.viewport(p.x,p.y,p.z,p.w),F0.copy(p)}function J8(p,N0){let W0=H.get(N0);if(W0===void 0)W0=new WeakMap,H.set(N0,W0);let Y0=W0.get(p);if(Y0===void 0)Y0=J.getUniformBlockIndex(N0,p.name),W0.set(p,Y0)}function Y8(p,N0){let Y0=H.get(N0).get(p);if(q.get(N0)!==Y0)J.uniformBlockBinding(N0,Y0,p.__bindingPointIndex),q.set(N0,Y0)}function k8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),X.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),U={},J0=null,_0={},G={},V=new WeakMap,D=[],O=null,R=!1,E=null,F=null,_=null,N=null,z=null,A=null,P=null,C=new H0(0,0,0),S=0,L=!1,M=null,T=null,j=null,y=null,h=null,Z0.set(0,0,J.canvas.width,J.canvas.height),F0.set(0,0,J.canvas.width,J.canvas.height),Y.reset(),X.reset(),K.reset()}return{buffers:{color:Y,depth:X,stencil:K},enable:L0,disable:c0,bindFramebuffer:W8,drawBuffers:s0,useProgram:K0,setBlending:k0,setMaterial:E0,setFlipSided:f0,setCullFace:G0,setLineWidth:r,setPolygonOffset:$0,setScissorTest:Q0,activeTexture:w,bindTexture:B,unbindTexture:b,compressedTexImage2D:i,compressedTexImage3D:a,texImage2D:v0,texImage3D:q8,updateUBOMapping:J8,uniformBlockBinding:Y8,texStorage2D:e0,texStorage3D:O0,texSubImage2D:o,texSubImage3D:x0,compressedTexSubImage2D:B0,compressedTexSubImage3D:T0,scissor:a0,viewport:y0,reset:k8}}function V$(J,Z,Q,$){let W=EH($);switch(Q){case 1021:return J*Z;case 1024:return J*Z;case 1025:return J*Z*2;case 1028:return J*Z/W.components*W.byteLength;case 1029:return J*Z/W.components*W.byteLength;case 1030:return J*Z*2/W.components*W.byteLength;case 1031:return J*Z*2/W.components*W.byteLength;case 1022:return J*Z*3/W.components*W.byteLength;case 1023:return J*Z*4/W.components*W.byteLength;case 1033:return J*Z*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Z,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Z,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Z+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Z+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Z+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Z+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Z+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Z+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Z+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Z+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Z+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Z+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Z+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Z+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Z+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Z/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Z/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Z/4)*16}throw Error(`Unable to determine texture byte length for ${Q} format.`)}function EH(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${J}.`)}function NH(J,Z,Q,$,W,Y,X){let K=Z.has("WEBGL_multisampled_render_to_texture")?Z.get("WEBGL_multisampled_render_to_texture"):null,q=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),H=new e,U=new WeakMap,G,V=new WeakMap,D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function O(w,B){return D?new OffscreenCanvas(w,B):XJ("canvas")}function R(w,B,b){let i=1,a=Q0(w);if(a.width>b||a.height>b)i=b/Math.max(a.width,a.height);if(i<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let o=Math.floor(i*a.width),x0=Math.floor(i*a.height);if(G===void 0)G=O(o,x0);let B0=B?O(o,x0):G;return B0.width=o,B0.height=x0,B0.getContext("2d").drawImage(w,0,0,o,x0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+a.width+"x"+a.height+") to ("+o+"x"+x0+")."),B0}else{if("data"in w)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+a.width+"x"+a.height+").");return w}return w}function E(w){return w.generateMipmaps}function F(w){J.generateMipmap(w)}function _(w){if(w.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function N(w,B,b,i,a=!1){if(w!==null){if(J[w]!==void 0)return J[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let o=B;if(B===J.RED){if(b===J.FLOAT)o=J.R32F;if(b===J.HALF_FLOAT)o=J.R16F;if(b===J.UNSIGNED_BYTE)o=J.R8}if(B===J.RED_INTEGER){if(b===J.UNSIGNED_BYTE)o=J.R8UI;if(b===J.UNSIGNED_SHORT)o=J.R16UI;if(b===J.UNSIGNED_INT)o=J.R32UI;if(b===J.BYTE)o=J.R8I;if(b===J.SHORT)o=J.R16I;if(b===J.INT)o=J.R32I}if(B===J.RG){if(b===J.FLOAT)o=J.RG32F;if(b===J.HALF_FLOAT)o=J.RG16F;if(b===J.UNSIGNED_BYTE)o=J.RG8}if(B===J.RG_INTEGER){if(b===J.UNSIGNED_BYTE)o=J.RG8UI;if(b===J.UNSIGNED_SHORT)o=J.RG16UI;if(b===J.UNSIGNED_INT)o=J.RG32UI;if(b===J.BYTE)o=J.RG8I;if(b===J.SHORT)o=J.RG16I;if(b===J.INT)o=J.RG32I}if(B===J.RGB_INTEGER){if(b===J.UNSIGNED_BYTE)o=J.RGB8UI;if(b===J.UNSIGNED_SHORT)o=J.RGB16UI;if(b===J.UNSIGNED_INT)o=J.RGB32UI;if(b===J.BYTE)o=J.RGB8I;if(b===J.SHORT)o=J.RGB16I;if(b===J.INT)o=J.RGB32I}if(B===J.RGBA_INTEGER){if(b===J.UNSIGNED_BYTE)o=J.RGBA8UI;if(b===J.UNSIGNED_SHORT)o=J.RGBA16UI;if(b===J.UNSIGNED_INT)o=J.RGBA32UI;if(b===J.BYTE)o=J.RGBA8I;if(b===J.SHORT)o=J.RGBA16I;if(b===J.INT)o=J.RGBA32I}if(B===J.RGB){if(b===J.UNSIGNED_INT_5_9_9_9_REV)o=J.RGB9_E5}if(B===J.RGBA){let x0=a?"linear":G8.getTransfer(i);if(b===J.FLOAT)o=J.RGBA32F;if(b===J.HALF_FLOAT)o=J.RGBA16F;if(b===J.UNSIGNED_BYTE)o=x0==="srgb"?J.SRGB8_ALPHA8:J.RGBA8;if(b===J.UNSIGNED_SHORT_4_4_4_4)o=J.RGBA4;if(b===J.UNSIGNED_SHORT_5_5_5_1)o=J.RGB5_A1}if(o===J.R16F||o===J.R32F||o===J.RG16F||o===J.RG32F||o===J.RGBA16F||o===J.RGBA32F)Z.get("EXT_color_buffer_float");return o}function z(w,B){let b;if(w){if(B===null||B===1014||B===1020)b=J.DEPTH24_STENCIL8;else if(B===1015)b=J.DEPTH32F_STENCIL8;else if(B===1012)b=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(B===null||B===1014||B===1020)b=J.DEPTH_COMPONENT24;else if(B===1015)b=J.DEPTH_COMPONENT32F;else if(B===1012)b=J.DEPTH_COMPONENT16;return b}function A(w,B){if(E(w)===!0||w.isFramebufferTexture&&w.minFilter!==1003&&w.minFilter!==1006)return Math.log2(Math.max(B.width,B.height))+1;else if(w.mipmaps!==void 0&&w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return B.mipmaps.length;else return 1}function P(w){let B=w.target;if(B.removeEventListener("dispose",P),S(B),B.isVideoTexture)U.delete(B)}function C(w){let B=w.target;B.removeEventListener("dispose",C),M(B)}function S(w){let B=$.get(w);if(B.__webglInit===void 0)return;let b=w.source,i=V.get(b);if(i){let a=i[B.__cacheKey];if(a.usedTimes--,a.usedTimes===0)L(w);if(Object.keys(i).length===0)V.delete(b)}$.remove(w)}function L(w){let B=$.get(w);J.deleteTexture(B.__webglTexture);let b=w.source,i=V.get(b);delete i[B.__cacheKey],X.memory.textures--}function M(w){let B=$.get(w);if(w.depthTexture)w.depthTexture.dispose(),$.remove(w.depthTexture);if(w.isWebGLCubeRenderTarget)for(let i=0;i<6;i++){if(Array.isArray(B.__webglFramebuffer[i]))for(let a=0;a<B.__webglFramebuffer[i].length;a++)J.deleteFramebuffer(B.__webglFramebuffer[i][a]);else J.deleteFramebuffer(B.__webglFramebuffer[i]);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer[i])}else{if(Array.isArray(B.__webglFramebuffer))for(let i=0;i<B.__webglFramebuffer.length;i++)J.deleteFramebuffer(B.__webglFramebuffer[i]);else J.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer);if(B.__webglMultisampledFramebuffer)J.deleteFramebuffer(B.__webglMultisampledFramebuffer);if(B.__webglColorRenderbuffer){for(let i=0;i<B.__webglColorRenderbuffer.length;i++)if(B.__webglColorRenderbuffer[i])J.deleteRenderbuffer(B.__webglColorRenderbuffer[i])}if(B.__webglDepthRenderbuffer)J.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let b=w.textures;for(let i=0,a=b.length;i<a;i++){let o=$.get(b[i]);if(o.__webglTexture)J.deleteTexture(o.__webglTexture),X.memory.textures--;$.remove(b[i])}$.remove(w)}let T=0;function j(){T=0}function y(){let w=T;if(w>=W.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+W.maxTextures);return T+=1,w}function h(w){let B=[];return B.push(w.wrapS),B.push(w.wrapT),B.push(w.wrapR||0),B.push(w.magFilter),B.push(w.minFilter),B.push(w.anisotropy),B.push(w.internalFormat),B.push(w.format),B.push(w.type),B.push(w.generateMipmaps),B.push(w.premultiplyAlpha),B.push(w.flipY),B.push(w.unpackAlignment),B.push(w.colorSpace),B.join()}function s(w,B){let b=$.get(w);if(w.isVideoTexture)r(w);if(w.isRenderTargetTexture===!1&&w.version>0&&b.__version!==w.version){let i=w.image;if(i===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(i.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F0(b,w,B);return}}Q.bindTexture(J.TEXTURE_2D,b.__webglTexture,J.TEXTURE0+B)}function n(w,B){let b=$.get(w);if(w.version>0&&b.__version!==w.version){F0(b,w,B);return}Q.bindTexture(J.TEXTURE_2D_ARRAY,b.__webglTexture,J.TEXTURE0+B)}function q0(w,B){let b=$.get(w);if(w.version>0&&b.__version!==w.version){F0(b,w,B);return}Q.bindTexture(J.TEXTURE_3D,b.__webglTexture,J.TEXTURE0+B)}function l(w,B){let b=$.get(w);if(w.version>0&&b.__version!==w.version){p0(b,w,B);return}Q.bindTexture(J.TEXTURE_CUBE_MAP,b.__webglTexture,J.TEXTURE0+B)}let J0={[1000]:J.REPEAT,[1001]:J.CLAMP_TO_EDGE,[1002]:J.MIRRORED_REPEAT},_0={[1003]:J.NEAREST,[1004]:J.NEAREST_MIPMAP_NEAREST,[1005]:J.NEAREST_MIPMAP_LINEAR,[1006]:J.LINEAR,[1007]:J.LINEAR_MIPMAP_NEAREST,[1008]:J.LINEAR_MIPMAP_LINEAR},b0={[512]:J.NEVER,[519]:J.ALWAYS,[513]:J.LESS,[515]:J.LEQUAL,[514]:J.EQUAL,[518]:J.GEQUAL,[516]:J.GREATER,[517]:J.NOTEQUAL};function t0(w,B){if(B.type===1015&&Z.has("OES_texture_float_linear")===!1&&(B.magFilter===1006||B.magFilter===1007||B.magFilter===1005||B.magFilter===1008||B.minFilter===1006||B.minFilter===1007||B.minFilter===1005||B.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(w,J.TEXTURE_WRAP_S,J0[B.wrapS]),J.texParameteri(w,J.TEXTURE_WRAP_T,J0[B.wrapT]),w===J.TEXTURE_3D||w===J.TEXTURE_2D_ARRAY)J.texParameteri(w,J.TEXTURE_WRAP_R,J0[B.wrapR]);if(J.texParameteri(w,J.TEXTURE_MAG_FILTER,_0[B.magFilter]),J.texParameteri(w,J.TEXTURE_MIN_FILTER,_0[B.minFilter]),B.compareFunction)J.texParameteri(w,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(w,J.TEXTURE_COMPARE_FUNC,b0[B.compareFunction]);if(Z.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===1003)return;if(B.minFilter!==1005&&B.minFilter!==1008)return;if(B.type===1015&&Z.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||$.get(B).__currentAnisotropy){let b=Z.get("EXT_texture_filter_anisotropic");J.texParameterf(w,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,W.getMaxAnisotropy())),$.get(B).__currentAnisotropy=B.anisotropy}}}function Z0(w,B){let b=!1;if(w.__webglInit===void 0)w.__webglInit=!0,B.addEventListener("dispose",P);let i=B.source,a=V.get(i);if(a===void 0)a={},V.set(i,a);let o=h(B);if(o!==w.__cacheKey){if(a[o]===void 0)a[o]={texture:J.createTexture(),usedTimes:0},X.memory.textures++,b=!0;a[o].usedTimes++;let x0=a[w.__cacheKey];if(x0!==void 0){if(a[w.__cacheKey].usedTimes--,x0.usedTimes===0)L(B)}w.__cacheKey=o,w.__webglTexture=a[o].texture}return b}function F0(w,B,b){let i=J.TEXTURE_2D;if(B.isDataArrayTexture||B.isCompressedArrayTexture)i=J.TEXTURE_2D_ARRAY;if(B.isData3DTexture)i=J.TEXTURE_3D;let a=Z0(w,B),o=B.source;Q.bindTexture(i,w.__webglTexture,J.TEXTURE0+b);let x0=$.get(o);if(o.version!==x0.__version||a===!0){Q.activeTexture(J.TEXTURE0+b);let B0=G8.getPrimaries(G8.workingColorSpace),T0=B.colorSpace===""?null:G8.getPrimaries(B.colorSpace),e0=B.colorSpace===""||B0===T0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,e0);let O0=R(B.image,!1,W.maxTextureSize);O0=$0(B,O0);let v0=Y.convert(B.format,B.colorSpace),q8=Y.convert(B.type),a0=N(B.internalFormat,v0,q8,B.colorSpace,B.isVideoTexture);t0(i,B);let y0,J8=B.mipmaps,Y8=B.isVideoTexture!==!0,k8=x0.__version===void 0||a===!0,p=o.dataReady,N0=A(B,O0);if(B.isDepthTexture){if(a0=z(B.format===1027,B.type),k8)if(Y8)Q.texStorage2D(J.TEXTURE_2D,1,a0,O0.width,O0.height);else Q.texImage2D(J.TEXTURE_2D,0,a0,O0.width,O0.height,0,v0,q8,null)}else if(B.isDataTexture)if(J8.length>0){if(Y8&&k8)Q.texStorage2D(J.TEXTURE_2D,N0,a0,J8[0].width,J8[0].height);for(let W0=0,Y0=J8.length;W0<Y0;W0++)if(y0=J8[W0],Y8){if(p)Q.texSubImage2D(J.TEXTURE_2D,W0,0,0,y0.width,y0.height,v0,q8,y0.data)}else Q.texImage2D(J.TEXTURE_2D,W0,a0,y0.width,y0.height,0,v0,q8,y0.data);B.generateMipmaps=!1}else if(Y8){if(k8)Q.texStorage2D(J.TEXTURE_2D,N0,a0,O0.width,O0.height);if(p)Q.texSubImage2D(J.TEXTURE_2D,0,0,0,O0.width,O0.height,v0,q8,O0.data)}else Q.texImage2D(J.TEXTURE_2D,0,a0,O0.width,O0.height,0,v0,q8,O0.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){if(Y8&&k8)Q.texStorage3D(J.TEXTURE_2D_ARRAY,N0,a0,J8[0].width,J8[0].height,O0.depth);for(let W0=0,Y0=J8.length;W0<Y0;W0++)if(y0=J8[W0],B.format!==1023)if(v0!==null)if(Y8){if(p)if(B.layerUpdates.size>0){let A0=V$(y0.width,y0.height,B.format,B.type);for(let I0 of B.layerUpdates){let $8=y0.data.subarray(I0*A0/y0.data.BYTES_PER_ELEMENT,(I0+1)*A0/y0.data.BYTES_PER_ELEMENT);Q.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,W0,0,0,I0,y0.width,y0.height,1,v0,$8)}B.clearLayerUpdates()}else Q.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,W0,0,0,0,y0.width,y0.height,O0.depth,v0,y0.data)}else Q.compressedTexImage3D(J.TEXTURE_2D_ARRAY,W0,a0,y0.width,y0.height,O0.depth,0,y0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Y8){if(p)Q.texSubImage3D(J.TEXTURE_2D_ARRAY,W0,0,0,0,y0.width,y0.height,O0.depth,v0,q8,y0.data)}else Q.texImage3D(J.TEXTURE_2D_ARRAY,W0,a0,y0.width,y0.height,O0.depth,0,v0,q8,y0.data)}else{if(Y8&&k8)Q.texStorage2D(J.TEXTURE_2D,N0,a0,J8[0].width,J8[0].height);for(let W0=0,Y0=J8.length;W0<Y0;W0++)if(y0=J8[W0],B.format!==1023)if(v0!==null)if(Y8){if(p)Q.compressedTexSubImage2D(J.TEXTURE_2D,W0,0,0,y0.width,y0.height,v0,y0.data)}else Q.compressedTexImage2D(J.TEXTURE_2D,W0,a0,y0.width,y0.height,0,y0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Y8){if(p)Q.texSubImage2D(J.TEXTURE_2D,W0,0,0,y0.width,y0.height,v0,q8,y0.data)}else Q.texImage2D(J.TEXTURE_2D,W0,a0,y0.width,y0.height,0,v0,q8,y0.data)}else if(B.isDataArrayTexture)if(Y8){if(k8)Q.texStorage3D(J.TEXTURE_2D_ARRAY,N0,a0,O0.width,O0.height,O0.depth);if(p)if(B.layerUpdates.size>0){let W0=V$(O0.width,O0.height,B.format,B.type);for(let Y0 of B.layerUpdates){let A0=O0.data.subarray(Y0*W0/O0.data.BYTES_PER_ELEMENT,(Y0+1)*W0/O0.data.BYTES_PER_ELEMENT);Q.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,Y0,O0.width,O0.height,1,v0,q8,A0)}B.clearLayerUpdates()}else Q.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,O0.width,O0.height,O0.depth,v0,q8,O0.data)}else Q.texImage3D(J.TEXTURE_2D_ARRAY,0,a0,O0.width,O0.height,O0.depth,0,v0,q8,O0.data);else if(B.isData3DTexture)if(Y8){if(k8)Q.texStorage3D(J.TEXTURE_3D,N0,a0,O0.width,O0.height,O0.depth);if(p)Q.texSubImage3D(J.TEXTURE_3D,0,0,0,0,O0.width,O0.height,O0.depth,v0,q8,O0.data)}else Q.texImage3D(J.TEXTURE_3D,0,a0,O0.width,O0.height,O0.depth,0,v0,q8,O0.data);else if(B.isFramebufferTexture){if(k8)if(Y8)Q.texStorage2D(J.TEXTURE_2D,N0,a0,O0.width,O0.height);else{let{width:W0,height:Y0}=O0;for(let A0=0;A0<N0;A0++)Q.texImage2D(J.TEXTURE_2D,A0,a0,W0,Y0,0,v0,q8,null),W0>>=1,Y0>>=1}}else if(J8.length>0){if(Y8&&k8){let W0=Q0(J8[0]);Q.texStorage2D(J.TEXTURE_2D,N0,a0,W0.width,W0.height)}for(let W0=0,Y0=J8.length;W0<Y0;W0++)if(y0=J8[W0],Y8){if(p)Q.texSubImage2D(J.TEXTURE_2D,W0,0,0,v0,q8,y0)}else Q.texImage2D(J.TEXTURE_2D,W0,a0,v0,q8,y0);B.generateMipmaps=!1}else if(Y8){if(k8){let W0=Q0(O0);Q.texStorage2D(J.TEXTURE_2D,N0,a0,W0.width,W0.height)}if(p)Q.texSubImage2D(J.TEXTURE_2D,0,0,0,v0,q8,O0)}else Q.texImage2D(J.TEXTURE_2D,0,a0,v0,q8,O0);if(E(B))F(i);if(x0.__version=o.version,B.onUpdate)B.onUpdate(B)}w.__version=B.version}function p0(w,B,b){if(B.image.length!==6)return;let i=Z0(w,B),a=B.source;Q.bindTexture(J.TEXTURE_CUBE_MAP,w.__webglTexture,J.TEXTURE0+b);let o=$.get(a);if(a.version!==o.__version||i===!0){Q.activeTexture(J.TEXTURE0+b);let x0=G8.getPrimaries(G8.workingColorSpace),B0=B.colorSpace===""?null:G8.getPrimaries(B.colorSpace),T0=B.colorSpace===""||x0===B0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,T0);let e0=B.isCompressedTexture||B.image[0].isCompressedTexture,O0=B.image[0]&&B.image[0].isDataTexture,v0=[];for(let Y0=0;Y0<6;Y0++){if(!e0&&!O0)v0[Y0]=R(B.image[Y0],!0,W.maxCubemapSize);else v0[Y0]=O0?B.image[Y0].image:B.image[Y0];v0[Y0]=$0(B,v0[Y0])}let q8=v0[0],a0=Y.convert(B.format,B.colorSpace),y0=Y.convert(B.type),J8=N(B.internalFormat,a0,y0,B.colorSpace),Y8=B.isVideoTexture!==!0,k8=o.__version===void 0||i===!0,p=a.dataReady,N0=A(B,q8);t0(J.TEXTURE_CUBE_MAP,B);let W0;if(e0){if(Y8&&k8)Q.texStorage2D(J.TEXTURE_CUBE_MAP,N0,J8,q8.width,q8.height);for(let Y0=0;Y0<6;Y0++){W0=v0[Y0].mipmaps;for(let A0=0;A0<W0.length;A0++){let I0=W0[A0];if(B.format!==1023)if(a0!==null)if(Y8){if(p)Q.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Y0,A0,0,0,I0.width,I0.height,a0,I0.data)}else Q.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Y0,A0,J8,I0.width,I0.height,0,I0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Y8){if(p)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Y0,A0,0,0,I0.width,I0.height,a0,y0,I0.data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Y0,A0,J8,I0.width,I0.height,0,a0,y0,I0.data)}}}else{if(W0=B.mipmaps,Y8&&k8){if(W0.length>0)N0++;let Y0=Q0(v0[0]);Q.texStorage2D(J.TEXTURE_CUBE_MAP,N0,J8,Y0.width,Y0.height)}for(let Y0=0;Y0<6;Y0++)if(O0){if(Y8){if(p)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Y0,0,0,0,v0[Y0].width,v0[Y0].height,a0,y0,v0[Y0].data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Y0,0,J8,v0[Y0].width,v0[Y0].height,0,a0,y0,v0[Y0].data);for(let A0=0;A0<W0.length;A0++){let $8=W0[A0].image[Y0].image;if(Y8){if(p)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Y0,A0+1,0,0,$8.width,$8.height,a0,y0,$8.data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Y0,A0+1,J8,$8.width,$8.height,0,a0,y0,$8.data)}}else{if(Y8){if(p)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Y0,0,0,0,a0,y0,v0[Y0])}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Y0,0,J8,a0,y0,v0[Y0]);for(let A0=0;A0<W0.length;A0++){let I0=W0[A0];if(Y8){if(p)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Y0,A0+1,0,0,a0,y0,I0.image[Y0])}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Y0,A0+1,J8,a0,y0,I0.image[Y0])}}}if(E(B))F(J.TEXTURE_CUBE_MAP);if(o.__version=a.version,B.onUpdate)B.onUpdate(B)}w.__version=B.version}function S0(w,B,b,i,a,o){let x0=Y.convert(b.format,b.colorSpace),B0=Y.convert(b.type),T0=N(b.internalFormat,x0,B0,b.colorSpace),e0=$.get(B),O0=$.get(b);if(O0.__renderTarget=B,!e0.__hasExternalTextures){let v0=Math.max(1,B.width>>o),q8=Math.max(1,B.height>>o);if(a===J.TEXTURE_3D||a===J.TEXTURE_2D_ARRAY)Q.texImage3D(a,o,T0,v0,q8,B.depth,0,x0,B0,null);else Q.texImage2D(a,o,T0,v0,q8,0,x0,B0,null)}if(Q.bindFramebuffer(J.FRAMEBUFFER,w),G0(B))K.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,i,a,O0.__webglTexture,0,f0(B));else if(a===J.TEXTURE_2D||a>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,i,a,O0.__webglTexture,o);Q.bindFramebuffer(J.FRAMEBUFFER,null)}function L0(w,B,b){if(J.bindRenderbuffer(J.RENDERBUFFER,w),B.depthBuffer){let i=B.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=z(B.stencilBuffer,a),x0=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,B0=f0(B);if(G0(B))K.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,B0,o,B.width,B.height);else if(b)J.renderbufferStorageMultisample(J.RENDERBUFFER,B0,o,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,o,B.width,B.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,x0,J.RENDERBUFFER,w)}else{let i=B.textures;for(let a=0;a<i.length;a++){let o=i[a],x0=Y.convert(o.format,o.colorSpace),B0=Y.convert(o.type),T0=N(o.internalFormat,x0,B0,o.colorSpace),e0=f0(B);if(b&&G0(B)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,e0,T0,B.width,B.height);else if(G0(B))K.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,e0,T0,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,T0,B.width,B.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function c0(w,B){if(B&&B.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Q.bindFramebuffer(J.FRAMEBUFFER,w),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let i=$.get(B.depthTexture);if(i.__renderTarget=B,!i.__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0;s(B.depthTexture,0);let a=i.__webglTexture,o=f0(B);if(B.depthTexture.format===1026)if(G0(B))K.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,a,0,o);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,a,0);else if(B.depthTexture.format===1027)if(G0(B))K.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,a,0,o);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,a,0);else throw Error("Unknown depthTexture format")}function W8(w){let B=$.get(w),b=w.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==w.depthTexture){let i=w.depthTexture;if(B.__depthDisposeCallback)B.__depthDisposeCallback();if(i){let a=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,i.removeEventListener("dispose",a)};i.addEventListener("dispose",a),B.__depthDisposeCallback=a}B.__boundDepthTexture=i}if(w.depthTexture&&!B.__autoAllocateDepthBuffer){if(b)throw Error("target.depthTexture not supported in Cube render targets");c0(B.__webglFramebuffer,w)}else if(b){B.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(Q.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer[i]),B.__webglDepthbuffer[i]===void 0)B.__webglDepthbuffer[i]=J.createRenderbuffer(),L0(B.__webglDepthbuffer[i],w,!1);else{let a=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,o=B.__webglDepthbuffer[i];J.bindRenderbuffer(J.RENDERBUFFER,o),J.framebufferRenderbuffer(J.FRAMEBUFFER,a,J.RENDERBUFFER,o)}}else if(Q.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=J.createRenderbuffer(),L0(B.__webglDepthbuffer,w,!1);else{let i=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,a=B.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,a),J.framebufferRenderbuffer(J.FRAMEBUFFER,i,J.RENDERBUFFER,a)}Q.bindFramebuffer(J.FRAMEBUFFER,null)}function s0(w,B,b){let i=$.get(w);if(B!==void 0)S0(i.__webglFramebuffer,w,w.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(b!==void 0)W8(w)}function K0(w){let B=w.texture,b=$.get(w),i=$.get(B);w.addEventListener("dispose",C);let a=w.textures,o=w.isWebGLCubeRenderTarget===!0,x0=a.length>1;if(!x0){if(i.__webglTexture===void 0)i.__webglTexture=J.createTexture();i.__version=B.version,X.memory.textures++}if(o){b.__webglFramebuffer=[];for(let B0=0;B0<6;B0++)if(B.mipmaps&&B.mipmaps.length>0){b.__webglFramebuffer[B0]=[];for(let T0=0;T0<B.mipmaps.length;T0++)b.__webglFramebuffer[B0][T0]=J.createFramebuffer()}else b.__webglFramebuffer[B0]=J.createFramebuffer()}else{if(B.mipmaps&&B.mipmaps.length>0){b.__webglFramebuffer=[];for(let B0=0;B0<B.mipmaps.length;B0++)b.__webglFramebuffer[B0]=J.createFramebuffer()}else b.__webglFramebuffer=J.createFramebuffer();if(x0)for(let B0=0,T0=a.length;B0<T0;B0++){let e0=$.get(a[B0]);if(e0.__webglTexture===void 0)e0.__webglTexture=J.createTexture(),X.memory.textures++}if(w.samples>0&&G0(w)===!1){b.__webglMultisampledFramebuffer=J.createFramebuffer(),b.__webglColorRenderbuffer=[],Q.bindFramebuffer(J.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let B0=0;B0<a.length;B0++){let T0=a[B0];b.__webglColorRenderbuffer[B0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,b.__webglColorRenderbuffer[B0]);let e0=Y.convert(T0.format,T0.colorSpace),O0=Y.convert(T0.type),v0=N(T0.internalFormat,e0,O0,T0.colorSpace,w.isXRRenderTarget===!0),q8=f0(w);J.renderbufferStorageMultisample(J.RENDERBUFFER,q8,v0,w.width,w.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+B0,J.RENDERBUFFER,b.__webglColorRenderbuffer[B0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),w.depthBuffer)b.__webglDepthRenderbuffer=J.createRenderbuffer(),L0(b.__webglDepthRenderbuffer,w,!0);Q.bindFramebuffer(J.FRAMEBUFFER,null)}}if(o){Q.bindTexture(J.TEXTURE_CUBE_MAP,i.__webglTexture),t0(J.TEXTURE_CUBE_MAP,B);for(let B0=0;B0<6;B0++)if(B.mipmaps&&B.mipmaps.length>0)for(let T0=0;T0<B.mipmaps.length;T0++)S0(b.__webglFramebuffer[B0][T0],w,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,T0);else S0(b.__webglFramebuffer[B0],w,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0);if(E(B))F(J.TEXTURE_CUBE_MAP);Q.unbindTexture()}else if(x0){for(let B0=0,T0=a.length;B0<T0;B0++){let e0=a[B0],O0=$.get(e0);if(Q.bindTexture(J.TEXTURE_2D,O0.__webglTexture),t0(J.TEXTURE_2D,e0),S0(b.__webglFramebuffer,w,e0,J.COLOR_ATTACHMENT0+B0,J.TEXTURE_2D,0),E(e0))F(J.TEXTURE_2D)}Q.unbindTexture()}else{let B0=J.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)B0=w.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Q.bindTexture(B0,i.__webglTexture),t0(B0,B),B.mipmaps&&B.mipmaps.length>0)for(let T0=0;T0<B.mipmaps.length;T0++)S0(b.__webglFramebuffer[T0],w,B,J.COLOR_ATTACHMENT0,B0,T0);else S0(b.__webglFramebuffer,w,B,J.COLOR_ATTACHMENT0,B0,0);if(E(B))F(B0);Q.unbindTexture()}if(w.depthBuffer)W8(w)}function M0(w){let B=w.textures;for(let b=0,i=B.length;b<i;b++){let a=B[b];if(E(a)){let o=_(w),x0=$.get(a).__webglTexture;Q.bindTexture(o,x0),F(o),Q.unbindTexture()}}}let v=[],k0=[];function E0(w){if(w.samples>0){if(G0(w)===!1){let{textures:B,width:b,height:i}=w,a=J.COLOR_BUFFER_BIT,o=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,x0=$.get(w),B0=B.length>1;if(B0)for(let T0=0;T0<B.length;T0++)Q.bindFramebuffer(J.FRAMEBUFFER,x0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+T0,J.RENDERBUFFER,null),Q.bindFramebuffer(J.FRAMEBUFFER,x0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+T0,J.TEXTURE_2D,null,0);Q.bindFramebuffer(J.READ_FRAMEBUFFER,x0.__webglMultisampledFramebuffer),Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,x0.__webglFramebuffer);for(let T0=0;T0<B.length;T0++){if(w.resolveDepthBuffer){if(w.depthBuffer)a|=J.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)a|=J.STENCIL_BUFFER_BIT}if(B0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,x0.__webglColorRenderbuffer[T0]);let e0=$.get(B[T0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,e0,0)}if(J.blitFramebuffer(0,0,b,i,0,0,b,i,a,J.NEAREST),q===!0){if(v.length=0,k0.length=0,v.push(J.COLOR_ATTACHMENT0+T0),w.depthBuffer&&w.resolveDepthBuffer===!1)v.push(o),k0.push(o),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,k0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,v)}}if(Q.bindFramebuffer(J.READ_FRAMEBUFFER,null),Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),B0)for(let T0=0;T0<B.length;T0++){Q.bindFramebuffer(J.FRAMEBUFFER,x0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+T0,J.RENDERBUFFER,x0.__webglColorRenderbuffer[T0]);let e0=$.get(B[T0]).__webglTexture;Q.bindFramebuffer(J.FRAMEBUFFER,x0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+T0,J.TEXTURE_2D,e0,0)}Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,x0.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&q){let B=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[B])}}}function f0(w){return Math.min(W.maxSamples,w.samples)}function G0(w){let B=$.get(w);return w.samples>0&&Z.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function r(w){let B=X.render.frame;if(U.get(w)!==B)U.set(w,B),w.update()}function $0(w,B){let{colorSpace:b,format:i,type:a}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return B;if(b!=="srgb-linear"&&b!=="")if(G8.getTransfer(b)==="srgb"){if(i!==1023||a!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",b);return B}function Q0(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)H.width=w.naturalWidth||w.width,H.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)H.width=w.displayWidth,H.height=w.displayHeight;else H.width=w.width,H.height=w.height;return H}this.allocateTextureUnit=y,this.resetTextureUnits=j,this.setTexture2D=s,this.setTexture2DArray=n,this.setTexture3D=q0,this.setTextureCube=l,this.rebindTextures=s0,this.setupRenderTarget=K0,this.updateRenderTargetMipmap=M0,this.updateMultisampleRenderTarget=E0,this.setupDepthRenderbuffer=W8,this.setupFrameBufferTexture=S0,this.useMultisampledRTT=G0}function OH(J,Z){function Q($,W=""){let Y,X=G8.getTransfer(W);if($===1009)return J.UNSIGNED_BYTE;if($===1017)return J.UNSIGNED_SHORT_4_4_4_4;if($===1018)return J.UNSIGNED_SHORT_5_5_5_1;if($===35902)return J.UNSIGNED_INT_5_9_9_9_REV;if($===1010)return J.BYTE;if($===1011)return J.SHORT;if($===1012)return J.UNSIGNED_SHORT;if($===1013)return J.INT;if($===1014)return J.UNSIGNED_INT;if($===1015)return J.FLOAT;if($===1016)return J.HALF_FLOAT;if($===1021)return J.ALPHA;if($===1022)return J.RGB;if($===1023)return J.RGBA;if($===1024)return J.LUMINANCE;if($===1025)return J.LUMINANCE_ALPHA;if($===1026)return J.DEPTH_COMPONENT;if($===1027)return J.DEPTH_STENCIL;if($===1028)return J.RED;if($===1029)return J.RED_INTEGER;if($===1030)return J.RG;if($===1031)return J.RG_INTEGER;if($===1033)return J.RGBA_INTEGER;if($===33776||$===33777||$===33778||$===33779)if(X==="srgb")if(Y=Z.get("WEBGL_compressed_texture_s3tc_srgb"),Y!==null){if($===33776)return Y.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===33777)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===33778)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===33779)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Y=Z.get("WEBGL_compressed_texture_s3tc"),Y!==null){if($===33776)return Y.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===33777)return Y.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===33778)return Y.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===33779)return Y.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===35840||$===35841||$===35842||$===35843)if(Y=Z.get("WEBGL_compressed_texture_pvrtc"),Y!==null){if($===35840)return Y.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===35841)return Y.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===35842)return Y.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===35843)return Y.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===36196||$===37492||$===37496)if(Y=Z.get("WEBGL_compressed_texture_etc"),Y!==null){if($===36196||$===37492)return X==="srgb"?Y.COMPRESSED_SRGB8_ETC2:Y.COMPRESSED_RGB8_ETC2;if($===37496)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Y.COMPRESSED_RGBA8_ETC2_EAC}else return null;if($===37808||$===37809||$===37810||$===37811||$===37812||$===37813||$===37814||$===37815||$===37816||$===37817||$===37818||$===37819||$===37820||$===37821)if(Y=Z.get("WEBGL_compressed_texture_astc"),Y!==null){if($===37808)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Y.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===37809)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Y.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===37810)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Y.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===37811)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Y.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===37812)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Y.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===37813)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Y.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===37814)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Y.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===37815)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Y.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===37816)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Y.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===37817)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Y.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===37818)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Y.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===37819)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Y.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===37820)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Y.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===37821)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Y.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===36492||$===36494||$===36495)if(Y=Z.get("EXT_texture_compression_bptc"),Y!==null){if($===36492)return X==="srgb"?Y.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Y.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===36494)return Y.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===36495)return Y.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===36283||$===36284||$===36285||$===36286)if(Y=Z.get("EXT_texture_compression_rgtc"),Y!==null){if($===36492)return Y.COMPRESSED_RED_RGTC1_EXT;if($===36284)return Y.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===36285)return Y.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===36286)return Y.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if($===1020)return J.UNSIGNED_INT_24_8;return J[$]!==void 0?J[$]:null}return{convert:Q}}class XW extends H5{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}class j0 extends T8{constructor(){super();this.isGroup=!0,this.type="Group"}}var RH={type:"move"};class YJ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new j0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new j0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new j0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Z=this._hand;if(Z)for(let Q of J.hand.values())this._getHandJoint(Z,Q)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Z,Q){let $=null,W=null,Y=null,X=this._targetRay,K=this._grip,q=this._hand;if(J&&Z.session.visibilityState!=="visible-blurred"){if(q&&J.hand){Y=!0;for(let O of J.hand.values()){let R=Z.getJointPose(O,Q),E=this._getHandJoint(q,O);if(R!==null)E.matrix.fromArray(R.transform.matrix),E.matrix.decompose(E.position,E.rotation,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=R.radius;E.visible=R!==null}let H=q.joints["index-finger-tip"],U=q.joints["thumb-tip"],G=H.position.distanceTo(U.position),V=0.02,D=0.005;if(q.inputState.pinching&&G>V+D)q.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!q.inputState.pinching&&G<=V-D)q.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(K!==null&&J.gripSpace){if(W=Z.getPose(J.gripSpace,Q),W!==null){if(K.matrix.fromArray(W.transform.matrix),K.matrix.decompose(K.position,K.rotation,K.scale),K.matrixWorldNeedsUpdate=!0,W.linearVelocity)K.hasLinearVelocity=!0,K.linearVelocity.copy(W.linearVelocity);else K.hasLinearVelocity=!1;if(W.angularVelocity)K.hasAngularVelocity=!0,K.angularVelocity.copy(W.angularVelocity);else K.hasAngularVelocity=!1}}if(X!==null){if($=Z.getPose(J.targetRaySpace,Q),$===null&&W!==null)$=W;if($!==null){if(X.matrix.fromArray($.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,$.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy($.linearVelocity);else X.hasLinearVelocity=!1;if($.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy($.angularVelocity);else X.hasAngularVelocity=!1;this.dispatchEvent(RH)}}}if(X!==null)X.visible=$!==null;if(K!==null)K.visible=W!==null;if(q!==null)q.visible=Y!==null;return this}_getHandJoint(J,Z){if(J.joints[Z.jointName]===void 0){let Q=new j0;Q.matrixAutoUpdate=!1,Q.visible=!1,J.joints[Z.jointName]=Q,J.add(Q)}return J.joints[Z.jointName]}}var MH=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zH=`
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

}`;class KW{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Z,Q){if(this.texture===null){let $=new J5,W=J.properties.get($);if(W.__webglTexture=Z.texture,Z.depthNear!=Q.depthNear||Z.depthFar!=Q.depthFar)this.depthNear=Z.depthNear,this.depthFar=Z.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Z=J.cameras[0].viewport,Q=new b8({vertexShader:MH,fragmentShader:zH,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Z.z},depthHeight:{value:Z.w}}});this.mesh=new t(new N5(20,20),Q)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class HW extends h6{constructor(J,Z){super();let Q=this,$=null,W=1,Y=null,X="local-floor",K=1,q=null,H=null,U=null,G=null,V=null,D=null,O=new KW,R=Z.getContextAttributes(),E=null,F=null,_=[],N=[],z=new e,A=null,P=new H5;P.viewport=new C8;let C=new H5;C.viewport=new C8;let S=[P,C],L=new XW,M=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z0){let F0=_[Z0];if(F0===void 0)F0=new YJ,_[Z0]=F0;return F0.getTargetRaySpace()},this.getControllerGrip=function(Z0){let F0=_[Z0];if(F0===void 0)F0=new YJ,_[Z0]=F0;return F0.getGripSpace()},this.getHand=function(Z0){let F0=_[Z0];if(F0===void 0)F0=new YJ,_[Z0]=F0;return F0.getHandSpace()};function j(Z0){let F0=N.indexOf(Z0.inputSource);if(F0===-1)return;let p0=_[F0];if(p0!==void 0)p0.update(Z0.inputSource,Z0.frame,q||Y),p0.dispatchEvent({type:Z0.type,data:Z0.inputSource})}function y(){$.removeEventListener("select",j),$.removeEventListener("selectstart",j),$.removeEventListener("selectend",j),$.removeEventListener("squeeze",j),$.removeEventListener("squeezestart",j),$.removeEventListener("squeezeend",j),$.removeEventListener("end",y),$.removeEventListener("inputsourceschange",h);for(let Z0=0;Z0<_.length;Z0++){let F0=N[Z0];if(F0===null)continue;N[Z0]=null,_[Z0].disconnect(F0)}M=null,T=null,O.reset(),J.setRenderTarget(E),V=null,G=null,U=null,$=null,F=null,t0.stop(),Q.isPresenting=!1,J.setPixelRatio(A),J.setSize(z.width,z.height,!1),Q.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z0){if(W=Z0,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z0){if(X=Z0,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return q||Y},this.setReferenceSpace=function(Z0){q=Z0},this.getBaseLayer=function(){return G!==null?G:V},this.getBinding=function(){return U},this.getFrame=function(){return D},this.getSession=function(){return $},this.setSession=async function(Z0){if($=Z0,$!==null){if(E=J.getRenderTarget(),$.addEventListener("select",j),$.addEventListener("selectstart",j),$.addEventListener("selectend",j),$.addEventListener("squeeze",j),$.addEventListener("squeezestart",j),$.addEventListener("squeezeend",j),$.addEventListener("end",y),$.addEventListener("inputsourceschange",h),R.xrCompatible!==!0)await Z.makeXRCompatible();if(A=J.getPixelRatio(),J.getSize(z),$.renderState.layers===void 0){let F0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:W};V=new XRWebGLLayer($,Z,F0),$.updateRenderState({baseLayer:V}),J.setPixelRatio(1),J.setSize(V.framebufferWidth,V.framebufferHeight,!1),F=new Z5(V.framebufferWidth,V.framebufferHeight,{format:1023,type:1009,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil})}else{let F0=null,p0=null,S0=null;if(R.depth)S0=R.stencil?Z.DEPTH24_STENCIL8:Z.DEPTH_COMPONENT24,F0=R.stencil?1027:1026,p0=R.stencil?1020:1014;let L0={colorFormat:Z.RGBA8,depthFormat:S0,scaleFactor:W};U=new XRWebGLBinding($,Z),G=U.createProjectionLayer(L0),$.updateRenderState({layers:[G]}),J.setPixelRatio(1),J.setSize(G.textureWidth,G.textureHeight,!1),F=new Z5(G.textureWidth,G.textureHeight,{format:1023,type:1009,depthTexture:new hZ(G.textureWidth,G.textureHeight,p0,void 0,void 0,void 0,void 0,void 0,void 0,F0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:G.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(K),q=null,Y=await $.requestReferenceSpace(X),t0.setContext($),t0.start(),Q.isPresenting=!0,Q.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if($!==null)return $.environmentBlendMode},this.getDepthTexture=function(){return O.getDepthTexture()};function h(Z0){for(let F0=0;F0<Z0.removed.length;F0++){let p0=Z0.removed[F0],S0=N.indexOf(p0);if(S0>=0)N[S0]=null,_[S0].disconnect(p0)}for(let F0=0;F0<Z0.added.length;F0++){let p0=Z0.added[F0],S0=N.indexOf(p0);if(S0===-1){for(let c0=0;c0<_.length;c0++)if(c0>=N.length){N.push(p0),S0=c0;break}else if(N[c0]===null){N[c0]=p0,S0=c0;break}if(S0===-1)break}let L0=_[S0];if(L0)L0.connect(p0)}}let s=new k,n=new k;function q0(Z0,F0,p0){s.setFromMatrixPosition(F0.matrixWorld),n.setFromMatrixPosition(p0.matrixWorld);let S0=s.distanceTo(n),L0=F0.projectionMatrix.elements,c0=p0.projectionMatrix.elements,W8=L0[14]/(L0[10]-1),s0=L0[14]/(L0[10]+1),K0=(L0[9]+1)/L0[5],M0=(L0[9]-1)/L0[5],v=(L0[8]-1)/L0[0],k0=(c0[8]+1)/c0[0],E0=W8*v,f0=W8*k0,G0=S0/(-v+k0),r=G0*-v;if(F0.matrixWorld.decompose(Z0.position,Z0.quaternion,Z0.scale),Z0.translateX(r),Z0.translateZ(G0),Z0.matrixWorld.compose(Z0.position,Z0.quaternion,Z0.scale),Z0.matrixWorldInverse.copy(Z0.matrixWorld).invert(),L0[10]===-1)Z0.projectionMatrix.copy(F0.projectionMatrix),Z0.projectionMatrixInverse.copy(F0.projectionMatrixInverse);else{let $0=W8+G0,Q0=s0+G0,w=E0-r,B=f0+(S0-r),b=K0*s0/Q0*$0,i=M0*s0/Q0*$0;Z0.projectionMatrix.makePerspective(w,B,b,i,$0,Q0),Z0.projectionMatrixInverse.copy(Z0.projectionMatrix).invert()}}function l(Z0,F0){if(F0===null)Z0.matrixWorld.copy(Z0.matrix);else Z0.matrixWorld.multiplyMatrices(F0.matrixWorld,Z0.matrix);Z0.matrixWorldInverse.copy(Z0.matrixWorld).invert()}this.updateCamera=function(Z0){if($===null)return;let{near:F0,far:p0}=Z0;if(O.texture!==null){if(O.depthNear>0)F0=O.depthNear;if(O.depthFar>0)p0=O.depthFar}if(L.near=C.near=P.near=F0,L.far=C.far=P.far=p0,M!==L.near||T!==L.far)$.updateRenderState({depthNear:L.near,depthFar:L.far}),M=L.near,T=L.far;P.layers.mask=Z0.layers.mask|2,C.layers.mask=Z0.layers.mask|4,L.layers.mask=P.layers.mask|C.layers.mask;let S0=Z0.parent,L0=L.cameras;l(L,S0);for(let c0=0;c0<L0.length;c0++)l(L0[c0],S0);if(L0.length===2)q0(L,P,C);else L.projectionMatrix.copy(P.projectionMatrix);J0(Z0,L,S0)};function J0(Z0,F0,p0){if(p0===null)Z0.matrix.copy(F0.matrixWorld);else Z0.matrix.copy(p0.matrixWorld),Z0.matrix.invert(),Z0.matrix.multiply(F0.matrixWorld);if(Z0.matrix.decompose(Z0.position,Z0.quaternion,Z0.scale),Z0.updateMatrixWorld(!0),Z0.projectionMatrix.copy(F0.projectionMatrix),Z0.projectionMatrixInverse.copy(F0.projectionMatrixInverse),Z0.isPerspectiveCamera)Z0.fov=t9*2*Math.atan(1/Z0.projectionMatrix.elements[5]),Z0.zoom=1}this.getCamera=function(){return L},this.getFoveation=function(){if(G===null&&V===null)return;return K},this.setFoveation=function(Z0){if(K=Z0,G!==null)G.fixedFoveation=Z0;if(V!==null&&V.fixedFoveation!==void 0)V.fixedFoveation=Z0},this.hasDepthSensing=function(){return O.texture!==null},this.getDepthSensingMesh=function(){return O.getMesh(L)};let _0=null;function b0(Z0,F0){if(H=F0.getViewerPose(q||Y),D=F0,H!==null){let p0=H.views;if(V!==null)J.setRenderTargetFramebuffer(F,V.framebuffer),J.setRenderTarget(F);let S0=!1;if(p0.length!==L.cameras.length)L.cameras.length=0,S0=!0;for(let c0=0;c0<p0.length;c0++){let W8=p0[c0],s0=null;if(V!==null)s0=V.getViewport(W8);else{let M0=U.getViewSubImage(G,W8);if(s0=M0.viewport,c0===0)J.setRenderTargetTextures(F,M0.colorTexture,G.ignoreDepthValues?void 0:M0.depthStencilTexture),J.setRenderTarget(F)}let K0=S[c0];if(K0===void 0)K0=new H5,K0.layers.enable(c0),K0.viewport=new C8,S[c0]=K0;if(K0.matrix.fromArray(W8.transform.matrix),K0.matrix.decompose(K0.position,K0.quaternion,K0.scale),K0.projectionMatrix.fromArray(W8.projectionMatrix),K0.projectionMatrixInverse.copy(K0.projectionMatrix).invert(),K0.viewport.set(s0.x,s0.y,s0.width,s0.height),c0===0)L.matrix.copy(K0.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale);if(S0===!0)L.cameras.push(K0)}let L0=$.enabledFeatures;if(L0&&L0.includes("depth-sensing")){let c0=U.getDepthInformation(p0[0]);if(c0&&c0.isValid&&c0.texture)O.init(J,c0,$.renderState)}}for(let p0=0;p0<_.length;p0++){let S0=N[p0],L0=_[p0];if(S0!==null&&L0!==void 0)L0.update(S0,F0,q||Y)}if(_0)_0(Z0,F0);if(F0.detectedPlanes)Q.dispatchEvent({type:"planesdetected",data:F0});D=null}let t0=new i$;t0.setAnimationLoop(b0),this.setAnimationLoop=function(Z0){_0=Z0},this.dispose=function(){}}}var j6=new c5,BH=new N8;function _H(J,Z){function Q(E,F){if(E.matrixAutoUpdate===!0)E.updateMatrix();F.value.copy(E.matrix)}function $(E,F){if(F.color.getRGB(E.fogColor.value,c$(J)),F.isFog)E.fogNear.value=F.near,E.fogFar.value=F.far;else if(F.isFogExp2)E.fogDensity.value=F.density}function W(E,F,_,N,z){if(F.isMeshBasicMaterial)Y(E,F);else if(F.isMeshLambertMaterial)Y(E,F);else if(F.isMeshToonMaterial)Y(E,F),G(E,F);else if(F.isMeshPhongMaterial)Y(E,F),U(E,F);else if(F.isMeshStandardMaterial){if(Y(E,F),V(E,F),F.isMeshPhysicalMaterial)D(E,F,z)}else if(F.isMeshMatcapMaterial)Y(E,F),O(E,F);else if(F.isMeshDepthMaterial)Y(E,F);else if(F.isMeshDistanceMaterial)Y(E,F),R(E,F);else if(F.isMeshNormalMaterial)Y(E,F);else if(F.isLineBasicMaterial){if(X(E,F),F.isLineDashedMaterial)K(E,F)}else if(F.isPointsMaterial)q(E,F,_,N);else if(F.isSpriteMaterial)H(E,F);else if(F.isShadowMaterial)E.color.value.copy(F.color),E.opacity.value=F.opacity;else if(F.isShaderMaterial)F.uniformsNeedUpdate=!1}function Y(E,F){if(E.opacity.value=F.opacity,F.color)E.diffuse.value.copy(F.color);if(F.emissive)E.emissive.value.copy(F.emissive).multiplyScalar(F.emissiveIntensity);if(F.map)E.map.value=F.map,Q(F.map,E.mapTransform);if(F.alphaMap)E.alphaMap.value=F.alphaMap,Q(F.alphaMap,E.alphaMapTransform);if(F.bumpMap){if(E.bumpMap.value=F.bumpMap,Q(F.bumpMap,E.bumpMapTransform),E.bumpScale.value=F.bumpScale,F.side===1)E.bumpScale.value*=-1}if(F.normalMap){if(E.normalMap.value=F.normalMap,Q(F.normalMap,E.normalMapTransform),E.normalScale.value.copy(F.normalScale),F.side===1)E.normalScale.value.negate()}if(F.displacementMap)E.displacementMap.value=F.displacementMap,Q(F.displacementMap,E.displacementMapTransform),E.displacementScale.value=F.displacementScale,E.displacementBias.value=F.displacementBias;if(F.emissiveMap)E.emissiveMap.value=F.emissiveMap,Q(F.emissiveMap,E.emissiveMapTransform);if(F.specularMap)E.specularMap.value=F.specularMap,Q(F.specularMap,E.specularMapTransform);if(F.alphaTest>0)E.alphaTest.value=F.alphaTest;let _=Z.get(F),N=_.envMap,z=_.envMapRotation;if(N){if(E.envMap.value=N,j6.copy(z),j6.x*=-1,j6.y*=-1,j6.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1)j6.y*=-1,j6.z*=-1;E.envMapRotation.value.setFromMatrix4(BH.makeRotationFromEuler(j6)),E.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,E.reflectivity.value=F.reflectivity,E.ior.value=F.ior,E.refractionRatio.value=F.refractionRatio}if(F.lightMap)E.lightMap.value=F.lightMap,E.lightMapIntensity.value=F.lightMapIntensity,Q(F.lightMap,E.lightMapTransform);if(F.aoMap)E.aoMap.value=F.aoMap,E.aoMapIntensity.value=F.aoMapIntensity,Q(F.aoMap,E.aoMapTransform)}function X(E,F){if(E.diffuse.value.copy(F.color),E.opacity.value=F.opacity,F.map)E.map.value=F.map,Q(F.map,E.mapTransform)}function K(E,F){E.dashSize.value=F.dashSize,E.totalSize.value=F.dashSize+F.gapSize,E.scale.value=F.scale}function q(E,F,_,N){if(E.diffuse.value.copy(F.color),E.opacity.value=F.opacity,E.size.value=F.size*_,E.scale.value=N*0.5,F.map)E.map.value=F.map,Q(F.map,E.uvTransform);if(F.alphaMap)E.alphaMap.value=F.alphaMap,Q(F.alphaMap,E.alphaMapTransform);if(F.alphaTest>0)E.alphaTest.value=F.alphaTest}function H(E,F){if(E.diffuse.value.copy(F.color),E.opacity.value=F.opacity,E.rotation.value=F.rotation,F.map)E.map.value=F.map,Q(F.map,E.mapTransform);if(F.alphaMap)E.alphaMap.value=F.alphaMap,Q(F.alphaMap,E.alphaMapTransform);if(F.alphaTest>0)E.alphaTest.value=F.alphaTest}function U(E,F){E.specular.value.copy(F.specular),E.shininess.value=Math.max(F.shininess,0.0001)}function G(E,F){if(F.gradientMap)E.gradientMap.value=F.gradientMap}function V(E,F){if(E.metalness.value=F.metalness,F.metalnessMap)E.metalnessMap.value=F.metalnessMap,Q(F.metalnessMap,E.metalnessMapTransform);if(E.roughness.value=F.roughness,F.roughnessMap)E.roughnessMap.value=F.roughnessMap,Q(F.roughnessMap,E.roughnessMapTransform);if(F.envMap)E.envMapIntensity.value=F.envMapIntensity}function D(E,F,_){if(E.ior.value=F.ior,F.sheen>0){if(E.sheenColor.value.copy(F.sheenColor).multiplyScalar(F.sheen),E.sheenRoughness.value=F.sheenRoughness,F.sheenColorMap)E.sheenColorMap.value=F.sheenColorMap,Q(F.sheenColorMap,E.sheenColorMapTransform);if(F.sheenRoughnessMap)E.sheenRoughnessMap.value=F.sheenRoughnessMap,Q(F.sheenRoughnessMap,E.sheenRoughnessMapTransform)}if(F.clearcoat>0){if(E.clearcoat.value=F.clearcoat,E.clearcoatRoughness.value=F.clearcoatRoughness,F.clearcoatMap)E.clearcoatMap.value=F.clearcoatMap,Q(F.clearcoatMap,E.clearcoatMapTransform);if(F.clearcoatRoughnessMap)E.clearcoatRoughnessMap.value=F.clearcoatRoughnessMap,Q(F.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform);if(F.clearcoatNormalMap){if(E.clearcoatNormalMap.value=F.clearcoatNormalMap,Q(F.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(F.clearcoatNormalScale),F.side===1)E.clearcoatNormalScale.value.negate()}}if(F.dispersion>0)E.dispersion.value=F.dispersion;if(F.iridescence>0){if(E.iridescence.value=F.iridescence,E.iridescenceIOR.value=F.iridescenceIOR,E.iridescenceThicknessMinimum.value=F.iridescenceThicknessRange[0],E.iridescenceThicknessMaximum.value=F.iridescenceThicknessRange[1],F.iridescenceMap)E.iridescenceMap.value=F.iridescenceMap,Q(F.iridescenceMap,E.iridescenceMapTransform);if(F.iridescenceThicknessMap)E.iridescenceThicknessMap.value=F.iridescenceThicknessMap,Q(F.iridescenceThicknessMap,E.iridescenceThicknessMapTransform)}if(F.transmission>0){if(E.transmission.value=F.transmission,E.transmissionSamplerMap.value=_.texture,E.transmissionSamplerSize.value.set(_.width,_.height),F.transmissionMap)E.transmissionMap.value=F.transmissionMap,Q(F.transmissionMap,E.transmissionMapTransform);if(E.thickness.value=F.thickness,F.thicknessMap)E.thicknessMap.value=F.thicknessMap,Q(F.thicknessMap,E.thicknessMapTransform);E.attenuationDistance.value=F.attenuationDistance,E.attenuationColor.value.copy(F.attenuationColor)}if(F.anisotropy>0){if(E.anisotropyVector.value.set(F.anisotropy*Math.cos(F.anisotropyRotation),F.anisotropy*Math.sin(F.anisotropyRotation)),F.anisotropyMap)E.anisotropyMap.value=F.anisotropyMap,Q(F.anisotropyMap,E.anisotropyMapTransform)}if(E.specularIntensity.value=F.specularIntensity,E.specularColor.value.copy(F.specularColor),F.specularColorMap)E.specularColorMap.value=F.specularColorMap,Q(F.specularColorMap,E.specularColorMapTransform);if(F.specularIntensityMap)E.specularIntensityMap.value=F.specularIntensityMap,Q(F.specularIntensityMap,E.specularIntensityMapTransform)}function O(E,F){if(F.matcap)E.matcap.value=F.matcap}function R(E,F){let _=Z.get(F).light;E.referencePosition.value.setFromMatrixPosition(_.matrixWorld),E.nearDistance.value=_.shadow.camera.near,E.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:W}}function LH(J,Z,Q,$){let W={},Y={},X=[],K=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function q(_,N){let z=N.program;$.uniformBlockBinding(_,z)}function H(_,N){let z=W[_.id];if(z===void 0)O(_),z=U(_),W[_.id]=z,_.addEventListener("dispose",E);let A=N.program;$.updateUBOMapping(_,A);let P=Z.render.frame;if(Y[_.id]!==P)V(_),Y[_.id]=P}function U(_){let N=G();_.__bindingPointIndex=N;let z=J.createBuffer(),A=_.__size,P=_.usage;return J.bindBuffer(J.UNIFORM_BUFFER,z),J.bufferData(J.UNIFORM_BUFFER,A,P),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,N,z),z}function G(){for(let _=0;_<K;_++)if(X.indexOf(_)===-1)return X.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function V(_){let N=W[_.id],z=_.uniforms,A=_.__cache;J.bindBuffer(J.UNIFORM_BUFFER,N);for(let P=0,C=z.length;P<C;P++){let S=Array.isArray(z[P])?z[P]:[z[P]];for(let L=0,M=S.length;L<M;L++){let T=S[L];if(D(T,P,L,A)===!0){let j=T.__offset,y=Array.isArray(T.value)?T.value:[T.value],h=0;for(let s=0;s<y.length;s++){let n=y[s],q0=R(n);if(typeof n==="number"||typeof n==="boolean")T.__data[0]=n,J.bufferSubData(J.UNIFORM_BUFFER,j+h,T.__data);else if(n.isMatrix3)T.__data[0]=n.elements[0],T.__data[1]=n.elements[1],T.__data[2]=n.elements[2],T.__data[3]=0,T.__data[4]=n.elements[3],T.__data[5]=n.elements[4],T.__data[6]=n.elements[5],T.__data[7]=0,T.__data[8]=n.elements[6],T.__data[9]=n.elements[7],T.__data[10]=n.elements[8],T.__data[11]=0;else n.toArray(T.__data,h),h+=q0.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,j,T.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function D(_,N,z,A){let P=_.value,C=N+"_"+z;if(A[C]===void 0){if(typeof P==="number"||typeof P==="boolean")A[C]=P;else A[C]=P.clone();return!0}else{let S=A[C];if(typeof P==="number"||typeof P==="boolean"){if(S!==P)return A[C]=P,!0}else if(S.equals(P)===!1)return S.copy(P),!0}return!1}function O(_){let N=_.uniforms,z=0,A=16;for(let C=0,S=N.length;C<S;C++){let L=Array.isArray(N[C])?N[C]:[N[C]];for(let M=0,T=L.length;M<T;M++){let j=L[M],y=Array.isArray(j.value)?j.value:[j.value];for(let h=0,s=y.length;h<s;h++){let n=y[h],q0=R(n),l=z%A,J0=l%q0.boundary,_0=l+J0;if(z+=J0,_0!==0&&A-_0<q0.storage)z+=A-_0;j.__data=new Float32Array(q0.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=z,z+=q0.storage}}}let P=z%A;if(P>0)z+=A-P;return _.__size=z,_.__cache={},this}function R(_){let N={boundary:0,storage:0};if(typeof _==="number"||typeof _==="boolean")N.boundary=4,N.storage=4;else if(_.isVector2)N.boundary=8,N.storage=8;else if(_.isVector3||_.isColor)N.boundary=16,N.storage=12;else if(_.isVector4)N.boundary=16,N.storage=16;else if(_.isMatrix3)N.boundary=48,N.storage=48;else if(_.isMatrix4)N.boundary=64,N.storage=64;else if(_.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_);return N}function E(_){let N=_.target;N.removeEventListener("dispose",E);let z=X.indexOf(N.__bindingPointIndex);X.splice(z,1),J.deleteBuffer(W[N.id]),delete W[N.id],delete Y[N.id]}function F(){for(let _ in W)J.deleteBuffer(W[_]);X=[],W={},Y={}}return{bind:q,update:H,dispose:F}}class bZ{constructor(J={}){let{canvas:Z=k4(),context:Q=null,depth:$=!0,stencil:W=!1,alpha:Y=!1,antialias:X=!1,premultipliedAlpha:K=!0,preserveDrawingBuffer:q=!1,powerPreference:H="default",failIfMajorPerformanceCaveat:U=!1,reverseDepthBuffer:G=!1}=J;this.isWebGLRenderer=!0;let V;if(Q!==null){if(typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");V=Q.getContextAttributes().alpha}else V=Y;let D=new Uint32Array(4),O=new Int32Array(4),R=null,E=null,F=[],_=[];this.domElement=Z,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let N=this,z=!1,A=0,P=0,C=null,S=-1,L=null,M=new C8,T=new C8,j=null,y=new H0(0),h=0,s=Z.width,n=Z.height,q0=1,l=null,J0=null,_0=new C8(0,0,s,n),b0=new C8(0,0,s,n),t0=!1,Z0=new MJ,F0=!1,p0=!1,S0=new N8,L0=new N8,c0=new k,W8=new C8,s0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K0=!1;function M0(){return C===null?q0:1}let v=Q;function k0(I,g){return Z.getContext(I,g)}try{let I={alpha:!0,depth:$,stencil:W,antialias:X,premultipliedAlpha:K,preserveDrawingBuffer:q,powerPreference:H,failIfMajorPerformanceCaveat:U};if("setAttribute"in Z)Z.setAttribute("data-engine","three.js r170");if(Z.addEventListener("webglcontextlost",W0,!1),Z.addEventListener("webglcontextrestored",Y0,!1),Z.addEventListener("webglcontextcreationerror",A0,!1),v===null){if(v=k0("webgl2",I),v===null)if(k0("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let E0,f0,G0,r,$0,Q0,w,B,b,i,a,o,x0,B0,T0,e0,O0,v0,q8,a0,y0,J8,Y8,k8;function p(){if(E0=new pX(v),E0.init(),J8=new OH(v,E0),f0=new jX(v,E0,J,J8),G0=new DH(v,E0),f0.reverseDepthBuffer&&G)G0.buffers.depth.setReversed(!0);r=new mX(v),$0=new ZH,Q0=new NH(v,E0,G0,$0,f0,J8,r),w=new fX(N),B=new bX(N),b=new o4(v),Y8=new SX(v,b),i=new gX(v,b,r,Y8),a=new dX(v,i,b,r),q8=new lX(v,f0,Q0),e0=new yX($0),o=new JH(N,w,B,E0,f0,Y8,e0),x0=new _H(N,$0),B0=new $H,T0=new qH(E0),v0=new TX(N,w,B,G0,a,V,K),O0=new GH(N,a,f0),k8=new LH(v,r,f0,G0),a0=new vX(v,E0,r),y0=new uX(v,E0,r),r.programs=o.programs,N.capabilities=f0,N.extensions=E0,N.properties=$0,N.renderLists=B0,N.shadowMap=O0,N.state=G0,N.info=r}p();let N0=new HW(N,v);this.xr=N0,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let I=E0.get("WEBGL_lose_context");if(I)I.loseContext()},this.forceContextRestore=function(){let I=E0.get("WEBGL_lose_context");if(I)I.restoreContext()},this.getPixelRatio=function(){return q0},this.setPixelRatio=function(I){if(I===void 0)return;q0=I,this.setSize(s,n,!1)},this.getSize=function(I){return I.set(s,n)},this.setSize=function(I,g,d=!0){if(N0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(s=I,n=g,Z.width=Math.floor(I*q0),Z.height=Math.floor(g*q0),d===!0)Z.style.width=I+"px",Z.style.height=g+"px";this.setViewport(0,0,I,g)},this.getDrawingBufferSize=function(I){return I.set(s*q0,n*q0).floor()},this.setDrawingBufferSize=function(I,g,d){s=I,n=g,q0=d,Z.width=Math.floor(I*d),Z.height=Math.floor(g*d),this.setViewport(0,0,I,g)},this.getCurrentViewport=function(I){return I.copy(M)},this.getViewport=function(I){return I.copy(_0)},this.setViewport=function(I,g,d,c){if(I.isVector4)_0.set(I.x,I.y,I.z,I.w);else _0.set(I,g,d,c);G0.viewport(M.copy(_0).multiplyScalar(q0).round())},this.getScissor=function(I){return I.copy(b0)},this.setScissor=function(I,g,d,c){if(I.isVector4)b0.set(I.x,I.y,I.z,I.w);else b0.set(I,g,d,c);G0.scissor(T.copy(b0).multiplyScalar(q0).round())},this.getScissorTest=function(){return t0},this.setScissorTest=function(I){G0.setScissorTest(t0=I)},this.setOpaqueSort=function(I){l=I},this.setTransparentSort=function(I){J0=I},this.getClearColor=function(I){return I.copy(v0.getClearColor())},this.setClearColor=function(){v0.setClearColor.apply(v0,arguments)},this.getClearAlpha=function(){return v0.getClearAlpha()},this.setClearAlpha=function(){v0.setClearAlpha.apply(v0,arguments)},this.clear=function(I=!0,g=!0,d=!0){let c=0;if(I){let u=!1;if(C!==null){let z0=C.texture.format;u=z0===1033||z0===1031||z0===1029}if(u){let z0=C.texture.type,w0=z0===1009||z0===1014||z0===1012||z0===1020||z0===1017||z0===1018,g0=v0.getClearColor(),u0=v0.getClearAlpha(),Q8=g0.r,X8=g0.g,m0=g0.b;if(w0)D[0]=Q8,D[1]=X8,D[2]=m0,D[3]=u0,v.clearBufferuiv(v.COLOR,0,D);else O[0]=Q8,O[1]=X8,O[2]=m0,O[3]=u0,v.clearBufferiv(v.COLOR,0,O)}else c|=v.COLOR_BUFFER_BIT}if(g)c|=v.DEPTH_BUFFER_BIT;if(d)c|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);v.clear(c)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Z.removeEventListener("webglcontextlost",W0,!1),Z.removeEventListener("webglcontextrestored",Y0,!1),Z.removeEventListener("webglcontextcreationerror",A0,!1),B0.dispose(),T0.dispose(),$0.dispose(),w.dispose(),B.dispose(),a.dispose(),Y8.dispose(),k8.dispose(),o.dispose(),N0.dispose(),N0.removeEventListener("sessionstart",x),N0.removeEventListener("sessionend",m),X0.stop()};function W0(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Y0(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let I=r.autoReset,g=O0.enabled,d=O0.autoUpdate,c=O0.needsUpdate,u=O0.type;p(),r.autoReset=I,O0.enabled=g,O0.autoUpdate=d,O0.needsUpdate=c,O0.type=u}function A0(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function I0(I){let g=I.target;g.removeEventListener("dispose",I0),$8(g)}function $8(I){f8(I),$0.remove(I)}function f8(I){let g=$0.get(I).programs;if(g!==void 0){if(g.forEach(function(d){o.releaseProgram(d)}),I.isShaderMaterial)o.releaseShaderCache(I)}}this.renderBufferDirect=function(I,g,d,c,u,z0){if(g===null)g=s0;let w0=u.isMesh&&u.matrixWorld.determinant()<0,g0=g5(I,g,d,c,u);G0.setMaterial(c,w0);let u0=d.index,Q8=1;if(c.wireframe===!0){if(u0=i.getWireframeAttribute(d),u0===void 0)return;Q8=2}let X8=d.drawRange,m0=d.attributes.position,E8=X8.start*Q8,w8=(X8.start+X8.count)*Q8;if(z0!==null)E8=Math.max(E8,z0.start*Q8),w8=Math.min(w8,(z0.start+z0.count)*Q8);if(u0!==null)E8=Math.max(E8,0),w8=Math.min(w8,u0.count);else if(m0!==void 0&&m0!==null)E8=Math.max(E8,0),w8=Math.min(w8,m0.count);let v8=w8-E8;if(v8<0||v8===1/0)return;Y8.setup(u,c,g0,d,u0);let q5,O8=a0;if(u0!==null)q5=b.get(u0),O8=y0,O8.setIndex(q5);if(u.isMesh)if(c.wireframe===!0)G0.setLineWidth(c.wireframeLinewidth*M0()),O8.setMode(v.LINES);else O8.setMode(v.TRIANGLES);else if(u.isLine){let d0=c.linewidth;if(d0===void 0)d0=1;if(G0.setLineWidth(d0*M0()),u.isLineSegments)O8.setMode(v.LINES);else if(u.isLineLoop)O8.setMode(v.LINE_LOOP);else O8.setMode(v.LINE_STRIP)}else if(u.isPoints)O8.setMode(v.POINTS);else if(u.isSprite)O8.setMode(v.TRIANGLES);if(u.isBatchedMesh)if(u._multiDrawInstances!==null)O8.renderMultiDrawInstances(u._multiDrawStarts,u._multiDrawCounts,u._multiDrawCount,u._multiDrawInstances);else if(!E0.get("WEBGL_multi_draw")){let{_multiDrawStarts:d0,_multiDrawCounts:i5,_multiDrawCount:R8}=u,T5=u0?b.get(u0).bytesPerElement:1,r6=$0.get(c).currentProgram.getUniforms();for(let F5=0;F5<R8;F5++)r6.setValue(v,"_gl_DrawID",F5),O8.render(d0[F5]/T5,i5[F5])}else O8.renderMultiDraw(u._multiDrawStarts,u._multiDrawCounts,u._multiDrawCount);else if(u.isInstancedMesh)O8.renderInstances(E8,v8,u.count);else if(d.isInstancedBufferGeometry){let d0=d._maxInstanceCount!==void 0?d._maxInstanceCount:1/0,i5=Math.min(d.instanceCount,d0);O8.renderInstances(E8,v8,i5)}else O8.render(E8,v8)};function d8(I,g,d){if(I.transparent===!0&&I.side===2&&I.forceSinglePass===!1)I.side=1,I.needsUpdate=!0,S8(I,g,d),I.side=0,I.needsUpdate=!0,S8(I,g,d),I.side=2;else S8(I,g,d)}this.compile=function(I,g,d=null){if(d===null)d=I;if(E=T0.get(d),E.init(g),_.push(E),d.traverseVisible(function(u){if(u.isLight&&u.layers.test(g.layers)){if(E.pushLight(u),u.castShadow)E.pushShadow(u)}}),I!==d)I.traverseVisible(function(u){if(u.isLight&&u.layers.test(g.layers)){if(E.pushLight(u),u.castShadow)E.pushShadow(u)}});E.setupLights();let c=new Set;return I.traverse(function(u){if(!(u.isMesh||u.isPoints||u.isLine||u.isSprite))return;let z0=u.material;if(z0)if(Array.isArray(z0))for(let w0=0;w0<z0.length;w0++){let g0=z0[w0];d8(g0,d,u),c.add(g0)}else d8(z0,d,u),c.add(z0)}),_.pop(),E=null,c},this.compileAsync=function(I,g,d=null){let c=this.compile(I,g,d);return new Promise((u)=>{function z0(){if(c.forEach(function(w0){if($0.get(w0).currentProgram.isReady())c.delete(w0)}),c.size===0){u(I);return}setTimeout(z0,10)}if(E0.get("KHR_parallel_shader_compile")!==null)z0();else setTimeout(z0,10)})};let D8=null;function f(I){if(D8)D8(I)}function x(){X0.stop()}function m(){X0.start()}let X0=new i$;if(X0.setAnimationLoop(f),typeof self<"u")X0.setContext(self);this.setAnimationLoop=function(I){D8=I,N0.setAnimationLoop(I),I===null?X0.stop():X0.start()},N0.addEventListener("sessionstart",x),N0.addEventListener("sessionend",m),this.render=function(I,g){if(g!==void 0&&g.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(I.matrixWorldAutoUpdate===!0)I.updateMatrixWorld();if(g.parent===null&&g.matrixWorldAutoUpdate===!0)g.updateMatrixWorld();if(N0.enabled===!0&&N0.isPresenting===!0){if(N0.cameraAutoUpdate===!0)N0.updateCamera(g);g=N0.getCamera()}if(I.isScene===!0)I.onBeforeRender(N,I,g,C);if(E=T0.get(I,_.length),E.init(g),_.push(E),L0.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),Z0.setFromProjectionMatrix(L0),p0=this.localClippingEnabled,F0=e0.init(this.clippingPlanes,p0),R=B0.get(I,F.length),R.init(),F.push(R),N0.enabled===!0&&N0.isPresenting===!0){let z0=N.xr.getDepthSensingMesh();if(z0!==null)V0(z0,g,-1/0,N.sortObjects)}if(V0(I,g,0,N.sortObjects),R.finish(),N.sortObjects===!0)R.sort(l,J0);if(K0=N0.enabled===!1||N0.isPresenting===!1||N0.hasDepthSensing()===!1,K0)v0.addToRenderList(R,I);if(this.info.render.frame++,F0===!0)e0.beginShadows();let d=E.state.shadowsArray;if(O0.render(d,I,g),F0===!0)e0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:c,transmissive:u}=R;if(E.setupLights(),g.isArrayCamera){let z0=g.cameras;if(u.length>0)for(let w0=0,g0=z0.length;w0<g0;w0++){let u0=z0[w0];l0(c,u,I,u0)}if(K0)v0.render(I);for(let w0=0,g0=z0.length;w0<g0;w0++){let u0=z0[w0];R0(R,I,u0,u0.viewport)}}else{if(u.length>0)l0(c,u,I,g);if(K0)v0.render(I);R0(R,I,g)}if(C!==null)Q0.updateMultisampleRenderTarget(C),Q0.updateRenderTargetMipmap(C);if(I.isScene===!0)I.onAfterRender(N,I,g);if(Y8.resetDefaultState(),S=-1,L=null,_.pop(),_.length>0){if(E=_[_.length-1],F0===!0)e0.setGlobalState(N.clippingPlanes,E.state.camera)}else E=null;if(F.pop(),F.length>0)R=F[F.length-1];else R=null};function V0(I,g,d,c){if(I.visible===!1)return;if(I.layers.test(g.layers)){if(I.isGroup)d=I.renderOrder;else if(I.isLOD){if(I.autoUpdate===!0)I.update(g)}else if(I.isLight){if(E.pushLight(I),I.castShadow)E.pushShadow(I)}else if(I.isSprite){if(!I.frustumCulled||Z0.intersectsSprite(I)){if(c)W8.setFromMatrixPosition(I.matrixWorld).applyMatrix4(L0);let w0=a.update(I),g0=I.material;if(g0.visible)R.push(I,w0,g0,d,W8.z,null)}}else if(I.isMesh||I.isLine||I.isPoints){if(!I.frustumCulled||Z0.intersectsObject(I)){let w0=a.update(I),g0=I.material;if(c){if(I.boundingSphere!==void 0){if(I.boundingSphere===null)I.computeBoundingSphere();W8.copy(I.boundingSphere.center)}else{if(w0.boundingSphere===null)w0.computeBoundingSphere();W8.copy(w0.boundingSphere.center)}W8.applyMatrix4(I.matrixWorld).applyMatrix4(L0)}if(Array.isArray(g0)){let u0=w0.groups;for(let Q8=0,X8=u0.length;Q8<X8;Q8++){let m0=u0[Q8],E8=g0[m0.materialIndex];if(E8&&E8.visible)R.push(I,w0,E8,d,W8.z,m0)}}else if(g0.visible)R.push(I,w0,g0,d,W8.z,null)}}}let z0=I.children;for(let w0=0,g0=z0.length;w0<g0;w0++)V0(z0[w0],g,d,c)}function R0(I,g,d,c){let{opaque:u,transmissive:z0,transparent:w0}=I;if(E.setupLightsView(d),F0===!0)e0.setGlobalState(N.clippingPlanes,d);if(c)G0.viewport(M.copy(c));if(u.length>0)n0(u,g,d);if(z0.length>0)n0(z0,g,d);if(w0.length>0)n0(w0,g,d);G0.buffers.depth.setTest(!0),G0.buffers.depth.setMask(!0),G0.buffers.color.setMask(!0),G0.setPolygonOffset(!1)}function l0(I,g,d,c){if((d.isScene===!0?d.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[c.id]===void 0)E.state.transmissionRenderTarget[c.id]=new Z5(1,1,{generateMipmaps:!0,type:E0.has("EXT_color_buffer_half_float")||E0.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:G8.workingColorSpace});let z0=E.state.transmissionRenderTarget[c.id],w0=c.viewport||M;z0.setSize(w0.z,w0.w);let g0=N.getRenderTarget();if(N.setRenderTarget(z0),N.getClearColor(y),h=N.getClearAlpha(),h<1)N.setClearColor(16777215,0.5);if(N.clear(),K0)v0.render(d);let u0=N.toneMapping;N.toneMapping=0;let Q8=c.viewport;if(c.viewport!==void 0)c.viewport=void 0;if(E.setupLightsView(c),F0===!0)e0.setGlobalState(N.clippingPlanes,c);if(n0(I,d,c),Q0.updateMultisampleRenderTarget(z0),Q0.updateRenderTargetMipmap(z0),E0.has("WEBGL_multisampled_render_to_texture")===!1){let X8=!1;for(let m0=0,E8=g.length;m0<E8;m0++){let w8=g[m0],v8=w8.object,q5=w8.geometry,O8=w8.material,d0=w8.group;if(O8.side===2&&v8.layers.test(c.layers)){let i5=O8.side;O8.side=1,O8.needsUpdate=!0,V8(v8,d,c,q5,O8,d0),O8.side=i5,O8.needsUpdate=!0,X8=!0}}if(X8===!0)Q0.updateMultisampleRenderTarget(z0),Q0.updateRenderTargetMipmap(z0)}if(N.setRenderTarget(g0),N.setClearColor(y,h),Q8!==void 0)c.viewport=Q8;N.toneMapping=u0}function n0(I,g,d){let c=g.isScene===!0?g.overrideMaterial:null;for(let u=0,z0=I.length;u<z0;u++){let w0=I[u],g0=w0.object,u0=w0.geometry,Q8=c===null?w0.material:c,X8=w0.group;if(g0.layers.test(d.layers))V8(g0,g,d,u0,Q8,X8)}}function V8(I,g,d,c,u,z0){if(I.onBeforeRender(N,g,d,c,u,z0),I.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),u.onBeforeRender(N,g,d,c,I,z0),u.transparent===!0&&u.side===2&&u.forceSinglePass===!1)u.side=1,u.needsUpdate=!0,N.renderBufferDirect(d,g,c,u,I,z0),u.side=0,u.needsUpdate=!0,N.renderBufferDirect(d,g,c,u,I,z0),u.side=2;else N.renderBufferDirect(d,g,c,u,I,z0);I.onAfterRender(N,g,d,c,u,z0)}function S8(I,g,d){if(g.isScene!==!0)g=s0;let c=$0.get(I),u=E.state.lights,z0=E.state.shadowsArray,w0=u.state.version,g0=o.getParameters(I,u.state,z0,g,d),u0=o.getProgramCacheKey(g0),Q8=c.programs;if(c.environment=I.isMeshStandardMaterial?g.environment:null,c.fog=g.fog,c.envMap=(I.isMeshStandardMaterial?B:w).get(I.envMap||c.environment),c.envMapRotation=c.environment!==null&&I.envMap===null?g.environmentRotation:I.envMapRotation,Q8===void 0)I.addEventListener("dispose",I0),Q8=new Map,c.programs=Q8;let X8=Q8.get(u0);if(X8!==void 0){if(c.currentProgram===X8&&c.lightsStateVersion===w0)return A7(I,g0),X8}else g0.uniforms=o.getUniforms(I),I.onBeforeCompile(g0,N),X8=o.acquireProgram(g0,u0),Q8.set(u0,X8),c.uniforms=g0.uniforms;let m0=c.uniforms;if(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)m0.clippingPlanes=e0.uniform;if(A7(I,g0),c.needsLights=Y5(I),c.lightsStateVersion=w0,c.needsLights)m0.ambientLightColor.value=u.state.ambient,m0.lightProbe.value=u.state.probe,m0.directionalLights.value=u.state.directional,m0.directionalLightShadows.value=u.state.directionalShadow,m0.spotLights.value=u.state.spot,m0.spotLightShadows.value=u.state.spotShadow,m0.rectAreaLights.value=u.state.rectArea,m0.ltc_1.value=u.state.rectAreaLTC1,m0.ltc_2.value=u.state.rectAreaLTC2,m0.pointLights.value=u.state.point,m0.pointLightShadows.value=u.state.pointShadow,m0.hemisphereLights.value=u.state.hemi,m0.directionalShadowMap.value=u.state.directionalShadowMap,m0.directionalShadowMatrix.value=u.state.directionalShadowMatrix,m0.spotShadowMap.value=u.state.spotShadowMap,m0.spotLightMatrix.value=u.state.spotLightMatrix,m0.spotLightMap.value=u.state.spotLightMap,m0.pointShadowMap.value=u.state.pointShadowMap,m0.pointShadowMatrix.value=u.state.pointShadowMatrix;return c.currentProgram=X8,c.uniformsList=null,X8}function K6(I){if(I.uniformsList===null){let g=I.currentProgram.getUniforms();I.uniformsList=o9.seqWithValue(g.seq,I.uniforms)}return I.uniformsList}function A7(I,g){let d=$0.get(I);d.outputColorSpace=g.outputColorSpace,d.batching=g.batching,d.batchingColor=g.batchingColor,d.instancing=g.instancing,d.instancingColor=g.instancingColor,d.instancingMorph=g.instancingMorph,d.skinning=g.skinning,d.morphTargets=g.morphTargets,d.morphNormals=g.morphNormals,d.morphColors=g.morphColors,d.morphTargetsCount=g.morphTargetsCount,d.numClippingPlanes=g.numClippingPlanes,d.numIntersection=g.numClipIntersection,d.vertexAlphas=g.vertexAlphas,d.vertexTangents=g.vertexTangents,d.toneMapping=g.toneMapping}function g5(I,g,d,c,u){if(g.isScene!==!0)g=s0;Q0.resetTextureUnits();let z0=g.fog,w0=c.isMeshStandardMaterial?g.environment:null,g0=C===null?N.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:"srgb-linear",u0=(c.isMeshStandardMaterial?B:w).get(c.envMap||w0),Q8=c.vertexColors===!0&&!!d.attributes.color&&d.attributes.color.itemSize===4,X8=!!d.attributes.tangent&&(!!c.normalMap||c.anisotropy>0),m0=!!d.morphAttributes.position,E8=!!d.morphAttributes.normal,w8=!!d.morphAttributes.color,v8=0;if(c.toneMapped){if(C===null||C.isXRRenderTarget===!0)v8=N.toneMapping}let q5=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,O8=q5!==void 0?q5.length:0,d0=$0.get(c),i5=E.state.lights;if(F0===!0){if(p0===!0||I!==L){let L5=I===L&&c.id===S;e0.setState(c,I,L5)}}let R8=!1;if(c.version===d0.__version){if(d0.needsLights&&d0.lightsStateVersion!==i5.state.version)R8=!0;else if(d0.outputColorSpace!==g0)R8=!0;else if(u.isBatchedMesh&&d0.batching===!1)R8=!0;else if(!u.isBatchedMesh&&d0.batching===!0)R8=!0;else if(u.isBatchedMesh&&d0.batchingColor===!0&&u.colorTexture===null)R8=!0;else if(u.isBatchedMesh&&d0.batchingColor===!1&&u.colorTexture!==null)R8=!0;else if(u.isInstancedMesh&&d0.instancing===!1)R8=!0;else if(!u.isInstancedMesh&&d0.instancing===!0)R8=!0;else if(u.isSkinnedMesh&&d0.skinning===!1)R8=!0;else if(!u.isSkinnedMesh&&d0.skinning===!0)R8=!0;else if(u.isInstancedMesh&&d0.instancingColor===!0&&u.instanceColor===null)R8=!0;else if(u.isInstancedMesh&&d0.instancingColor===!1&&u.instanceColor!==null)R8=!0;else if(u.isInstancedMesh&&d0.instancingMorph===!0&&u.morphTexture===null)R8=!0;else if(u.isInstancedMesh&&d0.instancingMorph===!1&&u.morphTexture!==null)R8=!0;else if(d0.envMap!==u0)R8=!0;else if(c.fog===!0&&d0.fog!==z0)R8=!0;else if(d0.numClippingPlanes!==void 0&&(d0.numClippingPlanes!==e0.numPlanes||d0.numIntersection!==e0.numIntersection))R8=!0;else if(d0.vertexAlphas!==Q8)R8=!0;else if(d0.vertexTangents!==X8)R8=!0;else if(d0.morphTargets!==m0)R8=!0;else if(d0.morphNormals!==E8)R8=!0;else if(d0.morphColors!==w8)R8=!0;else if(d0.toneMapping!==v8)R8=!0;else if(d0.morphTargetsCount!==O8)R8=!0}else R8=!0,d0.__version=c.version;let T5=d0.currentProgram;if(R8===!0)T5=S8(c,g,u);let r6=!1,F5=!1,v9=!1,j8=T5.getUniforms(),u5=d0.uniforms;if(G0.useProgram(T5.program))r6=!0,F5=!0,v9=!0;if(c.id!==S)S=c.id,F5=!0;if(r6||L!==I){if(G0.buffers.depth.getReversed())S0.copy(I.projectionMatrix),T4(S0),S4(S0),j8.setValue(v,"projectionMatrix",S0);else j8.setValue(v,"projectionMatrix",I.projectionMatrix);j8.setValue(v,"viewMatrix",I.matrixWorldInverse);let H6=j8.map.cameraPosition;if(H6!==void 0)H6.setValue(v,c0.setFromMatrixPosition(I.matrixWorld));if(f0.logarithmicDepthBuffer)j8.setValue(v,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2));if(c.isMeshPhongMaterial||c.isMeshToonMaterial||c.isMeshLambertMaterial||c.isMeshBasicMaterial||c.isMeshStandardMaterial||c.isShaderMaterial)j8.setValue(v,"isOrthographic",I.isOrthographicCamera===!0);if(L!==I)L=I,F5=!0,v9=!0}if(u.isSkinnedMesh){j8.setOptional(v,u,"bindMatrix"),j8.setOptional(v,u,"bindMatrixInverse");let L5=u.skeleton;if(L5){if(L5.boneTexture===null)L5.computeBoneTexture();j8.setValue(v,"boneTexture",L5.boneTexture,Q0)}}if(u.isBatchedMesh){if(j8.setOptional(v,u,"batchingTexture"),j8.setValue(v,"batchingTexture",u._matricesTexture,Q0),j8.setOptional(v,u,"batchingIdTexture"),j8.setValue(v,"batchingIdTexture",u._indirectTexture,Q0),j8.setOptional(v,u,"batchingColorTexture"),u._colorsTexture!==null)j8.setValue(v,"batchingColorTexture",u._colorsTexture,Q0)}let j9=d.morphAttributes;if(j9.position!==void 0||j9.normal!==void 0||j9.color!==void 0)q8.update(u,d,T5);if(F5||d0.receiveShadow!==u.receiveShadow)d0.receiveShadow=u.receiveShadow,j8.setValue(v,"receiveShadow",u.receiveShadow);if(c.isMeshGouraudMaterial&&c.envMap!==null)u5.envMap.value=u0,u5.flipEnvMap.value=u0.isCubeTexture&&u0.isRenderTargetTexture===!1?-1:1;if(c.isMeshStandardMaterial&&c.envMap===null&&g.environment!==null)u5.envMapIntensity.value=g.environmentIntensity;if(F5){if(j8.setValue(v,"toneMappingExposure",N.toneMappingExposure),d0.needsLights)i8(u5,v9);if(z0&&c.fog===!0)x0.refreshFogUniforms(u5,z0);x0.refreshMaterialUniforms(u5,c,q0,n,E.state.transmissionRenderTarget[I.id]),o9.upload(v,K6(d0),u5,Q0)}if(c.isShaderMaterial&&c.uniformsNeedUpdate===!0)o9.upload(v,K6(d0),u5,Q0),c.uniformsNeedUpdate=!1;if(c.isSpriteMaterial)j8.setValue(v,"center",u.center);if(j8.setValue(v,"modelViewMatrix",u.modelViewMatrix),j8.setValue(v,"normalMatrix",u.normalMatrix),j8.setValue(v,"modelMatrix",u.matrixWorld),c.isShaderMaterial||c.isRawShaderMaterial){let L5=c.uniformsGroups;for(let H6=0,q6=L5.length;H6<q6;H6++){let zQ=L5[H6];k8.update(zQ,T5),k8.bind(zQ,T5)}}return T5}function i8(I,g){I.ambientLightColor.needsUpdate=g,I.lightProbe.needsUpdate=g,I.directionalLights.needsUpdate=g,I.directionalLightShadows.needsUpdate=g,I.pointLights.needsUpdate=g,I.pointLightShadows.needsUpdate=g,I.spotLights.needsUpdate=g,I.spotLightShadows.needsUpdate=g,I.rectAreaLights.needsUpdate=g,I.hemisphereLights.needsUpdate=g}function Y5(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}if(this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,g,d){$0.get(I.texture).__webglTexture=g,$0.get(I.depthTexture).__webglTexture=d;let c=$0.get(I);if(c.__hasExternalTextures=!0,c.__autoAllocateDepthBuffer=d===void 0,!c.__autoAllocateDepthBuffer){if(E0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),c.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(I,g){let d=$0.get(I);d.__webglFramebuffer=g,d.__useDefaultFramebuffer=g===void 0},this.setRenderTarget=function(I,g=0,d=0){C=I,A=g,P=d;let c=!0,u=null,z0=!1,w0=!1;if(I){let u0=$0.get(I);if(u0.__useDefaultFramebuffer!==void 0)G0.bindFramebuffer(v.FRAMEBUFFER,null),c=!1;else if(u0.__webglFramebuffer===void 0)Q0.setupRenderTarget(I);else if(u0.__hasExternalTextures)Q0.rebindTextures(I,$0.get(I.texture).__webglTexture,$0.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let m0=I.depthTexture;if(u0.__boundDepthTexture!==m0){if(m0!==null&&$0.has(m0)&&(I.width!==m0.image.width||I.height!==m0.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Q0.setupDepthRenderbuffer(I)}}let Q8=I.texture;if(Q8.isData3DTexture||Q8.isDataArrayTexture||Q8.isCompressedArrayTexture)w0=!0;let X8=$0.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget){if(Array.isArray(X8[g]))u=X8[g][d];else u=X8[g];z0=!0}else if(I.samples>0&&Q0.useMultisampledRTT(I)===!1)u=$0.get(I).__webglMultisampledFramebuffer;else if(Array.isArray(X8))u=X8[d];else u=X8;M.copy(I.viewport),T.copy(I.scissor),j=I.scissorTest}else M.copy(_0).multiplyScalar(q0).floor(),T.copy(b0).multiplyScalar(q0).floor(),j=t0;if(G0.bindFramebuffer(v.FRAMEBUFFER,u)&&c)G0.drawBuffers(I,u);if(G0.viewport(M),G0.scissor(T),G0.setScissorTest(j),z0){let u0=$0.get(I.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+g,u0.__webglTexture,d)}else if(w0){let u0=$0.get(I.texture),Q8=g||0;v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,u0.__webglTexture,d||0,Q8)}S=-1},this.readRenderTargetPixels=function(I,g,d,c,u,z0,w0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let g0=$0.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&w0!==void 0)g0=g0[w0];if(g0){G0.bindFramebuffer(v.FRAMEBUFFER,g0);try{let u0=I.texture,Q8=u0.format,X8=u0.type;if(!f0.textureFormatReadable(Q8)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!f0.textureTypeReadable(X8)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(g>=0&&g<=I.width-c&&(d>=0&&d<=I.height-u))v.readPixels(g,d,c,u,J8.convert(Q8),J8.convert(X8),z0)}finally{let u0=C!==null?$0.get(C).__webglFramebuffer:null;G0.bindFramebuffer(v.FRAMEBUFFER,u0)}}},this.readRenderTargetPixelsAsync=async function(I,g,d,c,u,z0,w0){if(!(I&&I.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let g0=$0.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&w0!==void 0)g0=g0[w0];if(g0){let u0=I.texture,Q8=u0.format,X8=u0.type;if(!f0.textureFormatReadable(Q8))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!f0.textureTypeReadable(X8))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(g>=0&&g<=I.width-c&&(d>=0&&d<=I.height-u)){G0.bindFramebuffer(v.FRAMEBUFFER,g0);let m0=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,m0),v.bufferData(v.PIXEL_PACK_BUFFER,z0.byteLength,v.STREAM_READ),v.readPixels(g,d,c,u,J8.convert(Q8),J8.convert(X8),0);let E8=C!==null?$0.get(C).__webglFramebuffer:null;G0.bindFramebuffer(v.FRAMEBUFFER,E8);let w8=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await w4(v,w8,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,m0),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,z0),v.deleteBuffer(m0),v.deleteSync(w8),z0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,g=null,d=0){if(I.isTexture!==!0)c9("WebGLRenderer: copyFramebufferToTexture function signature has changed."),g=arguments[0]||null,I=arguments[1];let c=Math.pow(2,-d),u=Math.floor(I.image.width*c),z0=Math.floor(I.image.height*c),w0=g!==null?g.x:0,g0=g!==null?g.y:0;Q0.setTexture2D(I,0),v.copyTexSubImage2D(v.TEXTURE_2D,d,0,0,w0,g0,u,z0),G0.unbindTexture()},this.copyTextureToTexture=function(I,g,d=null,c=null,u=0){if(I.isTexture!==!0)c9("WebGLRenderer: copyTextureToTexture function signature has changed."),c=arguments[0]||null,I=arguments[1],g=arguments[2],u=arguments[3]||0,d=null;let z0,w0,g0,u0,Q8,X8,m0,E8,w8,v8=I.isCompressedTexture?I.mipmaps[u]:I.image;if(d!==null)z0=d.max.x-d.min.x,w0=d.max.y-d.min.y,g0=d.isBox3?d.max.z-d.min.z:1,u0=d.min.x,Q8=d.min.y,X8=d.isBox3?d.min.z:0;else z0=v8.width,w0=v8.height,g0=v8.depth||1,u0=0,Q8=0,X8=0;if(c!==null)m0=c.x,E8=c.y,w8=c.z;else m0=0,E8=0,w8=0;let q5=J8.convert(g.format),O8=J8.convert(g.type),d0;if(g.isData3DTexture)Q0.setTexture3D(g,0),d0=v.TEXTURE_3D;else if(g.isDataArrayTexture||g.isCompressedArrayTexture)Q0.setTexture2DArray(g,0),d0=v.TEXTURE_2D_ARRAY;else Q0.setTexture2D(g,0),d0=v.TEXTURE_2D;v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,g.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,g.unpackAlignment);let i5=v.getParameter(v.UNPACK_ROW_LENGTH),R8=v.getParameter(v.UNPACK_IMAGE_HEIGHT),T5=v.getParameter(v.UNPACK_SKIP_PIXELS),r6=v.getParameter(v.UNPACK_SKIP_ROWS),F5=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,v8.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,v8.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,u0),v.pixelStorei(v.UNPACK_SKIP_ROWS,Q8),v.pixelStorei(v.UNPACK_SKIP_IMAGES,X8);let v9=I.isDataArrayTexture||I.isData3DTexture,j8=g.isDataArrayTexture||g.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let u5=$0.get(I),j9=$0.get(g),L5=$0.get(u5.__renderTarget),H6=$0.get(j9.__renderTarget);G0.bindFramebuffer(v.READ_FRAMEBUFFER,L5.__webglFramebuffer),G0.bindFramebuffer(v.DRAW_FRAMEBUFFER,H6.__webglFramebuffer);for(let q6=0;q6<g0;q6++){if(v9)v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,$0.get(I).__webglTexture,u,X8+q6);if(I.isDepthTexture){if(j8)v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,$0.get(g).__webglTexture,u,w8+q6);v.blitFramebuffer(u0,Q8,z0,w0,m0,E8,z0,w0,v.DEPTH_BUFFER_BIT,v.NEAREST)}else if(j8)v.copyTexSubImage3D(d0,u,m0,E8,w8+q6,u0,Q8,z0,w0);else v.copyTexSubImage2D(d0,u,m0,E8,w8+q6,u0,Q8,z0,w0)}G0.bindFramebuffer(v.READ_FRAMEBUFFER,null),G0.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(j8)if(I.isDataTexture||I.isData3DTexture)v.texSubImage3D(d0,u,m0,E8,w8,z0,w0,g0,q5,O8,v8.data);else if(g.isCompressedArrayTexture)v.compressedTexSubImage3D(d0,u,m0,E8,w8,z0,w0,g0,q5,v8.data);else v.texSubImage3D(d0,u,m0,E8,w8,z0,w0,g0,q5,O8,v8);else if(I.isDataTexture)v.texSubImage2D(v.TEXTURE_2D,u,m0,E8,z0,w0,q5,O8,v8.data);else if(I.isCompressedTexture)v.compressedTexSubImage2D(v.TEXTURE_2D,u,m0,E8,v8.width,v8.height,q5,v8.data);else v.texSubImage2D(v.TEXTURE_2D,u,m0,E8,z0,w0,q5,O8,v8);if(v.pixelStorei(v.UNPACK_ROW_LENGTH,i5),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,R8),v.pixelStorei(v.UNPACK_SKIP_PIXELS,T5),v.pixelStorei(v.UNPACK_SKIP_ROWS,r6),v.pixelStorei(v.UNPACK_SKIP_IMAGES,F5),u===0&&g.generateMipmaps)v.generateMipmap(d0);G0.unbindTexture()},this.copyTextureToTexture3D=function(I,g,d=null,c=null,u=0){if(I.isTexture!==!0)c9("WebGLRenderer: copyTextureToTexture3D function signature has changed."),d=arguments[0]||null,c=arguments[1]||null,I=arguments[2],g=arguments[3],u=arguments[4]||0;return c9('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,g,d,c,u)},this.initRenderTarget=function(I){if($0.get(I).__webglFramebuffer===void 0)Q0.setupRenderTarget(I)},this.initTexture=function(I){if(I.isCubeTexture)Q0.setTextureCube(I,0);else if(I.isData3DTexture)Q0.setTexture3D(I,0);else if(I.isDataArrayTexture||I.isCompressedArrayTexture)Q0.setTexture2DArray(I,0);else Q0.setTexture2D(I,0);G0.unbindTexture()},this.resetState=function(){A=0,P=0,C=null,G0.reset(),Y8.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Z=this.getContext();Z.drawingBufferColorspace=G8._getDrawingBufferColorSpace(J),Z.unpackColorSpace=G8._getUnpackColorSpace()}}class BJ{constructor(J,Z=0.00025){this.isFogExp2=!0,this.name="",this.color=new H0(J),this.density=Z}clone(){return new BJ(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class X7 extends T8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new c5,this.environmentIntensity=1,this.environmentRotation=new c5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Z){if(super.copy(J,Z),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Z=super.toJSON(J);if(this.fog!==null)Z.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Z.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Z.object.backgroundIntensity=this.backgroundIntensity;if(Z.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Z.object.environmentIntensity=this.environmentIntensity;return Z.object.environmentRotation=this.environmentRotation.toArray(),Z}}class pZ{constructor(J,Z){this.isInterleavedBuffer=!0,this.array=J,this.stride=Z,this.count=J!==void 0?J.length/Z:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=d5()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Z,Q){J*=this.stride,Q*=Z.stride;for(let $=0,W=this.stride;$<W;$++)this.array[J+$]=Z.array[Q+$];return this}set(J,Z=0){return this.array.set(J,Z),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=d5();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let Z=new this.array.constructor(J.arrayBuffers[this.array.buffer._uuid]),Q=new this.constructor(Z,this.stride);return Q.setUsage(this.usage),Q}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=d5();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var X5=new k;class J7{constructor(J,Z,Q,$=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Z,this.offset=Q,this.normalized=$}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Z=0,Q=this.data.count;Z<Q;Z++)X5.fromBufferAttribute(this,Z),X5.applyMatrix4(J),this.setXYZ(Z,X5.x,X5.y,X5.z);return this}applyNormalMatrix(J){for(let Z=0,Q=this.count;Z<Q;Z++)X5.fromBufferAttribute(this,Z),X5.applyNormalMatrix(J),this.setXYZ(Z,X5.x,X5.y,X5.z);return this}transformDirection(J){for(let Z=0,Q=this.count;Z<Q;Z++)X5.fromBufferAttribute(this,Z),X5.transformDirection(J),this.setXYZ(Z,X5.x,X5.y,X5.z);return this}getComponent(J,Z){let Q=this.array[J*this.data.stride+this.offset+Z];if(this.normalized)Q=y5(Q,this.array);return Q}setComponent(J,Z,Q){if(this.normalized)Q=z8(Q,this.array);return this.data.array[J*this.data.stride+this.offset+Z]=Q,this}setX(J,Z){if(this.normalized)Z=z8(Z,this.array);return this.data.array[J*this.data.stride+this.offset]=Z,this}setY(J,Z){if(this.normalized)Z=z8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+1]=Z,this}setZ(J,Z){if(this.normalized)Z=z8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+2]=Z,this}setW(J,Z){if(this.normalized)Z=z8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+3]=Z,this}getX(J){let Z=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Z=y5(Z,this.array);return Z}getY(J){let Z=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Z=y5(Z,this.array);return Z}getZ(J){let Z=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Z=y5(Z,this.array);return Z}getW(J){let Z=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Z=y5(Z,this.array);return Z}setXY(J,Z,Q){if(J=J*this.data.stride+this.offset,this.normalized)Z=z8(Z,this.array),Q=z8(Q,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this}setXYZ(J,Z,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Z=z8(Z,this.array),Q=z8(Q,this.array),$=z8($,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this.data.array[J+2]=$,this}setXYZW(J,Z,Q,$,W){if(J=J*this.data.stride+this.offset,this.normalized)Z=z8(Z,this.array),Q=z8(Q,this.array),$=z8($,this.array),W=z8(W,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this.data.array[J+2]=$,this.data.array[J+3]=W,this}clone(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Z=[];for(let Q=0;Q<this.count;Q++){let $=Q*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Z.push(this.data.array[$+W])}return new x8(new this.array.constructor(Z),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new J7(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Z=[];for(let Q=0;Q<this.count;Q++){let $=Q*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Z.push(this.data.array[$+W])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Z,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class p6 extends Z6{static get type(){return"SpriteMaterial"}constructor(J){super();this.isSpriteMaterial=!0,this.color=new H0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var V9,b9=new k,G9=new k,F9=new k,D9=new e,p9=new e,qW=new N8,s7=new k,g9=new k,i7=new k,G$=new e,NZ=new e,F$=new e;class B9 extends T8{constructor(J=new p6){super();if(this.isSprite=!0,this.type="Sprite",V9===void 0){V9=new M8;let Z=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),Q=new pZ(Z,5);V9.setIndex([0,1,2,0,2,3]),V9.setAttribute("position",new J7(Q,3,0,!1)),V9.setAttribute("uv",new J7(Q,2,3,!1))}this.geometry=V9,this.material=J,this.center=new e(0.5,0.5)}raycast(J,Z){if(J.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(G9.setFromMatrixScale(this.matrixWorld),qW.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),F9.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)G9.multiplyScalar(-F9.z);let Q=this.material.rotation,$,W;if(Q!==0)W=Math.cos(Q),$=Math.sin(Q);let Y=this.center;o7(s7.set(-0.5,-0.5,0),F9,Y,G9,$,W),o7(g9.set(0.5,-0.5,0),F9,Y,G9,$,W),o7(i7.set(0.5,0.5,0),F9,Y,G9,$,W),G$.set(0,0),NZ.set(1,0),F$.set(1,1);let X=J.ray.intersectTriangle(s7,g9,i7,!1,b9);if(X===null){if(o7(g9.set(-0.5,0.5,0),F9,Y,G9,$,W),NZ.set(0,1),X=J.ray.intersectTriangle(s7,i7,g9,!1,b9),X===null)return}let K=J.ray.origin.distanceTo(b9);if(K<J.near||K>J.far)return;Z.push({distance:K,point:b9.clone(),uv:P5.getInterpolation(b9,s7,g9,i7,G$,NZ,F$,new e),face:null,object:this})}copy(J,Z){if(super.copy(J,Z),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}}function o7(J,Z,Q,$,W,Y){if(D9.subVectors(J,Q).addScalar(0.5).multiply($),W!==void 0)p9.x=Y*D9.x-W*D9.y,p9.y=W*D9.x+Y*D9.y;else p9.copy(D9);J.copy(Z),J.x+=p9.x,J.y+=p9.y,J.applyMatrix4(qW)}class UW extends J5{constructor(J=null,Z=1,Q=1,$,W,Y,X,K,q=1003,H=1003,U,G){super(null,Y,X,K,q,H,$,W,U,G);this.isDataTexture=!0,this.image={data:J,width:Z,height:Q},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class KJ extends x8{constructor(J,Z,Q,$=1){super(J,Z,Q);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=$}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var E9=new N8,D$=new N8,a7=[],E$=new R6,CH=new N8,u9=new t,m9=new M6;class g6 extends t{constructor(J,Z,Q){super(J,Z);this.isInstancedMesh=!0,this.instanceMatrix=new KJ(new Float32Array(Q*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Q,this.boundingBox=null,this.boundingSphere=null;for(let $=0;$<Q;$++)this.setMatrixAt($,CH)}computeBoundingBox(){let J=this.geometry,Z=this.count;if(this.boundingBox===null)this.boundingBox=new R6;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let Q=0;Q<Z;Q++)this.getMatrixAt(Q,E9),E$.copy(J.boundingBox).applyMatrix4(E9),this.boundingBox.union(E$)}computeBoundingSphere(){let J=this.geometry,Z=this.count;if(this.boundingSphere===null)this.boundingSphere=new M6;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Q=0;Q<Z;Q++)this.getMatrixAt(Q,E9),m9.copy(J.boundingSphere).applyMatrix4(E9),this.boundingSphere.union(m9)}copy(J,Z){if(super.copy(J,Z),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Z){Z.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Z){Z.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Z){let Q=Z.morphTargetInfluences,$=this.morphTexture.source.data.data,W=Q.length+1,Y=J*W+1;for(let X=0;X<Q.length;X++)Q[X]=$[Y+X]}raycast(J,Z){let Q=this.matrixWorld,$=this.count;if(u9.geometry=this.geometry,u9.material=this.material,u9.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(m9.copy(this.boundingSphere),m9.applyMatrix4(Q),J.ray.intersectsSphere(m9)===!1)return;for(let W=0;W<$;W++){this.getMatrixAt(W,E9),D$.multiplyMatrices(Q,E9),u9.matrixWorld=D$,u9.raycast(J,a7);for(let Y=0,X=a7.length;Y<X;Y++){let K=a7[Y];K.instanceId=W,K.object=this,Z.push(K)}a7.length=0}}setColorAt(J,Z){if(this.instanceColor===null)this.instanceColor=new KJ(new Float32Array(this.instanceMatrix.count*3).fill(1),3);Z.toArray(this.instanceColor.array,J*3)}setMatrixAt(J,Z){Z.toArray(this.instanceMatrix.array,J*16)}setMorphAt(J,Z){let Q=Z.morphTargetInfluences,$=Q.length+1;if(this.morphTexture===null)this.morphTexture=new UW(new Float32Array($*this.count),$,this.count,1028,1015);let W=this.morphTexture.source.data.data,Y=0;for(let q=0;q<Q.length;q++)Y+=Q[q];let X=this.geometry.morphTargetsRelative?1:1-Y,K=$*J;W[K]=X,W.set(Q,K+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class _J extends Z6{static get type(){return"LineBasicMaterial"}constructor(J){super();this.isLineBasicMaterial=!0,this.color=new H0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var HJ=new k,qJ=new k,N$=new N8,l9=new W7,r7=new M6,OZ=new k,O$=new k;class VW extends T8{constructor(J=new M8,Z=new _J){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){return super.copy(J,Z),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Z=J.attributes.position,Q=[0];for(let $=1,W=Z.count;$<W;$++)HJ.fromBufferAttribute(Z,$-1),qJ.fromBufferAttribute(Z,$),Q[$]=Q[$-1],Q[$]+=HJ.distanceTo(qJ);J.setAttribute("lineDistance",new Z8(Q,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(J,Z){let Q=this.geometry,$=this.matrixWorld,W=J.params.Line.threshold,Y=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(r7.copy(Q.boundingSphere),r7.applyMatrix4($),r7.radius+=W,J.ray.intersectsSphere(r7)===!1)return;N$.copy($).invert(),l9.copy(J.ray).applyMatrix4(N$);let X=W/((this.scale.x+this.scale.y+this.scale.z)/3),K=X*X,q=this.isLineSegments?2:1,H=Q.index,G=Q.attributes.position;if(H!==null){let V=Math.max(0,Y.start),D=Math.min(H.count,Y.start+Y.count);for(let O=V,R=D-1;O<R;O+=q){let E=H.getX(O),F=H.getX(O+1),_=t7(this,J,l9,K,E,F);if(_)Z.push(_)}if(this.isLineLoop){let O=H.getX(D-1),R=H.getX(V),E=t7(this,J,l9,K,O,R);if(E)Z.push(E)}}else{let V=Math.max(0,Y.start),D=Math.min(G.count,Y.start+Y.count);for(let O=V,R=D-1;O<R;O+=q){let E=t7(this,J,l9,K,O,O+1);if(E)Z.push(E)}if(this.isLineLoop){let O=t7(this,J,l9,K,D-1,V);if(O)Z.push(O)}}}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let X=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=W}}}}}function t7(J,Z,Q,$,W,Y){let X=J.geometry.attributes.position;if(HJ.fromBufferAttribute(X,W),qJ.fromBufferAttribute(X,Y),Q.distanceSqToSegment(HJ,qJ,OZ,O$)>$)return;OZ.applyMatrix4(J.matrixWorld);let q=Z.ray.origin.distanceTo(OZ);if(q<Z.near||q>Z.far)return;return{distance:q,point:O$.clone().applyMatrix4(J.matrixWorld),index:W,face:null,faceIndex:null,barycoord:null,object:J}}var R$=new k,M$=new k;class gZ extends VW{constructor(J,Z){super(J,Z);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Z=J.attributes.position,Q=[];for(let $=0,W=Z.count;$<W;$+=2)R$.fromBufferAttribute(Z,$),M$.fromBufferAttribute(Z,$+1),Q[$]=$===0?0:Q[$-1],Q[$+1]=Q[$]+R$.distanceTo(M$);J.setAttribute("lineDistance",new Z8(Q,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class LJ extends Z6{static get type(){return"PointsMaterial"}constructor(J){super();this.isPointsMaterial=!0,this.color=new H0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var z$=new N8,CZ=new W7,e7=new M6,JJ=new k;class K7 extends T8{constructor(J=new M8,Z=new LJ){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){return super.copy(J,Z),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}raycast(J,Z){let Q=this.geometry,$=this.matrixWorld,W=J.params.Points.threshold,Y=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(e7.copy(Q.boundingSphere),e7.applyMatrix4($),e7.radius+=W,J.ray.intersectsSphere(e7)===!1)return;z$.copy($).invert(),CZ.copy(J.ray).applyMatrix4(z$);let X=W/((this.scale.x+this.scale.y+this.scale.z)/3),K=X*X,q=Q.index,U=Q.attributes.position;if(q!==null){let G=Math.max(0,Y.start),V=Math.min(q.count,Y.start+Y.count);for(let D=G,O=V;D<O;D++){let R=q.getX(D);JJ.fromBufferAttribute(U,R),B$(JJ,R,K,$,J,Z,this)}}else{let G=Math.max(0,Y.start),V=Math.min(U.count,Y.start+Y.count);for(let D=G,O=V;D<O;D++)JJ.fromBufferAttribute(U,D),B$(JJ,D,K,$,J,Z,this)}}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let X=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=W}}}}}function B$(J,Z,Q,$,W,Y,X){let K=CZ.distanceSqToPoint(J);if(K<Q){let q=new k;CZ.closestPointToPoint(J,q),q.applyMatrix4($);let H=W.ray.origin.distanceTo(q);if(H<W.near||H>W.far)return;Y.push({distance:H,distanceToRay:Math.sqrt(K),point:q,index:Z,face:null,faceIndex:null,barycoord:null,object:X})}}class H7 extends J5{constructor(J,Z,Q,$,W,Y,X,K,q){super(J,Z,Q,$,W,Y,X,K,q);this.isCanvasTexture=!0,this.needsUpdate=!0}}class x5{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Z){let Q=this.getUtoTmapping(J);return this.getPoint(Q,Z)}getPoints(J=5){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPoint(Q/J));return Z}getSpacedPoints(J=5){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPointAt(Q/J));return Z}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Z=[],Q,$=this.getPoint(0),W=0;Z.push(0);for(let Y=1;Y<=J;Y++)Q=this.getPoint(Y/J),W+=Q.distanceTo($),Z.push(W),$=Q;return this.cacheArcLengths=Z,Z}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Z){let Q=this.getLengths(),$=0,W=Q.length,Y;if(Z)Y=Z;else Y=J*Q[W-1];let X=0,K=W-1,q;while(X<=K)if($=Math.floor(X+(K-X)/2),q=Q[$]-Y,q<0)X=$+1;else if(q>0)K=$-1;else{K=$;break}if($=K,Q[$]===Y)return $/(W-1);let H=Q[$],G=Q[$+1]-H,V=(Y-H)/G;return($+V)/(W-1)}getTangent(J,Z){let $=J-0.0001,W=J+0.0001;if($<0)$=0;if(W>1)W=1;let Y=this.getPoint($),X=this.getPoint(W),K=Z||(Y.isVector2?new e:new k);return K.copy(X).sub(Y).normalize(),K}getTangentAt(J,Z){let Q=this.getUtoTmapping(J);return this.getTangent(Q,Z)}computeFrenetFrames(J,Z){let Q=new k,$=[],W=[],Y=[],X=new k,K=new N8;for(let V=0;V<=J;V++){let D=V/J;$[V]=this.getTangentAt(D,new k)}W[0]=new k,Y[0]=new k;let q=Number.MAX_VALUE,H=Math.abs($[0].x),U=Math.abs($[0].y),G=Math.abs($[0].z);if(H<=q)q=H,Q.set(1,0,0);if(U<=q)q=U,Q.set(0,1,0);if(G<=q)Q.set(0,0,1);X.crossVectors($[0],Q).normalize(),W[0].crossVectors($[0],X),Y[0].crossVectors($[0],W[0]);for(let V=1;V<=J;V++){if(W[V]=W[V-1].clone(),Y[V]=Y[V-1].clone(),X.crossVectors($[V-1],$[V]),X.length()>Number.EPSILON){X.normalize();let D=Math.acos(a8($[V-1].dot($[V]),-1,1));W[V].applyMatrix4(K.makeRotationAxis(X,D))}Y[V].crossVectors($[V],W[V])}if(Z===!0){let V=Math.acos(a8(W[0].dot(W[J]),-1,1));if(V/=J,$[0].dot(X.crossVectors(W[0],W[J]))>0)V=-V;for(let D=1;D<=J;D++)W[D].applyMatrix4(K.makeRotationAxis($[D],V*D)),Y[D].crossVectors($[D],W[D])}return{tangents:$,normals:W,binormals:Y}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class CJ extends x5{constructor(J=0,Z=0,Q=1,$=1,W=0,Y=Math.PI*2,X=!1,K=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Z,this.xRadius=Q,this.yRadius=$,this.aStartAngle=W,this.aEndAngle=Y,this.aClockwise=X,this.aRotation=K}getPoint(J,Z=new e){let Q=Z,$=Math.PI*2,W=this.aEndAngle-this.aStartAngle,Y=Math.abs(W)<Number.EPSILON;while(W<0)W+=$;while(W>$)W-=$;if(W<Number.EPSILON)if(Y)W=0;else W=$;if(this.aClockwise===!0&&!Y)if(W===$)W=-$;else W=W-$;let X=this.aStartAngle+J*W,K=this.aX+this.xRadius*Math.cos(X),q=this.aY+this.yRadius*Math.sin(X);if(this.aRotation!==0){let H=Math.cos(this.aRotation),U=Math.sin(this.aRotation),G=K-this.aX,V=q-this.aY;K=G*H-V*U+this.aX,q=G*U+V*H+this.aY}return Q.set(K,q)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class GW extends CJ{constructor(J,Z,Q,$,W,Y){super(J,Z,Q,Q,$,W,Y);this.isArcCurve=!0,this.type="ArcCurve"}}function uZ(){let J=0,Z=0,Q=0,$=0;function W(Y,X,K,q){J=Y,Z=K,Q=-3*Y+3*X-2*K-q,$=2*Y-2*X+K+q}return{initCatmullRom:function(Y,X,K,q,H){W(X,K,H*(K-Y),H*(q-X))},initNonuniformCatmullRom:function(Y,X,K,q,H,U,G){let V=(X-Y)/H-(K-Y)/(H+U)+(K-X)/U,D=(K-X)/U-(q-X)/(U+G)+(q-K)/G;V*=U,D*=U,W(X,K,V,D)},calc:function(Y){let X=Y*Y,K=X*Y;return J+Z*Y+Q*X+$*K}}}var ZJ=new k,RZ=new uZ,MZ=new uZ,zZ=new uZ;class B6 extends x5{constructor(J=[],Z=!1,Q="centripetal",$=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Z,this.curveType=Q,this.tension=$}getPoint(J,Z=new k){let Q=Z,$=this.points,W=$.length,Y=(W-(this.closed?0:1))*J,X=Math.floor(Y),K=Y-X;if(this.closed)X+=X>0?0:(Math.floor(Math.abs(X)/W)+1)*W;else if(K===0&&X===W-1)X=W-2,K=1;let q,H;if(this.closed||X>0)q=$[(X-1)%W];else ZJ.subVectors($[0],$[1]).add($[0]),q=ZJ;let U=$[X%W],G=$[(X+1)%W];if(this.closed||X+2<W)H=$[(X+2)%W];else ZJ.subVectors($[W-1],$[W-2]).add($[W-1]),H=ZJ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let V=this.curveType==="chordal"?0.5:0.25,D=Math.pow(q.distanceToSquared(U),V),O=Math.pow(U.distanceToSquared(G),V),R=Math.pow(G.distanceToSquared(H),V);if(O<0.0001)O=1;if(D<0.0001)D=O;if(R<0.0001)R=O;RZ.initNonuniformCatmullRom(q.x,U.x,G.x,H.x,D,O,R),MZ.initNonuniformCatmullRom(q.y,U.y,G.y,H.y,D,O,R),zZ.initNonuniformCatmullRom(q.z,U.z,G.z,H.z,D,O,R)}else if(this.curveType==="catmullrom")RZ.initCatmullRom(q.x,U.x,G.x,H.x,this.tension),MZ.initCatmullRom(q.y,U.y,G.y,H.y,this.tension),zZ.initCatmullRom(q.z,U.z,G.z,H.z,this.tension);return Q.set(RZ.calc(K),MZ.calc(K),zZ.calc(K)),Q}copy(J){super.copy(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push($.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,Q=this.points.length;Z<Q;Z++){let $=this.points[Z];J.points.push($.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push(new k().fromArray($))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function _$(J,Z,Q,$,W){let Y=($-Z)*0.5,X=(W-Q)*0.5,K=J*J,q=J*K;return(2*Q-2*$+Y+X)*q+(-3*Q+3*$-2*Y-X)*K+Y*J+Q}function PH(J,Z){let Q=1-J;return Q*Q*Z}function AH(J,Z){return 2*(1-J)*J*Z}function IH(J,Z){return J*J*Z}function a9(J,Z,Q,$){return PH(J,Z)+AH(J,Q)+IH(J,$)}function kH(J,Z){let Q=1-J;return Q*Q*Q*Z}function wH(J,Z){let Q=1-J;return 3*Q*Q*J*Z}function TH(J,Z){return 3*(1-J)*J*J*Z}function SH(J,Z){return J*J*J*Z}function r9(J,Z,Q,$,W){return kH(J,Z)+wH(J,Q)+TH(J,$)+SH(J,W)}class mZ extends x5{constructor(J=new e,Z=new e,Q=new e,$=new e){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Z,this.v2=Q,this.v3=$}getPoint(J,Z=new e){let Q=Z,$=this.v0,W=this.v1,Y=this.v2,X=this.v3;return Q.set(r9(J,$.x,W.x,Y.x,X.x),r9(J,$.y,W.y,Y.y,X.y)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class FW extends x5{constructor(J=new k,Z=new k,Q=new k,$=new k){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Z,this.v2=Q,this.v3=$}getPoint(J,Z=new k){let Q=Z,$=this.v0,W=this.v1,Y=this.v2,X=this.v3;return Q.set(r9(J,$.x,W.x,Y.x,X.x),r9(J,$.y,W.y,Y.y,X.y),r9(J,$.z,W.z,Y.z,X.z)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class lZ extends x5{constructor(J=new e,Z=new e){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Z}getPoint(J,Z=new e){let Q=Z;if(J===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar(J).add(this.v1);return Q}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new e){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class DW extends x5{constructor(J=new k,Z=new k){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Z}getPoint(J,Z=new k){let Q=Z;if(J===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar(J).add(this.v1);return Q}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new k){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class dZ extends x5{constructor(J=new e,Z=new e,Q=new e){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Z,this.v2=Q}getPoint(J,Z=new e){let Q=Z,$=this.v0,W=this.v1,Y=this.v2;return Q.set(a9(J,$.x,W.x,Y.x),a9(J,$.y,W.y,Y.y)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class cZ extends x5{constructor(J=new k,Z=new k,Q=new k){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Z,this.v2=Q}getPoint(J,Z=new k){let Q=Z,$=this.v0,W=this.v1,Y=this.v2;return Q.set(a9(J,$.x,W.x,Y.x),a9(J,$.y,W.y,Y.y),a9(J,$.z,W.z,Y.z)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class nZ extends x5{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Z=new e){let Q=Z,$=this.points,W=($.length-1)*J,Y=Math.floor(W),X=W-Y,K=$[Y===0?Y:Y-1],q=$[Y],H=$[Y>$.length-2?$.length-1:Y+1],U=$[Y>$.length-3?$.length-1:Y+2];return Q.set(_$(X,K.x,q.x,H.x,U.x),_$(X,K.y,q.y,H.y,U.y)),Q}copy(J){super.copy(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push($.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,Q=this.points.length;Z<Q;Z++){let $=this.points[Z];J.points.push($.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push(new e().fromArray($))}return this}}var UJ=Object.freeze({__proto__:null,ArcCurve:GW,CatmullRomCurve3:B6,CubicBezierCurve:mZ,CubicBezierCurve3:FW,EllipseCurve:CJ,LineCurve:lZ,LineCurve3:DW,QuadraticBezierCurve:dZ,QuadraticBezierCurve3:cZ,SplineCurve:nZ});class EW extends x5{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Z=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Z)){let Q=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new UJ[Q](Z,J))}return this}getPoint(J,Z){let Q=J*this.getLength(),$=this.getCurveLengths(),W=0;while(W<$.length){if($[W]>=Q){let Y=$[W]-Q,X=this.curves[W],K=X.getLength(),q=K===0?0:1-Y/K;return X.getPointAt(q,Z)}W++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Z=0;for(let Q=0,$=this.curves.length;Q<$;Q++)Z+=this.curves[Q].getLength(),J.push(Z);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPoint(Q/J));if(this.autoClose)Z.push(Z[0]);return Z}getPoints(J=12){let Z=[],Q;for(let $=0,W=this.curves;$<W.length;$++){let Y=W[$],X=Y.isEllipseCurve?J*2:Y.isLineCurve||Y.isLineCurve3?1:Y.isSplineCurve?J*Y.points.length:J,K=Y.getPoints(X);for(let q=0;q<K.length;q++){let H=K[q];if(Q&&Q.equals(H))continue;Z.push(H),Q=H}}if(this.autoClose&&Z.length>1&&!Z[Z.length-1].equals(Z[0]))Z.push(Z[0]);return Z}copy(J){super.copy(J),this.curves=[];for(let Z=0,Q=J.curves.length;Z<Q;Z++){let $=J.curves[Z];this.curves.push($.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Z=0,Q=this.curves.length;Z<Q;Z++){let $=this.curves[Z];J.curves.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Z=0,Q=J.curves.length;Z<Q;Z++){let $=J.curves[Z];this.curves.push(new UJ[$.type]().fromJSON($))}return this}}class VJ extends EW{constructor(J){super();if(this.type="Path",this.currentPoint=new e,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Z=1,Q=J.length;Z<Q;Z++)this.lineTo(J[Z].x,J[Z].y);return this}moveTo(J,Z){return this.currentPoint.set(J,Z),this}lineTo(J,Z){let Q=new lZ(this.currentPoint.clone(),new e(J,Z));return this.curves.push(Q),this.currentPoint.set(J,Z),this}quadraticCurveTo(J,Z,Q,$){let W=new dZ(this.currentPoint.clone(),new e(J,Z),new e(Q,$));return this.curves.push(W),this.currentPoint.set(Q,$),this}bezierCurveTo(J,Z,Q,$,W,Y){let X=new mZ(this.currentPoint.clone(),new e(J,Z),new e(Q,$),new e(W,Y));return this.curves.push(X),this.currentPoint.set(W,Y),this}splineThru(J){let Z=[this.currentPoint.clone()].concat(J),Q=new nZ(Z);return this.curves.push(Q),this.currentPoint.copy(J[J.length-1]),this}arc(J,Z,Q,$,W,Y){let X=this.currentPoint.x,K=this.currentPoint.y;return this.absarc(J+X,Z+K,Q,$,W,Y),this}absarc(J,Z,Q,$,W,Y){return this.absellipse(J,Z,Q,Q,$,W,Y),this}ellipse(J,Z,Q,$,W,Y,X,K){let q=this.currentPoint.x,H=this.currentPoint.y;return this.absellipse(J+q,Z+H,Q,$,W,Y,X,K),this}absellipse(J,Z,Q,$,W,Y,X,K){let q=new CJ(J,Z,Q,$,W,Y,X,K);if(this.curves.length>0){let U=q.getPoint(0);if(!U.equals(this.currentPoint))this.lineTo(U.x,U.y)}this.curves.push(q);let H=q.getPoint(1);return this.currentPoint.copy(H),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class _6 extends M8{constructor(J=[new e(0,-0.5),new e(0.5,0),new e(0,0.5)],Z=12,Q=0,$=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Z,phiStart:Q,phiLength:$},Z=Math.floor(Z),$=a8($,0,Math.PI*2);let W=[],Y=[],X=[],K=[],q=[],H=1/Z,U=new k,G=new e,V=new k,D=new k,O=new k,R=0,E=0;for(let F=0;F<=J.length-1;F++)switch(F){case 0:R=J[F+1].x-J[F].x,E=J[F+1].y-J[F].y,V.x=E*1,V.y=-R,V.z=E*0,O.copy(V),V.normalize(),K.push(V.x,V.y,V.z);break;case J.length-1:K.push(O.x,O.y,O.z);break;default:R=J[F+1].x-J[F].x,E=J[F+1].y-J[F].y,V.x=E*1,V.y=-R,V.z=E*0,D.copy(V),V.x+=O.x,V.y+=O.y,V.z+=O.z,V.normalize(),K.push(V.x,V.y,V.z),O.copy(D)}for(let F=0;F<=Z;F++){let _=Q+F*H*$,N=Math.sin(_),z=Math.cos(_);for(let A=0;A<=J.length-1;A++){U.x=J[A].x*N,U.y=J[A].y,U.z=J[A].x*z,Y.push(U.x,U.y,U.z),G.x=F/Z,G.y=A/(J.length-1),X.push(G.x,G.y);let P=K[3*A+0]*N,C=K[3*A+1],S=K[3*A+0]*z;q.push(P,C,S)}}for(let F=0;F<Z;F++)for(let _=0;_<J.length-1;_++){let N=_+F*J.length,z=N,A=N+J.length,P=N+J.length+1,C=N+1;W.push(z,A,C),W.push(P,C,A)}this.setIndex(W),this.setAttribute("position",new Z8(Y,3)),this.setAttribute("uv",new Z8(X,2)),this.setAttribute("normal",new Z8(q,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new _6(J.points,J.segments,J.phiStart,J.phiLength)}}class h5 extends _6{constructor(J=1,Z=1,Q=4,$=8){let W=new VJ;W.absarc(0,-Z/2,J,Math.PI*1.5,0),W.absarc(0,Z/2,J,0,Math.PI*0.5);super(W.getPoints(Q),$);this.type="CapsuleGeometry",this.parameters={radius:J,length:Z,capSegments:Q,radialSegments:$}}static fromJSON(J){return new h5(J.radius,J.length,J.capSegments,J.radialSegments)}}class U5 extends M8{constructor(J=1,Z=32,Q=0,$=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Z,thetaStart:Q,thetaLength:$},Z=Math.max(3,Z);let W=[],Y=[],X=[],K=[],q=new k,H=new e;Y.push(0,0,0),X.push(0,0,1),K.push(0.5,0.5);for(let U=0,G=3;U<=Z;U++,G+=3){let V=Q+U/Z*$;q.x=J*Math.cos(V),q.y=J*Math.sin(V),Y.push(q.x,q.y,q.z),X.push(0,0,1),H.x=(Y[G]/J+1)/2,H.y=(Y[G+1]/J+1)/2,K.push(H.x,H.y)}for(let U=1;U<=Z;U++)W.push(U,U+1,0);this.setIndex(W),this.setAttribute("position",new Z8(Y,3)),this.setAttribute("normal",new Z8(X,3)),this.setAttribute("uv",new Z8(K,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new U5(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class P8 extends M8{constructor(J=1,Z=1,Q=1,$=32,W=1,Y=!1,X=0,K=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Z,height:Q,radialSegments:$,heightSegments:W,openEnded:Y,thetaStart:X,thetaLength:K};let q=this;$=Math.floor($),W=Math.floor(W);let H=[],U=[],G=[],V=[],D=0,O=[],R=Q/2,E=0;if(F(),Y===!1){if(J>0)_(!0);if(Z>0)_(!1)}this.setIndex(H),this.setAttribute("position",new Z8(U,3)),this.setAttribute("normal",new Z8(G,3)),this.setAttribute("uv",new Z8(V,2));function F(){let N=new k,z=new k,A=0,P=(Z-J)/Q;for(let C=0;C<=W;C++){let S=[],L=C/W,M=L*(Z-J)+J;for(let T=0;T<=$;T++){let j=T/$,y=j*K+X,h=Math.sin(y),s=Math.cos(y);z.x=M*h,z.y=-L*Q+R,z.z=M*s,U.push(z.x,z.y,z.z),N.set(h,P,s).normalize(),G.push(N.x,N.y,N.z),V.push(j,1-L),S.push(D++)}O.push(S)}for(let C=0;C<$;C++)for(let S=0;S<W;S++){let L=O[S][C],M=O[S+1][C],T=O[S+1][C+1],j=O[S][C+1];if(J>0||S!==0)H.push(L,M,j),A+=3;if(Z>0||S!==W-1)H.push(M,T,j),A+=3}q.addGroup(E,A,0),E+=A}function _(N){let z=D,A=new e,P=new k,C=0,S=N===!0?J:Z,L=N===!0?1:-1;for(let T=1;T<=$;T++)U.push(0,R*L,0),G.push(0,L,0),V.push(0.5,0.5),D++;let M=D;for(let T=0;T<=$;T++){let y=T/$*K+X,h=Math.cos(y),s=Math.sin(y);P.x=S*s,P.y=R*L,P.z=S*h,U.push(P.x,P.y,P.z),G.push(0,L,0),A.x=h*0.5+0.5,A.y=s*0.5*L+0.5,V.push(A.x,A.y),D++}for(let T=0;T<$;T++){let j=z+T,y=M+T;if(N===!0)H.push(y,y+1,j);else H.push(y+1,y,j);C+=3}q.addGroup(E,C,N===!0?1:2),E+=C}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new P8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class _8 extends P8{constructor(J=1,Z=1,Q=32,$=1,W=!1,Y=0,X=Math.PI*2){super(0,J,Z,Q,$,W,Y,X);this.type="ConeGeometry",this.parameters={radius:J,height:Z,radialSegments:Q,heightSegments:$,openEnded:W,thetaStart:Y,thetaLength:X}}static fromJSON(J){return new _8(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class q7 extends M8{constructor(J=[],Z=[],Q=1,$=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Z,radius:Q,detail:$};let W=[],Y=[];if(X($),q(Q),H(),this.setAttribute("position",new Z8(W,3)),this.setAttribute("normal",new Z8(W.slice(),3)),this.setAttribute("uv",new Z8(Y,2)),$===0)this.computeVertexNormals();else this.normalizeNormals();function X(F){let _=new k,N=new k,z=new k;for(let A=0;A<Z.length;A+=3)V(Z[A+0],_),V(Z[A+1],N),V(Z[A+2],z),K(_,N,z,F)}function K(F,_,N,z){let A=z+1,P=[];for(let C=0;C<=A;C++){P[C]=[];let S=F.clone().lerp(N,C/A),L=_.clone().lerp(N,C/A),M=A-C;for(let T=0;T<=M;T++)if(T===0&&C===A)P[C][T]=S;else P[C][T]=S.clone().lerp(L,T/M)}for(let C=0;C<A;C++)for(let S=0;S<2*(A-C)-1;S++){let L=Math.floor(S/2);if(S%2===0)G(P[C][L+1]),G(P[C+1][L]),G(P[C][L]);else G(P[C][L+1]),G(P[C+1][L+1]),G(P[C+1][L])}}function q(F){let _=new k;for(let N=0;N<W.length;N+=3)_.x=W[N+0],_.y=W[N+1],_.z=W[N+2],_.normalize().multiplyScalar(F),W[N+0]=_.x,W[N+1]=_.y,W[N+2]=_.z}function H(){let F=new k;for(let _=0;_<W.length;_+=3){F.x=W[_+0],F.y=W[_+1],F.z=W[_+2];let N=R(F)/2/Math.PI+0.5,z=E(F)/Math.PI+0.5;Y.push(N,1-z)}D(),U()}function U(){for(let F=0;F<Y.length;F+=6){let _=Y[F+0],N=Y[F+2],z=Y[F+4],A=Math.max(_,N,z),P=Math.min(_,N,z);if(A>0.9&&P<0.1){if(_<0.2)Y[F+0]+=1;if(N<0.2)Y[F+2]+=1;if(z<0.2)Y[F+4]+=1}}}function G(F){W.push(F.x,F.y,F.z)}function V(F,_){let N=F*3;_.x=J[N+0],_.y=J[N+1],_.z=J[N+2]}function D(){let F=new k,_=new k,N=new k,z=new k,A=new e,P=new e,C=new e;for(let S=0,L=0;S<W.length;S+=9,L+=6){F.set(W[S+0],W[S+1],W[S+2]),_.set(W[S+3],W[S+4],W[S+5]),N.set(W[S+6],W[S+7],W[S+8]),A.set(Y[L+0],Y[L+1]),P.set(Y[L+2],Y[L+3]),C.set(Y[L+4],Y[L+5]),z.copy(F).add(_).add(N).divideScalar(3);let M=R(z);O(A,L+0,F,M),O(P,L+2,_,M),O(C,L+4,N,M)}}function O(F,_,N,z){if(z<0&&F.x===1)Y[_]=F.x-1;if(N.x===0&&N.z===0)Y[_]=z/2/Math.PI+0.5}function R(F){return Math.atan2(F.z,-F.x)}function E(F){return Math.atan2(-F.y,Math.sqrt(F.x*F.x+F.z*F.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new q7(J.vertices,J.indices,J.radius,J.details)}}class PJ extends q7{constructor(J=1,Z=0){let Q=(1+Math.sqrt(5))/2,$=1/Q,W=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-$,-Q,0,-$,Q,0,$,-Q,0,$,Q,-$,-Q,0,-$,Q,0,$,-Q,0,$,Q,0,-Q,0,-$,Q,0,-$,-Q,0,$,Q,0,$],Y=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(W,Y,J,Z);this.type="DodecahedronGeometry",this.parameters={radius:J,detail:Z}}static fromJSON(J){return new PJ(J.radius,J.detail)}}class L6 extends VJ{constructor(J){super(J);this.uuid=d5(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Z=[];for(let Q=0,$=this.holes.length;Q<$;Q++)Z[Q]=this.holes[Q].getPoints(J);return Z}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Z=0,Q=J.holes.length;Z<Q;Z++){let $=J.holes[Z];this.holes.push($.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Z=0,Q=this.holes.length;Z<Q;Z++){let $=this.holes[Z];J.holes.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Z=0,Q=J.holes.length;Z<Q;Z++){let $=J.holes[Z];this.holes.push(new VJ().fromJSON($))}return this}}var vH={triangulate:function(J,Z,Q=2){let $=Z&&Z.length,W=$?Z[0]*Q:J.length,Y=NW(J,0,W,Q,!0),X=[];if(!Y||Y.next===Y.prev)return X;let K,q,H,U,G,V,D;if($)Y=hH(J,Z,Y,Q);if(J.length>80*Q){K=H=J[0],q=U=J[1];for(let O=Q;O<W;O+=Q){if(G=J[O],V=J[O+1],G<K)K=G;if(V<q)q=V;if(G>H)H=G;if(V>U)U=V}D=Math.max(H-K,U-q),D=D!==0?32767/D:0}return Z7(Y,X,Q,K,q,D,0),X}};function NW(J,Z,Q,$,W){let Y,X;if(W===iH(J,Z,Q,$)>0)for(Y=Z;Y<Q;Y+=$)X=L$(Y,J[Y],J[Y+1],X);else for(Y=Q-$;Y>=Z;Y-=$)X=L$(Y,J[Y],J[Y+1],X);if(X&&AJ(X,X.next))$7(X),X=X.next;return X}function x6(J,Z){if(!J)return J;if(!Z)Z=J;let Q=J,$;do if($=!1,!Q.steiner&&(AJ(Q,Q.next)||h8(Q.prev,Q,Q.next)===0)){if($7(Q),Q=Z=Q.prev,Q===Q.next)break;$=!0}else Q=Q.next;while($||Q!==Z);return Z}function Z7(J,Z,Q,$,W,Y,X){if(!J)return;if(!X&&Y)mH(J,$,W,Y);let K=J,q,H;while(J.prev!==J.next){if(q=J.prev,H=J.next,Y?yH(J,$,W,Y):jH(J)){Z.push(q.i/Q|0),Z.push(J.i/Q|0),Z.push(H.i/Q|0),$7(J),J=H.next,K=H.next;continue}if(J=H,J===K){if(!X)Z7(x6(J),Z,Q,$,W,Y,1);else if(X===1)J=fH(x6(J),Z,Q),Z7(J,Z,Q,$,W,Y,2);else if(X===2)xH(J,Z,Q,$,W,Y);break}}}function jH(J){let Z=J.prev,Q=J,$=J.next;if(h8(Z,Q,$)>=0)return!1;let W=Z.x,Y=Q.x,X=$.x,K=Z.y,q=Q.y,H=$.y,U=W<Y?W<X?W:X:Y<X?Y:X,G=K<q?K<H?K:H:q<H?q:H,V=W>Y?W>X?W:X:Y>X?Y:X,D=K>q?K>H?K:H:q>H?q:H,O=$.next;while(O!==Z){if(O.x>=U&&O.x<=V&&O.y>=G&&O.y<=D&&O9(W,K,Y,q,X,H,O.x,O.y)&&h8(O.prev,O,O.next)>=0)return!1;O=O.next}return!0}function yH(J,Z,Q,$){let W=J.prev,Y=J,X=J.next;if(h8(W,Y,X)>=0)return!1;let K=W.x,q=Y.x,H=X.x,U=W.y,G=Y.y,V=X.y,D=K<q?K<H?K:H:q<H?q:H,O=U<G?U<V?U:V:G<V?G:V,R=K>q?K>H?K:H:q>H?q:H,E=U>G?U>V?U:V:G>V?G:V,F=PZ(D,O,Z,Q,$),_=PZ(R,E,Z,Q,$),N=J.prevZ,z=J.nextZ;while(N&&N.z>=F&&z&&z.z<=_){if(N.x>=D&&N.x<=R&&N.y>=O&&N.y<=E&&N!==W&&N!==X&&O9(K,U,q,G,H,V,N.x,N.y)&&h8(N.prev,N,N.next)>=0)return!1;if(N=N.prevZ,z.x>=D&&z.x<=R&&z.y>=O&&z.y<=E&&z!==W&&z!==X&&O9(K,U,q,G,H,V,z.x,z.y)&&h8(z.prev,z,z.next)>=0)return!1;z=z.nextZ}while(N&&N.z>=F){if(N.x>=D&&N.x<=R&&N.y>=O&&N.y<=E&&N!==W&&N!==X&&O9(K,U,q,G,H,V,N.x,N.y)&&h8(N.prev,N,N.next)>=0)return!1;N=N.prevZ}while(z&&z.z<=_){if(z.x>=D&&z.x<=R&&z.y>=O&&z.y<=E&&z!==W&&z!==X&&O9(K,U,q,G,H,V,z.x,z.y)&&h8(z.prev,z,z.next)>=0)return!1;z=z.nextZ}return!0}function fH(J,Z,Q){let $=J;do{let W=$.prev,Y=$.next.next;if(!AJ(W,Y)&&OW(W,$,$.next,Y)&&Q7(W,Y)&&Q7(Y,W))Z.push(W.i/Q|0),Z.push($.i/Q|0),Z.push(Y.i/Q|0),$7($),$7($.next),$=J=Y;$=$.next}while($!==J);return x6($)}function xH(J,Z,Q,$,W,Y){let X=J;do{let K=X.next.next;while(K!==X.prev){if(X.i!==K.i&&cH(X,K)){let q=RW(X,K);X=x6(X,X.next),q=x6(q,q.next),Z7(X,Z,Q,$,W,Y,0),Z7(q,Z,Q,$,W,Y,0);return}K=K.next}X=X.next}while(X!==J)}function hH(J,Z,Q,$){let W=[],Y,X,K,q,H;for(Y=0,X=Z.length;Y<X;Y++){if(K=Z[Y]*$,q=Y<X-1?Z[Y+1]*$:J.length,H=NW(J,K,q,$,!1),H===H.next)H.steiner=!0;W.push(dH(H))}W.sort(bH);for(Y=0;Y<W.length;Y++)Q=pH(W[Y],Q);return Q}function bH(J,Z){return J.x-Z.x}function pH(J,Z){let Q=gH(J,Z);if(!Q)return Z;let $=RW(Q,J);return x6($,$.next),x6(Q,Q.next)}function gH(J,Z){let Q=Z,$=-1/0,W,Y=J.x,X=J.y;do{if(X<=Q.y&&X>=Q.next.y&&Q.next.y!==Q.y){let V=Q.x+(X-Q.y)*(Q.next.x-Q.x)/(Q.next.y-Q.y);if(V<=Y&&V>$){if($=V,W=Q.x<Q.next.x?Q:Q.next,V===Y)return W}}Q=Q.next}while(Q!==Z);if(!W)return null;let K=W,q=W.x,H=W.y,U=1/0,G;Q=W;do{if(Y>=Q.x&&Q.x>=q&&Y!==Q.x&&O9(X<H?Y:$,X,q,H,X<H?$:Y,X,Q.x,Q.y)){if(G=Math.abs(X-Q.y)/(Y-Q.x),Q7(Q,J)&&(G<U||G===U&&(Q.x>W.x||Q.x===W.x&&uH(W,Q))))W=Q,U=G}Q=Q.next}while(Q!==K);return W}function uH(J,Z){return h8(J.prev,J,Z.prev)<0&&h8(Z.next,J,J.next)<0}function mH(J,Z,Q,$){let W=J;do{if(W.z===0)W.z=PZ(W.x,W.y,Z,Q,$);W.prevZ=W.prev,W.nextZ=W.next,W=W.next}while(W!==J);W.prevZ.nextZ=null,W.prevZ=null,lH(W)}function lH(J){let Z,Q,$,W,Y,X,K,q,H=1;do{Q=J,J=null,Y=null,X=0;while(Q){X++,$=Q,K=0;for(Z=0;Z<H;Z++)if(K++,$=$.nextZ,!$)break;q=H;while(K>0||q>0&&$){if(K!==0&&(q===0||!$||Q.z<=$.z))W=Q,Q=Q.nextZ,K--;else W=$,$=$.nextZ,q--;if(Y)Y.nextZ=W;else J=W;W.prevZ=Y,Y=W}Q=$}Y.nextZ=null,H*=2}while(X>1);return J}function PZ(J,Z,Q,$,W){return J=(J-Q)*W|0,Z=(Z-$)*W|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Z=(Z|Z<<8)&16711935,Z=(Z|Z<<4)&252645135,Z=(Z|Z<<2)&858993459,Z=(Z|Z<<1)&1431655765,J|Z<<1}function dH(J){let Z=J,Q=J;do{if(Z.x<Q.x||Z.x===Q.x&&Z.y<Q.y)Q=Z;Z=Z.next}while(Z!==J);return Q}function O9(J,Z,Q,$,W,Y,X,K){return(W-X)*(Z-K)>=(J-X)*(Y-K)&&(J-X)*($-K)>=(Q-X)*(Z-K)&&(Q-X)*(Y-K)>=(W-X)*($-K)}function cH(J,Z){return J.next.i!==Z.i&&J.prev.i!==Z.i&&!nH(J,Z)&&(Q7(J,Z)&&Q7(Z,J)&&sH(J,Z)&&(h8(J.prev,J,Z.prev)||h8(J,Z.prev,Z))||AJ(J,Z)&&h8(J.prev,J,J.next)>0&&h8(Z.prev,Z,Z.next)>0)}function h8(J,Z,Q){return(Z.y-J.y)*(Q.x-Z.x)-(Z.x-J.x)*(Q.y-Z.y)}function AJ(J,Z){return J.x===Z.x&&J.y===Z.y}function OW(J,Z,Q,$){let W=$J(h8(J,Z,Q)),Y=$J(h8(J,Z,$)),X=$J(h8(Q,$,J)),K=$J(h8(Q,$,Z));if(W!==Y&&X!==K)return!0;if(W===0&&QJ(J,Q,Z))return!0;if(Y===0&&QJ(J,$,Z))return!0;if(X===0&&QJ(Q,J,$))return!0;if(K===0&&QJ(Q,Z,$))return!0;return!1}function QJ(J,Z,Q){return Z.x<=Math.max(J.x,Q.x)&&Z.x>=Math.min(J.x,Q.x)&&Z.y<=Math.max(J.y,Q.y)&&Z.y>=Math.min(J.y,Q.y)}function $J(J){return J>0?1:J<0?-1:0}function nH(J,Z){let Q=J;do{if(Q.i!==J.i&&Q.next.i!==J.i&&Q.i!==Z.i&&Q.next.i!==Z.i&&OW(Q,Q.next,J,Z))return!0;Q=Q.next}while(Q!==J);return!1}function Q7(J,Z){return h8(J.prev,J,J.next)<0?h8(J,Z,J.next)>=0&&h8(J,J.prev,Z)>=0:h8(J,Z,J.prev)<0||h8(J,J.next,Z)<0}function sH(J,Z){let Q=J,$=!1,W=(J.x+Z.x)/2,Y=(J.y+Z.y)/2;do{if(Q.y>Y!==Q.next.y>Y&&Q.next.y!==Q.y&&W<(Q.next.x-Q.x)*(Y-Q.y)/(Q.next.y-Q.y)+Q.x)$=!$;Q=Q.next}while(Q!==J);return $}function RW(J,Z){let Q=new AZ(J.i,J.x,J.y),$=new AZ(Z.i,Z.x,Z.y),W=J.next,Y=Z.prev;return J.next=Z,Z.prev=J,Q.next=W,W.prev=Q,$.next=Q,Q.prev=$,Y.next=$,$.prev=Y,$}function L$(J,Z,Q,$){let W=new AZ(J,Z,Q);if(!$)W.prev=W,W.next=W;else W.next=$.next,W.prev=$,$.next.prev=W,$.next=W;return W}function $7(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function AZ(J,Z,Q){this.i=J,this.x=Z,this.y=Q,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function iH(J,Z,Q,$){let W=0;for(let Y=Z,X=Q-$;Y<Q;Y+=$)W+=(J[X]-J[Y])*(J[Y+1]+J[X+1]),X=Y;return W}class N6{static area(J){let Z=J.length,Q=0;for(let $=Z-1,W=0;W<Z;$=W++)Q+=J[$].x*J[W].y-J[W].x*J[$].y;return Q*0.5}static isClockWise(J){return N6.area(J)<0}static triangulateShape(J,Z){let Q=[],$=[],W=[];C$(J),P$(Q,J);let Y=J.length;Z.forEach(C$);for(let K=0;K<Z.length;K++)$.push(Y),Y+=Z[K].length,P$(Q,Z[K]);let X=vH.triangulate(Q,$);for(let K=0;K<X.length;K+=3)W.push(X.slice(K,K+3));return W}}function C$(J){let Z=J.length;if(Z>2&&J[Z-1].equals(J[0]))J.pop()}function P$(J,Z){for(let Q=0;Q<Z.length;Q++)J.push(Z[Q].x),J.push(Z[Q].y)}class U7 extends M8{constructor(J=new L6([new e(0.5,0.5),new e(-0.5,0.5),new e(-0.5,-0.5),new e(0.5,-0.5)]),Z={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Z},J=Array.isArray(J)?J:[J];let Q=this,$=[],W=[];for(let X=0,K=J.length;X<K;X++){let q=J[X];Y(q)}this.setAttribute("position",new Z8($,3)),this.setAttribute("uv",new Z8(W,2)),this.computeVertexNormals();function Y(X){let K=[],q=Z.curveSegments!==void 0?Z.curveSegments:12,H=Z.steps!==void 0?Z.steps:1,U=Z.depth!==void 0?Z.depth:1,G=Z.bevelEnabled!==void 0?Z.bevelEnabled:!0,V=Z.bevelThickness!==void 0?Z.bevelThickness:0.2,D=Z.bevelSize!==void 0?Z.bevelSize:V-0.1,O=Z.bevelOffset!==void 0?Z.bevelOffset:0,R=Z.bevelSegments!==void 0?Z.bevelSegments:3,E=Z.extrudePath,F=Z.UVGenerator!==void 0?Z.UVGenerator:oH,_,N=!1,z,A,P,C;if(E)_=E.getSpacedPoints(H),N=!0,G=!1,z=E.computeFrenetFrames(H,!1),A=new k,P=new k,C=new k;if(!G)R=0,V=0,D=0,O=0;let S=X.extractPoints(q),L=S.shape,M=S.holes;if(!N6.isClockWise(L)){L=L.reverse();for(let K0=0,M0=M.length;K0<M0;K0++){let v=M[K0];if(N6.isClockWise(v))M[K0]=v.reverse()}}let j=N6.triangulateShape(L,M),y=L;for(let K0=0,M0=M.length;K0<M0;K0++){let v=M[K0];L=L.concat(v)}function h(K0,M0,v){if(!M0)console.error("THREE.ExtrudeGeometry: vec does not exist");return K0.clone().addScaledVector(M0,v)}let s=L.length,n=j.length;function q0(K0,M0,v){let k0,E0,f0,G0=K0.x-M0.x,r=K0.y-M0.y,$0=v.x-K0.x,Q0=v.y-K0.y,w=G0*G0+r*r,B=G0*Q0-r*$0;if(Math.abs(B)>Number.EPSILON){let b=Math.sqrt(w),i=Math.sqrt($0*$0+Q0*Q0),a=M0.x-r/b,o=M0.y+G0/b,x0=v.x-Q0/i,B0=v.y+$0/i,T0=((x0-a)*Q0-(B0-o)*$0)/(G0*Q0-r*$0);k0=a+G0*T0-K0.x,E0=o+r*T0-K0.y;let e0=k0*k0+E0*E0;if(e0<=2)return new e(k0,E0);else f0=Math.sqrt(e0/2)}else{let b=!1;if(G0>Number.EPSILON){if($0>Number.EPSILON)b=!0}else if(G0<-Number.EPSILON){if($0<-Number.EPSILON)b=!0}else if(Math.sign(r)===Math.sign(Q0))b=!0;if(b)k0=-r,E0=G0,f0=Math.sqrt(w);else k0=G0,E0=r,f0=Math.sqrt(w/2)}return new e(k0/f0,E0/f0)}let l=[];for(let K0=0,M0=y.length,v=M0-1,k0=K0+1;K0<M0;K0++,v++,k0++){if(v===M0)v=0;if(k0===M0)k0=0;l[K0]=q0(y[K0],y[v],y[k0])}let J0=[],_0,b0=l.concat();for(let K0=0,M0=M.length;K0<M0;K0++){let v=M[K0];_0=[];for(let k0=0,E0=v.length,f0=E0-1,G0=k0+1;k0<E0;k0++,f0++,G0++){if(f0===E0)f0=0;if(G0===E0)G0=0;_0[k0]=q0(v[k0],v[f0],v[G0])}J0.push(_0),b0=b0.concat(_0)}for(let K0=0;K0<R;K0++){let M0=K0/R,v=V*Math.cos(M0*Math.PI/2),k0=D*Math.sin(M0*Math.PI/2)+O;for(let E0=0,f0=y.length;E0<f0;E0++){let G0=h(y[E0],l[E0],k0);S0(G0.x,G0.y,-v)}for(let E0=0,f0=M.length;E0<f0;E0++){let G0=M[E0];_0=J0[E0];for(let r=0,$0=G0.length;r<$0;r++){let Q0=h(G0[r],_0[r],k0);S0(Q0.x,Q0.y,-v)}}}let t0=D+O;for(let K0=0;K0<s;K0++){let M0=G?h(L[K0],b0[K0],t0):L[K0];if(!N)S0(M0.x,M0.y,0);else P.copy(z.normals[0]).multiplyScalar(M0.x),A.copy(z.binormals[0]).multiplyScalar(M0.y),C.copy(_[0]).add(P).add(A),S0(C.x,C.y,C.z)}for(let K0=1;K0<=H;K0++)for(let M0=0;M0<s;M0++){let v=G?h(L[M0],b0[M0],t0):L[M0];if(!N)S0(v.x,v.y,U/H*K0);else P.copy(z.normals[K0]).multiplyScalar(v.x),A.copy(z.binormals[K0]).multiplyScalar(v.y),C.copy(_[K0]).add(P).add(A),S0(C.x,C.y,C.z)}for(let K0=R-1;K0>=0;K0--){let M0=K0/R,v=V*Math.cos(M0*Math.PI/2),k0=D*Math.sin(M0*Math.PI/2)+O;for(let E0=0,f0=y.length;E0<f0;E0++){let G0=h(y[E0],l[E0],k0);S0(G0.x,G0.y,U+v)}for(let E0=0,f0=M.length;E0<f0;E0++){let G0=M[E0];_0=J0[E0];for(let r=0,$0=G0.length;r<$0;r++){let Q0=h(G0[r],_0[r],k0);if(!N)S0(Q0.x,Q0.y,U+v);else S0(Q0.x,Q0.y+_[H-1].y,_[H-1].x+v)}}}Z0(),F0();function Z0(){let K0=$.length/3;if(G){let M0=0,v=s*M0;for(let k0=0;k0<n;k0++){let E0=j[k0];L0(E0[2]+v,E0[1]+v,E0[0]+v)}M0=H+R*2,v=s*M0;for(let k0=0;k0<n;k0++){let E0=j[k0];L0(E0[0]+v,E0[1]+v,E0[2]+v)}}else{for(let M0=0;M0<n;M0++){let v=j[M0];L0(v[2],v[1],v[0])}for(let M0=0;M0<n;M0++){let v=j[M0];L0(v[0]+s*H,v[1]+s*H,v[2]+s*H)}}Q.addGroup(K0,$.length/3-K0,0)}function F0(){let K0=$.length/3,M0=0;p0(y,M0),M0+=y.length;for(let v=0,k0=M.length;v<k0;v++){let E0=M[v];p0(E0,M0),M0+=E0.length}Q.addGroup(K0,$.length/3-K0,1)}function p0(K0,M0){let v=K0.length;while(--v>=0){let k0=v,E0=v-1;if(E0<0)E0=K0.length-1;for(let f0=0,G0=H+R*2;f0<G0;f0++){let r=s*f0,$0=s*(f0+1),Q0=M0+k0+r,w=M0+E0+r,B=M0+E0+$0,b=M0+k0+$0;c0(Q0,w,B,b)}}}function S0(K0,M0,v){K.push(K0),K.push(M0),K.push(v)}function L0(K0,M0,v){W8(K0),W8(M0),W8(v);let k0=$.length/3,E0=F.generateTopUV(Q,$,k0-3,k0-2,k0-1);s0(E0[0]),s0(E0[1]),s0(E0[2])}function c0(K0,M0,v,k0){W8(K0),W8(M0),W8(k0),W8(M0),W8(v),W8(k0);let E0=$.length/3,f0=F.generateSideWallUV(Q,$,E0-6,E0-3,E0-2,E0-1);s0(f0[0]),s0(f0[1]),s0(f0[3]),s0(f0[1]),s0(f0[2]),s0(f0[3])}function W8(K0){$.push(K[K0*3+0]),$.push(K[K0*3+1]),$.push(K[K0*3+2])}function s0(K0){W.push(K0.x),W.push(K0.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Z=this.parameters.shapes,Q=this.parameters.options;return aH(Z,Q,J)}static fromJSON(J,Z){let Q=[];for(let W=0,Y=J.shapes.length;W<Y;W++){let X=Z[J.shapes[W]];Q.push(X)}let $=J.options.extrudePath;if($!==void 0)J.options.extrudePath=new UJ[$.type]().fromJSON($);return new U7(Q,J.options)}}var oH={generateTopUV:function(J,Z,Q,$,W){let Y=Z[Q*3],X=Z[Q*3+1],K=Z[$*3],q=Z[$*3+1],H=Z[W*3],U=Z[W*3+1];return[new e(Y,X),new e(K,q),new e(H,U)]},generateSideWallUV:function(J,Z,Q,$,W,Y){let X=Z[Q*3],K=Z[Q*3+1],q=Z[Q*3+2],H=Z[$*3],U=Z[$*3+1],G=Z[$*3+2],V=Z[W*3],D=Z[W*3+1],O=Z[W*3+2],R=Z[Y*3],E=Z[Y*3+1],F=Z[Y*3+2];if(Math.abs(K-U)<Math.abs(X-H))return[new e(X,1-q),new e(H,1-G),new e(V,1-O),new e(R,1-F)];else return[new e(K,1-q),new e(U,1-G),new e(D,1-O),new e(E,1-F)]}};function aH(J,Z,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,W=J.length;$<W;$++){let Y=J[$];Q.shapes.push(Y.uuid)}else Q.shapes.push(J.uuid);if(Q.options=Object.assign({},Z),Z.extrudePath!==void 0)Q.options.extrudePath=Z.extrudePath.toJSON();return Q}class IJ extends q7{constructor(J=1,Z=0){let Q=(1+Math.sqrt(5))/2,$=[-1,Q,0,1,Q,0,-1,-Q,0,1,-Q,0,0,-1,Q,0,1,Q,0,-1,-Q,0,1,-Q,Q,0,-1,Q,0,1,-Q,0,-1,-Q,0,1],W=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super($,W,J,Z);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Z}}static fromJSON(J){return new IJ(J.radius,J.detail)}}class V7 extends q7{constructor(J=1,Z=0){let Q=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],$=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(Q,$,J,Z);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Z}}static fromJSON(J){return new V7(J.radius,J.detail)}}class _9 extends M8{constructor(J=0.5,Z=1,Q=32,$=1,W=0,Y=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Z,thetaSegments:Q,phiSegments:$,thetaStart:W,thetaLength:Y},Q=Math.max(3,Q),$=Math.max(1,$);let X=[],K=[],q=[],H=[],U=J,G=(Z-J)/$,V=new k,D=new e;for(let O=0;O<=$;O++){for(let R=0;R<=Q;R++){let E=W+R/Q*Y;V.x=U*Math.cos(E),V.y=U*Math.sin(E),K.push(V.x,V.y,V.z),q.push(0,0,1),D.x=(V.x/Z+1)/2,D.y=(V.y/Z+1)/2,H.push(D.x,D.y)}U+=G}for(let O=0;O<$;O++){let R=O*(Q+1);for(let E=0;E<Q;E++){let F=E+R,_=F,N=F+Q+1,z=F+Q+2,A=F+1;X.push(_,N,A),X.push(N,z,A)}}this.setIndex(X),this.setAttribute("position",new Z8(K,3)),this.setAttribute("normal",new Z8(q,3)),this.setAttribute("uv",new Z8(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new _9(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class kJ extends M8{constructor(J=new L6([new e(0,0.5),new e(-0.5,-0.5),new e(0.5,-0.5)]),Z=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Z};let Q=[],$=[],W=[],Y=[],X=0,K=0;if(Array.isArray(J)===!1)q(J);else for(let H=0;H<J.length;H++)q(J[H]),this.addGroup(X,K,H),X+=K,K=0;this.setIndex(Q),this.setAttribute("position",new Z8($,3)),this.setAttribute("normal",new Z8(W,3)),this.setAttribute("uv",new Z8(Y,2));function q(H){let U=$.length/3,G=H.extractPoints(Z),V=G.shape,D=G.holes;if(N6.isClockWise(V)===!1)V=V.reverse();for(let R=0,E=D.length;R<E;R++){let F=D[R];if(N6.isClockWise(F)===!0)D[R]=F.reverse()}let O=N6.triangulateShape(V,D);for(let R=0,E=D.length;R<E;R++){let F=D[R];V=V.concat(F)}for(let R=0,E=V.length;R<E;R++){let F=V[R];$.push(F.x,F.y,0),W.push(0,0,1),Y.push(F.x,F.y)}for(let R=0,E=O.length;R<E;R++){let F=O[R],_=F[0]+U,N=F[1]+U,z=F[2]+U;Q.push(_,N,z),K+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Z=this.parameters.shapes;return rH(Z,J)}static fromJSON(J,Z){let Q=[];for(let $=0,W=J.shapes.length;$<W;$++){let Y=Z[J.shapes[$]];Q.push(Y)}return new kJ(Q,J.curveSegments)}}function rH(J,Z){if(Z.shapes=[],Array.isArray(J))for(let Q=0,$=J.length;Q<$;Q++){let W=J[Q];Z.shapes.push(W.uuid)}else Z.shapes.push(J.uuid);return Z}class o0 extends M8{constructor(J=1,Z=32,Q=16,$=0,W=Math.PI*2,Y=0,X=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Z,heightSegments:Q,phiStart:$,phiLength:W,thetaStart:Y,thetaLength:X},Z=Math.max(3,Math.floor(Z)),Q=Math.max(2,Math.floor(Q));let K=Math.min(Y+X,Math.PI),q=0,H=[],U=new k,G=new k,V=[],D=[],O=[],R=[];for(let E=0;E<=Q;E++){let F=[],_=E/Q,N=0;if(E===0&&Y===0)N=0.5/Z;else if(E===Q&&K===Math.PI)N=-0.5/Z;for(let z=0;z<=Z;z++){let A=z/Z;U.x=-J*Math.cos($+A*W)*Math.sin(Y+_*X),U.y=J*Math.cos(Y+_*X),U.z=J*Math.sin($+A*W)*Math.sin(Y+_*X),D.push(U.x,U.y,U.z),G.copy(U).normalize(),O.push(G.x,G.y,G.z),R.push(A+N,1-_),F.push(q++)}H.push(F)}for(let E=0;E<Q;E++)for(let F=0;F<Z;F++){let _=H[E][F+1],N=H[E][F],z=H[E+1][F],A=H[E+1][F+1];if(E!==0||Y>0)V.push(_,N,A);if(E!==Q-1||K<Math.PI)V.push(N,z,A)}this.setIndex(V),this.setAttribute("position",new Z8(D,3)),this.setAttribute("normal",new Z8(O,3)),this.setAttribute("uv",new Z8(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new o0(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class F8 extends M8{constructor(J=1,Z=0.4,Q=12,$=48,W=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Z,radialSegments:Q,tubularSegments:$,arc:W},Q=Math.floor(Q),$=Math.floor($);let Y=[],X=[],K=[],q=[],H=new k,U=new k,G=new k;for(let V=0;V<=Q;V++)for(let D=0;D<=$;D++){let O=D/$*W,R=V/Q*Math.PI*2;U.x=(J+Z*Math.cos(R))*Math.cos(O),U.y=(J+Z*Math.cos(R))*Math.sin(O),U.z=Z*Math.sin(R),X.push(U.x,U.y,U.z),H.x=J*Math.cos(O),H.y=J*Math.sin(O),G.subVectors(U,H).normalize(),K.push(G.x,G.y,G.z),q.push(D/$),q.push(V/Q)}for(let V=1;V<=Q;V++)for(let D=1;D<=$;D++){let O=($+1)*V+D-1,R=($+1)*(V-1)+D-1,E=($+1)*(V-1)+D,F=($+1)*V+D;Y.push(O,R,F),Y.push(R,E,F)}this.setIndex(Y),this.setAttribute("position",new Z8(X,3)),this.setAttribute("normal",new Z8(K,3)),this.setAttribute("uv",new Z8(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new F8(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class L9 extends M8{constructor(J=new cZ(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),Z=64,Q=1,$=8,W=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Z,radius:Q,radialSegments:$,closed:W};let Y=J.computeFrenetFrames(Z,W);this.tangents=Y.tangents,this.normals=Y.normals,this.binormals=Y.binormals;let X=new k,K=new k,q=new e,H=new k,U=[],G=[],V=[],D=[];O(),this.setIndex(D),this.setAttribute("position",new Z8(U,3)),this.setAttribute("normal",new Z8(G,3)),this.setAttribute("uv",new Z8(V,2));function O(){for(let _=0;_<Z;_++)R(_);R(W===!1?Z:0),F(),E()}function R(_){H=J.getPointAt(_/Z,H);let N=Y.normals[_],z=Y.binormals[_];for(let A=0;A<=$;A++){let P=A/$*Math.PI*2,C=Math.sin(P),S=-Math.cos(P);K.x=S*N.x+C*z.x,K.y=S*N.y+C*z.y,K.z=S*N.z+C*z.z,K.normalize(),G.push(K.x,K.y,K.z),X.x=H.x+Q*K.x,X.y=H.y+Q*K.y,X.z=H.z+Q*K.z,U.push(X.x,X.y,X.z)}}function E(){for(let _=1;_<=Z;_++)for(let N=1;N<=$;N++){let z=($+1)*(_-1)+(N-1),A=($+1)*_+(N-1),P=($+1)*_+N,C=($+1)*(_-1)+N;D.push(z,A,C),D.push(A,P,C)}}function F(){for(let _=0;_<=Z;_++)for(let N=0;N<=$;N++)q.x=_/Z,q.y=N/$,V.push(q.x,q.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new L9(new UJ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class sZ extends b8{static get type(){return"RawShaderMaterial"}constructor(J){super(J);this.isRawShaderMaterial=!0}}class P0 extends Z6{static get type(){return"MeshStandardMaterial"}constructor(J){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new H0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new c5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}function WJ(J,Z,Q){if(!J||!Q&&J.constructor===Z)return J;if(typeof Z.BYTES_PER_ELEMENT==="number")return new Z(J);return Array.prototype.slice.call(J)}function tH(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class G7{constructor(J,Z,Q,$){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=$!==void 0?$:new Z.constructor(Q),this.sampleValues=Z,this.valueSize=Q,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Z=this.parameterPositions,Q=this._cachedIndex,$=Z[Q],W=Z[Q-1];Q:{J:{let Y;Z:{$:if(!(J<$)){for(let X=Q+2;;){if($===void 0){if(J<W)break $;return Q=Z.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}if(Q===X)break;if(W=$,$=Z[++Q],J<$)break J}Y=Z.length;break Z}if(!(J>=W)){let X=Z[1];if(J<X)Q=2,W=X;for(let K=Q-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Q===K)break;if($=W,W=Z[--Q-1],J>=W)break J}Y=Q,Q=0;break Z}break Q}while(Q<Y){let X=Q+Y>>>1;if(J<Z[X])Y=X;else Q=X+1}if($=Z[Q],W=Z[Q-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===void 0)return Q=Z.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}this._cachedIndex=Q,this.intervalChanged_(Q,W,$)}return this.interpolate_(Q,W,J,$)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Z=this.resultBuffer,Q=this.sampleValues,$=this.valueSize,W=J*$;for(let Y=0;Y!==$;++Y)Z[Y]=Q[W+Y];return Z}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class MW extends G7{constructor(J,Z,Q,$){super(J,Z,Q,$);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Z,Q){let $=this.parameterPositions,W=J-2,Y=J+1,X=$[W],K=$[Y];if(X===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,X=2*Z-Q;break;case 2402:W=$.length-2,X=Z+$[W]-$[W+1];break;default:W=J,X=Q}if(K===void 0)switch(this.getSettings_().endingEnd){case 2401:Y=J,K=2*Q-Z;break;case 2402:Y=1,K=Q+$[1]-$[0];break;default:Y=J-1,K=Z}let q=(Q-Z)*0.5,H=this.valueSize;this._weightPrev=q/(Z-X),this._weightNext=q/(K-Q),this._offsetPrev=W*H,this._offsetNext=Y*H}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,K=J*X,q=K-X,H=this._offsetPrev,U=this._offsetNext,G=this._weightPrev,V=this._weightNext,D=(Q-Z)/($-Z),O=D*D,R=O*D,E=-G*R+2*G*O-G*D,F=(1+G)*R+(-1.5-2*G)*O+(-0.5+G)*D+1,_=(-1-V)*R+(1.5+V)*O+0.5*D,N=V*R-V*O;for(let z=0;z!==X;++z)W[z]=E*Y[H+z]+F*Y[q+z]+_*Y[K+z]+N*Y[U+z];return W}}class zW extends G7{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,K=J*X,q=K-X,H=(Q-Z)/($-Z),U=1-H;for(let G=0;G!==X;++G)W[G]=Y[q+G]*U+Y[K+G]*H;return W}}class BW extends G7{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J){return this.copySampleValue_(J-1)}}class n5{constructor(J,Z,Q,$){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Z===void 0||Z.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=WJ(Z,this.TimeBufferType),this.values=WJ(Q,this.ValueBufferType),this.setInterpolation($||this.DefaultInterpolation)}static toJSON(J){let Z=J.constructor,Q;if(Z.toJSON!==this.toJSON)Q=Z.toJSON(J);else{Q={name:J.name,times:WJ(J.times,Array),values:WJ(J.values,Array)};let $=J.getInterpolation();if($!==J.DefaultInterpolation)Q.interpolation=$}return Q.type=J.ValueTypeName,Q}InterpolantFactoryMethodDiscrete(J){return new BW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new zW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new MW(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Z;switch(J){case 2300:Z=this.InterpolantFactoryMethodDiscrete;break;case 2301:Z=this.InterpolantFactoryMethodLinear;break;case 2302:Z=this.InterpolantFactoryMethodSmooth;break}if(Z===void 0){let Q="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Q);return console.warn("THREE.KeyframeTrack:",Q),this}return this.createInterpolant=Z,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Z=this.times;for(let Q=0,$=Z.length;Q!==$;++Q)Z[Q]+=J}return this}scale(J){if(J!==1){let Z=this.times;for(let Q=0,$=Z.length;Q!==$;++Q)Z[Q]*=J}return this}trim(J,Z){let Q=this.times,$=Q.length,W=0,Y=$-1;while(W!==$&&Q[W]<J)++W;while(Y!==-1&&Q[Y]>Z)--Y;if(++Y,W!==0||Y!==$){if(W>=Y)Y=Math.max(Y,1),W=Y-1;let X=this.getValueSize();this.times=Q.slice(W,Y),this.values=this.values.slice(W*X,Y*X)}return this}validate(){let J=!0,Z=this.getValueSize();if(Z-Math.floor(Z)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let Q=this.times,$=this.values,W=Q.length;if(W===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let Y=null;for(let X=0;X!==W;X++){let K=Q[X];if(typeof K==="number"&&isNaN(K)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,X,K),J=!1;break}if(Y!==null&&Y>K){console.error("THREE.KeyframeTrack: Out of order keys.",this,X,K,Y),J=!1;break}Y=K}if($!==void 0){if(tH($))for(let X=0,K=$.length;X!==K;++X){let q=$[X];if(isNaN(q)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,X,q),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Z=this.values.slice(),Q=this.getValueSize(),$=this.getInterpolation()===2302,W=J.length-1,Y=1;for(let X=1;X<W;++X){let K=!1,q=J[X],H=J[X+1];if(q!==H&&(X!==1||q!==J[0]))if(!$){let U=X*Q,G=U-Q,V=U+Q;for(let D=0;D!==Q;++D){let O=Z[U+D];if(O!==Z[G+D]||O!==Z[V+D]){K=!0;break}}}else K=!0;if(K){if(X!==Y){J[Y]=J[X];let U=X*Q,G=Y*Q;for(let V=0;V!==Q;++V)Z[G+V]=Z[U+V]}++Y}}if(W>0){J[Y]=J[W];for(let X=W*Q,K=Y*Q,q=0;q!==Q;++q)Z[K+q]=Z[X+q];++Y}if(Y!==J.length)this.times=J.slice(0,Y),this.values=Z.slice(0,Y*Q);else this.times=J,this.values=Z;return this}clone(){let J=this.times.slice(),Z=this.values.slice(),$=new this.constructor(this.name,J,Z);return $.createInterpolant=this.createInterpolant,$}}n5.prototype.TimeBufferType=Float32Array;n5.prototype.ValueBufferType=Float32Array;n5.prototype.DefaultInterpolation=2301;class C9 extends n5{constructor(J,Z,Q){super(J,Z,Q)}}C9.prototype.ValueTypeName="bool";C9.prototype.ValueBufferType=Array;C9.prototype.DefaultInterpolation=2300;C9.prototype.InterpolantFactoryMethodLinear=void 0;C9.prototype.InterpolantFactoryMethodSmooth=void 0;class _W extends n5{}_W.prototype.ValueTypeName="color";class LW extends n5{}LW.prototype.ValueTypeName="number";class CW extends G7{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,K=(Q-Z)/($-Z),q=J*X;for(let H=q+X;q!==H;q+=4)b6.slerpFlat(W,0,Y,q-X,Y,q,K);return W}}class iZ extends n5{InterpolantFactoryMethodLinear(J){return new CW(this.times,this.values,this.getValueSize(),J)}}iZ.prototype.ValueTypeName="quaternion";iZ.prototype.InterpolantFactoryMethodSmooth=void 0;class P9 extends n5{constructor(J,Z,Q){super(J,Z,Q)}}P9.prototype.ValueTypeName="string";P9.prototype.ValueBufferType=Array;P9.prototype.DefaultInterpolation=2300;P9.prototype.InterpolantFactoryMethodLinear=void 0;P9.prototype.InterpolantFactoryMethodSmooth=void 0;class PW extends n5{}PW.prototype.ValueTypeName="vector";class AW{constructor(J,Z,Q){let $=this,W=!1,Y=0,X=0,K=void 0,q=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Z,this.onError=Q,this.itemStart=function(H){if(X++,W===!1){if($.onStart!==void 0)$.onStart(H,Y,X)}W=!0},this.itemEnd=function(H){if(Y++,$.onProgress!==void 0)$.onProgress(H,Y,X);if(Y===X){if(W=!1,$.onLoad!==void 0)$.onLoad()}},this.itemError=function(H){if($.onError!==void 0)$.onError(H)},this.resolveURL=function(H){if(K)return K(H);return H},this.setURLModifier=function(H){return K=H,this},this.addHandler=function(H,U){return q.push(H,U),this},this.removeHandler=function(H){let U=q.indexOf(H);if(U!==-1)q.splice(U,2);return this},this.getHandler=function(H){for(let U=0,G=q.length;U<G;U+=2){let V=q[U],D=q[U+1];if(V.global)V.lastIndex=0;if(V.test(H))return D}return null}}}var eH=new AW;class IW{constructor(J){this.manager=J!==void 0?J:eH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Z){let Q=this;return new Promise(function($,W){Q.load(J,$,Z,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}IW.DEFAULT_MATERIAL_NAME="__DEFAULT";class wJ extends T8{constructor(J,Z=1){super();this.isLight=!0,this.type="Light",this.color=new H0(J),this.intensity=Z}dispose(){}copy(J,Z){return super.copy(J,Z),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Z=super.toJSON(J);if(Z.object.color=this.color.getHex(),Z.object.intensity=this.intensity,this.groundColor!==void 0)Z.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Z.object.distance=this.distance;if(this.angle!==void 0)Z.object.angle=this.angle;if(this.decay!==void 0)Z.object.decay=this.decay;if(this.penumbra!==void 0)Z.object.penumbra=this.penumbra;if(this.shadow!==void 0)Z.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Z.object.target=this.target.uuid;return Z}}class oZ extends wJ{constructor(J,Z,Q){super(J,Q);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(T8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H0(Z)}copy(J,Z){return super.copy(J,Z),this.groundColor.copy(J.groundColor),this}}var BZ=new N8,A$=new k,I$=new k;class aZ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new e(512,512),this.map=null,this.mapPass=null,this.matrix=new N8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new MJ,this._frameExtents=new e(1,1),this._viewportCount=1,this._viewports=[new C8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Z=this.camera,Q=this.matrix;A$.setFromMatrixPosition(J.matrixWorld),Z.position.copy(A$),I$.setFromMatrixPosition(J.target.matrixWorld),Z.lookAt(I$),Z.updateMatrixWorld(),BZ.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),this._frustum.setFromProjectionMatrix(BZ),Q.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),Q.multiply(BZ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var k$=new N8,d9=new k,_Z=new k;class kW extends aZ{constructor(){super(new H5(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new e(4,2),this._viewportCount=6,this._viewports=[new C8(2,1,1,1),new C8(0,1,1,1),new C8(3,1,1,1),new C8(1,1,1,1),new C8(3,0,1,1),new C8(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(J,Z=0){let Q=this.camera,$=this.matrix,W=J.distance||Q.far;if(W!==Q.far)Q.far=W,Q.updateProjectionMatrix();d9.setFromMatrixPosition(J.matrixWorld),Q.position.copy(d9),_Z.copy(Q.position),_Z.add(this._cubeDirections[Z]),Q.up.copy(this._cubeUps[Z]),Q.lookAt(_Z),Q.updateMatrixWorld(),$.makeTranslation(-d9.x,-d9.y,-d9.z),k$.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(k$)}}class Q6 extends wJ{constructor(J,Z,Q=0,$=2){super(J,Z);this.isPointLight=!0,this.type="PointLight",this.distance=Q,this.decay=$,this.shadow=new kW}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Z){return super.copy(J,Z),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class wW extends aZ{constructor(){super(new Y7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class rZ extends wJ{constructor(J,Z){super(J,Z);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(T8.DEFAULT_UP),this.updateMatrix(),this.target=new T8,this.shadow=new wW}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class F7{constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=w$(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Z=w$();J=(Z-this.oldTime)/1000,this.oldTime=Z,this.elapsedTime+=J}return J}}function w$(){return performance.now()}var tZ="\\[\\]\\.:\\/",Jq=new RegExp("["+tZ+"]","g"),eZ="[^"+tZ+"]",Zq="[^"+tZ.replace("\\.","")+"]",Qq=/((?:WC+[\/:])*)/.source.replace("WC",eZ),$q=/(WCOD+)?/.source.replace("WCOD",Zq),Wq=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eZ),Yq=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eZ),Xq=new RegExp("^"+Qq+$q+Wq+Yq+"$"),Kq=["material","materials","bones","map"];class TW{constructor(J,Z,Q){let $=Q||L8.parseTrackName(Z);this._targetGroup=J,this._bindings=J.subscribe_(Z,$)}getValue(J,Z){this.bind();let Q=this._targetGroup.nCachedObjects_,$=this._bindings[Q];if($!==void 0)$.getValue(J,Z)}setValue(J,Z){let Q=this._bindings;for(let $=this._targetGroup.nCachedObjects_,W=Q.length;$!==W;++$)Q[$].setValue(J,Z)}bind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,Q=J.length;Z!==Q;++Z)J[Z].bind()}unbind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,Q=J.length;Z!==Q;++Z)J[Z].unbind()}}class L8{constructor(J,Z,Q){this.path=Z,this.parsedPath=Q||L8.parseTrackName(Z),this.node=L8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Z,Q){if(!(J&&J.isAnimationObjectGroup))return new L8(J,Z,Q);else return new L8.Composite(J,Z,Q)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(Jq,"")}static parseTrackName(J){let Z=Xq.exec(J);if(Z===null)throw Error("PropertyBinding: Cannot parse trackName: "+J);let Q={nodeName:Z[2],objectName:Z[3],objectIndex:Z[4],propertyName:Z[5],propertyIndex:Z[6]},$=Q.nodeName&&Q.nodeName.lastIndexOf(".");if($!==void 0&&$!==-1){let W=Q.nodeName.substring($+1);if(Kq.indexOf(W)!==-1)Q.nodeName=Q.nodeName.substring(0,$),Q.objectName=W}if(Q.propertyName===null||Q.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+J);return Q}static findNode(J,Z){if(Z===void 0||Z===""||Z==="."||Z===-1||Z===J.name||Z===J.uuid)return J;if(J.skeleton){let Q=J.skeleton.getBoneByName(Z);if(Q!==void 0)return Q}if(J.children){let Q=function(W){for(let Y=0;Y<W.length;Y++){let X=W[Y];if(X.name===Z||X.uuid===Z)return X;let K=Q(X.children);if(K)return K}return null},$=Q(J.children);if($)return $}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Z){J[Z]=this.targetObject[this.propertyName]}_getValue_array(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)J[Z++]=Q[$]}_getValue_arrayElement(J,Z){J[Z]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Z){this.resolvedProperty.toArray(J,Z)}_setValue_direct(J,Z){this.targetObject[this.propertyName]=J[Z]}_setValue_direct_setNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++]}_setValue_array_setNeedsUpdate(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z]}_setValue_arrayElement_setNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Z){this.resolvedProperty.fromArray(J,Z)}_setValue_fromArray_setNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Z){this.bind(),this.getValue(J,Z)}_setValue_unbound(J,Z){this.bind(),this.setValue(J,Z)}bind(){let J=this.node,Z=this.parsedPath,Q=Z.objectName,$=Z.propertyName,W=Z.propertyIndex;if(!J)J=L8.findNode(this.rootNode,Z.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Q){let q=Z.objectIndex;switch(Q){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let H=0;H<J.length;H++)if(J[H].name===q){q=H;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Q]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Q]}if(q!==void 0){if(J[q]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[q]}}let Y=J[$];if(Y===void 0){let q=Z.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+q+"."+$+" but it wasn't found.",J);return}let X=this.Versioning.None;if(this.targetObject=J,J.needsUpdate!==void 0)X=this.Versioning.NeedsUpdate;else if(J.matrixWorldNeedsUpdate!==void 0)X=this.Versioning.MatrixWorldNeedsUpdate;let K=this.BindingType.Direct;if(W!==void 0){if($==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}K=this.BindingType.ArrayElement,this.resolvedProperty=Y,this.propertyIndex=W}else if(Y.fromArray!==void 0&&Y.toArray!==void 0)K=this.BindingType.HasFromToArray,this.resolvedProperty=Y;else if(Array.isArray(Y))K=this.BindingType.EntireArray,this.resolvedProperty=Y;else this.propertyName=$;this.getValue=this.GetterByBindingType[K],this.setValue=this.SetterByBindingTypeAndVersioning[K][X]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}L8.Composite=TW;L8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};L8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};L8.prototype.GetterByBindingType=[L8.prototype._getValue_direct,L8.prototype._getValue_array,L8.prototype._getValue_arrayElement,L8.prototype._getValue_toArray];L8.prototype.SetterByBindingTypeAndVersioning=[[L8.prototype._setValue_direct,L8.prototype._setValue_direct_setNeedsUpdate,L8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[L8.prototype._setValue_array,L8.prototype._setValue_array_setNeedsUpdate,L8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[L8.prototype._setValue_arrayElement,L8.prototype._setValue_arrayElement_setNeedsUpdate,L8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[L8.prototype._setValue_fromArray,L8.prototype._setValue_fromArray_setNeedsUpdate,L8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XU=new Float32Array(1);var T$=new N8;class JQ{constructor(J,Z,Q=0,$=1/0){this.ray=new W7(J,Z),this.near=Q,this.far=$,this.camera=null,this.layers=new RJ,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Z){this.ray.set(J,Z)}setFromCamera(J,Z){if(Z.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Z.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Z).sub(this.ray.origin).normalize(),this.camera=Z;else if(Z.isOrthographicCamera)this.ray.origin.set(J.x,J.y,(Z.near+Z.far)/(Z.near-Z.far)).unproject(Z),this.ray.direction.set(0,0,-1).transformDirection(Z.matrixWorld),this.camera=Z;else console.error("THREE.Raycaster: Unsupported camera type: "+Z.type)}setFromXRController(J){return T$.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(T$),this}intersectObject(J,Z=!0,Q=[]){return IZ(J,this,Q,Z),Q.sort(S$),Q}intersectObjects(J,Z=!0,Q=[]){for(let $=0,W=J.length;$<W;$++)IZ(J[$],this,Q,Z);return Q.sort(S$),Q}}function S$(J,Z){return J.distance-Z.distance}function IZ(J,Z,Q,$){let W=!0;if(J.layers.test(Z.layers)){if(J.raycast(Z,Q)===!1)W=!1}if(W===!0&&$===!0){let Y=J.children;for(let X=0,K=Y.length;X<K;X++)IZ(Y[X],Z,Q,!0)}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";var TJ={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class A5{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var Hq=new Y7(-1,1,1,-1,0,1);class SW extends M8{constructor(){super();this.setAttribute("position",new Z8([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Z8([0,2,0,0,2,0],2))}}var qq=new SW;class m6{constructor(J){this._mesh=new t(qq,J)}dispose(){this._mesh.geometry.dispose()}render(J){J.render(this._mesh,Hq)}get material(){return this._mesh.material}set material(J){this._mesh.material=J}}class D7 extends A5{constructor(J,Z){super();if(this.textureID=Z!==void 0?Z:"tDiffuse",J instanceof b8)this.uniforms=J.uniforms,this.material=J;else if(J)this.uniforms=z6.clone(J.uniforms),this.material=new b8({name:J.name!==void 0?J.name:"unspecified",defines:Object.assign({},J.defines),uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader});this.fsQuad=new m6(this.material)}render(J,Z,Q){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=Q.texture;if(this.fsQuad.material=this.material,this.renderToScreen)J.setRenderTarget(null),this.fsQuad.render(J);else{if(J.setRenderTarget(Z),this.clear)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);this.fsQuad.render(J)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class SJ extends A5{constructor(J,Z){super();this.scene=J,this.camera=Z,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(J,Z,Q){let $=J.getContext(),W=J.state;W.buffers.color.setMask(!1),W.buffers.depth.setMask(!1),W.buffers.color.setLocked(!0),W.buffers.depth.setLocked(!0);let Y,X;if(this.inverse)Y=0,X=1;else Y=1,X=0;if(W.buffers.stencil.setTest(!0),W.buffers.stencil.setOp($.REPLACE,$.REPLACE,$.REPLACE),W.buffers.stencil.setFunc($.ALWAYS,Y,4294967295),W.buffers.stencil.setClear(X),W.buffers.stencil.setLocked(!0),J.setRenderTarget(Q),this.clear)J.clear();if(J.render(this.scene,this.camera),J.setRenderTarget(Z),this.clear)J.clear();J.render(this.scene,this.camera),W.buffers.color.setLocked(!1),W.buffers.depth.setLocked(!1),W.buffers.color.setMask(!0),W.buffers.depth.setMask(!0),W.buffers.stencil.setLocked(!1),W.buffers.stencil.setFunc($.EQUAL,1,4294967295),W.buffers.stencil.setOp($.KEEP,$.KEEP,$.KEEP),W.buffers.stencil.setLocked(!0)}}class ZQ extends A5{constructor(){super();this.needsSwap=!1}render(J){J.state.buffers.stencil.setLocked(!1),J.state.buffers.stencil.setTest(!1)}}class QQ{constructor(J,Z){if(this.renderer=J,this._pixelRatio=J.getPixelRatio(),Z===void 0){let Q=J.getSize(new e);this._width=Q.width,this._height=Q.height,Z=new Z5(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:O6}),Z.texture.name="EffectComposer.rt1"}else this._width=Z.width,this._height=Z.height;this.renderTarget1=Z,this.renderTarget2=Z.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new D7(TJ),this.copyPass.material.blending=j$,this.clock=new F7}swapBuffers(){let J=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=J}addPass(J){this.passes.push(J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(J,Z){this.passes.splice(Z,0,J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(J){let Z=this.passes.indexOf(J);if(Z!==-1)this.passes.splice(Z,1)}isLastEnabledPass(J){for(let Z=J+1;Z<this.passes.length;Z++)if(this.passes[Z].enabled)return!1;return!0}render(J){if(J===void 0)J=this.clock.getDelta();let Z=this.renderer.getRenderTarget(),Q=!1;for(let $=0,W=this.passes.length;$<W;$++){let Y=this.passes[$];if(Y.enabled===!1)continue;if(Y.renderToScreen=this.renderToScreen&&this.isLastEnabledPass($),Y.render(this.renderer,this.writeBuffer,this.readBuffer,J,Q),Y.needsSwap){if(Q){let X=this.renderer.getContext(),K=this.renderer.state.buffers.stencil;K.setFunc(X.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,J),K.setFunc(X.EQUAL,1,4294967295)}this.swapBuffers()}if(SJ!==void 0){if(Y instanceof SJ)Q=!0;else if(Y instanceof ZQ)Q=!1}}this.renderer.setRenderTarget(Z)}reset(J){if(J===void 0){let Z=this.renderer.getSize(new e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=Z.width,this._height=Z.height,J=this.renderTarget1.clone(),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=J,this.renderTarget2=J.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(J,Z){this._width=J,this._height=Z;let Q=this._width*this._pixelRatio,$=this._height*this._pixelRatio;this.renderTarget1.setSize(Q,$),this.renderTarget2.setSize(Q,$);for(let W=0;W<this.passes.length;W++)this.passes[W].setSize(Q,$)}setPixelRatio(J){this._pixelRatio=J,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $Q extends A5{constructor(J,Z,Q=null,$=null,W=null){super();this.scene=J,this.camera=Z,this.overrideMaterial=Q,this.clearColor=$,this.clearAlpha=W,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new H0}render(J,Z,Q){let $=J.autoClear;J.autoClear=!1;let W,Y;if(this.overrideMaterial!==null)Y=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)J.getClearColor(this._oldClearColor),J.setClearColor(this.clearColor,J.getClearAlpha());if(this.clearAlpha!==null)W=J.getClearAlpha(),J.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)J.clearDepth();if(J.setRenderTarget(this.renderToScreen?null:Q),this.clear===!0)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);if(J.render(this.scene,this.camera),this.clearColor!==null)J.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)J.setClearAlpha(W);if(this.overrideMaterial!==null)this.scene.overrideMaterial=Y;J.autoClear=$}}var vW={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new H0(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class l6 extends A5{constructor(J,Z,Q,$){super();this.strength=Z!==void 0?Z:1,this.radius=Q,this.threshold=$,this.resolution=J!==void 0?new e(J.x,J.y):new e(256,256),this.clearColor=new H0(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let W=Math.round(this.resolution.x/2),Y=Math.round(this.resolution.y/2);this.renderTargetBright=new Z5(W,Y,{type:O6}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let U=0;U<this.nMips;U++){let G=new Z5(W,Y,{type:O6});G.texture.name="UnrealBloomPass.h"+U,G.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(G);let V=new Z5(W,Y,{type:O6});V.texture.name="UnrealBloomPass.v"+U,V.texture.generateMipmaps=!1,this.renderTargetsVertical.push(V),W=Math.round(W/2),Y=Math.round(Y/2)}let X=vW;this.highPassUniforms=z6.clone(X.uniforms),this.highPassUniforms.luminosityThreshold.value=$,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new b8({uniforms:this.highPassUniforms,vertexShader:X.vertexShader,fragmentShader:X.fragmentShader}),this.separableBlurMaterials=[];let K=[3,5,7,9,11];W=Math.round(this.resolution.x/2),Y=Math.round(this.resolution.y/2);for(let U=0;U<this.nMips;U++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(K[U])),this.separableBlurMaterials[U].uniforms.invSize.value=new e(1/W,1/Y),W=Math.round(W/2),Y=Math.round(Y/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=Z,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let q=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=q,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let H=TJ;this.copyUniforms=z6.clone(H.uniforms),this.blendMaterial=new b8({uniforms:this.copyUniforms,vertexShader:H.vertexShader,fragmentShader:H.fragmentShader,blending:f5,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new H0,this.oldClearAlpha=1,this.basic=new B8,this.fsQuad=new m6(null)}dispose(){for(let J=0;J<this.renderTargetsHorizontal.length;J++)this.renderTargetsHorizontal[J].dispose();for(let J=0;J<this.renderTargetsVertical.length;J++)this.renderTargetsVertical[J].dispose();this.renderTargetBright.dispose();for(let J=0;J<this.separableBlurMaterials.length;J++)this.separableBlurMaterials[J].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(J,Z){let Q=Math.round(J/2),$=Math.round(Z/2);this.renderTargetBright.setSize(Q,$);for(let W=0;W<this.nMips;W++)this.renderTargetsHorizontal[W].setSize(Q,$),this.renderTargetsVertical[W].setSize(Q,$),this.separableBlurMaterials[W].uniforms.invSize.value=new e(1/Q,1/$),Q=Math.round(Q/2),$=Math.round($/2)}render(J,Z,Q,$,W){J.getClearColor(this._oldClearColor),this.oldClearAlpha=J.getClearAlpha();let Y=J.autoClear;if(J.autoClear=!1,J.setClearColor(this.clearColor,0),W)J.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this.fsQuad.material=this.basic,this.basic.map=Q.texture,J.setRenderTarget(null),J.clear(),this.fsQuad.render(J);this.highPassUniforms.tDiffuse.value=Q.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,J.setRenderTarget(this.renderTargetBright),J.clear(),this.fsQuad.render(J);let X=this.renderTargetBright;for(let K=0;K<this.nMips;K++)this.fsQuad.material=this.separableBlurMaterials[K],this.separableBlurMaterials[K].uniforms.colorTexture.value=X.texture,this.separableBlurMaterials[K].uniforms.direction.value=l6.BlurDirectionX,J.setRenderTarget(this.renderTargetsHorizontal[K]),J.clear(),this.fsQuad.render(J),this.separableBlurMaterials[K].uniforms.colorTexture.value=this.renderTargetsHorizontal[K].texture,this.separableBlurMaterials[K].uniforms.direction.value=l6.BlurDirectionY,J.setRenderTarget(this.renderTargetsVertical[K]),J.clear(),this.fsQuad.render(J),X=this.renderTargetsVertical[K];if(this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,J.setRenderTarget(this.renderTargetsHorizontal[0]),J.clear(),this.fsQuad.render(J),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,W)J.state.buffers.stencil.setTest(!0);if(this.renderToScreen)J.setRenderTarget(null),this.fsQuad.render(J);else J.setRenderTarget(Q),this.fsQuad.render(J);J.setClearColor(this._oldClearColor,this.oldClearAlpha),J.autoClear=Y}getSeperableBlurMaterial(J){let Z=[];for(let Q=0;Q<J;Q++)Z.push(0.39894*Math.exp(-0.5*Q*Q/(J*J))/J);return new b8({defines:{KERNEL_RADIUS:J},uniforms:{colorTexture:{value:null},invSize:{value:new e(0.5,0.5)},direction:{value:new e(0.5,0.5)},gaussianCoefficients:{value:Z}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(J){return new b8({defines:{NUM_MIPS:J},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}l6.BlurDirectionX=new e(1,0);l6.BlurDirectionY=new e(0,1);var jW={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class WQ extends A5{constructor(){super();let J=jW;this.uniforms=z6.clone(J.uniforms),this.material=new sZ({name:J.name,uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader}),this.fsQuad=new m6(this.material),this._outputColorSpace=null,this._toneMapping=null}render(J,Z,Q){if(this.uniforms.tDiffuse.value=Q.texture,this.uniforms.toneMappingExposure.value=J.toneMappingExposure,this._outputColorSpace!==J.outputColorSpace||this._toneMapping!==J.toneMapping){if(this._outputColorSpace=J.outputColorSpace,this._toneMapping=J.toneMapping,this.material.defines={},G8.getTransfer(this._outputColorSpace)===p$)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===y$)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===f$)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===x$)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===FJ)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===h$)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===b$)this.material.defines.NEUTRAL_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)J.setRenderTarget(null),this.fsQuad.render(J);else{if(J.setRenderTarget(Z),this.clear)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);this.fsQuad.render(J)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class YQ extends X7{constructor(){super();let J=new p8;J.deleteAttribute("uv");let Z=new P0({side:GJ}),Q=new P0,$=new Q6(16777215,900,28,2);$.position.set(0.418,16.199,0.3),this.add($);let W=new t(J,Z);W.position.set(-0.757,13.219,0.717),W.scale.set(31.713,28.305,28.591),this.add(W);let Y=new t(J,Q);Y.position.set(-10.906,2.009,1.846),Y.rotation.set(0,-0.195,0),Y.scale.set(2.328,7.905,4.651),this.add(Y);let X=new t(J,Q);X.position.set(-5.607,-0.754,-0.758),X.rotation.set(0,0.994,0),X.scale.set(1.97,1.534,3.955),this.add(X);let K=new t(J,Q);K.position.set(6.167,0.857,7.803),K.rotation.set(0,0.561,0),K.scale.set(3.927,6.285,3.687),this.add(K);let q=new t(J,Q);q.position.set(-2.017,0.018,6.124),q.rotation.set(0,0.333,0),q.scale.set(2.002,4.566,2.064),this.add(q);let H=new t(J,Q);H.position.set(2.291,-0.756,-2.621),H.rotation.set(0,-0.286,0),H.scale.set(1.546,1.552,1.496),this.add(H);let U=new t(J,Q);U.position.set(-2.193,-0.369,-5.547),U.rotation.set(0,0.516,0),U.scale.set(3.875,3.487,2.986),this.add(U);let G=new t(J,A9(50));G.position.set(-16.116,14.37,8.208),G.scale.set(0.1,2.428,2.739),this.add(G);let V=new t(J,A9(50));V.position.set(-16.109,18.021,-8.207),V.scale.set(0.1,2.425,2.751),this.add(V);let D=new t(J,A9(17));D.position.set(14.904,12.198,-1.832),D.scale.set(0.15,4.265,6.331),this.add(D);let O=new t(J,A9(43));O.position.set(-0.462,8.89,14.52),O.scale.set(4.38,5.441,0.088),this.add(O);let R=new t(J,A9(20));R.position.set(3.235,11.486,-12.541),R.scale.set(2.5,2,0.1),this.add(R);let E=new t(J,A9(100));E.position.set(0,20,0),E.scale.set(1,0.1,1),this.add(E)}dispose(){let J=new Set;this.traverse((Z)=>{if(Z.isMesh)J.add(Z.geometry),J.add(Z.material)});for(let Z of J)Z.dispose()}}function A9(J){let Z=new B8;return Z.color.setScalar(J),Z}function XQ(J,Z=!1){let Q=J[0].index!==null,$=new Set(Object.keys(J[0].attributes)),W=new Set(Object.keys(J[0].morphAttributes)),Y={},X={},K=J[0].morphTargetsRelative,q=new M8,H=0;for(let U=0;U<J.length;++U){let G=J[U],V=0;if(Q!==(G.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+U+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let D in G.attributes){if(!$.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+U+'. All geometries must have compatible attributes; make sure "'+D+'" attribute exists among all geometries, or in none of them.'),null;if(Y[D]===void 0)Y[D]=[];Y[D].push(G.attributes[D]),V++}if(V!==$.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+U+". Make sure all geometries have the same number of attributes."),null;if(K!==G.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+U+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let D in G.morphAttributes){if(!W.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+U+".  .morphAttributes must be consistent throughout all geometries."),null;if(X[D]===void 0)X[D]=[];X[D].push(G.morphAttributes[D])}if(Z){let D;if(Q)D=G.index.count;else if(G.attributes.position!==void 0)D=G.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+U+". The geometry must have either an index or a position attribute"),null;q.addGroup(H,D,U),H+=D}}if(Q){let U=0,G=[];for(let V=0;V<J.length;++V){let D=J[V].index;for(let O=0;O<D.count;++O)G.push(D.getX(O)+U);U+=J[V].attributes.position.count}q.setIndex(G)}for(let U in Y){let G=yW(Y[U]);if(!G)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+U+" attribute."),null;q.setAttribute(U,G)}for(let U in X){let G=X[U][0].length;if(G===0)break;q.morphAttributes=q.morphAttributes||{},q.morphAttributes[U]=[];for(let V=0;V<G;++V){let D=[];for(let R=0;R<X[U].length;++R)D.push(X[U][R][V]);let O=yW(D);if(!O)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+U+" morphAttribute."),null;q.morphAttributes[U].push(O)}}return q}function yW(J){let Z,Q,$,W=-1,Y=0;for(let H=0;H<J.length;++H){let U=J[H];if(Z===void 0)Z=U.array.constructor;if(Z!==U.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(Q===void 0)Q=U.itemSize;if(Q!==U.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if($===void 0)$=U.normalized;if($!==U.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(W===-1)W=U.gpuType;if(W!==U.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Y+=U.count*Q}let X=new Z(Y),K=new x8(X,Q,$),q=0;for(let H=0;H<J.length;++H){let U=J[H];if(U.isInterleavedBufferAttribute){let G=q/Q;for(let V=0,D=U.count;V<D;V++)for(let O=0;O<Q;O++){let R=U.getComponent(V,O);K.setComponent(V+G,O,R)}}else X.set(U.array,q);q+=U.count*Q}if(W!==void 0)K.gpuType=W;return K}var Uq=(J,Z,Q)=>{let $=Math.min(1,Math.max(0,(Q-J)/(Z-J)));return $*$*(3-2*$)};function $6(J,Z){let Q=Math.hypot(J,Z),$=Uq(48,95,Q);if($===0)return 0;return(Math.sin(J*0.035)*Math.cos(Z*0.03)*4+Math.sin(J*0.012+1.3)*Math.sin(Z*0.017+0.4)*8+Math.sin((J+Z)*0.08)*0.7+6)*$}function W6(J){let Z=J>>>0;return()=>{Z=Z+1831565813>>>0;let Q=Z;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}}function V5(J,Z,Q,{repeat:$,srgb:W=!0}={}){let Y=document.createElement("canvas");Y.width=J,Y.height=Z,Q(Y.getContext("2d"),J,Z);let X=new H7(Y);if(W)X.colorSpace=EJ;if(X.anisotropy=8,$)X.wrapS=X.wrapT=DJ,X.repeat.set($,$);return X}var KQ="'Jua', 'Gowun Dodum', sans-serif";function E7(J,{color:Z="#fff",bg:Q="rgba(10,14,40,0.78)",accent:$="#ffd36b",scale:W=1}={}){let X=document.createElement("canvas").getContext("2d");X.font=`64px ${KQ}`;let q=Math.ceil(X.measureText(J).width)+72,H=112,U=V5(q,H,(O)=>{O.fillStyle=Q,O.strokeStyle=$,O.lineWidth=5,O.beginPath(),O.roundRect(4,4,q-8,H-8,(H-8)/2),O.fill(),O.stroke(),O.font=`64px ${KQ}`,O.fillStyle=Z,O.textAlign="center",O.textBaseline="middle",O.fillText(J,q/2,H/2+4)}),G=new p6({map:U,color:new H0(0.78,0.78,0.78),transparent:!0,depthWrite:!1,toneMapped:!1}),V=new B9(G),D=0.0078*W;return V.scale.set(q*D,H*D,1),V.renderOrder=10,V}function fW(J,Z="#5b3a22",Q="#ffe7b0"){return V5(512,128,($,W,Y)=>{let X=$.createLinearGradient(0,0,0,Y);X.addColorStop(0,Z),X.addColorStop(1,jJ(Z,-0.35)),$.fillStyle=X,$.fillRect(0,0,W,Y),$.strokeStyle="rgba(0,0,0,0.25)";for(let K=0;K<6;K++)$.beginPath(),$.moveTo(0,20+K*18),$.bezierCurveTo(W*0.3,14+K*18,W*0.6,28+K*18,W,18+K*18),$.stroke();$.strokeStyle="#e8c27a",$.lineWidth=6,$.strokeRect(6,6,W-12,Y-12),$.font=`58px ${KQ}`,$.textAlign="center",$.textBaseline="middle",$.fillStyle=Q,$.shadowColor="rgba(255,200,100,0.8)",$.shadowBlur=14,$.fillText(J,W/2,Y/2+4,W-40)})}function jJ(J,Z){let Q=new H0(J);return Q.offsetHSL(0,0,Z*0.5),"#"+Q.getHexString()}var vJ;function d6(){if(vJ)return vJ;return vJ=V5(64,64,(J)=>{let Z=J.createRadialGradient(32,32,0,32,32,32);Z.addColorStop(0,"rgba(255,255,255,1)"),Z.addColorStop(0.35,"rgba(255,255,255,0.8)"),Z.addColorStop(1,"rgba(255,255,255,0)"),J.fillStyle=Z,J.fillRect(0,0,64,64)},{srgb:!1}),vJ}var l8=Math.PI*2,R7=Math.PI/180,C6=(J,Z)=>new k(Math.cos(J*R7)*Z,0,Math.sin(J*R7)*Z),qQ=(J,Z,Q)=>{let $=Math.sin(J*12.9898+Z*78.233+Q*37.719)*43758.5453;return $-Math.floor($)},HQ=new Map;function U0(J,Z={}){let Q=J+JSON.stringify(Z,($,W)=>W&&W.isTexture?W.uuid:W);if(!HQ.has(Q))HQ.set(Q,new P0({color:J,roughness:0.85,...Z}));return HQ.get(Q)}var A8={};function Vq(){A8.plank=V5(256,256,(J,Z,Q)=>{J.fillStyle="#e8e2d8",J.fillRect(0,0,Z,Q);let $=W6(3);for(let W=0;W<8;W++){let Y=200+Math.floor($()*40);J.fillStyle=`rgb(${Y},${Y-6},${Y-14})`,J.fillRect(W*32+1,0,30,Q),J.strokeStyle="rgba(80,50,30,0.18)";for(let X=0;X<4;X++){J.beginPath();let K=W*32+5+$()*22;J.moveTo(K,0),J.bezierCurveTo(K+4,Q*0.3,K-4,Q*0.6,K+2,Q),J.stroke()}J.fillStyle="rgba(40,25,10,0.55)",J.fillRect(W*32,0,2,Q)}}),A8.brick=V5(256,256,(J,Z,Q)=>{J.fillStyle="#d8d0c8",J.fillRect(0,0,Z,Q);let $=W6(11);for(let W=0;W<8;W++)for(let Y=-1;Y<5;Y++){let X=Y*64+W%2*32,K=150+Math.floor($()*70);J.fillStyle=`rgb(${K},${K-8},${K-12})`,J.beginPath(),J.roundRect(X+3,W*32+3,58,26,6),J.fill()}}),A8.cobble=V5(512,512,(J,Z,Q)=>{J.fillStyle="#3d4152",J.fillRect(0,0,Z,Q);let $=W6(5);for(let W=0;W<12;W++){let Y=-$()*30;while(Y<Z){let X=30+$()*26,K=105+Math.floor($()*50);J.fillStyle=`rgb(${K-10},${K-4},${K+12})`,J.beginPath(),J.roundRect(Y+3,W*42.6+3,X-6,36,12),J.fill(),Y+=X}}for(let W=0;W<160;W++){let Y=$()*Z,X=$()*Q,K=10+$()*46,q=J.createRadialGradient(Y,X,0,Y,X,K);q.addColorStop(0,`rgba(235,242,255,${0.55+$()*0.4})`),q.addColorStop(1,"rgba(235,242,255,0)"),J.fillStyle=q,J.fillRect(Y-K,X-K,K*2,K*2)}},{repeat:9}),A8.snowBump=V5(256,256,(J,Z,Q)=>{let $=J.createImageData(Z,Q),W=W6(9),Y=[];for(let K=0;K<289;K++)Y.push(W());let X=(K,q)=>Y[q%16*17+K%16];for(let K=0;K<Q;K++)for(let q=0;q<Z;q++){let H=q/Z*16,U=K/Q*16,G=Math.floor(H),V=Math.floor(U),D=H-G,O=U-V,R=D*D*(3-2*D),E=O*O*(3-2*O),F=(X(G,V)*(1-R)+X(G+1,V)*R)*(1-E)+(X(G,V+1)*(1-R)+X(G+1,V+1)*R)*E,_=Math.floor((F*0.8+W()*0.2)*255),N=(K*Z+q)*4;$.data[N]=$.data[N+1]=$.data[N+2]=_,$.data[N+3]=255}J.putImageData($,0,0)},{repeat:70,srgb:!1})}class M7{constructor(J=0.09){this.size=J,this.pos=[],this.base=[],this.phase=[],this.tmp=new H0}add(J,Z){this.pos.push(J.clone()),this.base.push(new H0(Z)),this.phase.push(Math.random()*l8)}build(J,Z=5){if(!this.pos.length)return null;let Q=new o0(this.size,10,8),$=new g6(Q,new B8({color:16777215}),this.pos.length),W=new T8;return this.pos.forEach((Y,X)=>{W.position.copy(Y),W.updateMatrix(),$.setMatrixAt(X,W.matrix),$.setColorAt(X,this.base[X].clone().multiplyScalar(Z))}),$.instanceMatrix.needsUpdate=!0,$.computeBoundingSphere(),this.mesh=$,this.intensity=Z,J.add($),$}update(J){if(!this.mesh)return;for(let Z=0;Z<this.pos.length;Z++)J(Z,this.tmp,this.base[Z],this.phase[Z]),this.tmp.multiplyScalar(this.intensity),this.mesh.setColorAt(Z,this.tmp);this.mesh.instanceColor.needsUpdate=!0}}var P6=["#ffc46b","#ff5a4f","#ffd36b","#5bd38a","#6fa8ff","#ff9bd2"];function h0(J,Z,Q,$,W=0,Y=0,X=0,K){let q=new t(new p8(J,Z,Q),$);return q.position.set(W,Y,X),K?.add(q),q}function H8(J,Z,Q,$,W,Y=0,X=0,K=0,q){let H=new t(new P8(J,Z,Q,$),W);return H.position.set(Y,X,K),q?.add(H),H}function g8(J,Z,Q=0,$=0,W=0,Y,X=16){let K=new t(new o0(J,X,Math.max(8,X*0.75)),Z);return K.position.set(Q,$,W),Y?.add(K),K}function Gq(){let J={uTime:{value:0},uDemon:{value:0}},Z=new b8({uniforms:J,side:GJ,depthWrite:!1,fog:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww;
      }`,fragmentShader:`
      uniform float uTime;
      uniform float uDemon;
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
          col += mix(ac, vec3(dot(ac, vec3(0.5))) * vec3(1.4, 0.12, 0.04), uDemon) * 0.55;
        }
        // 마왕이 깨어나면 하늘이 핏빛으로
        col = mix(col, vec3(col.r * 1.5 + 0.07 * (1.0 - y), col.g * 0.25, col.b * 0.3), uDemon);
        gl_FragColor = vec4(col, 1.0);
      }`}),Q=new t(new o0(900,48,24),Z);return Q.frustumCulled=!1,Q.renderOrder=-10,{mesh:Q,uniforms:J}}function Fq(J){let Z=new N5(700,700,220,220);Z.rotateX(-Math.PI/2);let Q=Z.attributes.position;for(let Y=0;Y<Q.count;Y++)Q.setY(Y,$6(Q.getX(Y),Q.getZ(Y)));Z.computeVertexNormals();let $=new P0({color:"#dfe7f6",roughness:0.92,bumpMap:A8.snowBump,bumpScale:1.2});$.onBeforeCompile=(Y)=>{Y.uniforms.uTime=J,Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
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
        }`)};let W=new t(Z,$);return W.receiveShadow=!0,W}function Dq(){let J=V5(256,256,($)=>{let W=$.createRadialGradient(128,128,0,128,128,128);W.addColorStop(0,"#fff"),W.addColorStop(0.82,"#fff"),W.addColorStop(1,"#000"),$.fillStyle=W,$.fillRect(0,0,256,256)},{srgb:!1}),Z=new P0({map:A8.cobble,alphaMap:J,transparent:!0,roughness:0.75,metalness:0.05,polygonOffset:!0,polygonOffsetFactor:-2}),Q=new t(new U5(31,96),Z);return Q.rotation.x=-Math.PI/2,Q.position.y=0.02,Q.receiveShadow=!0,Q}function O7(J,Z,Q,$,W=0.28,Y=["#123f24","#18532f","#1f663a","#2a7444"],X="#e4ecf8"){let K=new _8(J,Z,30,4),q=K.attributes.position;for(let R=0;R<q.count;R++){let E=q.getX(R),F=q.getY(R),_=q.getZ(R);if(Math.hypot(E,_)<0.0001)continue;let N=qQ(Math.round(E*100)/100+Q,Math.round(F*100)/100,Math.round(_*100)/100),z=1+(N-0.5)*0.2;if(F<-Z/2+0.001)z+=0.1,F-=N*Z*0.16;q.setXYZ(R,E*z,F,_*z)}let H=K.toNonIndexed(),U=H.attributes.position.count,G=new Float32Array(U*3),V=Y.map((R)=>new H0(R)),D=new H0(X),O=H.attributes.position;for(let R=0;R<U/3;R++){let F=((O.getY(R*3)+O.getY(R*3+1)+O.getY(R*3+2))/3+Z/2)/Z,_=$()<W*(0.5+F)?D:V[Math.floor($()*V.length)];for(let N=0;N<3;N++)G.set([_.r,_.g,_.b],(R*3+N)*3)}return H.setAttribute("color",new x8(G,3)),H.computeVertexNormals(),H}function Eq(J,Z){let Q=J.index?J.toNonIndexed():J,$=new H0(Z),W=new Float32Array(Q.attributes.position.count*3);for(let Y=0;Y<W.length;Y+=3)W.set([$.r,$.g,$.b],Y);return Q.setAttribute("color",new x8(W,3)),Q}function Nq(J){let Z=new j0,Q=W6(7),$=new P0({vertexColors:!0,flatShading:!0,roughness:0.8});H8(0.7,1,3,14,U0("#4a2f1d",{map:A8.plank}),0,1.5,0,Z),H8(2.2,2.5,1.2,24,U0("#8a1c24",{roughness:0.5}),0,0.6,0,Z);let W=new t(new F8(2.25,0.12,8,40),U0("#e8b64a",{metalness:0.9,roughness:0.3}));W.rotation.x=Math.PI/2,W.position.y=1.2,Z.add(W);let Y=[];for(let N=0;N<7;N++){let z=6.6-N*0.84,A=4.4-N*0.24,P=2.2+N*2.25,C=new t(O7(z,A,N*3.1,Q),$);C.position.y=P+A/2,Z.add(C),Y.push({R:z,H:A,yb:P})}let X=Y[6].yb+Y[6].H,K=new o0(0.3,20,14),q=new P0({metalness:0.85,roughness:0.16}),H=["#c8102e","#e8b64a","#d9dde8","#2559c9","#b3166b","#c8102e"],U=new g6(K,q,150),G=new T8;for(let N=0;N<U.count;N++){let z=Y[Math.floor(Q()*Y.length)],A=0.06+Q()*0.6,P=Q()*l8,C=z.R*(1-A)*1.05+0.12;G.position.set(Math.cos(P)*C,z.yb+A*z.H-0.15,Math.sin(P)*C),G.scale.setScalar(0.75+Q()*0.6),G.updateMatrix(),U.setMatrixAt(N,G.matrix),U.setColorAt(N,new H0(H[N%H.length]))}U.castShadow=!0,Z.add(U);let V=360;for(let N=0;N<V;N++){let z=N/V,A=2.6+z*(X-3.2),P=Y.reduce((M,T)=>A>=T.yb?T:M,Y[0]),C=Math.min(0.95,(A-P.yb)/P.H),S=P.R*(1-C)*1.06+0.2,L=z*l8*8.5;J.add(new k(Math.cos(L)*S,A,Math.sin(L)*S),P6[N%P6.length])}let D=new L6;for(let N=0;N<10;N++){let z=N%2?0.55:1.35,A=N/10*l8+Math.PI/2;N?D.lineTo(Math.cos(A)*z,Math.sin(A)*z):D.moveTo(Math.cos(A)*z,Math.sin(A)*z)}let O=new U7(D,{depth:0.3,bevelEnabled:!0,bevelThickness:0.12,bevelSize:0.08,bevelSegments:2});O.center();let R=new t(O,new P0({color:"#ffd36b",emissive:"#ffb21e",emissiveIntensity:2.2,metalness:0.4,roughness:0.3}));R.position.y=X+0.9,R.userData.dynamic=!0,Z.add(R);let E=new B9(new p6({map:d6(),color:new H0(0.9,0.65,0.3),blending:f5,depthWrite:!1,transparent:!0}));E.scale.setScalar(4.5),E.position.y=X+0.9,Z.add(E);let F=["#c8102e","#2d7d46","#2559c9","#e8b64a","#f2f2f2","#9b2fae"];for(let N=0;N<14;N++){let z=N/14*l8+Q()*0.3,A=3+Q()*1.6,P=0.55+Q()*0.55,C=new j0,S=F[N%F.length];h0(P,P*0.85,P,U0(S,{roughness:0.55}),0,P*0.425,0,C);let L=U0(S==="#e8b64a"?"#c8102e":"#ffd36b",{metalness:0.5,roughness:0.35});h0(P+0.02,P*0.86,0.1,L,0,P*0.425,0,C),h0(0.1,P*0.86,P+0.02,L,0,P*0.425,0,C);let M=new t(new F8(0.13,0.05,6,12),L);if(M.position.y=P*0.85+0.08,C.add(M),C.position.set(Math.cos(z)*A,1.2,Math.sin(z)*A),A>4)C.position.y=0;C.rotation.y=Q()*l8,Z.add(C)}let _=new Q6("#ffb867",90,34,2);return _.position.set(0,7,0),Z.add(_),{group:Z,star:R,top:X,light:_}}function UQ({len:J,half:Z,pitch:Q,eaveY:$,roofMat:W,gableMat:Y,wallHalf:X,wallLen:K}){let q=new j0,H=Math.tan(Q),U=Z/Math.cos(Q),G=$;$=X?G-(Z-X)*H:G;let V=U0("#eef3fb",{roughness:1});for(let D of[1,-1]){let O=new j0;O.position.set(0,$+Z/2*H,D*Z/2),O.rotation.x=D*Q,h0(J,0.14,U+0.05,W,0,0,0,O),h0(J+0.06,0.2,U+0.1,V,0,0.16,0,O);let R=new t(new P8(0.14,0.14,J+0.06,10),V);R.rotation.z=Math.PI/2,R.position.set(0,0.1,D*U/2),O.add(R),q.add(O)}if(Y){let D=new L6;D.moveTo(-X,0),D.lineTo(X,0),D.lineTo(0,X*H),D.closePath();let O=new U7(D,{depth:0.14,bevelEnabled:!1});for(let R of[1,-1]){let E=new t(O,Y);E.rotation.y=Math.PI/2,E.position.set(R>0?K/2-0.14:-K/2,G,0),q.add(E)}}return{group:q,ridgeY:$+Z*H,eave:$}}var Oq=[["눈꽃 베이커리","#b8432f"],["루돌프 핫초코","#7a3b26"],["별빛 오너먼트","#2b4a8b"],["털실 뜨개 공방","#7d2f6b"],["캔디케인 상점","#c42036"],["호두까기 장난감","#2f6b4a"],["은방울 종 가게","#8a6a1f"],["촛불 공방","#a0522d"],["진저 쿠키","#9c5a2c"],["겨울 모자점","#3b5f8a"],["리본 포장소","#b3245a"],["군밤 군고구마","#6b4423"]];function Rq(J){return V5(512,96,(Z,Q,$)=>{let Y=Q/10;for(let X=0;X<10;X++)Z.fillStyle=X%2?"#f6efe2":J,Z.fillRect(X*Y,0,Y,$*0.6),Z.beginPath(),Z.arc(X*Y+Y/2,$*0.6,Y/2,0,Math.PI),Z.fill()})}function Mq(J,Z,Q){let $=new j0,W=4.6,Y=3,X=2.8,K=U0("#6b4428",{map:A8.plank}),q=U0(jJ(Z,0.05),{map:A8.plank}),H=U0("#3b2616",{map:A8.plank});h0(4.6,0.2,3,H,0,0.1,0,$),h0(4.6,2.8,0.15,q,0,1.4,-1.425,$);for(let P of[1,-1])h0(0.15,2.8,3,q,P*2.2249999999999996,1.4,0,$);h0(4.3,1.05,0.7,K,0,0.525,1.15,$),h0(4.5,0.08,0.86,H,0,1.09,1.15,$);for(let P of[1.5,2.1])h0(3.9999999999999996,0.06,0.35,H,0,P,-1.2,$);let U=["#c8102e","#ffd36b","#2d7d46","#f2f2f2","#2559c9","#e86a92","#8b5a2b"];for(let P=0;P<18;P++){let C=U0(U[Math.floor(Q()*U.length)],{roughness:0.5,metalness:Q()<0.3?0.6:0}),S=P>=7,L=-1.6999999999999997+Q()*3.3999999999999995,M=S?P%2?1.53:2.13:1.13,T=S?-1.2:1.15+(Q()-0.5)*0.4,j=Q(),y=0.12+Q()*0.12;if(j<0.4)h0(y*1.4,y*1.4,y*1.4,C,L,M+y*0.7,T,$);else if(j<0.75)g8(y,C,L,M+y,T,$,12);else H8(y*0.7,y*0.7,y*2,10,C,L,M+y,T,$)}let G=new t(new N5(4.1,1.4),U0("#ffb26b",{emissive:"#ff9a3c",emissiveIntensity:0.9}));G.position.set(0,1.8,-1.34),$.add(G),g8(0.14,U0("#fff2c4",{emissive:"#ffcf7a",emissiveIntensity:8}),0,2.55,0.2,$,10);let V=1.95,D=28*R7,O=UQ({len:5.3,half:V,pitch:D,eaveY:2.8,roofMat:U0(jJ(Z,-0.25),{map:A8.plank}),gableMat:q,wallHalf:1.5,wallLen:4.6});$.add(O.group);let R=new t(new N5(5.199999999999999,0.55),new P0({map:Rq(Z),alphaTest:0.5,side:u8,roughness:0.8})),E=O.eave;R.position.set(0,E-0.3,V-0.02),$.add(R);let F=Array(6).fill(H),_=fW(J);F[4]=new P0({map:_,emissive:"#ffffff",emissiveMap:_,emissiveIntensity:0.35,roughness:0.7});let N=new t(new p8(3.1,0.75,0.1),F);N.position.set(0,O.ridgeY+0.45,0.15),$.add(N);for(let P of[1,-1])h0(0.08,0.5,0.08,H,P*1.2,O.ridgeY+0.05,0.15,$);let z=[],A=[];for(let P=0;P<=14;P++){let C=P/14,S=-2.5999999999999996+C*5.199999999999999;z.push({p:new k(S,E-0.08-Math.sin(C*Math.PI*3)**2*0.14,V+0.06),c:P6[P%3===0?0:P%P6.length]})}for(let P=0;P<22;P++){let C=-2.5999999999999996+Q()*5.199999999999999;A.push({p:new k(C,E+0.02,-V-0.05),s:0.15+Q()*0.4})}return{group:$,bulbs:z,icicles:A,lamp:new k(0,2.3,0.6)}}var xW=["#b8574a","#d7c19c","#6f86b0","#4f7d63","#c99a3e","#8d5a7a","#a8b8c8","#c4744c"];function N7(J,Z,Q,$,W,Y,X=0){let K=new j0,q=new t(new N5(J,Z),U0("#ffcf8a",{emissive:"#ffb04a",emissiveIntensity:2.4,roughness:0.4}));K.add(q);let H=U0("#f1ead9",{roughness:0.7});h0(J+0.16,0.08,0.1,H,0,Z/2+0.04,0.02,K),h0(J+0.3,0.1,0.22,U0("#eef3fb",{roughness:1}),0,-Z/2-0.02,0.07,K),h0(0.08,Z,0.1,H,-J/2-0.04,0,0.02,K),h0(0.08,Z,0.1,H,J/2+0.04,0,0.02,K),h0(0.05,Z,0.06,H,0,0,0.02,K),h0(J,0.05,0.06,H,0,0,0.02,K),K.position.set($,W,Y),K.rotation.y=X,Q.add(K)}function zq(J,Z){let Q=new j0,$=4.2+J()*2.4,W=4.2+J()*2,Y=3.4+J()*1.8,X=xW[Z%xW.length],K=U0(X,{map:A8.plank});if(h0($,Y,W,K,0,Y/2,0,Q),h0($+0.3,0.5,W+0.3,U0("#5d5f6e",{map:A8.brick}),0,0.25,0,Q),J()<0.5){let C=U0("#3b2616");h0($+0.04,0.16,0.06,C,0,Y*0.55,W/2+0.03,Q);for(let S of[1,-1])h0(0.16,Y,0.06,C,S*($/2-0.08),Y/2,W/2+0.03,Q)}let q=["#7a2a2a","#3b4a5e","#5b3b2b","#2f4a3a"][Math.floor(J()*4)],H=(34+J()*10)*R7,U=$/2+0.4,G=UQ({len:W+0.6,half:U,pitch:H,eaveY:Y,roofMat:U0(q,{map:A8.plank,roughness:0.7}),gableMat:K,wallHalf:$/2,wallLen:W});G.group.rotation.y=Math.PI/2,Q.add(G.group);let V=["#7a1e24","#2a4f3a","#2b3d66","#5b3418"][Math.floor(J()*4)];h0(1,1.9,0.12,U0(V,{map:A8.plank,roughness:0.6}),0,1.45,W/2+0.04,Q),g8(0.06,U0("#e8b64a",{metalness:1,roughness:0.3}),0.35,1.4,W/2+0.13,Q,8);let D=new t(new F8(0.28,0.09,8,20),U0("#1d5e33",{roughness:0.9}));D.position.set(0,2.05,W/2+0.14),Q.add(D),h0(0.16,0.12,0.06,U0("#c8102e"),0,1.8,W/2+0.2,Q),g8(0.11,U0("#fff0c0",{emissive:"#ffc670",emissiveIntensity:6}),0,2.55,W/2+0.3,Q,10);let O=Math.min(Y-1,2);if($>4.6)N7(0.85,1,Q,-$/2+0.95,O,W/2+0.01),N7(0.85,1,Q,$/2-0.95,O,W/2+0.01);else N7(0.7,0.9,Q,-$/2+0.75,O,W/2+0.01);if(Y>4.2)N7(0.7,0.8,Q,0,Y+0.5,W/2+0.01);for(let C of[1,-1])N7(0.8,1,Q,C*($/2+0.01),O,0,C*Math.PI/2);let R=(J()-0.5)*$*0.4,E=-W/4,F=G.ridgeY+0.6;h0(0.6,F-Y+0.5,0.6,U0("#7a4a3a",{map:A8.brick}),R,Y-0.5+(F-Y+0.5)/2,E,Q),h0(0.72,0.18,0.72,U0("#eef3fb",{roughness:1}),R,F+0.1,E,Q);let _=[],N=[],z=W/2+0.3+0.02,A=G.ridgeY,P=J()<0.5;for(let C=0;C<=20;C++){let S=C/20,L=-U+S*U*2,M=G.eave+(U-Math.abs(L))*Math.tan(H)+0.22;_.push({p:new k(L,M,z),c:P?"#ffc46b":P6[C%P6.length]})}for(let C of[1,-1])for(let S=0;S<16;S++)N.push({p:new k(C*(U+0.02),G.eave-0.02,-W/2-0.3+J()*(W+0.6)),s:0.15+J()*0.5});return{group:Q,bulbs:_,icicles:N,w:$,d:W,ridge:A}}function Bq(){let J=new j0,Z=U0("#1e2230",{metalness:0.6,roughness:0.45});H8(0.28,0.34,0.4,12,Z,0,0.2,0,J),H8(0.07,0.11,3.6,10,Z,0,2,0,J),h0(0.42,0.06,0.42,Z,0,3.8,0,J),h0(0.36,0.55,0.36,U0("#ffe2a8",{emissive:"#ffbf5e",emissiveIntensity:4,roughness:0.3}),0,4.1,0,J);for(let[W,Y]of[[1,1],[1,-1],[-1,1],[-1,-1]])h0(0.04,0.56,0.04,Z,W*0.19,4.1,Y*0.19,J);let Q=new t(new _8(0.34,0.35,4),Z);Q.rotation.y=Math.PI/4,Q.position.y=4.55,J.add(Q),g8(0.07,Z,0,4.78,0,J,8),h0(0.3,0.18,0.06,U0("#c8102e",{roughness:0.5}),0,3,0.1,J);let $=new t(new F8(0.22,0.07,6,16),U0("#1d5e33"));return $.position.set(0,3.25,0.12),J.add($),J}function _q(J){let Z=new j0,Q=U0("#f2f6fc",{roughness:0.95});g8(0.95,Q,0,0.8,0,Z,24),g8(0.68,Q,0,2,0,Z,24),g8(0.48,Q,0,2.95,0,Z,24);let $=U0("#141414",{roughness:0.4});for(let K of[1,-1])g8(0.06,$,K*0.16,3.05,0.42,Z,8);for(let K=0;K<3;K++)g8(0.07,$,0,1.75+K*0.28,0.66-Math.abs(K-1)*0.04,Z,8);let W=new t(new _8(0.07,0.45,10),U0("#ff7a1a",{roughness:0.6}));W.rotation.x=Math.PI/2,W.position.set(0,2.95,0.65),Z.add(W);let Y=U0("#1b1b22",{roughness:0.5});H8(0.5,0.5,0.06,20,Y,0,3.36,0,Z),H8(0.32,0.34,0.55,20,Y,0,3.65,0,Z),H8(0.345,0.345,0.1,20,U0("#c8102e"),0,3.45,0,Z);let X=new t(new F8(0.5,0.12,8,24),U0(J()<0.5?"#c8102e":"#2d7d46",{roughness:0.9}));X.rotation.x=Math.PI/2,X.position.y=2.5,Z.add(X);for(let K of[1,-1]){let q=H8(0.03,0.04,1.1,6,U0("#4a2f1d"),K*0.9,2.2,0,Z);q.rotation.z=K*-1}return Z}function Lq(){let J=new j0,Z=U0("#c41e2e",{roughness:0.35,metalness:0.2});H8(0.08,0.1,1,10,U0("#222630",{metalness:0.6,roughness:0.4}),0,0.5,0,J),h0(0.9,1,0.7,Z,0,1.5,0,J);let Q=new t(new P8(0.45,0.45,0.7,20,1,!1,0,Math.PI),Z);return Q.rotation.z=Math.PI/2,Q.rotation.y=Math.PI/2,Q.position.y=2,J.add(Q),h0(0.5,0.06,0.04,U0("#e8b64a",{metalness:1,roughness:0.25}),0,1.75,0.36,J),h0(0.92,0.12,0.72,U0("#eef3fb",{roughness:1}),0,2.42,0,J).scale.set(0.7,1,0.9),h0(0.42,0.28,0.03,U0("#fff6e4"),0,1.35,0.36,J),J}function Cq(){let J=new j0,Z=U0("#5a361f",{map:A8.plank,roughness:0.6});h0(2.4,0.12,1.1,Z,0,1,0,J);for(let[Y,X]of[[1,1],[1,-1],[-1,1],[-1,-1]])h0(0.1,1,0.1,Z,Y*1.1,0.5,X*0.45,J);h0(2.3,0.5,0.06,Z,0,0.7,-0.5,J);for(let Y=0;Y<8;Y++){let X=h0(0.4,0.03,0.28,U0(Y%3?"#fff6e4":"#f3d9b0"),-0.7+Y%3*0.06,1.08+Y*0.03,-0.1+Y%2*0.05,J);X.rotation.y=Y*0.37%0.6-0.3}H8(0.08,0.1,0.16,10,U0("#1a2a5a",{roughness:0.2,metalness:0.3}),0.55,1.14,0.1,J);let Q=H8(0.01,0.05,0.6,6,U0("#f7f2e6"),0.55,1.4,0.1,J);Q.rotation.z=-0.35,H8(0.12,0.16,0.05,12,U0("#e8b64a",{metalness:1,roughness:0.3}),0.9,1.08,-0.25,J),H8(0.02,0.02,0.45,6,U0("#e8b64a",{metalness:1,roughness:0.3}),0.9,1.3,-0.25,J);let $=new t(new _8(0.2,0.22,16,1,!0),U0("#2d7d46",{side:u8,emissive:"#ffcf7a",emissiveIntensity:0.5}));$.position.set(0.9,1.55,-0.25),J.add($),g8(0.07,U0("#fff2c4",{emissive:"#ffcf7a",emissiveIntensity:8}),0.9,1.47,-0.25,J,8),h0(0.7,0.08,0.7,Z,0,0.6,-1,J),h0(0.7,0.9,0.08,Z,0,1.05,-1.32,J);for(let[Y,X]of[[1,1],[1,-1],[-1,1],[-1,-1]])h0(0.06,0.6,0.06,Z,Y*0.3,0.3,-1+X*0.3,J);H8(0.08,0.1,3.2,8,U0("#f2f2f2"),1.6,1.6,-0.6,J);for(let Y=0;Y<6;Y++){let X=H8(0.105,0.105,0.2,8,U0("#c8102e"),1.6,0.3+Y*0.5,-0.6,J);X.rotation.y=Y}g8(0.16,U0("#e8b64a",{metalness:1,roughness:0.25}),1.6,3.3,-0.6,J,12);let W=h0(1.3,0.32,0.06,U0("#7a2a2a",{map:A8.plank}),2.1,2.7,-0.6,J);return W.rotation.y=0.2,J}function Pq(){let J=new j0,Z=U0("#8a8fa0",{map:A8.brick,roughness:0.9,side:u8}),Q=new t(new P8(1.4,1.5,1,28,1,!0),Z);Q.position.y=0.5,J.add(Q);let $=new t(new F8(1.45,0.16,8,32),U0("#eef3fb",{roughness:1}));$.rotation.x=Math.PI/2,$.position.y=1.02,J.add($);let W=new t(new U5(1.35,32),U0("#2e6fb0",{emissive:"#2a6dd8",emissiveIntensity:1.6,roughness:0.1,metalness:0.3}));W.rotation.x=-Math.PI/2,W.position.y=0.7,J.add(W);let Y=U0("#5a361f",{map:A8.plank});for(let K of[1,-1])h0(0.16,2.6,0.16,Y,K*1.3,1.3,0,J);h0(2.9,0.12,0.12,Y,0,2.3,0,J);let X=UQ({len:3.3,half:1.3,pitch:35*R7,eaveY:2.5,roofMat:U0("#7a2a2a",{map:A8.plank})});return J.add(X.group),H8(0.25,0.2,0.35,12,U0("#6b4428",{map:A8.plank}),0.4,1.6,0,J),J}function Aq(){let J=new j0,Z=U0("#5a361f",{map:A8.plank});for(let Y of[1,-1])h0(0.22,3.6,0.22,Z,Y*1,1.8,0,J);h0(2.5,0.25,0.3,Z,0,3.6,0,J);let Q=[];for(let Y=0;Y<=12;Y++){let X=Y/12;Q.push(new e(0.12+Math.pow(X,2.2)*0.62+(X>0.92?0.06:0),0.9-X*0.9))}let $=new t(new _6(Q,32),U0("#e8b64a",{metalness:1,roughness:0.22,side:u8}));$.position.y=2.45,J.add($),g8(0.12,U0("#c9952e",{metalness:1,roughness:0.3}),0,2.4,0,J,10),h0(0.6,0.2,0.08,U0("#c8102e",{roughness:0.5}),0,3.35,0.15,J);let W=VQ(!1);return W.position.set(1.9,0,0.6),W.rotation.y=-0.6,W.scale.setScalar(1.25),J.add(W),{group:J,bell:$}}function VQ(J){let Z=new j0,Q=U0("#8a5a36",{roughness:0.9}),$=U0("#d9bf9a",{roughness:0.9}),W=new t(new h5(0.32,0.9,6,12),Q);W.rotation.z=Math.PI/2,W.position.y=1.1,Z.add(W);for(let[q,H]of[[0.45,0.18],[0.45,-0.18],[-0.45,0.18],[-0.45,-0.18]])H8(0.06,0.05,0.85,8,Q,q,0.45,H,Z);let Y=H8(0.14,0.18,0.6,10,Q,0.68,1.45,0,Z);Y.rotation.z=-0.6,g8(0.24,Q,0.92,1.75,0,Z,14),g8(0.15,$,1.12,1.7,0,Z,12).scale.set(1.3,0.9,0.9),g8(0.07,J?U0("#ff2a2a",{emissive:"#ff1a1a",emissiveIntensity:9}):U0("#222"),1.3,1.72,0,Z,10);let K=U0("#d9c7a6",{roughness:0.7});for(let q of[1,-1]){let H=H8(0.03,0.04,0.55,6,K,0.85,2.15,q*0.14,Z);H.rotation.x=q*0.4;let U=H8(0.025,0.03,0.3,6,K,0.95,2.3,q*0.24,Z);U.rotation.z=-0.8}return g8(0.09,$,-0.75,1.25,0,Z,8),Z}function Iq(){let J=new j0;h0(1.5,0.8,1.1,U0("#6b4428",{map:A8.plank}),0,0.4,0,J),h0(1.56,0.12,1.16,U0("#eef3fb",{roughness:1}),0,0.82,0,J);let Z=["#c8102e","#2559c9","#e8b64a","#2d7d46","#9b2fae"];for(let Q=0;Q<5;Q++){let $=-0.5+Q*0.25,W=H8(0.09,0.09,1,10,U0(Z[Q],{roughness:0.4}),$,1.3,Q%2*0.2-0.1,J);W.rotation.z=(Q-2)*0.08;let Y=new t(new _8(0.11,0.25,10),U0("#f2f2f2"));Y.position.set($+(Q-2)*-0.07,1.92,Q%2*0.2-0.1),J.add(Y)}return J}function kq(){let J=new j0,Z=new t(new o0(0.85,20,16),U0("#8a1c24",{roughness:0.9}));Z.scale.set(1,1.15,1),Z.position.y=0.9,J.add(Z);let Q=H8(0.25,0.45,0.4,14,U0("#8a1c24",{roughness:0.9}),0,1.95,0,J);Q.rotation.z=0.1;let $=new t(new F8(0.27,0.06,8,16),U0("#e8b64a",{metalness:0.8,roughness:0.3}));$.rotation.x=Math.PI/2,$.position.y=1.85,J.add($);let W=["#2d7d46","#2559c9","#e8b64a","#f2f2f2"];for(let Y=0;Y<4;Y++){let X=0.35+Y%2*0.15,K=h0(X,X,X,U0(W[Y],{roughness:0.5}),Math.cos(Y*1.7)*1.1,X/2,Math.sin(Y*1.7)*1.1,J);K.rotation.y=Y,h0(X+0.02,X+0.02,0.06,U0("#c8102e"),K.position.x,X/2,K.position.z,J).rotation.y=Y}return J}function wq(){let J=new j0,Z=U0("#f2f6fc",{roughness:0.95}),Q=new t(new o0(1,20,12,0,Math.PI*2,0,Math.PI/2),Z);Q.scale.set(1.2,0.45,1),J.add(Q);for(let Y=0;Y<9;Y++){let X=Y<5?0:Y<8?1:2,K=Y/(X===0?5:3)*Math.PI*2,q=X===0?0.42:X===1?0.22:0;g8(0.2,Z,Math.cos(K)*q,0.5+X*0.3,Math.sin(K)*q,J,12)}let $=H8(0.3,0.24,0.5,14,U0("#2559c9",{roughness:0.4,metalness:0.3}),1.1,0.25,0.3,J);$.rotation.z=0.15,H8(0.06,0.08,2.2,8,U0("#5a361f"),-1,1.1,0,J);let W=new t(new U5(0.45,28),new P0({map:V5(128,128,(Y)=>{["#c8102e","#f6efe2","#c8102e","#ffd36b"].forEach((X,K)=>{Y.fillStyle=X,Y.beginPath(),Y.arc(64,64,62-K*16,0,Math.PI*2),Y.fill()})}),side:u8}));return W.position.set(-1,2.2,0.08),J.add(W),J}function Tq(){let J=new j0,Z=U0("#eef3fb",{roughness:0.95});for(let $=0;$<3;$++)for(let W=0;W<4-$;W++){let Y=h0(0.55,0.4,0.45,Z,(W-(3-$)/2)*0.58,0.2+$*0.4,0,J);Y.rotation.y=W%2?0.05:-0.05}H8(0.03,0.03,2.4,6,U0("#5a361f"),0.9,1.2,-0.1,J);let Q=new t(new N5(0.6,0.38),U0("#c8102e",{side:u8}));Q.position.set(1.2,2.2,-0.1),J.add(Q);for(let $=0;$<5;$++)g8(0.16,Z,-0.6+$*0.3,0.16,0.45+$%2*0.12,J,10);return J}function Sq(J){let Z=new j0;Z.userData.dynamic=!0;let Q=new P0({vertexColors:!0,flatShading:!0,roughness:0.75,emissive:"#ff3010",emissiveIntensity:0}),$=new B8({color:new H0(3.2,0.5,0.08)}),W=new P0({color:"#e3d6b8",roughness:0.45}),Y=new P0({color:"#2a1a14",roughness:0.4}),X=new P0({color:"#1e130c",roughness:0.9,flatShading:!0}),K=new B8({color:new H0(7,0.6,0.1)}),q=new B8({color:new H0(4.5,1.4,0.2)});H8(1.2,1.7,3,12,X,0,1.5,0,Z);let H=[];for(let M=0;M<7;M++){let T=6.6-M*0.84,j=4.4-M*0.24,y=2.2+M*2.25,h=new t(O7(T,j,M*5.7+40,J,0.3,["#0b100c","#121a10","#1a120c","#20100a"],"#5a1206"),Q);h.position.y=y+j/2,h.castShadow=!0,Z.add(h);let s=new t(new _8(T*0.86,j*0.92,14),$);s.position.y=y+j/2-0.1,Z.add(s),H.push({R:T,H:j,yb:y})}let U=H[6].yb+H[6].H,G=(M)=>H.reduce((T,j)=>M>=j.yb&&M<=j.yb+j.H?Math.max(T,j.R*(1-(M-j.yb)/j.H)):T,0.5),V=(M,T,j=0.15)=>Math.sqrt(Math.max(0.05,G(T)**2-M*M))+j,D=new j0;Z.add(D);let O=[];for(let M of[1,-1]){let T=new t(new o0(0.42,16,12),K);T.scale.set(1.25,0.55,0.5),T.position.set(M*0.95,12.3,V(M*0.95,12.3,0.05)),T.rotation.z=M*-0.25,D.add(T),O.push(T);let j=h0(1.5,0.28,0.5,X,M*1,12.95,V(M*1,12.95,0.1),D);j.rotation.z=M*0.5}let R=new j0;R.position.set(0,9.9,V(0,9.9,0.1)),D.add(R);let E=new t(new U5(1.15,24),new B8({color:new H0(1.8,0.12,0.02)}));E.scale.y=0.55,R.add(E);for(let M=0;M<7;M++){let T=-0.9+M*0.3,j=new t(new _8(0.11,0.4,6),W);if(j.rotation.x=Math.PI,j.position.set(T,0.45-Math.abs(T)*0.15,0.05),R.add(j),M%2===0){let y=new t(new _8(0.1,0.32,6),W);y.position.set(T+0.15,-0.45+Math.abs(T)*0.15,0.05),R.add(y)}}let F=new k(0,1,0);for(let M of[1,-1]){let j=new B6([new k(M*1.1,15.2,0),new k(M*2.5,16.3,0.1),new k(M*3.6,18.1,-0.3),new k(M*3.7,20.1,-1),new k(M*2.9,21.4,-1.7),new k(M*2,21.8,-2.2)]).getPoints(18);for(let y=0;y<j.length-1;y++){let h=j[y],s=j[y+1],n=0.5*(1-y/j.length)+0.06,q0=0.5*(1-(y+1)/j.length)+0.06,l=h.distanceTo(s),J0=new t(new P8(q0,n,l*1.05,10),y>j.length-5?Y:W);J0.position.copy(h).lerp(s,0.5),J0.quaternion.setFromUnitVectors(F,s.clone().sub(h).normalize()),J0.castShadow=!0,Z.add(J0)}}let _=[];for(let M=0;M<8;M++){let T=M/8*l8,j=new t(new _8(0.22,1.1,8),q);j.position.set(Math.cos(T)*0.75,U+0.5,Math.sin(T)*0.75),j.rotation.set(Math.sin(T)*0.35,0,-Math.cos(T)*0.35),j.userData.phase=M*1.7,Z.add(j),_.push(j)}let N=new t(new F8(0.85,0.12,8,24),new P0({color:"#3a2a1a",metalness:0.9,roughness:0.35}));N.rotation.x=Math.PI/2,N.position.y=U,Z.add(N);let z=[];for(let M of[1,-1]){let T=new j0;T.position.set(M*4.1,7.6,0.3),Z.add(T);let j=H8(0.32,0.5,3.6,8,X,M*1.6,-0.6,0,T);j.rotation.z=M*1.2;let y=new j0;y.position.set(M*3.2,-1.3,0),T.add(y);let h=H8(0.22,0.32,3,8,X,0,1.2,0.6,y);h.rotation.x=0.5,g8(0.42,X,0,0,0,y,10);let s=new j0;s.position.set(0,2.5,1.4),y.add(s);for(let n=0;n<4;n++){let q0=new t(new _8(0.1,1,6),W);q0.position.set((n-1.5)*0.22,0.45,0),q0.rotation.set(-0.3,0,(n-1.5)*-0.25),s.add(q0)}T.userData.side=M,z.push({shoulder:T,elbow:y})}let A=70,P=new g6(new F8(0.2,0.06,6,12),new P0({color:"#2a2c34",metalness:0.9,roughness:0.35}),A),C=new T8;for(let M=0;M<A;M++){let T=M/A,j=3.5+T*10,y=T*l8*2.2,h=G(j)*0.98+0.2;C.position.set(Math.cos(y)*h,j,Math.sin(y)*h),C.rotation.set(M%2?Math.PI/2:0,-y,0.4),C.updateMatrix(),P.setMatrixAt(M,C.matrix)}P.castShadow=!0,Z.add(P);let S={mouth:0,attack:0,hurt:0},L=new k;return{group:Z,top:U,state:S,radiusAt:G,mouthPosition(){return R.getWorldPosition(L)},faceTo(M,T){let y=Math.atan2(M-Z.position.x,T-Z.position.z)-Z.rotation.y;y=Math.atan2(Math.sin(y),Math.cos(y)),Z.rotation.y+=y*0.08},hurt(){S.hurt=1},update(M,T){S.hurt=Math.max(0,S.hurt-T*4),S.attack=Math.max(0,S.attack-T*1.5),Q.emissiveIntensity=S.hurt*1.8;let j=1+Math.sin(M*1.8)*0.015;for(let y of Z.children)if(y.geometry?.type==="ConeGeometry"&&y.material===$)y.scale.set(j,1,j);R.scale.y=0.6+S.mouth*1.3+Math.sin(M*3)*0.08,S.mouth=Math.max(0,S.mouth-T*2);for(let y of O)y.scale.y=0.55*(Math.sin(M*0.7)>0.985?0.1:1);for(let y of _){let h=0.8+Math.sin(M*12+y.userData.phase)*0.25+Math.sin(M*7.3+y.userData.phase*2)*0.15;y.scale.set(1,h,1)}for(let y of z){let h=y.shoulder.userData.side;y.shoulder.rotation.z=h*(Math.sin(M*1.2+h)*0.08+S.attack*0.9),y.shoulder.rotation.x=-S.attack*0.6+Math.sin(M*0.9+h)*0.05,y.elbow.rotation.x=Math.sin(M*1.5+h)*0.1-S.attack*0.5}}}}function vq(){let J=new j0,Z=U0("#3a3640",{roughness:0.9,map:A8.brick});H8(0.55,0.7,0.9,8,Z,0,0.45,0,J),H8(0.7,0.7,0.12,8,Z,0,0.96,0,J);let Q=new t(new F8(0.42,0.06,6,16),U0("#2a2c34",{metalness:0.9,roughness:0.35}));Q.rotation.x=Math.PI/2,Q.position.y=1.15,J.add(Q);let $=new P0({color:"#3a0505",emissive:"#ff2a10",emissiveIntensity:2.2,roughness:0.15,metalness:0.2}),W=new t(new o0(0.45,24,18),$);W.position.y=1.55,W.userData.dynamic=!0,J.add(W);let Y=new t(new F8(0.75,0.025,6,40),new B8({color:new H0(2.5,0.3,0.1)}));return Y.userData.dynamic=!0,Y.position.y=1.55,J.add(Y),{group:J,update(X){$.emissiveIntensity=1.6+Math.sin(X*2.4)*0.8,W.position.y=1.55+Math.sin(X*1.5)*0.06,Y.rotation.set(Math.sin(X*0.7)*0.6+1.2,X*0.8,0)}}}function jq(){let J=new j0,Z=U0("#e8b64a",{metalness:1,roughness:0.25}),Q=new t(new F8(0.8,0.09,10,40),Z);Q.scale.set(0.75,1.2,1),Q.position.y=1.9,J.add(Q);let $=new t(new U5(0.8,40),new P0({color:"#cfe2ff",metalness:1,roughness:0.04}));$.scale.set(0.75,1.2,1),$.position.set(0,1.9,0.01),J.add($);for(let W of[1,-1]){let Y=h0(0.08,1,0.08,Z,W*0.45,0.5,-0.15,J);Y.rotation.x=0.2}return g8(0.12,Z,0,3,0,J,12),J}function yq(J){let Z=new j0,Q=new M7(0.08),$=U0("#e8b64a",{metalness:1,roughness:0.25});H8(5.3,5.5,0.5,40,U0("#8a8fa0",{map:A8.brick}),0,0.25,0,Z);let W=new j0;W.userData.dynamic=!0,Z.add(W),H8(5,5,0.22,40,U0("#7a1e24",{map:A8.plank,roughness:0.5}),0,0.6,0,W),H8(0.55,0.55,4,20,U0("#f1ead9",{roughness:0.4}),0,2.6,0,W);let Y=V5(512,64,(G,V,D)=>{for(let O=0;O<16;O++)G.fillStyle=O%2?"#f6efe2":"#c42036",G.fillRect(O*V/16,0,V/16,D)}),X=new t(new _8(5.8,2.4,32,1,!0),new P0({map:Y,side:u8,roughness:0.7}));X.position.y=5.75,W.add(X);let K=new t(new P8(5.8,5.8,0.6,40,1,!0),U0("#e8b64a",{metalness:0.8,roughness:0.35,side:u8}));K.position.y=4.55,W.add(K),g8(0.35,$,0,7.1,0,W,16);let q=[],H=["#f4efe6","#e9c6d8","#d8c9a8","#cfdcf0"];for(let G=0;G<10;G++){let V=G/10*l8,D=3.7;H8(0.05,0.05,4,8,$,Math.cos(V)*3.7,2.6,Math.sin(V)*3.7,W);let O=new j0,R=U0(H[G%H.length],{roughness:0.45}),E=new t(new h5(0.28,0.8,6,12),R);E.rotation.z=Math.PI/2,O.add(E);let F=H8(0.13,0.17,0.6,10,R,0.55,0.35,0,O);F.rotation.z=-0.5;let _=h0(0.5,0.25,0.24,R,0.85,0.62,0,O);_.rotation.z=-0.4,h0(0.4,0.08,0.3,U0("#c42036"),0,0.3,0,O);for(let[z,A]of[[0.35,0.12],[0.35,-0.12],[-0.35,0.12],[-0.35,-0.12]]){let P=H8(0.05,0.04,0.6,6,R,z,-0.4,A,O);P.rotation.z=z>0?0.5:-0.5}let N=H8(0.03,0.08,0.5,6,U0("#e8b64a",{metalness:0.6,roughness:0.4}),-0.6,0.1,0,O);N.rotation.z=0.9,O.position.set(Math.cos(V)*3.7,1.8,Math.sin(V)*3.7),O.rotation.y=-V-Math.PI,O.userData.phase=J()*l8,W.add(O),q.push(O)}for(let G=0;G<40;G++){let V=G/40*l8;Q.add(new k(Math.cos(V)*5.86,4.3,Math.sin(V)*5.86),G%2?"#ffd36b":"#fff1d6"),Q.add(new k(Math.cos(V)*5.86,4.8,Math.sin(V)*5.86),G%2?"#fff1d6":"#ff5a4f")}Q.build(W,5);let U=new Q6("#ffcf8a",40,16,2);return U.position.y=3.5,Z.add(U),{group:Z,update(G){W.rotation.y=G*0.35;for(let V of q)V.position.y=1.8+Math.sin(G*2.2+V.userData.phase)*0.35;Q.update((V,D,O)=>D.copy(O).multiplyScalar((Math.floor(G*4)+V)%4<2?1:0.35))}}}function fq(){let J=new j0,Z=15,Q=12,$=U0("#d9dde8",{metalness:0.8,roughness:0.35});for(let V of[1.8,-1.8])for(let D of[1,-1]){let O=Math.hypot(6,15),R=h0(0.4,O,0.4,$,D*3,7.5,V,J);R.rotation.z=D*Math.atan2(6,15)}h0(8,0.4,0.4,$,0,2.5,1.8,J),h0(8,0.4,0.4,$,0,2.5,-1.8,J),h0(9,0.4,5,U0("#5d5f6e",{map:A8.brick}),0,0.2,0,J);let W=new j0;W.userData.dynamic=!0,W.position.y=15,J.add(W);let Y=H8(0.5,0.5,4,16,$,0,0,0,W);Y.rotation.x=Math.PI/2;let X=new M7(0.1),K=16;for(let V of[1,-1]){let D=new t(new F8(12,0.14,8,120),$);D.position.z=V,W.add(D);let O=new t(new F8(7.4399999999999995,0.08,6,80),$);O.position.z=V,W.add(O);for(let R=0;R<K;R++){let E=R/K*l8,F=H8(0.06,0.06,12,6,$,Math.cos(E)*12/2,Math.sin(E)*12/2,V,W);F.rotation.z=E-Math.PI/2;for(let _=1;_<=6;_++){let N=_/6.5*12;X.add(new k(Math.cos(E)*N,Math.sin(E)*N,V*1.08),"#ffffff")}}for(let R=0;R<96;R++){let E=R/96*l8;X.add(new k(Math.cos(E)*12,Math.sin(E)*12,V*1.12),"#ffffff")}}let q=[],H=["#c42036","#2559c9","#e8b64a","#2d7d46","#e86a92","#f2f2f2"];for(let V=0;V<K;V++){let D=V/K*l8,O=new j0;O.position.set(Math.cos(D)*12,Math.sin(D)*12,0);let R=new j0;R.position.y=-1,h0(1.4,1.1,1.3,U0(H[V%H.length],{roughness:0.4,metalness:0.2}),0,0,0,R),h0(1.2,0.5,1.32,U0("#ffe2a8",{emissive:"#ffbf5e",emissiveIntensity:1.6}),0,0.15,0,R);let E=new t(new P8(0.1,0.85,0.4,4),U0("#eef3fb",{roughness:1}));E.rotation.y=Math.PI/4,E.position.y=0.75,R.add(E),H8(0.04,0.04,1.6,6,$,0,0.9,0,R),O.add(R),W.add(O),q.push(O)}X.build(W,4);let U=X.pos.map((V)=>Math.atan2(V.y,V.x)/l8+0.5),G=X.pos.map((V)=>Math.hypot(V.x,V.y)/12);return{group:J,update(V){W.rotation.z=V*0.06;for(let O of q)O.rotation.z=-W.rotation.z;let D=Math.floor(V/12)%2;X.update((O,R)=>{if(D===0)R.setHSL((U[O]+V*0.08)%1,0.9,0.6);else R.setHSL((G[O]*0.6-V*0.25+10)%1,0.85,0.6)})}}}function xq(J,Z,Q){let $=[O7(2.4,3.2,1,Z,0.35).translate(0,2.6,0),O7(1.85,2.8,2,Z,0.35).translate(0,4.3,0),O7(1.25,2.4,3,Z,0.45).translate(0,5.8,0),Eq(new P8(0.22,0.32,1.4,8).translate(0,0.7,0),"#3b2616")];$[3].computeVertexNormals();let W=XQ($),Y=new P0({vertexColors:!0,flatShading:!0,roughness:0.85}),X=[...Q],K=0;while(X.length<J+Q.length&&K++<J*20){let U=Z()*l8,G=64+Math.pow(Z(),0.7)*190,V=Math.cos(U)*G,D=Math.sin(U)*G;if(Math.hypot(V-49.5,D+49.5)<18)continue;X.push({x:V,z:D,s:0.9+Z()*1.5})}let q=new g6(W,Y,X.length),H=new T8;return X.forEach((U,G)=>{H.position.set(U.x,$6(U.x,U.z)-0.2,U.z),H.rotation.set((Z()-0.5)*0.06,Z()*l8,(Z()-0.5)*0.06),H.scale.set(U.s*(0.9+Z()*0.2),U.s*(0.85+Z()*0.35),U.s*(0.9+Z()*0.2)),H.updateMatrix(),q.setMatrixAt(G,H.matrix)}),q.castShadow=!0,q.receiveShadow=!0,q.computeBoundingSphere(),q}function hq(J){let Z=new j0,Q=new P0({color:"#c7d3ea",flatShading:!0,roughness:1,fog:!0});for(let $=0;$<26;$++){let W=$/26*l8+J()*0.2,Y=380+J()*120,X=70+J()*110,K=new _8(60+J()*70,X,7,3),q=K.attributes.position;for(let U=0;U<q.count;U++)if(q.getY(U)<X/2-0.1)q.setXYZ(U,q.getX(U)*(0.85+qQ(q.getX(U),q.getY(U),$)*0.4),q.getY(U),q.getZ(U)*(0.85+qQ(q.getZ(U),$,q.getY(U))*0.4));K.computeVertexNormals();let H=new t(K,Q);H.position.set(Math.cos(W)*Y,X/2-12,Math.sin(W)*Y),Z.add(H)}return Z}function bq(J){J.updateMatrixWorld(!0);let Z=new Map,Q=[];J.traverse((W)=>{if(!W.isMesh||W.isInstancedMesh||Array.isArray(W.material))return;for(let q=W;q;q=q.parent)if(q.userData.dynamic)return;let Y=W.geometry.index?W.geometry.toNonIndexed():W.geometry.clone();Y.applyMatrix4(W.matrixWorld);let X=["position","normal","uv"];if(W.material.vertexColors)X.push("color");for(let q of Object.keys(Y.attributes))if(!X.includes(q))Y.deleteAttribute(q);if(!Y.attributes.uv)Y.setAttribute("uv",new Z8(new Float32Array(Y.attributes.position.count*2),2));if(!Y.attributes.normal)Y.computeVertexNormals();Y.clearGroups();let K=W.material.uuid;if(!Z.has(K))Z.set(K,{mat:W.material,list:[],shadow:W.castShadow!==!1});Z.get(K).list.push(Y),Q.push(W)});let $=new j0;for(let{mat:W,list:Y}of Z.values()){let X=XQ(Y,!1);if(!X)continue;let K=new t(X,W);K.castShadow=!W.emissiveIntensity||W.emissiveIntensity<1,K.receiveShadow=!0,$.add(K)}return Q.forEach((W)=>W.removeFromParent()),$}function hW(J,{lowQuality:Z}){Vq();let Q=W6(2025),$={value:0},W=[],Y=[],X=[],K=[],q=Gq();J.add(q.mesh),J.add(Fq($)),J.add(Dq()),J.add(hq(Q));let H=new k(-0.42,0.5,-0.76).normalize(),U=new t(new o0(26,32,16),new B8({color:new H0(2.4,2.35,2.1),fog:!1}));U.position.copy(H).multiplyScalar(820),J.add(U);let G=new B9(new p6({map:d6(),color:new H0(0.5,0.55,0.8),blending:f5,depthWrite:!1,fog:!1,transparent:!0}));G.position.copy(U.position),G.scale.setScalar(260),J.add(G);let V=new oZ("#5468b8","#1a1c34",1.1);J.add(V);let D=new rZ("#b4c6ff",1.4);D.position.copy(H).multiplyScalar(90),D.castShadow=!0,D.shadow.mapSize.setScalar(Z?1024:4096);let O=D.shadow.camera;O.left=O.bottom=-62,O.right=O.top=62,O.near=10,O.far=220,D.shadow.bias=-0.0004,D.shadow.normalBias=0.04,J.add(D);let R=new j0;J.add(R);let E=new M7(0.085),F=new M7(0.1),_=[],N=Nq(F);N.group.userData.dynamic=!0,R.add(N.group);let z=Sq(Q);z.group.visible=!1,J.add(z.group),W.push({x:0,z:0,r:5.2});let A=[],P=[];for(let r=0;r<12;r++){let $0=15+r*30,Q0=C6($0,15),w=Bq();w.position.copy(Q0),R.add(w),W.push({x:Q0.x,z:Q0.z,r:0.35}),A.push(new k(Q0.x,3.75,Q0.z))}for(let r=0;r<12;r++){let $0=A[r],Q0=A[(r+1)%12],w=16,B=null;for(let a=0;a<=16;a++){let o=a/16,x0=$0.clone().lerp(Q0,o);if(x0.y-=Math.sin(o*Math.PI)*1.1,a>0&&a<16)E.add(x0.clone().setY(x0.y-0.1),P6[(r+a)%P6.length]);if(B)P.push(B,x0);B=x0}let b=new k(0,N.top-1.5,0),i=$0;for(let a=1;a<26;a++){let o=a/26,x0=b.clone().lerp(i,o);if(x0.y-=Math.sin(o*Math.PI)*2.2,Math.hypot(x0.x,x0.z)>7.5&&a%2===0)E.add(x0,r%2?"#fff1d6":"#ffd36b")}}let C=new gZ(new M8().setFromPoints(P),new _J({color:"#15161d"}));J.add(C);let S=[];for(let r=0;r<4;r++)for(let $0 of[22.5,45,67.5])S.push(r*90+$0);let L=Z?4:12;S.forEach((r,$0)=>{let[Q0,w]=Oq[$0],B=Mq(Q0,w,Q),b=C6(r,25);if(B.group.position.copy(b),B.group.lookAt(0,0,0),R.add(B.group),B.group.updateMatrixWorld(!0),B.bulbs.forEach((i)=>E.add(B.group.localToWorld(i.p.clone()),i.c)),B.icicles.forEach((i)=>_.push({p:B.group.localToWorld(i.p.clone()),s:i.s})),$0%(12/L)===0){let i=new Q6("#ffb867",14,10,2);i.position.copy(B.group.localToWorld(B.lamp.clone())),J.add(i)}W.push({x:b.x,z:b.z,r:2.7})});let M=[];for(let r=0;r<16;r++){let $0=11.25+r*22.5,Q0=(w)=>Math.abs(($0-w+540)%360-180)<13;if(Q0(0)||Q0(90)||Q0(180)||Q0(270)||Q0(135))continue;M.push({a:$0,r:41})}for(let r=0;r<18;r++){let $0=10+r*20;if(((w,B)=>Math.abs(($0-w+540)%360-180)<B)(315,24))continue;M.push({a:$0,r:54+Q()*3})}M.forEach((r,$0)=>{let Q0=zq(Q,$0),w=C6(r.a,r.r);w.y=$6(w.x,w.z),Q0.group.position.copy(w),Q0.group.lookAt(0,w.y,0),Q0.group.rotateY((Q()-0.5)*0.3),R.add(Q0.group),Q0.group.updateMatrixWorld(!0),Q0.bulbs.forEach((B)=>E.add(Q0.group.localToWorld(B.p.clone()),B.c)),Q0.icicles.forEach((B)=>_.push({p:Q0.group.localToWorld(B.p.clone()),s:B.s})),W.push({x:w.x,z:w.z,r:Math.max(Q0.w,Q0.d)/2+0.6})});let T=yq(Q),j=C6(135,37);T.group.position.copy(j),R.add(T.group),W.push({x:j.x,z:j.z,r:5.6}),K.push(T.update);let y=fq(),h=C6(315,70);h.y=$6(h.x,h.z),y.group.position.copy(h),y.group.lookAt(0,h.y,0),R.add(y.group),W.push({x:h.x,z:h.z,r:5}),K.push(y.update);for(let[r,$0]of[[160,11],[300,32],[40,33],[205,47]]){let Q0=_q(Q),w=C6(r,$0);w.y=$6(w.x,w.z),Q0.position.copy(w),Q0.lookAt(0,w.y,0),R.add(Q0),W.push({x:w.x,z:w.z,r:1.1})}let s=[];for(let r=0;r<24;r++){let $0=r*15+7.5,Q0=(B,b)=>Math.abs(($0-B+540)%360-180)<b;if(Q0(0,9)||Q0(90,9)||Q0(180,9)||Q0(270,9)||Q0(135,14))continue;let w=C6($0,32+Q()*2);s.push({x:w.x,z:w.z,s:0.55+Q()*0.3}),W.push({x:w.x,z:w.z,r:1})}J.add(xq(Z?380:900,Q,s));let n=new g6(new _8(0.045,1,6).rotateX(Math.PI).translate(0,-0.5,0),new P0({color:"#dff3ff",roughness:0.08,metalness:0.1,transparent:!0,opacity:0.85,emissive:"#7fb6ff",emissiveIntensity:0.15}),_.length),q0=new T8;_.forEach((r,$0)=>{q0.position.copy(r.p),q0.scale.set(1,r.s,1),q0.updateMatrix(),n.setMatrixAt($0,q0.matrix)}),n.computeBoundingSphere(),J.add(n);let l=(r,$0,Q0,w,B,b=3.2,i=3.2)=>{let a=C6(w,B);Q0.position.copy(a),Q0.lookAt(0,0,0),R.add(Q0);let o=E7($0);return o.position.set(a.x,i,a.z),o.userData.baseY=i,J.add(o),X.push(o),Y.push({id:r,label:$0,pos:a,radius:b,sprite:o}),a},J0=l("letter","✉️ 산타에게 편지",Cq(),0,19.5,4,3.8);W.push({x:J0.x,z:J0.z,r:1.4}),J0=l("card","\uD83D\uDC8C 크리스마스 카드",Lq(),90,19.5,3.8,3.4),W.push({x:J0.x,z:J0.z,r:0.7}),J0=l("wish","\uD83C\uDFEE 소원 등 날리기",Pq(),180,19.5,4.2,4.2),W.push({x:J0.x,z:J0.z,r:1.7});let _0=Aq();J0=l("sleigh","\uD83D\uDEF7 산타 썰매 부르기",_0.group,270,19.5,4,4.6),W.push({x:J0.x,z:J0.z,r:1.3}),J0=l("fireworks","\uD83C\uDF86 불꽃놀이",Iq(),45,10,3.4,2.9),W.push({x:J0.x,z:J0.z,r:0.9}),J0=l("mirror","\uD83E\uDDDD 요정 꾸미기",jq(),225,10,3.2,3.7),W.push({x:J0.x,z:J0.z,r:0.6}),J0=l("gifts","\uD83C\uDF81 미니게임: 선물 받기",kq(),315,10,3.4,3.4),W.push({x:J0.x,z:J0.z,r:1.1}),J0=l("snowball","☃️ 미니게임: 눈덩이 과녁",wq(),135,10,3.4,3.4),W.push({x:J0.x,z:J0.z,r:1.2}),J0=l("duel","⚔️ 미니게임: 눈싸움 결투",Tq(),270,8.6,3.2,3.4),W.push({x:J0.x,z:J0.z,r:0.9});let b0=vq();J0=l("boss","\uD83D\uDD2E 마왕의 구슬",b0.group,90,8.6,3,3.2),W.push({x:J0.x,z:J0.z,r:0.8}),K.push(b0.update);{let r=E7("\uD83C\uDF84 트리 불빛 바꾸기");r.position.set(0,4.2,7.3),r.userData.baseY=4.2,J.add(r),X.push(r),Y.push({id:"tree",label:"\uD83C\uDF84 트리 불빛 바꾸기",pos:new k(0,0,0),radius:9,sprite:r,ring:5.2})}E.build(J,5),F.build(N.group,5),R.add(bq(R));let t0=0,Z0=0,F0=0,p0=new H0(1,0.08,0.03),S0={fog:J.fog?J.fog.color.clone():null,hemiSky:V.color.clone(),hemiGround:V.groundColor.clone(),moon:D.color.clone()},L0=new H0().setRGB(0.16,0.015,0.01,NJ),c0=new H0("#8a2a30"),W8=new H0("#2a0806"),s0=new H0("#ff8a6a"),K0=new H0("#ffb867"),M0=new H0("#ff2a0a");function v(r,$0=0,Q0=0){if(F0=r,q.uniforms.uDemon.value=r,S0.fog&&J.fog)J.fog.color.copy(S0.fog).lerp(L0,r);V.color.copy(S0.hemiSky).lerp(c0,r),V.groundColor.copy(S0.hemiGround).lerp(W8,r),D.color.copy(S0.moon).lerp(s0,r),N.light.color.copy(K0).lerp(M0,r),N.light.intensity=90+300*r;let w=Math.min(1,r*1.7);N.group.visible=w<0.999,N.group.scale.set(1-w*0.6,Math.max(0.001,1-w),1-w*0.6);let B=Math.sin(Q0*47)*$0*0.25,b=Math.cos(Q0*39)*$0*0.25;N.group.position.set(B,0,b);let i=Math.max(0,(r-0.25)/0.75);z.group.visible=i>0.001,z.group.scale.setScalar(0.35+0.65*i),z.group.position.set(B,-7*(1-i),b)}let k0=F.pos.map((r)=>r.y/N.top),E0=F.pos.map((r)=>Math.atan2(r.z,r.x)/l8+0.5),f0=[(r,$0,Q0,w,B)=>$0.copy(Q0).multiplyScalar(0.55+0.45*Math.sin(B*2.2+w)),(r,$0,Q0,w,B)=>$0.setRGB(1,0.78,0.45).multiplyScalar(0.25+0.75*Math.max(0,Math.sin(k0[r]*18-B*4))**2),(r,$0,Q0,w,B)=>$0.setHSL((k0[r]*0.8+B*0.15)%1,0.95,0.55),(r,$0,Q0,w,B)=>$0.set((r+Math.floor(B*2))%2?"#ff2a3a":"#2aff7a").multiplyScalar(0.8),(r,$0,Q0,w,B)=>$0.setRGB(0.75,0.85,1).multiplyScalar(Math.sin(B*5+w*3)>0.92?2:0.25+0.2*Math.sin(E0[r]*l8*3+B))];function G0(r,$0,Q0){q.uniforms.uTime.value=r,$.value=r,N.star.rotation.y=r*0.6;let w=f0[t0];if(F.update((B,b,i,a)=>w(B,b,i,a,r)),E.update((B,b,i,a)=>b.copy(i).lerp(p0,F0).multiplyScalar(0.62+0.38*Math.sin(r*(1.6+F0*6)+a))),F0>0)z.update(r,$0);for(let B of K)B(r);for(let B of X)B.position.y=B.userData.baseY+Math.sin(r*2+B.position.x)*0.08;if(Z0>0)Z0=Math.max(0,Z0-$0*0.5),_0.bell.rotation.z=Math.sin(r*9)*0.35*Z0;if(Q0){let B=D.target.position;B.set(Q0.position.x*0.5,0,Q0.position.z*0.5),B.x=Math.max(-40,Math.min(40,B.x)),B.z=Math.max(-40,Math.min(40,B.z)),D.position.copy(B).addScaledVector(H,90),D.target.updateMatrixWorld()}}return{update:G0,colliders:W,hotspots:Y,moonDir:H,treeTop:N.top,cycleTree(){return t0=(t0+1)%f0.length,t0},ringBell(){Z0=1},setDemon:v,demon:z,panic:!1,setShadowQuality(r){D.shadow.mapSize.setScalar(r?1024:4096),D.shadow.map?.dispose(),D.shadow.map=null}}}function bW(J){let $=new M8,W=new Float32Array(J*4);for(let q=0;q<J*4;q++)W[q]=Math.random();$.setAttribute("position",new x8(new Float32Array(J*3),3)),$.setAttribute("seed",new x8(W,4));let Y={uTime:{value:0},uCenter:{value:new k},uMap:{value:d6()},uScale:{value:1},uWind:{value:1}},X=new b8({uniforms:Y,transparent:!0,depthWrite:!1,blending:f5,vertexShader:`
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
      }`}),K=new K7($,X);return K.frustumCulled=!1,{points:K,update(q,H,U){Y.uTime.value=q,Y.uCenter.value.copy(H),Y.uScale.value=U}}}var I6=[{name:"숲속 초록",body:"#2d8a4e",hat:"#c8102e",legs:"#f2f2f2"},{name:"산타 빨강",body:"#c8102e",hat:"#2d8a4e",legs:"#f2f2f2"},{name:"눈꽃 파랑",body:"#2f6fd0",hat:"#f2f2f2",legs:"#1b2b55"},{name:"라벤더",body:"#8e5bd6",hat:"#ffd36b",legs:"#f2f2f2"},{name:"진저 브라운",body:"#a0612d",hat:"#c8102e",legs:"#f6e3c4"},{name:"핑크 캔디",body:"#e86a92",hat:"#f2f2f2",legs:"#c8102e"},{name:"골드",body:"#d9a433",hat:"#7a1e24",legs:"#f2f2f2"},{name:"한밤 네이비",body:"#1d2a55",hat:"#ffd36b",legs:"#c8102e"}],X6=["#ffd9c0","#f1c19a","#d79b6e","#a56a43","#7a4a2a"],Y6=(J,Z={})=>new P0({color:J,roughness:0.6,...Z});function yJ(J=I6[0],Z=X6[0]){let Q=new j0,$=new j0;Q.add($);let W={body:Y6(J.body,{roughness:0.75}),hat:Y6(J.hat,{roughness:0.8}),legs:Y6(J.legs,{roughness:0.7}),skin:Y6(Z,{roughness:0.55}),white:Y6("#f7f7f2",{roughness:0.95}),dark:Y6("#1a1414",{roughness:0.4}),gold:Y6("#e8b64a",{metalness:1,roughness:0.3}),cheek:Y6("#ff8f9a",{roughness:0.6,transparent:!0,opacity:0.55}),shoe:Y6("#5b2f1a",{roughness:0.5})},Y=(F,_,N,z,A,P=$)=>{let C=new t(F,_);return C.position.set(N,z,A),C.castShadow=!0,P.add(C),C},X=[];for(let F of[1,-1]){let _=new j0;_.position.set(F*0.13,0.62,0),$.add(_),Y(new h5(0.1,0.32,4,10),W.legs,0,-0.26,0,_);let N=Y(new h5(0.09,0.16,4,10),W.shoe,0,-0.5,0.06,_);N.rotation.x=Math.PI/2;let z=Y(new _8(0.06,0.18,8),W.shoe,0,-0.44,0.25,_);z.rotation.x=-0.6,X.push(_)}let K=Y(new _6([new e(0,0),new e(0.4,0),new e(0.36,0.2),new e(0.3,0.45),new e(0.26,0.62),new e(0.12,0.7),new e(0,0.7)],20),W.body,0,0.6,0);for(let F=0;F<10;F++){let _=F/10*Math.PI*2,N=Y(new _8(0.09,0.16,4),W.body,Math.sin(_)*0.36,0.56,Math.cos(_)*0.36);N.rotation.x=Math.PI}Y(new P8(0.33,0.33,0.08,20),W.dark,0,0.83,0),Y(new p8(0.14,0.11,0.04),W.gold,0,0.83,0.33);for(let F=0;F<3;F++)Y(new o0(0.03,8,6),W.gold,0,0.98+F*0.1,0.27-F*0.03);let q=Y(new F8(0.15,0.06,8,16),W.white,0,1.28,0);q.rotation.x=Math.PI/2;let H=[];for(let F of[1,-1]){let _=new j0;_.position.set(F*0.3,1.18,0),$.add(_);let N=Y(new h5(0.075,0.3,4,10),W.body,F*0.04,-0.2,0,_);N.rotation.z=F*0.15,Y(new o0(0.08,12,10),W.skin,F*0.07,-0.44,0,_),Y(new F8(0.07,0.03,6,12),W.white,F*0.065,-0.37,0,_).rotation.x=Math.PI/2,H.push(_)}let U=new j0;U.position.y=1.62,$.add(U),Y(new o0(0.32,24,18),W.skin,0,0,0,U);for(let F of[1,-1]){Y(new o0(0.045,10,8),W.dark,F*0.11,0.03,0.28,U),Y(new o0(0.015,6,4),W.white,F*0.1+0.012,0.05,0.32,U);let _=Y(new o0(0.06,10,8),W.cheek,F*0.19,-0.07,0.24,U);_.scale.set(1,0.6,0.4),_.castShadow=!1;let N=Y(new _8(0.08,0.32,10),W.skin,F*0.34,0.06,-0.02,U);N.rotation.z=F*-1.25,N.rotation.x=-0.25}Y(new o0(0.05,10,8),W.skin,0,-0.03,0.31,U);let G=Y(new F8(0.07,0.014,6,16,Math.PI),W.dark,0,-0.1,0.285,U);G.rotation.z=Math.PI;let V=new j0;V.position.y=0.18,U.add(V);let D=Y(new F8(0.3,0.07,10,24),W.white,0,0,0,V);D.rotation.x=Math.PI/2;let O=new j0;V.add(O),Y(new _8(0.3,0.75,20,3),W.hat,0,0.37,0,O);let R=Y(new o0(0.09,12,10),W.white,0,0.76,0,O);O.rotation.x=-0.35;let E=Y(new o0(0.05,10,8),W.gold,0,0.82,0,O);return E.visible=!1,Q.userData={body:$,legs:X,arms:H,head:U,hat:V,hatTip:O,pom:R,mats:W,phase:Math.random()*10},Q}function pW(J,Z,Q){let $=J.userData.mats;if($.body.color.set(Z.body),$.hat.color.set(Z.hat),$.legs.color.set(Z.legs),Q)$.skin.color.set(Q)}function c6(J,Z,Q,$=!1,W=0){let Y=J.userData;Y.phase+=Z*(4+Q*8)*(Q>0.02?1:0.3);let X=Y.phase,K=Math.sin(X)*0.7*Q;if($)Y.legs[0].rotation.x=-0.5,Y.legs[1].rotation.x=0.3,Y.arms[0].rotation.z=2.4,Y.arms[1].rotation.z=-2.4;else Y.legs[0].rotation.x=K,Y.legs[1].rotation.x=-K,Y.arms[0].rotation.x=-K*0.8,Y.arms[1].rotation.x=K*0.8,Y.arms[0].rotation.z=0.08,Y.arms[1].rotation.z=W>0?-2.6+Math.sin(X*3)*0.35:-0.08;Y.body.position.y=$?0:Math.abs(Math.sin(X))*0.07*Q+Math.sin(X*0.5)*0.01,Y.body.rotation.z=Math.sin(X)*0.04*Q,Y.head.rotation.y=Math.sin(X*0.21)*0.15*(1-Q),Y.hatTip.rotation.z=Math.sin(X)*0.18*Q+Math.sin(X*0.3)*0.05,Y.hatTip.rotation.x=-0.35-Q*0.25,Y.extra?.(Z,X,Q)}var GQ=(J,Z)=>new P0({color:J,emissive:J,emissiveIntensity:Z,roughness:0.3});function r0(J,Z,Q,$=0,W=0,Y=0){let X=new t(J,Z);return X.position.set($,W,Y),X.castShadow=!0,Q.add(X),X}function FQ(J,Z,Q){let $=new o0(J,24,18,Math.PI/2+Z,Math.PI*2-Z*2,0,Math.PI*0.62),W=Q.clone();return W.side=u8,new t($,W)}var z7={rudolph:{outfit:{body:"#7a4a2a",hat:"#7a4a2a",legs:"#5a3520"},dress(J){let Z=J.userData,Q=new P0({color:"#7a4a2a",roughness:0.95}),$=new P0({color:"#f3e2c4",roughness:0.95}),W=new P0({color:"#d9c09a",roughness:0.7});Z.hat.visible=!1;let Y=FQ(0.37,1.05,Q);Y.position.set(0,0.03,-0.02),Y.castShadow=!0,Z.head.add(Y);for(let H of[1,-1]){let U=new j0;U.position.set(H*0.17,0.3,-0.04),U.rotation.z=H*-0.45,Z.head.add(U),r0(new P8(0.03,0.045,0.5,8),W,U,0,0.25,0);for(let[V,D,O]of[[0.18,0.22,0.9],[0.34,0.18,0.8],[0.42,0.16,-0.7]]){let R=r0(new P8(0.02,0.028,D,6),W,U,H*Math.sin(O)*D*0.5,V+Math.cos(Math.abs(O))*D*0.5,0);R.rotation.z=-H*O}let G=r0(new o0(0.08,10,8),Q,Z.head,H*0.3,0.2,-0.05);G.scale.set(0.5,1.2,0.35),G.rotation.z=H*-0.8}r0(new o0(0.075,14,12),GQ("#ff2a2a",7),Z.head,0,-0.03,0.33),r0(new o0(0.2,16,12),$,Z.body,0,1,0.24).scale.set(1,1.3,0.35),r0(new o0(0.09,10,8),$,Z.body,0,0.72,-0.36);let K=r0(new F8(0.17,0.035,8,20),new P0({color:"#c8102e",roughness:0.5}),Z.body,0,1.27,0);K.rotation.x=Math.PI/2;let q=r0(new o0(0.065,14,10),new P0({color:"#f2c14e",metalness:1,roughness:0.25}),Z.body,0,1.19,0.18);Z.extra=(H,U,G)=>{q.position.x=Math.sin(U*2)*0.02*(0.3+G)}}},snowqueen:{outfit:{body:"#bfe3ff",hat:"#ffffff",legs:"#8fc1ff"},dress(J){let Z=J.userData,Q=new P0({color:"#eef3ff",roughness:0.55}),$=GQ("#9fdcff",2.2),W=new P0({color:"#e6ecf5",metalness:1,roughness:0.18});Z.hat.visible=!1;let Y=FQ(0.345,0.85,Q);Y.position.set(0,0.03,-0.01),Z.head.add(Y),r0(new h5(0.2,0.55,6,14),Q,Z.head,0,-0.38,-0.16).scale.set(1.25,1,0.6);let K=new j0;K.position.set(0,0.24,-0.02),K.rotation.x=-0.15,Z.head.add(K);let q=r0(new F8(0.2,0.022,8,28),W,K);q.rotation.x=Math.PI/2;for(let _=0;_<7;_++){let N=_/7*Math.PI*2,z=_===0?0.32:0.14+_%2*0.08;r0(new _8(0.035,z,6),$,K,Math.sin(N)*0.2,z/2,Math.cos(N)*0.2).rotation.set(Math.cos(N)*0.25,0,-Math.sin(N)*0.25)}let H=new _6([new e(0.27,0),new e(0.33,-0.15),new e(0.45,-0.45),new e(0.58,-0.75),new e(0.62,-0.8),new e(0,-0.8)],28),U=new P0({color:"#cbe9ff",roughness:0.35,metalness:0.15,emissive:"#5fb6ff",emissiveIntensity:0.18});r0(H,U,Z.body,0,0.85,0);let G=new P0({color:"#a8d8ff",transparent:!0,opacity:0.55,side:u8,roughness:0.2,emissive:"#5fb6ff",emissiveIntensity:0.3}),V=new t(new P8(0.3,0.7,1.25,20,1,!0,Math.PI*0.62,Math.PI*0.76),G);V.position.set(0,0.68,-0.04),Z.body.add(V);let D=new j0;D.position.set(0.07,-0.44,0.02),D.rotation.x=-1.1,Z.arms[0].add(D),r0(new P8(0.015,0.02,0.6,8),W,D,0,0.25,0);let O=r0(new V7(0.08),GQ("#e8f6ff",6),D,0,0.58,0),R=new j0;R.position.y=1.2,J.add(R);let E=[];for(let _=0;_<6;_++){let N=r0(new V7(0.045),$,R);N.userData.a=_/6*Math.PI*2,E.push(N)}let F=0;Z.extra=(_)=>{F+=_,O.rotation.y+=_*3,O.scale.setScalar(1+Math.sin(F*6)*0.2);for(let N of E){let z=N.userData.a+F*1.2;N.position.set(Math.cos(z)*0.75,Math.sin(F*2+N.userData.a*2)*0.35,Math.sin(z)*0.75),N.rotation.y+=_*4}}}}};z7.poop={outfit:{body:"#7a4a24",hat:"#7a4a24",legs:"#5a3418"},dress(J){let Z=J.userData,Q=new P0({color:"#7a4a24",roughness:0.3,metalness:0.05}),$=new P0({color:"#111111",roughness:0.5});Z.hat.visible=!1;let W=new j0;W.position.y=0.2,Z.head.add(W),[[0.3,0.13,0],[0.22,0.11,0.17],[0.13,0.09,0.31]].forEach(([O,R,E])=>{let F=r0(new F8(O,R,12,28),Q,W,0,E,0);F.rotation.x=Math.PI/2});let Y=r0(new _8(0.09,0.22,12),Q,W,0.03,0.47,0);Y.rotation.z=-0.5;let X=r0(new F8(0.34,0.13,12,28),Q,Z.body,0,0.72,0);X.rotation.x=Math.PI/2;let K=new j0;K.position.set(0.07,-0.5,0.06),Z.arms[0].add(K),r0(new P8(0.09,0.09,0.16,16),new P0({color:"#fafafa",roughness:0.9}),K);let q=r0(new N5(0.14,0.35),new P0({color:"#fafafa",roughness:0.9,side:u8}),K,0.09,-0.17,0);q.rotation.y=Math.PI/2;let H=new P0({color:"#9be36a",emissive:"#7bd04a",emissiveIntensity:0.9,transparent:!0,opacity:0.6}),U=[];for(let O=0;O<3;O++){let R=[];for(let F=0;F<=12;F++)R.push(new k(Math.sin(F*0.9)*0.08,F*0.05,0));let E=new t(new L9(new B6(R),24,0.018,6),H);E.position.set((O-1)*0.22,2.55,-0.05),E.userData.phase=O*2.1,J.add(E),U.push(E)}let G=[],V=new B8({color:"#dfe8ff",transparent:!0,opacity:0.7,side:u8});for(let O=0;O<4;O++){let R=new j0;r0(new o0(0.035,8,6),$,R);for(let E of[1,-1]){let F=new t(new N5(0.06,0.035),V);F.position.set(E*0.04,0.02,0),F.userData.side=E,R.add(F)}R.userData={a:O/4*Math.PI*2,r:0.45+O*0.08,h:1.9+O*0.15,sp:2+O*0.7},J.add(R),G.push(R)}let D=0;Z.extra=(O)=>{D+=O;for(let R of U){let E=(D*0.5+R.userData.phase)%1;R.position.y=2.45+E*0.5,R.material.opacity=0.6*Math.sin(E*Math.PI),R.rotation.y=Math.sin(D+R.userData.phase)*0.6}for(let R of G){let E=R.userData,F=E.a+D*E.sp;R.position.set(Math.cos(F)*E.r+Math.sin(D*7+E.a)*0.05,E.h+Math.sin(D*5+E.a)*0.12,Math.sin(F)*E.r),R.rotation.y=-F;for(let _ of R.children)if(_.userData.side)_.rotation.y=_.userData.side*Math.sin(D*60)*0.8}}}};z7.santa={outfit:{body:"#c8102e",hat:"#c8102e",legs:"#c8102e"},dress(J){let Z=J.userData,Q=new P0({color:"#c8102e",roughness:0.7}),$=new P0({color:"#f7f7f2",roughness:1}),W=new P0({color:"#141414",roughness:0.35}),Y=new P0({color:"#f2c14e",metalness:1,roughness:0.25});r0(new o0(0.27,18,14),$,Z.head,0,-0.2,0.15).scale.set(1.1,1.05,0.7);for(let D of[1,-1]){let O=r0(new h5(0.045,0.12,4,8),$,Z.head,D*0.08,-0.08,0.3);O.rotation.z=D*1.2}for(let D of[1,-1])r0(new F8(0.065,0.012,6,18),Y,Z.head,D*0.11,0.03,0.31);r0(new P8(0.008,0.008,0.08,6),Y,Z.head,0,0.04,0.32).rotation.z=Math.PI/2,r0(new o0(0.36,20,16),Q,Z.body,0,0.98,0.08);let K=r0(new F8(0.36,0.06,8,28),W,Z.body,0,0.86,0.05);K.rotation.x=Math.PI/2;let q=r0(new p8(0.2,0.15,0.04),Y,Z.body,0,0.86,0.42);r0(new p8(0.12,0.08,0.05),W,q,0,0,0.005);let H=r0(new F8(0.4,0.07,8,28),$,Z.body,0,0.6,0);H.rotation.x=Math.PI/2;for(let D=0;D<2;D++)r0(new o0(0.04,8,6),$,Z.body,0,1.12+D*0.13,0.4-D*0.05);let U=r0(new o0(0.38,16,12),new P0({color:"#8b5a2b",roughness:1}),Z.body,0,1.05,-0.48);U.scale.set(1,1.15,0.8),["#2d7d46","#2559c9","#f2c14e"].forEach((D,O)=>{r0(new p8(0.16,0.16,0.16),new P0({color:D,roughness:0.5}),Z.body,(O-1)*0.14,1.5,-0.5).rotation.set(0.3*O,O,0.2)});let V=0;Z.extra=(D,O,R)=>{V+=D,U.rotation.z=Math.sin(O)*0.08*R}}};z7.ginger={outfit:{body:"#b5713a",hat:"#b5713a",legs:"#b5713a"},dress(J){let Z=J.userData;Z.hat.visible=!1,Z.mats.skin.color.set("#c47f45"),Z.mats.cheek.color.set("#ff5a6e");let Q=new P0({color:"#ffffff",roughness:0.4}),$=(q,H,U,G,V,D)=>{let O=[];for(let R=0;R<=U;R++)O.push(new k(-q/2+R/U*q,R%2?H:-H,0));return r0(new L9(new B6(O),U*8,0.018,6),Q,D,0,G,V)};$(0.32,0.025,8,0.2,0.25,Z.head).rotation.x=-0.6;let W=r0(new F8(0.06,0.02,6,16,Math.PI*1.6),Q,Z.head,0,0.33,0);W.rotation.x=Math.PI/2,$(0.5,0.03,10,0.68,0.33,Z.body),$(0.34,0.025,8,1.2,0.2,Z.body),["#e8203a","#2fbf5a","#e8203a"].forEach((q,H)=>{let U=r0(new o0(0.055,12,8,0,Math.PI*2,0,Math.PI/2),new P0({color:q,roughness:0.15,metalness:0.1}),Z.body,0,0.95+H*0.12,0.31-H*0.03);U.rotation.x=Math.PI/2});for(let q of[1,-1]){let H=r0(new _8(0.06,0.12,4),new P0({color:"#e8203a",roughness:0.5}),Z.body,q*0.06,1.28,0.16);H.rotation.z=q*Math.PI/2}for(let q of Z.arms)$(0.16,0.015,6,-0.32,0.08,q);for(let q of Z.legs)$(0.18,0.015,6,-0.38,0.11,q);let Y=pq(),X=new B6([new k(0,-0.25,0),new k(0,0.25,0),new k(0,0.42,0),new k(0.06,0.52,0),new k(0.15,0.52,0),new k(0.2,0.42,0)]),K=new j0;K.position.set(0.07,-0.44,0.04),K.rotation.x=-0.4,Z.arms[0].add(K),r0(new L9(X,40,0.035,10),new P0({map:Y,roughness:0.25}),K)}};z7.berry={outfit:{body:"#e8323f",hat:"#e8323f",legs:"#fff4f4"},dress(J){let Z=J.userData,Q=new P0({color:"#e8323f",roughness:0.45}),$=new P0({color:"#ffe066",roughness:0.4}),W=new P0({color:"#3cb55a",roughness:0.6,side:u8}),Y=new o0(0.018,6,4);Z.hat.visible=!1;let X=FQ(0.37,1,Q);X.position.set(0,0.03,-0.02),X.castShadow=!0,Z.head.add(X);for(let E=0;E<26;E++){let F=0.25+E%5*0.2,_=E*2.4,N=Math.sin(F)*Math.sin(_),z=Math.sin(F)*Math.cos(_),A=Math.cos(F);if(z>0.35&&A<0.75)continue;let P=r0(Y,$,Z.head,N*0.375,A*0.375+0.03,z*0.375-0.02);P.scale.set(1,1.6,1),P.lookAt(N*2,A*2,z*2)}let K=new j0;K.position.set(0,0.38,-0.03),Z.head.add(K);for(let E=0;E<6;E++){let F=E/6*Math.PI*2,_=r0(new o0(0.11,10,6),W,K,Math.sin(F)*0.1,0,Math.cos(F)*0.1);_.scale.set(0.45,0.12,1),_.rotation.y=F,_.rotation.x=0.35}let q=r0(new P8(0.018,0.025,0.14,6),W,K,0,0.07,0);q.rotation.z=0.3;for(let E=0;E<22;E++){let F=0.08+E%6*0.085,_=0.4-F*0.27+0.01,N=E*2.2;r0(Y,$,Z.body,Math.sin(N)*_,0.6+F,Math.cos(N)*_).scale.set(1,1.6,1)}for(let E=0;E<8;E++){let F=E/8*Math.PI*2,_=r0(new o0(0.09,10,6),W,Z.body,Math.sin(F)*0.17,1.27,Math.cos(F)*0.17);_.scale.set(0.5,0.15,1),_.rotation.y=F,_.rotation.x=-0.5}let H=new j0;H.position.set(0.08,-0.56,0.05),Z.arms[0].add(H);let U=new P0({color:"#c9915a",roughness:0.9,side:u8});r0(new P8(0.13,0.1,0.12,16,1,!0),U,H),r0(new U5(0.1,16),U,H,0,-0.06,0).rotation.x=-Math.PI/2;let G=r0(new F8(0.11,0.012,6,16,Math.PI),U,H,0,0.06,0);G.rotation.y=Math.PI/2;for(let E=0;E<4;E++){let F=r0(new _8(0.045,0.08,10),Q,H,Math.cos(E*1.6)*0.06,0.06,Math.sin(E*1.6)*0.06);F.rotation.x=Math.PI}let V=new L6;V.moveTo(0,-0.05),V.bezierCurveTo(-0.1,0.02,-0.06,0.09,0,0.04),V.bezierCurveTo(0.06,0.09,0.1,0.02,0,-0.05);let D=new kJ(V),O=[];for(let E=0;E<3;E++){let F=new t(D,new B8({color:new H0(2.2,0.7,1.1),transparent:!0,side:u8,depthWrite:!1}));F.userData.phase=E/3,J.add(F),O.push(F)}let R=0;Z.extra=(E)=>{R+=E,K.rotation.y=Math.sin(R*1.5)*0.15;for(let F of O){let _=(R*0.35+F.userData.phase)%1;F.position.set(Math.sin(_*8+F.userData.phase*6)*0.25,2.3+_*0.9,0.1),F.scale.setScalar(0.6+_*0.8),F.material.opacity=Math.sin(_*Math.PI),F.rotation.z=Math.sin(R*3+F.userData.phase*5)*0.3}}}};var A6;function pq(){if(A6)return A6;let J=document.createElement("canvas");J.width=128,J.height=32;let Z=J.getContext("2d");Z.fillStyle="#ffffff",Z.fillRect(0,0,128,32),Z.fillStyle="#e8203a";for(let Q=-32;Q<160;Q+=32)Z.beginPath(),Z.moveTo(Q,32),Z.lineTo(Q+14,32),Z.lineTo(Q+30,0),Z.lineTo(Q+16,0),Z.fill();return A6=new H7(J),A6.colorSpace=EJ,A6.wrapS=A6.wrapT=DJ,A6.repeat.set(6,1),A6}function gW(J,Z){let Q=z7[J],$=yJ(Q.outfit,Z);return Q.dress($),$}var n6=Math.PI*2;class uW{constructor(J=6000){this.max=J,this.pos=new Float32Array(J*3),this.col=new Float32Array(J*3),this.vel=new Float32Array(J*3),this.base=new Float32Array(J*3),this.life=new Float32Array(J),this.maxLife=new Float32Array(J),this.drag=new Float32Array(J),this.grav=new Float32Array(J),this.next=0;let Z=new M8;Z.setAttribute("position",new x8(this.pos,3).setUsage(kZ)),Z.setAttribute("color",new x8(this.col,3).setUsage(kZ)),this.points=new K7(Z,new LJ({size:0.42,map:d6(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:f5,sizeAttenuation:!0})),this.points.frustumCulled=!1}emit(J,Z,Q,$,{drag:W=0,grav:Y=0}={}){let X=this.next;this.next=(this.next+1)%this.max,this.pos.set([J.x,J.y,J.z],X*3),this.vel.set([Z.x,Z.y,Z.z],X*3),this.base.set([Q.r,Q.g,Q.b],X*3),this.life[X]=$,this.maxLife[X]=$,this.drag[X]=W,this.grav[X]=Y}update(J,Z){for(let Q=0;Q<this.max;Q++){if(this.life[Q]<=0){if(this.col[Q*3]!==0)this.col[Q*3]=this.col[Q*3+1]=this.col[Q*3+2]=0;continue}this.life[Q]-=J;let $=Q*3,W=Math.exp(-this.drag[Q]*J);this.vel[$]*=W,this.vel[$+1]=this.vel[$+1]*W-this.grav[Q]*J,this.vel[$+2]*=W,this.pos[$]+=this.vel[$]*J,this.pos[$+1]+=this.vel[$+1]*J,this.pos[$+2]+=this.vel[$+2]*J;let Y=Math.max(0,this.life[Q]/this.maxLife[Q]),X=Y<0.35?Math.sin(Z*40+Q)>0?1:0.2:1,K=Y*Y*X;this.col[$]=this.base[$]*K,this.col[$+1]=this.base[$+1]*K,this.col[$+2]=this.base[$+2]*K}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0}}var fJ=[[2,0.35,0.35],[2,1.5,0.4],[0.4,1.9,0.8],[0.5,1,2.2],[1.8,0.6,1.9],[1.8,1.8,1.8]];function mW(J,Z){let Q=new uW(9000);J.add(Q.points);let $=[],W=new Q6("#ffffff",0,140,1.6);W.userData.t=9,J.add(W);let Y=new k,X=new H0;function K(A,P=0){$.push({p:A.clone(),v:new k((Math.random()-0.5)*4,24+Math.random()*8,(Math.random()-0.5)*4),fuse:1.3+Math.random()*0.6,delay:P,col:fJ[Math.floor(Math.random()*fJ.length)],col2:fJ[Math.floor(Math.random()*fJ.length)],type:Math.floor(Math.random()*4),launched:!1})}function q(A){let[C,S,L]=A.col;W.color.setRGB(C,S,L).multiplyScalar(0.3),W.position.copy(A.p),W.userData.t=0;for(let M=0;M<260;M++){let T;if(A.type===1){let h=M/260*n6;T=Y.set(Math.cos(h),Math.sin(h)*0.3+(Math.random()-0.5)*0.08,Math.sin(h)).normalize()}else if(A.type===2){let h=M/260*n6,s=16*Math.sin(h)**3,n=13*Math.cos(h)-5*Math.cos(2*h)-2*Math.cos(3*h)-Math.cos(4*h);T=Y.set(s/17,n/17,(Math.random()-0.5)*0.1)}else{let h=Math.random()*2-1,s=Math.random()*n6,n=Math.sqrt(1-h*h);T=Y.set(n*Math.cos(s),h,n*Math.sin(s))}let j=A.type===2?11:12+Math.random()*3,y=M%3===0?A.col2:A.col;Q.emit(A.p,T.clone().multiplyScalar(j),X.setRGB(y[0],y[1],y[2]),1.8+Math.random()*0.9,{drag:1.6,grav:3.2})}if(A.type===3)for(let M=0;M<140;M++){let T=Math.random()*2-1,j=Math.random()*n6,y=Math.sqrt(1-T*T);Q.emit(A.p,Y.set(y*Math.cos(j),T,y*Math.sin(j)).multiplyScalar(6),X.setRGB(1.8,1.3,0.5),3.2,{drag:1,grav:2.2})}Z?.boom(A.p)}let H=new P8(0.42,0.3,0.85,14,1,!0),U=new P0({color:"#ffb35c",emissive:"#ff8a2a",emissiveIntensity:3.2,side:u8,roughness:0.6}),G=new B8({color:new H0(6,4,1.5)}),V=[];function D(A,P){let C=new j0;C.add(new t(H,U));let S=new t(new o0(0.1,8,6),G);if(S.position.y=-0.38,C.add(S),C.position.copy(A),J.add(C),V.push({g:C,rising:P,seed:Math.random()*100,drift:new k((Math.random()-0.5)*0.6,0,(Math.random()-0.5)*0.6),target:38+Math.random()*34}),V.length>80){let L=V.shift();J.remove(L.g)}}let O=new j0;{let A=new P0({color:"#c41e2e",roughness:0.35,metalness:0.25}),P=new P0({color:"#e8b64a",metalness:1,roughness:0.25}),C=new t(new p8(2.4,1,1.5),A);C.position.y=0.9,O.add(C);let S=new t(new p8(0.4,1,1.5),A);S.position.set(-1.1,1.6,0),O.add(S);let L=new t(new P8(0.5,0.5,1.5,16,1,!1,0,Math.PI),A);L.rotation.x=Math.PI/2,L.position.set(1.2,0.9,0),O.add(L);for(let l of[0.6,-0.6]){let J0=new t(new F8(1.5,0.06,6,30,Math.PI*0.7),P);J0.rotation.z=Math.PI*1.15,J0.position.set(0.2,1.2,l),O.add(J0)}let M=new j0,T=new t(new o0(0.6,16,12),A);T.scale.set(1,1.15,1),M.add(T);let j=new t(new o0(0.32,16,12),new P0({color:"#f1c19a"}));j.position.y=0.85,M.add(j);let y=new t(new o0(0.32,16,12),new P0({color:"#f7f7f2",roughness:1}));y.scale.set(1,1.2,0.8),y.position.set(0.12,0.62,0),M.add(y);let h=new t(new _8(0.3,0.6,16),A);h.position.y=1.25,h.rotation.z=0.4,M.add(h);let s=new t(new o0(0.1,8,6),y.material);s.position.set(-0.22,1.5,0),M.add(s),M.position.set(-0.4,1.9,0),O.add(M);let n=new t(new o0(0.6,14,10),new P0({color:"#7a5a3a",roughness:1}));n.position.set(-0.9,1.9,0.2),O.add(n),[[8.4,0],[5.9,0.75],[5.9,-0.75],[3.4,0.75],[3.4,-0.75]].forEach(([l,J0],_0)=>{let b0=VQ(_0===0);b0.scale.setScalar(0.9),b0.position.set(l,0.2,J0),b0.userData.phase=_0,O.add(b0)}),O.visible=!1,O.scale.setScalar(1.3),J.add(O)}let R=-1,E=26,F=[],_=new p8(0.6,0.4,0.04),N=new P0({color:"#fff6e4",emissive:"#ffe2a8",emissiveIntensity:0.6});function z(A,P){let C=new t(_,N),S=new t(new U5(0.07,12),new B8({color:new H0(2.5,0.2,0.2)}));S.position.z=0.025,C.add(S),C.position.copy(A),J.add(C),F.push({m:C,from:A.clone(),to:P.clone(),t:0})}return{fireworksShow(A){for(let C=0;C<9;C++){let S=A.clone().add(new k((Math.random()-0.5)*30,0,(Math.random()-0.5)*30));K(S,C*0.55+Math.random()*0.3)}},launchLantern(A){D(A.clone().add(new k(0,2.2,0)),!0)},restoreLanterns(A){for(let P=0;P<A;P++){let C=Math.random()*n6,S=10+Math.random()*45;D(new k(Math.cos(C)*S,36+Math.random()*34,Math.sin(C)*S),!1)}},callSleigh(){if(R>=0)return!1;return R=0,O.visible=!0,Z?.sleighBells(E),!0},sendLetter:z,sparkle(A,P,C=40){for(let S=0;S<C;S++){let L=Math.random()*2-1,M=Math.random()*n6,T=Math.sqrt(1-L*L),j=2.5+Math.random()*3.5;Q.emit(A,Y.set(T*Math.cos(M)*j,Math.abs(L)*j+1.5,T*Math.sin(M)*j),P,0.7+Math.random()*0.5,{drag:2.2,grav:5})}},update(A,P){for(let C=$.length-1;C>=0;C--){let S=$[C];if(S.delay>0){S.delay-=A;continue}if(!S.launched)S.launched=!0,Z?.whoosh();if(S.v.y-=9*A,S.p.addScaledVector(S.v,A),S.fuse-=A,Q.emit(S.p,Y.set((Math.random()-0.5)*1.5,-2,(Math.random()-0.5)*1.5),X.setRGB(2.5,1.6,0.7),0.6,{drag:2}),S.fuse<=0)q(S),$.splice(C,1)}W.userData.t+=A,W.intensity=Math.max(0,1-W.userData.t/0.9)*700;for(let C of V){let S=C.g.position.y;if(C.rising&&S<C.target)C.g.position.y+=A*(1+Math.min(1.5,(S-2)*0.05));else C.rising=!1,C.g.position.y+=Math.sin(P*0.3+C.seed)*0.004;C.g.position.x+=(C.drift.x+Math.sin(P*0.4+C.seed)*0.25)*A,C.g.position.z+=(C.drift.z+Math.cos(P*0.35+C.seed)*0.25)*A,C.g.rotation.y+=A*0.2,C.g.children[1].scale.setScalar(0.85+Math.sin(P*12+C.seed)*0.15)}if(R>=0){R+=A;let C=R/E,S=C*n6*1.25-Math.PI/2,L=46-C*10,M=16+Math.sin(C*Math.PI)*14+C*30,T=new k(Math.cos(S)*L,M,Math.sin(S)*L),j=new k(Math.cos(S+0.05)*L,M+0.2,Math.sin(S+0.05)*L);O.position.copy(T),O.lookAt(j),O.rotateY(-Math.PI/2),O.rotation.z+=Math.sin(P*2)*0.03;for(let h of O.children)if(h.userData.phase!==void 0)h.position.y=0.2+Math.sin(P*6+h.userData.phase)*0.25;let y=T.clone().addScaledVector(j.sub(T).normalize(),-2);for(let h=0;h<10;h++)Q.emit(y,Y.set((Math.random()-0.5)*1.5,(Math.random()-0.5)*1.5-1,(Math.random()-0.5)*1.5),X.setRGB(3,2.3,0.9),2.4,{drag:0.6,grav:0.4});if(C>=1)R=-1,O.visible=!1}for(let C=F.length-1;C>=0;C--){let S=F[C];S.t+=A/4;let L=Math.min(1,S.t),M=L*L*(3-2*L);if(S.m.position.lerpVectors(S.from,S.to,M),S.m.position.y+=Math.sin(L*Math.PI)*8,S.m.rotation.set(Math.sin(P*3)*0.3,P*2,Math.cos(P*2)*0.2),Math.random()<0.6)Q.emit(S.m.position,Y.set(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5),X.setRGB(2.4,2.2,1.5),1.2,{drag:1});if(L>=1)J.remove(S.m),F.splice(C,1)}Q.update(A,P)}}}var gq={C:0,D:2,E:4,F:5,G:7,A:9,B:11},uq=(J)=>12*(Number(J.at(-1))+1)+gq[J[0]]+(J[1]==="#"?1:J[1]==="b"?-1:0),DQ=(J)=>440*Math.pow(2,(J-69)/12),mq={C:{v:[55,60,64],b:36},F:{v:[57,60,65],b:41},G:{v:[55,59,62],b:43},G7:{v:[53,59,62],b:43},D7:{v:[54,57,60],b:38},Am:{v:[57,60,64],b:45}};function lW(J){return J.trim().split(/\s+/).map((Z)=>{let[Q,$]=Z.split(":");return[Q==="R"?null:uq(Q),Number($)]})}var dW=[{bpm:132,bar:4,oct:12,melody:lW(`
      E4:1 E4:1 E4:2  E4:1 E4:1 E4:2  E4:1 G4:1 C4:1.5 D4:0.5  E4:4
      F4:1 F4:1 F4:1.5 F4:0.5  F4:1 E4:1 E4:1 E4:0.5 E4:0.5  E4:1 D4:1 D4:1 E4:1  D4:2 G4:2
      E4:1 E4:1 E4:2  E4:1 E4:1 E4:2  E4:1 G4:1 C4:1.5 D4:0.5  E4:4
      F4:1 F4:1 F4:1.5 F4:0.5  F4:1 E4:1 E4:1 E4:0.5 E4:0.5  G4:1 G4:1 F4:1 D4:1  C4:4`),chords:"C C C C F C D7 G C C C C F C G7 C".split(" "),jingle:!0},{bpm:84,bar:3,oct:12,melody:lW(`
      G4:1.5 A4:0.5 G4:1 E4:3  G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 B4:3  C5:2 C5:1 G4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1 E4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 F5:1.5 D5:0.5 B4:1  C5:3 E5:3
      C5:1 G4:1 E4:1 G4:1.5 F4:0.5 D4:1  C4:6`),chords:"C C C C G7 G7 C C F F C C F F C C G7 G7 C C C G7 C C".split(" "),jingle:!1}];function cW(){let J=null,Z,Q,$,W,Y,X=!0,K=!1,q=null,H={song:0,bar:0,time:0,events:null};function U(){if(J)return;let N=window.AudioContext||window.webkitAudioContext;if(!N)return;J=new N,Z=J.createDynamicsCompressor(),Z.threshold.value=-14,Z.ratio.value=4;let z=J.createGain();z.gain.value=0.85,Z.connect(z).connect(J.destination),W=J.createConvolver();let A=J.sampleRate*3,P=J.createBuffer(2,A,J.sampleRate);for(let L=0;L<2;L++){let M=P.getChannelData(L);for(let T=0;T<A;T++)M[T]=(Math.random()*2-1)*Math.pow(1-T/A,3.2)}W.buffer=P;let C=J.createGain();C.gain.value=0.32,W.connect(C).connect(Z),Q=J.createGain(),Q.gain.value=X?0.42:0,Q.connect(Z),Q.connect(W),$=J.createGain(),$.gain.value=0.7,$.connect(Z),$.connect(W),Y=J.createBuffer(1,J.sampleRate*2,J.sampleRate);let S=Y.getChannelData(0);for(let L=0;L<S.length;L++)S[L]=Math.random()*2-1}function G(N,z,A=0.25,P=1.8,C=Q){let S=DQ(z),L=J.createOscillator();L.frequency.value=S;let M=J.createOscillator();M.frequency.value=S*3.5;let T=J.createGain();T.gain.setValueAtTime(S*2.2,N),T.gain.exponentialRampToValueAtTime(S*0.05,N+P*0.7),M.connect(T).connect(L.frequency);let j=J.createGain();j.gain.setValueAtTime(0,N),j.gain.linearRampToValueAtTime(A,N+0.004),j.gain.exponentialRampToValueAtTime(0.0005,N+P),L.connect(j).connect(C);let y=J.createOscillator();y.frequency.value=S*2;let h=J.createGain();h.gain.setValueAtTime(A*0.25,N),h.gain.exponentialRampToValueAtTime(0.0005,N+P*0.4),y.connect(h).connect(C);for(let s of[L,M,y])s.start(N),s.stop(N+P+0.05)}function V(N,z,A){let P=J.createBiquadFilter();P.type="lowpass",P.frequency.value=1100,P.Q.value=0.4;let C=J.createGain();C.gain.setValueAtTime(0,N),C.gain.linearRampToValueAtTime(0.05,N+0.35),C.gain.setValueAtTime(0.05,N+A-0.2),C.gain.linearRampToValueAtTime(0,N+A+0.25),P.connect(C).connect(Q);for(let S of z)for(let L of[-7,7]){let M=J.createOscillator();M.type="sawtooth",M.frequency.value=DQ(S),M.detune.value=L,M.connect(P),M.start(N),M.stop(N+A+0.3)}}function D(N,z,A){let P=J.createOscillator();P.type="triangle",P.frequency.value=DQ(z);let C=J.createGain();C.gain.setValueAtTime(0,N),C.gain.linearRampToValueAtTime(0.22,N+0.01),C.gain.exponentialRampToValueAtTime(0.01,N+A),P.connect(C).connect(Q),P.start(N),P.stop(N+A+0.05)}function O(N,z,{type:A="highpass",freq:P=6000,q:C=0.7,vel:S=0.08,dest:L=Q,sweep:M}={}){let T=J.createBufferSource();T.buffer=Y;let j=J.createBiquadFilter();if(j.type=A,j.frequency.setValueAtTime(P,N),M)j.frequency.exponentialRampToValueAtTime(M,N+z);j.Q.value=C;let y=J.createGain();y.gain.setValueAtTime(S,N),y.gain.exponentialRampToValueAtTime(0.0005,N+z),T.connect(j).connect(y).connect(L),T.start(N,Math.random()*1.5),T.stop(N+z+0.02)}function R(N){let z=[],A=0;for(let[P,C]of N.melody){let S=Math.floor(A/N.bar+0.000001);(z[S]||=[]).push({m:P,at:A-S*N.bar,d:C}),A+=C}return z}function E(){let N=dW[H.song];if(!H.events)H.events=R(N);let z=60/N.bpm,A=H.time,P=mq[N.chords[H.bar]],C=N.bar*z;if(V(A,P.v,C),N.bar===4)D(A,P.b,z*1.8),D(A+z*2,P.b+7,z*1.8);else D(A,P.b,C*0.9);for(let S of H.events[H.bar]||[]){if(S.m===null)continue;G(A+S.at*z,S.m+N.oct,0.2,Math.max(1.2,S.d*z*2))}if(N.jingle)for(let S=0;S<N.bar;S++)O(A+(S+0.5)*z,0.12,{vel:0.05});if(H.time+=C,H.bar++,H.bar>=N.chords.length)H.song=(H.song+1)%dW.length,H.bar=0,H.events=null,H.time+=z*2}function F(){if(!J)return;while(H.time<J.currentTime+0.6)E()}function _(){if(!J||q)return;H.time=J.currentTime+0.2,q=setInterval(F,120),F()}return{init(){if(U(),J?.state==="suspended")J.resume();_()},get musicOn(){return X},toggleMusic(){if(X=!X,J)Q.gain.setTargetAtTime(X&&!K?0.42:0,J.currentTime,0.3);return X},duck(N){if(K=N,J)Q.gain.setTargetAtTime(X&&!N?0.42:X?0.04:0,J.currentTime,0.5)},rumble(N=4){if(!J)return;let z=J.currentTime;O(z,N,{type:"lowpass",freq:160,sweep:60,q:1.2,vel:0.7,dest:$});let A=J.createOscillator();A.frequency.setValueAtTime(42,z),A.frequency.linearRampToValueAtTime(30,z+N);let P=J.createGain();P.gain.setValueAtTime(0.0001,z),P.gain.exponentialRampToValueAtTime(0.35,z+N*0.3),P.gain.exponentialRampToValueAtTime(0.001,z+N),A.connect(P).connect($),A.start(z),A.stop(z+N+0.05)},roar(){if(!J)return;let N=J.currentTime,z=J.createOscillator();z.type="sawtooth",z.frequency.setValueAtTime(95,N),z.frequency.exponentialRampToValueAtTime(48,N+1.5);let A=J.createBiquadFilter();A.type="lowpass",A.frequency.setValueAtTime(900,N),A.frequency.exponentialRampToValueAtTime(250,N+1.5);let P=J.createGain();P.gain.setValueAtTime(0.0001,N),P.gain.exponentialRampToValueAtTime(0.28,N+0.15),P.gain.exponentialRampToValueAtTime(0.001,N+1.6),z.connect(A).connect(P).connect($),z.start(N),z.stop(N+1.7),O(N,1.3,{type:"bandpass",freq:400,sweep:150,q:0.8,vel:0.25,dest:$})},chime(){if(!J)return;let N=J.currentTime;[84,88,91,96].forEach((z,A)=>G(N+A*0.07,z,0.18,1.4,$))},magic(){if(!J)return;let N=J.currentTime;[79,83,86,91,95,98].forEach((z,A)=>G(N+A*0.09,z,0.12,1.6,$)),O(N,1.2,{type:"bandpass",freq:3000,sweep:9000,vel:0.05,dest:$})},whoosh(){if(!J)return;O(J.currentTime,1.1,{type:"bandpass",freq:500,sweep:3500,q:1.2,vel:0.12,dest:$})},boom(){if(!J)return;let N=J.currentTime;O(N,1.6,{type:"lowpass",freq:500,sweep:80,q:0.8,vel:0.5,dest:$});let z=J.createOscillator();z.frequency.setValueAtTime(110,N),z.frequency.exponentialRampToValueAtTime(35,N+0.5);let A=J.createGain();A.gain.setValueAtTime(0.4,N),A.gain.exponentialRampToValueAtTime(0.001,N+0.6),z.connect(A).connect($),z.start(N),z.stop(N+0.65);for(let P=0;P<14;P++)O(N+0.35+Math.random()*1.1,0.03,{freq:4000,vel:0.08,dest:$})},sleighBells(N){if(!J)return;let z=J.currentTime;for(let A=0;A<N*4;A++){let P=z+A*0.25+Math.random()*0.04,C=Math.sin(A/(N*4)*Math.PI);if(O(P,0.14,{freq:6500,vel:0.09*C,dest:$}),A%2===0)G(P,96+(A%4?4:0),0.05*C,0.4,$)}},step(){if(!J)return;O(J.currentTime,0.09,{type:"bandpass",freq:1400+Math.random()*900,q:0.9,vel:0.06,dest:$})},blip(N){if(!J)return;let z=J.currentTime;if(N==="good")G(z,88,0.12,0.6,$);else if(N==="great")[88,92,95,100].forEach((A,P)=>G(z+P*0.06,A,0.12,0.9,$));else if(N==="tick")G(z,81,0.1,0.4,$);else if(N==="miss")O(z,0.18,{type:"lowpass",freq:900,vel:0.12,dest:$});else{let A=J.createOscillator();A.type="square",A.frequency.setValueAtTime(180,z),A.frequency.exponentialRampToValueAtTime(70,z+0.25);let P=J.createGain();P.gain.setValueAtTime(0.08,z),P.gain.exponentialRampToValueAtTime(0.001,z+0.3),A.connect(P).connect($),A.start(z),A.stop(z+0.32)}},jump(){if(!J)return;G(J.currentTime,91,0.06,0.4,$)}}}var G5=(J)=>document.getElementById(J);function D0(J,Z={},...Q){let $=document.createElement(J);for(let[W,Y]of Object.entries(Z))if(W==="class")$.className=Y;else if(W==="text")$.textContent=Y;else if(W.startsWith("on"))$.addEventListener(W.slice(2),Y);else if(W==="style")$.style.cssText=Y;else $.setAttribute(W,Y);for(let W of Q)if(W!=null)$.append(W);return $}var lq=null;function O5(...J){let Z=G5("modalBody");Z.replaceChildren(...J),G5("modal").hidden=!1,document.exitPointerLock?.();let Q=Z.querySelector("input, textarea");if(Q&&matchMedia("(pointer: fine)").matches)setTimeout(()=>Q.focus(),50)}function Q5(){G5("modal").hidden=!0,lq?.()}function _7(){return!G5("modal").hidden}G5("modalClose").addEventListener("click",Q5);G5("modal").addEventListener("pointerdown",(J)=>{if(J.target.id==="modal")Q5()});var nW;function $5(J,Z=2600){let Q=G5("toast");Q.textContent=J,Q.hidden=!1,clearTimeout(nW),nW=setTimeout(()=>Q.hidden=!0,Z)}var B7=[{id:"night",name:"눈 내리는 밤",css:"design-night"},{id:"red",name:"산타 레드",css:"design-red"},{id:"forest",name:"눈 덮인 숲",css:"design-forest"}],xJ={to:20,from:20,msg:300};function dq(J){let Z=new TextEncoder().encode(JSON.stringify(J)),Q="";return Z.forEach(($)=>Q+=String.fromCharCode($)),btoa(Q).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function EQ(J){try{let Z=J.replace(/-/g,"+").replace(/_/g,"/"),Q=atob(Z+"=".repeat((4-Z.length%4)%4)),$=Uint8Array.from(Q,(K)=>K.charCodeAt(0)),W=JSON.parse(new TextDecoder().decode($)),Y=(K,q)=>typeof K==="string"?K.slice(0,q):"",X={to:Y(W.to,xJ.to),from:Y(W.from,xJ.from),msg:Y(W.msg,xJ.msg),d:Y(W.d,10)};if(!B7.some((K)=>K.id===X.d))X.d="night";return X.msg?X:null}catch{return null}}function sW(J){return`${location.href.split("#")[0]}#card=${dq(J)}`}function hJ(J,Z){let Q=G5("cardView"),$=G5("card3d");$.classList.remove("open");let W=B7.find((Y)=>Y.id===J.d)||B7[0];G5("ccFront").className=`cc-front ${W.css}`,G5("ciTo").textContent=J.to?`${J.to}에게`:"",G5("ciMsg").textContent=J.msg,G5("ciFrom").textContent=J.from?`— ${J.from}`:"",Q.hidden=!1,$.onclick=()=>$.classList.toggle("open"),setTimeout(()=>$.classList.add("open"),900),G5("cardEnter").onclick=()=>{Q.hidden=!0,Z?.()}}var bJ=xJ,I8={get(J,Z){try{let Q=localStorage.getItem("snowglow."+J);return Q==null?Z:JSON.parse(Q)}catch{return Z}},set(J,Z){try{localStorage.setItem("snowglow."+J,JSON.stringify(Z))}catch{}}};var pJ=Math.PI*2,I5=(J)=>document.getElementById(J),I9={gifts:{title:"\uD83C\uDF81 선물 받기",rule:"하늘에서 떨어지는 선물 아래로 달려가 받으세요. 바닥의 동그라미가 떨어질 자리예요. 금 선물 +5, 선물 +1, 석탄 −3. 제한 시간 40초!"},boss:{title:"\uD83D\uDC79 트리 마왕",rule:"구슬을 깨우면 트리가 마왕으로 변해요! 클릭·탭·F 로 눈덩이를 던지고, 1·2·3 마법(얼음 창·별빛 폭발·눈꽃 방패)으로 싸우세요. 날아오는 불덩이와 바닥의 붉은 원(불씨 비)을 피하세요. 하트 5개, 제한 시간 2분."},duel:{title:"⚔️ 눈싸움 결투",rule:"요정과 1:1 눈싸움! 클릭·탭 또는 F 키로 눈덩이를 던지고, WASD로 옆으로 피하거나 Space로 점프해서 피하세요. 가로등 뒤에 숨을 수도 있어요. 하트 5개를 먼저 다 잃으면 져요. 제한 시간 90초."},snowball:{title:"☃️ 눈덩이 과녁",rule:"화면을 클릭(탭)한 곳으로 눈덩이가 날아가요. 과녁 가운데일수록 점수가 높아요 (3·2·1점). 눈덩이 20개, 제한 시간 45초!"}};function iW({scene:J,camera:Z,world:Q,player:$,cam:W,effects:Y,audio:X,setFacing:K,npcs:q}){let H=null,U=I5("mgHud");function G(){if(!H){U.hidden=!0;return}U.hidden=!1,I5("mgTitle").textContent=I9[H.kind].title;let f=(m)=>"❤".repeat(Math.max(0,m))+"♡".repeat(Math.max(0,5-m));if(H.kind==="boss"){let m=Math.ceil(H.bossHp/J8*10);I5("mgScore").textContent=`나 ${f(H.hp)}  ·  마왕 ${"■".repeat(Math.max(0,m))}${"□".repeat(10-Math.max(0,m))}`,I5("mgTime").textContent=H.phase==="fight"?`${Math.ceil(H.fightTime)}초`:"",I5("mgCount").textContent=H.phase==="count"?H.phaseT<2?String(3-Math.floor(H.phaseT*1.5)):"싸워라!":H.phase==="rise"&&H.phaseT>2.5?"마왕이 깨어났다!":"",I5("mgCount").hidden=!I5("mgCount").textContent;return}I5("mgScore").textContent=H.kind==="duel"?`나 ${f(H.hp)}  vs  ${f(H.foeHp)} ${H.foe.name}`:`${H.score}점`;let x=H.kind==="snowball"?` · 눈덩이 ${H.balls}`:"";I5("mgTime").textContent=H.count>0?"":`${Math.ceil(H.time)}초${x}`,I5("mgCount").textContent=H.count>0?H.count>1?String(Math.floor(H.count)):"시작!":"",I5("mgCount").hidden=H.count<=0}I5("mgQuit").addEventListener("click",()=>R(!0));function V(f,x,m){if(Math.hypot(f,x)>29)return!0;return Q.colliders.some((X0)=>Math.hypot(f-X0.x,x-X0.z)<X0.r+m)}function D(f){if(f==="duel")return S();if(f==="boss")return N0();let x=I8.get(`best.${f}`,0),m=D0("button",{class:"btn-primary",type:"button",text:"시작하기"});m.addEventListener("click",()=>{Q5(),O(f)}),O5(D0("h2",{text:I9[f].title}),D0("p",{class:"lead",text:I9[f].rule}),D0("p",{class:"lead",text:x?`\uD83C\uDFC6 내 최고 기록: ${x}점`:"\uD83C\uDFC6 아직 기록이 없어요"}),D0("div",{class:"row end"},m))}function O(f,x){if(H={kind:f,score:0,time:f==="gifts"?40:f==="duel"?90:45,count:3.99,items:[],spawn:0,balls:20},f==="gifts")p0();else if(f==="duel")L(x);else if(f==="boss")W0();else E0();G()}function R(f=!1){if(!H)return;let x=H;if(E(x),H=null,G(),f)return;if(x.kind==="duel")return h(x);if(x.kind==="boss")return D8(x);let m=`best.${x.kind}`,X0=I8.get(m,0),V0=x.score>X0;if(V0)I8.set(m,x.score);X.chime();let R0=D0("button",{class:"btn-primary",type:"button",text:"다시 하기"});R0.addEventListener("click",()=>{Q5(),O(x.kind)});let l0=D0("button",{class:"btn-ghost",type:"button",text:"닫기"});if(l0.addEventListener("click",Q5),O5(D0("h2",{text:V0?"\uD83C\uDFC6 최고 기록 달성!":"게임 끝!"}),D0("p",{class:"mg-score",text:`${x.score}점`}),D0("p",{class:"lead",style:"text-align:center",text:V0?`이전 최고 기록 ${X0}점을 넘었어요!`:`최고 기록 ${Math.max(X0,x.score)}점`}),D0("div",{class:"row end"},l0,R0)),V0)Y.fireworksShow(new k($.pos.x,0,$.pos.z))}function E(f){for(let x of f.items)if(J.remove(x.mesh),x.marker)J.remove(x.marker);for(let x of f.targets||[])J.remove(x.g);for(let x of f.snowballs||[])J.remove(x.mesh);for(let x of f.shots||[])J.remove(x.mesh);for(let x of f.fireballs||[])J.remove(x.mesh);for(let x of f.markers||[])J.remove(x.mesh);if(f.kind==="boss")Q.setDemon(0),Q.panic=!1,W.lookUp=0,W.pitch=0.3,X.duck(!1);if(f.foe)f.foe.npc.dueling=!1,f.foe.npc.wait=1.5}let F={라온:{speed:3,cd:1.6,err:1.1,dodge:0.15,stars:1},열매:{speed:3.4,cd:1.5,err:1,dodge:0.25,stars:1},마중배:{speed:3.6,cd:1.35,err:0.85,dodge:0.3,stars:2},시쟁이:{speed:3.8,cd:1.25,err:0.8,dodge:0.35,stars:2},봉구리:{speed:4.4,cd:1.15,err:0.65,dodge:0.45,stars:3},라비나:{speed:4.6,cd:0.95,err:0.45,dodge:0.55,stars:3}},_={speed:3.5,cd:1.3,err:0.8,dodge:0.3,stars:2},N=new k(0,0,-11.5),z=6.3,A=9.8,P=new o0(0.17,14,10),C=new P0({color:"#f4f8ff",roughness:0.9,emissive:"#bcd6ff",emissiveIntensity:0.25});function S(){let f=D0("div",{class:"duel-list"});q.forEach((x,m)=>{let X0=F[x.name]||_,V0=I8.get(`duelWins.${x.name}`,0),R0=D0("button",{type:"button",class:"duel-foe"},D0("b",{text:x.name}),D0("span",{class:"stars",text:"★".repeat(X0.stars)+"☆".repeat(3-X0.stars)}),D0("small",{text:V0?`${V0}승`:""}));R0.addEventListener("click",()=>{Q5(),O("duel",m)}),f.append(R0)}),O5(D0("h2",{text:I9.duel.title}),D0("p",{class:"lead",text:I9.duel.rule}),D0("p",{class:"lead",style:"margin-bottom:8px",text:"누구와 겨룰까요?"}),f)}function L(f){let x=q[f];x.dueling=!0,H.foe={npc:x,name:x.name,elf:x.elf,stat:F[x.name]||_,vel:new k,strafe:1,strafeT:1},H.hp=5,H.foeHp=5,H.cd=0,H.foeCd=1.5,H.shots=[],$.pos.set(N.x-4,0,N.z),x.elf.position.set(N.x+4,0,N.z),W.pitch=0.22,W.dist=7.5,H.update=y}function M(f,x,m){let X0=Math.max(0.4,f.distanceTo(x)/14),V0=x.clone().sub(f).divideScalar(X0);V0.y+=0.5*A*X0;let R0=new t(P,C);R0.castShadow=!0,R0.position.copy(f),J.add(R0),H.shots.push({mesh:R0,v:V0,owner:m,dodgeChecked:!1}),X.whoosh()}function T(f,x=z){let m=f.x-N.x,X0=f.z-N.z,V0=Math.hypot(m,X0);if(V0>x)f.x=N.x+m/V0*x,f.z=N.z+X0/V0*x;for(let R0 of Q.colliders){let l0=f.x-R0.x,n0=f.z-R0.z,V8=R0.r+0.4,S8=Math.hypot(l0,n0);if(S8<V8&&S8>0.000001)f.x=R0.x+l0/S8*V8,f.z=R0.z+n0/S8*V8}}function j(){if(!H||H.kind!=="duel"||H.count>0||H.cd>0)return;let f=H.foe.elf.position;M($.pos.clone().setY($.pos.y+1.6),new k(f.x,1.1,f.z),"me"),H.cd=0.55}function y(f){let x=H.foe,m=x.elf.position,X0=x.stat,V0=m.x-$.pos.x,R0=m.z-$.pos.z,l0=Math.atan2(-V0,-R0)-W.yaw;if(l0=Math.atan2(Math.sin(l0),Math.cos(l0)),W.yaw+=l0*(1-Math.exp(-f*5)),Math.hypot($.vel.x,$.vel.z)<0.5)K(Math.atan2(V0,R0));T($.pos),H.cd-=f;let n0=$.pos.clone().sub(m).setY(0),V8=n0.length();n0.normalize();let S8=new k(-n0.z,0,n0.x).multiplyScalar(x.strafe),K6=V8<5?-1:V8>9?1:0;if(x.strafeT-=f,x.strafeT<=0)x.strafe=Math.random()<0.5?-1:1,x.strafeT=0.6+Math.random()*1.4;let A7=S8.multiplyScalar(X0.speed).addScaledVector(n0,K6*X0.speed*0.6);if(x.vel.lerp(A7,1-Math.exp(-f*6)),m.addScaledVector(x.vel,f),T(m),x.elf.rotation.y=Math.atan2($.pos.x-m.x,$.pos.z-m.z),c6(x.elf,f,Math.min(1,x.vel.length()/5)),x.npc.wait=1,H.foeCd-=f,H.foeCd<=0){let g5=m.clone().setY(1.6),i8=Math.max(0.4,g5.distanceTo($.pos)/14),Y5=$.pos.clone().addScaledVector($.vel,i8*0.7);Y5.x+=(Math.random()-0.5)*2*X0.err,Y5.z+=(Math.random()-0.5)*2*X0.err,Y5.y=1.1,M(g5,Y5,"foe"),H.foeCd=X0.cd*(0.8+Math.random()*0.5)}for(let g5=H.shots.length-1;g5>=0;g5--){let i8=H.shots[g5];i8.v.y-=A*f,i8.mesh.position.addScaledVector(i8.v,f);let Y5=i8.mesh.position,I=i8.owner==="me"?m:$.pos,g=Y5.x-I.x,d=Y5.z-I.z;if(i8.owner==="me"&&!i8.dodgeChecked&&Math.hypot(g,d)<4){if(i8.dodgeChecked=!0,Math.random()<X0.dodge)x.strafe*=-1,x.strafeT=0.8,x.vel.multiplyScalar(-1)}let c=!1;if(Math.hypot(g,d)<0.55&&Y5.y>I.y+0.1&&Y5.y<I.y+2.1){if(i8.owner==="me")H.foeHp--;else if(!q8(Y5)){J.remove(i8.mesh),H.shots.splice(g5,1);continue}Y.sparkle(Y5,i8.owner==="me"?new H0(2.4,1.8,0.6):new H0(2.2,0.5,0.5),40),X.blip(i8.owner==="me"?"great":"bad");let u=i8.v.clone().setY(0).normalize().multiplyScalar(0.6);I.add(u),c=!0}else if(Y5.y<0.05)Y.sparkle(Y5.setY(0.1),new H0(0.9,0.95,1.1),12),c=!0;if(c)J.remove(i8.mesh),H.shots.splice(g5,1)}if(H.hp<=0||H.foeHp<=0)H.time=0}function h(f){let x=f.foeHp<f.hp,m=f.foeHp===f.hp,X0=f.foe.name;if(x)I8.set(`duelWins.${X0}`,I8.get(`duelWins.${X0}`,0)+1);X.chime();let V0=q.indexOf(f.foe.npc),R0=D0("button",{class:"btn-primary",type:"button",text:"다시 겨루기"});R0.addEventListener("click",()=>{Q5(),O("duel",V0)});let l0=D0("button",{class:"btn-ghost",type:"button",text:"다른 상대"});if(l0.addEventListener("click",S),O5(D0("h2",{text:x?`\uD83C\uDFC6 ${X0}에게 이겼어요!`:m?"\uD83E\uDD1D 무승부!":`\uD83D\uDE35 ${X0}에게 졌어요`}),D0("p",{class:"mg-score",text:`${f.hp} : ${f.foeHp}`}),D0("p",{class:"lead",style:"text-align:center",text:`${X0} 상대 ${I8.get(`duelWins.${X0}`,0)}승`}),D0("div",{class:"row end"},l0,R0)),x)Y.fireworksShow(new k($.pos.x,0,$.pos.z))}let s=["#c8102e","#2d7d46","#2559c9","#9b2fae","#f2f2f2"],n=new p8(0.7,0.6,0.7),q0=new p8(0.72,0.62,0.14),l=new P0({color:"#ffd36b",metalness:0.5,roughness:0.35}),J0=s.map((f)=>new P0({color:f,roughness:0.5})),_0=new P0({color:"#ffd36b",emissive:"#ffb21e",emissiveIntensity:1.6,metalness:0.8,roughness:0.25}),b0=new P0({color:"#1c1c22",roughness:0.9}),t0=new PJ(0.4,0),Z0=new _9(0.75,1,32).rotateX(-Math.PI/2);function F0(f){let x;if(f==="coal")x=new t(t0,b0);else{x=new j0,x.add(new t(n,f==="gold"?_0:J0[Math.floor(Math.random()*J0.length)]));let V0=new t(q0,f==="gold"?J0[0]:l),R0=V0.clone();R0.rotation.y=Math.PI/2,x.add(V0,R0)}x.traverse((V0)=>V0.castShadow=!0);let X0=new t(Z0,new B8({color:f==="coal"?"#ff4a4a":f==="gold"?"#ffd36b":"#ffffff",transparent:!0,opacity:0.2,depthWrite:!1}));return{mesh:x,marker:X0}}function p0(){H.update=L0}function S0(){let f,x,m=0;do{let V8=Math.random()*pJ,S8=1.5+Math.random()*5.5;f=$.pos.x+Math.cos(V8)*S8,x=$.pos.z+Math.sin(V8)*S8}while(V(f,x,0.9)&&++m<12);if(m>=12)return;let X0=Math.random(),V0=X0<0.1?"gold":X0<0.32?"coal":"gift",{mesh:R0,marker:l0}=F0(V0),n0=13;R0.position.set(f,n0,x),l0.position.set(f,0.05,x),J.add(R0,l0),H.items.push({type:V0,mesh:R0,marker:l0,x:f,z:x,y:n0,vy:-(4.2+Math.random()*1.2+(40-H.time)*0.06),spin:(Math.random()-0.5)*4})}function L0(f){if(H.spawn-=f,H.spawn<=0)S0(),H.spawn=0.95-(40-H.time)*0.012;for(let x=H.items.length-1;x>=0;x--){let m=H.items[x];m.y+=m.vy*f,m.mesh.position.y=m.y,m.mesh.rotation.y+=m.spin*f,m.marker.material.opacity=0.2+0.7*(1-m.y/13);let X0=Math.hypot($.pos.x-m.x,$.pos.z-m.z),V0=!1;if(m.y<2.3&&m.y>0.3&&X0<1.25){let R0=m.type==="gold"?5:m.type==="coal"?-3:1;H.score=Math.max(0,H.score+R0);let l0=m.type==="coal"?new H0(0.6,0.6,0.6):m.type==="gold"?new H0(2.4,1.8,0.6):new H0(1.8,1.8,2);Y.sparkle(m.mesh.position,l0,m.type==="gold"?80:36),X.blip(R0>0?R0>1?"great":"good":"bad"),V0=!0}else if(m.y<=0.3)Y.sparkle(new k(m.x,0.3,m.z),new H0(0.9,0.95,1.1),14),V0=!0;if(V0)J.remove(m.mesh,m.marker),H.items.splice(x,1)}}let c0=V5(256,256,(f)=>{["#c8102e","#f6efe2","#c8102e","#f6efe2","#ffd36b"].forEach((m,X0)=>{f.fillStyle=m,f.beginPath(),f.arc(128,128,126-X0*25,0,pJ),f.fill()})}),W8=new P0({map:c0,roughness:0.6}),s0=new P0({color:"#5a361f",roughness:0.8}),K0=new P0({color:"#f4f8ff",roughness:0.9}),M0=new o0(0.16,14,10),v=0.8,k0=new JQ;function E0(){let f=Q.hotspots.find((m)=>m.id==="snowball").pos,x=f.clone().setY(0).normalize();H.station=f.clone().addScaledVector(x,1.6),H.out=x,H.side=new k(-x.z,0,x.x),$.pos.copy(H.station),W.yaw=Math.atan2(-x.x,-x.z),W.pitch=0.18,W.dist=6,K(Math.atan2(x.x,x.z)),H.targets=[],H.snowballs=[];for(let m=0;m<5;m++)H.targets.push(G0(m));H.update=$0}function f0(f){let x,m=0;do x=H.station.clone().addScaledVector(H.out,6+Math.random()*9).addScaledVector(H.side,(Math.random()-0.5)*12);while(V(x.x,x.z,1.2)&&++m<20);f.base.copy(x),f.height=1.2+Math.random()*1.4,f.moving=Math.random()<0.45,f.amp=1+Math.random()*2,f.speed=0.8+Math.random()*1.2,f.phase=Math.random()*pJ,f.alive=!0,f.respawn=0,f.g.visible=!0,f.g.scale.setScalar(0.01)}function G0(){let f=new j0,x=new t(new U5(v,40),W8);x.position.z=0.06;let m=new t(new P8(v+0.05,v+0.05,0.1,40),s0);m.rotation.x=Math.PI/2;let X0=new t(new P8(0.06,0.08,1,8),s0);X0.name="post",f.add(x,m,X0),f.traverse((R0)=>R0.castShadow=!0),J.add(f);let V0={g:f,board:x,post:X0,base:new k};return f0(V0),V0}function r(f,x){let m=f.base.clone();if(f.moving)m.addScaledVector(H.side,Math.sin(x*f.speed+f.phase)*f.amp);return m.y=f.height,m}function $0(f,x){for(let m of H.targets){if(!m.alive){if(m.respawn-=f,m.respawn<=0)f0(m);continue}let X0=r(m,x);m.g.position.copy(X0),m.g.lookAt(H.station.x,X0.y,H.station.z);let V0=m.post;V0.scale.y=X0.y,V0.position.set(0,-X0.y/2,0),m.g.scale.setScalar(Math.min(1,m.g.scale.x+f*4))}for(let m=H.snowballs.length-1;m>=0;m--){let X0=H.snowballs[m];X0.t+=f/X0.dur;let V0=Math.min(1,X0.t);if(X0.mesh.position.lerpVectors(X0.from,X0.to,V0),X0.mesh.position.y+=Math.sin(V0*Math.PI)*X0.arc,V0>=1)J.remove(X0.mesh),H.snowballs.splice(m,1),Q0(X0,x)}if(H.balls<=0&&H.snowballs.length===0)H.time=0}function Q0(f,x){Y.sparkle(f.to,new H0(1.6,1.7,1.9),22);for(let m of H.targets){if(!m.alive)continue;let X0=r(m,x),V0=H.station.clone().setY(X0.y).sub(X0).normalize(),R0=f.to.clone().sub(X0),l0=Math.abs(R0.dot(V0)),n0=R0.addScaledVector(V0,-R0.dot(V0)).length();if(l0<0.6&&n0<v){let V8=n0<v*0.25?3:n0<v*0.6?2:1;H.score+=V8,m.alive=!1,m.respawn=1,m.g.visible=!1,Y.sparkle(X0,V8===3?new H0(2.4,1.8,0.6):new H0(2.2,0.6,0.6),30+V8*20),X.blip(V8===3?"great":"good");return}}X.blip("miss")}function w(f,x){if(H.count>0||H.balls<=0)return;let m=new e(f/innerWidth*2-1,-(x/innerHeight)*2+1);k0.setFromCamera(m,Z);let X0=H.targets.filter((S8)=>S8.alive).map((S8)=>S8.board),V0=k0.intersectObjects(X0,!1)[0],R0;if(V0)R0=V0.point.clone();else{let S8=new m5(new k(0,1,0),0);if(R0=k0.ray.intersectPlane(S8,new k),!R0||R0.distanceTo($.pos)>30)R0=k0.ray.at(20,new k)}let l0=$.pos.clone().add(new k(0,1.6,0)),n0=l0.distanceTo(R0),V8=new t(M0,K0);V8.castShadow=!0,V8.position.copy(l0),J.add(V8),H.snowballs.push({mesh:V8,from:l0,to:R0,t:0,dur:Math.max(0.25,n0/20),arc:Math.min(2.5,n0*0.12)}),H.balls--,K(Math.atan2(R0.x-$.pos.x,R0.z-$.pos.z)),X.whoosh()}let B=[{id:"ice",name:"얼음 창",icon:"❄️",cd:3},{id:"star",name:"별빛 폭발",icon:"⭐",cd:10},{id:"shield",name:"눈꽃 방패",icon:"\uD83D\uDEE1️",cd:12}],b=[0,0,0],i=[],a=0,o=new _8(0.14,1.1,8).rotateX(Math.PI/2),x0=new B8({color:new H0(1.2,2.6,4)}),B0=new t(new IJ(1.35,2),new B8({color:new H0(0.35,0.8,1.4),transparent:!0,opacity:0.28,wireframe:!1,depthWrite:!1,blending:f5})),T0=new t(B0.geometry,new B8({color:new H0(0.8,1.8,3),wireframe:!0,transparent:!0,opacity:0.5,depthWrite:!1}));B0.add(T0),B0.visible=!1,J.add(B0);let e0=new _9(0.85,1,48).rotateX(-Math.PI/2);function O0(){if(H?.kind==="duel"&&H.count<=0){let f=H.foe.elf.position;return{pos:new k(f.x,1.1,f.z),kind:"duel"}}if(H?.kind==="boss"&&H.phase==="fight")return{pos:new k(0,10,0),kind:"boss"};return null}function v0(f){if(b[f]>0)return!1;let x=B[f];b[f]=x.cd;let m=O0(),X0=$.pos.clone().setY($.pos.y+1.5);if(x.id==="ice"){let V0;if(m)V0=m.pos.clone().sub(X0).normalize();else V0=new k(Math.sin($.facing),0.05,Math.cos($.facing)).normalize();K(Math.atan2(V0.x,V0.z));let R0=new t(o,x0);R0.position.copy(X0),R0.lookAt(X0.clone().add(V0)),J.add(R0),i.push({mesh:R0,v:V0.multiplyScalar(30),life:1.6}),X.blip("great"),X.whoosh()}else if(x.id==="star"){let V0=new t(e0,new B8({color:new H0(3,2.3,0.8),transparent:!0,depthWrite:!1,side:u8}));V0.position.copy($.pos).setY($.pos.y+0.2),J.add(V0),i.push({ring:V0,t:0});for(let R0=0;R0<6;R0++)Y.sparkle(X0.clone().add(new k((Math.random()-0.5)*3,Math.random()*2,(Math.random()-0.5)*3)),new H0(3,2.4,0.9),40);if(X.magic(),m?.kind==="boss"&&Math.hypot($.pos.x,$.pos.z)<12)A0(5,X0.clone().lerp(m.pos,0.6));if(m?.kind==="duel"&&m.pos.distanceTo(X0)<7.5)H.foeHp--,H.foe.elf.position.add(m.pos.clone().sub(X0).setY(0).normalize().multiplyScalar(2.5)),Y.sparkle(m.pos,new H0(3,2.4,0.9),80)}else a=4,X.chime();return!0}function q8(f){if(a>0)return Y.sparkle(f,new H0(0.8,1.8,3),30),X.blip("good"),!1;return H.hp--,!0}function a0(f){for(let x=0;x<3;x++)b[x]=Math.max(0,b[x]-f);if(a=Math.max(0,a-f),B0.visible=a>0,B0.visible)B0.position.copy($.pos).setY($.pos.y+1.1),B0.rotation.y+=f*1.5,B0.material.opacity=0.22+Math.sin(performance.now()/120)*0.05*(a<1?3:1);for(let x=i.length-1;x>=0;x--){let m=i[x];if(m.ring){if(m.t+=f,m.ring.scale.setScalar(1+m.t*18),m.ring.material.opacity=Math.max(0,1-m.t/0.6),m.t>0.6)J.remove(m.ring),i.splice(x,1);continue}m.life-=f,m.mesh.position.addScaledVector(m.v,f),Y.sparkle(m.mesh.position,new H0(0.8,1.8,3),2);let X0=m.mesh.position,V0=!1;if(H?.kind==="boss"&&H.phase==="fight"&&Y0(X0))A0(2,X0),V0=!0;else if(H?.kind==="duel"&&H.count<=0){let R0=H.foe.elf.position;if(Math.hypot(X0.x-R0.x,X0.z-R0.z)<0.7&&X0.y>R0.y&&X0.y<R0.y+2.2)H.foeHp--,Y.sparkle(X0,new H0(0.8,1.8,3),60),X.blip("great"),V0=!0}if(V0||m.life<=0||X0.y<0){if(!V0)Y.sparkle(X0,new H0(0.8,1.8,3),20);J.remove(m.mesh),i.splice(x,1)}}B.forEach((x,m)=>{let X0=y0[m];if(!X0)return;X0.style.setProperty("--cd",b[m]>0?`${b[m]/x.cd*100}%`:"0%"),X0.classList.toggle("ready",b[m]<=0)})}let y0=[...document.querySelectorAll("#magicBar button")];y0.forEach((f,x)=>f.addEventListener("pointerdown",(m)=>{m.preventDefault(),m.stopPropagation(),v0(x)}));let J8=30,Y8=new o0(0.45,14,10),k8=new B8({color:new H0(4.5,1.3,0.2)}),p=new _9(0.9,1.3,32).rotateX(-Math.PI/2);function N0(){let f=I8.get("bossWins",0),x=D0("button",{class:"btn-primary",type:"button",text:"구슬 깨우기"});x.addEventListener("click",()=>{Q5(),O("boss")});let m=D0("button",{class:"btn-ghost",type:"button",text:"그만두기"});m.addEventListener("click",Q5),O5(D0("h2",{text:"\uD83D\uDD2E 마왕의 구슬"}),D0("p",{class:"lead",text:"구슬 안에서 무언가 꿈틀거려요… 깨우면 크리스마스 트리가 어둠의 트리 마왕으로 변해요!"}),D0("p",{class:"lead",text:I9.boss.rule}),D0("p",{class:"lead",text:f?`\uD83C\uDFC6 마왕을 ${f}번 물리쳤어요`:"\uD83C\uDFC6 아직 마왕을 물리친 적이 없어요"}),D0("div",{class:"row end"},m,x))}function W0(){Object.assign(H,{time:1/0,count:0,phase:"rise",phaseT:0,hp:5,bossHp:J8,shots:[],fireballs:[],markers:[],cd:0,atk:3,rainT:9,fightTime:120,roared:!1}),Q.panic=!0;for(let f of q){let x=Math.atan2(f.elf.position.z,f.elf.position.x);f.target.set(Math.cos(x)*25,0,Math.sin(x)*25),f.wait=0}W.lookUp=4,W.pitch=0.1,W.dist=10,X.duck(!0),X.rumble(4.5),H.update=f8}function Y0(f){if(f.y<1.5||f.y>Q.demon.top+1)return!1;return Math.hypot(f.x,f.z)<Q.demon.radiusAt(f.y)+0.4}function A0(f,x){H.bossHp=Math.max(0,H.bossHp-f),Q.demon.hurt(),Y.sparkle(x,new H0(3,2.2,0.8),30+f*15),X.blip("great")}function I0(f,x,m=15){let X0=Math.max(0.5,f.distanceTo(x)/m),V0=x.clone().sub(f).divideScalar(X0);V0.y+=0.5*A*0.6*X0;let R0=new t(Y8,k8);R0.position.copy(f),J.add(R0),H.fireballs.push({mesh:R0,v:V0,g:A*0.6})}function $8(f){let x=Math.hypot(f.x,f.z),m=6.6,X0=14.4;if(x<6.6&&x>0.0001)f.multiplyScalar(6.6/x);else if(x>14.4)f.multiplyScalar(14.4/x);f.y=Math.max(f.y,0)}function f8(f,x){H.phaseT+=f;let m=Q.demon,X0=(V0)=>{return V0=Math.min(1,Math.max(0,V0)),V0*V0*(3-2*V0)};if(H.phase==="rise"){let V0=X0(H.phaseT/4.5);if(Q.setDemon(V0,H.phaseT<4.5?1-V0*0.6:0,x),!H.roared&&H.phaseT>2.6)H.roared=!0,X.roar(),m.state.mouth=1,m.state.attack=1;if(H.phaseT>5)H.phase="count",H.phaseT=0}else if(H.phase==="count"){if(Q.setDemon(1,0,x),H.phaseT>2.6)H.phase="fight",H.phaseT=0}else if(H.phase==="fight"){H.fightTime-=f,H.cd-=f;let V0=Math.atan2($.pos.x,$.pos.z)-W.yaw;if(V0=Math.atan2(Math.sin(V0),Math.cos(V0)),W.yaw+=V0*(1-Math.exp(-f*4)),Math.hypot($.vel.x,$.vel.z)<0.5)K(Math.atan2(-$.pos.x,-$.pos.z));m.faceTo($.pos.x,$.pos.z);let R0=1-H.bossHp/J8;if(H.atk-=f,H.atk<=0){let l0=m.mouthPosition().clone(),n0=$.vel.clone().multiplyScalar(0.5),V8=$.pos.clone().add(n0).add(new k((Math.random()-0.5)*1.6,1,(Math.random()-0.5)*1.6));if(I0(l0,V8),R0>0.5)I0(l0,V8.clone().add(new k((Math.random()-0.5)*4,0,(Math.random()-0.5)*4)));m.state.mouth=1,m.state.attack=0.6,X.whoosh(),H.atk=2-R0*0.9+Math.random()*0.4}if(H.rainT-=f,H.rainT<=0){for(let l0=0;l0<5+Math.floor(R0*4);l0++){let n0=Math.random()*pJ,V8=Math.random()*4.5,S8=new k($.pos.x+Math.cos(n0)*V8,0.06,$.pos.z+Math.sin(n0)*V8);$8(S8),S8.y=0.06;let K6=new t(p,new B8({color:new H0(2.5,0.25,0.05),transparent:!0,opacity:0.3,depthWrite:!1}));K6.position.copy(S8),J.add(K6),H.markers.push({mesh:K6,pos:S8,t:0,delay:1.3+l0*0.12})}m.state.attack=1,X.roar(),H.rainT=9-R0*3}for(let l0=H.markers.length-1;l0>=0;l0--){let n0=H.markers[l0];if(n0.t+=f,n0.mesh.material.opacity=0.3+0.6*Math.abs(Math.sin(n0.t*10)),n0.mesh.scale.setScalar(1+Math.min(1,n0.t/n0.delay)*0.3),n0.t>=n0.delay){let V8=new t(Y8,k8);V8.position.set(n0.pos.x,22,n0.pos.z),J.add(V8),H.fireballs.push({mesh:V8,v:new k(0,-26,0),g:0,splash:n0.mesh}),H.markers.splice(l0,1)}}for(let l0=H.shots.length-1;l0>=0;l0--){let n0=H.shots[l0];n0.v.y-=A*f,n0.mesh.position.addScaledVector(n0.v,f);let V8=n0.mesh.position;if(Y0(V8))A0(1,V8),J.remove(n0.mesh),H.shots.splice(l0,1);else if(V8.y<0.05)Y.sparkle(V8.setY(0.1),new H0(0.9,0.95,1.1),10),J.remove(n0.mesh),H.shots.splice(l0,1)}if(H.hp<=0||H.fightTime<=0)H.phase="lose",H.phaseT=0,X.roar();else if(H.bossHp<=0)H.phase="win",H.phaseT=0,X.rumble(3)}else{let V0=1-X0((H.phaseT-0.8)/2.4);if(Q.setDemon(V0,H.phase==="win"?0.8*V0:0,x),H.phase==="win"&&Math.random()<0.5)Y.sparkle(new k((Math.random()-0.5)*8,2+Math.random()*16,(Math.random()-0.5)*8),new H0(3,2.4,0.9),40);if(H.phase==="lose")m.state.mouth=1;if(H.phaseT>3.6)H.result=H.phase,H.time=0}for(let V0=H.fireballs.length-1;V0>=0;V0--){let R0=H.fireballs[V0];R0.v.y-=R0.g*f,R0.mesh.position.addScaledVector(R0.v,f);let l0=R0.mesh.position;if(Math.random()<0.7)Y.sparkle(l0,new H0(3,0.9,0.15),2);let n0=!1;if(H.phase==="fight"&&Math.hypot(l0.x-$.pos.x,l0.z-$.pos.z)<0.85&&l0.y>$.pos.y&&l0.y<$.pos.y+2.2){if(q8(l0))Y.sparkle(l0,new H0(3,0.6,0.1),50),X.blip("bad"),$.pos.add(R0.v.clone().setY(0).normalize().multiplyScalar(0.8));n0=!0}else if(l0.y<0.1)Y.sparkle(l0.setY(0.2),new H0(3,0.8,0.1),26),n0=!0;if(n0){if(J.remove(R0.mesh),R0.splash)J.remove(R0.splash);H.fireballs.splice(V0,1)}}if(H.phase==="fight"||H.phase==="count")$8($.pos)}function d8(){if(!H||H.kind!=="boss"||H.phase!=="fight"||H.cd>0)return;let f=new k((Math.random()-0.5)*2,9+Math.random()*3,(Math.random()-0.5)*2),x=$.pos.clone().setY($.pos.y+1.6),m=Math.max(0.4,x.distanceTo(f)/16),X0=f.clone().sub(x).divideScalar(m);X0.y+=0.5*A*m;let V0=new t(P,C);V0.position.copy(x),J.add(V0),H.shots.push({mesh:V0,v:X0}),H.cd=0.4,X.whoosh()}function D8(f){let x=f.result==="win";if(x){I8.set("bossWins",I8.get("bossWins",0)+1);let V0=Math.round(120-f.fightTime),R0=I8.get("bossBest",0);if(!R0||V0<R0)I8.set("bossBest",V0);Y.fireworksShow(new k(0,0,0))}let m=D0("button",{class:"btn-primary",type:"button",text:"다시 도전"});m.addEventListener("click",()=>{Q5(),O("boss")});let X0=D0("button",{class:"btn-ghost",type:"button",text:"닫기"});X0.addEventListener("click",Q5),O5(D0("h2",{text:x?"\uD83C\uDF89 마왕을 물리쳤어요!":"\uD83D\uDE35 마왕에게 졌어요…"}),D0("p",{class:"lead",style:"text-align:center",text:x?`크리스마스 트리가 돌아왔어요! (${Math.round(120-f.fightTime)}초 만에 승리)`:"마왕은 다시 잠들었어요. 마법을 잘 써서 다시 도전해 보세요!"}),D0("p",{class:"lead",style:"text-align:center",text:`\uD83C\uDFC6 지금까지 ${I8.get("bossWins",0)}번 승리${I8.get("bossBest",0)?` · 최단 ${I8.get("bossBest",0)}초`:""}`}),D0("div",{class:"row end"},X0,m))}return{get active(){return!!H},debugTargets(){return(H?.targets||[]).filter((f)=>f.alive).map((f)=>{let x=f.g.position.clone().project(Z);return[(x.x+1)/2*innerWidth,(1-x.y)/2*innerHeight]})},get locksMovement(){return H?.kind==="snowball"||H?.kind==="boss"&&H.phase==="rise"},cast:v0,intro:D,quit:()=>R(!0),tap(f,x){if(H?.kind==="snowball")w(f,x);else if(H?.kind==="duel")j();else if(H?.kind==="boss")d8()},update(f,x){if(a0(f),!H)return;if(H.count>0){let m=Math.ceil(H.count);if(H.count-=f,Math.ceil(H.count)!==m&&H.count>0)X.blip("tick");if(H.kind==="snowball")$0(f,x);G();return}if(H.time-=f,H.update(f,x),G(),H.time<=0)R()}}}var s8=(J)=>document.getElementById(J),NQ=()=>new Promise((J)=>requestAnimationFrame(()=>J())),L7=(J)=>s8("loadBar").style.width=`${Math.round(J*100)}%`,oW=location.hash.startsWith("#card=")?EQ(location.hash.slice(6)):null;if(oW)hJ(oW);addEventListener("hashchange",()=>{let J=location.hash.startsWith("#card=")?EQ(location.hash.slice(6)):null;if(J)Q5(),hJ(J)});var S9=matchMedia("(pointer: coarse)").matches,M5=I8.get("lowQuality",S9),o6=s8("scene"),_5=new bZ({canvas:o6,antialias:!1,powerPreference:"high-performance"});_5.setPixelRatio(Math.min(devicePixelRatio,M5?1.25:2));_5.setSize(innerWidth,innerHeight);_5.toneMapping=FJ;_5.toneMappingExposure=1.05;_5.shadowMap.enabled=!0;_5.shadowMap.type=v$;var b5=new X7;b5.fog=new BJ(new H0().setRGB(0.1,0.09,0.21,NJ),0.0042);var cq=new e9(_5);b5.environment=cq.fromScene(new YQ,0.04).texture;b5.environmentIntensity=0.18;var r8=new H5(55,innerWidth/innerHeight,0.1,3000);r8.position.set(0,30,70);var nq=new Z5(1,1,{type:O6,samples:M5?0:4}),a6=new QQ(_5,nq);a6.addPass(new $Q(b5,r8));var J4=new l6(new e(innerWidth,innerHeight),0.85,0.55,0.95);a6.addPass(J4);var Z4=new D7({uniforms:{tDiffuse:{value:null},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = vUv - 0.5;
      c.rgb *= mix(1.0, 0.55, smoothstep(0.25, 0.85, dot(d, d) * 2.2));
      c.rgb = mix(c.rgb, c.rgb * vec3(1.02, 1.0, 1.06), 0.5);
      c.rgb += (h(vUv * 1000.0 + uTime) - 0.5) * 0.012;
      gl_FragColor = c;
    }`});a6.addPass(Z4);a6.addPass(new WQ);function MQ(){let J=Math.min(devicePixelRatio,M5?1.25:2);_5.setPixelRatio(J),_5.setSize(innerWidth,innerHeight),a6.setPixelRatio(J),a6.setSize(innerWidth,innerHeight),r8.aspect=innerWidth/innerHeight,r8.fov=innerWidth<innerHeight?68:55,r8.updateProjectionMatrix()}addEventListener("resize",MQ);MQ();var w5=cW(),W5,OQ,s5,B5,i0={pos:new k(2,0,12),vel:new k,vy:0,grounded:!0,facing:Math.PI,stepDist:0},y8={yaw:0.15,pitch:0.3,dist:S9?11:9.5,target:new k},k9,mJ=[],sq={라온:"santa",봉구리:"rudolph",라비나:"snowqueen",시쟁이:"ginger",마중배:"poop",열매:"berry"},gJ=["라온","봉구리","라비나","시쟁이","마중배","열매"];async function iq(){L7(0.05);try{await Promise.race([Promise.all([document.fonts.load("64px Jua"),document.fonts.load('16px "Gowun Dodum"')]),new Promise((W)=>setTimeout(W,2500))])}catch{}L7(0.15),await NQ(),W5=hW(b5,{lowQuality:M5}),L7(0.55),await NQ(),OQ=bW(M5?4000:12000),b5.add(OQ.points),s5=mW(b5,w5),B5=iW({scene:b5,camera:r8,world:W5,player:i0,cam:y8,effects:s5,audio:w5,setFacing:(W)=>{i0.facing=W},npcs:mJ});let J=I8.get("wishes",[]);s5.restoreLanterns(Math.min(40,14+J.length));let Z=I8.get("look",{outfit:0,skin:0});k9=yJ(I6[Z.outfit]||I6[0],X6[Z.skin]||X6[0]),b5.add(k9);let Q=W6(77);for(let W=0;W<gJ.length;W++){let Y=sq[gJ[W]],X=Y?gW(Y,X6[0]):yJ(I6[W%I6.length],X6[W%X6.length]),K=Q()*Math.PI*2,q=9+Q()*12;X.position.set(Math.cos(K)*q,0,Math.sin(K)*q);let H=E7(`${Y?"✨ ":""}요정 ${gJ[W]}`,{scale:0.6,accent:Y?"#ffd36b":"rgba(255,255,255,0.35)"});H.position.y=2.75,X.add(H),b5.add(X),mJ.push({name:gJ[W],elf:X,tag:H,target:X.position.clone(),wait:Q()*4,speed:1.3+Q()*0.8})}L7(0.7),await NQ();try{await _5.compileAsync(b5,r8)}catch{}L7(1);let $=s8("enterBtn");$.disabled=!1,$.textContent="마을 입장하기",_5.setAnimationLoop(YU)}var R5=new Set,k5={x:0,y:0,id:null},P7=!1,i6=0,oq=(J)=>/^(INPUT|TEXTAREA)$/.test(J.target.tagName);addEventListener("keydown",(J)=>{if(oq(J)||!P7)return;if(_7()){if(J.code==="Escape")Q5();return}if(J.code==="Escape"&&B5.active){B5.quit();return}if(R5.add(J.code),J.code==="Space")J.preventDefault(),X4();if(J.code==="KeyE"||J.code==="Enter")K4();if(J.code==="KeyM")q4();if(J.code==="KeyF")B5.tap();if(J.code==="Digit1"||J.code==="Digit2"||J.code==="Digit3")B5.cast(Number(J.code.slice(-1))-1)});addEventListener("keyup",(J)=>R5.delete(J.code));addEventListener("blur",()=>R5.clear());var z5=null;o6.addEventListener("pointerdown",(J)=>{if(z5)return;z5={id:J.pointerId,x:J.clientX,y:J.clientY,sx:J.clientX,sy:J.clientY,t:performance.now()},o6.setPointerCapture(J.pointerId)});o6.addEventListener("pointermove",(J)=>{if(!z5||z5.id!==J.pointerId)return;let Z=S9?0.008:0.005;y8.yaw-=(J.clientX-z5.x)*Z,y8.pitch=OJ.clamp(y8.pitch+(J.clientY-z5.y)*Z,0.05,1.25),z5.x=J.clientX,z5.y=J.clientY});var Q4=(J)=>{if(z5?.id!==J.pointerId)return;if(J.type==="pointerup"&&Math.hypot(J.clientX-z5.sx,J.clientY-z5.sy)<8&&performance.now()-z5.t<450)B5?.tap(J.clientX,J.clientY);z5=null};o6.addEventListener("pointerup",Q4);o6.addEventListener("pointercancel",Q4);o6.addEventListener("wheel",(J)=>{y8.dist=OJ.clamp(y8.dist+J.deltaY*0.01,4,24)},{passive:!0});var T9=s8("joystick"),$4=s8("joyKnob");function W4(J){let Z=T9.getBoundingClientRect(),Q=J.clientX-(Z.left+Z.width/2),$=J.clientY-(Z.top+Z.height/2),W=Z.width*0.38,Y=Math.hypot(Q,$);if(Y>W)Q*=W/Y,$*=W/Y;$4.style.transform=`translate(${Q}px, ${$}px)`,k5.x=Q/W,k5.y=$/W}T9.addEventListener("pointerdown",(J)=>{k5.id=J.pointerId,T9.setPointerCapture(J.pointerId),W4(J)});T9.addEventListener("pointermove",(J)=>{if(k5.id===J.pointerId)W4(J)});var Y4=(J)=>{if(k5.id!==J.pointerId)return;k5.id=null,k5.x=k5.y=0,$4.style.transform=""};T9.addEventListener("pointerup",Y4);T9.addEventListener("pointercancel",Y4);s8("jumpBtn").addEventListener("pointerdown",(J)=>{J.preventDefault(),X4()});function X4(){if(!i0.grounded)return;i0.vy=7.2,i0.grounded=!1,w5.jump()}var C7=null,uJ=s8("actionBtn");uJ.addEventListener("click",K4);function aq(J){if(J===C7)return;if(C7=J,!J){uJ.hidden=!0;return}uJ.replaceChildren(...S9?[]:[D0("kbd",{text:"E"})],J.label),uJ.hidden=!1}var lJ=0,rq=["반짝반짝 컬러","따뜻한 물결","무지개","빨강·초록 깜빡이","눈꽃 반짝임"];function K4(){if(!C7||_7())return;switch(w5.chime(),C7.id){case"card":return tq();case"letter":return eq();case"wish":return JU();case"mirror":return H4();case"tree":{let J=W5.cycleTree();return $5(`\uD83C\uDF84 트리 불빛: ${rq[J]}`)}case"fireworks":{if(lJ>0)return $5("불꽃을 준비하고 있어요. 잠시 후 다시 눌러 주세요!");return lJ=8,s5.fireworksShow(new k(0,0,0)),$5("\uD83C\uDF86 하늘을 올려다보세요!")}case"gifts":case"snowball":case"duel":case"boss":return B5.intro(C7.id);case"sleigh":{if(W5.ringBell(),s5.callSleigh())$5("\uD83D\uDEF7 딸랑딸랑~ 산타 썰매가 마을 위를 날아요!",3500);else $5("산타가 이미 하늘을 날고 있어요!");return}}}function w9(J,Z){return D0("label",{class:"field"},D0("span",{text:J}),Z)}function tq(){let J="night",Z=D0("input",{maxlength:bJ.to,placeholder:"예) 엄마, 지민이"}),Q=D0("input",{maxlength:bJ.from,placeholder:"보내는 사람"}),$=D0("textarea",{rows:5,maxlength:bJ.msg,placeholder:"메리 크리스마스! 올해도 고마웠어요."}),W=D0("div",{class:"designs"});B7.forEach((H)=>{let U=D0("button",{type:"button",class:`${H.css}${H.id===J?" sel":""}`,text:H.name,style:"position:relative;overflow:hidden"});U.addEventListener("click",()=>{J=H.id,W.querySelectorAll("button").forEach((G)=>G.classList.toggle("sel",G===U))}),W.append(U)});let Y=D0("div"),X=()=>({to:Z.value.trim(),from:Q.value.trim(),msg:$.value.trim(),d:J}),K=D0("button",{class:"btn-ghost",type:"button",text:"미리보기"});K.addEventListener("click",()=>{let H=X();if(!H.msg)return $5("카드에 쓸 말을 적어 주세요");Q5(),hJ(H)});let q=D0("button",{class:"btn-primary",type:"button",text:"카드 링크 만들기"});q.addEventListener("click",async()=>{let H=X();if(!H.msg)return $5("카드에 쓸 말을 적어 주세요");let U=sW(H),G=D0("button",{class:"btn-primary",type:"button",text:"링크 복사"});G.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(U),$5("링크를 복사했어요. 친구에게 보내 보세요!")}catch{$5("복사가 막혀 있어요. 아래 링크를 직접 복사해 주세요")}});let V=navigator.share?D0("button",{class:"btn-ghost",type:"button",text:"공유하기"}):null;V?.addEventListener("click",()=>navigator.share({title:"크리스마스 카드가 도착했어요",url:U}).catch(()=>{})),Y.replaceChildren(D0("div",{class:"share-box",text:U}),D0("div",{class:"row end"},V,G));let D=W5.hotspots.find((O)=>O.id==="card").pos;s5.sendLetter(D.clone().setY(2),D.clone().setY(40).multiplyScalar(1.2)),w5.magic()}),O5(D0("h2",{text:"\uD83D\uDC8C 크리스마스 카드"}),D0("p",{class:"lead",text:"카드를 쓰면 링크가 만들어져요. 받은 사람이 링크를 열면 카드가 입체로 펼쳐져요. 내용은 링크 안에만 담기고 서버에 저장되지 않아요."}),D0("div",{class:"row"},w9("받는 사람",Z),w9("보내는 사람",Q)),w9("메시지",$),D0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"카드 디자인"}),W,D0("div",{class:"row end"},K,q),Y),Z.parentElement.style.flex=Q.parentElement.style.flex="1"}var aW=[(J)=>`${J}, 편지 정말 잘 받았단다! 올해 착하게 지낸 거 산타는 다 알고 있지. 크리스마스 밤에 루돌프와 함께 꼭 들를게. 호호호!`,(J)=>`사랑하는 ${J}에게. 네 편지를 읽고 요정들이 모두 박수를 쳤단다. 따뜻한 코코아 마시면서 기다려 주렴. 메리 크리스마스!`,(J)=>`${J}의 소원을 선물 목록 맨 위에 적어 두었어. 루돌프 코가 반짝이는 밤, 하늘을 한번 올려다보렴!`,(J)=>`고마워요 ${J}! 북극은 오늘도 눈이 펑펑 온단다. 네가 보낸 따뜻한 마음 덕분에 썰매가 더 빨리 날 것 같구나.`];function eq(){let J=D0("input",{maxlength:20,placeholder:"이름"}),Z=D0("textarea",{rows:6,maxlength:400,placeholder:"산타 할아버지, 저는 올해…"}),Q=D0("div"),$=D0("button",{class:"btn-primary",type:"button",text:"북극으로 보내기"});$.addEventListener("click",()=>{if(!Z.value.trim())return $5("편지 내용을 적어 주세요");$.disabled=!0;let W=W5.hotspots.find((Y)=>Y.id==="letter").pos;s5.sendLetter(W.clone().setY(1.6),W5.moonDir.clone().multiplyScalar(160).setY(70)),w5.magic(),I8.set("letters",I8.get("letters",0)+1),Q.replaceChildren(D0("p",{class:"lead",text:"✉️ 편지가 북극으로 날아가는 중…"})),setTimeout(()=>{let Y=J.value.trim()||"친구",X=aW[Math.floor(Math.random()*aW.length)](Y);Q.replaceChildren(D0("div",{class:"reply"},D0("b",{text:"\uD83C\uDF85 산타의 답장"}),D0("br"),X)),w5.chime()},3800)}),O5(D0("h2",{text:"✉️ 산타에게 편지"}),D0("p",{class:"lead",text:"갖고 싶은 선물이나 올해 있었던 일을 적어 보세요. 산타가 답장을 보내 줄 거예요."}),w9("이름",J),w9("편지",Z),D0("div",{class:"row end"},$),Q)}function JU(){let J=I8.get("wishes",[]),Z=D0("input",{maxlength:60,placeholder:"예) 가족 모두 건강하게"}),Q=D0("ul",{class:"wish-list"}),$=()=>Q.replaceChildren(...J.slice(-6).reverse().map((X)=>D0("li",{text:`\uD83C\uDFEE ${X}`})));$();let W=D0("button",{class:"btn-primary",type:"button",text:"소원 등 날리기"}),Y=()=>{let X=Z.value.trim();if(!X)return $5("소원을 적어 주세요");J.push(X),I8.set("wishes",J.slice(-30)),Z.value="",$();let K=W5.hotspots.find((q)=>q.id==="wish").pos;s5.launchLantern(K),w5.magic(),$5("\uD83C\uDFEE 소원 등이 하늘로 올라가요")};W.addEventListener("click",Y),Z.addEventListener("keydown",(X)=>{if(X.key==="Enter")Y()}),O5(D0("h2",{text:"\uD83C\uDFEE 소원 빌기"}),D0("p",{class:"lead",text:"소원을 적으면 등불이 되어 밤하늘로 올라가요. 내가 날린 등은 다음에 와도 하늘에 떠 있어요."}),w9("나의 소원",Z),D0("div",{class:"row end"},W),J.length?D0("p",{class:"lead",style:"margin:16px 0 0",text:"내가 빈 소원"}):null,Q)}function H4(){let J=I8.get("look",{outfit:0,skin:0}),Z=()=>{pW(k9,I6[J.outfit],X6[J.skin]),I8.set("look",J)},Q=D0("div",{class:"swatches"});I6.forEach((W,Y)=>{let X=D0("button",{type:"button",title:W.name,style:`background:linear-gradient(135deg, ${W.hat} 0 45%, ${W.body} 45%)`});if(Y===J.outfit)X.classList.add("sel");X.addEventListener("click",()=>{J.outfit=Y,Q.querySelectorAll("button").forEach((K)=>K.classList.toggle("sel",K===X)),Z()}),Q.append(X)});let $=D0("div",{class:"swatches"});X6.forEach((W,Y)=>{let X=D0("button",{type:"button",style:`background:${W}`});if(Y===J.skin)X.classList.add("sel");X.addEventListener("click",()=>{J.skin=Y,$.querySelectorAll("button").forEach((K)=>K.classList.toggle("sel",K===X)),Z()}),$.append(X)}),O5(D0("h2",{text:"\uD83E\uDDDD 요정 꾸미기"}),D0("p",{class:"lead",text:"옷과 피부색을 고르면 바로 바뀌어요."}),D0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"옷"}),Q,D0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"피부"}),$)}function ZU(){let J=S9?[["이동","왼쪽 조이스틱"],["시점","화면 드래그"],["점프","점프 버튼"],["상호작용","노란 버튼"]]:[["이동","WASD / 방향키 (Shift 달리기)"],["시점","마우스 드래그 · 휠 확대"],["점프","Space"],["상호작용","E / Enter"],["음악","M"]];O5(D0("h2",{text:"❓ 마을 안내"}),D0("div",{class:"help-grid"},...J.flatMap(([Z,Q])=>[D0("b",{text:Z}),D0("span",{text:Q})])),D0("p",{class:"lead",style:"margin-top:16px",text:"광장 곳곳의 빛나는 표지판으로 가면 카드 쓰기, 산타에게 편지, 소원 등, 불꽃놀이, 산타 썰매, 트리 불빛 바꾸기를 할 수 있어요."}))}function q4(){let J=w5.toggleMusic();s8("btnMusic").classList.toggle("off",!J),$5(J?"\uD83C\uDFB5 음악 켜짐":"\uD83D\uDD07 음악 꺼짐",1200)}s8("btnMusic").addEventListener("click",q4);s8("btnElf").addEventListener("click",H4);s8("btnHelp").addEventListener("click",ZU);s8("btnQuality").addEventListener("click",()=>{M5=!M5,I8.set("lowQuality",M5),W5.setShadowQuality(M5),MQ(),J4.strength=M5?0.7:0.85,s8("btnQuality").classList.toggle("off",M5),$5(M5?"그래픽: 가볍게 (빠름)":"그래픽: 최고 품질",1500)});s8("btnQuality").classList.toggle("off",M5);s8("enterBtn").addEventListener("click",()=>{w5.init(),P7=!0,i6=1,s8("splash").classList.add("fade"),s8("hud").hidden=!1,setTimeout(()=>s8("splash").hidden=!0,1000),setTimeout(()=>$5(S9?"조이스틱으로 걸어서 빛나는 표지판을 찾아가 보세요":"WASD로 걸어서 빛나는 표지판을 찾아가 보세요",4200),2600)});var p5=new k,rW=new k,tW=new k,eW=new F7;function U4(J,Z){for(let $ of W5.colliders){let W=J.x-$.x,Y=J.z-$.z,X=$.r+Z,K=W*W+Y*Y;if(K<X*X&&K>0.00000001){let q=Math.sqrt(K);J.x=$.x+W/q*X,J.z=$.z+Y/q*X}}let Q=Math.hypot(J.x,J.z);if(Q>140)J.multiplyScalar(140/Q)}function RQ(J,Z,Q){let $=(Z-J+Math.PI)%(Math.PI*2)-Math.PI;if($<-Math.PI)$+=Math.PI*2;return J+$*Q}function QU(J){let Z=0,Q=0;if(P7&&!_7()&&!B5.locksMovement){if(R5.has("KeyW")||R5.has("ArrowUp"))Q+=1;if(R5.has("KeyS")||R5.has("ArrowDown"))Q-=1;if(R5.has("KeyA")||R5.has("ArrowLeft"))Z-=1;if(R5.has("KeyD")||R5.has("ArrowRight"))Z+=1;Z+=k5.x,Q-=k5.y}let $=Math.hypot(Z,Q);if($>1)Z/=$,Q/=$;rW.set(-Math.sin(y8.yaw),0,-Math.cos(y8.yaw)),tW.set(Math.cos(y8.yaw),0,-Math.sin(y8.yaw));let W=R5.has("ShiftLeft")||R5.has("ShiftRight")||Math.hypot(k5.x,k5.y)>0.95,Y=W?9:5.2;p5.copy(rW).multiplyScalar(Q).addScaledVector(tW,Z).multiplyScalar(Y);let X=1-Math.exp(-J*(i0.grounded?12:3));i0.vel.x+=(p5.x-i0.vel.x)*X,i0.vel.z+=(p5.z-i0.vel.z)*X;let K=i0.pos.clone();i0.pos.x+=i0.vel.x*J,i0.pos.z+=i0.vel.z*J,U4(i0.pos,0.45);let q=$6(i0.pos.x,i0.pos.z);if(i0.vy-=22*J,i0.pos.y+=i0.vy*J,i0.pos.y<=q){if(!i0.grounded&&i0.vy<-4)w5.step();i0.pos.y=q,i0.vy=0,i0.grounded=!0}let H=Math.hypot(i0.vel.x,i0.vel.z);if(H>0.3)i0.facing=RQ(i0.facing,Math.atan2(i0.vel.x,i0.vel.z),1-Math.exp(-J*12));if(k9.position.copy(i0.pos),k9.rotation.y=i0.facing,c6(k9,J,Math.min(1,H/5.2),!i0.grounded),i0.grounded){if(i0.stepDist+=K.distanceTo(i0.pos),i0.stepDist>(W?1.6:1.1))i0.stepDist=0,w5.step()}let U=null,G=1/0;for(let V of W5.hotspots){let D=Math.hypot(i0.pos.x-V.pos.x,i0.pos.z-V.pos.z),O=V.ring?D-V.ring+2:D;if(D<V.radius&&O<G)U=V,G=O}aq(P7&&!B5.active?U:null)}function $U(J,Z){for(let Q of mJ){let $=Q.elf,W=$.position.distanceTo(r8.position);if(Q.tag.material.opacity=OJ.clamp(Math.min((16-W)/5,(W-3)/2),0,1),Q.tag.visible=Q.tag.material.opacity>0,Q.dueling)continue;if($.position.distanceTo(i0.pos)<3.5){$.rotation.y=RQ($.rotation.y,Math.atan2(i0.pos.x-$.position.x,i0.pos.z-$.position.z),1-Math.exp(-J*6)),c6($,J,0,!1,1);continue}if(Q.wait>0){if(Q.wait-=J,c6($,J,0),Q.wait<=0){let K=Math.random()*Math.PI*2,q=W5.panic?23+Math.random()*4:8+Math.random()*14;Q.target.set(Math.cos(K)*q,0,Math.sin(K)*q)}continue}p5.subVectors(Q.target,$.position).setY(0);let X=p5.length();if(X<0.4){Q.wait=2+Math.random()*5;continue}p5.multiplyScalar((W5.panic?4.2:Q.speed)/X),$.position.addScaledVector(p5,J),U4($.position,0.4),$.rotation.y=RQ($.rotation.y,Math.atan2(p5.x,p5.z),1-Math.exp(-J*8)),c6($,J,Q.speed/5.2)}}var V4=new k(26,34,62),s6=new k;function WU(J){y8.target.lerp(p5.set(i0.pos.x,i0.pos.y+1.5+(y8.lookUp||0),i0.pos.z),1-Math.exp(-J*6));let Z=Math.cos(y8.pitch);s6.set(y8.target.x+Math.sin(y8.yaw)*Z*y8.dist,y8.target.y+Math.sin(y8.pitch)*y8.dist,y8.target.z+Math.cos(y8.yaw)*Z*y8.dist);let Q=$6(s6.x,s6.z)+0.6;if(s6.y<Q)s6.y=Q;if(i6>0){i6=Math.max(0,i6-J/3.2);let $=i6*i6*(3-2*i6);r8.position.lerpVectors(s6,V4,$),r8.lookAt(p5.lerpVectors(y8.target,new k(0,8,0),$));return}r8.position.lerp(s6,1-Math.exp(-J*10)),r8.lookAt(y8.target)}function YU(){let J=Math.min(0.05,eW.getDelta()),Z=eW.elapsedTime;if(lJ>0)lJ-=J;if(QU(J),$U(J,Z),P7)WU(J);else{let Q=Z*0.05;r8.position.set(Math.sin(Q)*62,30,Math.cos(Q)*62),r8.lookAt(0,7,0),V4.copy(r8.position)}if(W5.update(Z,J,r8),!_7())B5.update(J,Z);for(let Q of W5.hotspots)Q.sprite.visible=!B5.active;s5.update(J,Z),OQ.update(Z,r8.position,_5.getPixelRatio()),Z4.uniforms.uTime.value=Z%100,a6.render(J)}if(new URLSearchParams(location.search).has("debug"))window.__game={player:i0,cam:y8,npcs:mJ,get minigames(){return B5},debugTargets:()=>B5.debugTargets(),get effects(){return s5},get world(){return W5}};iq().catch((J)=>{console.error(J),s8("enterBtn").textContent="3D를 불러오지 못했어요 (WebGL 확인)"});})();
