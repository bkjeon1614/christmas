(()=>{var g$=2;var MJ=1,S8=2,u$=0;var s8=2;var m$=1,l$=2,c$=3,zJ=4;var d$=6,n$=7;var BJ=1000;var G6=1016;var _J="srgb",LJ="srgb-linear";var s$="srgb";var jZ=35048;class g6{addEventListener(J,Z){if(this._listeners===void 0)this._listeners={};let Q=this._listeners;if(Q[J]===void 0)Q[J]=[];if(Q[J].indexOf(Z)===-1)Q[J].push(Z)}hasEventListener(J,Z){if(this._listeners===void 0)return!1;let Q=this._listeners;return Q[J]!==void 0&&Q[J].indexOf(Z)!==-1}removeEventListener(J,Z){if(this._listeners===void 0)return;let $=this._listeners[J];if($!==void 0){let W=$.indexOf(Z);if(W!==-1)$.splice(W,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let Q=this._listeners[J.type];if(Q!==void 0){J.target=this;let $=Q.slice(0);for(let W=0,Y=$.length;W<Y;W++)$[W].call(this,J);J.target=null}}}var r8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wQ=1234567,a9=Math.PI/180,Z7=180/Math.PI;function p5(){let J=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(r8[J&255]+r8[J>>8&255]+r8[J>>16&255]+r8[J>>24&255]+"-"+r8[Z&255]+r8[Z>>8&255]+"-"+r8[Z>>16&15|64]+r8[Z>>24&255]+"-"+r8[Q&63|128]+r8[Q>>8&255]+"-"+r8[Q>>16&255]+r8[Q>>24&255]+r8[$&255]+r8[$>>8&255]+r8[$>>16&255]+r8[$>>24&255]).toLowerCase()}function n8(J,Z,Q){return Math.max(Z,Math.min(Q,J))}function xZ(J,Z){return(J%Z+Z)%Z}function B4(J,Z,Q,$,W){return $+(J-Z)*(W-$)/(Q-Z)}function _4(J,Z,Q){if(J!==Z)return(Q-J)/(Z-J);else return 0}function r9(J,Z,Q){return(1-Q)*J+Q*Z}function L4(J,Z,Q,$){return r9(J,Z,1-Math.exp(-Q*$))}function C4(J,Z=1){return Z-Math.abs(xZ(J,Z*2)-Z)}function P4(J,Z,Q){if(J<=Z)return 0;if(J>=Q)return 1;return J=(J-Z)/(Q-Z),J*J*(3-2*J)}function A4(J,Z,Q){if(J<=Z)return 0;if(J>=Q)return 1;return J=(J-Z)/(Q-Z),J*J*J*(J*(J*6-15)+10)}function I4(J,Z){return J+Math.floor(Math.random()*(Z-J+1))}function k4(J,Z){return J+Math.random()*(Z-J)}function w4(J){return J*(0.5-Math.random())}function T4(J){if(J!==void 0)wQ=J;let Z=wQ+=1831565813;return Z=Math.imul(Z^Z>>>15,Z|1),Z^=Z+Math.imul(Z^Z>>>7,Z|61),((Z^Z>>>14)>>>0)/4294967296}function S4(J){return J*a9}function v4(J){return J*Z7}function j4(J){return(J&J-1)===0&&J!==0}function x4(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function y4(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function f4(J,Z,Q,$,W){let{cos:Y,sin:X}=Math,K=Y(Q/2),H=X(Q/2),U=Y((Z+$)/2),q=X((Z+$)/2),G=Y((Z-$)/2),V=X((Z-$)/2),D=Y(($-Z)/2),O=X(($-Z)/2);switch(W){case"XYX":J.set(K*q,H*G,H*V,K*U);break;case"YZY":J.set(H*V,K*q,H*G,K*U);break;case"ZXZ":J.set(H*G,H*V,K*q,K*U);break;case"XZX":J.set(K*q,H*O,H*D,K*U);break;case"YXY":J.set(H*D,K*q,H*O,K*U);break;case"ZYZ":J.set(H*O,H*D,K*q,K*U);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+W)}}function S5(J,Z){switch(Z.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("Invalid component type.")}}function O8(J,Z){switch(Z.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("Invalid component type.")}}var K7={DEG2RAD:a9,RAD2DEG:Z7,generateUUID:p5,clamp:n8,euclideanModulo:xZ,mapLinear:B4,inverseLerp:_4,lerp:r9,damp:L4,pingpong:C4,smoothstep:P4,smootherstep:A4,randInt:I4,randFloat:k4,randFloatSpread:w4,seededRandom:T4,degToRad:S4,radToDeg:v4,isPowerOfTwo:j4,ceilPowerOfTwo:x4,floorPowerOfTwo:y4,setQuaternionFromProperEuler:f4,normalize:O8,denormalize:S5};class $0{constructor(J=0,Z=0){$0.prototype.isVector2=!0,this.x=J,this.y=Z}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Z){return this.x=J,this.y=Z,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Z=this.x,Q=this.y,$=J.elements;return this.x=$[0]*Z+$[3]*Q+$[6],this.y=$[1]*Z+$[4]*Q+$[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let Q=this.dot(J)/Z;return Math.acos(n8(Q,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,Q=this.y-J.y;return Z*Z+Q*Q}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this}rotateAround(J,Z){let Q=Math.cos(Z),$=Math.sin(Z),W=this.x-J.x,Y=this.y-J.y;return this.x=W*Q-Y*$+J.x,this.y=W*$+Y*Q+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $8{constructor(J,Z,Q,$,W,Y,X,K,H){if($8.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Z,Q,$,W,Y,X,K,H)}set(J,Z,Q,$,W,Y,X,K,H){let U=this.elements;return U[0]=J,U[1]=$,U[2]=X,U[3]=Z,U[4]=W,U[5]=K,U[6]=Q,U[7]=Y,U[8]=H,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Z=this.elements,Q=J.elements;return Z[0]=Q[0],Z[1]=Q[1],Z[2]=Q[2],Z[3]=Q[3],Z[4]=Q[4],Z[5]=Q[5],Z[6]=Q[6],Z[7]=Q[7],Z[8]=Q[8],this}extractBasis(J,Z,Q){return J.setFromMatrix3Column(this,0),Z.setFromMatrix3Column(this,1),Q.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Z=J.elements;return this.set(Z[0],Z[4],Z[8],Z[1],Z[5],Z[9],Z[2],Z[6],Z[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let Q=J.elements,$=Z.elements,W=this.elements,Y=Q[0],X=Q[3],K=Q[6],H=Q[1],U=Q[4],q=Q[7],G=Q[2],V=Q[5],D=Q[8],O=$[0],R=$[3],N=$[6],F=$[1],C=$[4],E=$[7],B=$[2],T=$[5],_=$[8];return W[0]=Y*O+X*F+K*B,W[3]=Y*R+X*C+K*T,W[6]=Y*N+X*E+K*_,W[1]=H*O+U*F+q*B,W[4]=H*R+U*C+q*T,W[7]=H*N+U*E+q*_,W[2]=G*O+V*F+D*B,W[5]=G*R+V*C+D*T,W[8]=G*N+V*E+D*_,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[3]*=J,Z[6]*=J,Z[1]*=J,Z[4]*=J,Z[7]*=J,Z[2]*=J,Z[5]*=J,Z[8]*=J,this}determinant(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],X=J[5],K=J[6],H=J[7],U=J[8];return Z*Y*U-Z*X*H-Q*W*U+Q*X*K+$*W*H-$*Y*K}invert(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],X=J[5],K=J[6],H=J[7],U=J[8],q=U*Y-X*H,G=X*K-U*W,V=H*W-Y*K,D=Z*q+Q*G+$*V;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let O=1/D;return J[0]=q*O,J[1]=($*H-U*Q)*O,J[2]=(X*Q-$*Y)*O,J[3]=G*O,J[4]=(U*Z-$*K)*O,J[5]=($*W-X*Z)*O,J[6]=V*O,J[7]=(Q*K-H*Z)*O,J[8]=(Y*Z-Q*W)*O,this}transpose(){let J,Z=this.elements;return J=Z[1],Z[1]=Z[3],Z[3]=J,J=Z[2],Z[2]=Z[6],Z[6]=J,J=Z[5],Z[5]=Z[7],Z[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Z=this.elements;return J[0]=Z[0],J[1]=Z[3],J[2]=Z[6],J[3]=Z[1],J[4]=Z[4],J[5]=Z[7],J[6]=Z[2],J[7]=Z[5],J[8]=Z[8],this}setUvTransform(J,Z,Q,$,W,Y,X){let K=Math.cos(W),H=Math.sin(W);return this.set(Q*K,Q*H,-Q*(K*Y+H*X)+Y+J,-$*H,$*K,-$*(-H*Y+K*X)+X+Z,0,0,1),this}scale(J,Z){return this.premultiply(oJ.makeScale(J,Z)),this}rotate(J){return this.premultiply(oJ.makeRotation(-J)),this}translate(J,Z){return this.premultiply(oJ.makeTranslation(J,Z)),this}makeTranslation(J,Z){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Z,0,0,1);return this}makeRotation(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,-Q,0,Q,Z,0,0,0,1),this}makeScale(J,Z){return this.set(J,0,0,0,Z,0,0,0,1),this}equals(J){let Z=this.elements,Q=J.elements;for(let $=0;$<9;$++)if(Z[$]!==Q[$])return!1;return!0}fromArray(J,Z=0){for(let Q=0;Q<9;Q++)this.elements[Q]=J[Q+Z];return this}toArray(J=[],Z=0){let Q=this.elements;return J[Z]=Q[0],J[Z+1]=Q[1],J[Z+2]=Q[2],J[Z+3]=Q[3],J[Z+4]=Q[4],J[Z+5]=Q[5],J[Z+6]=Q[6],J[Z+7]=Q[7],J[Z+8]=Q[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var oJ=new $8;function i$(J){for(let Z=J.length-1;Z>=0;--Z)if(J[Z]>=65535)return!0;return!1}function FJ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function h4(){let J=FJ("canvas");return J.style.display="block",J}var TQ={};function i9(J){if(J in TQ)return;TQ[J]=!0,console.warn(J)}function b4(J,Z,Q){return new Promise(function($,W){function Y(){switch(J.clientWaitSync(Z,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout(Y,Q);break;default:$()}}setTimeout(Y,Q)})}function p4(J){let Z=J.elements;Z[2]=0.5*Z[2]+0.5*Z[3],Z[6]=0.5*Z[6]+0.5*Z[7],Z[10]=0.5*Z[10]+0.5*Z[11],Z[14]=0.5*Z[14]+0.5*Z[15]}function g4(J){let Z=J.elements;if(Z[11]===-1)Z[10]=-Z[10]-1,Z[14]=-Z[14];else Z[10]=-Z[10],Z[14]=-Z[14]+1}var G8={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(J,Z,Q){if(this.enabled===!1||Z===Q||!Z||!Q)return J;if(this.spaces[Z].transfer==="srgb")J.r=a5(J.r),J.g=a5(J.g),J.b=a5(J.b);if(this.spaces[Z].primaries!==this.spaces[Q].primaries)J.applyMatrix3(this.spaces[Z].toXYZ),J.applyMatrix3(this.spaces[Q].fromXYZ);if(this.spaces[Q].transfer==="srgb")J.r=z9(J.r),J.g=z9(J.g),J.b=z9(J.b);return J},fromWorkingColorSpace:function(J,Z){return this.convert(J,this.workingColorSpace,Z)},toWorkingColorSpace:function(J,Z){return this.convert(J,Z,this.workingColorSpace)},getPrimaries:function(J){return this.spaces[J].primaries},getTransfer:function(J){if(J==="")return"linear";return this.spaces[J].transfer},getLuminanceCoefficients:function(J,Z=this.workingColorSpace){return J.fromArray(this.spaces[Z].luminanceCoefficients)},define:function(J){Object.assign(this.spaces,J)},_getMatrix:function(J,Z,Q){return J.copy(this.spaces[Z].toXYZ).multiply(this.spaces[Q].fromXYZ)},_getDrawingBufferColorSpace:function(J){return this.spaces[J].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(J=this.workingColorSpace){return this.spaces[J].workingColorSpaceConfig.unpackColorSpace}};function a5(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function z9(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var SQ=[0.64,0.33,0.3,0.6,0.15,0.06],vQ=[0.2126,0.7152,0.0722],jQ=[0.3127,0.329],xQ=new $8().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),yQ=new $8().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);G8.define({["srgb-linear"]:{primaries:SQ,whitePoint:jQ,transfer:"linear",toXYZ:xQ,fromXYZ:yQ,luminanceCoefficients:vQ,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:SQ,whitePoint:jQ,transfer:"srgb",toXYZ:xQ,fromXYZ:yQ,luminanceCoefficients:vQ,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var J9;class o${static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(J9===void 0)J9=FJ("canvas");J9.width=J.width,J9.height=J.height;let Q=J9.getContext("2d");if(J instanceof ImageData)Q.putImageData(J,0,0);else Q.drawImage(J,0,0,J.width,J.height);Z=J9}if(Z.width>2048||Z.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Z.toDataURL("image/jpeg",0.6);else return Z.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Z=FJ("canvas");Z.width=J.width,Z.height=J.height;let Q=Z.getContext("2d");Q.drawImage(J,0,0,J.width,J.height);let $=Q.getImageData(0,0,J.width,J.height),W=$.data;for(let Y=0;Y<W.length;Y++)W[Y]=a5(W[Y]/255)*255;return Q.putImageData($,0,0),Z}else if(J.data){let Z=J.data.slice(0);for(let Q=0;Q<Z.length;Q++)if(Z instanceof Uint8Array||Z instanceof Uint8ClampedArray)Z[Q]=Math.floor(a5(Z[Q]/255)*255);else Z[Q]=a5(Z[Q]);return{data:Z,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var u4=0;class yZ{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u4++}),this.uuid=p5(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Q={uuid:this.uuid,url:""},$=this.data;if($!==null){let W;if(Array.isArray($)){W=[];for(let Y=0,X=$.length;Y<X;Y++)if($[Y].isDataTexture)W.push(aJ($[Y].image));else W.push(aJ($[Y]))}else W=aJ($);Q.url=W}if(!Z)J.images[this.uuid]=Q;return Q}}function aJ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return o$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var m4=0;class e8 extends g6{constructor(J=e8.DEFAULT_IMAGE,Z=e8.DEFAULT_MAPPING,Q=1001,$=1001,W=1006,Y=1008,X=1023,K=1009,H=e8.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:m4++}),this.uuid=p5(),this.name="",this.source=new yZ(J),this.mipmaps=[],this.mapping=Z,this.channel=0,this.wrapS=Q,this.wrapT=$,this.magFilter=W,this.minFilter=Y,this.anisotropy=H,this.format=X,this.internalFormat=null,this.type=K,this.offset=new $0(0,0),this.repeat=new $0(1,1),this.center=new $0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $8,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Q={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Q.userData=this.userData;if(!Z)J.textures[this.uuid]=Q;return Q}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}e8.DEFAULT_IMAGE=null;e8.DEFAULT_MAPPING=300;e8.DEFAULT_ANISOTROPY=1;class z8{constructor(J=0,Z=0,Q=0,$=1){z8.prototype.isVector4=!0,this.x=J,this.y=Z,this.z=Q,this.w=$}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Z,Q,$){return this.x=J,this.y=Z,this.z=Q,this.w=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;case 3:this.w=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this.w=J.w+Z.w,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this.w+=J.w*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this.w=J.w-Z.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Z=this.x,Q=this.y,$=this.z,W=this.w,Y=J.elements;return this.x=Y[0]*Z+Y[4]*Q+Y[8]*$+Y[12]*W,this.y=Y[1]*Z+Y[5]*Q+Y[9]*$+Y[13]*W,this.z=Y[2]*Z+Y[6]*Q+Y[10]*$+Y[14]*W,this.w=Y[3]*Z+Y[7]*Q+Y[11]*$+Y[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Z=Math.sqrt(1-J.w*J.w);if(Z<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Z,this.y=J.y/Z,this.z=J.z/Z;return this}setAxisAngleFromRotationMatrix(J){let Z,Q,$,W,Y=0.01,X=0.1,K=J.elements,H=K[0],U=K[4],q=K[8],G=K[1],V=K[5],D=K[9],O=K[2],R=K[6],N=K[10];if(Math.abs(U-G)<0.01&&Math.abs(q-O)<0.01&&Math.abs(D-R)<0.01){if(Math.abs(U+G)<0.1&&Math.abs(q+O)<0.1&&Math.abs(D+R)<0.1&&Math.abs(H+V+N-3)<0.1)return this.set(1,0,0,0),this;Z=Math.PI;let C=(H+1)/2,E=(V+1)/2,B=(N+1)/2,T=(U+G)/4,_=(q+O)/4,P=(D+R)/4;if(C>E&&C>B)if(C<0.01)Q=0,$=0.707106781,W=0.707106781;else Q=Math.sqrt(C),$=T/Q,W=_/Q;else if(E>B)if(E<0.01)Q=0.707106781,$=0,W=0.707106781;else $=Math.sqrt(E),Q=T/$,W=P/$;else if(B<0.01)Q=0.707106781,$=0.707106781,W=0;else W=Math.sqrt(B),Q=_/W,$=P/W;return this.set(Q,$,W,Z),this}let F=Math.sqrt((R-D)*(R-D)+(q-O)*(q-O)+(G-U)*(G-U));if(Math.abs(F)<0.001)F=1;return this.x=(R-D)/F,this.y=(q-O)/F,this.z=(G-U)/F,this.w=Math.acos((H+V+N-1)/2),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this.w=Z[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this.z=Math.max(J.z,Math.min(Z.z,this.z)),this.w=Math.max(J.w,Math.min(Z.w,this.w)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this.z=Math.max(J,Math.min(Z,this.z)),this.w=Math.max(J,Math.min(Z,this.w)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this.w+=(J.w-this.w)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this.z=J.z+(Z.z-J.z)*Q,this.w=J.w+(Z.w-J.w)*Q,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this.w=J[Z+3],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J[Z+3]=this.w,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this.w=J.getW(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class a$ extends g6{constructor(J=1,Z=1,Q={}){super();this.isRenderTarget=!0,this.width=J,this.height=Z,this.depth=1,this.scissor=new z8(0,0,J,Z),this.scissorTest=!1,this.viewport=new z8(0,0,J,Z);let $={width:J,height:Z,depth:1};Q=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},Q);let W=new e8($,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace);W.flipY=!1,W.generateMipmaps=Q.generateMipmaps,W.internalFormat=Q.internalFormat,this.textures=[];let Y=Q.count;for(let X=0;X<Y;X++)this.textures[X]=W.clone(),this.textures[X].isRenderTargetTexture=!0;this.depthBuffer=Q.depthBuffer,this.stencilBuffer=Q.stencilBuffer,this.resolveDepthBuffer=Q.resolveDepthBuffer,this.resolveStencilBuffer=Q.resolveStencilBuffer,this.depthTexture=Q.depthTexture,this.samples=Q.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}setSize(J,Z,Q=1){if(this.width!==J||this.height!==Z||this.depth!==Q){this.width=J,this.height=Z,this.depth=Q;for(let $=0,W=this.textures.length;$<W;$++)this.textures[$].image.width=J,this.textures[$].image.height=Z,this.textures[$].image.depth=Q;this.dispose()}this.viewport.set(0,0,J,Z),this.scissor.set(0,0,J,Z)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++)this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0;let Z=Object.assign({},J.texture.image);if(this.texture.source=new yZ(Z),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class J5 extends a${constructor(J=1,Z=1,Q={}){super(J,Z,Q);this.isWebGLRenderTarget=!0}}class fZ extends e8{constructor(J=null,Z=1,Q=1,$=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Z,height:Q,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class r$ extends e8{constructor(J=null,Z=1,Q=1,$=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Z,height:Q,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class r5{constructor(J=0,Z=0,Q=0,$=1){this.isQuaternion=!0,this._x=J,this._y=Z,this._z=Q,this._w=$}static slerpFlat(J,Z,Q,$,W,Y,X){let K=Q[$+0],H=Q[$+1],U=Q[$+2],q=Q[$+3],G=W[Y+0],V=W[Y+1],D=W[Y+2],O=W[Y+3];if(X===0){J[Z+0]=K,J[Z+1]=H,J[Z+2]=U,J[Z+3]=q;return}if(X===1){J[Z+0]=G,J[Z+1]=V,J[Z+2]=D,J[Z+3]=O;return}if(q!==O||K!==G||H!==V||U!==D){let R=1-X,N=K*G+H*V+U*D+q*O,F=N>=0?1:-1,C=1-N*N;if(C>Number.EPSILON){let B=Math.sqrt(C),T=Math.atan2(B,N*F);R=Math.sin(R*T)/B,X=Math.sin(X*T)/B}let E=X*F;if(K=K*R+G*E,H=H*R+V*E,U=U*R+D*E,q=q*R+O*E,R===1-X){let B=1/Math.sqrt(K*K+H*H+U*U+q*q);K*=B,H*=B,U*=B,q*=B}}J[Z]=K,J[Z+1]=H,J[Z+2]=U,J[Z+3]=q}static multiplyQuaternionsFlat(J,Z,Q,$,W,Y){let X=Q[$],K=Q[$+1],H=Q[$+2],U=Q[$+3],q=W[Y],G=W[Y+1],V=W[Y+2],D=W[Y+3];return J[Z]=X*D+U*q+K*V-H*G,J[Z+1]=K*D+U*G+H*q-X*V,J[Z+2]=H*D+U*V+X*G-K*q,J[Z+3]=U*D-X*q-K*G-H*V,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Z,Q,$){return this._x=J,this._y=Z,this._z=Q,this._w=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Z=!0){let{_x:Q,_y:$,_z:W,_order:Y}=J,X=Math.cos,K=Math.sin,H=X(Q/2),U=X($/2),q=X(W/2),G=K(Q/2),V=K($/2),D=K(W/2);switch(Y){case"XYZ":this._x=G*U*q+H*V*D,this._y=H*V*q-G*U*D,this._z=H*U*D+G*V*q,this._w=H*U*q-G*V*D;break;case"YXZ":this._x=G*U*q+H*V*D,this._y=H*V*q-G*U*D,this._z=H*U*D-G*V*q,this._w=H*U*q+G*V*D;break;case"ZXY":this._x=G*U*q-H*V*D,this._y=H*V*q+G*U*D,this._z=H*U*D+G*V*q,this._w=H*U*q-G*V*D;break;case"ZYX":this._x=G*U*q-H*V*D,this._y=H*V*q+G*U*D,this._z=H*U*D-G*V*q,this._w=H*U*q+G*V*D;break;case"YZX":this._x=G*U*q+H*V*D,this._y=H*V*q+G*U*D,this._z=H*U*D-G*V*q,this._w=H*U*q-G*V*D;break;case"XZY":this._x=G*U*q-H*V*D,this._y=H*V*q-G*U*D,this._z=H*U*D+G*V*q,this._w=H*U*q+G*V*D;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+Y)}if(Z===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Z){let Q=Z/2,$=Math.sin(Q);return this._x=J.x*$,this._y=J.y*$,this._z=J.z*$,this._w=Math.cos(Q),this._onChangeCallback(),this}setFromRotationMatrix(J){let Z=J.elements,Q=Z[0],$=Z[4],W=Z[8],Y=Z[1],X=Z[5],K=Z[9],H=Z[2],U=Z[6],q=Z[10],G=Q+X+q;if(G>0){let V=0.5/Math.sqrt(G+1);this._w=0.25/V,this._x=(U-K)*V,this._y=(W-H)*V,this._z=(Y-$)*V}else if(Q>X&&Q>q){let V=2*Math.sqrt(1+Q-X-q);this._w=(U-K)/V,this._x=0.25*V,this._y=($+Y)/V,this._z=(W+H)/V}else if(X>q){let V=2*Math.sqrt(1+X-Q-q);this._w=(W-H)/V,this._x=($+Y)/V,this._y=0.25*V,this._z=(K+U)/V}else{let V=2*Math.sqrt(1+q-Q-X);this._w=(Y-$)/V,this._x=(W+H)/V,this._y=(K+U)/V,this._z=0.25*V}return this._onChangeCallback(),this}setFromUnitVectors(J,Z){let Q=J.dot(Z)+1;if(Q<Number.EPSILON)if(Q=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Q;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Q;else this._x=J.y*Z.z-J.z*Z.y,this._y=J.z*Z.x-J.x*Z.z,this._z=J.x*Z.y-J.y*Z.x,this._w=Q;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(n8(this.dot(J),-1,1)))}rotateTowards(J,Z){let Q=this.angleTo(J);if(Q===0)return this;let $=Math.min(1,Z/Q);return this.slerp(J,$),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Z){let{_x:Q,_y:$,_z:W,_w:Y}=J,X=Z._x,K=Z._y,H=Z._z,U=Z._w;return this._x=Q*U+Y*X+$*H-W*K,this._y=$*U+Y*K+W*X-Q*H,this._z=W*U+Y*H+Q*K-$*X,this._w=Y*U-Q*X-$*K-W*H,this._onChangeCallback(),this}slerp(J,Z){if(Z===0)return this;if(Z===1)return this.copy(J);let Q=this._x,$=this._y,W=this._z,Y=this._w,X=Y*J._w+Q*J._x+$*J._y+W*J._z;if(X<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,X=-X;else this.copy(J);if(X>=1)return this._w=Y,this._x=Q,this._y=$,this._z=W,this;let K=1-X*X;if(K<=Number.EPSILON){let V=1-Z;return this._w=V*Y+Z*this._w,this._x=V*Q+Z*this._x,this._y=V*$+Z*this._y,this._z=V*W+Z*this._z,this.normalize(),this}let H=Math.sqrt(K),U=Math.atan2(H,X),q=Math.sin((1-Z)*U)/H,G=Math.sin(Z*U)/H;return this._w=Y*q+this._w*G,this._x=Q*q+this._x*G,this._y=$*q+this._y*G,this._z=W*q+this._z*G,this._onChangeCallback(),this}slerpQuaternions(J,Z,Q){return this.copy(J).slerp(Z,Q)}random(){let J=2*Math.PI*Math.random(),Z=2*Math.PI*Math.random(),Q=Math.random(),$=Math.sqrt(1-Q),W=Math.sqrt(Q);return this.set($*Math.sin(J),$*Math.cos(J),W*Math.sin(Z),W*Math.cos(Z))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Z=0){return this._x=J[Z],this._y=J[Z+1],this._z=J[Z+2],this._w=J[Z+3],this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._w,J}fromBufferAttribute(J,Z){return this._x=J.getX(Z),this._y=J.getY(Z),this._z=J.getZ(Z),this._w=J.getW(Z),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(J=0,Z=0,Q=0){I.prototype.isVector3=!0,this.x=J,this.y=Z,this.z=Q}set(J,Z,Q){if(Q===void 0)Q=this.z;return this.x=J,this.y=Z,this.z=Q,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Z){return this.x=J.x*Z.x,this.y=J.y*Z.y,this.z=J.z*Z.z,this}applyEuler(J){return this.applyQuaternion(fQ.setFromEuler(J))}applyAxisAngle(J,Z){return this.applyQuaternion(fQ.setFromAxisAngle(J,Z))}applyMatrix3(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements;return this.x=W[0]*Z+W[3]*Q+W[6]*$,this.y=W[1]*Z+W[4]*Q+W[7]*$,this.z=W[2]*Z+W[5]*Q+W[8]*$,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements,Y=1/(W[3]*Z+W[7]*Q+W[11]*$+W[15]);return this.x=(W[0]*Z+W[4]*Q+W[8]*$+W[12])*Y,this.y=(W[1]*Z+W[5]*Q+W[9]*$+W[13])*Y,this.z=(W[2]*Z+W[6]*Q+W[10]*$+W[14])*Y,this}applyQuaternion(J){let Z=this.x,Q=this.y,$=this.z,W=J.x,Y=J.y,X=J.z,K=J.w,H=2*(Y*$-X*Q),U=2*(X*Z-W*$),q=2*(W*Q-Y*Z);return this.x=Z+K*H+Y*q-X*U,this.y=Q+K*U+X*H-W*q,this.z=$+K*q+W*U-Y*H,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements;return this.x=W[0]*Z+W[4]*Q+W[8]*$,this.y=W[1]*Z+W[5]*Q+W[9]*$,this.z=W[2]*Z+W[6]*Q+W[10]*$,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this.z=Math.max(J.z,Math.min(Z.z,this.z)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this.z=Math.max(J,Math.min(Z,this.z)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this.z=J.z+(Z.z-J.z)*Q,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Z){let{x:Q,y:$,z:W}=J,Y=Z.x,X=Z.y,K=Z.z;return this.x=$*K-W*X,this.y=W*Y-Q*K,this.z=Q*X-$*Y,this}projectOnVector(J){let Z=J.lengthSq();if(Z===0)return this.set(0,0,0);let Q=J.dot(this)/Z;return this.copy(J).multiplyScalar(Q)}projectOnPlane(J){return rJ.copy(this).projectOnVector(J),this.sub(rJ)}reflect(J){return this.sub(rJ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let Q=this.dot(J)/Z;return Math.acos(n8(Q,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,Q=this.y-J.y,$=this.z-J.z;return Z*Z+Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Z,Q){let $=Math.sin(Z)*J;return this.x=$*Math.sin(Q),this.y=Math.cos(Z)*J,this.z=$*Math.cos(Q),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Z,Q){return this.x=J*Math.sin(Z),this.y=Q,this.z=J*Math.cos(Z),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this}setFromMatrixScale(J){let Z=this.setFromMatrixColumn(J,0).length(),Q=this.setFromMatrixColumn(J,1).length(),$=this.setFromMatrixColumn(J,2).length();return this.x=Z,this.y=Q,this.z=$,this}setFromMatrixColumn(J,Z){return this.fromArray(J.elements,Z*4)}setFromMatrix3Column(J,Z){return this.fromArray(J.elements,Z*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Z=Math.random()*2-1,Q=Math.sqrt(1-Z*Z);return this.x=Q*Math.cos(J),this.y=Z,this.z=Q*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var rJ=new I,fQ=new r5;class F6{constructor(J=new I(1/0,1/0,1/0),Z=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Z}set(J,Z){return this.min.copy(J),this.max.copy(Z),this}setFromArray(J){this.makeEmpty();for(let Z=0,Q=J.length;Z<Q;Z+=3)this.expandByPoint(k5.fromArray(J,Z));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Z=0,Q=J.count;Z<Q;Z++)this.expandByPoint(k5.fromBufferAttribute(J,Z));return this}setFromPoints(J){this.makeEmpty();for(let Z=0,Q=J.length;Z<Q;Z++)this.expandByPoint(J[Z]);return this}setFromCenterAndSize(J,Z){let Q=k5.copy(Z).multiplyScalar(0.5);return this.min.copy(J).sub(Q),this.max.copy(J).add(Q),this}setFromObject(J,Z=!1){return this.makeEmpty(),this.expandByObject(J,Z)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Z=!1){J.updateWorldMatrix(!1,!1);let Q=J.geometry;if(Q!==void 0){let W=Q.getAttribute("position");if(Z===!0&&W!==void 0&&J.isInstancedMesh!==!0)for(let Y=0,X=W.count;Y<X;Y++){if(J.isMesh===!0)J.getVertexPosition(Y,k5);else k5.fromBufferAttribute(W,Y);k5.applyMatrix4(J.matrixWorld),this.expandByPoint(k5)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();x7.copy(J.boundingBox)}else{if(Q.boundingBox===null)Q.computeBoundingBox();x7.copy(Q.boundingBox)}x7.applyMatrix4(J.matrixWorld),this.union(x7)}}let $=J.children;for(let W=0,Y=$.length;W<Y;W++)this.expandByObject($[W],Z);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Z){return Z.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,k5),k5.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Z,Q;if(J.normal.x>0)Z=J.normal.x*this.min.x,Q=J.normal.x*this.max.x;else Z=J.normal.x*this.max.x,Q=J.normal.x*this.min.x;if(J.normal.y>0)Z+=J.normal.y*this.min.y,Q+=J.normal.y*this.max.y;else Z+=J.normal.y*this.max.y,Q+=J.normal.y*this.min.y;if(J.normal.z>0)Z+=J.normal.z*this.min.z,Q+=J.normal.z*this.max.z;else Z+=J.normal.z*this.max.z,Q+=J.normal.z*this.min.z;return Z<=-J.constant&&Q>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(h9),y7.subVectors(this.max,h9),Z9.subVectors(J.a,h9),Q9.subVectors(J.b,h9),$9.subVectors(J.c,h9),Y6.subVectors(Q9,Z9),X6.subVectors($9,Q9),S6.subVectors(Z9,$9);let Z=[0,-Y6.z,Y6.y,0,-X6.z,X6.y,0,-S6.z,S6.y,Y6.z,0,-Y6.x,X6.z,0,-X6.x,S6.z,0,-S6.x,-Y6.y,Y6.x,0,-X6.y,X6.x,0,-S6.y,S6.x,0];if(!tJ(Z,Z9,Q9,$9,y7))return!1;if(Z=[1,0,0,0,1,0,0,0,1],!tJ(Z,Z9,Q9,$9,y7))return!1;return f7.crossVectors(Y6,X6),Z=[f7.x,f7.y,f7.z],tJ(Z,Z9,Q9,$9,y7)}clampPoint(J,Z){return Z.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,k5).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(k5).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return d5[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),d5[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),d5[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),d5[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),d5[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),d5[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),d5[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),d5[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(d5),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var d5=[new I,new I,new I,new I,new I,new I,new I,new I],k5=new I,x7=new F6,Z9=new I,Q9=new I,$9=new I,Y6=new I,X6=new I,S6=new I,h9=new I,y7=new I,f7=new I,v6=new I;function tJ(J,Z,Q,$,W){for(let Y=0,X=J.length-3;Y<=X;Y+=3){v6.fromArray(J,Y);let K=W.x*Math.abs(v6.x)+W.y*Math.abs(v6.y)+W.z*Math.abs(v6.z),H=Z.dot(v6),U=Q.dot(v6),q=$.dot(v6);if(Math.max(-Math.max(H,U,q),Math.min(H,U,q))>K)return!1}return!0}var l4=new F6,b9=new I,eJ=new I;class D6{constructor(J=new I,Z=-1){this.isSphere=!0,this.center=J,this.radius=Z}set(J,Z){return this.center.copy(J),this.radius=Z,this}setFromPoints(J,Z){let Q=this.center;if(Z!==void 0)Q.copy(Z);else l4.setFromPoints(J).getCenter(Q);let $=0;for(let W=0,Y=J.length;W<Y;W++)$=Math.max($,Q.distanceToSquared(J[W]));return this.radius=Math.sqrt($),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Z=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Z*Z}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Z){let Q=this.center.distanceToSquared(J);if(Z.copy(J),Q>this.radius*this.radius)Z.sub(this.center).normalize(),Z.multiplyScalar(this.radius).add(this.center);return Z}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;b9.subVectors(J,this.center);let Z=b9.lengthSq();if(Z>this.radius*this.radius){let Q=Math.sqrt(Z),$=(Q-this.radius)*0.5;this.center.addScaledVector(b9,$/Q),this.radius+=$}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else eJ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(b9.copy(J.center).add(eJ)),this.expandByPoint(b9.copy(J.center).sub(eJ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var n5=new I,JZ=new I,h7=new I,K6=new I,ZZ=new I,b7=new I,QZ=new I;class q7{constructor(J=new I,Z=new I(0,0,-1)){this.origin=J,this.direction=Z}set(J,Z){return this.origin.copy(J),this.direction.copy(Z),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Z){return Z.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,n5)),this}closestPointToPoint(J,Z){Z.subVectors(J,this.origin);let Q=Z.dot(this.direction);if(Q<0)return Z.copy(this.origin);return Z.copy(this.origin).addScaledVector(this.direction,Q)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Z=n5.subVectors(J,this.origin).dot(this.direction);if(Z<0)return this.origin.distanceToSquared(J);return n5.copy(this.origin).addScaledVector(this.direction,Z),n5.distanceToSquared(J)}distanceSqToSegment(J,Z,Q,$){JZ.copy(J).add(Z).multiplyScalar(0.5),h7.copy(Z).sub(J).normalize(),K6.copy(this.origin).sub(JZ);let W=J.distanceTo(Z)*0.5,Y=-this.direction.dot(h7),X=K6.dot(this.direction),K=-K6.dot(h7),H=K6.lengthSq(),U=Math.abs(1-Y*Y),q,G,V,D;if(U>0)if(q=Y*K-X,G=Y*X-K,D=W*U,q>=0)if(G>=-D)if(G<=D){let O=1/U;q*=O,G*=O,V=q*(q+Y*G+2*X)+G*(Y*q+G+2*K)+H}else G=W,q=Math.max(0,-(Y*G+X)),V=-q*q+G*(G+2*K)+H;else G=-W,q=Math.max(0,-(Y*G+X)),V=-q*q+G*(G+2*K)+H;else if(G<=-D)q=Math.max(0,-(-Y*W+X)),G=q>0?-W:Math.min(Math.max(-W,-K),W),V=-q*q+G*(G+2*K)+H;else if(G<=D)q=0,G=Math.min(Math.max(-W,-K),W),V=G*(G+2*K)+H;else q=Math.max(0,-(Y*W+X)),G=q>0?W:Math.min(Math.max(-W,-K),W),V=-q*q+G*(G+2*K)+H;else G=Y>0?-W:W,q=Math.max(0,-(Y*G+X)),V=-q*q+G*(G+2*K)+H;if(Q)Q.copy(this.origin).addScaledVector(this.direction,q);if($)$.copy(JZ).addScaledVector(h7,G);return V}intersectSphere(J,Z){n5.subVectors(J.center,this.origin);let Q=n5.dot(this.direction),$=n5.dot(n5)-Q*Q,W=J.radius*J.radius;if($>W)return null;let Y=Math.sqrt(W-$),X=Q-Y,K=Q+Y;if(K<0)return null;if(X<0)return this.at(K,Z);return this.at(X,Z)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Z=J.normal.dot(this.direction);if(Z===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Q=-(this.origin.dot(J.normal)+J.constant)/Z;return Q>=0?Q:null}intersectPlane(J,Z){let Q=this.distanceToPlane(J);if(Q===null)return null;return this.at(Q,Z)}intersectsPlane(J){let Z=J.distanceToPoint(this.origin);if(Z===0)return!0;if(J.normal.dot(this.direction)*Z<0)return!0;return!1}intersectBox(J,Z){let Q,$,W,Y,X,K,H=1/this.direction.x,U=1/this.direction.y,q=1/this.direction.z,G=this.origin;if(H>=0)Q=(J.min.x-G.x)*H,$=(J.max.x-G.x)*H;else Q=(J.max.x-G.x)*H,$=(J.min.x-G.x)*H;if(U>=0)W=(J.min.y-G.y)*U,Y=(J.max.y-G.y)*U;else W=(J.max.y-G.y)*U,Y=(J.min.y-G.y)*U;if(Q>Y||W>$)return null;if(W>Q||isNaN(Q))Q=W;if(Y<$||isNaN($))$=Y;if(q>=0)X=(J.min.z-G.z)*q,K=(J.max.z-G.z)*q;else X=(J.max.z-G.z)*q,K=(J.min.z-G.z)*q;if(Q>K||X>$)return null;if(X>Q||Q!==Q)Q=X;if(K<$||$!==$)$=K;if($<0)return null;return this.at(Q>=0?Q:$,Z)}intersectsBox(J){return this.intersectBox(J,n5)!==null}intersectTriangle(J,Z,Q,$,W){ZZ.subVectors(Z,J),b7.subVectors(Q,J),QZ.crossVectors(ZZ,b7);let Y=this.direction.dot(QZ),X;if(Y>0){if($)return null;X=1}else if(Y<0)X=-1,Y=-Y;else return null;K6.subVectors(this.origin,J);let K=X*this.direction.dot(b7.crossVectors(K6,b7));if(K<0)return null;let H=X*this.direction.dot(ZZ.cross(K6));if(H<0)return null;if(K+H>Y)return null;let U=-X*K6.dot(QZ);if(U<0)return null;return this.at(U/Y,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class D8{constructor(J,Z,Q,$,W,Y,X,K,H,U,q,G,V,D,O,R){if(D8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Z,Q,$,W,Y,X,K,H,U,q,G,V,D,O,R)}set(J,Z,Q,$,W,Y,X,K,H,U,q,G,V,D,O,R){let N=this.elements;return N[0]=J,N[4]=Z,N[8]=Q,N[12]=$,N[1]=W,N[5]=Y,N[9]=X,N[13]=K,N[2]=H,N[6]=U,N[10]=q,N[14]=G,N[3]=V,N[7]=D,N[11]=O,N[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new D8().fromArray(this.elements)}copy(J){let Z=this.elements,Q=J.elements;return Z[0]=Q[0],Z[1]=Q[1],Z[2]=Q[2],Z[3]=Q[3],Z[4]=Q[4],Z[5]=Q[5],Z[6]=Q[6],Z[7]=Q[7],Z[8]=Q[8],Z[9]=Q[9],Z[10]=Q[10],Z[11]=Q[11],Z[12]=Q[12],Z[13]=Q[13],Z[14]=Q[14],Z[15]=Q[15],this}copyPosition(J){let Z=this.elements,Q=J.elements;return Z[12]=Q[12],Z[13]=Q[13],Z[14]=Q[14],this}setFromMatrix3(J){let Z=J.elements;return this.set(Z[0],Z[3],Z[6],0,Z[1],Z[4],Z[7],0,Z[2],Z[5],Z[8],0,0,0,0,1),this}extractBasis(J,Z,Q){return J.setFromMatrixColumn(this,0),Z.setFromMatrixColumn(this,1),Q.setFromMatrixColumn(this,2),this}makeBasis(J,Z,Q){return this.set(J.x,Z.x,Q.x,0,J.y,Z.y,Q.y,0,J.z,Z.z,Q.z,0,0,0,0,1),this}extractRotation(J){let Z=this.elements,Q=J.elements,$=1/W9.setFromMatrixColumn(J,0).length(),W=1/W9.setFromMatrixColumn(J,1).length(),Y=1/W9.setFromMatrixColumn(J,2).length();return Z[0]=Q[0]*$,Z[1]=Q[1]*$,Z[2]=Q[2]*$,Z[3]=0,Z[4]=Q[4]*W,Z[5]=Q[5]*W,Z[6]=Q[6]*W,Z[7]=0,Z[8]=Q[8]*Y,Z[9]=Q[9]*Y,Z[10]=Q[10]*Y,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromEuler(J){let Z=this.elements,Q=J.x,$=J.y,W=J.z,Y=Math.cos(Q),X=Math.sin(Q),K=Math.cos($),H=Math.sin($),U=Math.cos(W),q=Math.sin(W);if(J.order==="XYZ"){let G=Y*U,V=Y*q,D=X*U,O=X*q;Z[0]=K*U,Z[4]=-K*q,Z[8]=H,Z[1]=V+D*H,Z[5]=G-O*H,Z[9]=-X*K,Z[2]=O-G*H,Z[6]=D+V*H,Z[10]=Y*K}else if(J.order==="YXZ"){let G=K*U,V=K*q,D=H*U,O=H*q;Z[0]=G+O*X,Z[4]=D*X-V,Z[8]=Y*H,Z[1]=Y*q,Z[5]=Y*U,Z[9]=-X,Z[2]=V*X-D,Z[6]=O+G*X,Z[10]=Y*K}else if(J.order==="ZXY"){let G=K*U,V=K*q,D=H*U,O=H*q;Z[0]=G-O*X,Z[4]=-Y*q,Z[8]=D+V*X,Z[1]=V+D*X,Z[5]=Y*U,Z[9]=O-G*X,Z[2]=-Y*H,Z[6]=X,Z[10]=Y*K}else if(J.order==="ZYX"){let G=Y*U,V=Y*q,D=X*U,O=X*q;Z[0]=K*U,Z[4]=D*H-V,Z[8]=G*H+O,Z[1]=K*q,Z[5]=O*H+G,Z[9]=V*H-D,Z[2]=-H,Z[6]=X*K,Z[10]=Y*K}else if(J.order==="YZX"){let G=Y*K,V=Y*H,D=X*K,O=X*H;Z[0]=K*U,Z[4]=O-G*q,Z[8]=D*q+V,Z[1]=q,Z[5]=Y*U,Z[9]=-X*U,Z[2]=-H*U,Z[6]=V*q+D,Z[10]=G-O*q}else if(J.order==="XZY"){let G=Y*K,V=Y*H,D=X*K,O=X*H;Z[0]=K*U,Z[4]=-q,Z[8]=H*U,Z[1]=G*q+O,Z[5]=Y*U,Z[9]=V*q-D,Z[2]=D*q-V,Z[6]=X*U,Z[10]=O*q+G}return Z[3]=0,Z[7]=0,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromQuaternion(J){return this.compose(c4,J,d4)}lookAt(J,Z,Q){let $=this.elements;if(V5.subVectors(J,Z),V5.lengthSq()===0)V5.z=1;if(V5.normalize(),q6.crossVectors(Q,V5),q6.lengthSq()===0){if(Math.abs(Q.z)===1)V5.x+=0.0001;else V5.z+=0.0001;V5.normalize(),q6.crossVectors(Q,V5)}return q6.normalize(),p7.crossVectors(V5,q6),$[0]=q6.x,$[4]=p7.x,$[8]=V5.x,$[1]=q6.y,$[5]=p7.y,$[9]=V5.y,$[2]=q6.z,$[6]=p7.z,$[10]=V5.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let Q=J.elements,$=Z.elements,W=this.elements,Y=Q[0],X=Q[4],K=Q[8],H=Q[12],U=Q[1],q=Q[5],G=Q[9],V=Q[13],D=Q[2],O=Q[6],R=Q[10],N=Q[14],F=Q[3],C=Q[7],E=Q[11],B=Q[15],T=$[0],_=$[4],P=$[8],v=$[12],M=$[1],z=$[5],w=$[9],h=$[13],b=$[2],c=$[6],n=$[10],t=$[14],U0=$[3],o=$[7],X0=$[11],_0=$[15];return W[0]=Y*T+X*M+K*b+H*U0,W[4]=Y*_+X*z+K*c+H*o,W[8]=Y*P+X*w+K*n+H*X0,W[12]=Y*v+X*h+K*t+H*_0,W[1]=U*T+q*M+G*b+V*U0,W[5]=U*_+q*z+G*c+V*o,W[9]=U*P+q*w+G*n+V*X0,W[13]=U*v+q*h+G*t+V*_0,W[2]=D*T+O*M+R*b+N*U0,W[6]=D*_+O*z+R*c+N*o,W[10]=D*P+O*w+R*n+N*X0,W[14]=D*v+O*h+R*t+N*_0,W[3]=F*T+C*M+E*b+B*U0,W[7]=F*_+C*z+E*c+B*o,W[11]=F*P+C*w+E*n+B*X0,W[15]=F*v+C*h+E*t+B*_0,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[4]*=J,Z[8]*=J,Z[12]*=J,Z[1]*=J,Z[5]*=J,Z[9]*=J,Z[13]*=J,Z[2]*=J,Z[6]*=J,Z[10]*=J,Z[14]*=J,Z[3]*=J,Z[7]*=J,Z[11]*=J,Z[15]*=J,this}determinant(){let J=this.elements,Z=J[0],Q=J[4],$=J[8],W=J[12],Y=J[1],X=J[5],K=J[9],H=J[13],U=J[2],q=J[6],G=J[10],V=J[14],D=J[3],O=J[7],R=J[11],N=J[15];return D*(+W*K*q-$*H*q-W*X*G+Q*H*G+$*X*V-Q*K*V)+O*(+Z*K*V-Z*H*G+W*Y*G-$*Y*V+$*H*U-W*K*U)+R*(+Z*H*q-Z*X*V-W*Y*q+Q*Y*V+W*X*U-Q*H*U)+N*(-$*X*U-Z*K*q+Z*X*G+$*Y*q-Q*Y*G+Q*K*U)}transpose(){let J=this.elements,Z;return Z=J[1],J[1]=J[4],J[4]=Z,Z=J[2],J[2]=J[8],J[8]=Z,Z=J[6],J[6]=J[9],J[9]=Z,Z=J[3],J[3]=J[12],J[12]=Z,Z=J[7],J[7]=J[13],J[13]=Z,Z=J[11],J[11]=J[14],J[14]=Z,this}setPosition(J,Z,Q){let $=this.elements;if(J.isVector3)$[12]=J.x,$[13]=J.y,$[14]=J.z;else $[12]=J,$[13]=Z,$[14]=Q;return this}invert(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],X=J[5],K=J[6],H=J[7],U=J[8],q=J[9],G=J[10],V=J[11],D=J[12],O=J[13],R=J[14],N=J[15],F=q*R*H-O*G*H+O*K*V-X*R*V-q*K*N+X*G*N,C=D*G*H-U*R*H-D*K*V+Y*R*V+U*K*N-Y*G*N,E=U*O*H-D*q*H+D*X*V-Y*O*V-U*X*N+Y*q*N,B=D*q*K-U*O*K-D*X*G+Y*O*G+U*X*R-Y*q*R,T=Z*F+Q*C+$*E+W*B;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/T;return J[0]=F*_,J[1]=(O*G*W-q*R*W-O*$*V+Q*R*V+q*$*N-Q*G*N)*_,J[2]=(X*R*W-O*K*W+O*$*H-Q*R*H-X*$*N+Q*K*N)*_,J[3]=(q*K*W-X*G*W-q*$*H+Q*G*H+X*$*V-Q*K*V)*_,J[4]=C*_,J[5]=(U*R*W-D*G*W+D*$*V-Z*R*V-U*$*N+Z*G*N)*_,J[6]=(D*K*W-Y*R*W-D*$*H+Z*R*H+Y*$*N-Z*K*N)*_,J[7]=(Y*G*W-U*K*W+U*$*H-Z*G*H-Y*$*V+Z*K*V)*_,J[8]=E*_,J[9]=(D*q*W-U*O*W-D*Q*V+Z*O*V+U*Q*N-Z*q*N)*_,J[10]=(Y*O*W-D*X*W+D*Q*H-Z*O*H-Y*Q*N+Z*X*N)*_,J[11]=(U*X*W-Y*q*W-U*Q*H+Z*q*H+Y*Q*V-Z*X*V)*_,J[12]=B*_,J[13]=(U*O*$-D*q*$+D*Q*G-Z*O*G-U*Q*R+Z*q*R)*_,J[14]=(D*X*$-Y*O*$-D*Q*K+Z*O*K+Y*Q*R-Z*X*R)*_,J[15]=(Y*q*$-U*X*$+U*Q*K-Z*q*K-Y*Q*G+Z*X*G)*_,this}scale(J){let Z=this.elements,Q=J.x,$=J.y,W=J.z;return Z[0]*=Q,Z[4]*=$,Z[8]*=W,Z[1]*=Q,Z[5]*=$,Z[9]*=W,Z[2]*=Q,Z[6]*=$,Z[10]*=W,Z[3]*=Q,Z[7]*=$,Z[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Z=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Q=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],$=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Z,Q,$))}makeTranslation(J,Z,Q){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Z,0,0,1,Q,0,0,0,1);return this}makeRotationX(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(1,0,0,0,0,Z,-Q,0,0,Q,Z,0,0,0,0,1),this}makeRotationY(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,0,Q,0,0,1,0,0,-Q,0,Z,0,0,0,0,1),this}makeRotationZ(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,-Q,0,0,Q,Z,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Z){let Q=Math.cos(Z),$=Math.sin(Z),W=1-Q,Y=J.x,X=J.y,K=J.z,H=W*Y,U=W*X;return this.set(H*Y+Q,H*X-$*K,H*K+$*X,0,H*X+$*K,U*X+Q,U*K-$*Y,0,H*K-$*X,U*K+$*Y,W*K*K+Q,0,0,0,0,1),this}makeScale(J,Z,Q){return this.set(J,0,0,0,0,Z,0,0,0,0,Q,0,0,0,0,1),this}makeShear(J,Z,Q,$,W,Y){return this.set(1,Q,W,0,J,1,Y,0,Z,$,1,0,0,0,0,1),this}compose(J,Z,Q){let $=this.elements,W=Z._x,Y=Z._y,X=Z._z,K=Z._w,H=W+W,U=Y+Y,q=X+X,G=W*H,V=W*U,D=W*q,O=Y*U,R=Y*q,N=X*q,F=K*H,C=K*U,E=K*q,B=Q.x,T=Q.y,_=Q.z;return $[0]=(1-(O+N))*B,$[1]=(V+E)*B,$[2]=(D-C)*B,$[3]=0,$[4]=(V-E)*T,$[5]=(1-(G+N))*T,$[6]=(R+F)*T,$[7]=0,$[8]=(D+C)*_,$[9]=(R-F)*_,$[10]=(1-(G+O))*_,$[11]=0,$[12]=J.x,$[13]=J.y,$[14]=J.z,$[15]=1,this}decompose(J,Z,Q){let $=this.elements,W=W9.set($[0],$[1],$[2]).length(),Y=W9.set($[4],$[5],$[6]).length(),X=W9.set($[8],$[9],$[10]).length();if(this.determinant()<0)W=-W;J.x=$[12],J.y=$[13],J.z=$[14],w5.copy(this);let H=1/W,U=1/Y,q=1/X;return w5.elements[0]*=H,w5.elements[1]*=H,w5.elements[2]*=H,w5.elements[4]*=U,w5.elements[5]*=U,w5.elements[6]*=U,w5.elements[8]*=q,w5.elements[9]*=q,w5.elements[10]*=q,Z.setFromRotationMatrix(w5),Q.x=W,Q.y=Y,Q.z=X,this}makePerspective(J,Z,Q,$,W,Y,X=2000){let K=this.elements,H=2*W/(Z-J),U=2*W/(Q-$),q=(Z+J)/(Z-J),G=(Q+$)/(Q-$),V,D;if(X===2000)V=-(Y+W)/(Y-W),D=-2*Y*W/(Y-W);else if(X===2001)V=-Y/(Y-W),D=-Y*W/(Y-W);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+X);return K[0]=H,K[4]=0,K[8]=q,K[12]=0,K[1]=0,K[5]=U,K[9]=G,K[13]=0,K[2]=0,K[6]=0,K[10]=V,K[14]=D,K[3]=0,K[7]=0,K[11]=-1,K[15]=0,this}makeOrthographic(J,Z,Q,$,W,Y,X=2000){let K=this.elements,H=1/(Z-J),U=1/(Q-$),q=1/(Y-W),G=(Z+J)*H,V=(Q+$)*U,D,O;if(X===2000)D=(Y+W)*q,O=-2*q;else if(X===2001)D=W*q,O=-1*q;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+X);return K[0]=2*H,K[4]=0,K[8]=0,K[12]=-G,K[1]=0,K[5]=2*U,K[9]=0,K[13]=-V,K[2]=0,K[6]=0,K[10]=O,K[14]=-D,K[3]=0,K[7]=0,K[11]=0,K[15]=1,this}equals(J){let Z=this.elements,Q=J.elements;for(let $=0;$<16;$++)if(Z[$]!==Q[$])return!1;return!0}fromArray(J,Z=0){for(let Q=0;Q<16;Q++)this.elements[Q]=J[Q+Z];return this}toArray(J=[],Z=0){let Q=this.elements;return J[Z]=Q[0],J[Z+1]=Q[1],J[Z+2]=Q[2],J[Z+3]=Q[3],J[Z+4]=Q[4],J[Z+5]=Q[5],J[Z+6]=Q[6],J[Z+7]=Q[7],J[Z+8]=Q[8],J[Z+9]=Q[9],J[Z+10]=Q[10],J[Z+11]=Q[11],J[Z+12]=Q[12],J[Z+13]=Q[13],J[Z+14]=Q[14],J[Z+15]=Q[15],J}}var W9=new I,w5=new D8,c4=new I(0,0,0),d4=new I(1,1,1),q6=new I,p7=new I,V5=new I,hQ=new D8,bQ=new r5;class g5{constructor(J=0,Z=0,Q=0,$=g5.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Z,this._z=Q,this._order=$}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Z,Q,$=this._order){return this._x=J,this._y=Z,this._z=Q,this._order=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Z=this._order,Q=!0){let $=J.elements,W=$[0],Y=$[4],X=$[8],K=$[1],H=$[5],U=$[9],q=$[2],G=$[6],V=$[10];switch(Z){case"XYZ":if(this._y=Math.asin(n8(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-U,V),this._z=Math.atan2(-Y,W);else this._x=Math.atan2(G,H),this._z=0;break;case"YXZ":if(this._x=Math.asin(-n8(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(X,V),this._z=Math.atan2(K,H);else this._y=Math.atan2(-q,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(n8(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(-q,V),this._z=Math.atan2(-Y,H);else this._y=0,this._z=Math.atan2(K,W);break;case"ZYX":if(this._y=Math.asin(-n8(q,-1,1)),Math.abs(q)<0.9999999)this._x=Math.atan2(G,V),this._z=Math.atan2(K,W);else this._x=0,this._z=Math.atan2(-Y,H);break;case"YZX":if(this._z=Math.asin(n8(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(-U,H),this._y=Math.atan2(-q,W);else this._x=0,this._y=Math.atan2(X,V);break;case"XZY":if(this._z=Math.asin(-n8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(G,H),this._y=Math.atan2(X,W);else this._x=Math.atan2(-U,V),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Z)}if(this._order=Z,Q===!0)this._onChangeCallback();return this}setFromQuaternion(J,Z,Q){return hQ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(hQ,Z,Q)}setFromVector3(J,Z=this._order){return this.set(J.x,J.y,J.z,Z)}reorder(J){return bQ.setFromEuler(this),this.setFromQuaternion(bQ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}g5.DEFAULT_ORDER="XYZ";class CJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var n4=0,pQ=new I,Y9=new r5,s5=new D8,g7=new I,p9=new I,s4=new I,i4=new r5,gQ=new I(1,0,0),uQ=new I(0,1,0),mQ=new I(0,0,1),lQ={type:"added"},o4={type:"removed"},X9={type:"childadded",child:null},$Z={type:"childremoved",child:null};class k8 extends g6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:n4++}),this.uuid=p5(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=k8.DEFAULT_UP.clone();let J=new I,Z=new g5,Q=new r5,$=new I(1,1,1);function W(){Q.setFromEuler(Z,!1)}function Y(){Z.setFromQuaternion(Q,void 0,!1)}Z._onChange(W),Q._onChange(Y),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Z},quaternion:{configurable:!0,enumerable:!0,value:Q},scale:{configurable:!0,enumerable:!0,value:$},modelViewMatrix:{value:new D8},normalMatrix:{value:new $8}}),this.matrix=new D8,this.matrixWorld=new D8,this.matrixAutoUpdate=k8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=k8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new CJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Z){this.quaternion.setFromAxisAngle(J,Z)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Z){return Y9.setFromAxisAngle(J,Z),this.quaternion.multiply(Y9),this}rotateOnWorldAxis(J,Z){return Y9.setFromAxisAngle(J,Z),this.quaternion.premultiply(Y9),this}rotateX(J){return this.rotateOnAxis(gQ,J)}rotateY(J){return this.rotateOnAxis(uQ,J)}rotateZ(J){return this.rotateOnAxis(mQ,J)}translateOnAxis(J,Z){return pQ.copy(J).applyQuaternion(this.quaternion),this.position.add(pQ.multiplyScalar(Z)),this}translateX(J){return this.translateOnAxis(gQ,J)}translateY(J){return this.translateOnAxis(uQ,J)}translateZ(J){return this.translateOnAxis(mQ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(s5.copy(this.matrixWorld).invert())}lookAt(J,Z,Q){if(J.isVector3)g7.copy(J);else g7.set(J,Z,Q);let $=this.parent;if(this.updateWorldMatrix(!0,!1),p9.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)s5.lookAt(p9,g7,this.up);else s5.lookAt(g7,p9,this.up);if(this.quaternion.setFromRotationMatrix(s5),$)s5.extractRotation($.matrixWorld),Y9.setFromRotationMatrix(s5),this.quaternion.premultiply(Y9.invert())}add(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.add(arguments[Z]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(lQ),X9.child=J,this.dispatchEvent(X9),X9.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.remove(arguments[Q]);return this}let Z=this.children.indexOf(J);if(Z!==-1)J.parent=null,this.children.splice(Z,1),J.dispatchEvent(o4),$Z.child=J,this.dispatchEvent($Z),$Z.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),s5.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),s5.multiply(J.parent.matrixWorld);return J.applyMatrix4(s5),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(lQ),X9.child=J,this.dispatchEvent(X9),X9.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Z){if(this[J]===Z)return this;for(let Q=0,$=this.children.length;Q<$;Q++){let Y=this.children[Q].getObjectByProperty(J,Z);if(Y!==void 0)return Y}return}getObjectsByProperty(J,Z,Q=[]){if(this[J]===Z)Q.push(this);let $=this.children;for(let W=0,Y=$.length;W<Y;W++)$[W].getObjectsByProperty(J,Z,Q);return Q}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(p9,J,s4),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(p9,i4,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Z=this.matrixWorld.elements;return J.set(Z[8],Z[9],Z[10]).normalize()}raycast(){}traverse(J){J(this);let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].traverseVisible(J)}traverseAncestors(J){let Z=this.parent;if(Z!==null)J(Z),Z.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].updateMatrixWorld(J)}updateWorldMatrix(J,Z){let Q=this.parent;if(J===!0&&Q!==null)Q.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Z===!0){let $=this.children;for(let W=0,Y=$.length;W<Y;W++)$[W].updateWorldMatrix(!1,!0)}}toJSON(J){let Z=J===void 0||typeof J==="string",Q={};if(Z)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Q.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let $={};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.castShadow===!0)$.castShadow=!0;if(this.receiveShadow===!0)$.receiveShadow=!0;if(this.visible===!1)$.visible=!1;if(this.frustumCulled===!1)$.frustumCulled=!1;if(this.renderOrder!==0)$.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)$.userData=this.userData;if($.layers=this.layers.mask,$.matrix=this.matrix.toArray(),$.up=this.up.toArray(),this.matrixAutoUpdate===!1)$.matrixAutoUpdate=!1;if(this.isInstancedMesh){if($.type="InstancedMesh",$.count=this.count,$.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)$.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if($.type="BatchedMesh",$.perObjectFrustumCulled=this.perObjectFrustumCulled,$.sortObjects=this.sortObjects,$.drawRanges=this._drawRanges,$.reservedRanges=this._reservedRanges,$.visibility=this._visibility,$.active=this._active,$.bounds=this._bounds.map((X)=>({boxInitialized:X.boxInitialized,boxMin:X.box.min.toArray(),boxMax:X.box.max.toArray(),sphereInitialized:X.sphereInitialized,sphereRadius:X.sphere.radius,sphereCenter:X.sphere.center.toArray()})),$.maxInstanceCount=this._maxInstanceCount,$.maxVertexCount=this._maxVertexCount,$.maxIndexCount=this._maxIndexCount,$.geometryInitialized=this._geometryInitialized,$.geometryCount=this._geometryCount,$.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)$.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)$.boundingSphere={center:$.boundingSphere.center.toArray(),radius:$.boundingSphere.radius};if(this.boundingBox!==null)$.boundingBox={min:$.boundingBox.min.toArray(),max:$.boundingBox.max.toArray()}}function W(X,K){if(X[K.uuid]===void 0)X[K.uuid]=K.toJSON(J);return K.uuid}if(this.isScene){if(this.background){if(this.background.isColor)$.background=this.background.toJSON();else if(this.background.isTexture)$.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)$.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){$.geometry=W(J.geometries,this.geometry);let X=this.geometry.parameters;if(X!==void 0&&X.shapes!==void 0){let K=X.shapes;if(Array.isArray(K))for(let H=0,U=K.length;H<U;H++){let q=K[H];W(J.shapes,q)}else W(J.shapes,K)}}if(this.isSkinnedMesh){if($.bindMode=this.bindMode,$.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),$.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let X=[];for(let K=0,H=this.material.length;K<H;K++)X.push(W(J.materials,this.material[K]));$.material=X}else $.material=W(J.materials,this.material);if(this.children.length>0){$.children=[];for(let X=0;X<this.children.length;X++)$.children.push(this.children[X].toJSON(J).object)}if(this.animations.length>0){$.animations=[];for(let X=0;X<this.animations.length;X++){let K=this.animations[X];$.animations.push(W(J.animations,K))}}if(Z){let X=Y(J.geometries),K=Y(J.materials),H=Y(J.textures),U=Y(J.images),q=Y(J.shapes),G=Y(J.skeletons),V=Y(J.animations),D=Y(J.nodes);if(X.length>0)Q.geometries=X;if(K.length>0)Q.materials=K;if(H.length>0)Q.textures=H;if(U.length>0)Q.images=U;if(q.length>0)Q.shapes=q;if(G.length>0)Q.skeletons=G;if(V.length>0)Q.animations=V;if(D.length>0)Q.nodes=D}return Q.object=$,Q;function Y(X){let K=[];for(let H in X){let U=X[H];delete U.metadata,K.push(U)}return K}}clone(J){return new this.constructor().copy(this,J)}copy(J,Z=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Z===!0)for(let Q=0;Q<J.children.length;Q++){let $=J.children[Q];this.add($.clone())}return this}}k8.DEFAULT_UP=new I(0,1,0);k8.DEFAULT_MATRIX_AUTO_UPDATE=!0;k8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var T5=new I,i5=new I,WZ=new I,o5=new I,K9=new I,q9=new I,cQ=new I,YZ=new I,XZ=new I,KZ=new I,qZ=new z8,HZ=new z8,UZ=new z8;class B5{constructor(J=new I,Z=new I,Q=new I){this.a=J,this.b=Z,this.c=Q}static getNormal(J,Z,Q,$){$.subVectors(Q,Z),T5.subVectors(J,Z),$.cross(T5);let W=$.lengthSq();if(W>0)return $.multiplyScalar(1/Math.sqrt(W));return $.set(0,0,0)}static getBarycoord(J,Z,Q,$,W){T5.subVectors($,Z),i5.subVectors(Q,Z),WZ.subVectors(J,Z);let Y=T5.dot(T5),X=T5.dot(i5),K=T5.dot(WZ),H=i5.dot(i5),U=i5.dot(WZ),q=Y*H-X*X;if(q===0)return W.set(0,0,0),null;let G=1/q,V=(H*K-X*U)*G,D=(Y*U-X*K)*G;return W.set(1-V-D,D,V)}static containsPoint(J,Z,Q,$){if(this.getBarycoord(J,Z,Q,$,o5)===null)return!1;return o5.x>=0&&o5.y>=0&&o5.x+o5.y<=1}static getInterpolation(J,Z,Q,$,W,Y,X,K){if(this.getBarycoord(J,Z,Q,$,o5)===null){if(K.x=0,K.y=0,"z"in K)K.z=0;if("w"in K)K.w=0;return null}return K.setScalar(0),K.addScaledVector(W,o5.x),K.addScaledVector(Y,o5.y),K.addScaledVector(X,o5.z),K}static getInterpolatedAttribute(J,Z,Q,$,W,Y){return qZ.setScalar(0),HZ.setScalar(0),UZ.setScalar(0),qZ.fromBufferAttribute(J,Z),HZ.fromBufferAttribute(J,Q),UZ.fromBufferAttribute(J,$),Y.setScalar(0),Y.addScaledVector(qZ,W.x),Y.addScaledVector(HZ,W.y),Y.addScaledVector(UZ,W.z),Y}static isFrontFacing(J,Z,Q,$){return T5.subVectors(Q,Z),i5.subVectors(J,Z),T5.cross(i5).dot($)<0?!0:!1}set(J,Z,Q){return this.a.copy(J),this.b.copy(Z),this.c.copy(Q),this}setFromPointsAndIndices(J,Z,Q,$){return this.a.copy(J[Z]),this.b.copy(J[Q]),this.c.copy(J[$]),this}setFromAttributeAndIndices(J,Z,Q,$){return this.a.fromBufferAttribute(J,Z),this.b.fromBufferAttribute(J,Q),this.c.fromBufferAttribute(J,$),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return T5.subVectors(this.c,this.b),i5.subVectors(this.a,this.b),T5.cross(i5).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return B5.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Z){return B5.getBarycoord(J,this.a,this.b,this.c,Z)}getInterpolation(J,Z,Q,$,W){return B5.getInterpolation(J,this.a,this.b,this.c,Z,Q,$,W)}containsPoint(J){return B5.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return B5.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Z){let Q=this.a,$=this.b,W=this.c,Y,X;K9.subVectors($,Q),q9.subVectors(W,Q),YZ.subVectors(J,Q);let K=K9.dot(YZ),H=q9.dot(YZ);if(K<=0&&H<=0)return Z.copy(Q);XZ.subVectors(J,$);let U=K9.dot(XZ),q=q9.dot(XZ);if(U>=0&&q<=U)return Z.copy($);let G=K*q-U*H;if(G<=0&&K>=0&&U<=0)return Y=K/(K-U),Z.copy(Q).addScaledVector(K9,Y);KZ.subVectors(J,W);let V=K9.dot(KZ),D=q9.dot(KZ);if(D>=0&&V<=D)return Z.copy(W);let O=V*H-K*D;if(O<=0&&H>=0&&D<=0)return X=H/(H-D),Z.copy(Q).addScaledVector(q9,X);let R=U*D-V*q;if(R<=0&&q-U>=0&&V-D>=0)return cQ.subVectors(W,$),X=(q-U)/(q-U+(V-D)),Z.copy($).addScaledVector(cQ,X);let N=1/(R+O+G);return Y=O*N,X=G*N,Z.copy(Q).addScaledVector(K9,Y).addScaledVector(q9,X)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var t$={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},H6={h:0,s:0,l:0},u7={h:0,s:0,l:0};function VZ(J,Z,Q){if(Q<0)Q+=1;if(Q>1)Q-=1;if(Q<0.16666666666666666)return J+(Z-J)*6*Q;if(Q<0.5)return Z;if(Q<0.6666666666666666)return J+(Z-J)*6*(0.6666666666666666-Q);return J}class K0{constructor(J,Z,Q){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Z,Q)}set(J,Z,Q){if(Z===void 0&&Q===void 0){let $=J;if($&&$.isColor)this.copy($);else if(typeof $==="number")this.setHex($);else if(typeof $==="string")this.setStyle($)}else this.setRGB(J,Z,Q);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Z="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,G8.toWorkingColorSpace(this,Z),this}setRGB(J,Z,Q,$=G8.workingColorSpace){return this.r=J,this.g=Z,this.b=Q,G8.toWorkingColorSpace(this,$),this}setHSL(J,Z,Q,$=G8.workingColorSpace){if(J=xZ(J,1),Z=n8(Z,0,1),Q=n8(Q,0,1),Z===0)this.r=this.g=this.b=Q;else{let W=Q<=0.5?Q*(1+Z):Q+Z-Q*Z,Y=2*Q-W;this.r=VZ(Y,W,J+0.3333333333333333),this.g=VZ(Y,W,J),this.b=VZ(Y,W,J-0.3333333333333333)}return G8.toWorkingColorSpace(this,$),this}setStyle(J,Z="srgb"){function Q(W){if(W===void 0)return;if(parseFloat(W)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let $;if($=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,Y=$[1],X=$[2];switch(Y){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return Q(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Z);if(W=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return Q(W[4]),this.setRGB(Math.min(100,parseInt(W[1],10))/100,Math.min(100,parseInt(W[2],10))/100,Math.min(100,parseInt(W[3],10))/100,Z);break;case"hsl":case"hsla":if(W=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return Q(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Z);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if($=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=$[1],Y=W.length;if(Y===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Z);else if(Y===6)return this.setHex(parseInt(W,16),Z);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Z);return this}setColorName(J,Z="srgb"){let Q=t$[J.toLowerCase()];if(Q!==void 0)this.setHex(Q,Z);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=a5(J.r),this.g=a5(J.g),this.b=a5(J.b),this}copyLinearToSRGB(J){return this.r=z9(J.r),this.g=z9(J.g),this.b=z9(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return G8.fromWorkingColorSpace(t8.copy(this),J),Math.round(n8(t8.r*255,0,255))*65536+Math.round(n8(t8.g*255,0,255))*256+Math.round(n8(t8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Z=G8.workingColorSpace){G8.fromWorkingColorSpace(t8.copy(this),Z);let{r:Q,g:$,b:W}=t8,Y=Math.max(Q,$,W),X=Math.min(Q,$,W),K,H,U=(X+Y)/2;if(X===Y)K=0,H=0;else{let q=Y-X;switch(H=U<=0.5?q/(Y+X):q/(2-Y-X),Y){case Q:K=($-W)/q+($<W?6:0);break;case $:K=(W-Q)/q+2;break;case W:K=(Q-$)/q+4;break}K/=6}return J.h=K,J.s=H,J.l=U,J}getRGB(J,Z=G8.workingColorSpace){return G8.fromWorkingColorSpace(t8.copy(this),Z),J.r=t8.r,J.g=t8.g,J.b=t8.b,J}getStyle(J="srgb"){G8.fromWorkingColorSpace(t8.copy(this),J);let{r:Z,g:Q,b:$}=t8;if(J!=="srgb")return`color(${J} ${Z.toFixed(3)} ${Q.toFixed(3)} ${$.toFixed(3)})`;return`rgb(${Math.round(Z*255)},${Math.round(Q*255)},${Math.round($*255)})`}offsetHSL(J,Z,Q){return this.getHSL(H6),this.setHSL(H6.h+J,H6.s+Z,H6.l+Q)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Z){return this.r=J.r+Z.r,this.g=J.g+Z.g,this.b=J.b+Z.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Z){return this.r+=(J.r-this.r)*Z,this.g+=(J.g-this.g)*Z,this.b+=(J.b-this.b)*Z,this}lerpColors(J,Z,Q){return this.r=J.r+(Z.r-J.r)*Q,this.g=J.g+(Z.g-J.g)*Q,this.b=J.b+(Z.b-J.b)*Q,this}lerpHSL(J,Z){this.getHSL(H6),J.getHSL(u7);let Q=r9(H6.h,u7.h,Z),$=r9(H6.s,u7.s,Z),W=r9(H6.l,u7.l,Z);return this.setHSL(Q,$,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Z=this.r,Q=this.g,$=this.b,W=J.elements;return this.r=W[0]*Z+W[3]*Q+W[6]*$,this.g=W[1]*Z+W[4]*Q+W[7]*$,this.b=W[2]*Z+W[5]*Q+W[8]*$,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Z=0){return this.r=J[Z],this.g=J[Z+1],this.b=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.r,J[Z+1]=this.g,J[Z+2]=this.b,J}fromBufferAttribute(J,Z){return this.r=J.getX(Z),this.g=J.getY(Z),this.b=J.getZ(Z),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var t8=new K0;K0.NAMES=t$;var a4=0;class t5 extends g6{static get type(){return"Material"}get type(){return this.constructor.type}set type(J){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:a4++}),this.uuid=p5(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Z in J){let Q=J[Z];if(Q===void 0){console.warn(`THREE.Material: parameter '${Z}' has value of undefined.`);continue}let $=this[Z];if($===void 0){console.warn(`THREE.Material: '${Z}' is not a property of THREE.${this.type}.`);continue}if($&&$.isColor)$.set(Q);else if($&&$.isVector3&&(Q&&Q.isVector3))$.copy(Q);else this[Z]=Q}}toJSON(J){let Z=J===void 0||typeof J==="string";if(Z)J={textures:{},images:{}};let Q={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(Q.uuid=this.uuid,Q.type=this.type,this.name!=="")Q.name=this.name;if(this.color&&this.color.isColor)Q.color=this.color.getHex();if(this.roughness!==void 0)Q.roughness=this.roughness;if(this.metalness!==void 0)Q.metalness=this.metalness;if(this.sheen!==void 0)Q.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Q.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Q.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Q.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Q.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Q.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Q.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Q.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Q.shininess=this.shininess;if(this.clearcoat!==void 0)Q.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Q.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Q.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Q.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Q.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Q.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)Q.dispersion=this.dispersion;if(this.iridescence!==void 0)Q.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Q.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Q.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Q.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Q.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Q.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Q.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Q.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Q.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Q.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Q.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Q.lightMap=this.lightMap.toJSON(J).uuid,Q.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Q.aoMap=this.aoMap.toJSON(J).uuid,Q.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Q.bumpMap=this.bumpMap.toJSON(J).uuid,Q.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Q.normalMap=this.normalMap.toJSON(J).uuid,Q.normalMapType=this.normalMapType,Q.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Q.displacementMap=this.displacementMap.toJSON(J).uuid,Q.displacementScale=this.displacementScale,Q.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Q.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Q.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Q.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Q.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Q.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Q.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Q.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Q.combine=this.combine}if(this.envMapRotation!==void 0)Q.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Q.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Q.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Q.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Q.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Q.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Q.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Q.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Q.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Q.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Q.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Q.size=this.size;if(this.shadowSide!==null)Q.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Q.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Q.blending=this.blending;if(this.side!==0)Q.side=this.side;if(this.vertexColors===!0)Q.vertexColors=!0;if(this.opacity<1)Q.opacity=this.opacity;if(this.transparent===!0)Q.transparent=!0;if(this.blendSrc!==204)Q.blendSrc=this.blendSrc;if(this.blendDst!==205)Q.blendDst=this.blendDst;if(this.blendEquation!==100)Q.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Q.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Q.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Q.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Q.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Q.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Q.depthFunc=this.depthFunc;if(this.depthTest===!1)Q.depthTest=this.depthTest;if(this.depthWrite===!1)Q.depthWrite=this.depthWrite;if(this.colorWrite===!1)Q.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Q.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Q.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Q.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Q.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Q.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Q.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Q.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Q.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Q.rotation=this.rotation;if(this.polygonOffset===!0)Q.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Q.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Q.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Q.linewidth=this.linewidth;if(this.dashSize!==void 0)Q.dashSize=this.dashSize;if(this.gapSize!==void 0)Q.gapSize=this.gapSize;if(this.scale!==void 0)Q.scale=this.scale;if(this.dithering===!0)Q.dithering=!0;if(this.alphaTest>0)Q.alphaTest=this.alphaTest;if(this.alphaHash===!0)Q.alphaHash=!0;if(this.alphaToCoverage===!0)Q.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Q.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Q.forceSinglePass=!0;if(this.wireframe===!0)Q.wireframe=!0;if(this.wireframeLinewidth>1)Q.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Q.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Q.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Q.flatShading=!0;if(this.visible===!1)Q.visible=!1;if(this.toneMapped===!1)Q.toneMapped=!1;if(this.fog===!1)Q.fog=!1;if(Object.keys(this.userData).length>0)Q.userData=this.userData;function $(W){let Y=[];for(let X in W){let K=W[X];delete K.metadata,Y.push(K)}return Y}if(Z){let W=$(J.textures),Y=$(J.images);if(W.length>0)Q.textures=W;if(Y.length>0)Q.images=Y}return Q}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Z=J.clippingPlanes,Q=null;if(Z!==null){let $=Z.length;Q=Array($);for(let W=0;W!==$;++W)Q[W]=Z[W].clone()}return this.clippingPlanes=Q,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class K8 extends t5{static get type(){return"MeshBasicMaterial"}constructor(J){super();this.isMeshBasicMaterial=!0,this.color=new K0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new g5,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var h8=new I,m7=new $0;class T8{constructor(J,Z,Q=!1){if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Z,this.count=J!==void 0?J.length/Z:0,this.normalized=Q,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Z,Q){J*=this.itemSize,Q*=Z.itemSize;for(let $=0,W=this.itemSize;$<W;$++)this.array[J+$]=Z.array[Q+$];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Z=0,Q=this.count;Z<Q;Z++)m7.fromBufferAttribute(this,Z),m7.applyMatrix3(J),this.setXY(Z,m7.x,m7.y);else if(this.itemSize===3)for(let Z=0,Q=this.count;Z<Q;Z++)h8.fromBufferAttribute(this,Z),h8.applyMatrix3(J),this.setXYZ(Z,h8.x,h8.y,h8.z);return this}applyMatrix4(J){for(let Z=0,Q=this.count;Z<Q;Z++)h8.fromBufferAttribute(this,Z),h8.applyMatrix4(J),this.setXYZ(Z,h8.x,h8.y,h8.z);return this}applyNormalMatrix(J){for(let Z=0,Q=this.count;Z<Q;Z++)h8.fromBufferAttribute(this,Z),h8.applyNormalMatrix(J),this.setXYZ(Z,h8.x,h8.y,h8.z);return this}transformDirection(J){for(let Z=0,Q=this.count;Z<Q;Z++)h8.fromBufferAttribute(this,Z),h8.transformDirection(J),this.setXYZ(Z,h8.x,h8.y,h8.z);return this}set(J,Z=0){return this.array.set(J,Z),this}getComponent(J,Z){let Q=this.array[J*this.itemSize+Z];if(this.normalized)Q=S5(Q,this.array);return Q}setComponent(J,Z,Q){if(this.normalized)Q=O8(Q,this.array);return this.array[J*this.itemSize+Z]=Q,this}getX(J){let Z=this.array[J*this.itemSize];if(this.normalized)Z=S5(Z,this.array);return Z}setX(J,Z){if(this.normalized)Z=O8(Z,this.array);return this.array[J*this.itemSize]=Z,this}getY(J){let Z=this.array[J*this.itemSize+1];if(this.normalized)Z=S5(Z,this.array);return Z}setY(J,Z){if(this.normalized)Z=O8(Z,this.array);return this.array[J*this.itemSize+1]=Z,this}getZ(J){let Z=this.array[J*this.itemSize+2];if(this.normalized)Z=S5(Z,this.array);return Z}setZ(J,Z){if(this.normalized)Z=O8(Z,this.array);return this.array[J*this.itemSize+2]=Z,this}getW(J){let Z=this.array[J*this.itemSize+3];if(this.normalized)Z=S5(Z,this.array);return Z}setW(J,Z){if(this.normalized)Z=O8(Z,this.array);return this.array[J*this.itemSize+3]=Z,this}setXY(J,Z,Q){if(J*=this.itemSize,this.normalized)Z=O8(Z,this.array),Q=O8(Q,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this}setXYZ(J,Z,Q,$){if(J*=this.itemSize,this.normalized)Z=O8(Z,this.array),Q=O8(Q,this.array),$=O8($,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this.array[J+2]=$,this}setXYZW(J,Z,Q,$,W){if(J*=this.itemSize,this.normalized)Z=O8(Z,this.array),Q=O8(Q,this.array),$=O8($,this.array),W=O8(W,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this.array[J+2]=$,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class hZ extends T8{constructor(J,Z,Q){super(new Uint16Array(J),Z,Q)}}class bZ extends T8{constructor(J,Z,Q){super(new Uint32Array(J),Z,Q)}}class r0 extends T8{constructor(J,Z,Q){super(new Float32Array(J),Z,Q)}}var r4=0,z5=new D8,GZ=new k8,H9=new I,G5=new F6,g9=new F6,d8=new I;class E8 extends g6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r4++}),this.uuid=p5(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((i$(J))?bZ:hZ)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Z){return this.attributes[J]=Z,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Z,Q=0){this.groups.push({start:J,count:Z,materialIndex:Q})}clearGroups(){this.groups=[]}setDrawRange(J,Z){this.drawRange.start=J,this.drawRange.count=Z}applyMatrix4(J){let Z=this.attributes.position;if(Z!==void 0)Z.applyMatrix4(J),Z.needsUpdate=!0;let Q=this.attributes.normal;if(Q!==void 0){let W=new $8().getNormalMatrix(J);Q.applyNormalMatrix(W),Q.needsUpdate=!0}let $=this.attributes.tangent;if($!==void 0)$.transformDirection(J),$.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return z5.makeRotationFromQuaternion(J),this.applyMatrix4(z5),this}rotateX(J){return z5.makeRotationX(J),this.applyMatrix4(z5),this}rotateY(J){return z5.makeRotationY(J),this.applyMatrix4(z5),this}rotateZ(J){return z5.makeRotationZ(J),this.applyMatrix4(z5),this}translate(J,Z,Q){return z5.makeTranslation(J,Z,Q),this.applyMatrix4(z5),this}scale(J,Z,Q){return z5.makeScale(J,Z,Q),this.applyMatrix4(z5),this}lookAt(J){return GZ.lookAt(J),GZ.updateMatrix(),this.applyMatrix4(GZ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(H9).negate(),this.translate(H9.x,H9.y,H9.z),this}setFromPoints(J){let Z=this.getAttribute("position");if(Z===void 0){let Q=[];for(let $=0,W=J.length;$<W;$++){let Y=J[$];Q.push(Y.x,Y.y,Y.z||0)}this.setAttribute("position",new r0(Q,3))}else{for(let Q=0,$=Z.count;Q<$;Q++){let W=J[Q];Z.setXYZ(Q,W.x,W.y,W.z||0)}if(J.length>Z.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Z.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new F6;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Z)for(let Q=0,$=Z.length;Q<$;Q++){let W=Z[Q];if(G5.setFromBufferAttribute(W),this.morphTargetsRelative)d8.addVectors(this.boundingBox.min,G5.min),this.boundingBox.expandByPoint(d8),d8.addVectors(this.boundingBox.max,G5.max),this.boundingBox.expandByPoint(d8);else this.boundingBox.expandByPoint(G5.min),this.boundingBox.expandByPoint(G5.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new D6;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(J){let Q=this.boundingSphere.center;if(G5.setFromBufferAttribute(J),Z)for(let W=0,Y=Z.length;W<Y;W++){let X=Z[W];if(g9.setFromBufferAttribute(X),this.morphTargetsRelative)d8.addVectors(G5.min,g9.min),G5.expandByPoint(d8),d8.addVectors(G5.max,g9.max),G5.expandByPoint(d8);else G5.expandByPoint(g9.min),G5.expandByPoint(g9.max)}G5.getCenter(Q);let $=0;for(let W=0,Y=J.count;W<Y;W++)d8.fromBufferAttribute(J,W),$=Math.max($,Q.distanceToSquared(d8));if(Z)for(let W=0,Y=Z.length;W<Y;W++){let X=Z[W],K=this.morphTargetsRelative;for(let H=0,U=X.count;H<U;H++){if(d8.fromBufferAttribute(X,H),K)H9.fromBufferAttribute(J,H),d8.add(H9);$=Math.max($,Q.distanceToSquared(d8))}}if(this.boundingSphere.radius=Math.sqrt($),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Z=this.attributes;if(J===null||Z.position===void 0||Z.normal===void 0||Z.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Q,normal:$,uv:W}=Z;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new T8(new Float32Array(4*Q.count),4));let Y=this.getAttribute("tangent"),X=[],K=[];for(let P=0;P<Q.count;P++)X[P]=new I,K[P]=new I;let H=new I,U=new I,q=new I,G=new $0,V=new $0,D=new $0,O=new I,R=new I;function N(P,v,M){H.fromBufferAttribute(Q,P),U.fromBufferAttribute(Q,v),q.fromBufferAttribute(Q,M),G.fromBufferAttribute(W,P),V.fromBufferAttribute(W,v),D.fromBufferAttribute(W,M),U.sub(H),q.sub(H),V.sub(G),D.sub(G);let z=1/(V.x*D.y-D.x*V.y);if(!isFinite(z))return;O.copy(U).multiplyScalar(D.y).addScaledVector(q,-V.y).multiplyScalar(z),R.copy(q).multiplyScalar(V.x).addScaledVector(U,-D.x).multiplyScalar(z),X[P].add(O),X[v].add(O),X[M].add(O),K[P].add(R),K[v].add(R),K[M].add(R)}let F=this.groups;if(F.length===0)F=[{start:0,count:J.count}];for(let P=0,v=F.length;P<v;++P){let M=F[P],z=M.start,w=M.count;for(let h=z,b=z+w;h<b;h+=3)N(J.getX(h+0),J.getX(h+1),J.getX(h+2))}let C=new I,E=new I,B=new I,T=new I;function _(P){B.fromBufferAttribute($,P),T.copy(B);let v=X[P];C.copy(v),C.sub(B.multiplyScalar(B.dot(v))).normalize(),E.crossVectors(T,v);let z=E.dot(K[P])<0?-1:1;Y.setXYZW(P,C.x,C.y,C.z,z)}for(let P=0,v=F.length;P<v;++P){let M=F[P],z=M.start,w=M.count;for(let h=z,b=z+w;h<b;h+=3)_(J.getX(h+0)),_(J.getX(h+1)),_(J.getX(h+2))}}computeVertexNormals(){let J=this.index,Z=this.getAttribute("position");if(Z!==void 0){let Q=this.getAttribute("normal");if(Q===void 0)Q=new T8(new Float32Array(Z.count*3),3),this.setAttribute("normal",Q);else for(let G=0,V=Q.count;G<V;G++)Q.setXYZ(G,0,0,0);let $=new I,W=new I,Y=new I,X=new I,K=new I,H=new I,U=new I,q=new I;if(J)for(let G=0,V=J.count;G<V;G+=3){let D=J.getX(G+0),O=J.getX(G+1),R=J.getX(G+2);$.fromBufferAttribute(Z,D),W.fromBufferAttribute(Z,O),Y.fromBufferAttribute(Z,R),U.subVectors(Y,W),q.subVectors($,W),U.cross(q),X.fromBufferAttribute(Q,D),K.fromBufferAttribute(Q,O),H.fromBufferAttribute(Q,R),X.add(U),K.add(U),H.add(U),Q.setXYZ(D,X.x,X.y,X.z),Q.setXYZ(O,K.x,K.y,K.z),Q.setXYZ(R,H.x,H.y,H.z)}else for(let G=0,V=Z.count;G<V;G+=3)$.fromBufferAttribute(Z,G+0),W.fromBufferAttribute(Z,G+1),Y.fromBufferAttribute(Z,G+2),U.subVectors(Y,W),q.subVectors($,W),U.cross(q),Q.setXYZ(G+0,U.x,U.y,U.z),Q.setXYZ(G+1,U.x,U.y,U.z),Q.setXYZ(G+2,U.x,U.y,U.z);this.normalizeNormals(),Q.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Z=0,Q=J.count;Z<Q;Z++)d8.fromBufferAttribute(J,Z),d8.normalize(),J.setXYZ(Z,d8.x,d8.y,d8.z)}toNonIndexed(){function J(X,K){let{array:H,itemSize:U,normalized:q}=X,G=new H.constructor(K.length*U),V=0,D=0;for(let O=0,R=K.length;O<R;O++){if(X.isInterleavedBufferAttribute)V=K[O]*X.data.stride+X.offset;else V=K[O]*U;for(let N=0;N<U;N++)G[D++]=H[V++]}return new T8(G,U,q)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Z=new E8,Q=this.index.array,$=this.attributes;for(let X in $){let K=$[X],H=J(K,Q);Z.setAttribute(X,H)}let W=this.morphAttributes;for(let X in W){let K=[],H=W[X];for(let U=0,q=H.length;U<q;U++){let G=H[U],V=J(G,Q);K.push(V)}Z.morphAttributes[X]=K}Z.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;for(let X=0,K=Y.length;X<K;X++){let H=Y[X];Z.addGroup(H.start,H.count,H.materialIndex)}return Z}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let K=this.parameters;for(let H in K)if(K[H]!==void 0)J[H]=K[H];return J}J.data={attributes:{}};let Z=this.index;if(Z!==null)J.data.index={type:Z.array.constructor.name,array:Array.prototype.slice.call(Z.array)};let Q=this.attributes;for(let K in Q){let H=Q[K];J.data.attributes[K]=H.toJSON(J.data)}let $={},W=!1;for(let K in this.morphAttributes){let H=this.morphAttributes[K],U=[];for(let q=0,G=H.length;q<G;q++){let V=H[q];U.push(V.toJSON(J.data))}if(U.length>0)$[K]=U,W=!0}if(W)J.data.morphAttributes=$,J.data.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;if(Y.length>0)J.data.groups=JSON.parse(JSON.stringify(Y));let X=this.boundingSphere;if(X!==null)J.data.boundingSphere={center:X.center.toArray(),radius:X.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Z={};this.name=J.name;let Q=J.index;if(Q!==null)this.setIndex(Q.clone(Z));let $=J.attributes;for(let H in $){let U=$[H];this.setAttribute(H,U.clone(Z))}let W=J.morphAttributes;for(let H in W){let U=[],q=W[H];for(let G=0,V=q.length;G<V;G++)U.push(q[G].clone(Z));this.morphAttributes[H]=U}this.morphTargetsRelative=J.morphTargetsRelative;let Y=J.groups;for(let H=0,U=Y.length;H<U;H++){let q=Y[H];this.addGroup(q.start,q.count,q.materialIndex)}let X=J.boundingBox;if(X!==null)this.boundingBox=X.clone();let K=J.boundingSphere;if(K!==null)this.boundingSphere=K.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var dQ=new D8,j6=new q7,l7=new D6,nQ=new I,c7=new I,d7=new I,n7=new I,FZ=new I,s7=new I,sQ=new I,i7=new I;class s extends k8{constructor(J=new E8,Z=new K8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){if(super.copy(J,Z),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let X=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=W}}}}getVertexPosition(J,Z){let Q=this.geometry,$=Q.attributes.position,W=Q.morphAttributes.position,Y=Q.morphTargetsRelative;Z.fromBufferAttribute($,J);let X=this.morphTargetInfluences;if(W&&X){s7.set(0,0,0);for(let K=0,H=W.length;K<H;K++){let U=X[K],q=W[K];if(U===0)continue;if(FZ.fromBufferAttribute(q,J),Y)s7.addScaledVector(FZ,U);else s7.addScaledVector(FZ.sub(Z),U)}Z.add(s7)}return Z}raycast(J,Z){let Q=this.geometry,$=this.material,W=this.matrixWorld;if($===void 0)return;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(l7.copy(Q.boundingSphere),l7.applyMatrix4(W),j6.copy(J.ray).recast(J.near),l7.containsPoint(j6.origin)===!1){if(j6.intersectSphere(l7,nQ)===null)return;if(j6.origin.distanceToSquared(nQ)>(J.far-J.near)**2)return}if(dQ.copy(W).invert(),j6.copy(J.ray).applyMatrix4(dQ),Q.boundingBox!==null){if(j6.intersectsBox(Q.boundingBox)===!1)return}this._computeIntersections(J,Z,j6)}_computeIntersections(J,Z,Q){let $,W=this.geometry,Y=this.material,X=W.index,K=W.attributes.position,H=W.attributes.uv,U=W.attributes.uv1,q=W.attributes.normal,G=W.groups,V=W.drawRange;if(X!==null)if(Array.isArray(Y))for(let D=0,O=G.length;D<O;D++){let R=G[D],N=Y[R.materialIndex],F=Math.max(R.start,V.start),C=Math.min(X.count,Math.min(R.start+R.count,V.start+V.count));for(let E=F,B=C;E<B;E+=3){let T=X.getX(E),_=X.getX(E+1),P=X.getX(E+2);if($=o7(this,N,J,Q,H,U,q,T,_,P),$)$.faceIndex=Math.floor(E/3),$.face.materialIndex=R.materialIndex,Z.push($)}}else{let D=Math.max(0,V.start),O=Math.min(X.count,V.start+V.count);for(let R=D,N=O;R<N;R+=3){let F=X.getX(R),C=X.getX(R+1),E=X.getX(R+2);if($=o7(this,Y,J,Q,H,U,q,F,C,E),$)$.faceIndex=Math.floor(R/3),Z.push($)}}else if(K!==void 0)if(Array.isArray(Y))for(let D=0,O=G.length;D<O;D++){let R=G[D],N=Y[R.materialIndex],F=Math.max(R.start,V.start),C=Math.min(K.count,Math.min(R.start+R.count,V.start+V.count));for(let E=F,B=C;E<B;E+=3){let T=E,_=E+1,P=E+2;if($=o7(this,N,J,Q,H,U,q,T,_,P),$)$.faceIndex=Math.floor(E/3),$.face.materialIndex=R.materialIndex,Z.push($)}}else{let D=Math.max(0,V.start),O=Math.min(K.count,V.start+V.count);for(let R=D,N=O;R<N;R+=3){let F=R,C=R+1,E=R+2;if($=o7(this,Y,J,Q,H,U,q,F,C,E),$)$.faceIndex=Math.floor(R/3),Z.push($)}}}}function t4(J,Z,Q,$,W,Y,X,K){let H;if(Z.side===1)H=$.intersectTriangle(X,Y,W,!0,K);else H=$.intersectTriangle(W,Y,X,Z.side===0,K);if(H===null)return null;i7.copy(K),i7.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(i7);if(U<Q.near||U>Q.far)return null;return{distance:U,point:i7.clone(),object:J}}function o7(J,Z,Q,$,W,Y,X,K,H,U){J.getVertexPosition(K,c7),J.getVertexPosition(H,d7),J.getVertexPosition(U,n7);let q=t4(J,Z,Q,$,c7,d7,n7,sQ);if(q){let G=new I;if(B5.getBarycoord(sQ,c7,d7,n7,G),W)q.uv=B5.getInterpolatedAttribute(W,K,H,U,G,new $0);if(Y)q.uv1=B5.getInterpolatedAttribute(Y,K,H,U,G,new $0);if(X){if(q.normal=B5.getInterpolatedAttribute(X,K,H,U,G,new I),q.normal.dot($.direction)>0)q.normal.multiplyScalar(-1)}let V={a:K,b:H,c:U,normal:new I,materialIndex:0};B5.getNormal(c7,d7,n7,V.normal),q.face=V,q.barycoord=G}return q}class B8 extends E8{constructor(J=1,Z=1,Q=1,$=1,W=1,Y=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Z,depth:Q,widthSegments:$,heightSegments:W,depthSegments:Y};let X=this;$=Math.floor($),W=Math.floor(W),Y=Math.floor(Y);let K=[],H=[],U=[],q=[],G=0,V=0;D("z","y","x",-1,-1,Q,Z,J,Y,W,0),D("z","y","x",1,-1,Q,Z,-J,Y,W,1),D("x","z","y",1,1,J,Q,Z,$,Y,2),D("x","z","y",1,-1,J,Q,-Z,$,Y,3),D("x","y","z",1,-1,J,Z,Q,$,W,4),D("x","y","z",-1,-1,J,Z,-Q,$,W,5),this.setIndex(K),this.setAttribute("position",new r0(H,3)),this.setAttribute("normal",new r0(U,3)),this.setAttribute("uv",new r0(q,2));function D(O,R,N,F,C,E,B,T,_,P,v){let M=E/_,z=B/P,w=E/2,h=B/2,b=T/2,c=_+1,n=P+1,t=0,U0=0,o=new I;for(let X0=0;X0<n;X0++){let _0=X0*z-h;for(let l0=0;l0<c;l0++){let s0=l0*M-w;o[O]=s0*F,o[R]=_0*C,o[N]=b,H.push(o.x,o.y,o.z),o[O]=0,o[R]=0,o[N]=T>0?1:-1,U.push(o.x,o.y,o.z),q.push(l0/_),q.push(1-X0/P),t+=1}}for(let X0=0;X0<P;X0++)for(let _0=0;_0<_;_0++){let l0=G+_0+c*X0,s0=G+_0+c*(X0+1),Y0=G+(_0+1)+c*(X0+1),R0=G+(_0+1)+c*X0;K.push(l0,s0,R0),K.push(s0,Y0,R0),U0+=6}X.addGroup(V,U0,v),V+=U0,G+=t}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new B8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function B9(J){let Z={};for(let Q in J){Z[Q]={};for(let $ in J[Q]){let W=J[Q][$];if(W&&(W.isColor||W.isMatrix3||W.isMatrix4||W.isVector2||W.isVector3||W.isVector4||W.isTexture||W.isQuaternion))if(W.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Z[Q][$]=null;else Z[Q][$]=W.clone();else if(Array.isArray(W))Z[Q][$]=W.slice();else Z[Q][$]=W}}return Z}function Y5(J){let Z={};for(let Q=0;Q<J.length;Q++){let $=B9(J[Q]);for(let W in $)Z[W]=$[W]}return Z}function e4(J){let Z=[];for(let Q=0;Q<J.length;Q++)Z.push(J[Q].clone());return Z}function e$(J){let Z=J.getRenderTarget();if(Z===null)return J.outputColorSpace;if(Z.isXRRenderTarget===!0)return Z.texture.colorSpace;return G8.workingColorSpace}var N6={clone:B9,merge:Y5},J1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class x8 extends t5{static get type(){return"ShaderMaterial"}constructor(J){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J1,this.fragmentShader=Z1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=B9(J.uniforms),this.uniformsGroups=e4(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Z=super.toJSON(J);Z.glslVersion=this.glslVersion,Z.uniforms={};for(let $ in this.uniforms){let Y=this.uniforms[$].value;if(Y&&Y.isTexture)Z.uniforms[$]={type:"t",value:Y.toJSON(J).uuid};else if(Y&&Y.isColor)Z.uniforms[$]={type:"c",value:Y.getHex()};else if(Y&&Y.isVector2)Z.uniforms[$]={type:"v2",value:Y.toArray()};else if(Y&&Y.isVector3)Z.uniforms[$]={type:"v3",value:Y.toArray()};else if(Y&&Y.isVector4)Z.uniforms[$]={type:"v4",value:Y.toArray()};else if(Y&&Y.isMatrix3)Z.uniforms[$]={type:"m3",value:Y.toArray()};else if(Y&&Y.isMatrix4)Z.uniforms[$]={type:"m4",value:Y.toArray()};else Z.uniforms[$]={value:Y}}if(Object.keys(this.defines).length>0)Z.defines=this.defines;Z.vertexShader=this.vertexShader,Z.fragmentShader=this.fragmentShader,Z.lights=this.lights,Z.clipping=this.clipping;let Q={};for(let $ in this.extensions)if(this.extensions[$]===!0)Q[$]=!0;if(Object.keys(Q).length>0)Z.extensions=Q;return Z}}class pZ extends k8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new D8,this.projectionMatrix=new D8,this.projectionMatrixInverse=new D8,this.coordinateSystem=2000}copy(J,Z){return super.copy(J,Z),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Z){super.updateWorldMatrix(J,Z),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var U6=new I,iQ=new $0,oQ=new $0;class X5 extends pZ{constructor(J=50,Z=1,Q=0.1,$=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Q,this.far=$,this.focus=10,this.aspect=Z,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Z=0.5*this.getFilmHeight()/J;this.fov=Z7*2*Math.atan(Z),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(a9*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return Z7*2*Math.atan(Math.tan(a9*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Z,Q){U6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(U6.x,U6.y).multiplyScalar(-J/U6.z),U6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(U6.x,U6.y).multiplyScalar(-J/U6.z)}getViewSize(J,Z){return this.getViewBounds(J,iQ,oQ),Z.subVectors(oQ,iQ)}setViewOffset(J,Z,Q,$,W,Y){if(this.aspect=J/Z,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=Q,this.view.offsetY=$,this.view.width=W,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Z=J*Math.tan(a9*0.5*this.fov)/this.zoom,Q=2*Z,$=this.aspect*Q,W=-0.5*$,Y=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:K,fullHeight:H}=Y;W+=Y.offsetX*$/K,Z-=Y.offsetY*Q/H,$*=Y.width/K,Q*=Y.height/H}let X=this.filmOffset;if(X!==0)W+=J*X/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+$,Z,Z-Q,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.fov=this.fov,Z.object.zoom=this.zoom,Z.object.near=this.near,Z.object.far=this.far,Z.object.focus=this.focus,Z.object.aspect=this.aspect,this.view!==null)Z.object.view=Object.assign({},this.view);return Z.object.filmGauge=this.filmGauge,Z.object.filmOffset=this.filmOffset,Z}}var U9=-90,V9=1;class JW extends k8{constructor(J,Z,Q){super();this.type="CubeCamera",this.renderTarget=Q,this.coordinateSystem=null,this.activeMipmapLevel=0;let $=new X5(U9,V9,J,Z);$.layers=this.layers,this.add($);let W=new X5(U9,V9,J,Z);W.layers=this.layers,this.add(W);let Y=new X5(U9,V9,J,Z);Y.layers=this.layers,this.add(Y);let X=new X5(U9,V9,J,Z);X.layers=this.layers,this.add(X);let K=new X5(U9,V9,J,Z);K.layers=this.layers,this.add(K);let H=new X5(U9,V9,J,Z);H.layers=this.layers,this.add(H)}updateCoordinateSystem(){let J=this.coordinateSystem,Z=this.children.concat(),[Q,$,W,Y,X,K]=Z;for(let H of Z)this.remove(H);if(J===2000)Q.up.set(0,1,0),Q.lookAt(1,0,0),$.up.set(0,1,0),$.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),Y.up.set(0,0,1),Y.lookAt(0,-1,0),X.up.set(0,1,0),X.lookAt(0,0,1),K.up.set(0,1,0),K.lookAt(0,0,-1);else if(J===2001)Q.up.set(0,-1,0),Q.lookAt(-1,0,0),$.up.set(0,-1,0),$.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),Y.up.set(0,0,-1),Y.lookAt(0,-1,0),X.up.set(0,-1,0),X.lookAt(0,0,1),K.up.set(0,-1,0),K.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let H of Z)this.add(H),H.updateMatrixWorld()}update(J,Z){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Q,activeMipmapLevel:$}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,Y,X,K,H,U]=this.children,q=J.getRenderTarget(),G=J.getActiveCubeFace(),V=J.getActiveMipmapLevel(),D=J.xr.enabled;J.xr.enabled=!1;let O=Q.texture.generateMipmaps;Q.texture.generateMipmaps=!1,J.setRenderTarget(Q,0,$),J.render(Z,W),J.setRenderTarget(Q,1,$),J.render(Z,Y),J.setRenderTarget(Q,2,$),J.render(Z,X),J.setRenderTarget(Q,3,$),J.render(Z,K),J.setRenderTarget(Q,4,$),J.render(Z,H),Q.texture.generateMipmaps=O,J.setRenderTarget(Q,5,$),J.render(Z,U),J.setRenderTarget(q,G,V),J.xr.enabled=D,Q.texture.needsPMREMUpdate=!0}}class gZ extends e8{constructor(J,Z,Q,$,W,Y,X,K,H,U){J=J!==void 0?J:[],Z=Z!==void 0?Z:301;super(J,Z,Q,$,W,Y,X,K,H,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class ZW extends J5{constructor(J=1,Z={}){super(J,J,Z);this.isWebGLCubeRenderTarget=!0;let Q={width:J,height:J,depth:1},$=[Q,Q,Q,Q,Q,Q];this.texture=new gZ($,Z.mapping,Z.wrapS,Z.wrapT,Z.magFilter,Z.minFilter,Z.format,Z.type,Z.anisotropy,Z.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Z.generateMipmaps!==void 0?Z.generateMipmaps:!1,this.texture.minFilter=Z.minFilter!==void 0?Z.minFilter:1006}fromEquirectangularTexture(J,Z){this.texture.type=Z.type,this.texture.colorSpace=Z.colorSpace,this.texture.generateMipmaps=Z.generateMipmaps,this.texture.minFilter=Z.minFilter,this.texture.magFilter=Z.magFilter;let Q={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},$=new B8(5,5,5),W=new x8({name:"CubemapFromEquirect",uniforms:B9(Q.uniforms),vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader,side:1,blending:0});W.uniforms.tEquirect.value=Z;let Y=new s($,W),X=Z.minFilter;if(Z.minFilter===1008)Z.minFilter=1006;return new JW(1,10,this).update(J,Y),Z.minFilter=X,Y.geometry.dispose(),Y.material.dispose(),this}clear(J,Z,Q,$){let W=J.getRenderTarget();for(let Y=0;Y<6;Y++)J.setRenderTarget(this,Y),J.clear(Z,Q,$);J.setRenderTarget(W)}}var DZ=new I,Q1=new I,$1=new $8;class h5{constructor(J=new I(1,0,0),Z=0){this.isPlane=!0,this.normal=J,this.constant=Z}set(J,Z){return this.normal.copy(J),this.constant=Z,this}setComponents(J,Z,Q,$){return this.normal.set(J,Z,Q),this.constant=$,this}setFromNormalAndCoplanarPoint(J,Z){return this.normal.copy(J),this.constant=-Z.dot(this.normal),this}setFromCoplanarPoints(J,Z,Q){let $=DZ.subVectors(Q,Z).cross(Q1.subVectors(J,Z)).normalize();return this.setFromNormalAndCoplanarPoint($,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Z){return Z.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Z){let Q=J.delta(DZ),$=this.normal.dot(Q);if($===0){if(this.distanceToPoint(J.start)===0)return Z.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/$;if(W<0||W>1)return null;return Z.copy(J.start).addScaledVector(Q,W)}intersectsLine(J){let Z=this.distanceToPoint(J.start),Q=this.distanceToPoint(J.end);return Z<0&&Q>0||Q<0&&Z>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Z){let Q=Z||$1.getNormalMatrix(J),$=this.coplanarPoint(DZ).applyMatrix4(J),W=this.normal.applyMatrix3(Q).normalize();return this.constant=-$.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var x6=new D6,a7=new I;class PJ{constructor(J=new h5,Z=new h5,Q=new h5,$=new h5,W=new h5,Y=new h5){this.planes=[J,Z,Q,$,W,Y]}set(J,Z,Q,$,W,Y){let X=this.planes;return X[0].copy(J),X[1].copy(Z),X[2].copy(Q),X[3].copy($),X[4].copy(W),X[5].copy(Y),this}copy(J){let Z=this.planes;for(let Q=0;Q<6;Q++)Z[Q].copy(J.planes[Q]);return this}setFromProjectionMatrix(J,Z=2000){let Q=this.planes,$=J.elements,W=$[0],Y=$[1],X=$[2],K=$[3],H=$[4],U=$[5],q=$[6],G=$[7],V=$[8],D=$[9],O=$[10],R=$[11],N=$[12],F=$[13],C=$[14],E=$[15];if(Q[0].setComponents(K-W,G-H,R-V,E-N).normalize(),Q[1].setComponents(K+W,G+H,R+V,E+N).normalize(),Q[2].setComponents(K+Y,G+U,R+D,E+F).normalize(),Q[3].setComponents(K-Y,G-U,R-D,E-F).normalize(),Q[4].setComponents(K-X,G-q,R-O,E-C).normalize(),Z===2000)Q[5].setComponents(K+X,G+q,R+O,E+C).normalize();else if(Z===2001)Q[5].setComponents(X,q,O,C).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Z);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();x6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Z=J.geometry;if(Z.boundingSphere===null)Z.computeBoundingSphere();x6.copy(Z.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(x6)}intersectsSprite(J){return x6.center.set(0,0,0),x6.radius=0.7071067811865476,x6.applyMatrix4(J.matrixWorld),this.intersectsSphere(x6)}intersectsSphere(J){let Z=this.planes,Q=J.center,$=-J.radius;for(let W=0;W<6;W++)if(Z[W].distanceToPoint(Q)<$)return!1;return!0}intersectsBox(J){let Z=this.planes;for(let Q=0;Q<6;Q++){let $=Z[Q];if(a7.x=$.normal.x>0?J.max.x:J.min.x,a7.y=$.normal.y>0?J.max.y:J.min.y,a7.z=$.normal.z>0?J.max.z:J.min.z,$.distanceToPoint(a7)<0)return!1}return!0}containsPoint(J){let Z=this.planes;for(let Q=0;Q<6;Q++)if(Z[Q].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function QW(){let J=null,Z=!1,Q=null,$=null;function W(Y,X){Q(Y,X),$=J.requestAnimationFrame(W)}return{start:function(){if(Z===!0)return;if(Q===null)return;$=J.requestAnimationFrame(W),Z=!0},stop:function(){J.cancelAnimationFrame($),Z=!1},setAnimationLoop:function(Y){Q=Y},setContext:function(Y){J=Y}}}function W1(J){let Z=new WeakMap;function Q(K,H){let{array:U,usage:q}=K,G=U.byteLength,V=J.createBuffer();J.bindBuffer(H,V),J.bufferData(H,U,q),K.onUploadCallback();let D;if(U instanceof Float32Array)D=J.FLOAT;else if(U instanceof Uint16Array)if(K.isFloat16BufferAttribute)D=J.HALF_FLOAT;else D=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)D=J.SHORT;else if(U instanceof Uint32Array)D=J.UNSIGNED_INT;else if(U instanceof Int32Array)D=J.INT;else if(U instanceof Int8Array)D=J.BYTE;else if(U instanceof Uint8Array)D=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)D=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:V,type:D,bytesPerElement:U.BYTES_PER_ELEMENT,version:K.version,size:G}}function $(K,H,U){let{array:q,updateRanges:G}=H;if(J.bindBuffer(U,K),G.length===0)J.bufferSubData(U,0,q);else{G.sort((D,O)=>D.start-O.start);let V=0;for(let D=1;D<G.length;D++){let O=G[V],R=G[D];if(R.start<=O.start+O.count+1)O.count=Math.max(O.count,R.start+R.count-O.start);else++V,G[V]=R}G.length=V+1;for(let D=0,O=G.length;D<O;D++){let R=G[D];J.bufferSubData(U,R.start*q.BYTES_PER_ELEMENT,q,R.start,R.count)}H.clearUpdateRanges()}H.onUploadCallback()}function W(K){if(K.isInterleavedBufferAttribute)K=K.data;return Z.get(K)}function Y(K){if(K.isInterleavedBufferAttribute)K=K.data;let H=Z.get(K);if(H)J.deleteBuffer(H.buffer),Z.delete(K)}function X(K,H){if(K.isInterleavedBufferAttribute)K=K.data;if(K.isGLBufferAttribute){let q=Z.get(K);if(!q||q.version<K.version)Z.set(K,{buffer:K.buffer,type:K.type,bytesPerElement:K.elementSize,version:K.version});return}let U=Z.get(K);if(U===void 0)Z.set(K,Q(K,H));else if(U.version<K.version){if(U.size!==K.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(U.buffer,K,H),U.version=K.version}}return{get:W,remove:Y,update:X}}class F5 extends E8{constructor(J=1,Z=1,Q=1,$=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Z,widthSegments:Q,heightSegments:$};let W=J/2,Y=Z/2,X=Math.floor(Q),K=Math.floor($),H=X+1,U=K+1,q=J/X,G=Z/K,V=[],D=[],O=[],R=[];for(let N=0;N<U;N++){let F=N*G-Y;for(let C=0;C<H;C++){let E=C*q-W;D.push(E,-F,0),O.push(0,0,1),R.push(C/X),R.push(1-N/K)}}for(let N=0;N<K;N++)for(let F=0;F<X;F++){let C=F+H*N,E=F+H*(N+1),B=F+1+H*(N+1),T=F+1+H*N;V.push(C,E,T),V.push(E,B,T)}this.setIndex(V),this.setAttribute("position",new r0(D,3)),this.setAttribute("normal",new r0(O,3)),this.setAttribute("uv",new r0(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new F5(J.width,J.height,J.widthSegments,J.heightSegments)}}var Y1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X1=`#ifdef USE_ALPHAHASH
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
#endif`,K1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V1=`#ifdef USE_AOMAP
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
#endif`,G1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F1=`#ifdef USE_BATCHING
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
#endif`,D1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R1=`#ifdef USE_IRIDESCENCE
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
#endif`,M1=`#ifdef USE_BUMPMAP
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
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,A1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k1=`#define PI 3.141592653589793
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
} // validated`,w1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,T1=`vec3 transformedNormal = objectNormal;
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
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",f1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,g1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n1=`#ifdef USE_GRADIENTMAP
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
}`,s1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a1=`uniform bool receiveShadow;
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
#endif`,r1=`#ifdef USE_ENVMAP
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
#endif`,t1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,JY=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ZY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,QY=`PhysicalMaterial material;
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
#endif`,$Y=`struct PhysicalMaterial {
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
}`,WY=`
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
#endif`,YY=`#if defined( RE_IndirectDiffuse )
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
#endif`,XY=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,KY=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qY=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HY=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UY=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,VY=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,GY=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,FY=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,DY=`#if defined( USE_POINTS_UV )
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
#endif`,NY=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,EY=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,OY=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,RY=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,MY=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zY=`#ifdef USE_MORPHTARGETS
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
#endif`,BY=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_Y=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,LY=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,CY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AY=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,IY=`#ifdef USE_NORMALMAP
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
#endif`,kY=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wY=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,TY=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,SY=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vY=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jY=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xY=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yY=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fY=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hY=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bY=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pY=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mY=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lY=`float getShadowMask() {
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
}`,cY=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dY=`#ifdef USE_SKINNING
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
#endif`,nY=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sY=`#ifdef USE_SKINNING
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
#endif`,iY=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oY=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aY=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rY=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tY=`#ifdef USE_TRANSMISSION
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
#endif`,eY=`#ifdef USE_TRANSMISSION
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
#endif`,JX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$X=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,WX=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YX=`uniform sampler2D t2D;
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
}`,XX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KX=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HX=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UX=`#include <common>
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
}`,VX=`#if DEPTH_PACKING == 3200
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
}`,GX=`#define DISTANCE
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
}`,FX=`#define DISTANCE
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
}`,DX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NX=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EX=`uniform float scale;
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
}`,OX=`uniform vec3 diffuse;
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
}`,RX=`#include <common>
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
}`,MX=`uniform vec3 diffuse;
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
}`,zX=`#define LAMBERT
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
}`,BX=`#define LAMBERT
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
}`,_X=`#define MATCAP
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
}`,LX=`#define MATCAP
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
}`,CX=`#define NORMAL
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
}`,PX=`#define NORMAL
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
}`,AX=`#define PHONG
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
}`,IX=`#define PHONG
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
}`,kX=`#define STANDARD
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
}`,wX=`#define STANDARD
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
}`,TX=`#define TOON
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
}`,SX=`#define TOON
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
}`,vX=`uniform float size;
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
}`,jX=`uniform vec3 diffuse;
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
}`,xX=`#include <common>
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
}`,yX=`uniform vec3 color;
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
}`,fX=`uniform float rotation;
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
}`,hX=`uniform vec3 diffuse;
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
}`,X8={alphahash_fragment:Y1,alphahash_pars_fragment:X1,alphamap_fragment:K1,alphamap_pars_fragment:q1,alphatest_fragment:H1,alphatest_pars_fragment:U1,aomap_fragment:V1,aomap_pars_fragment:G1,batching_pars_vertex:F1,batching_vertex:D1,begin_vertex:N1,beginnormal_vertex:E1,bsdfs:O1,iridescence_fragment:R1,bumpmap_pars_fragment:M1,clipping_planes_fragment:z1,clipping_planes_pars_fragment:B1,clipping_planes_pars_vertex:_1,clipping_planes_vertex:L1,color_fragment:C1,color_pars_fragment:P1,color_pars_vertex:A1,color_vertex:I1,common:k1,cube_uv_reflection_fragment:w1,defaultnormal_vertex:T1,displacementmap_pars_vertex:S1,displacementmap_vertex:v1,emissivemap_fragment:j1,emissivemap_pars_fragment:x1,colorspace_fragment:y1,colorspace_pars_fragment:f1,envmap_fragment:h1,envmap_common_pars_fragment:b1,envmap_pars_fragment:p1,envmap_pars_vertex:g1,envmap_physical_pars_fragment:r1,envmap_vertex:u1,fog_vertex:m1,fog_pars_vertex:l1,fog_fragment:c1,fog_pars_fragment:d1,gradientmap_pars_fragment:n1,lightmap_pars_fragment:s1,lights_lambert_fragment:i1,lights_lambert_pars_fragment:o1,lights_pars_begin:a1,lights_toon_fragment:t1,lights_toon_pars_fragment:e1,lights_phong_fragment:JY,lights_phong_pars_fragment:ZY,lights_physical_fragment:QY,lights_physical_pars_fragment:$Y,lights_fragment_begin:WY,lights_fragment_maps:YY,lights_fragment_end:XY,logdepthbuf_fragment:KY,logdepthbuf_pars_fragment:qY,logdepthbuf_pars_vertex:HY,logdepthbuf_vertex:UY,map_fragment:VY,map_pars_fragment:GY,map_particle_fragment:FY,map_particle_pars_fragment:DY,metalnessmap_fragment:NY,metalnessmap_pars_fragment:EY,morphinstance_vertex:OY,morphcolor_vertex:RY,morphnormal_vertex:MY,morphtarget_pars_vertex:zY,morphtarget_vertex:BY,normal_fragment_begin:_Y,normal_fragment_maps:LY,normal_pars_fragment:CY,normal_pars_vertex:PY,normal_vertex:AY,normalmap_pars_fragment:IY,clearcoat_normal_fragment_begin:kY,clearcoat_normal_fragment_maps:wY,clearcoat_pars_fragment:TY,iridescence_pars_fragment:SY,opaque_fragment:vY,packing:jY,premultiplied_alpha_fragment:xY,project_vertex:yY,dithering_fragment:fY,dithering_pars_fragment:hY,roughnessmap_fragment:bY,roughnessmap_pars_fragment:pY,shadowmap_pars_fragment:gY,shadowmap_pars_vertex:uY,shadowmap_vertex:mY,shadowmask_pars_fragment:lY,skinbase_vertex:cY,skinning_pars_vertex:dY,skinning_vertex:nY,skinnormal_vertex:sY,specularmap_fragment:iY,specularmap_pars_fragment:oY,tonemapping_fragment:aY,tonemapping_pars_fragment:rY,transmission_fragment:tY,transmission_pars_fragment:eY,uv_pars_fragment:JX,uv_pars_vertex:ZX,uv_vertex:QX,worldpos_vertex:$X,background_vert:WX,background_frag:YX,backgroundCube_vert:XX,backgroundCube_frag:KX,cube_vert:qX,cube_frag:HX,depth_vert:UX,depth_frag:VX,distanceRGBA_vert:GX,distanceRGBA_frag:FX,equirect_vert:DX,equirect_frag:NX,linedashed_vert:EX,linedashed_frag:OX,meshbasic_vert:RX,meshbasic_frag:MX,meshlambert_vert:zX,meshlambert_frag:BX,meshmatcap_vert:_X,meshmatcap_frag:LX,meshnormal_vert:CX,meshnormal_frag:PX,meshphong_vert:AX,meshphong_frag:IX,meshphysical_vert:kX,meshphysical_frag:wX,meshtoon_vert:TX,meshtoon_frag:SX,points_vert:vX,points_frag:jX,shadow_vert:xX,shadow_frag:yX,sprite_vert:fX,sprite_frag:hX},T0={common:{diffuse:{value:new K0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $8},alphaMap:{value:null},alphaMapTransform:{value:new $8},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $8}},envmap:{envMap:{value:null},envMapRotation:{value:new $8},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $8}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $8}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $8},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $8},normalScale:{value:new $0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $8},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $8}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $8}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $8}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new K0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new K0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $8},alphaTest:{value:0},uvTransform:{value:new $8}},sprite:{diffuse:{value:new K0(16777215)},opacity:{value:1},center:{value:new $0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $8},alphaMap:{value:null},alphaMapTransform:{value:new $8},alphaTest:{value:0}}},b5={basic:{uniforms:Y5([T0.common,T0.specularmap,T0.envmap,T0.aomap,T0.lightmap,T0.fog]),vertexShader:X8.meshbasic_vert,fragmentShader:X8.meshbasic_frag},lambert:{uniforms:Y5([T0.common,T0.specularmap,T0.envmap,T0.aomap,T0.lightmap,T0.emissivemap,T0.bumpmap,T0.normalmap,T0.displacementmap,T0.fog,T0.lights,{emissive:{value:new K0(0)}}]),vertexShader:X8.meshlambert_vert,fragmentShader:X8.meshlambert_frag},phong:{uniforms:Y5([T0.common,T0.specularmap,T0.envmap,T0.aomap,T0.lightmap,T0.emissivemap,T0.bumpmap,T0.normalmap,T0.displacementmap,T0.fog,T0.lights,{emissive:{value:new K0(0)},specular:{value:new K0(1118481)},shininess:{value:30}}]),vertexShader:X8.meshphong_vert,fragmentShader:X8.meshphong_frag},standard:{uniforms:Y5([T0.common,T0.envmap,T0.aomap,T0.lightmap,T0.emissivemap,T0.bumpmap,T0.normalmap,T0.displacementmap,T0.roughnessmap,T0.metalnessmap,T0.fog,T0.lights,{emissive:{value:new K0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X8.meshphysical_vert,fragmentShader:X8.meshphysical_frag},toon:{uniforms:Y5([T0.common,T0.aomap,T0.lightmap,T0.emissivemap,T0.bumpmap,T0.normalmap,T0.displacementmap,T0.gradientmap,T0.fog,T0.lights,{emissive:{value:new K0(0)}}]),vertexShader:X8.meshtoon_vert,fragmentShader:X8.meshtoon_frag},matcap:{uniforms:Y5([T0.common,T0.bumpmap,T0.normalmap,T0.displacementmap,T0.fog,{matcap:{value:null}}]),vertexShader:X8.meshmatcap_vert,fragmentShader:X8.meshmatcap_frag},points:{uniforms:Y5([T0.points,T0.fog]),vertexShader:X8.points_vert,fragmentShader:X8.points_frag},dashed:{uniforms:Y5([T0.common,T0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X8.linedashed_vert,fragmentShader:X8.linedashed_frag},depth:{uniforms:Y5([T0.common,T0.displacementmap]),vertexShader:X8.depth_vert,fragmentShader:X8.depth_frag},normal:{uniforms:Y5([T0.common,T0.bumpmap,T0.normalmap,T0.displacementmap,{opacity:{value:1}}]),vertexShader:X8.meshnormal_vert,fragmentShader:X8.meshnormal_frag},sprite:{uniforms:Y5([T0.sprite,T0.fog]),vertexShader:X8.sprite_vert,fragmentShader:X8.sprite_frag},background:{uniforms:{uvTransform:{value:new $8},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X8.background_vert,fragmentShader:X8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $8}},vertexShader:X8.backgroundCube_vert,fragmentShader:X8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X8.cube_vert,fragmentShader:X8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X8.equirect_vert,fragmentShader:X8.equirect_frag},distanceRGBA:{uniforms:Y5([T0.common,T0.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:X8.distanceRGBA_vert,fragmentShader:X8.distanceRGBA_frag},shadow:{uniforms:Y5([T0.lights,T0.fog,{color:{value:new K0(0)},opacity:{value:1}}]),vertexShader:X8.shadow_vert,fragmentShader:X8.shadow_frag}};b5.physical={uniforms:Y5([b5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $8},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $8},clearcoatNormalScale:{value:new $0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $8},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $8},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $8},sheen:{value:0},sheenColor:{value:new K0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $8},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $8},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $8},transmissionSamplerSize:{value:new $0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $8},attenuationDistance:{value:0},attenuationColor:{value:new K0(0)},specularColor:{value:new K0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $8},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $8},anisotropyVector:{value:new $0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $8}}]),vertexShader:X8.meshphysical_vert,fragmentShader:X8.meshphysical_frag};var r7={r:0,b:0,g:0},y6=new g5,bX=new D8;function pX(J,Z,Q,$,W,Y,X){let K=new K0(0),H=Y===!0?0:1,U,q,G=null,V=0,D=null;function O(C){let E=C.isScene===!0?C.background:null;if(E&&E.isTexture)E=(C.backgroundBlurriness>0?Q:Z).get(E);return E}function R(C){let E=!1,B=O(C);if(B===null)F(K,H);else if(B&&B.isColor)F(B,1),E=!0;let T=J.xr.getEnvironmentBlendMode();if(T==="additive")$.buffers.color.setClear(0,0,0,1,X);else if(T==="alpha-blend")$.buffers.color.setClear(0,0,0,0,X);if(J.autoClear||E)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function N(C,E){let B=O(E);if(B&&(B.isCubeTexture||B.mapping===306)){if(q===void 0)q=new s(new B8(1,1,1),new x8({name:"BackgroundCubeMaterial",uniforms:B9(b5.backgroundCube.uniforms),vertexShader:b5.backgroundCube.vertexShader,fragmentShader:b5.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),q.geometry.deleteAttribute("normal"),q.geometry.deleteAttribute("uv"),q.onBeforeRender=function(T,_,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(q);if(y6.copy(E.backgroundRotation),y6.x*=-1,y6.y*=-1,y6.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1)y6.y*=-1,y6.z*=-1;if(q.material.uniforms.envMap.value=B,q.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,q.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,q.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,q.material.uniforms.backgroundRotation.value.setFromMatrix4(bX.makeRotationFromEuler(y6)),q.material.toneMapped=G8.getTransfer(B.colorSpace)!=="srgb",G!==B||V!==B.version||D!==J.toneMapping)q.material.needsUpdate=!0,G=B,V=B.version,D=J.toneMapping;q.layers.enableAll(),C.unshift(q,q.geometry,q.material,0,0,null)}else if(B&&B.isTexture){if(U===void 0)U=new s(new F5(2,2),new x8({name:"BackgroundMaterial",uniforms:B9(b5.background.uniforms),vertexShader:b5.background.vertexShader,fragmentShader:b5.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(U);if(U.material.uniforms.t2D.value=B,U.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,U.material.toneMapped=G8.getTransfer(B.colorSpace)!=="srgb",B.matrixAutoUpdate===!0)B.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(B.matrix),G!==B||V!==B.version||D!==J.toneMapping)U.material.needsUpdate=!0,G=B,V=B.version,D=J.toneMapping;U.layers.enableAll(),C.unshift(U,U.geometry,U.material,0,0,null)}}function F(C,E){C.getRGB(r7,e$(J)),$.buffers.color.setClear(r7.r,r7.g,r7.b,E,X)}return{getClearColor:function(){return K},setClearColor:function(C,E=1){K.set(C),H=E,F(K,H)},getClearAlpha:function(){return H},setClearAlpha:function(C){H=C,F(K,H)},render:R,addToRenderList:N}}function gX(J,Z){let Q=J.getParameter(J.MAX_VERTEX_ATTRIBS),$={},W=V(null),Y=W,X=!1;function K(z,w,h,b,c){let n=!1,t=G(b,h,w);if(Y!==t)Y=t,U(Y.object);if(n=D(z,b,h,c),n)O(z,b,h,c);if(c!==null)Z.update(c,J.ELEMENT_ARRAY_BUFFER);if(n||X){if(X=!1,B(z,w,h,b),c!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Z.get(c).buffer)}}function H(){return J.createVertexArray()}function U(z){return J.bindVertexArray(z)}function q(z){return J.deleteVertexArray(z)}function G(z,w,h){let b=h.wireframe===!0,c=$[z.id];if(c===void 0)c={},$[z.id]=c;let n=c[w.id];if(n===void 0)n={},c[w.id]=n;let t=n[b];if(t===void 0)t=V(H()),n[b]=t;return t}function V(z){let w=[],h=[],b=[];for(let c=0;c<Q;c++)w[c]=0,h[c]=0,b[c]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:h,attributeDivisors:b,object:z,attributes:{},index:null}}function D(z,w,h,b){let c=Y.attributes,n=w.attributes,t=0,U0=h.getAttributes();for(let o in U0)if(U0[o].location>=0){let _0=c[o],l0=n[o];if(l0===void 0){if(o==="instanceMatrix"&&z.instanceMatrix)l0=z.instanceMatrix;if(o==="instanceColor"&&z.instanceColor)l0=z.instanceColor}if(_0===void 0)return!0;if(_0.attribute!==l0)return!0;if(l0&&_0.data!==l0.data)return!0;t++}if(Y.attributesNum!==t)return!0;if(Y.index!==b)return!0;return!1}function O(z,w,h,b){let c={},n=w.attributes,t=0,U0=h.getAttributes();for(let o in U0)if(U0[o].location>=0){let _0=n[o];if(_0===void 0){if(o==="instanceMatrix"&&z.instanceMatrix)_0=z.instanceMatrix;if(o==="instanceColor"&&z.instanceColor)_0=z.instanceColor}let l0={};if(l0.attribute=_0,_0&&_0.data)l0.data=_0.data;c[o]=l0,t++}Y.attributes=c,Y.attributesNum=t,Y.index=b}function R(){let z=Y.newAttributes;for(let w=0,h=z.length;w<h;w++)z[w]=0}function N(z){F(z,0)}function F(z,w){let{newAttributes:h,enabledAttributes:b,attributeDivisors:c}=Y;if(h[z]=1,b[z]===0)J.enableVertexAttribArray(z),b[z]=1;if(c[z]!==w)J.vertexAttribDivisor(z,w),c[z]=w}function C(){let{newAttributes:z,enabledAttributes:w}=Y;for(let h=0,b=w.length;h<b;h++)if(w[h]!==z[h])J.disableVertexAttribArray(h),w[h]=0}function E(z,w,h,b,c,n,t){if(t===!0)J.vertexAttribIPointer(z,w,h,c,n);else J.vertexAttribPointer(z,w,h,b,c,n)}function B(z,w,h,b){R();let c=b.attributes,n=h.getAttributes(),t=w.defaultAttributeValues;for(let U0 in n){let o=n[U0];if(o.location>=0){let X0=c[U0];if(X0===void 0){if(U0==="instanceMatrix"&&z.instanceMatrix)X0=z.instanceMatrix;if(U0==="instanceColor"&&z.instanceColor)X0=z.instanceColor}if(X0!==void 0){let{normalized:_0,itemSize:l0}=X0,s0=Z.get(X0);if(s0===void 0)continue;let{buffer:Y0,type:R0,bytesPerElement:m0}=s0,y0=R0===J.INT||R0===J.UNSIGNED_INT||X0.gpuType===1013;if(X0.isInterleavedBufferAttribute){let P0=X0.data,n0=P0.stride,J8=X0.offset;if(P0.isInstancedInterleavedBuffer){for(let i0=0;i0<o.locationSize;i0++)F(o.location+i0,P0.meshPerAttribute);if(z.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=P0.meshPerAttribute*P0.count}else for(let i0=0;i0<o.locationSize;i0++)N(o.location+i0);J.bindBuffer(J.ARRAY_BUFFER,Y0);for(let i0=0;i0<o.locationSize;i0++)E(o.location+i0,l0/o.locationSize,R0,_0,n0*m0,(J8+l0/o.locationSize*i0)*m0,y0)}else{if(X0.isInstancedBufferAttribute){for(let P0=0;P0<o.locationSize;P0++)F(o.location+P0,X0.meshPerAttribute);if(z.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=X0.meshPerAttribute*X0.count}else for(let P0=0;P0<o.locationSize;P0++)N(o.location+P0);J.bindBuffer(J.ARRAY_BUFFER,Y0);for(let P0=0;P0<o.locationSize;P0++)E(o.location+P0,l0/o.locationSize,R0,_0,l0*m0,l0/o.locationSize*P0*m0,y0)}}else if(t!==void 0){let _0=t[U0];if(_0!==void 0)switch(_0.length){case 2:J.vertexAttrib2fv(o.location,_0);break;case 3:J.vertexAttrib3fv(o.location,_0);break;case 4:J.vertexAttrib4fv(o.location,_0);break;default:J.vertexAttrib1fv(o.location,_0)}}}}C()}function T(){v();for(let z in $){let w=$[z];for(let h in w){let b=w[h];for(let c in b)q(b[c].object),delete b[c];delete w[h]}delete $[z]}}function _(z){if($[z.id]===void 0)return;let w=$[z.id];for(let h in w){let b=w[h];for(let c in b)q(b[c].object),delete b[c];delete w[h]}delete $[z.id]}function P(z){for(let w in $){let h=$[w];if(h[z.id]===void 0)continue;let b=h[z.id];for(let c in b)q(b[c].object),delete b[c];delete h[z.id]}}function v(){if(M(),X=!0,Y===W)return;Y=W,U(Y.object)}function M(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:K,reset:v,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfProgram:P,initAttributes:R,enableAttribute:N,disableUnusedAttributes:C}}function uX(J,Z,Q){let $;function W(U){$=U}function Y(U,q){J.drawArrays($,U,q),Q.update(q,$,1)}function X(U,q,G){if(G===0)return;J.drawArraysInstanced($,U,q,G),Q.update(q,$,G)}function K(U,q,G){if(G===0)return;Z.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,U,0,q,0,G);let D=0;for(let O=0;O<G;O++)D+=q[O];Q.update(D,$,1)}function H(U,q,G,V){if(G===0)return;let D=Z.get("WEBGL_multi_draw");if(D===null)for(let O=0;O<U.length;O++)X(U[O],q[O],V[O]);else{D.multiDrawArraysInstancedWEBGL($,U,0,q,0,V,0,G);let O=0;for(let R=0;R<G;R++)O+=q[R]*V[R];Q.update(O,$,1)}}this.setMode=W,this.render=Y,this.renderInstances=X,this.renderMultiDraw=K,this.renderMultiDrawInstances=H}function mX(J,Z,Q,$){let W;function Y(){if(W!==void 0)return W;if(Z.has("EXT_texture_filter_anisotropic")===!0){let P=Z.get("EXT_texture_filter_anisotropic");W=J.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function X(P){if(P!==1023&&$.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function K(P){let v=P===1016&&(Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float"));if(P!==1009&&$.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==1015&&!v)return!1;return!0}function H(P){if(P==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=Q.precision!==void 0?Q.precision:"highp",q=H(U);if(q!==U)console.warn("THREE.WebGLRenderer:",U,"not supported, using",q,"instead."),U=q;let G=Q.logarithmicDepthBuffer===!0,V=Q.reverseDepthBuffer===!0&&Z.has("EXT_clip_control"),D=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),O=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),N=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),F=J.getParameter(J.MAX_VERTEX_ATTRIBS),C=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),E=J.getParameter(J.MAX_VARYING_VECTORS),B=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),T=O>0,_=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Y,getMaxPrecision:H,textureFormatReadable:X,textureTypeReadable:K,precision:U,logarithmicDepthBuffer:G,reverseDepthBuffer:V,maxTextures:D,maxVertexTextures:O,maxTextureSize:R,maxCubemapSize:N,maxAttributes:F,maxVertexUniforms:C,maxVaryings:E,maxFragmentUniforms:B,vertexTextures:T,maxSamples:_}}function lX(J){let Z=this,Q=null,$=0,W=!1,Y=!1,X=new h5,K=new $8,H={value:null,needsUpdate:!1};this.uniform=H,this.numPlanes=0,this.numIntersection=0,this.init=function(G,V){let D=G.length!==0||V||$!==0||W;return W=V,$=G.length,D},this.beginShadows=function(){Y=!0,q(null)},this.endShadows=function(){Y=!1},this.setGlobalState=function(G,V){Q=q(G,V,0)},this.setState=function(G,V,D){let{clippingPlanes:O,clipIntersection:R,clipShadows:N}=G,F=J.get(G);if(!W||O===null||O.length===0||Y&&!N)if(Y)q(null);else U();else{let C=Y?0:$,E=C*4,B=F.clippingState||null;H.value=B,B=q(O,V,E,D);for(let T=0;T!==E;++T)B[T]=Q[T];F.clippingState=B,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=C}};function U(){if(H.value!==Q)H.value=Q,H.needsUpdate=$>0;Z.numPlanes=$,Z.numIntersection=0}function q(G,V,D,O){let R=G!==null?G.length:0,N=null;if(R!==0){if(N=H.value,O!==!0||N===null){let F=D+R*4,C=V.matrixWorldInverse;if(K.getNormalMatrix(C),N===null||N.length<F)N=new Float32Array(F);for(let E=0,B=D;E!==R;++E,B+=4)X.copy(G[E]).applyMatrix4(C,K),X.normal.toArray(N,B),N[B+3]=X.constant}H.value=N,H.needsUpdate=!0}return Z.numPlanes=R,Z.numIntersection=0,N}}function cX(J){let Z=new WeakMap;function Q(X,K){if(K===303)X.mapping=301;else if(K===304)X.mapping=302;return X}function $(X){if(X&&X.isTexture){let K=X.mapping;if(K===303||K===304)if(Z.has(X)){let H=Z.get(X).texture;return Q(H,X.mapping)}else{let H=X.image;if(H&&H.height>0){let U=new ZW(H.height);return U.fromEquirectangularTexture(J,X),Z.set(X,U),X.addEventListener("dispose",W),Q(U.texture,X.mapping)}else return null}}return X}function W(X){let K=X.target;K.removeEventListener("dispose",W);let H=Z.get(K);if(H!==void 0)Z.delete(K),H.dispose()}function Y(){Z=new WeakMap}return{get:$,dispose:Y}}class H7 extends pZ{constructor(J=-1,Z=1,Q=1,$=-1,W=0.1,Y=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Z,this.top=Q,this.bottom=$,this.near=W,this.far=Y,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Z,Q,$,W,Y){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=Q,this.view.offsetY=$,this.view.width=W,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Z=(this.top-this.bottom)/(2*this.zoom),Q=(this.right+this.left)/2,$=(this.top+this.bottom)/2,W=Q-J,Y=Q+J,X=$+Z,K=$-Z;if(this.view!==null&&this.view.enabled){let H=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=H*this.view.offsetX,Y=W+H*this.view.width,X-=U*this.view.offsetY,K=X-U*this.view.height}this.projectionMatrix.makeOrthographic(W,Y,X,K,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.zoom=this.zoom,Z.object.left=this.left,Z.object.right=this.right,Z.object.top=this.top,Z.object.bottom=this.bottom,Z.object.near=this.near,Z.object.far=this.far,this.view!==null)Z.object.view=Object.assign({},this.view);return Z}}var R9=4,aQ=[0.125,0.215,0.35,0.446,0.526,0.582],b6=20,NZ=new H7,rQ=new K0,EZ=null,OZ=0,RZ=0,MZ=!1,h6=(1+Math.sqrt(5))/2,G9=1/h6,tQ=[new I(-h6,G9,0),new I(h6,G9,0),new I(-G9,0,h6),new I(G9,0,h6),new I(0,h6,-G9),new I(0,h6,G9),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Q7{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Z=0,Q=0.1,$=100){EZ=this._renderer.getRenderTarget(),OZ=this._renderer.getActiveCubeFace(),RZ=this._renderer.getActiveMipmapLevel(),MZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let W=this._allocateTargets();if(W.depthBuffer=!0,this._sceneToCubeUV(J,Q,$,W),Z>0)this._blur(W,0,0,Z);return this._applyPMREM(W),this._cleanup(W),W}fromEquirectangular(J,Z=null){return this._fromTexture(J,Z)}fromCubemap(J,Z=null){return this._fromTexture(J,Z)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Z$(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=J$(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(EZ,OZ,RZ),this._renderer.xr.enabled=MZ,J.scissorTest=!1,t7(J,0,0,J.width,J.height)}_fromTexture(J,Z){if(J.mapping===301||J.mapping===302)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);EZ=this._renderer.getRenderTarget(),OZ=this._renderer.getActiveCubeFace(),RZ=this._renderer.getActiveMipmapLevel(),MZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Q=Z||this._allocateTargets();return this._textureToCubeUV(J,Q),this._applyPMREM(Q),this._cleanup(Q),Q}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Z=4*this._cubeSize,Q={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},$=eQ(J,Z,Q);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Z){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=eQ(J,Z,Q);let{_lodMax:W}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dX(W)),this._blurMaterial=nX(W,J,Z)}return $}_compileMaterial(J){let Z=new s(this._lodPlanes[0],J);this._renderer.compile(Z,NZ)}_sceneToCubeUV(J,Z,Q,$){let X=new X5(90,1,Z,Q),K=[1,-1,1,1,1,1],H=[1,1,1,-1,-1,-1],U=this._renderer,q=U.autoClear,G=U.toneMapping;U.getClearColor(rQ),U.toneMapping=0,U.autoClear=!1;let V=new K8({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),D=new s(new B8,V),O=!1,R=J.background;if(R){if(R.isColor)V.color.copy(R),J.background=null,O=!0}else V.color.copy(rQ),O=!0;for(let N=0;N<6;N++){let F=N%3;if(F===0)X.up.set(0,K[N],0),X.lookAt(H[N],0,0);else if(F===1)X.up.set(0,0,K[N]),X.lookAt(0,H[N],0);else X.up.set(0,K[N],0),X.lookAt(0,0,H[N]);let C=this._cubeSize;if(t7($,F*C,N>2?C:0,C,C),U.setRenderTarget($),O)U.render(D,X);U.render(J,X)}D.geometry.dispose(),D.material.dispose(),U.toneMapping=G,U.autoClear=q,J.background=R}_textureToCubeUV(J,Z){let Q=this._renderer,$=J.mapping===301||J.mapping===302;if($){if(this._cubemapMaterial===null)this._cubemapMaterial=Z$();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=J$();let W=$?this._cubemapMaterial:this._equirectMaterial,Y=new s(this._lodPlanes[0],W),X=W.uniforms;X.envMap.value=J;let K=this._cubeSize;t7(Z,0,0,3*K,2*K),Q.setRenderTarget(Z),Q.render(Y,NZ)}_applyPMREM(J){let Z=this._renderer,Q=Z.autoClear;Z.autoClear=!1;let $=this._lodPlanes.length;for(let W=1;W<$;W++){let Y=Math.sqrt(this._sigmas[W]*this._sigmas[W]-this._sigmas[W-1]*this._sigmas[W-1]),X=tQ[($-W-1)%tQ.length];this._blur(J,W-1,W,Y,X)}Z.autoClear=Q}_blur(J,Z,Q,$,W){let Y=this._pingPongRenderTarget;this._halfBlur(J,Y,Z,Q,$,"latitudinal",W),this._halfBlur(Y,J,Q,Q,$,"longitudinal",W)}_halfBlur(J,Z,Q,$,W,Y,X){let K=this._renderer,H=this._blurMaterial;if(Y!=="latitudinal"&&Y!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let U=3,q=new s(this._lodPlanes[$],H),G=H.uniforms,V=this._sizeLods[Q]-1,D=isFinite(W)?Math.PI/(2*V):2*Math.PI/(2*b6-1),O=W/D,R=isFinite(W)?1+Math.floor(U*O):b6;if(R>b6)console.warn(`sigmaRadians, ${W}, is too large and will clip, as it requested ${R} samples when the maximum is set to ${b6}`);let N=[],F=0;for(let _=0;_<b6;++_){let P=_/O,v=Math.exp(-P*P/2);if(N.push(v),_===0)F+=v;else if(_<R)F+=2*v}for(let _=0;_<N.length;_++)N[_]=N[_]/F;if(G.envMap.value=J.texture,G.samples.value=R,G.weights.value=N,G.latitudinal.value=Y==="latitudinal",X)G.poleAxis.value=X;let{_lodMax:C}=this;G.dTheta.value=D,G.mipInt.value=C-Q;let E=this._sizeLods[$],B=3*E*($>C-R9?$-C+R9:0),T=4*(this._cubeSize-E);t7(Z,B,T,3*E,2*E),K.setRenderTarget(Z),K.render(q,NZ)}}function dX(J){let Z=[],Q=[],$=[],W=J,Y=J-R9+1+aQ.length;for(let X=0;X<Y;X++){let K=Math.pow(2,W);Q.push(K);let H=1/K;if(X>J-R9)H=aQ[X-J+R9-1];else if(X===0)H=0;$.push(H);let U=1/(K-2),q=-U,G=1+U,V=[q,q,G,q,G,G,q,q,G,G,q,G],D=6,O=6,R=3,N=2,F=1,C=new Float32Array(R*O*D),E=new Float32Array(N*O*D),B=new Float32Array(F*O*D);for(let _=0;_<D;_++){let P=_%3*2/3-1,v=_>2?0:-1,M=[P,v,0,P+0.6666666666666666,v,0,P+0.6666666666666666,v+1,0,P,v,0,P+0.6666666666666666,v+1,0,P,v+1,0];C.set(M,R*O*_),E.set(V,N*O*_);let z=[_,_,_,_,_,_];B.set(z,F*O*_)}let T=new E8;if(T.setAttribute("position",new T8(C,R)),T.setAttribute("uv",new T8(E,N)),T.setAttribute("faceIndex",new T8(B,F)),Z.push(T),W>R9)W--}return{lodPlanes:Z,sizeLods:Q,sigmas:$}}function eQ(J,Z,Q){let $=new J5(J,Z,Q);return $.texture.mapping=306,$.texture.name="PMREM.cubeUv",$.scissorTest=!0,$}function t7(J,Z,Q,$,W){J.viewport.set(Z,Q,$,W),J.scissor.set(Z,Q,$,W)}function nX(J,Z,Q){let $=new Float32Array(b6),W=new I(0,1,0);return new x8({name:"SphericalGaussianBlur",defines:{n:b6,CUBEUV_TEXEL_WIDTH:1/Z,CUBEUV_TEXEL_HEIGHT:1/Q,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:$},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:W}},vertexShader:uZ(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function J$(){return new x8({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uZ(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Z$(){return new x8({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function uZ(){return`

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
	`}function sX(J){let Z=new WeakMap,Q=null;function $(K){if(K&&K.isTexture){let H=K.mapping,U=H===303||H===304,q=H===301||H===302;if(U||q){let G=Z.get(K),V=G!==void 0?G.texture.pmremVersion:0;if(K.isRenderTargetTexture&&K.pmremVersion!==V){if(Q===null)Q=new Q7(J);return G=U?Q.fromEquirectangular(K,G):Q.fromCubemap(K,G),G.texture.pmremVersion=K.pmremVersion,Z.set(K,G),G.texture}else if(G!==void 0)return G.texture;else{let D=K.image;if(U&&D&&D.height>0||q&&D&&W(D)){if(Q===null)Q=new Q7(J);return G=U?Q.fromEquirectangular(K):Q.fromCubemap(K),G.texture.pmremVersion=K.pmremVersion,Z.set(K,G),K.addEventListener("dispose",Y),G.texture}else return null}}}return K}function W(K){let H=0,U=6;for(let q=0;q<U;q++)if(K[q]!==void 0)H++;return H===U}function Y(K){let H=K.target;H.removeEventListener("dispose",Y);let U=Z.get(H);if(U!==void 0)Z.delete(H),U.dispose()}function X(){if(Z=new WeakMap,Q!==null)Q.dispose(),Q=null}return{get:$,dispose:X}}function iX(J){let Z={};function Q($){if(Z[$]!==void 0)return Z[$];let W;switch($){case"WEBGL_depth_texture":W=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":W=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":W=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":W=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:W=J.getExtension($)}return Z[$]=W,W}return{has:function($){return Q($)!==null},init:function(){Q("EXT_color_buffer_float"),Q("WEBGL_clip_cull_distance"),Q("OES_texture_float_linear"),Q("EXT_color_buffer_half_float"),Q("WEBGL_multisampled_render_to_texture"),Q("WEBGL_render_shared_exponent")},get:function($){let W=Q($);if(W===null)i9("THREE.WebGLRenderer: "+$+" extension not supported.");return W}}}function oX(J,Z,Q,$){let W={},Y=new WeakMap;function X(G){let V=G.target;if(V.index!==null)Z.remove(V.index);for(let O in V.attributes)Z.remove(V.attributes[O]);for(let O in V.morphAttributes){let R=V.morphAttributes[O];for(let N=0,F=R.length;N<F;N++)Z.remove(R[N])}V.removeEventListener("dispose",X),delete W[V.id];let D=Y.get(V);if(D)Z.remove(D),Y.delete(V);if($.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;Q.memory.geometries--}function K(G,V){if(W[V.id]===!0)return V;return V.addEventListener("dispose",X),W[V.id]=!0,Q.memory.geometries++,V}function H(G){let V=G.attributes;for(let O in V)Z.update(V[O],J.ARRAY_BUFFER);let D=G.morphAttributes;for(let O in D){let R=D[O];for(let N=0,F=R.length;N<F;N++)Z.update(R[N],J.ARRAY_BUFFER)}}function U(G){let V=[],D=G.index,O=G.attributes.position,R=0;if(D!==null){let C=D.array;R=D.version;for(let E=0,B=C.length;E<B;E+=3){let T=C[E+0],_=C[E+1],P=C[E+2];V.push(T,_,_,P,P,T)}}else if(O!==void 0){let C=O.array;R=O.version;for(let E=0,B=C.length/3-1;E<B;E+=3){let T=E+0,_=E+1,P=E+2;V.push(T,_,_,P,P,T)}}else return;let N=new((i$(V))?bZ:hZ)(V,1);N.version=R;let F=Y.get(G);if(F)Z.remove(F);Y.set(G,N)}function q(G){let V=Y.get(G);if(V){let D=G.index;if(D!==null){if(V.version<D.version)U(G)}}else U(G);return Y.get(G)}return{get:K,update:H,getWireframeAttribute:q}}function aX(J,Z,Q){let $;function W(V){$=V}let Y,X;function K(V){Y=V.type,X=V.bytesPerElement}function H(V,D){J.drawElements($,D,Y,V*X),Q.update(D,$,1)}function U(V,D,O){if(O===0)return;J.drawElementsInstanced($,D,Y,V*X,O),Q.update(D,$,O)}function q(V,D,O){if(O===0)return;Z.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,D,0,Y,V,0,O);let N=0;for(let F=0;F<O;F++)N+=D[F];Q.update(N,$,1)}function G(V,D,O,R){if(O===0)return;let N=Z.get("WEBGL_multi_draw");if(N===null)for(let F=0;F<V.length;F++)U(V[F]/X,D[F],R[F]);else{N.multiDrawElementsInstancedWEBGL($,D,0,Y,V,0,R,0,O);let F=0;for(let C=0;C<O;C++)F+=D[C]*R[C];Q.update(F,$,1)}}this.setMode=W,this.setIndex=K,this.render=H,this.renderInstances=U,this.renderMultiDraw=q,this.renderMultiDrawInstances=G}function rX(J){let Z={geometries:0,textures:0},Q={frame:0,calls:0,triangles:0,points:0,lines:0};function $(Y,X,K){switch(Q.calls++,X){case J.TRIANGLES:Q.triangles+=K*(Y/3);break;case J.LINES:Q.lines+=K*(Y/2);break;case J.LINE_STRIP:Q.lines+=K*(Y-1);break;case J.LINE_LOOP:Q.lines+=K*Y;break;case J.POINTS:Q.points+=K*Y;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",X);break}}function W(){Q.calls=0,Q.triangles=0,Q.points=0,Q.lines=0}return{memory:Z,render:Q,programs:null,autoReset:!0,reset:W,update:$}}function tX(J,Z,Q){let $=new WeakMap,W=new z8;function Y(X,K,H){let U=X.morphTargetInfluences,q=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,G=q!==void 0?q.length:0,V=$.get(K);if(V===void 0||V.count!==G){let M=function(){P.dispose(),$.delete(K),K.removeEventListener("dispose",M)};if(V!==void 0)V.texture.dispose();let D=K.morphAttributes.position!==void 0,O=K.morphAttributes.normal!==void 0,R=K.morphAttributes.color!==void 0,N=K.morphAttributes.position||[],F=K.morphAttributes.normal||[],C=K.morphAttributes.color||[],E=0;if(D===!0)E=1;if(O===!0)E=2;if(R===!0)E=3;let B=K.attributes.position.count*E,T=1;if(B>Z.maxTextureSize)T=Math.ceil(B/Z.maxTextureSize),B=Z.maxTextureSize;let _=new Float32Array(B*T*4*G),P=new fZ(_,B,T,G);P.type=1015,P.needsUpdate=!0;let v=E*4;for(let z=0;z<G;z++){let w=N[z],h=F[z],b=C[z],c=B*T*4*z;for(let n=0;n<w.count;n++){let t=n*v;if(D===!0)W.fromBufferAttribute(w,n),_[c+t+0]=W.x,_[c+t+1]=W.y,_[c+t+2]=W.z,_[c+t+3]=0;if(O===!0)W.fromBufferAttribute(h,n),_[c+t+4]=W.x,_[c+t+5]=W.y,_[c+t+6]=W.z,_[c+t+7]=0;if(R===!0)W.fromBufferAttribute(b,n),_[c+t+8]=W.x,_[c+t+9]=W.y,_[c+t+10]=W.z,_[c+t+11]=b.itemSize===4?W.w:1}}V={count:G,texture:P,size:new $0(B,T)},$.set(K,V),K.addEventListener("dispose",M)}if(X.isInstancedMesh===!0&&X.morphTexture!==null)H.getUniforms().setValue(J,"morphTexture",X.morphTexture,Q);else{let D=0;for(let R=0;R<U.length;R++)D+=U[R];let O=K.morphTargetsRelative?1:1-D;H.getUniforms().setValue(J,"morphTargetBaseInfluence",O),H.getUniforms().setValue(J,"morphTargetInfluences",U)}H.getUniforms().setValue(J,"morphTargetsTexture",V.texture,Q),H.getUniforms().setValue(J,"morphTargetsTextureSize",V.size)}return{update:Y}}function eX(J,Z,Q,$){let W=new WeakMap;function Y(H){let U=$.render.frame,q=H.geometry,G=Z.get(H,q);if(W.get(G)!==U)Z.update(G),W.set(G,U);if(H.isInstancedMesh){if(H.hasEventListener("dispose",K)===!1)H.addEventListener("dispose",K);if(W.get(H)!==U){if(Q.update(H.instanceMatrix,J.ARRAY_BUFFER),H.instanceColor!==null)Q.update(H.instanceColor,J.ARRAY_BUFFER);W.set(H,U)}}if(H.isSkinnedMesh){let V=H.skeleton;if(W.get(V)!==U)V.update(),W.set(V,U)}return G}function X(){W=new WeakMap}function K(H){let U=H.target;if(U.removeEventListener("dispose",K),Q.remove(U.instanceMatrix),U.instanceColor!==null)Q.remove(U.instanceColor)}return{update:Y,dispose:X}}class mZ extends e8{constructor(J,Z,Q,$,W,Y,X,K,H,U=1026){if(U!==1026&&U!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(Q===void 0&&U===1026)Q=1014;if(Q===void 0&&U===1027)Q=1020;super(null,$,W,Y,X,K,U,Q,H);this.isDepthTexture=!0,this.image={width:J,height:Z},this.magFilter=X!==void 0?X:1003,this.minFilter=K!==void 0?K:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Z=super.toJSON(J);if(this.compareFunction!==null)Z.compareFunction=this.compareFunction;return Z}}var $W=new e8,Q$=new mZ(1,1),WW=new fZ,YW=new r$,XW=new gZ,$$=[],W$=[],Y$=new Float32Array(16),X$=new Float32Array(9),K$=new Float32Array(4);function _9(J,Z,Q){let $=J[0];if($<=0||$>0)return J;let W=Z*Q,Y=$$[W];if(Y===void 0)Y=new Float32Array(W),$$[W]=Y;if(Z!==0){$.toArray(Y,0);for(let X=1,K=0;X!==Z;++X)K+=Q,J[X].toArray(Y,K)}return Y}function p8(J,Z){if(J.length!==Z.length)return!1;for(let Q=0,$=J.length;Q<$;Q++)if(J[Q]!==Z[Q])return!1;return!0}function g8(J,Z){for(let Q=0,$=Z.length;Q<$;Q++)J[Q]=Z[Q]}function AJ(J,Z){let Q=W$[Z];if(Q===void 0)Q=new Int32Array(Z),W$[Z]=Q;for(let $=0;$!==Z;++$)Q[$]=J.allocateTextureUnit();return Q}function JK(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1f(this.addr,Z),Q[0]=Z}function ZK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2f(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(p8(Q,Z))return;J.uniform2fv(this.addr,Z),g8(Q,Z)}}function QK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3f(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else if(Z.r!==void 0){if(Q[0]!==Z.r||Q[1]!==Z.g||Q[2]!==Z.b)J.uniform3f(this.addr,Z.r,Z.g,Z.b),Q[0]=Z.r,Q[1]=Z.g,Q[2]=Z.b}else{if(p8(Q,Z))return;J.uniform3fv(this.addr,Z),g8(Q,Z)}}function $K(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4f(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(p8(Q,Z))return;J.uniform4fv(this.addr,Z),g8(Q,Z)}}function WK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(p8(Q,Z))return;J.uniformMatrix2fv(this.addr,!1,Z),g8(Q,Z)}else{if(p8(Q,$))return;K$.set($),J.uniformMatrix2fv(this.addr,!1,K$),g8(Q,$)}}function YK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(p8(Q,Z))return;J.uniformMatrix3fv(this.addr,!1,Z),g8(Q,Z)}else{if(p8(Q,$))return;X$.set($),J.uniformMatrix3fv(this.addr,!1,X$),g8(Q,$)}}function XK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(p8(Q,Z))return;J.uniformMatrix4fv(this.addr,!1,Z),g8(Q,Z)}else{if(p8(Q,$))return;Y$.set($),J.uniformMatrix4fv(this.addr,!1,Y$),g8(Q,$)}}function KK(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1i(this.addr,Z),Q[0]=Z}function qK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2i(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(p8(Q,Z))return;J.uniform2iv(this.addr,Z),g8(Q,Z)}}function HK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3i(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else{if(p8(Q,Z))return;J.uniform3iv(this.addr,Z),g8(Q,Z)}}function UK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4i(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(p8(Q,Z))return;J.uniform4iv(this.addr,Z),g8(Q,Z)}}function VK(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1ui(this.addr,Z),Q[0]=Z}function GK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2ui(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(p8(Q,Z))return;J.uniform2uiv(this.addr,Z),g8(Q,Z)}}function FK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3ui(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else{if(p8(Q,Z))return;J.uniform3uiv(this.addr,Z),g8(Q,Z)}}function DK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4ui(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(p8(Q,Z))return;J.uniform4uiv(this.addr,Z),g8(Q,Z)}}function NK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;let Y;if(this.type===J.SAMPLER_2D_SHADOW)Q$.compareFunction=515,Y=Q$;else Y=$W;Q.setTexture2D(Z||Y,W)}function EK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTexture3D(Z||YW,W)}function OK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTextureCube(Z||XW,W)}function RK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTexture2DArray(Z||WW,W)}function MK(J){switch(J){case 5126:return JK;case 35664:return ZK;case 35665:return QK;case 35666:return $K;case 35674:return WK;case 35675:return YK;case 35676:return XK;case 5124:case 35670:return KK;case 35667:case 35671:return qK;case 35668:case 35672:return HK;case 35669:case 35673:return UK;case 5125:return VK;case 36294:return GK;case 36295:return FK;case 36296:return DK;case 35678:case 36198:case 36298:case 36306:case 35682:return NK;case 35679:case 36299:case 36307:return EK;case 35680:case 36300:case 36308:case 36293:return OK;case 36289:case 36303:case 36311:case 36292:return RK}}function zK(J,Z){J.uniform1fv(this.addr,Z)}function BK(J,Z){let Q=_9(Z,this.size,2);J.uniform2fv(this.addr,Q)}function _K(J,Z){let Q=_9(Z,this.size,3);J.uniform3fv(this.addr,Q)}function LK(J,Z){let Q=_9(Z,this.size,4);J.uniform4fv(this.addr,Q)}function CK(J,Z){let Q=_9(Z,this.size,4);J.uniformMatrix2fv(this.addr,!1,Q)}function PK(J,Z){let Q=_9(Z,this.size,9);J.uniformMatrix3fv(this.addr,!1,Q)}function AK(J,Z){let Q=_9(Z,this.size,16);J.uniformMatrix4fv(this.addr,!1,Q)}function IK(J,Z){J.uniform1iv(this.addr,Z)}function kK(J,Z){J.uniform2iv(this.addr,Z)}function wK(J,Z){J.uniform3iv(this.addr,Z)}function TK(J,Z){J.uniform4iv(this.addr,Z)}function SK(J,Z){J.uniform1uiv(this.addr,Z)}function vK(J,Z){J.uniform2uiv(this.addr,Z)}function jK(J,Z){J.uniform3uiv(this.addr,Z)}function xK(J,Z){J.uniform4uiv(this.addr,Z)}function yK(J,Z,Q){let $=this.cache,W=Z.length,Y=AJ(Q,W);if(!p8($,Y))J.uniform1iv(this.addr,Y),g8($,Y);for(let X=0;X!==W;++X)Q.setTexture2D(Z[X]||$W,Y[X])}function fK(J,Z,Q){let $=this.cache,W=Z.length,Y=AJ(Q,W);if(!p8($,Y))J.uniform1iv(this.addr,Y),g8($,Y);for(let X=0;X!==W;++X)Q.setTexture3D(Z[X]||YW,Y[X])}function hK(J,Z,Q){let $=this.cache,W=Z.length,Y=AJ(Q,W);if(!p8($,Y))J.uniform1iv(this.addr,Y),g8($,Y);for(let X=0;X!==W;++X)Q.setTextureCube(Z[X]||XW,Y[X])}function bK(J,Z,Q){let $=this.cache,W=Z.length,Y=AJ(Q,W);if(!p8($,Y))J.uniform1iv(this.addr,Y),g8($,Y);for(let X=0;X!==W;++X)Q.setTexture2DArray(Z[X]||WW,Y[X])}function pK(J){switch(J){case 5126:return zK;case 35664:return BK;case 35665:return _K;case 35666:return LK;case 35674:return CK;case 35675:return PK;case 35676:return AK;case 5124:case 35670:return IK;case 35667:case 35671:return kK;case 35668:case 35672:return wK;case 35669:case 35673:return TK;case 5125:return SK;case 36294:return vK;case 36295:return jK;case 36296:return xK;case 35678:case 36198:case 36298:case 36306:case 35682:return yK;case 35679:case 36299:case 36307:return fK;case 35680:case 36300:case 36308:case 36293:return hK;case 36289:case 36303:case 36311:case 36292:return bK}}class KW{constructor(J,Z,Q){this.id=J,this.addr=Q,this.cache=[],this.type=Z.type,this.setValue=MK(Z.type)}}class qW{constructor(J,Z,Q){this.id=J,this.addr=Q,this.cache=[],this.type=Z.type,this.size=Z.size,this.setValue=pK(Z.type)}}class HW{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Z,Q){let $=this.seq;for(let W=0,Y=$.length;W!==Y;++W){let X=$[W];X.setValue(J,Z[X.id],Q)}}}var zZ=/(\w+)(\])?(\[|\.)?/g;function q$(J,Z){J.seq.push(Z),J.map[Z.id]=Z}function gK(J,Z,Q){let $=J.name,W=$.length;zZ.lastIndex=0;while(!0){let Y=zZ.exec($),X=zZ.lastIndex,K=Y[1],H=Y[2]==="]",U=Y[3];if(H)K=K|0;if(U===void 0||U==="["&&X+2===W){q$(Q,U===void 0?new KW(K,J,Z):new qW(K,J,Z));break}else{let G=Q.map[K];if(G===void 0)G=new HW(K),q$(Q,G);Q=G}}}class t9{constructor(J,Z){this.seq=[],this.map={};let Q=J.getProgramParameter(Z,J.ACTIVE_UNIFORMS);for(let $=0;$<Q;++$){let W=J.getActiveUniform(Z,$),Y=J.getUniformLocation(Z,W.name);gK(W,Y,this)}}setValue(J,Z,Q,$){let W=this.map[Z];if(W!==void 0)W.setValue(J,Q,$)}setOptional(J,Z,Q){let $=Z[Q];if($!==void 0)this.setValue(J,Q,$)}static upload(J,Z,Q,$){for(let W=0,Y=Z.length;W!==Y;++W){let X=Z[W],K=Q[X.id];if(K.needsUpdate!==!1)X.setValue(J,K.value,$)}}static seqWithValue(J,Z){let Q=[];for(let $=0,W=J.length;$!==W;++$){let Y=J[$];if(Y.id in Z)Q.push(Y)}return Q}}function H$(J,Z,Q){let $=J.createShader(Z);return J.shaderSource($,Q),J.compileShader($),$}var uK=37297,mK=0;function lK(J,Z){let Q=J.split(`
`),$=[],W=Math.max(Z-6,0),Y=Math.min(Z+6,Q.length);for(let X=W;X<Y;X++){let K=X+1;$.push(`${K===Z?">":" "} ${K}: ${Q[X]}`)}return $.join(`
`)}var U$=new $8;function cK(J){G8._getMatrix(U$,G8.workingColorSpace,J);let Z=`mat3( ${U$.elements.map((Q)=>Q.toFixed(4))} )`;switch(G8.getTransfer(J)){case"linear":return[Z,"LinearTransferOETF"];case"srgb":return[Z,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Z,"LinearTransferOETF"]}}function V$(J,Z,Q){let $=J.getShaderParameter(Z,J.COMPILE_STATUS),W=J.getShaderInfoLog(Z).trim();if($&&W==="")return"";let Y=/ERROR: 0:(\d+)/.exec(W);if(Y){let X=parseInt(Y[1]);return Q.toUpperCase()+`

`+W+`

`+lK(J.getShaderSource(Z),X)}else return W}function dK(J,Z){let Q=cK(Z);return[`vec4 ${J}( vec4 value ) {`,`	return ${Q[1]}( vec4( value.rgb * ${Q[0]}, value.a ) );`,"}"].join(`
`)}function nK(J,Z){let Q;switch(Z){case 1:Q="Linear";break;case 2:Q="Reinhard";break;case 3:Q="Cineon";break;case 4:Q="ACESFilmic";break;case 6:Q="AgX";break;case 7:Q="Neutral";break;case 5:Q="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Z),Q="Linear"}return"vec3 "+J+"( vec3 color ) { return "+Q+"ToneMapping( color ); }"}var e7=new I;function sK(){G8.getLuminanceCoefficients(e7);let J=e7.x.toFixed(4),Z=e7.y.toFixed(4),Q=e7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Z}, ${Q} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function iK(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(o9).join(`
`)}function oK(J){let Z=[];for(let Q in J){let $=J[Q];if($===!1)continue;Z.push("#define "+Q+" "+$)}return Z.join(`
`)}function aK(J,Z){let Q={},$=J.getProgramParameter(Z,J.ACTIVE_ATTRIBUTES);for(let W=0;W<$;W++){let Y=J.getActiveAttrib(Z,W),X=Y.name,K=1;if(Y.type===J.FLOAT_MAT2)K=2;if(Y.type===J.FLOAT_MAT3)K=3;if(Y.type===J.FLOAT_MAT4)K=4;Q[X]={type:Y.type,location:J.getAttribLocation(Z,X),locationSize:K}}return Q}function o9(J){return J!==""}function G$(J,Z){let Q=Z.numSpotLightShadows+Z.numSpotLightMaps-Z.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Z.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Z.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Z.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Q).replace(/NUM_RECT_AREA_LIGHTS/g,Z.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Z.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Z.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Z.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Z.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Z.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Z.numPointLightShadows)}function F$(J,Z){return J.replace(/NUM_CLIPPING_PLANES/g,Z.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Z.numClippingPlanes-Z.numClipIntersection)}var rK=/^[ \t]*#include +<([\w\d./]+)>/gm;function kZ(J){return J.replace(rK,eK)}var tK=new Map;function eK(J,Z){let Q=X8[Z];if(Q===void 0){let $=tK.get(Z);if($!==void 0)Q=X8[$],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Z,$);else throw Error("Can not resolve #include <"+Z+">")}return kZ(Q)}var Jq=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function D$(J){return J.replace(Jq,Zq)}function Zq(J,Z,Q,$){let W="";for(let Y=parseInt(Z);Y<parseInt(Q);Y++)W+=$.replace(/\[\s*i\s*\]/g,"[ "+Y+" ]").replace(/UNROLLED_LOOP_INDEX/g,Y);return W}function N$(J){let Z=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Z}function Qq(J){let Z="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===1)Z="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===2)Z="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===3)Z="SHADOWMAP_TYPE_VSM";return Z}function $q(J){let Z="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case 301:case 302:Z="ENVMAP_TYPE_CUBE";break;case 306:Z="ENVMAP_TYPE_CUBE_UV";break}return Z}function Wq(J){let Z="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case 302:Z="ENVMAP_MODE_REFRACTION";break}return Z}function Yq(J){let Z="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case 0:Z="ENVMAP_BLENDING_MULTIPLY";break;case 1:Z="ENVMAP_BLENDING_MIX";break;case 2:Z="ENVMAP_BLENDING_ADD";break}return Z}function Xq(J){let Z=J.envMapCubeUVHeight;if(Z===null)return null;let Q=Math.log2(Z)-2,$=1/Z;return{texelWidth:1/(3*Math.max(Math.pow(2,Q),112)),texelHeight:$,maxMip:Q}}function Kq(J,Z,Q,$){let W=J.getContext(),Y=Q.defines,X=Q.vertexShader,K=Q.fragmentShader,H=Qq(Q),U=$q(Q),q=Wq(Q),G=Yq(Q),V=Xq(Q),D=iK(Q),O=oK(Y),R=W.createProgram(),N,F,C=Q.glslVersion?"#version "+Q.glslVersion+`
`:"";if(Q.isRawShaderMaterial){if(N=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,O].filter(o9).join(`
`),N.length>0)N+=`
`;if(F=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,O].filter(o9).join(`
`),F.length>0)F+=`
`}else N=[N$(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,O,Q.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Q.batching?"#define USE_BATCHING":"",Q.batchingColor?"#define USE_BATCHING_COLOR":"",Q.instancing?"#define USE_INSTANCING":"",Q.instancingColor?"#define USE_INSTANCING_COLOR":"",Q.instancingMorph?"#define USE_INSTANCING_MORPH":"",Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.map?"#define USE_MAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+q:"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.displacementMap?"#define USE_DISPLACEMENTMAP":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.mapUv?"#define MAP_UV "+Q.mapUv:"",Q.alphaMapUv?"#define ALPHAMAP_UV "+Q.alphaMapUv:"",Q.lightMapUv?"#define LIGHTMAP_UV "+Q.lightMapUv:"",Q.aoMapUv?"#define AOMAP_UV "+Q.aoMapUv:"",Q.emissiveMapUv?"#define EMISSIVEMAP_UV "+Q.emissiveMapUv:"",Q.bumpMapUv?"#define BUMPMAP_UV "+Q.bumpMapUv:"",Q.normalMapUv?"#define NORMALMAP_UV "+Q.normalMapUv:"",Q.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Q.displacementMapUv:"",Q.metalnessMapUv?"#define METALNESSMAP_UV "+Q.metalnessMapUv:"",Q.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Q.roughnessMapUv:"",Q.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Q.anisotropyMapUv:"",Q.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Q.clearcoatMapUv:"",Q.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Q.clearcoatNormalMapUv:"",Q.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Q.clearcoatRoughnessMapUv:"",Q.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Q.iridescenceMapUv:"",Q.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Q.iridescenceThicknessMapUv:"",Q.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Q.sheenColorMapUv:"",Q.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Q.sheenRoughnessMapUv:"",Q.specularMapUv?"#define SPECULARMAP_UV "+Q.specularMapUv:"",Q.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Q.specularColorMapUv:"",Q.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Q.specularIntensityMapUv:"",Q.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Q.transmissionMapUv:"",Q.thicknessMapUv?"#define THICKNESSMAP_UV "+Q.thicknessMapUv:"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.flatShading?"#define FLAT_SHADED":"",Q.skinning?"#define USE_SKINNING":"",Q.morphTargets?"#define USE_MORPHTARGETS":"",Q.morphNormals&&Q.flatShading===!1?"#define USE_MORPHNORMALS":"",Q.morphColors?"#define USE_MORPHCOLORS":"",Q.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Q.morphTextureStride:"",Q.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Q.morphTargetsCount:"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+H:"",Q.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(o9).join(`
`),F=[N$(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,O,Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Q.map?"#define USE_MAP":"",Q.matcap?"#define USE_MATCAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+U:"",Q.envMap?"#define "+q:"",Q.envMap?"#define "+G:"",V?"#define CUBEUV_TEXEL_WIDTH "+V.texelWidth:"",V?"#define CUBEUV_TEXEL_HEIGHT "+V.texelHeight:"",V?"#define CUBEUV_MAX_MIP "+V.maxMip+".0":"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoat?"#define USE_CLEARCOAT":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.dispersion?"#define USE_DISPERSION":"",Q.iridescence?"#define USE_IRIDESCENCE":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaTest?"#define USE_ALPHATEST":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.sheen?"#define USE_SHEEN":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors||Q.instancingColor||Q.batchingColor?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.gradientMap?"#define USE_GRADIENTMAP":"",Q.flatShading?"#define FLAT_SHADED":"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+H:"",Q.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Q.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Q.toneMapping!==0?"#define TONE_MAPPING":"",Q.toneMapping!==0?X8.tonemapping_pars_fragment:"",Q.toneMapping!==0?nK("toneMapping",Q.toneMapping):"",Q.dithering?"#define DITHERING":"",Q.opaque?"#define OPAQUE":"",X8.colorspace_pars_fragment,dK("linearToOutputTexel",Q.outputColorSpace),sK(),Q.useDepthPacking?"#define DEPTH_PACKING "+Q.depthPacking:"",`
`].filter(o9).join(`
`);if(X=kZ(X),X=G$(X,Q),X=F$(X,Q),K=kZ(K),K=G$(K,Q),K=F$(K,Q),X=D$(X),K=D$(K),Q.isRawShaderMaterial!==!0)C=`#version 300 es
`,N=[D,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,F=["#define varying in",Q.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",Q.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let E=C+N+X,B=C+F+K,T=H$(W,W.VERTEX_SHADER,E),_=H$(W,W.FRAGMENT_SHADER,B);if(W.attachShader(R,T),W.attachShader(R,_),Q.index0AttributeName!==void 0)W.bindAttribLocation(R,0,Q.index0AttributeName);else if(Q.morphTargets===!0)W.bindAttribLocation(R,0,"position");W.linkProgram(R);function P(w){if(J.debug.checkShaderErrors){let h=W.getProgramInfoLog(R).trim(),b=W.getShaderInfoLog(T).trim(),c=W.getShaderInfoLog(_).trim(),n=!0,t=!0;if(W.getProgramParameter(R,W.LINK_STATUS)===!1)if(n=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,R,T,_);else{let U0=V$(W,T,"vertex"),o=V$(W,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(R,W.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+h+`
`+U0+`
`+o)}else if(h!=="")console.warn("THREE.WebGLProgram: Program Info Log:",h);else if(b===""||c==="")t=!1;if(t)w.diagnostics={runnable:n,programLog:h,vertexShader:{log:b,prefix:N},fragmentShader:{log:c,prefix:F}}}W.deleteShader(T),W.deleteShader(_),v=new t9(W,R),M=aK(W,R)}let v;this.getUniforms=function(){if(v===void 0)P(this);return v};let M;this.getAttributes=function(){if(M===void 0)P(this);return M};let z=Q.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(z===!1)z=W.getProgramParameter(R,uK);return z},this.destroy=function(){$.releaseStatesOfProgram(this),W.deleteProgram(R),this.program=void 0},this.type=Q.shaderType,this.name=Q.shaderName,this.id=mK++,this.cacheKey=Z,this.usedTimes=1,this.program=R,this.vertexShader=T,this.fragmentShader=_,this}var qq=0;class UW{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Z,fragmentShader:Q}=J,$=this._getShaderStage(Z),W=this._getShaderStage(Q),Y=this._getShaderCacheForMaterial(J);if(Y.has($)===!1)Y.add($),$.usedTimes++;if(Y.has(W)===!1)Y.add(W),W.usedTimes++;return this}remove(J){let Z=this.materialCache.get(J);for(let Q of Z)if(Q.usedTimes--,Q.usedTimes===0)this.shaderCache.delete(Q.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Z=this.materialCache,Q=Z.get(J);if(Q===void 0)Q=new Set,Z.set(J,Q);return Q}_getShaderStage(J){let Z=this.shaderCache,Q=Z.get(J);if(Q===void 0)Q=new VW(J),Z.set(J,Q);return Q}}class VW{constructor(J){this.id=qq++,this.code=J,this.usedTimes=0}}function Hq(J,Z,Q,$,W,Y,X){let K=new CJ,H=new UW,U=new Set,q=[],G=W.logarithmicDepthBuffer,V=W.vertexTextures,D=W.precision,O={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(M){if(U.add(M),M===0)return"uv";return`uv${M}`}function N(M,z,w,h,b){let c=h.fog,n=b.geometry,t=M.isMeshStandardMaterial?h.environment:null,U0=(M.isMeshStandardMaterial?Q:Z).get(M.envMap||t),o=!!U0&&U0.mapping===306?U0.image.height:null,X0=O[M.type];if(M.precision!==null){if(D=W.getMaxPrecision(M.precision),D!==M.precision)console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",D,"instead.")}let _0=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,l0=_0!==void 0?_0.length:0,s0=0;if(n.morphAttributes.position!==void 0)s0=1;if(n.morphAttributes.normal!==void 0)s0=2;if(n.morphAttributes.color!==void 0)s0=3;let Y0,R0,m0,y0;if(X0){let F8=b5[X0];Y0=F8.vertexShader,R0=F8.fragmentShader}else Y0=M.vertexShader,R0=M.fragmentShader,H.update(M),m0=H.getVertexShaderID(M),y0=H.getFragmentShaderID(M);let P0=J.getRenderTarget(),n0=J.state.buffers.depth.getReversed(),J8=b.isInstancedMesh===!0,i0=b.isBatchedMesh===!0,D0=!!M.map,L0=!!M.matcap,y=!!U0,x0=!!M.aoMap,M0=!!M.lightMap,g0=!!M.bumpMap,O0=!!M.normalMap,Q0=!!M.displacementMap,q0=!!M.emissiveMap,W0=!!M.metalnessMap,S=!!M.roughnessMap,L=M.anisotropy>0,u=M.clearcoat>0,e=M.dispersion>0,Z0=M.iridescence>0,J0=M.sheen>0,b0=M.transmission>0,k0=L&&!!M.anisotropyMap,A0=u&&!!M.clearcoatMap,a0=u&&!!M.clearcoatNormalMap,B0=u&&!!M.clearcoatRoughnessMap,f0=Z0&&!!M.iridescenceMap,Y8=Z0&&!!M.iridescenceThicknessMap,c0=J0&&!!M.sheenColorMap,w0=J0&&!!M.sheenRoughnessMap,t0=!!M.specularMap,Z8=!!M.specularColorMap,L8=!!M.specularIntensityMap,p=b0&&!!M.transmissionMap,z0=b0&&!!M.thicknessMap,H0=!!M.gradientMap,G0=!!M.alphaMap,v0=M.alphaTest>0,j0=!!M.alphaHash,Q8=!!M.extensions,w8=0;if(M.toneMapped){if(P0===null||P0.isXRRenderTarget===!0)w8=J.toneMapping}let f8={shaderID:X0,shaderType:M.type,shaderName:M.name,vertexShader:Y0,fragmentShader:R0,defines:M.defines,customVertexShaderID:m0,customFragmentShaderID:y0,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:D,batching:i0,batchingColor:i0&&b._colorsTexture!==null,instancing:J8,instancingColor:J8&&b.instanceColor!==null,instancingMorph:J8&&b.morphTexture!==null,supportsVertexTextures:V,outputColorSpace:P0===null?J.outputColorSpace:P0.isXRRenderTarget===!0?P0.texture.colorSpace:"srgb-linear",alphaToCoverage:!!M.alphaToCoverage,map:D0,matcap:L0,envMap:y,envMapMode:y&&U0.mapping,envMapCubeUVHeight:o,aoMap:x0,lightMap:M0,bumpMap:g0,normalMap:O0,displacementMap:V&&Q0,emissiveMap:q0,normalMapObjectSpace:O0&&M.normalMapType===1,normalMapTangentSpace:O0&&M.normalMapType===0,metalnessMap:W0,roughnessMap:S,anisotropy:L,anisotropyMap:k0,clearcoat:u,clearcoatMap:A0,clearcoatNormalMap:a0,clearcoatRoughnessMap:B0,dispersion:e,iridescence:Z0,iridescenceMap:f0,iridescenceThicknessMap:Y8,sheen:J0,sheenColorMap:c0,sheenRoughnessMap:w0,specularMap:t0,specularColorMap:Z8,specularIntensityMap:L8,transmission:b0,transmissionMap:p,thicknessMap:z0,gradientMap:H0,opaque:M.transparent===!1&&M.blending===1&&M.alphaToCoverage===!1,alphaMap:G0,alphaTest:v0,alphaHash:j0,combine:M.combine,mapUv:D0&&R(M.map.channel),aoMapUv:x0&&R(M.aoMap.channel),lightMapUv:M0&&R(M.lightMap.channel),bumpMapUv:g0&&R(M.bumpMap.channel),normalMapUv:O0&&R(M.normalMap.channel),displacementMapUv:Q0&&R(M.displacementMap.channel),emissiveMapUv:q0&&R(M.emissiveMap.channel),metalnessMapUv:W0&&R(M.metalnessMap.channel),roughnessMapUv:S&&R(M.roughnessMap.channel),anisotropyMapUv:k0&&R(M.anisotropyMap.channel),clearcoatMapUv:A0&&R(M.clearcoatMap.channel),clearcoatNormalMapUv:a0&&R(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B0&&R(M.clearcoatRoughnessMap.channel),iridescenceMapUv:f0&&R(M.iridescenceMap.channel),iridescenceThicknessMapUv:Y8&&R(M.iridescenceThicknessMap.channel),sheenColorMapUv:c0&&R(M.sheenColorMap.channel),sheenRoughnessMapUv:w0&&R(M.sheenRoughnessMap.channel),specularMapUv:t0&&R(M.specularMap.channel),specularColorMapUv:Z8&&R(M.specularColorMap.channel),specularIntensityMapUv:L8&&R(M.specularIntensityMap.channel),transmissionMapUv:p&&R(M.transmissionMap.channel),thicknessMapUv:z0&&R(M.thicknessMap.channel),alphaMapUv:G0&&R(M.alphaMap.channel),vertexTangents:!!n.attributes.tangent&&(O0||L),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!n.attributes.uv&&(D0||G0),fog:!!c,useFog:M.fog===!0,fogExp2:!!c&&c.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:G,reverseDepthBuffer:n0,skinning:b.isSkinnedMesh===!0,morphTargets:n.morphAttributes.position!==void 0,morphNormals:n.morphAttributes.normal!==void 0,morphColors:n.morphAttributes.color!==void 0,morphTargetsCount:l0,morphTextureStride:s0,numDirLights:z.directional.length,numPointLights:z.point.length,numSpotLights:z.spot.length,numSpotLightMaps:z.spotLightMap.length,numRectAreaLights:z.rectArea.length,numHemiLights:z.hemi.length,numDirLightShadows:z.directionalShadowMap.length,numPointLightShadows:z.pointShadowMap.length,numSpotLightShadows:z.spotShadowMap.length,numSpotLightShadowsWithMaps:z.numSpotLightShadowsWithMaps,numLightProbes:z.numLightProbes,numClippingPlanes:X.numPlanes,numClipIntersection:X.numIntersection,dithering:M.dithering,shadowMapEnabled:J.shadowMap.enabled&&w.length>0,shadowMapType:J.shadowMap.type,toneMapping:w8,decodeVideoTexture:D0&&M.map.isVideoTexture===!0&&G8.getTransfer(M.map.colorSpace)==="srgb",decodeVideoTextureEmissive:q0&&M.emissiveMap.isVideoTexture===!0&&G8.getTransfer(M.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===2,flipSided:M.side===1,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Q8&&M.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q8&&M.extensions.multiDraw===!0||i0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return f8.vertexUv1s=U.has(1),f8.vertexUv2s=U.has(2),f8.vertexUv3s=U.has(3),U.clear(),f8}function F(M){let z=[];if(M.shaderID)z.push(M.shaderID);else z.push(M.customVertexShaderID),z.push(M.customFragmentShaderID);if(M.defines!==void 0)for(let w in M.defines)z.push(w),z.push(M.defines[w]);if(M.isRawShaderMaterial===!1)C(z,M),E(z,M),z.push(J.outputColorSpace);return z.push(M.customProgramCacheKey),z.join()}function C(M,z){M.push(z.precision),M.push(z.outputColorSpace),M.push(z.envMapMode),M.push(z.envMapCubeUVHeight),M.push(z.mapUv),M.push(z.alphaMapUv),M.push(z.lightMapUv),M.push(z.aoMapUv),M.push(z.bumpMapUv),M.push(z.normalMapUv),M.push(z.displacementMapUv),M.push(z.emissiveMapUv),M.push(z.metalnessMapUv),M.push(z.roughnessMapUv),M.push(z.anisotropyMapUv),M.push(z.clearcoatMapUv),M.push(z.clearcoatNormalMapUv),M.push(z.clearcoatRoughnessMapUv),M.push(z.iridescenceMapUv),M.push(z.iridescenceThicknessMapUv),M.push(z.sheenColorMapUv),M.push(z.sheenRoughnessMapUv),M.push(z.specularMapUv),M.push(z.specularColorMapUv),M.push(z.specularIntensityMapUv),M.push(z.transmissionMapUv),M.push(z.thicknessMapUv),M.push(z.combine),M.push(z.fogExp2),M.push(z.sizeAttenuation),M.push(z.morphTargetsCount),M.push(z.morphAttributeCount),M.push(z.numDirLights),M.push(z.numPointLights),M.push(z.numSpotLights),M.push(z.numSpotLightMaps),M.push(z.numHemiLights),M.push(z.numRectAreaLights),M.push(z.numDirLightShadows),M.push(z.numPointLightShadows),M.push(z.numSpotLightShadows),M.push(z.numSpotLightShadowsWithMaps),M.push(z.numLightProbes),M.push(z.shadowMapType),M.push(z.toneMapping),M.push(z.numClippingPlanes),M.push(z.numClipIntersection),M.push(z.depthPacking)}function E(M,z){if(K.disableAll(),z.supportsVertexTextures)K.enable(0);if(z.instancing)K.enable(1);if(z.instancingColor)K.enable(2);if(z.instancingMorph)K.enable(3);if(z.matcap)K.enable(4);if(z.envMap)K.enable(5);if(z.normalMapObjectSpace)K.enable(6);if(z.normalMapTangentSpace)K.enable(7);if(z.clearcoat)K.enable(8);if(z.iridescence)K.enable(9);if(z.alphaTest)K.enable(10);if(z.vertexColors)K.enable(11);if(z.vertexAlphas)K.enable(12);if(z.vertexUv1s)K.enable(13);if(z.vertexUv2s)K.enable(14);if(z.vertexUv3s)K.enable(15);if(z.vertexTangents)K.enable(16);if(z.anisotropy)K.enable(17);if(z.alphaHash)K.enable(18);if(z.batching)K.enable(19);if(z.dispersion)K.enable(20);if(z.batchingColor)K.enable(21);if(M.push(K.mask),K.disableAll(),z.fog)K.enable(0);if(z.useFog)K.enable(1);if(z.flatShading)K.enable(2);if(z.logarithmicDepthBuffer)K.enable(3);if(z.reverseDepthBuffer)K.enable(4);if(z.skinning)K.enable(5);if(z.morphTargets)K.enable(6);if(z.morphNormals)K.enable(7);if(z.morphColors)K.enable(8);if(z.premultipliedAlpha)K.enable(9);if(z.shadowMapEnabled)K.enable(10);if(z.doubleSided)K.enable(11);if(z.flipSided)K.enable(12);if(z.useDepthPacking)K.enable(13);if(z.dithering)K.enable(14);if(z.transmission)K.enable(15);if(z.sheen)K.enable(16);if(z.opaque)K.enable(17);if(z.pointsUvs)K.enable(18);if(z.decodeVideoTexture)K.enable(19);if(z.decodeVideoTextureEmissive)K.enable(20);if(z.alphaToCoverage)K.enable(21);M.push(K.mask)}function B(M){let z=O[M.type],w;if(z){let h=b5[z];w=N6.clone(h.uniforms)}else w=M.uniforms;return w}function T(M,z){let w;for(let h=0,b=q.length;h<b;h++){let c=q[h];if(c.cacheKey===z){w=c,++w.usedTimes;break}}if(w===void 0)w=new Kq(J,z,M,Y),q.push(w);return w}function _(M){if(--M.usedTimes===0){let z=q.indexOf(M);q[z]=q[q.length-1],q.pop(),M.destroy()}}function P(M){H.remove(M)}function v(){H.dispose()}return{getParameters:N,getProgramCacheKey:F,getUniforms:B,acquireProgram:T,releaseProgram:_,releaseShaderCache:P,programs:q,dispose:v}}function Uq(){let J=new WeakMap;function Z(X){return J.has(X)}function Q(X){let K=J.get(X);if(K===void 0)K={},J.set(X,K);return K}function $(X){J.delete(X)}function W(X,K,H){J.get(X)[K]=H}function Y(){J=new WeakMap}return{has:Z,get:Q,remove:$,update:W,dispose:Y}}function Vq(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.material.id!==Z.material.id)return J.material.id-Z.material.id;else if(J.z!==Z.z)return J.z-Z.z;else return J.id-Z.id}function E$(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.z!==Z.z)return Z.z-J.z;else return J.id-Z.id}function O$(){let J=[],Z=0,Q=[],$=[],W=[];function Y(){Z=0,Q.length=0,$.length=0,W.length=0}function X(G,V,D,O,R,N){let F=J[Z];if(F===void 0)F={id:G.id,object:G,geometry:V,material:D,groupOrder:O,renderOrder:G.renderOrder,z:R,group:N},J[Z]=F;else F.id=G.id,F.object=G,F.geometry=V,F.material=D,F.groupOrder=O,F.renderOrder=G.renderOrder,F.z=R,F.group=N;return Z++,F}function K(G,V,D,O,R,N){let F=X(G,V,D,O,R,N);if(D.transmission>0)$.push(F);else if(D.transparent===!0)W.push(F);else Q.push(F)}function H(G,V,D,O,R,N){let F=X(G,V,D,O,R,N);if(D.transmission>0)$.unshift(F);else if(D.transparent===!0)W.unshift(F);else Q.unshift(F)}function U(G,V){if(Q.length>1)Q.sort(G||Vq);if($.length>1)$.sort(V||E$);if(W.length>1)W.sort(V||E$)}function q(){for(let G=Z,V=J.length;G<V;G++){let D=J[G];if(D.id===null)break;D.id=null,D.object=null,D.geometry=null,D.material=null,D.group=null}}return{opaque:Q,transmissive:$,transparent:W,init:Y,push:K,unshift:H,finish:q,sort:U}}function Gq(){let J=new WeakMap;function Z($,W){let Y=J.get($),X;if(Y===void 0)X=new O$,J.set($,[X]);else if(W>=Y.length)X=new O$,Y.push(X);else X=Y[W];return X}function Q(){J=new WeakMap}return{get:Z,dispose:Q}}function Fq(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let Q;switch(Z.type){case"DirectionalLight":Q={direction:new I,color:new K0};break;case"SpotLight":Q={position:new I,direction:new I,color:new K0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Q={position:new I,color:new K0,distance:0,decay:0};break;case"HemisphereLight":Q={direction:new I,skyColor:new K0,groundColor:new K0};break;case"RectAreaLight":Q={color:new K0,position:new I,halfWidth:new I,halfHeight:new I};break}return J[Z.id]=Q,Q}}}function Dq(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let Q;switch(Z.type){case"DirectionalLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $0};break;case"SpotLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $0};break;case"PointLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Z.id]=Q,Q}}}var Nq=0;function Eq(J,Z){return(Z.castShadow?2:0)-(J.castShadow?2:0)+(Z.map?1:0)-(J.map?1:0)}function Oq(J){let Z=new Fq,Q=Dq(),$={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)$.probe.push(new I);let W=new I,Y=new D8,X=new D8;function K(U){let q=0,G=0,V=0;for(let M=0;M<9;M++)$.probe[M].set(0,0,0);let D=0,O=0,R=0,N=0,F=0,C=0,E=0,B=0,T=0,_=0,P=0;U.sort(Eq);for(let M=0,z=U.length;M<z;M++){let w=U[M],h=w.color,b=w.intensity,c=w.distance,n=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)q+=h.r*b,G+=h.g*b,V+=h.b*b;else if(w.isLightProbe){for(let t=0;t<9;t++)$.probe[t].addScaledVector(w.sh.coefficients[t],b);P++}else if(w.isDirectionalLight){let t=Z.get(w);if(t.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let U0=w.shadow,o=Q.get(w);o.shadowIntensity=U0.intensity,o.shadowBias=U0.bias,o.shadowNormalBias=U0.normalBias,o.shadowRadius=U0.radius,o.shadowMapSize=U0.mapSize,$.directionalShadow[D]=o,$.directionalShadowMap[D]=n,$.directionalShadowMatrix[D]=w.shadow.matrix,C++}$.directional[D]=t,D++}else if(w.isSpotLight){let t=Z.get(w);t.position.setFromMatrixPosition(w.matrixWorld),t.color.copy(h).multiplyScalar(b),t.distance=c,t.coneCos=Math.cos(w.angle),t.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),t.decay=w.decay,$.spot[R]=t;let U0=w.shadow;if(w.map){if($.spotLightMap[T]=w.map,T++,U0.updateMatrices(w),w.castShadow)_++}if($.spotLightMatrix[R]=U0.matrix,w.castShadow){let o=Q.get(w);o.shadowIntensity=U0.intensity,o.shadowBias=U0.bias,o.shadowNormalBias=U0.normalBias,o.shadowRadius=U0.radius,o.shadowMapSize=U0.mapSize,$.spotShadow[R]=o,$.spotShadowMap[R]=n,B++}R++}else if(w.isRectAreaLight){let t=Z.get(w);t.color.copy(h).multiplyScalar(b),t.halfWidth.set(w.width*0.5,0,0),t.halfHeight.set(0,w.height*0.5,0),$.rectArea[N]=t,N++}else if(w.isPointLight){let t=Z.get(w);if(t.color.copy(w.color).multiplyScalar(w.intensity),t.distance=w.distance,t.decay=w.decay,w.castShadow){let U0=w.shadow,o=Q.get(w);o.shadowIntensity=U0.intensity,o.shadowBias=U0.bias,o.shadowNormalBias=U0.normalBias,o.shadowRadius=U0.radius,o.shadowMapSize=U0.mapSize,o.shadowCameraNear=U0.camera.near,o.shadowCameraFar=U0.camera.far,$.pointShadow[O]=o,$.pointShadowMap[O]=n,$.pointShadowMatrix[O]=w.shadow.matrix,E++}$.point[O]=t,O++}else if(w.isHemisphereLight){let t=Z.get(w);t.skyColor.copy(w.color).multiplyScalar(b),t.groundColor.copy(w.groundColor).multiplyScalar(b),$.hemi[F]=t,F++}}if(N>0)if(J.has("OES_texture_float_linear")===!0)$.rectAreaLTC1=T0.LTC_FLOAT_1,$.rectAreaLTC2=T0.LTC_FLOAT_2;else $.rectAreaLTC1=T0.LTC_HALF_1,$.rectAreaLTC2=T0.LTC_HALF_2;$.ambient[0]=q,$.ambient[1]=G,$.ambient[2]=V;let v=$.hash;if(v.directionalLength!==D||v.pointLength!==O||v.spotLength!==R||v.rectAreaLength!==N||v.hemiLength!==F||v.numDirectionalShadows!==C||v.numPointShadows!==E||v.numSpotShadows!==B||v.numSpotMaps!==T||v.numLightProbes!==P)$.directional.length=D,$.spot.length=R,$.rectArea.length=N,$.point.length=O,$.hemi.length=F,$.directionalShadow.length=C,$.directionalShadowMap.length=C,$.pointShadow.length=E,$.pointShadowMap.length=E,$.spotShadow.length=B,$.spotShadowMap.length=B,$.directionalShadowMatrix.length=C,$.pointShadowMatrix.length=E,$.spotLightMatrix.length=B+T-_,$.spotLightMap.length=T,$.numSpotLightShadowsWithMaps=_,$.numLightProbes=P,v.directionalLength=D,v.pointLength=O,v.spotLength=R,v.rectAreaLength=N,v.hemiLength=F,v.numDirectionalShadows=C,v.numPointShadows=E,v.numSpotShadows=B,v.numSpotMaps=T,v.numLightProbes=P,$.version=Nq++}function H(U,q){let G=0,V=0,D=0,O=0,R=0,N=q.matrixWorldInverse;for(let F=0,C=U.length;F<C;F++){let E=U[F];if(E.isDirectionalLight){let B=$.directional[G];B.direction.setFromMatrixPosition(E.matrixWorld),W.setFromMatrixPosition(E.target.matrixWorld),B.direction.sub(W),B.direction.transformDirection(N),G++}else if(E.isSpotLight){let B=$.spot[D];B.position.setFromMatrixPosition(E.matrixWorld),B.position.applyMatrix4(N),B.direction.setFromMatrixPosition(E.matrixWorld),W.setFromMatrixPosition(E.target.matrixWorld),B.direction.sub(W),B.direction.transformDirection(N),D++}else if(E.isRectAreaLight){let B=$.rectArea[O];B.position.setFromMatrixPosition(E.matrixWorld),B.position.applyMatrix4(N),X.identity(),Y.copy(E.matrixWorld),Y.premultiply(N),X.extractRotation(Y),B.halfWidth.set(E.width*0.5,0,0),B.halfHeight.set(0,E.height*0.5,0),B.halfWidth.applyMatrix4(X),B.halfHeight.applyMatrix4(X),O++}else if(E.isPointLight){let B=$.point[V];B.position.setFromMatrixPosition(E.matrixWorld),B.position.applyMatrix4(N),V++}else if(E.isHemisphereLight){let B=$.hemi[R];B.direction.setFromMatrixPosition(E.matrixWorld),B.direction.transformDirection(N),R++}}}return{setup:K,setupView:H,state:$}}function R$(J){let Z=new Oq(J),Q=[],$=[];function W(q){U.camera=q,Q.length=0,$.length=0}function Y(q){Q.push(q)}function X(q){$.push(q)}function K(){Z.setup(Q)}function H(q){Z.setupView(Q,q)}let U={lightsArray:Q,shadowsArray:$,camera:null,lights:Z,transmissionRenderTarget:{}};return{init:W,state:U,setupLights:K,setupLightsView:H,pushLight:Y,pushShadow:X}}function Rq(J){let Z=new WeakMap;function Q(W,Y=0){let X=Z.get(W),K;if(X===void 0)K=new R$(J),Z.set(W,[K]);else if(Y>=X.length)K=new R$(J),X.push(K);else K=X[Y];return K}function $(){Z=new WeakMap}return{get:Q,dispose:$}}class GW extends t5{static get type(){return"MeshDepthMaterial"}constructor(J){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class FW extends t5{static get type(){return"MeshDistanceMaterial"}constructor(J){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}var Mq=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zq=`uniform sampler2D shadow_pass;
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
}`;function Bq(J,Z,Q){let $=new PJ,W=new $0,Y=new $0,X=new z8,K=new GW({depthPacking:3201}),H=new FW,U={},q=Q.maxTextureSize,G={[0]:1,[1]:0,[2]:2},V=new x8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $0},radius:{value:4}},vertexShader:Mq,fragmentShader:zq}),D=V.clone();D.defines.HORIZONTAL_PASS=1;let O=new E8;O.setAttribute("position",new T8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new s(O,V),N=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let F=this.type;this.render=function(_,P,v){if(N.enabled===!1)return;if(N.autoUpdate===!1&&N.needsUpdate===!1)return;if(_.length===0)return;let M=J.getRenderTarget(),z=J.getActiveCubeFace(),w=J.getActiveMipmapLevel(),h=J.state;h.setBlending(0),h.buffers.color.setClear(1,1,1,1),h.buffers.depth.setTest(!0),h.setScissorTest(!1);let b=F!==3&&this.type===3,c=F===3&&this.type!==3;for(let n=0,t=_.length;n<t;n++){let U0=_[n],o=U0.shadow;if(o===void 0){console.warn("THREE.WebGLShadowMap:",U0,"has no shadow.");continue}if(o.autoUpdate===!1&&o.needsUpdate===!1)continue;W.copy(o.mapSize);let X0=o.getFrameExtents();if(W.multiply(X0),Y.copy(o.mapSize),W.x>q||W.y>q){if(W.x>q)Y.x=Math.floor(q/X0.x),W.x=Y.x*X0.x,o.mapSize.x=Y.x;if(W.y>q)Y.y=Math.floor(q/X0.y),W.y=Y.y*X0.y,o.mapSize.y=Y.y}if(o.map===null||b===!0||c===!0){let l0=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(o.map!==null)o.map.dispose();o.map=new J5(W.x,W.y,l0),o.map.texture.name=U0.name+".shadowMap",o.camera.updateProjectionMatrix()}J.setRenderTarget(o.map),J.clear();let _0=o.getViewportCount();for(let l0=0;l0<_0;l0++){let s0=o.getViewport(l0);X.set(Y.x*s0.x,Y.y*s0.y,Y.x*s0.z,Y.y*s0.w),h.viewport(X),o.updateMatrices(U0,l0),$=o.getFrustum(),B(P,v,o.camera,U0,this.type)}if(o.isPointLightShadow!==!0&&this.type===3)C(o,v);o.needsUpdate=!1}F=this.type,N.needsUpdate=!1,J.setRenderTarget(M,z,w)};function C(_,P){let v=Z.update(R);if(V.defines.VSM_SAMPLES!==_.blurSamples)V.defines.VSM_SAMPLES=_.blurSamples,D.defines.VSM_SAMPLES=_.blurSamples,V.needsUpdate=!0,D.needsUpdate=!0;if(_.mapPass===null)_.mapPass=new J5(W.x,W.y);V.uniforms.shadow_pass.value=_.map.texture,V.uniforms.resolution.value=_.mapSize,V.uniforms.radius.value=_.radius,J.setRenderTarget(_.mapPass),J.clear(),J.renderBufferDirect(P,null,v,V,R,null),D.uniforms.shadow_pass.value=_.mapPass.texture,D.uniforms.resolution.value=_.mapSize,D.uniforms.radius.value=_.radius,J.setRenderTarget(_.map),J.clear(),J.renderBufferDirect(P,null,v,D,R,null)}function E(_,P,v,M){let z=null,w=v.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(w!==void 0)z=w;else if(z=v.isPointLight===!0?H:K,J.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let h=z.uuid,b=P.uuid,c=U[h];if(c===void 0)c={},U[h]=c;let n=c[b];if(n===void 0)n=z.clone(),c[b]=n,P.addEventListener("dispose",T);z=n}if(z.visible=P.visible,z.wireframe=P.wireframe,M===3)z.side=P.shadowSide!==null?P.shadowSide:P.side;else z.side=P.shadowSide!==null?P.shadowSide:G[P.side];if(z.alphaMap=P.alphaMap,z.alphaTest=P.alphaTest,z.map=P.map,z.clipShadows=P.clipShadows,z.clippingPlanes=P.clippingPlanes,z.clipIntersection=P.clipIntersection,z.displacementMap=P.displacementMap,z.displacementScale=P.displacementScale,z.displacementBias=P.displacementBias,z.wireframeLinewidth=P.wireframeLinewidth,z.linewidth=P.linewidth,v.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let h=J.properties.get(z);h.light=v}return z}function B(_,P,v,M,z){if(_.visible===!1)return;if(_.layers.test(P.layers)&&(_.isMesh||_.isLine||_.isPoints)){if((_.castShadow||_.receiveShadow&&z===3)&&(!_.frustumCulled||$.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,_.matrixWorld);let b=Z.update(_),c=_.material;if(Array.isArray(c)){let n=b.groups;for(let t=0,U0=n.length;t<U0;t++){let o=n[t],X0=c[o.materialIndex];if(X0&&X0.visible){let _0=E(_,X0,M,z);_.onBeforeShadow(J,_,P,v,b,_0,o),J.renderBufferDirect(v,null,b,_0,_,o),_.onAfterShadow(J,_,P,v,b,_0,o)}}}else if(c.visible){let n=E(_,c,M,z);_.onBeforeShadow(J,_,P,v,b,n,null),J.renderBufferDirect(v,null,b,n,_,null),_.onAfterShadow(J,_,P,v,b,n,null)}}}let h=_.children;for(let b=0,c=h.length;b<c;b++)B(h[b],P,v,M,z)}function T(_){_.target.removeEventListener("dispose",T);for(let v in U){let M=U[v],z=_.target.uuid;if(z in M)M[z].dispose(),delete M[z]}}}var _q={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function Lq(J,Z){function Q(){let p=!1,z0=new z8,H0=null,G0=new z8(0,0,0,0);return{setMask:function(v0){if(H0!==v0&&!p)J.colorMask(v0,v0,v0,v0),H0=v0},setLocked:function(v0){p=v0},setClear:function(v0,j0,Q8,w8,f8){if(f8===!0)v0*=w8,j0*=w8,Q8*=w8;if(z0.set(v0,j0,Q8,w8),G0.equals(z0)===!1)J.clearColor(v0,j0,Q8,w8),G0.copy(z0)},reset:function(){p=!1,H0=null,G0.set(-1,0,0,0)}}}function $(){let p=!1,z0=!1,H0=null,G0=null,v0=null;return{setReversed:function(j0){if(z0!==j0){let Q8=Z.get("EXT_clip_control");if(z0)Q8.clipControlEXT(Q8.LOWER_LEFT_EXT,Q8.ZERO_TO_ONE_EXT);else Q8.clipControlEXT(Q8.LOWER_LEFT_EXT,Q8.NEGATIVE_ONE_TO_ONE_EXT);let w8=v0;v0=null,this.setClear(w8)}z0=j0},getReversed:function(){return z0},setTest:function(j0){if(j0)P0(J.DEPTH_TEST);else n0(J.DEPTH_TEST)},setMask:function(j0){if(H0!==j0&&!p)J.depthMask(j0),H0=j0},setFunc:function(j0){if(z0)j0=_q[j0];if(G0!==j0){switch(j0){case 0:J.depthFunc(J.NEVER);break;case 1:J.depthFunc(J.ALWAYS);break;case 2:J.depthFunc(J.LESS);break;case 3:J.depthFunc(J.LEQUAL);break;case 4:J.depthFunc(J.EQUAL);break;case 5:J.depthFunc(J.GEQUAL);break;case 6:J.depthFunc(J.GREATER);break;case 7:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}G0=j0}},setLocked:function(j0){p=j0},setClear:function(j0){if(v0!==j0){if(z0)j0=1-j0;J.clearDepth(j0),v0=j0}},reset:function(){p=!1,H0=null,G0=null,v0=null,z0=!1}}}function W(){let p=!1,z0=null,H0=null,G0=null,v0=null,j0=null,Q8=null,w8=null,f8=null;return{setTest:function(F8){if(!p)if(F8)P0(J.STENCIL_TEST);else n0(J.STENCIL_TEST)},setMask:function(F8){if(z0!==F8&&!p)J.stencilMask(F8),z0=F8},setFunc:function(F8,I5,R5){if(H0!==F8||G0!==I5||v0!==R5)J.stencilFunc(F8,I5,R5),H0=F8,G0=I5,v0=R5},setOp:function(F8,I5,R5){if(j0!==F8||Q8!==I5||w8!==R5)J.stencilOp(F8,I5,R5),j0=F8,Q8=I5,w8=R5},setLocked:function(F8){p=F8},setClear:function(F8){if(f8!==F8)J.clearStencil(F8),f8=F8},reset:function(){p=!1,z0=null,H0=null,G0=null,v0=null,j0=null,Q8=null,w8=null,f8=null}}}let Y=new Q,X=new $,K=new W,H=new WeakMap,U=new WeakMap,q={},G={},V=new WeakMap,D=[],O=null,R=!1,N=null,F=null,C=null,E=null,B=null,T=null,_=null,P=new K0(0,0,0),v=0,M=!1,z=null,w=null,h=null,b=null,c=null,n=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),t=!1,U0=0,o=J.getParameter(J.VERSION);if(o.indexOf("WebGL")!==-1)U0=parseFloat(/^WebGL (\d)/.exec(o)[1]),t=U0>=1;else if(o.indexOf("OpenGL ES")!==-1)U0=parseFloat(/^OpenGL ES (\d)/.exec(o)[1]),t=U0>=2;let X0=null,_0={},l0=J.getParameter(J.SCISSOR_BOX),s0=J.getParameter(J.VIEWPORT),Y0=new z8().fromArray(l0),R0=new z8().fromArray(s0);function m0(p,z0,H0,G0){let v0=new Uint8Array(4),j0=J.createTexture();J.bindTexture(p,j0),J.texParameteri(p,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(p,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let Q8=0;Q8<H0;Q8++)if(p===J.TEXTURE_3D||p===J.TEXTURE_2D_ARRAY)J.texImage3D(z0,0,J.RGBA,1,1,G0,0,J.RGBA,J.UNSIGNED_BYTE,v0);else J.texImage2D(z0+Q8,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,v0);return j0}let y0={};y0[J.TEXTURE_2D]=m0(J.TEXTURE_2D,J.TEXTURE_2D,1),y0[J.TEXTURE_CUBE_MAP]=m0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),y0[J.TEXTURE_2D_ARRAY]=m0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),y0[J.TEXTURE_3D]=m0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),Y.setClear(0,0,0,1),X.setClear(1),K.setClear(0),P0(J.DEPTH_TEST),X.setFunc(3),g0(!1),O0(1),P0(J.CULL_FACE),x0(0);function P0(p){if(q[p]!==!0)J.enable(p),q[p]=!0}function n0(p){if(q[p]!==!1)J.disable(p),q[p]=!1}function J8(p,z0){if(G[p]!==z0){if(J.bindFramebuffer(p,z0),G[p]=z0,p===J.DRAW_FRAMEBUFFER)G[J.FRAMEBUFFER]=z0;if(p===J.FRAMEBUFFER)G[J.DRAW_FRAMEBUFFER]=z0;return!0}return!1}function i0(p,z0){let H0=D,G0=!1;if(p){if(H0=V.get(z0),H0===void 0)H0=[],V.set(z0,H0);let v0=p.textures;if(H0.length!==v0.length||H0[0]!==J.COLOR_ATTACHMENT0){for(let j0=0,Q8=v0.length;j0<Q8;j0++)H0[j0]=J.COLOR_ATTACHMENT0+j0;H0.length=v0.length,G0=!0}}else if(H0[0]!==J.BACK)H0[0]=J.BACK,G0=!0;if(G0)J.drawBuffers(H0)}function D0(p){if(O!==p)return J.useProgram(p),O=p,!0;return!1}let L0={[100]:J.FUNC_ADD,[101]:J.FUNC_SUBTRACT,[102]:J.FUNC_REVERSE_SUBTRACT};L0[103]=J.MIN,L0[104]=J.MAX;let y={[200]:J.ZERO,[201]:J.ONE,[202]:J.SRC_COLOR,[204]:J.SRC_ALPHA,[210]:J.SRC_ALPHA_SATURATE,[208]:J.DST_COLOR,[206]:J.DST_ALPHA,[203]:J.ONE_MINUS_SRC_COLOR,[205]:J.ONE_MINUS_SRC_ALPHA,[209]:J.ONE_MINUS_DST_COLOR,[207]:J.ONE_MINUS_DST_ALPHA,[211]:J.CONSTANT_COLOR,[212]:J.ONE_MINUS_CONSTANT_COLOR,[213]:J.CONSTANT_ALPHA,[214]:J.ONE_MINUS_CONSTANT_ALPHA};function x0(p,z0,H0,G0,v0,j0,Q8,w8,f8,F8){if(p===0){if(R===!0)n0(J.BLEND),R=!1;return}if(R===!1)P0(J.BLEND),R=!0;if(p!==5){if(p!==N||F8!==M){if(F!==100||B!==100)J.blendEquation(J.FUNC_ADD),F=100,B=100;if(F8)switch(p){case 1:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.ONE,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",p);break}else switch(p){case 1:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",p);break}C=null,E=null,T=null,_=null,P.set(0,0,0),v=0,N=p,M=F8}return}if(v0=v0||z0,j0=j0||H0,Q8=Q8||G0,z0!==F||v0!==B)J.blendEquationSeparate(L0[z0],L0[v0]),F=z0,B=v0;if(H0!==C||G0!==E||j0!==T||Q8!==_)J.blendFuncSeparate(y[H0],y[G0],y[j0],y[Q8]),C=H0,E=G0,T=j0,_=Q8;if(w8.equals(P)===!1||f8!==v)J.blendColor(w8.r,w8.g,w8.b,f8),P.copy(w8),v=f8;N=p,M=!1}function M0(p,z0){p.side===2?n0(J.CULL_FACE):P0(J.CULL_FACE);let H0=p.side===1;if(z0)H0=!H0;g0(H0),p.blending===1&&p.transparent===!1?x0(0):x0(p.blending,p.blendEquation,p.blendSrc,p.blendDst,p.blendEquationAlpha,p.blendSrcAlpha,p.blendDstAlpha,p.blendColor,p.blendAlpha,p.premultipliedAlpha),X.setFunc(p.depthFunc),X.setTest(p.depthTest),X.setMask(p.depthWrite),Y.setMask(p.colorWrite);let G0=p.stencilWrite;if(K.setTest(G0),G0)K.setMask(p.stencilWriteMask),K.setFunc(p.stencilFunc,p.stencilRef,p.stencilFuncMask),K.setOp(p.stencilFail,p.stencilZFail,p.stencilZPass);q0(p.polygonOffset,p.polygonOffsetFactor,p.polygonOffsetUnits),p.alphaToCoverage===!0?P0(J.SAMPLE_ALPHA_TO_COVERAGE):n0(J.SAMPLE_ALPHA_TO_COVERAGE)}function g0(p){if(z!==p){if(p)J.frontFace(J.CW);else J.frontFace(J.CCW);z=p}}function O0(p){if(p!==0){if(P0(J.CULL_FACE),p!==w)if(p===1)J.cullFace(J.BACK);else if(p===2)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else n0(J.CULL_FACE);w=p}function Q0(p){if(p!==h){if(t)J.lineWidth(p);h=p}}function q0(p,z0,H0){if(p){if(P0(J.POLYGON_OFFSET_FILL),b!==z0||c!==H0)J.polygonOffset(z0,H0),b=z0,c=H0}else n0(J.POLYGON_OFFSET_FILL)}function W0(p){if(p)P0(J.SCISSOR_TEST);else n0(J.SCISSOR_TEST)}function S(p){if(p===void 0)p=J.TEXTURE0+n-1;if(X0!==p)J.activeTexture(p),X0=p}function L(p,z0,H0){if(H0===void 0)if(X0===null)H0=J.TEXTURE0+n-1;else H0=X0;let G0=_0[H0];if(G0===void 0)G0={type:void 0,texture:void 0},_0[H0]=G0;if(G0.type!==p||G0.texture!==z0){if(X0!==H0)J.activeTexture(H0),X0=H0;J.bindTexture(p,z0||y0[p]),G0.type=p,G0.texture=z0}}function u(){let p=_0[X0];if(p!==void 0&&p.type!==void 0)J.bindTexture(p.type,null),p.type=void 0,p.texture=void 0}function e(){try{J.compressedTexImage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function Z0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function J0(){try{J.texSubImage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function b0(){try{J.texSubImage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function k0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function A0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function a0(){try{J.texStorage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function B0(){try{J.texStorage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function f0(){try{J.texImage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function Y8(){try{J.texImage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function c0(p){if(Y0.equals(p)===!1)J.scissor(p.x,p.y,p.z,p.w),Y0.copy(p)}function w0(p){if(R0.equals(p)===!1)J.viewport(p.x,p.y,p.z,p.w),R0.copy(p)}function t0(p,z0){let H0=U.get(z0);if(H0===void 0)H0=new WeakMap,U.set(z0,H0);let G0=H0.get(p);if(G0===void 0)G0=J.getUniformBlockIndex(z0,p.name),H0.set(p,G0)}function Z8(p,z0){let G0=U.get(z0).get(p);if(H.get(z0)!==G0)J.uniformBlockBinding(z0,G0,p.__bindingPointIndex),H.set(z0,G0)}function L8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),X.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),q={},X0=null,_0={},G={},V=new WeakMap,D=[],O=null,R=!1,N=null,F=null,C=null,E=null,B=null,T=null,_=null,P=new K0(0,0,0),v=0,M=!1,z=null,w=null,h=null,b=null,c=null,Y0.set(0,0,J.canvas.width,J.canvas.height),R0.set(0,0,J.canvas.width,J.canvas.height),Y.reset(),X.reset(),K.reset()}return{buffers:{color:Y,depth:X,stencil:K},enable:P0,disable:n0,bindFramebuffer:J8,drawBuffers:i0,useProgram:D0,setBlending:x0,setMaterial:M0,setFlipSided:g0,setCullFace:O0,setLineWidth:Q0,setPolygonOffset:q0,setScissorTest:W0,activeTexture:S,bindTexture:L,unbindTexture:u,compressedTexImage2D:e,compressedTexImage3D:Z0,texImage2D:f0,texImage3D:Y8,updateUBOMapping:t0,uniformBlockBinding:Z8,texStorage2D:a0,texStorage3D:B0,texSubImage2D:J0,texSubImage3D:b0,compressedTexSubImage2D:k0,compressedTexSubImage3D:A0,scissor:c0,viewport:w0,reset:L8}}function M$(J,Z,Q,$){let W=Cq($);switch(Q){case 1021:return J*Z;case 1024:return J*Z;case 1025:return J*Z*2;case 1028:return J*Z/W.components*W.byteLength;case 1029:return J*Z/W.components*W.byteLength;case 1030:return J*Z*2/W.components*W.byteLength;case 1031:return J*Z*2/W.components*W.byteLength;case 1022:return J*Z*3/W.components*W.byteLength;case 1023:return J*Z*4/W.components*W.byteLength;case 1033:return J*Z*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Z,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Z,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Z+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Z+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Z+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Z+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Z+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Z+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Z+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Z+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Z+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Z+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Z+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Z+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Z+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Z/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Z/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Z/4)*16}throw Error(`Unable to determine texture byte length for ${Q} format.`)}function Cq(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${J}.`)}function Pq(J,Z,Q,$,W,Y,X){let K=Z.has("WEBGL_multisampled_render_to_texture")?Z.get("WEBGL_multisampled_render_to_texture"):null,H=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new $0,q=new WeakMap,G,V=new WeakMap,D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(S){}function O(S,L){return D?new OffscreenCanvas(S,L):FJ("canvas")}function R(S,L,u){let e=1,Z0=W0(S);if(Z0.width>u||Z0.height>u)e=u/Math.max(Z0.width,Z0.height);if(e<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let J0=Math.floor(e*Z0.width),b0=Math.floor(e*Z0.height);if(G===void 0)G=O(J0,b0);let k0=L?O(J0,b0):G;return k0.width=J0,k0.height=b0,k0.getContext("2d").drawImage(S,0,0,J0,b0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z0.width+"x"+Z0.height+") to ("+J0+"x"+b0+")."),k0}else{if("data"in S)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z0.width+"x"+Z0.height+").");return S}return S}function N(S){return S.generateMipmaps}function F(S){J.generateMipmap(S)}function C(S){if(S.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(S.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function E(S,L,u,e,Z0=!1){if(S!==null){if(J[S]!==void 0)return J[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let J0=L;if(L===J.RED){if(u===J.FLOAT)J0=J.R32F;if(u===J.HALF_FLOAT)J0=J.R16F;if(u===J.UNSIGNED_BYTE)J0=J.R8}if(L===J.RED_INTEGER){if(u===J.UNSIGNED_BYTE)J0=J.R8UI;if(u===J.UNSIGNED_SHORT)J0=J.R16UI;if(u===J.UNSIGNED_INT)J0=J.R32UI;if(u===J.BYTE)J0=J.R8I;if(u===J.SHORT)J0=J.R16I;if(u===J.INT)J0=J.R32I}if(L===J.RG){if(u===J.FLOAT)J0=J.RG32F;if(u===J.HALF_FLOAT)J0=J.RG16F;if(u===J.UNSIGNED_BYTE)J0=J.RG8}if(L===J.RG_INTEGER){if(u===J.UNSIGNED_BYTE)J0=J.RG8UI;if(u===J.UNSIGNED_SHORT)J0=J.RG16UI;if(u===J.UNSIGNED_INT)J0=J.RG32UI;if(u===J.BYTE)J0=J.RG8I;if(u===J.SHORT)J0=J.RG16I;if(u===J.INT)J0=J.RG32I}if(L===J.RGB_INTEGER){if(u===J.UNSIGNED_BYTE)J0=J.RGB8UI;if(u===J.UNSIGNED_SHORT)J0=J.RGB16UI;if(u===J.UNSIGNED_INT)J0=J.RGB32UI;if(u===J.BYTE)J0=J.RGB8I;if(u===J.SHORT)J0=J.RGB16I;if(u===J.INT)J0=J.RGB32I}if(L===J.RGBA_INTEGER){if(u===J.UNSIGNED_BYTE)J0=J.RGBA8UI;if(u===J.UNSIGNED_SHORT)J0=J.RGBA16UI;if(u===J.UNSIGNED_INT)J0=J.RGBA32UI;if(u===J.BYTE)J0=J.RGBA8I;if(u===J.SHORT)J0=J.RGBA16I;if(u===J.INT)J0=J.RGBA32I}if(L===J.RGB){if(u===J.UNSIGNED_INT_5_9_9_9_REV)J0=J.RGB9_E5}if(L===J.RGBA){let b0=Z0?"linear":G8.getTransfer(e);if(u===J.FLOAT)J0=J.RGBA32F;if(u===J.HALF_FLOAT)J0=J.RGBA16F;if(u===J.UNSIGNED_BYTE)J0=b0==="srgb"?J.SRGB8_ALPHA8:J.RGBA8;if(u===J.UNSIGNED_SHORT_4_4_4_4)J0=J.RGBA4;if(u===J.UNSIGNED_SHORT_5_5_5_1)J0=J.RGB5_A1}if(J0===J.R16F||J0===J.R32F||J0===J.RG16F||J0===J.RG32F||J0===J.RGBA16F||J0===J.RGBA32F)Z.get("EXT_color_buffer_float");return J0}function B(S,L){let u;if(S){if(L===null||L===1014||L===1020)u=J.DEPTH24_STENCIL8;else if(L===1015)u=J.DEPTH32F_STENCIL8;else if(L===1012)u=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(L===null||L===1014||L===1020)u=J.DEPTH_COMPONENT24;else if(L===1015)u=J.DEPTH_COMPONENT32F;else if(L===1012)u=J.DEPTH_COMPONENT16;return u}function T(S,L){if(N(S)===!0||S.isFramebufferTexture&&S.minFilter!==1003&&S.minFilter!==1006)return Math.log2(Math.max(L.width,L.height))+1;else if(S.mipmaps!==void 0&&S.mipmaps.length>0)return S.mipmaps.length;else if(S.isCompressedTexture&&Array.isArray(S.image))return L.mipmaps.length;else return 1}function _(S){let L=S.target;if(L.removeEventListener("dispose",_),v(L),L.isVideoTexture)q.delete(L)}function P(S){let L=S.target;L.removeEventListener("dispose",P),z(L)}function v(S){let L=$.get(S);if(L.__webglInit===void 0)return;let u=S.source,e=V.get(u);if(e){let Z0=e[L.__cacheKey];if(Z0.usedTimes--,Z0.usedTimes===0)M(S);if(Object.keys(e).length===0)V.delete(u)}$.remove(S)}function M(S){let L=$.get(S);J.deleteTexture(L.__webglTexture);let u=S.source,e=V.get(u);delete e[L.__cacheKey],X.memory.textures--}function z(S){let L=$.get(S);if(S.depthTexture)S.depthTexture.dispose(),$.remove(S.depthTexture);if(S.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(L.__webglFramebuffer[e]))for(let Z0=0;Z0<L.__webglFramebuffer[e].length;Z0++)J.deleteFramebuffer(L.__webglFramebuffer[e][Z0]);else J.deleteFramebuffer(L.__webglFramebuffer[e]);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer[e])}else{if(Array.isArray(L.__webglFramebuffer))for(let e=0;e<L.__webglFramebuffer.length;e++)J.deleteFramebuffer(L.__webglFramebuffer[e]);else J.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer);if(L.__webglMultisampledFramebuffer)J.deleteFramebuffer(L.__webglMultisampledFramebuffer);if(L.__webglColorRenderbuffer){for(let e=0;e<L.__webglColorRenderbuffer.length;e++)if(L.__webglColorRenderbuffer[e])J.deleteRenderbuffer(L.__webglColorRenderbuffer[e])}if(L.__webglDepthRenderbuffer)J.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let u=S.textures;for(let e=0,Z0=u.length;e<Z0;e++){let J0=$.get(u[e]);if(J0.__webglTexture)J.deleteTexture(J0.__webglTexture),X.memory.textures--;$.remove(u[e])}$.remove(S)}let w=0;function h(){w=0}function b(){let S=w;if(S>=W.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+W.maxTextures);return w+=1,S}function c(S){let L=[];return L.push(S.wrapS),L.push(S.wrapT),L.push(S.wrapR||0),L.push(S.magFilter),L.push(S.minFilter),L.push(S.anisotropy),L.push(S.internalFormat),L.push(S.format),L.push(S.type),L.push(S.generateMipmaps),L.push(S.premultiplyAlpha),L.push(S.flipY),L.push(S.unpackAlignment),L.push(S.colorSpace),L.join()}function n(S,L){let u=$.get(S);if(S.isVideoTexture)Q0(S);if(S.isRenderTargetTexture===!1&&S.version>0&&u.__version!==S.version){let e=S.image;if(e===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(e.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{R0(u,S,L);return}}Q.bindTexture(J.TEXTURE_2D,u.__webglTexture,J.TEXTURE0+L)}function t(S,L){let u=$.get(S);if(S.version>0&&u.__version!==S.version){R0(u,S,L);return}Q.bindTexture(J.TEXTURE_2D_ARRAY,u.__webglTexture,J.TEXTURE0+L)}function U0(S,L){let u=$.get(S);if(S.version>0&&u.__version!==S.version){R0(u,S,L);return}Q.bindTexture(J.TEXTURE_3D,u.__webglTexture,J.TEXTURE0+L)}function o(S,L){let u=$.get(S);if(S.version>0&&u.__version!==S.version){m0(u,S,L);return}Q.bindTexture(J.TEXTURE_CUBE_MAP,u.__webglTexture,J.TEXTURE0+L)}let X0={[1000]:J.REPEAT,[1001]:J.CLAMP_TO_EDGE,[1002]:J.MIRRORED_REPEAT},_0={[1003]:J.NEAREST,[1004]:J.NEAREST_MIPMAP_NEAREST,[1005]:J.NEAREST_MIPMAP_LINEAR,[1006]:J.LINEAR,[1007]:J.LINEAR_MIPMAP_NEAREST,[1008]:J.LINEAR_MIPMAP_LINEAR},l0={[512]:J.NEVER,[519]:J.ALWAYS,[513]:J.LESS,[515]:J.LEQUAL,[514]:J.EQUAL,[518]:J.GEQUAL,[516]:J.GREATER,[517]:J.NOTEQUAL};function s0(S,L){if(L.type===1015&&Z.has("OES_texture_float_linear")===!1&&(L.magFilter===1006||L.magFilter===1007||L.magFilter===1005||L.magFilter===1008||L.minFilter===1006||L.minFilter===1007||L.minFilter===1005||L.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(S,J.TEXTURE_WRAP_S,X0[L.wrapS]),J.texParameteri(S,J.TEXTURE_WRAP_T,X0[L.wrapT]),S===J.TEXTURE_3D||S===J.TEXTURE_2D_ARRAY)J.texParameteri(S,J.TEXTURE_WRAP_R,X0[L.wrapR]);if(J.texParameteri(S,J.TEXTURE_MAG_FILTER,_0[L.magFilter]),J.texParameteri(S,J.TEXTURE_MIN_FILTER,_0[L.minFilter]),L.compareFunction)J.texParameteri(S,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(S,J.TEXTURE_COMPARE_FUNC,l0[L.compareFunction]);if(Z.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===1003)return;if(L.minFilter!==1005&&L.minFilter!==1008)return;if(L.type===1015&&Z.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||$.get(L).__currentAnisotropy){let u=Z.get("EXT_texture_filter_anisotropic");J.texParameterf(S,u.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,W.getMaxAnisotropy())),$.get(L).__currentAnisotropy=L.anisotropy}}}function Y0(S,L){let u=!1;if(S.__webglInit===void 0)S.__webglInit=!0,L.addEventListener("dispose",_);let e=L.source,Z0=V.get(e);if(Z0===void 0)Z0={},V.set(e,Z0);let J0=c(L);if(J0!==S.__cacheKey){if(Z0[J0]===void 0)Z0[J0]={texture:J.createTexture(),usedTimes:0},X.memory.textures++,u=!0;Z0[J0].usedTimes++;let b0=Z0[S.__cacheKey];if(b0!==void 0){if(Z0[S.__cacheKey].usedTimes--,b0.usedTimes===0)M(L)}S.__cacheKey=J0,S.__webglTexture=Z0[J0].texture}return u}function R0(S,L,u){let e=J.TEXTURE_2D;if(L.isDataArrayTexture||L.isCompressedArrayTexture)e=J.TEXTURE_2D_ARRAY;if(L.isData3DTexture)e=J.TEXTURE_3D;let Z0=Y0(S,L),J0=L.source;Q.bindTexture(e,S.__webglTexture,J.TEXTURE0+u);let b0=$.get(J0);if(J0.version!==b0.__version||Z0===!0){Q.activeTexture(J.TEXTURE0+u);let k0=G8.getPrimaries(G8.workingColorSpace),A0=L.colorSpace===""?null:G8.getPrimaries(L.colorSpace),a0=L.colorSpace===""||k0===A0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,a0);let B0=R(L.image,!1,W.maxTextureSize);B0=q0(L,B0);let f0=Y.convert(L.format,L.colorSpace),Y8=Y.convert(L.type),c0=E(L.internalFormat,f0,Y8,L.colorSpace,L.isVideoTexture);s0(e,L);let w0,t0=L.mipmaps,Z8=L.isVideoTexture!==!0,L8=b0.__version===void 0||Z0===!0,p=J0.dataReady,z0=T(L,B0);if(L.isDepthTexture){if(c0=B(L.format===1027,L.type),L8)if(Z8)Q.texStorage2D(J.TEXTURE_2D,1,c0,B0.width,B0.height);else Q.texImage2D(J.TEXTURE_2D,0,c0,B0.width,B0.height,0,f0,Y8,null)}else if(L.isDataTexture)if(t0.length>0){if(Z8&&L8)Q.texStorage2D(J.TEXTURE_2D,z0,c0,t0[0].width,t0[0].height);for(let H0=0,G0=t0.length;H0<G0;H0++)if(w0=t0[H0],Z8){if(p)Q.texSubImage2D(J.TEXTURE_2D,H0,0,0,w0.width,w0.height,f0,Y8,w0.data)}else Q.texImage2D(J.TEXTURE_2D,H0,c0,w0.width,w0.height,0,f0,Y8,w0.data);L.generateMipmaps=!1}else if(Z8){if(L8)Q.texStorage2D(J.TEXTURE_2D,z0,c0,B0.width,B0.height);if(p)Q.texSubImage2D(J.TEXTURE_2D,0,0,0,B0.width,B0.height,f0,Y8,B0.data)}else Q.texImage2D(J.TEXTURE_2D,0,c0,B0.width,B0.height,0,f0,Y8,B0.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){if(Z8&&L8)Q.texStorage3D(J.TEXTURE_2D_ARRAY,z0,c0,t0[0].width,t0[0].height,B0.depth);for(let H0=0,G0=t0.length;H0<G0;H0++)if(w0=t0[H0],L.format!==1023)if(f0!==null)if(Z8){if(p)if(L.layerUpdates.size>0){let v0=M$(w0.width,w0.height,L.format,L.type);for(let j0 of L.layerUpdates){let Q8=w0.data.subarray(j0*v0/w0.data.BYTES_PER_ELEMENT,(j0+1)*v0/w0.data.BYTES_PER_ELEMENT);Q.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,H0,0,0,j0,w0.width,w0.height,1,f0,Q8)}L.clearLayerUpdates()}else Q.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,H0,0,0,0,w0.width,w0.height,B0.depth,f0,w0.data)}else Q.compressedTexImage3D(J.TEXTURE_2D_ARRAY,H0,c0,w0.width,w0.height,B0.depth,0,w0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Z8){if(p)Q.texSubImage3D(J.TEXTURE_2D_ARRAY,H0,0,0,0,w0.width,w0.height,B0.depth,f0,Y8,w0.data)}else Q.texImage3D(J.TEXTURE_2D_ARRAY,H0,c0,w0.width,w0.height,B0.depth,0,f0,Y8,w0.data)}else{if(Z8&&L8)Q.texStorage2D(J.TEXTURE_2D,z0,c0,t0[0].width,t0[0].height);for(let H0=0,G0=t0.length;H0<G0;H0++)if(w0=t0[H0],L.format!==1023)if(f0!==null)if(Z8){if(p)Q.compressedTexSubImage2D(J.TEXTURE_2D,H0,0,0,w0.width,w0.height,f0,w0.data)}else Q.compressedTexImage2D(J.TEXTURE_2D,H0,c0,w0.width,w0.height,0,w0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Z8){if(p)Q.texSubImage2D(J.TEXTURE_2D,H0,0,0,w0.width,w0.height,f0,Y8,w0.data)}else Q.texImage2D(J.TEXTURE_2D,H0,c0,w0.width,w0.height,0,f0,Y8,w0.data)}else if(L.isDataArrayTexture)if(Z8){if(L8)Q.texStorage3D(J.TEXTURE_2D_ARRAY,z0,c0,B0.width,B0.height,B0.depth);if(p)if(L.layerUpdates.size>0){let H0=M$(B0.width,B0.height,L.format,L.type);for(let G0 of L.layerUpdates){let v0=B0.data.subarray(G0*H0/B0.data.BYTES_PER_ELEMENT,(G0+1)*H0/B0.data.BYTES_PER_ELEMENT);Q.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,G0,B0.width,B0.height,1,f0,Y8,v0)}L.clearLayerUpdates()}else Q.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,B0.width,B0.height,B0.depth,f0,Y8,B0.data)}else Q.texImage3D(J.TEXTURE_2D_ARRAY,0,c0,B0.width,B0.height,B0.depth,0,f0,Y8,B0.data);else if(L.isData3DTexture)if(Z8){if(L8)Q.texStorage3D(J.TEXTURE_3D,z0,c0,B0.width,B0.height,B0.depth);if(p)Q.texSubImage3D(J.TEXTURE_3D,0,0,0,0,B0.width,B0.height,B0.depth,f0,Y8,B0.data)}else Q.texImage3D(J.TEXTURE_3D,0,c0,B0.width,B0.height,B0.depth,0,f0,Y8,B0.data);else if(L.isFramebufferTexture){if(L8)if(Z8)Q.texStorage2D(J.TEXTURE_2D,z0,c0,B0.width,B0.height);else{let{width:H0,height:G0}=B0;for(let v0=0;v0<z0;v0++)Q.texImage2D(J.TEXTURE_2D,v0,c0,H0,G0,0,f0,Y8,null),H0>>=1,G0>>=1}}else if(t0.length>0){if(Z8&&L8){let H0=W0(t0[0]);Q.texStorage2D(J.TEXTURE_2D,z0,c0,H0.width,H0.height)}for(let H0=0,G0=t0.length;H0<G0;H0++)if(w0=t0[H0],Z8){if(p)Q.texSubImage2D(J.TEXTURE_2D,H0,0,0,f0,Y8,w0)}else Q.texImage2D(J.TEXTURE_2D,H0,c0,f0,Y8,w0);L.generateMipmaps=!1}else if(Z8){if(L8){let H0=W0(B0);Q.texStorage2D(J.TEXTURE_2D,z0,c0,H0.width,H0.height)}if(p)Q.texSubImage2D(J.TEXTURE_2D,0,0,0,f0,Y8,B0)}else Q.texImage2D(J.TEXTURE_2D,0,c0,f0,Y8,B0);if(N(L))F(e);if(b0.__version=J0.version,L.onUpdate)L.onUpdate(L)}S.__version=L.version}function m0(S,L,u){if(L.image.length!==6)return;let e=Y0(S,L),Z0=L.source;Q.bindTexture(J.TEXTURE_CUBE_MAP,S.__webglTexture,J.TEXTURE0+u);let J0=$.get(Z0);if(Z0.version!==J0.__version||e===!0){Q.activeTexture(J.TEXTURE0+u);let b0=G8.getPrimaries(G8.workingColorSpace),k0=L.colorSpace===""?null:G8.getPrimaries(L.colorSpace),A0=L.colorSpace===""||b0===k0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,A0);let a0=L.isCompressedTexture||L.image[0].isCompressedTexture,B0=L.image[0]&&L.image[0].isDataTexture,f0=[];for(let G0=0;G0<6;G0++){if(!a0&&!B0)f0[G0]=R(L.image[G0],!0,W.maxCubemapSize);else f0[G0]=B0?L.image[G0].image:L.image[G0];f0[G0]=q0(L,f0[G0])}let Y8=f0[0],c0=Y.convert(L.format,L.colorSpace),w0=Y.convert(L.type),t0=E(L.internalFormat,c0,w0,L.colorSpace),Z8=L.isVideoTexture!==!0,L8=J0.__version===void 0||e===!0,p=Z0.dataReady,z0=T(L,Y8);s0(J.TEXTURE_CUBE_MAP,L);let H0;if(a0){if(Z8&&L8)Q.texStorage2D(J.TEXTURE_CUBE_MAP,z0,t0,Y8.width,Y8.height);for(let G0=0;G0<6;G0++){H0=f0[G0].mipmaps;for(let v0=0;v0<H0.length;v0++){let j0=H0[v0];if(L.format!==1023)if(c0!==null)if(Z8){if(p)Q.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,v0,0,0,j0.width,j0.height,c0,j0.data)}else Q.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,v0,t0,j0.width,j0.height,0,j0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Z8){if(p)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,v0,0,0,j0.width,j0.height,c0,w0,j0.data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,v0,t0,j0.width,j0.height,0,c0,w0,j0.data)}}}else{if(H0=L.mipmaps,Z8&&L8){if(H0.length>0)z0++;let G0=W0(f0[0]);Q.texStorage2D(J.TEXTURE_CUBE_MAP,z0,t0,G0.width,G0.height)}for(let G0=0;G0<6;G0++)if(B0){if(Z8){if(p)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,0,0,0,f0[G0].width,f0[G0].height,c0,w0,f0[G0].data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,0,t0,f0[G0].width,f0[G0].height,0,c0,w0,f0[G0].data);for(let v0=0;v0<H0.length;v0++){let Q8=H0[v0].image[G0].image;if(Z8){if(p)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,v0+1,0,0,Q8.width,Q8.height,c0,w0,Q8.data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,v0+1,t0,Q8.width,Q8.height,0,c0,w0,Q8.data)}}else{if(Z8){if(p)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,0,0,0,c0,w0,f0[G0])}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,0,t0,c0,w0,f0[G0]);for(let v0=0;v0<H0.length;v0++){let j0=H0[v0];if(Z8){if(p)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,v0+1,0,0,c0,w0,j0.image[G0])}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,v0+1,t0,c0,w0,j0.image[G0])}}}if(N(L))F(J.TEXTURE_CUBE_MAP);if(J0.__version=Z0.version,L.onUpdate)L.onUpdate(L)}S.__version=L.version}function y0(S,L,u,e,Z0,J0){let b0=Y.convert(u.format,u.colorSpace),k0=Y.convert(u.type),A0=E(u.internalFormat,b0,k0,u.colorSpace),a0=$.get(L),B0=$.get(u);if(B0.__renderTarget=L,!a0.__hasExternalTextures){let f0=Math.max(1,L.width>>J0),Y8=Math.max(1,L.height>>J0);if(Z0===J.TEXTURE_3D||Z0===J.TEXTURE_2D_ARRAY)Q.texImage3D(Z0,J0,A0,f0,Y8,L.depth,0,b0,k0,null);else Q.texImage2D(Z0,J0,A0,f0,Y8,0,b0,k0,null)}if(Q.bindFramebuffer(J.FRAMEBUFFER,S),O0(L))K.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,e,Z0,B0.__webglTexture,0,g0(L));else if(Z0===J.TEXTURE_2D||Z0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&Z0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,e,Z0,B0.__webglTexture,J0);Q.bindFramebuffer(J.FRAMEBUFFER,null)}function P0(S,L,u){if(J.bindRenderbuffer(J.RENDERBUFFER,S),L.depthBuffer){let e=L.depthTexture,Z0=e&&e.isDepthTexture?e.type:null,J0=B(L.stencilBuffer,Z0),b0=L.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,k0=g0(L);if(O0(L))K.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,k0,J0,L.width,L.height);else if(u)J.renderbufferStorageMultisample(J.RENDERBUFFER,k0,J0,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,J0,L.width,L.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,b0,J.RENDERBUFFER,S)}else{let e=L.textures;for(let Z0=0;Z0<e.length;Z0++){let J0=e[Z0],b0=Y.convert(J0.format,J0.colorSpace),k0=Y.convert(J0.type),A0=E(J0.internalFormat,b0,k0,J0.colorSpace),a0=g0(L);if(u&&O0(L)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,a0,A0,L.width,L.height);else if(O0(L))K.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,a0,A0,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,A0,L.width,L.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function n0(S,L){if(L&&L.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Q.bindFramebuffer(J.FRAMEBUFFER,S),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let e=$.get(L.depthTexture);if(e.__renderTarget=L,!e.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0;n(L.depthTexture,0);let Z0=e.__webglTexture,J0=g0(L);if(L.depthTexture.format===1026)if(O0(L))K.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,Z0,0,J0);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,Z0,0);else if(L.depthTexture.format===1027)if(O0(L))K.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,Z0,0,J0);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,Z0,0);else throw Error("Unknown depthTexture format")}function J8(S){let L=$.get(S),u=S.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==S.depthTexture){let e=S.depthTexture;if(L.__depthDisposeCallback)L.__depthDisposeCallback();if(e){let Z0=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,e.removeEventListener("dispose",Z0)};e.addEventListener("dispose",Z0),L.__depthDisposeCallback=Z0}L.__boundDepthTexture=e}if(S.depthTexture&&!L.__autoAllocateDepthBuffer){if(u)throw Error("target.depthTexture not supported in Cube render targets");n0(L.__webglFramebuffer,S)}else if(u){L.__webglDepthbuffer=[];for(let e=0;e<6;e++)if(Q.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer[e]),L.__webglDepthbuffer[e]===void 0)L.__webglDepthbuffer[e]=J.createRenderbuffer(),P0(L.__webglDepthbuffer[e],S,!1);else{let Z0=S.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,J0=L.__webglDepthbuffer[e];J.bindRenderbuffer(J.RENDERBUFFER,J0),J.framebufferRenderbuffer(J.FRAMEBUFFER,Z0,J.RENDERBUFFER,J0)}}else if(Q.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=J.createRenderbuffer(),P0(L.__webglDepthbuffer,S,!1);else{let e=S.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Z0=L.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,Z0),J.framebufferRenderbuffer(J.FRAMEBUFFER,e,J.RENDERBUFFER,Z0)}Q.bindFramebuffer(J.FRAMEBUFFER,null)}function i0(S,L,u){let e=$.get(S);if(L!==void 0)y0(e.__webglFramebuffer,S,S.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(u!==void 0)J8(S)}function D0(S){let L=S.texture,u=$.get(S),e=$.get(L);S.addEventListener("dispose",P);let Z0=S.textures,J0=S.isWebGLCubeRenderTarget===!0,b0=Z0.length>1;if(!b0){if(e.__webglTexture===void 0)e.__webglTexture=J.createTexture();e.__version=L.version,X.memory.textures++}if(J0){u.__webglFramebuffer=[];for(let k0=0;k0<6;k0++)if(L.mipmaps&&L.mipmaps.length>0){u.__webglFramebuffer[k0]=[];for(let A0=0;A0<L.mipmaps.length;A0++)u.__webglFramebuffer[k0][A0]=J.createFramebuffer()}else u.__webglFramebuffer[k0]=J.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){u.__webglFramebuffer=[];for(let k0=0;k0<L.mipmaps.length;k0++)u.__webglFramebuffer[k0]=J.createFramebuffer()}else u.__webglFramebuffer=J.createFramebuffer();if(b0)for(let k0=0,A0=Z0.length;k0<A0;k0++){let a0=$.get(Z0[k0]);if(a0.__webglTexture===void 0)a0.__webglTexture=J.createTexture(),X.memory.textures++}if(S.samples>0&&O0(S)===!1){u.__webglMultisampledFramebuffer=J.createFramebuffer(),u.__webglColorRenderbuffer=[],Q.bindFramebuffer(J.FRAMEBUFFER,u.__webglMultisampledFramebuffer);for(let k0=0;k0<Z0.length;k0++){let A0=Z0[k0];u.__webglColorRenderbuffer[k0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,u.__webglColorRenderbuffer[k0]);let a0=Y.convert(A0.format,A0.colorSpace),B0=Y.convert(A0.type),f0=E(A0.internalFormat,a0,B0,A0.colorSpace,S.isXRRenderTarget===!0),Y8=g0(S);J.renderbufferStorageMultisample(J.RENDERBUFFER,Y8,f0,S.width,S.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+k0,J.RENDERBUFFER,u.__webglColorRenderbuffer[k0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),S.depthBuffer)u.__webglDepthRenderbuffer=J.createRenderbuffer(),P0(u.__webglDepthRenderbuffer,S,!0);Q.bindFramebuffer(J.FRAMEBUFFER,null)}}if(J0){Q.bindTexture(J.TEXTURE_CUBE_MAP,e.__webglTexture),s0(J.TEXTURE_CUBE_MAP,L);for(let k0=0;k0<6;k0++)if(L.mipmaps&&L.mipmaps.length>0)for(let A0=0;A0<L.mipmaps.length;A0++)y0(u.__webglFramebuffer[k0][A0],S,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+k0,A0);else y0(u.__webglFramebuffer[k0],S,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+k0,0);if(N(L))F(J.TEXTURE_CUBE_MAP);Q.unbindTexture()}else if(b0){for(let k0=0,A0=Z0.length;k0<A0;k0++){let a0=Z0[k0],B0=$.get(a0);if(Q.bindTexture(J.TEXTURE_2D,B0.__webglTexture),s0(J.TEXTURE_2D,a0),y0(u.__webglFramebuffer,S,a0,J.COLOR_ATTACHMENT0+k0,J.TEXTURE_2D,0),N(a0))F(J.TEXTURE_2D)}Q.unbindTexture()}else{let k0=J.TEXTURE_2D;if(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)k0=S.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Q.bindTexture(k0,e.__webglTexture),s0(k0,L),L.mipmaps&&L.mipmaps.length>0)for(let A0=0;A0<L.mipmaps.length;A0++)y0(u.__webglFramebuffer[A0],S,L,J.COLOR_ATTACHMENT0,k0,A0);else y0(u.__webglFramebuffer,S,L,J.COLOR_ATTACHMENT0,k0,0);if(N(L))F(k0);Q.unbindTexture()}if(S.depthBuffer)J8(S)}function L0(S){let L=S.textures;for(let u=0,e=L.length;u<e;u++){let Z0=L[u];if(N(Z0)){let J0=C(S),b0=$.get(Z0).__webglTexture;Q.bindTexture(J0,b0),F(J0),Q.unbindTexture()}}}let y=[],x0=[];function M0(S){if(S.samples>0){if(O0(S)===!1){let{textures:L,width:u,height:e}=S,Z0=J.COLOR_BUFFER_BIT,J0=S.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,b0=$.get(S),k0=L.length>1;if(k0)for(let A0=0;A0<L.length;A0++)Q.bindFramebuffer(J.FRAMEBUFFER,b0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+A0,J.RENDERBUFFER,null),Q.bindFramebuffer(J.FRAMEBUFFER,b0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+A0,J.TEXTURE_2D,null,0);Q.bindFramebuffer(J.READ_FRAMEBUFFER,b0.__webglMultisampledFramebuffer),Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,b0.__webglFramebuffer);for(let A0=0;A0<L.length;A0++){if(S.resolveDepthBuffer){if(S.depthBuffer)Z0|=J.DEPTH_BUFFER_BIT;if(S.stencilBuffer&&S.resolveStencilBuffer)Z0|=J.STENCIL_BUFFER_BIT}if(k0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,b0.__webglColorRenderbuffer[A0]);let a0=$.get(L[A0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,a0,0)}if(J.blitFramebuffer(0,0,u,e,0,0,u,e,Z0,J.NEAREST),H===!0){if(y.length=0,x0.length=0,y.push(J.COLOR_ATTACHMENT0+A0),S.depthBuffer&&S.resolveDepthBuffer===!1)y.push(J0),x0.push(J0),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,x0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,y)}}if(Q.bindFramebuffer(J.READ_FRAMEBUFFER,null),Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),k0)for(let A0=0;A0<L.length;A0++){Q.bindFramebuffer(J.FRAMEBUFFER,b0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+A0,J.RENDERBUFFER,b0.__webglColorRenderbuffer[A0]);let a0=$.get(L[A0]).__webglTexture;Q.bindFramebuffer(J.FRAMEBUFFER,b0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+A0,J.TEXTURE_2D,a0,0)}Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,b0.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&H){let L=S.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[L])}}}function g0(S){return Math.min(W.maxSamples,S.samples)}function O0(S){let L=$.get(S);return S.samples>0&&Z.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Q0(S){let L=X.render.frame;if(q.get(S)!==L)q.set(S,L),S.update()}function q0(S,L){let{colorSpace:u,format:e,type:Z0}=S;if(S.isCompressedTexture===!0||S.isVideoTexture===!0)return L;if(u!=="srgb-linear"&&u!=="")if(G8.getTransfer(u)==="srgb"){if(e!==1023||Z0!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",u);return L}function W0(S){if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement)U.width=S.naturalWidth||S.width,U.height=S.naturalHeight||S.height;else if(typeof VideoFrame<"u"&&S instanceof VideoFrame)U.width=S.displayWidth,U.height=S.displayHeight;else U.width=S.width,U.height=S.height;return U}this.allocateTextureUnit=b,this.resetTextureUnits=h,this.setTexture2D=n,this.setTexture2DArray=t,this.setTexture3D=U0,this.setTextureCube=o,this.rebindTextures=i0,this.setupRenderTarget=D0,this.updateRenderTargetMipmap=L0,this.updateMultisampleRenderTarget=M0,this.setupDepthRenderbuffer=J8,this.setupFrameBufferTexture=y0,this.useMultisampledRTT=O0}function Aq(J,Z){function Q($,W=""){let Y,X=G8.getTransfer(W);if($===1009)return J.UNSIGNED_BYTE;if($===1017)return J.UNSIGNED_SHORT_4_4_4_4;if($===1018)return J.UNSIGNED_SHORT_5_5_5_1;if($===35902)return J.UNSIGNED_INT_5_9_9_9_REV;if($===1010)return J.BYTE;if($===1011)return J.SHORT;if($===1012)return J.UNSIGNED_SHORT;if($===1013)return J.INT;if($===1014)return J.UNSIGNED_INT;if($===1015)return J.FLOAT;if($===1016)return J.HALF_FLOAT;if($===1021)return J.ALPHA;if($===1022)return J.RGB;if($===1023)return J.RGBA;if($===1024)return J.LUMINANCE;if($===1025)return J.LUMINANCE_ALPHA;if($===1026)return J.DEPTH_COMPONENT;if($===1027)return J.DEPTH_STENCIL;if($===1028)return J.RED;if($===1029)return J.RED_INTEGER;if($===1030)return J.RG;if($===1031)return J.RG_INTEGER;if($===1033)return J.RGBA_INTEGER;if($===33776||$===33777||$===33778||$===33779)if(X==="srgb")if(Y=Z.get("WEBGL_compressed_texture_s3tc_srgb"),Y!==null){if($===33776)return Y.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===33777)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===33778)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===33779)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Y=Z.get("WEBGL_compressed_texture_s3tc"),Y!==null){if($===33776)return Y.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===33777)return Y.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===33778)return Y.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===33779)return Y.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===35840||$===35841||$===35842||$===35843)if(Y=Z.get("WEBGL_compressed_texture_pvrtc"),Y!==null){if($===35840)return Y.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===35841)return Y.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===35842)return Y.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===35843)return Y.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===36196||$===37492||$===37496)if(Y=Z.get("WEBGL_compressed_texture_etc"),Y!==null){if($===36196||$===37492)return X==="srgb"?Y.COMPRESSED_SRGB8_ETC2:Y.COMPRESSED_RGB8_ETC2;if($===37496)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Y.COMPRESSED_RGBA8_ETC2_EAC}else return null;if($===37808||$===37809||$===37810||$===37811||$===37812||$===37813||$===37814||$===37815||$===37816||$===37817||$===37818||$===37819||$===37820||$===37821)if(Y=Z.get("WEBGL_compressed_texture_astc"),Y!==null){if($===37808)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Y.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===37809)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Y.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===37810)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Y.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===37811)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Y.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===37812)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Y.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===37813)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Y.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===37814)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Y.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===37815)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Y.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===37816)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Y.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===37817)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Y.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===37818)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Y.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===37819)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Y.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===37820)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Y.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===37821)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Y.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===36492||$===36494||$===36495)if(Y=Z.get("EXT_texture_compression_bptc"),Y!==null){if($===36492)return X==="srgb"?Y.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Y.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===36494)return Y.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===36495)return Y.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===36283||$===36284||$===36285||$===36286)if(Y=Z.get("EXT_texture_compression_rgtc"),Y!==null){if($===36492)return Y.COMPRESSED_RED_RGTC1_EXT;if($===36284)return Y.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===36285)return Y.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===36286)return Y.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if($===1020)return J.UNSIGNED_INT_24_8;return J[$]!==void 0?J[$]:null}return{convert:Q}}class DW extends X5{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}class S0 extends k8{constructor(){super();this.isGroup=!0,this.type="Group"}}var Iq={type:"move"};class GJ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new S0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new S0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new S0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Z=this._hand;if(Z)for(let Q of J.hand.values())this._getHandJoint(Z,Q)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Z,Q){let $=null,W=null,Y=null,X=this._targetRay,K=this._grip,H=this._hand;if(J&&Z.session.visibilityState!=="visible-blurred"){if(H&&J.hand){Y=!0;for(let O of J.hand.values()){let R=Z.getJointPose(O,Q),N=this._getHandJoint(H,O);if(R!==null)N.matrix.fromArray(R.transform.matrix),N.matrix.decompose(N.position,N.rotation,N.scale),N.matrixWorldNeedsUpdate=!0,N.jointRadius=R.radius;N.visible=R!==null}let U=H.joints["index-finger-tip"],q=H.joints["thumb-tip"],G=U.position.distanceTo(q.position),V=0.02,D=0.005;if(H.inputState.pinching&&G>V+D)H.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!H.inputState.pinching&&G<=V-D)H.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(K!==null&&J.gripSpace){if(W=Z.getPose(J.gripSpace,Q),W!==null){if(K.matrix.fromArray(W.transform.matrix),K.matrix.decompose(K.position,K.rotation,K.scale),K.matrixWorldNeedsUpdate=!0,W.linearVelocity)K.hasLinearVelocity=!0,K.linearVelocity.copy(W.linearVelocity);else K.hasLinearVelocity=!1;if(W.angularVelocity)K.hasAngularVelocity=!0,K.angularVelocity.copy(W.angularVelocity);else K.hasAngularVelocity=!1}}if(X!==null){if($=Z.getPose(J.targetRaySpace,Q),$===null&&W!==null)$=W;if($!==null){if(X.matrix.fromArray($.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,$.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy($.linearVelocity);else X.hasLinearVelocity=!1;if($.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy($.angularVelocity);else X.hasAngularVelocity=!1;this.dispatchEvent(Iq)}}}if(X!==null)X.visible=$!==null;if(K!==null)K.visible=W!==null;if(H!==null)H.visible=Y!==null;return this}_getHandJoint(J,Z){if(J.joints[Z.jointName]===void 0){let Q=new S0;Q.matrixAutoUpdate=!1,Q.visible=!1,J.joints[Z.jointName]=Q,J.add(Q)}return J.joints[Z.jointName]}}var kq=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wq=`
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

}`;class NW{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Z,Q){if(this.texture===null){let $=new e8,W=J.properties.get($);if(W.__webglTexture=Z.texture,Z.depthNear!=Q.depthNear||Z.depthFar!=Q.depthFar)this.depthNear=Z.depthNear,this.depthFar=Z.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Z=J.cameras[0].viewport,Q=new x8({vertexShader:kq,fragmentShader:wq,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Z.z},depthHeight:{value:Z.w}}});this.mesh=new s(new F5(20,20),Q)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class EW extends g6{constructor(J,Z){super();let Q=this,$=null,W=1,Y=null,X="local-floor",K=1,H=null,U=null,q=null,G=null,V=null,D=null,O=new NW,R=Z.getContextAttributes(),N=null,F=null,C=[],E=[],B=new $0,T=null,_=new X5;_.viewport=new z8;let P=new X5;P.viewport=new z8;let v=[_,P],M=new DW,z=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y0){let R0=C[Y0];if(R0===void 0)R0=new GJ,C[Y0]=R0;return R0.getTargetRaySpace()},this.getControllerGrip=function(Y0){let R0=C[Y0];if(R0===void 0)R0=new GJ,C[Y0]=R0;return R0.getGripSpace()},this.getHand=function(Y0){let R0=C[Y0];if(R0===void 0)R0=new GJ,C[Y0]=R0;return R0.getHandSpace()};function h(Y0){let R0=E.indexOf(Y0.inputSource);if(R0===-1)return;let m0=C[R0];if(m0!==void 0)m0.update(Y0.inputSource,Y0.frame,H||Y),m0.dispatchEvent({type:Y0.type,data:Y0.inputSource})}function b(){$.removeEventListener("select",h),$.removeEventListener("selectstart",h),$.removeEventListener("selectend",h),$.removeEventListener("squeeze",h),$.removeEventListener("squeezestart",h),$.removeEventListener("squeezeend",h),$.removeEventListener("end",b),$.removeEventListener("inputsourceschange",c);for(let Y0=0;Y0<C.length;Y0++){let R0=E[Y0];if(R0===null)continue;E[Y0]=null,C[Y0].disconnect(R0)}z=null,w=null,O.reset(),J.setRenderTarget(N),V=null,G=null,q=null,$=null,F=null,s0.stop(),Q.isPresenting=!1,J.setPixelRatio(T),J.setSize(B.width,B.height,!1),Q.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y0){if(W=Y0,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y0){if(X=Y0,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return H||Y},this.setReferenceSpace=function(Y0){H=Y0},this.getBaseLayer=function(){return G!==null?G:V},this.getBinding=function(){return q},this.getFrame=function(){return D},this.getSession=function(){return $},this.setSession=async function(Y0){if($=Y0,$!==null){if(N=J.getRenderTarget(),$.addEventListener("select",h),$.addEventListener("selectstart",h),$.addEventListener("selectend",h),$.addEventListener("squeeze",h),$.addEventListener("squeezestart",h),$.addEventListener("squeezeend",h),$.addEventListener("end",b),$.addEventListener("inputsourceschange",c),R.xrCompatible!==!0)await Z.makeXRCompatible();if(T=J.getPixelRatio(),J.getSize(B),$.renderState.layers===void 0){let R0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:W};V=new XRWebGLLayer($,Z,R0),$.updateRenderState({baseLayer:V}),J.setPixelRatio(1),J.setSize(V.framebufferWidth,V.framebufferHeight,!1),F=new J5(V.framebufferWidth,V.framebufferHeight,{format:1023,type:1009,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil})}else{let R0=null,m0=null,y0=null;if(R.depth)y0=R.stencil?Z.DEPTH24_STENCIL8:Z.DEPTH_COMPONENT24,R0=R.stencil?1027:1026,m0=R.stencil?1020:1014;let P0={colorFormat:Z.RGBA8,depthFormat:y0,scaleFactor:W};q=new XRWebGLBinding($,Z),G=q.createProjectionLayer(P0),$.updateRenderState({layers:[G]}),J.setPixelRatio(1),J.setSize(G.textureWidth,G.textureHeight,!1),F=new J5(G.textureWidth,G.textureHeight,{format:1023,type:1009,depthTexture:new mZ(G.textureWidth,G.textureHeight,m0,void 0,void 0,void 0,void 0,void 0,void 0,R0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:G.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(K),H=null,Y=await $.requestReferenceSpace(X),s0.setContext($),s0.start(),Q.isPresenting=!0,Q.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if($!==null)return $.environmentBlendMode},this.getDepthTexture=function(){return O.getDepthTexture()};function c(Y0){for(let R0=0;R0<Y0.removed.length;R0++){let m0=Y0.removed[R0],y0=E.indexOf(m0);if(y0>=0)E[y0]=null,C[y0].disconnect(m0)}for(let R0=0;R0<Y0.added.length;R0++){let m0=Y0.added[R0],y0=E.indexOf(m0);if(y0===-1){for(let n0=0;n0<C.length;n0++)if(n0>=E.length){E.push(m0),y0=n0;break}else if(E[n0]===null){E[n0]=m0,y0=n0;break}if(y0===-1)break}let P0=C[y0];if(P0)P0.connect(m0)}}let n=new I,t=new I;function U0(Y0,R0,m0){n.setFromMatrixPosition(R0.matrixWorld),t.setFromMatrixPosition(m0.matrixWorld);let y0=n.distanceTo(t),P0=R0.projectionMatrix.elements,n0=m0.projectionMatrix.elements,J8=P0[14]/(P0[10]-1),i0=P0[14]/(P0[10]+1),D0=(P0[9]+1)/P0[5],L0=(P0[9]-1)/P0[5],y=(P0[8]-1)/P0[0],x0=(n0[8]+1)/n0[0],M0=J8*y,g0=J8*x0,O0=y0/(-y+x0),Q0=O0*-y;if(R0.matrixWorld.decompose(Y0.position,Y0.quaternion,Y0.scale),Y0.translateX(Q0),Y0.translateZ(O0),Y0.matrixWorld.compose(Y0.position,Y0.quaternion,Y0.scale),Y0.matrixWorldInverse.copy(Y0.matrixWorld).invert(),P0[10]===-1)Y0.projectionMatrix.copy(R0.projectionMatrix),Y0.projectionMatrixInverse.copy(R0.projectionMatrixInverse);else{let q0=J8+O0,W0=i0+O0,S=M0-Q0,L=g0+(y0-Q0),u=D0*i0/W0*q0,e=L0*i0/W0*q0;Y0.projectionMatrix.makePerspective(S,L,u,e,q0,W0),Y0.projectionMatrixInverse.copy(Y0.projectionMatrix).invert()}}function o(Y0,R0){if(R0===null)Y0.matrixWorld.copy(Y0.matrix);else Y0.matrixWorld.multiplyMatrices(R0.matrixWorld,Y0.matrix);Y0.matrixWorldInverse.copy(Y0.matrixWorld).invert()}this.updateCamera=function(Y0){if($===null)return;let{near:R0,far:m0}=Y0;if(O.texture!==null){if(O.depthNear>0)R0=O.depthNear;if(O.depthFar>0)m0=O.depthFar}if(M.near=P.near=_.near=R0,M.far=P.far=_.far=m0,z!==M.near||w!==M.far)$.updateRenderState({depthNear:M.near,depthFar:M.far}),z=M.near,w=M.far;_.layers.mask=Y0.layers.mask|2,P.layers.mask=Y0.layers.mask|4,M.layers.mask=_.layers.mask|P.layers.mask;let y0=Y0.parent,P0=M.cameras;o(M,y0);for(let n0=0;n0<P0.length;n0++)o(P0[n0],y0);if(P0.length===2)U0(M,_,P);else M.projectionMatrix.copy(_.projectionMatrix);X0(Y0,M,y0)};function X0(Y0,R0,m0){if(m0===null)Y0.matrix.copy(R0.matrixWorld);else Y0.matrix.copy(m0.matrixWorld),Y0.matrix.invert(),Y0.matrix.multiply(R0.matrixWorld);if(Y0.matrix.decompose(Y0.position,Y0.quaternion,Y0.scale),Y0.updateMatrixWorld(!0),Y0.projectionMatrix.copy(R0.projectionMatrix),Y0.projectionMatrixInverse.copy(R0.projectionMatrixInverse),Y0.isPerspectiveCamera)Y0.fov=Z7*2*Math.atan(1/Y0.projectionMatrix.elements[5]),Y0.zoom=1}this.getCamera=function(){return M},this.getFoveation=function(){if(G===null&&V===null)return;return K},this.setFoveation=function(Y0){if(K=Y0,G!==null)G.fixedFoveation=Y0;if(V!==null&&V.fixedFoveation!==void 0)V.fixedFoveation=Y0},this.hasDepthSensing=function(){return O.texture!==null},this.getDepthSensingMesh=function(){return O.getMesh(M)};let _0=null;function l0(Y0,R0){if(U=R0.getViewerPose(H||Y),D=R0,U!==null){let m0=U.views;if(V!==null)J.setRenderTargetFramebuffer(F,V.framebuffer),J.setRenderTarget(F);let y0=!1;if(m0.length!==M.cameras.length)M.cameras.length=0,y0=!0;for(let n0=0;n0<m0.length;n0++){let J8=m0[n0],i0=null;if(V!==null)i0=V.getViewport(J8);else{let L0=q.getViewSubImage(G,J8);if(i0=L0.viewport,n0===0)J.setRenderTargetTextures(F,L0.colorTexture,G.ignoreDepthValues?void 0:L0.depthStencilTexture),J.setRenderTarget(F)}let D0=v[n0];if(D0===void 0)D0=new X5,D0.layers.enable(n0),D0.viewport=new z8,v[n0]=D0;if(D0.matrix.fromArray(J8.transform.matrix),D0.matrix.decompose(D0.position,D0.quaternion,D0.scale),D0.projectionMatrix.fromArray(J8.projectionMatrix),D0.projectionMatrixInverse.copy(D0.projectionMatrix).invert(),D0.viewport.set(i0.x,i0.y,i0.width,i0.height),n0===0)M.matrix.copy(D0.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale);if(y0===!0)M.cameras.push(D0)}let P0=$.enabledFeatures;if(P0&&P0.includes("depth-sensing")){let n0=q.getDepthInformation(m0[0]);if(n0&&n0.isValid&&n0.texture)O.init(J,n0,$.renderState)}}for(let m0=0;m0<C.length;m0++){let y0=E[m0],P0=C[m0];if(y0!==null&&P0!==void 0)P0.update(y0,R0,H||Y)}if(_0)_0(Y0,R0);if(R0.detectedPlanes)Q.dispatchEvent({type:"planesdetected",data:R0});D=null}let s0=new QW;s0.setAnimationLoop(l0),this.setAnimationLoop=function(Y0){_0=Y0},this.dispose=function(){}}}var f6=new g5,Tq=new D8;function Sq(J,Z){function Q(N,F){if(N.matrixAutoUpdate===!0)N.updateMatrix();F.value.copy(N.matrix)}function $(N,F){if(F.color.getRGB(N.fogColor.value,e$(J)),F.isFog)N.fogNear.value=F.near,N.fogFar.value=F.far;else if(F.isFogExp2)N.fogDensity.value=F.density}function W(N,F,C,E,B){if(F.isMeshBasicMaterial)Y(N,F);else if(F.isMeshLambertMaterial)Y(N,F);else if(F.isMeshToonMaterial)Y(N,F),G(N,F);else if(F.isMeshPhongMaterial)Y(N,F),q(N,F);else if(F.isMeshStandardMaterial){if(Y(N,F),V(N,F),F.isMeshPhysicalMaterial)D(N,F,B)}else if(F.isMeshMatcapMaterial)Y(N,F),O(N,F);else if(F.isMeshDepthMaterial)Y(N,F);else if(F.isMeshDistanceMaterial)Y(N,F),R(N,F);else if(F.isMeshNormalMaterial)Y(N,F);else if(F.isLineBasicMaterial){if(X(N,F),F.isLineDashedMaterial)K(N,F)}else if(F.isPointsMaterial)H(N,F,C,E);else if(F.isSpriteMaterial)U(N,F);else if(F.isShadowMaterial)N.color.value.copy(F.color),N.opacity.value=F.opacity;else if(F.isShaderMaterial)F.uniformsNeedUpdate=!1}function Y(N,F){if(N.opacity.value=F.opacity,F.color)N.diffuse.value.copy(F.color);if(F.emissive)N.emissive.value.copy(F.emissive).multiplyScalar(F.emissiveIntensity);if(F.map)N.map.value=F.map,Q(F.map,N.mapTransform);if(F.alphaMap)N.alphaMap.value=F.alphaMap,Q(F.alphaMap,N.alphaMapTransform);if(F.bumpMap){if(N.bumpMap.value=F.bumpMap,Q(F.bumpMap,N.bumpMapTransform),N.bumpScale.value=F.bumpScale,F.side===1)N.bumpScale.value*=-1}if(F.normalMap){if(N.normalMap.value=F.normalMap,Q(F.normalMap,N.normalMapTransform),N.normalScale.value.copy(F.normalScale),F.side===1)N.normalScale.value.negate()}if(F.displacementMap)N.displacementMap.value=F.displacementMap,Q(F.displacementMap,N.displacementMapTransform),N.displacementScale.value=F.displacementScale,N.displacementBias.value=F.displacementBias;if(F.emissiveMap)N.emissiveMap.value=F.emissiveMap,Q(F.emissiveMap,N.emissiveMapTransform);if(F.specularMap)N.specularMap.value=F.specularMap,Q(F.specularMap,N.specularMapTransform);if(F.alphaTest>0)N.alphaTest.value=F.alphaTest;let C=Z.get(F),E=C.envMap,B=C.envMapRotation;if(E){if(N.envMap.value=E,f6.copy(B),f6.x*=-1,f6.y*=-1,f6.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1)f6.y*=-1,f6.z*=-1;N.envMapRotation.value.setFromMatrix4(Tq.makeRotationFromEuler(f6)),N.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,N.reflectivity.value=F.reflectivity,N.ior.value=F.ior,N.refractionRatio.value=F.refractionRatio}if(F.lightMap)N.lightMap.value=F.lightMap,N.lightMapIntensity.value=F.lightMapIntensity,Q(F.lightMap,N.lightMapTransform);if(F.aoMap)N.aoMap.value=F.aoMap,N.aoMapIntensity.value=F.aoMapIntensity,Q(F.aoMap,N.aoMapTransform)}function X(N,F){if(N.diffuse.value.copy(F.color),N.opacity.value=F.opacity,F.map)N.map.value=F.map,Q(F.map,N.mapTransform)}function K(N,F){N.dashSize.value=F.dashSize,N.totalSize.value=F.dashSize+F.gapSize,N.scale.value=F.scale}function H(N,F,C,E){if(N.diffuse.value.copy(F.color),N.opacity.value=F.opacity,N.size.value=F.size*C,N.scale.value=E*0.5,F.map)N.map.value=F.map,Q(F.map,N.uvTransform);if(F.alphaMap)N.alphaMap.value=F.alphaMap,Q(F.alphaMap,N.alphaMapTransform);if(F.alphaTest>0)N.alphaTest.value=F.alphaTest}function U(N,F){if(N.diffuse.value.copy(F.color),N.opacity.value=F.opacity,N.rotation.value=F.rotation,F.map)N.map.value=F.map,Q(F.map,N.mapTransform);if(F.alphaMap)N.alphaMap.value=F.alphaMap,Q(F.alphaMap,N.alphaMapTransform);if(F.alphaTest>0)N.alphaTest.value=F.alphaTest}function q(N,F){N.specular.value.copy(F.specular),N.shininess.value=Math.max(F.shininess,0.0001)}function G(N,F){if(F.gradientMap)N.gradientMap.value=F.gradientMap}function V(N,F){if(N.metalness.value=F.metalness,F.metalnessMap)N.metalnessMap.value=F.metalnessMap,Q(F.metalnessMap,N.metalnessMapTransform);if(N.roughness.value=F.roughness,F.roughnessMap)N.roughnessMap.value=F.roughnessMap,Q(F.roughnessMap,N.roughnessMapTransform);if(F.envMap)N.envMapIntensity.value=F.envMapIntensity}function D(N,F,C){if(N.ior.value=F.ior,F.sheen>0){if(N.sheenColor.value.copy(F.sheenColor).multiplyScalar(F.sheen),N.sheenRoughness.value=F.sheenRoughness,F.sheenColorMap)N.sheenColorMap.value=F.sheenColorMap,Q(F.sheenColorMap,N.sheenColorMapTransform);if(F.sheenRoughnessMap)N.sheenRoughnessMap.value=F.sheenRoughnessMap,Q(F.sheenRoughnessMap,N.sheenRoughnessMapTransform)}if(F.clearcoat>0){if(N.clearcoat.value=F.clearcoat,N.clearcoatRoughness.value=F.clearcoatRoughness,F.clearcoatMap)N.clearcoatMap.value=F.clearcoatMap,Q(F.clearcoatMap,N.clearcoatMapTransform);if(F.clearcoatRoughnessMap)N.clearcoatRoughnessMap.value=F.clearcoatRoughnessMap,Q(F.clearcoatRoughnessMap,N.clearcoatRoughnessMapTransform);if(F.clearcoatNormalMap){if(N.clearcoatNormalMap.value=F.clearcoatNormalMap,Q(F.clearcoatNormalMap,N.clearcoatNormalMapTransform),N.clearcoatNormalScale.value.copy(F.clearcoatNormalScale),F.side===1)N.clearcoatNormalScale.value.negate()}}if(F.dispersion>0)N.dispersion.value=F.dispersion;if(F.iridescence>0){if(N.iridescence.value=F.iridescence,N.iridescenceIOR.value=F.iridescenceIOR,N.iridescenceThicknessMinimum.value=F.iridescenceThicknessRange[0],N.iridescenceThicknessMaximum.value=F.iridescenceThicknessRange[1],F.iridescenceMap)N.iridescenceMap.value=F.iridescenceMap,Q(F.iridescenceMap,N.iridescenceMapTransform);if(F.iridescenceThicknessMap)N.iridescenceThicknessMap.value=F.iridescenceThicknessMap,Q(F.iridescenceThicknessMap,N.iridescenceThicknessMapTransform)}if(F.transmission>0){if(N.transmission.value=F.transmission,N.transmissionSamplerMap.value=C.texture,N.transmissionSamplerSize.value.set(C.width,C.height),F.transmissionMap)N.transmissionMap.value=F.transmissionMap,Q(F.transmissionMap,N.transmissionMapTransform);if(N.thickness.value=F.thickness,F.thicknessMap)N.thicknessMap.value=F.thicknessMap,Q(F.thicknessMap,N.thicknessMapTransform);N.attenuationDistance.value=F.attenuationDistance,N.attenuationColor.value.copy(F.attenuationColor)}if(F.anisotropy>0){if(N.anisotropyVector.value.set(F.anisotropy*Math.cos(F.anisotropyRotation),F.anisotropy*Math.sin(F.anisotropyRotation)),F.anisotropyMap)N.anisotropyMap.value=F.anisotropyMap,Q(F.anisotropyMap,N.anisotropyMapTransform)}if(N.specularIntensity.value=F.specularIntensity,N.specularColor.value.copy(F.specularColor),F.specularColorMap)N.specularColorMap.value=F.specularColorMap,Q(F.specularColorMap,N.specularColorMapTransform);if(F.specularIntensityMap)N.specularIntensityMap.value=F.specularIntensityMap,Q(F.specularIntensityMap,N.specularIntensityMapTransform)}function O(N,F){if(F.matcap)N.matcap.value=F.matcap}function R(N,F){let C=Z.get(F).light;N.referencePosition.value.setFromMatrixPosition(C.matrixWorld),N.nearDistance.value=C.shadow.camera.near,N.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:W}}function vq(J,Z,Q,$){let W={},Y={},X=[],K=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function H(C,E){let B=E.program;$.uniformBlockBinding(C,B)}function U(C,E){let B=W[C.id];if(B===void 0)O(C),B=q(C),W[C.id]=B,C.addEventListener("dispose",N);let T=E.program;$.updateUBOMapping(C,T);let _=Z.render.frame;if(Y[C.id]!==_)V(C),Y[C.id]=_}function q(C){let E=G();C.__bindingPointIndex=E;let B=J.createBuffer(),T=C.__size,_=C.usage;return J.bindBuffer(J.UNIFORM_BUFFER,B),J.bufferData(J.UNIFORM_BUFFER,T,_),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,E,B),B}function G(){for(let C=0;C<K;C++)if(X.indexOf(C)===-1)return X.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function V(C){let E=W[C.id],B=C.uniforms,T=C.__cache;J.bindBuffer(J.UNIFORM_BUFFER,E);for(let _=0,P=B.length;_<P;_++){let v=Array.isArray(B[_])?B[_]:[B[_]];for(let M=0,z=v.length;M<z;M++){let w=v[M];if(D(w,_,M,T)===!0){let h=w.__offset,b=Array.isArray(w.value)?w.value:[w.value],c=0;for(let n=0;n<b.length;n++){let t=b[n],U0=R(t);if(typeof t==="number"||typeof t==="boolean")w.__data[0]=t,J.bufferSubData(J.UNIFORM_BUFFER,h+c,w.__data);else if(t.isMatrix3)w.__data[0]=t.elements[0],w.__data[1]=t.elements[1],w.__data[2]=t.elements[2],w.__data[3]=0,w.__data[4]=t.elements[3],w.__data[5]=t.elements[4],w.__data[6]=t.elements[5],w.__data[7]=0,w.__data[8]=t.elements[6],w.__data[9]=t.elements[7],w.__data[10]=t.elements[8],w.__data[11]=0;else t.toArray(w.__data,c),c+=U0.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,h,w.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function D(C,E,B,T){let _=C.value,P=E+"_"+B;if(T[P]===void 0){if(typeof _==="number"||typeof _==="boolean")T[P]=_;else T[P]=_.clone();return!0}else{let v=T[P];if(typeof _==="number"||typeof _==="boolean"){if(v!==_)return T[P]=_,!0}else if(v.equals(_)===!1)return v.copy(_),!0}return!1}function O(C){let E=C.uniforms,B=0,T=16;for(let P=0,v=E.length;P<v;P++){let M=Array.isArray(E[P])?E[P]:[E[P]];for(let z=0,w=M.length;z<w;z++){let h=M[z],b=Array.isArray(h.value)?h.value:[h.value];for(let c=0,n=b.length;c<n;c++){let t=b[c],U0=R(t),o=B%T,X0=o%U0.boundary,_0=o+X0;if(B+=X0,_0!==0&&T-_0<U0.storage)B+=T-_0;h.__data=new Float32Array(U0.storage/Float32Array.BYTES_PER_ELEMENT),h.__offset=B,B+=U0.storage}}}let _=B%T;if(_>0)B+=T-_;return C.__size=B,C.__cache={},this}function R(C){let E={boundary:0,storage:0};if(typeof C==="number"||typeof C==="boolean")E.boundary=4,E.storage=4;else if(C.isVector2)E.boundary=8,E.storage=8;else if(C.isVector3||C.isColor)E.boundary=16,E.storage=12;else if(C.isVector4)E.boundary=16,E.storage=16;else if(C.isMatrix3)E.boundary=48,E.storage=48;else if(C.isMatrix4)E.boundary=64,E.storage=64;else if(C.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C);return E}function N(C){let E=C.target;E.removeEventListener("dispose",N);let B=X.indexOf(E.__bindingPointIndex);X.splice(B,1),J.deleteBuffer(W[E.id]),delete W[E.id],delete Y[E.id]}function F(){for(let C in W)J.deleteBuffer(W[C]);X=[],W={},Y={}}return{bind:H,update:U,dispose:F}}class lZ{constructor(J={}){let{canvas:Z=h4(),context:Q=null,depth:$=!0,stencil:W=!1,alpha:Y=!1,antialias:X=!1,premultipliedAlpha:K=!0,preserveDrawingBuffer:H=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:q=!1,reverseDepthBuffer:G=!1}=J;this.isWebGLRenderer=!0;let V;if(Q!==null){if(typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");V=Q.getContextAttributes().alpha}else V=Y;let D=new Uint32Array(4),O=new Int32Array(4),R=null,N=null,F=[],C=[];this.domElement=Z,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let E=this,B=!1,T=0,_=0,P=null,v=-1,M=null,z=new z8,w=new z8,h=null,b=new K0(0),c=0,n=Z.width,t=Z.height,U0=1,o=null,X0=null,_0=new z8(0,0,n,t),l0=new z8(0,0,n,t),s0=!1,Y0=new PJ,R0=!1,m0=!1,y0=new D8,P0=new D8,n0=new I,J8=new z8,i0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D0=!1;function L0(){return P===null?U0:1}let y=Q;function x0(k,m){return Z.getContext(k,m)}try{let k={alpha:!0,depth:$,stencil:W,antialias:X,premultipliedAlpha:K,preserveDrawingBuffer:H,powerPreference:U,failIfMajorPerformanceCaveat:q};if("setAttribute"in Z)Z.setAttribute("data-engine","three.js r170");if(Z.addEventListener("webglcontextlost",H0,!1),Z.addEventListener("webglcontextrestored",G0,!1),Z.addEventListener("webglcontextcreationerror",v0,!1),y===null){if(y=x0("webgl2",k),y===null)if(x0("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let M0,g0,O0,Q0,q0,W0,S,L,u,e,Z0,J0,b0,k0,A0,a0,B0,f0,Y8,c0,w0,t0,Z8,L8;function p(){if(M0=new iX(y),M0.init(),t0=new Aq(y,M0),g0=new mX(y,M0,J,t0),O0=new Lq(y,M0),g0.reverseDepthBuffer&&G)O0.buffers.depth.setReversed(!0);Q0=new rX(y),q0=new Uq,W0=new Pq(y,M0,O0,q0,g0,t0,Q0),S=new cX(E),L=new sX(E),u=new W1(y),Z8=new gX(y,u),e=new oX(y,u,Q0,Z8),Z0=new eX(y,e,u,Q0),Y8=new tX(y,g0,W0),a0=new lX(q0),J0=new Hq(E,S,L,M0,g0,Z8,a0),b0=new Sq(E,q0),k0=new Gq,A0=new Rq(M0),f0=new pX(E,S,L,O0,Z0,V,K),B0=new Bq(E,Z0,g0),L8=new vq(y,Q0,g0,O0),c0=new uX(y,M0,Q0),w0=new aX(y,M0,Q0),Q0.programs=J0.programs,E.capabilities=g0,E.extensions=M0,E.properties=q0,E.renderLists=k0,E.shadowMap=B0,E.state=O0,E.info=Q0}p();let z0=new EW(E,y);this.xr=z0,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let k=M0.get("WEBGL_lose_context");if(k)k.loseContext()},this.forceContextRestore=function(){let k=M0.get("WEBGL_lose_context");if(k)k.restoreContext()},this.getPixelRatio=function(){return U0},this.setPixelRatio=function(k){if(k===void 0)return;U0=k,this.setSize(n,t,!1)},this.getSize=function(k){return k.set(n,t)},this.setSize=function(k,m,a=!0){if(z0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(n=k,t=m,Z.width=Math.floor(k*U0),Z.height=Math.floor(m*U0),a===!0)Z.style.width=k+"px",Z.style.height=m+"px";this.setViewport(0,0,k,m)},this.getDrawingBufferSize=function(k){return k.set(n*U0,t*U0).floor()},this.setDrawingBufferSize=function(k,m,a){n=k,t=m,U0=a,Z.width=Math.floor(k*a),Z.height=Math.floor(m*a),this.setViewport(0,0,k,m)},this.getCurrentViewport=function(k){return k.copy(z)},this.getViewport=function(k){return k.copy(_0)},this.setViewport=function(k,m,a,r){if(k.isVector4)_0.set(k.x,k.y,k.z,k.w);else _0.set(k,m,a,r);O0.viewport(z.copy(_0).multiplyScalar(U0).round())},this.getScissor=function(k){return k.copy(l0)},this.setScissor=function(k,m,a,r){if(k.isVector4)l0.set(k.x,k.y,k.z,k.w);else l0.set(k,m,a,r);O0.scissor(w.copy(l0).multiplyScalar(U0).round())},this.getScissorTest=function(){return s0},this.setScissorTest=function(k){O0.setScissorTest(s0=k)},this.setOpaqueSort=function(k){o=k},this.setTransparentSort=function(k){X0=k},this.getClearColor=function(k){return k.copy(f0.getClearColor())},this.setClearColor=function(){f0.setClearColor.apply(f0,arguments)},this.getClearAlpha=function(){return f0.getClearAlpha()},this.setClearAlpha=function(){f0.setClearAlpha.apply(f0,arguments)},this.clear=function(k=!0,m=!0,a=!0){let r=0;if(k){let l=!1;if(P!==null){let A=P.texture.format;l=A===1033||A===1031||A===1029}if(l){let A=P.texture.type,j=A===1009||A===1014||A===1012||A===1020||A===1017||A===1018,x=f0.getClearColor(),f=f0.getClearAlpha(),g=x.r,d=x.g,i=x.b;if(j)D[0]=g,D[1]=d,D[2]=i,D[3]=f,y.clearBufferuiv(y.COLOR,0,D);else O[0]=g,O[1]=d,O[2]=i,O[3]=f,y.clearBufferiv(y.COLOR,0,O)}else r|=y.COLOR_BUFFER_BIT}if(m)r|=y.DEPTH_BUFFER_BIT;if(a)r|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);y.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Z.removeEventListener("webglcontextlost",H0,!1),Z.removeEventListener("webglcontextrestored",G0,!1),Z.removeEventListener("webglcontextcreationerror",v0,!1),k0.dispose(),A0.dispose(),q0.dispose(),S.dispose(),L.dispose(),Z0.dispose(),Z8.dispose(),L8.dispose(),J0.dispose(),z0.dispose(),z0.removeEventListener("sessionstart",R5),z0.removeEventListener("sessionend",v9),m5.stop()};function H0(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function G0(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let k=Q0.autoReset,m=B0.enabled,a=B0.autoUpdate,r=B0.needsUpdate,l=B0.type;p(),Q0.autoReset=k,B0.enabled=m,B0.autoUpdate=a,B0.needsUpdate=r,B0.type=l}function v0(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function j0(k){let m=k.target;m.removeEventListener("dispose",j0),Q8(m)}function Q8(k){w8(k),q0.remove(k)}function w8(k){let m=q0.get(k).programs;if(m!==void 0){if(m.forEach(function(a){J0.releaseProgram(a)}),k.isShaderMaterial)J0.releaseShaderCache(k)}}this.renderBufferDirect=function(k,m,a,r,l,A){if(m===null)m=i0;let j=l.isMesh&&l.matrixWorld.determinant()<0,x=iJ(k,m,a,r,l);O0.setMaterial(r,j);let f=a.index,g=1;if(r.wireframe===!0){if(f=e.getWireframeAttribute(a),f===void 0)return;g=2}let d=a.drawRange,i=a.attributes.position,V0=d.start*g,C0=(d.start+d.count)*g;if(A!==null)V0=Math.max(V0,A.start*g),C0=Math.min(C0,(A.start+A.count)*g);if(f!==null)V0=Math.max(V0,0),C0=Math.min(C0,f.count);else if(i!==void 0&&i!==null)V0=Math.max(V0,0),C0=Math.min(C0,i.count);let p0=C0-V0;if(p0<0||p0===1/0)return;Z8.setup(l,r,x,a,f);let A8,V8=c0;if(f!==null)A8=u.get(f),V8=w0,V8.setIndex(A8);if(l.isMesh)if(r.wireframe===!0)O0.setLineWidth(r.wireframeLinewidth*L0()),V8.setMode(y.LINES);else V8.setMode(y.TRIANGLES);else if(l.isLine){let h0=r.linewidth;if(h0===void 0)h0=1;if(O0.setLineWidth(h0*L0()),l.isLineSegments)V8.setMode(y.LINES);else if(l.isLineLoop)V8.setMode(y.LINE_LOOP);else V8.setMode(y.LINE_STRIP)}else if(l.isPoints)V8.setMode(y.POINTS);else if(l.isSprite)V8.setMode(y.TRIANGLES);if(l.isBatchedMesh)if(l._multiDrawInstances!==null)V8.renderMultiDrawInstances(l._multiDrawStarts,l._multiDrawCounts,l._multiDrawCount,l._multiDrawInstances);else if(!M0.get("WEBGL_multi_draw")){let{_multiDrawStarts:h0,_multiDrawCounts:I8,_multiDrawCount:e0}=l,o8=f?u.get(f).bytesPerElement:1,l5=q0.get(r).currentProgram.getUniforms();for(let a8=0;a8<e0;a8++)l5.setValue(y,"_gl_DrawID",a8),V8.render(h0[a8]/o8,I8[a8])}else V8.renderMultiDraw(l._multiDrawStarts,l._multiDrawCounts,l._multiDrawCount);else if(l.isInstancedMesh)V8.renderInstances(V0,p0,l.count);else if(a.isInstancedBufferGeometry){let h0=a._maxInstanceCount!==void 0?a._maxInstanceCount:1/0,I8=Math.min(a.instanceCount,h0);V8.renderInstances(V0,p0,I8)}else V8.render(V0,p0)};function f8(k,m,a){if(k.transparent===!0&&k.side===2&&k.forceSinglePass===!1)k.side=1,k.needsUpdate=!0,T6(k,m,a),k.side=0,k.needsUpdate=!0,T6(k,m,a),k.side=2;else T6(k,m,a)}this.compile=function(k,m,a=null){if(a===null)a=k;if(N=A0.get(a),N.init(m),C.push(N),a.traverseVisible(function(l){if(l.isLight&&l.layers.test(m.layers)){if(N.pushLight(l),l.castShadow)N.pushShadow(l)}}),k!==a)k.traverseVisible(function(l){if(l.isLight&&l.layers.test(m.layers)){if(N.pushLight(l),l.castShadow)N.pushShadow(l)}});N.setupLights();let r=new Set;return k.traverse(function(l){if(!(l.isMesh||l.isPoints||l.isLine||l.isSprite))return;let A=l.material;if(A)if(Array.isArray(A))for(let j=0;j<A.length;j++){let x=A[j];f8(x,a,l),r.add(x)}else f8(A,a,l),r.add(A)}),C.pop(),N=null,r},this.compileAsync=function(k,m,a=null){let r=this.compile(k,m,a);return new Promise((l)=>{function A(){if(r.forEach(function(j){if(q0.get(j).currentProgram.isReady())r.delete(j)}),r.size===0){l(k);return}setTimeout(A,10)}if(M0.get("KHR_parallel_shader_compile")!==null)A();else setTimeout(A,10)})};let F8=null;function I5(k){if(F8)F8(k)}function R5(){m5.stop()}function v9(){m5.start()}let m5=new QW;if(m5.setAnimationLoop(I5),typeof self<"u")m5.setContext(self);this.setAnimationLoop=function(k){F8=k,z0.setAnimationLoop(k),k===null?m5.stop():m5.start()},z0.addEventListener("sessionstart",R5),z0.addEventListener("sessionend",v9),this.render=function(k,m){if(m!==void 0&&m.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(m.parent===null&&m.matrixWorldAutoUpdate===!0)m.updateMatrixWorld();if(z0.enabled===!0&&z0.isPresenting===!0){if(z0.cameraAutoUpdate===!0)z0.updateCamera(m);m=z0.getCamera()}if(k.isScene===!0)k.onBeforeRender(E,k,m,P);if(N=A0.get(k,C.length),N.init(m),C.push(N),P0.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),Y0.setFromProjectionMatrix(P0),m0=this.localClippingEnabled,R0=a0.init(this.clippingPlanes,m0),R=k0.get(k,F.length),R.init(),F.push(R),z0.enabled===!0&&z0.isPresenting===!0){let A=E.xr.getDepthSensingMesh();if(A!==null)t6(A,m,-1/0,E.sortObjects)}if(t6(k,m,0,E.sortObjects),R.finish(),E.sortObjects===!0)R.sort(o,X0);if(D0=z0.enabled===!1||z0.isPresenting===!1||z0.hasDepthSensing()===!1,D0)f0.addToRenderList(R,k);if(this.info.render.frame++,R0===!0)a0.beginShadows();let a=N.state.shadowsArray;if(B0.render(a,k,m),R0===!0)a0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:r,transmissive:l}=R;if(N.setupLights(),m.isArrayCamera){let A=m.cameras;if(l.length>0)for(let j=0,x=A.length;j<x;j++){let f=A[j];j9(r,l,k,f)}if(D0)f0.render(k);for(let j=0,x=A.length;j<x;j++){let f=A[j];S7(R,k,f,f.viewport)}}else{if(l.length>0)j9(r,l,k,m);if(D0)f0.render(k);S7(R,k,m)}if(P!==null)W0.updateMultisampleRenderTarget(P),W0.updateRenderTargetMipmap(P);if(k.isScene===!0)k.onAfterRender(E,k,m);if(Z8.resetDefaultState(),v=-1,M=null,C.pop(),C.length>0){if(N=C[C.length-1],R0===!0)a0.setGlobalState(E.clippingPlanes,N.state.camera)}else N=null;if(F.pop(),F.length>0)R=F[F.length-1];else R=null};function t6(k,m,a,r){if(k.visible===!1)return;if(k.layers.test(m.layers)){if(k.isGroup)a=k.renderOrder;else if(k.isLOD){if(k.autoUpdate===!0)k.update(m)}else if(k.isLight){if(N.pushLight(k),k.castShadow)N.pushShadow(k)}else if(k.isSprite){if(!k.frustumCulled||Y0.intersectsSprite(k)){if(r)J8.setFromMatrixPosition(k.matrixWorld).applyMatrix4(P0);let j=Z0.update(k),x=k.material;if(x.visible)R.push(k,j,x,a,J8.z,null)}}else if(k.isMesh||k.isLine||k.isPoints){if(!k.frustumCulled||Y0.intersectsObject(k)){let j=Z0.update(k),x=k.material;if(r){if(k.boundingSphere!==void 0){if(k.boundingSphere===null)k.computeBoundingSphere();J8.copy(k.boundingSphere.center)}else{if(j.boundingSphere===null)j.computeBoundingSphere();J8.copy(j.boundingSphere.center)}J8.applyMatrix4(k.matrixWorld).applyMatrix4(P0)}if(Array.isArray(x)){let f=j.groups;for(let g=0,d=f.length;g<d;g++){let i=f[g],V0=x[i.materialIndex];if(V0&&V0.visible)R.push(k,j,V0,a,J8.z,i)}}else if(x.visible)R.push(k,j,x,a,J8.z,null)}}}let A=k.children;for(let j=0,x=A.length;j<x;j++)t6(A[j],m,a,r)}function S7(k,m,a,r){let{opaque:l,transmissive:A,transparent:j}=k;if(N.setupLightsView(a),R0===!0)a0.setGlobalState(E.clippingPlanes,a);if(r)O0.viewport(z.copy(r));if(l.length>0)Q6(l,m,a);if(A.length>0)Q6(A,m,a);if(j.length>0)Q6(j,m,a);O0.buffers.depth.setTest(!0),O0.buffers.depth.setMask(!0),O0.buffers.color.setMask(!0),O0.setPolygonOffset(!1)}function j9(k,m,a,r){if((a.isScene===!0?a.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0)N.state.transmissionRenderTarget[r.id]=new J5(1,1,{generateMipmaps:!0,type:M0.has("EXT_color_buffer_half_float")||M0.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:G8.workingColorSpace});let A=N.state.transmissionRenderTarget[r.id],j=r.viewport||z;A.setSize(j.z,j.w);let x=E.getRenderTarget();if(E.setRenderTarget(A),E.getClearColor(b),c=E.getClearAlpha(),c<1)E.setClearColor(16777215,0.5);if(E.clear(),D0)f0.render(a);let f=E.toneMapping;E.toneMapping=0;let g=r.viewport;if(r.viewport!==void 0)r.viewport=void 0;if(N.setupLightsView(r),R0===!0)a0.setGlobalState(E.clippingPlanes,r);if(Q6(k,a,r),W0.updateMultisampleRenderTarget(A),W0.updateRenderTargetMipmap(A),M0.has("WEBGL_multisampled_render_to_texture")===!1){let d=!1;for(let i=0,V0=m.length;i<V0;i++){let C0=m[i],p0=C0.object,A8=C0.geometry,V8=C0.material,h0=C0.group;if(V8.side===2&&p0.layers.test(r.layers)){let I8=V8.side;V8.side=1,V8.needsUpdate=!0,x9(p0,a,r,A8,V8,h0),V8.side=I8,V8.needsUpdate=!0,d=!0}}if(d===!0)W0.updateMultisampleRenderTarget(A),W0.updateRenderTargetMipmap(A)}if(E.setRenderTarget(x),E.setClearColor(b,c),g!==void 0)r.viewport=g;E.toneMapping=f}function Q6(k,m,a){let r=m.isScene===!0?m.overrideMaterial:null;for(let l=0,A=k.length;l<A;l++){let j=k[l],x=j.object,f=j.geometry,g=r===null?j.material:r,d=j.group;if(x.layers.test(a.layers))x9(x,m,a,f,g,d)}}function x9(k,m,a,r,l,A){if(k.onBeforeRender(E,m,a,r,l,A),k.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),l.onBeforeRender(E,m,a,r,k,A),l.transparent===!0&&l.side===2&&l.forceSinglePass===!1)l.side=1,l.needsUpdate=!0,E.renderBufferDirect(a,m,r,l,k,A),l.side=0,l.needsUpdate=!0,E.renderBufferDirect(a,m,r,l,k,A),l.side=2;else E.renderBufferDirect(a,m,r,l,k,A);k.onAfterRender(E,m,a,r,l,A)}function T6(k,m,a){if(m.isScene!==!0)m=i0;let r=q0.get(k),l=N.state.lights,A=N.state.shadowsArray,j=l.state.version,x=J0.getParameters(k,l.state,A,m,a),f=J0.getProgramCacheKey(x),g=r.programs;if(r.environment=k.isMeshStandardMaterial?m.environment:null,r.fog=m.fog,r.envMap=(k.isMeshStandardMaterial?L:S).get(k.envMap||r.environment),r.envMapRotation=r.environment!==null&&k.envMap===null?m.environmentRotation:k.envMapRotation,g===void 0)k.addEventListener("dispose",j0),g=new Map,r.programs=g;let d=g.get(f);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===j)return j7(k,x),d}else x.uniforms=J0.getUniforms(k),k.onBeforeCompile(x,E),d=J0.acquireProgram(x,f),g.set(f,d),r.uniforms=x.uniforms;let i=r.uniforms;if(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)i.clippingPlanes=a0.uniform;if(j7(k,x),r.needsLights=e6(k),r.lightsStateVersion=j,r.needsLights)i.ambientLightColor.value=l.state.ambient,i.lightProbe.value=l.state.probe,i.directionalLights.value=l.state.directional,i.directionalLightShadows.value=l.state.directionalShadow,i.spotLights.value=l.state.spot,i.spotLightShadows.value=l.state.spotShadow,i.rectAreaLights.value=l.state.rectArea,i.ltc_1.value=l.state.rectAreaLTC1,i.ltc_2.value=l.state.rectAreaLTC2,i.pointLights.value=l.state.point,i.pointLightShadows.value=l.state.pointShadow,i.hemisphereLights.value=l.state.hemi,i.directionalShadowMap.value=l.state.directionalShadowMap,i.directionalShadowMatrix.value=l.state.directionalShadowMatrix,i.spotShadowMap.value=l.state.spotShadowMap,i.spotLightMatrix.value=l.state.spotLightMatrix,i.spotLightMap.value=l.state.spotLightMap,i.pointShadowMap.value=l.state.pointShadowMap,i.pointShadowMatrix.value=l.state.pointShadowMatrix;return r.currentProgram=d,r.uniformsList=null,d}function v7(k){if(k.uniformsList===null){let m=k.currentProgram.getUniforms();k.uniformsList=t9.seqWithValue(m.seq,k.uniforms)}return k.uniformsList}function j7(k,m){let a=q0.get(k);a.outputColorSpace=m.outputColorSpace,a.batching=m.batching,a.batchingColor=m.batchingColor,a.instancing=m.instancing,a.instancingColor=m.instancingColor,a.instancingMorph=m.instancingMorph,a.skinning=m.skinning,a.morphTargets=m.morphTargets,a.morphNormals=m.morphNormals,a.morphColors=m.morphColors,a.morphTargetsCount=m.morphTargetsCount,a.numClippingPlanes=m.numClippingPlanes,a.numIntersection=m.numClipIntersection,a.vertexAlphas=m.vertexAlphas,a.vertexTangents=m.vertexTangents,a.toneMapping=m.toneMapping}function iJ(k,m,a,r,l){if(m.isScene!==!0)m=i0;W0.resetTextureUnits();let A=m.fog,j=r.isMeshStandardMaterial?m.environment:null,x=P===null?E.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:"srgb-linear",f=(r.isMeshStandardMaterial?L:S).get(r.envMap||j),g=r.vertexColors===!0&&!!a.attributes.color&&a.attributes.color.itemSize===4,d=!!a.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),i=!!a.morphAttributes.position,V0=!!a.morphAttributes.normal,C0=!!a.morphAttributes.color,p0=0;if(r.toneMapped){if(P===null||P.isXRRenderTarget===!0)p0=E.toneMapping}let A8=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,V8=A8!==void 0?A8.length:0,h0=q0.get(r),I8=N.state.lights;if(R0===!0){if(m0===!0||k!==M){let M5=k===M&&r.id===v;a0.setState(r,k,M5)}}let e0=!1;if(r.version===h0.__version){if(h0.needsLights&&h0.lightsStateVersion!==I8.state.version)e0=!0;else if(h0.outputColorSpace!==x)e0=!0;else if(l.isBatchedMesh&&h0.batching===!1)e0=!0;else if(!l.isBatchedMesh&&h0.batching===!0)e0=!0;else if(l.isBatchedMesh&&h0.batchingColor===!0&&l.colorTexture===null)e0=!0;else if(l.isBatchedMesh&&h0.batchingColor===!1&&l.colorTexture!==null)e0=!0;else if(l.isInstancedMesh&&h0.instancing===!1)e0=!0;else if(!l.isInstancedMesh&&h0.instancing===!0)e0=!0;else if(l.isSkinnedMesh&&h0.skinning===!1)e0=!0;else if(!l.isSkinnedMesh&&h0.skinning===!0)e0=!0;else if(l.isInstancedMesh&&h0.instancingColor===!0&&l.instanceColor===null)e0=!0;else if(l.isInstancedMesh&&h0.instancingColor===!1&&l.instanceColor!==null)e0=!0;else if(l.isInstancedMesh&&h0.instancingMorph===!0&&l.morphTexture===null)e0=!0;else if(l.isInstancedMesh&&h0.instancingMorph===!1&&l.morphTexture!==null)e0=!0;else if(h0.envMap!==f)e0=!0;else if(r.fog===!0&&h0.fog!==A)e0=!0;else if(h0.numClippingPlanes!==void 0&&(h0.numClippingPlanes!==a0.numPlanes||h0.numIntersection!==a0.numIntersection))e0=!0;else if(h0.vertexAlphas!==g)e0=!0;else if(h0.vertexTangents!==d)e0=!0;else if(h0.morphTargets!==i)e0=!0;else if(h0.morphNormals!==V0)e0=!0;else if(h0.morphColors!==C0)e0=!0;else if(h0.toneMapping!==p0)e0=!0;else if(h0.morphTargetsCount!==V8)e0=!0}else e0=!0,h0.__version=r.version;let o8=h0.currentProgram;if(e0===!0)o8=T6(r,m,l);let l5=!1,a8=!1,c5=!1,C8=o8.getUniforms(),f5=h0.uniforms;if(O0.useProgram(o8.program))l5=!0,a8=!0,c5=!0;if(r.id!==v)v=r.id,a8=!0;if(l5||M!==k){if(O0.buffers.depth.getReversed())y0.copy(k.projectionMatrix),p4(y0),g4(y0),C8.setValue(y,"projectionMatrix",y0);else C8.setValue(y,"projectionMatrix",k.projectionMatrix);C8.setValue(y,"viewMatrix",k.matrixWorldInverse);let $6=C8.map.cameraPosition;if($6!==void 0)$6.setValue(y,n0.setFromMatrixPosition(k.matrixWorld));if(g0.logarithmicDepthBuffer)C8.setValue(y,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2));if(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)C8.setValue(y,"isOrthographic",k.isOrthographicCamera===!0);if(M!==k)M=k,a8=!0,c5=!0}if(l.isSkinnedMesh){C8.setOptional(y,l,"bindMatrix"),C8.setOptional(y,l,"bindMatrixInverse");let M5=l.skeleton;if(M5){if(M5.boneTexture===null)M5.computeBoneTexture();C8.setValue(y,"boneTexture",M5.boneTexture,W0)}}if(l.isBatchedMesh){if(C8.setOptional(y,l,"batchingTexture"),C8.setValue(y,"batchingTexture",l._matricesTexture,W0),C8.setOptional(y,l,"batchingIdTexture"),C8.setValue(y,"batchingIdTexture",l._indirectTexture,W0),C8.setOptional(y,l,"batchingColorTexture"),l._colorsTexture!==null)C8.setValue(y,"batchingColorTexture",l._colorsTexture,W0)}let f9=a.morphAttributes;if(f9.position!==void 0||f9.normal!==void 0||f9.color!==void 0)Y8.update(l,a,o8);if(a8||h0.receiveShadow!==l.receiveShadow)h0.receiveShadow=l.receiveShadow,C8.setValue(y,"receiveShadow",l.receiveShadow);if(r.isMeshGouraudMaterial&&r.envMap!==null)f5.envMap.value=f,f5.flipEnvMap.value=f.isCubeTexture&&f.isRenderTargetTexture===!1?-1:1;if(r.isMeshStandardMaterial&&r.envMap===null&&m.environment!==null)f5.envMapIntensity.value=m.environmentIntensity;if(a8){if(C8.setValue(y,"toneMappingExposure",E.toneMappingExposure),h0.needsLights)y9(f5,c5);if(A&&r.fog===!0)b0.refreshFogUniforms(f5,A);b0.refreshMaterialUniforms(f5,r,U0,t,N.state.transmissionRenderTarget[k.id]),t9.upload(y,v7(h0),f5,W0)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0)t9.upload(y,v7(h0),f5,W0),r.uniformsNeedUpdate=!1;if(r.isSpriteMaterial)C8.setValue(y,"center",l.center);if(C8.setValue(y,"modelViewMatrix",l.modelViewMatrix),C8.setValue(y,"normalMatrix",l.normalMatrix),C8.setValue(y,"modelMatrix",l.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let M5=r.uniformsGroups;for(let $6=0,W6=M5.length;$6<W6;$6++){let kQ=M5[$6];L8.update(kQ,o8),L8.bind(kQ,o8)}}return o8}function y9(k,m){k.ambientLightColor.needsUpdate=m,k.lightProbe.needsUpdate=m,k.directionalLights.needsUpdate=m,k.directionalLightShadows.needsUpdate=m,k.pointLights.needsUpdate=m,k.pointLightShadows.needsUpdate=m,k.spotLights.needsUpdate=m,k.spotLightShadows.needsUpdate=m,k.rectAreaLights.needsUpdate=m,k.hemisphereLights.needsUpdate=m}function e6(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}if(this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(k,m,a){q0.get(k.texture).__webglTexture=m,q0.get(k.depthTexture).__webglTexture=a;let r=q0.get(k);if(r.__hasExternalTextures=!0,r.__autoAllocateDepthBuffer=a===void 0,!r.__autoAllocateDepthBuffer){if(M0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),r.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(k,m){let a=q0.get(k);a.__webglFramebuffer=m,a.__useDefaultFramebuffer=m===void 0},this.setRenderTarget=function(k,m=0,a=0){P=k,T=m,_=a;let r=!0,l=null,A=!1,j=!1;if(k){let f=q0.get(k);if(f.__useDefaultFramebuffer!==void 0)O0.bindFramebuffer(y.FRAMEBUFFER,null),r=!1;else if(f.__webglFramebuffer===void 0)W0.setupRenderTarget(k);else if(f.__hasExternalTextures)W0.rebindTextures(k,q0.get(k.texture).__webglTexture,q0.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let i=k.depthTexture;if(f.__boundDepthTexture!==i){if(i!==null&&q0.has(i)&&(k.width!==i.image.width||k.height!==i.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W0.setupDepthRenderbuffer(k)}}let g=k.texture;if(g.isData3DTexture||g.isDataArrayTexture||g.isCompressedArrayTexture)j=!0;let d=q0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget){if(Array.isArray(d[m]))l=d[m][a];else l=d[m];A=!0}else if(k.samples>0&&W0.useMultisampledRTT(k)===!1)l=q0.get(k).__webglMultisampledFramebuffer;else if(Array.isArray(d))l=d[a];else l=d;z.copy(k.viewport),w.copy(k.scissor),h=k.scissorTest}else z.copy(_0).multiplyScalar(U0).floor(),w.copy(l0).multiplyScalar(U0).floor(),h=s0;if(O0.bindFramebuffer(y.FRAMEBUFFER,l)&&r)O0.drawBuffers(k,l);if(O0.viewport(z),O0.scissor(w),O0.setScissorTest(h),A){let f=q0.get(k.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+m,f.__webglTexture,a)}else if(j){let f=q0.get(k.texture),g=m||0;y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,f.__webglTexture,a||0,g)}v=-1},this.readRenderTargetPixels=function(k,m,a,r,l,A,j){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let x=q0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&j!==void 0)x=x[j];if(x){O0.bindFramebuffer(y.FRAMEBUFFER,x);try{let f=k.texture,g=f.format,d=f.type;if(!g0.textureFormatReadable(g)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!g0.textureTypeReadable(d)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(m>=0&&m<=k.width-r&&(a>=0&&a<=k.height-l))y.readPixels(m,a,r,l,t0.convert(g),t0.convert(d),A)}finally{let f=P!==null?q0.get(P).__webglFramebuffer:null;O0.bindFramebuffer(y.FRAMEBUFFER,f)}}},this.readRenderTargetPixelsAsync=async function(k,m,a,r,l,A,j){if(!(k&&k.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let x=q0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&j!==void 0)x=x[j];if(x){let f=k.texture,g=f.format,d=f.type;if(!g0.textureFormatReadable(g))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!g0.textureTypeReadable(d))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(m>=0&&m<=k.width-r&&(a>=0&&a<=k.height-l)){O0.bindFramebuffer(y.FRAMEBUFFER,x);let i=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,i),y.bufferData(y.PIXEL_PACK_BUFFER,A.byteLength,y.STREAM_READ),y.readPixels(m,a,r,l,t0.convert(g),t0.convert(d),0);let V0=P!==null?q0.get(P).__webglFramebuffer:null;O0.bindFramebuffer(y.FRAMEBUFFER,V0);let C0=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await b4(y,C0,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,i),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,A),y.deleteBuffer(i),y.deleteSync(C0),A}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,m=null,a=0){if(k.isTexture!==!0)i9("WebGLRenderer: copyFramebufferToTexture function signature has changed."),m=arguments[0]||null,k=arguments[1];let r=Math.pow(2,-a),l=Math.floor(k.image.width*r),A=Math.floor(k.image.height*r),j=m!==null?m.x:0,x=m!==null?m.y:0;W0.setTexture2D(k,0),y.copyTexSubImage2D(y.TEXTURE_2D,a,0,0,j,x,l,A),O0.unbindTexture()},this.copyTextureToTexture=function(k,m,a=null,r=null,l=0){if(k.isTexture!==!0)i9("WebGLRenderer: copyTextureToTexture function signature has changed."),r=arguments[0]||null,k=arguments[1],m=arguments[2],l=arguments[3]||0,a=null;let A,j,x,f,g,d,i,V0,C0,p0=k.isCompressedTexture?k.mipmaps[l]:k.image;if(a!==null)A=a.max.x-a.min.x,j=a.max.y-a.min.y,x=a.isBox3?a.max.z-a.min.z:1,f=a.min.x,g=a.min.y,d=a.isBox3?a.min.z:0;else A=p0.width,j=p0.height,x=p0.depth||1,f=0,g=0,d=0;if(r!==null)i=r.x,V0=r.y,C0=r.z;else i=0,V0=0,C0=0;let A8=t0.convert(m.format),V8=t0.convert(m.type),h0;if(m.isData3DTexture)W0.setTexture3D(m,0),h0=y.TEXTURE_3D;else if(m.isDataArrayTexture||m.isCompressedArrayTexture)W0.setTexture2DArray(m,0),h0=y.TEXTURE_2D_ARRAY;else W0.setTexture2D(m,0),h0=y.TEXTURE_2D;y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,m.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,m.unpackAlignment);let I8=y.getParameter(y.UNPACK_ROW_LENGTH),e0=y.getParameter(y.UNPACK_IMAGE_HEIGHT),o8=y.getParameter(y.UNPACK_SKIP_PIXELS),l5=y.getParameter(y.UNPACK_SKIP_ROWS),a8=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,p0.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,p0.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,f),y.pixelStorei(y.UNPACK_SKIP_ROWS,g),y.pixelStorei(y.UNPACK_SKIP_IMAGES,d);let c5=k.isDataArrayTexture||k.isData3DTexture,C8=m.isDataArrayTexture||m.isData3DTexture;if(k.isRenderTargetTexture||k.isDepthTexture){let f5=q0.get(k),f9=q0.get(m),M5=q0.get(f5.__renderTarget),$6=q0.get(f9.__renderTarget);O0.bindFramebuffer(y.READ_FRAMEBUFFER,M5.__webglFramebuffer),O0.bindFramebuffer(y.DRAW_FRAMEBUFFER,$6.__webglFramebuffer);for(let W6=0;W6<x;W6++){if(c5)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,q0.get(k).__webglTexture,l,d+W6);if(k.isDepthTexture){if(C8)y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,q0.get(m).__webglTexture,l,C0+W6);y.blitFramebuffer(f,g,A,j,i,V0,A,j,y.DEPTH_BUFFER_BIT,y.NEAREST)}else if(C8)y.copyTexSubImage3D(h0,l,i,V0,C0+W6,f,g,A,j);else y.copyTexSubImage2D(h0,l,i,V0,C0+W6,f,g,A,j)}O0.bindFramebuffer(y.READ_FRAMEBUFFER,null),O0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(C8)if(k.isDataTexture||k.isData3DTexture)y.texSubImage3D(h0,l,i,V0,C0,A,j,x,A8,V8,p0.data);else if(m.isCompressedArrayTexture)y.compressedTexSubImage3D(h0,l,i,V0,C0,A,j,x,A8,p0.data);else y.texSubImage3D(h0,l,i,V0,C0,A,j,x,A8,V8,p0);else if(k.isDataTexture)y.texSubImage2D(y.TEXTURE_2D,l,i,V0,A,j,A8,V8,p0.data);else if(k.isCompressedTexture)y.compressedTexSubImage2D(y.TEXTURE_2D,l,i,V0,p0.width,p0.height,A8,p0.data);else y.texSubImage2D(y.TEXTURE_2D,l,i,V0,A,j,A8,V8,p0);if(y.pixelStorei(y.UNPACK_ROW_LENGTH,I8),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,e0),y.pixelStorei(y.UNPACK_SKIP_PIXELS,o8),y.pixelStorei(y.UNPACK_SKIP_ROWS,l5),y.pixelStorei(y.UNPACK_SKIP_IMAGES,a8),l===0&&m.generateMipmaps)y.generateMipmap(h0);O0.unbindTexture()},this.copyTextureToTexture3D=function(k,m,a=null,r=null,l=0){if(k.isTexture!==!0)i9("WebGLRenderer: copyTextureToTexture3D function signature has changed."),a=arguments[0]||null,r=arguments[1]||null,k=arguments[2],m=arguments[3],l=arguments[4]||0;return i9('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(k,m,a,r,l)},this.initRenderTarget=function(k){if(q0.get(k).__webglFramebuffer===void 0)W0.setupRenderTarget(k)},this.initTexture=function(k){if(k.isCubeTexture)W0.setTextureCube(k,0);else if(k.isData3DTexture)W0.setTexture3D(k,0);else if(k.isDataArrayTexture||k.isCompressedArrayTexture)W0.setTexture2DArray(k,0);else W0.setTexture2D(k,0);O0.unbindTexture()},this.resetState=function(){T=0,_=0,P=null,O0.reset(),Z8.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Z=this.getContext();Z.drawingBufferColorspace=G8._getDrawingBufferColorSpace(J),Z.unpackColorSpace=G8._getUnpackColorSpace()}}class IJ{constructor(J,Z=0.00025){this.isFogExp2=!0,this.name="",this.color=new K0(J),this.density=Z}clone(){return new IJ(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class U7 extends k8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new g5,this.environmentIntensity=1,this.environmentRotation=new g5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Z){if(super.copy(J,Z),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Z=super.toJSON(J);if(this.fog!==null)Z.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Z.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Z.object.backgroundIntensity=this.backgroundIntensity;if(Z.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Z.object.environmentIntensity=this.environmentIntensity;return Z.object.environmentRotation=this.environmentRotation.toArray(),Z}}class cZ{constructor(J,Z){this.isInterleavedBuffer=!0,this.array=J,this.stride=Z,this.count=J!==void 0?J.length/Z:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=p5()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Z,Q){J*=this.stride,Q*=Z.stride;for(let $=0,W=this.stride;$<W;$++)this.array[J+$]=Z.array[Q+$];return this}set(J,Z=0){return this.array.set(J,Z),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=p5();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let Z=new this.array.constructor(J.arrayBuffers[this.array.buffer._uuid]),Q=new this.constructor(Z,this.stride);return Q.setUsage(this.usage),Q}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=p5();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var W5=new I;class $7{constructor(J,Z,Q,$=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Z,this.offset=Q,this.normalized=$}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Z=0,Q=this.data.count;Z<Q;Z++)W5.fromBufferAttribute(this,Z),W5.applyMatrix4(J),this.setXYZ(Z,W5.x,W5.y,W5.z);return this}applyNormalMatrix(J){for(let Z=0,Q=this.count;Z<Q;Z++)W5.fromBufferAttribute(this,Z),W5.applyNormalMatrix(J),this.setXYZ(Z,W5.x,W5.y,W5.z);return this}transformDirection(J){for(let Z=0,Q=this.count;Z<Q;Z++)W5.fromBufferAttribute(this,Z),W5.transformDirection(J),this.setXYZ(Z,W5.x,W5.y,W5.z);return this}getComponent(J,Z){let Q=this.array[J*this.data.stride+this.offset+Z];if(this.normalized)Q=S5(Q,this.array);return Q}setComponent(J,Z,Q){if(this.normalized)Q=O8(Q,this.array);return this.data.array[J*this.data.stride+this.offset+Z]=Q,this}setX(J,Z){if(this.normalized)Z=O8(Z,this.array);return this.data.array[J*this.data.stride+this.offset]=Z,this}setY(J,Z){if(this.normalized)Z=O8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+1]=Z,this}setZ(J,Z){if(this.normalized)Z=O8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+2]=Z,this}setW(J,Z){if(this.normalized)Z=O8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+3]=Z,this}getX(J){let Z=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Z=S5(Z,this.array);return Z}getY(J){let Z=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Z=S5(Z,this.array);return Z}getZ(J){let Z=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Z=S5(Z,this.array);return Z}getW(J){let Z=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Z=S5(Z,this.array);return Z}setXY(J,Z,Q){if(J=J*this.data.stride+this.offset,this.normalized)Z=O8(Z,this.array),Q=O8(Q,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this}setXYZ(J,Z,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Z=O8(Z,this.array),Q=O8(Q,this.array),$=O8($,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this.data.array[J+2]=$,this}setXYZW(J,Z,Q,$,W){if(J=J*this.data.stride+this.offset,this.normalized)Z=O8(Z,this.array),Q=O8(Q,this.array),$=O8($,this.array),W=O8(W,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this.data.array[J+2]=$,this.data.array[J+3]=W,this}clone(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Z=[];for(let Q=0;Q<this.count;Q++){let $=Q*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Z.push(this.data.array[$+W])}return new T8(new this.array.constructor(Z),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new $7(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Z=[];for(let Q=0;Q<this.count;Q++){let $=Q*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Z.push(this.data.array[$+W])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Z,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class u6 extends t5{static get type(){return"SpriteMaterial"}constructor(J){super();this.isSpriteMaterial=!0,this.color=new K0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var F9,u9=new I,D9=new I,N9=new I,E9=new $0,m9=new $0,OW=new D8,JJ=new I,l9=new I,ZJ=new I,z$=new $0,BZ=new $0,B$=new $0;class L9 extends k8{constructor(J=new u6){super();if(this.isSprite=!0,this.type="Sprite",F9===void 0){F9=new E8;let Z=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),Q=new cZ(Z,5);F9.setIndex([0,1,2,0,2,3]),F9.setAttribute("position",new $7(Q,3,0,!1)),F9.setAttribute("uv",new $7(Q,2,3,!1))}this.geometry=F9,this.material=J,this.center=new $0(0.5,0.5)}raycast(J,Z){if(J.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(D9.setFromMatrixScale(this.matrixWorld),OW.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),N9.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)D9.multiplyScalar(-N9.z);let Q=this.material.rotation,$,W;if(Q!==0)W=Math.cos(Q),$=Math.sin(Q);let Y=this.center;QJ(JJ.set(-0.5,-0.5,0),N9,Y,D9,$,W),QJ(l9.set(0.5,-0.5,0),N9,Y,D9,$,W),QJ(ZJ.set(0.5,0.5,0),N9,Y,D9,$,W),z$.set(0,0),BZ.set(1,0),B$.set(1,1);let X=J.ray.intersectTriangle(JJ,l9,ZJ,!1,u9);if(X===null){if(QJ(l9.set(-0.5,0.5,0),N9,Y,D9,$,W),BZ.set(0,1),X=J.ray.intersectTriangle(JJ,ZJ,l9,!1,u9),X===null)return}let K=J.ray.origin.distanceTo(u9);if(K<J.near||K>J.far)return;Z.push({distance:K,point:u9.clone(),uv:B5.getInterpolation(u9,JJ,l9,ZJ,z$,BZ,B$,new $0),face:null,object:this})}copy(J,Z){if(super.copy(J,Z),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}}function QJ(J,Z,Q,$,W,Y){if(E9.subVectors(J,Q).addScalar(0.5).multiply($),W!==void 0)m9.x=Y*E9.x-W*E9.y,m9.y=W*E9.x+Y*E9.y;else m9.copy(E9);J.copy(Z),J.x+=m9.x,J.y+=m9.y,J.applyMatrix4(OW)}class RW extends e8{constructor(J=null,Z=1,Q=1,$,W,Y,X,K,H=1003,U=1003,q,G){super(null,Y,X,K,H,U,$,W,q,G);this.isDataTexture=!0,this.image={data:J,width:Z,height:Q},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class DJ extends T8{constructor(J,Z,Q,$=1){super(J,Z,Q);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=$}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var O9=new D8,_$=new D8,$J=[],L$=new F6,jq=new D8,c9=new s,d9=new D6;class m6 extends s{constructor(J,Z,Q){super(J,Z);this.isInstancedMesh=!0,this.instanceMatrix=new DJ(new Float32Array(Q*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Q,this.boundingBox=null,this.boundingSphere=null;for(let $=0;$<Q;$++)this.setMatrixAt($,jq)}computeBoundingBox(){let J=this.geometry,Z=this.count;if(this.boundingBox===null)this.boundingBox=new F6;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let Q=0;Q<Z;Q++)this.getMatrixAt(Q,O9),L$.copy(J.boundingBox).applyMatrix4(O9),this.boundingBox.union(L$)}computeBoundingSphere(){let J=this.geometry,Z=this.count;if(this.boundingSphere===null)this.boundingSphere=new D6;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Q=0;Q<Z;Q++)this.getMatrixAt(Q,O9),d9.copy(J.boundingSphere).applyMatrix4(O9),this.boundingSphere.union(d9)}copy(J,Z){if(super.copy(J,Z),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Z){Z.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Z){Z.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Z){let Q=Z.morphTargetInfluences,$=this.morphTexture.source.data.data,W=Q.length+1,Y=J*W+1;for(let X=0;X<Q.length;X++)Q[X]=$[Y+X]}raycast(J,Z){let Q=this.matrixWorld,$=this.count;if(c9.geometry=this.geometry,c9.material=this.material,c9.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(d9.copy(this.boundingSphere),d9.applyMatrix4(Q),J.ray.intersectsSphere(d9)===!1)return;for(let W=0;W<$;W++){this.getMatrixAt(W,O9),_$.multiplyMatrices(Q,O9),c9.matrixWorld=_$,c9.raycast(J,$J);for(let Y=0,X=$J.length;Y<X;Y++){let K=$J[Y];K.instanceId=W,K.object=this,Z.push(K)}$J.length=0}}setColorAt(J,Z){if(this.instanceColor===null)this.instanceColor=new DJ(new Float32Array(this.instanceMatrix.count*3).fill(1),3);Z.toArray(this.instanceColor.array,J*3)}setMatrixAt(J,Z){Z.toArray(this.instanceMatrix.array,J*16)}setMorphAt(J,Z){let Q=Z.morphTargetInfluences,$=Q.length+1;if(this.morphTexture===null)this.morphTexture=new RW(new Float32Array($*this.count),$,this.count,1028,1015);let W=this.morphTexture.source.data.data,Y=0;for(let H=0;H<Q.length;H++)Y+=Q[H];let X=this.geometry.morphTargetsRelative?1:1-Y,K=$*J;W[K]=X,W.set(Q,K+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class kJ extends t5{static get type(){return"LineBasicMaterial"}constructor(J){super();this.isLineBasicMaterial=!0,this.color=new K0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var NJ=new I,EJ=new I,C$=new D8,n9=new q7,WJ=new D6,_Z=new I,P$=new I;class MW extends k8{constructor(J=new E8,Z=new kJ){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){return super.copy(J,Z),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Z=J.attributes.position,Q=[0];for(let $=1,W=Z.count;$<W;$++)NJ.fromBufferAttribute(Z,$-1),EJ.fromBufferAttribute(Z,$),Q[$]=Q[$-1],Q[$]+=NJ.distanceTo(EJ);J.setAttribute("lineDistance",new r0(Q,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(J,Z){let Q=this.geometry,$=this.matrixWorld,W=J.params.Line.threshold,Y=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(WJ.copy(Q.boundingSphere),WJ.applyMatrix4($),WJ.radius+=W,J.ray.intersectsSphere(WJ)===!1)return;C$.copy($).invert(),n9.copy(J.ray).applyMatrix4(C$);let X=W/((this.scale.x+this.scale.y+this.scale.z)/3),K=X*X,H=this.isLineSegments?2:1,U=Q.index,G=Q.attributes.position;if(U!==null){let V=Math.max(0,Y.start),D=Math.min(U.count,Y.start+Y.count);for(let O=V,R=D-1;O<R;O+=H){let N=U.getX(O),F=U.getX(O+1),C=YJ(this,J,n9,K,N,F);if(C)Z.push(C)}if(this.isLineLoop){let O=U.getX(D-1),R=U.getX(V),N=YJ(this,J,n9,K,O,R);if(N)Z.push(N)}}else{let V=Math.max(0,Y.start),D=Math.min(G.count,Y.start+Y.count);for(let O=V,R=D-1;O<R;O+=H){let N=YJ(this,J,n9,K,O,O+1);if(N)Z.push(N)}if(this.isLineLoop){let O=YJ(this,J,n9,K,D-1,V);if(O)Z.push(O)}}}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let X=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=W}}}}}function YJ(J,Z,Q,$,W,Y){let X=J.geometry.attributes.position;if(NJ.fromBufferAttribute(X,W),EJ.fromBufferAttribute(X,Y),Q.distanceSqToSegment(NJ,EJ,_Z,P$)>$)return;_Z.applyMatrix4(J.matrixWorld);let H=Z.ray.origin.distanceTo(_Z);if(H<Z.near||H>Z.far)return;return{distance:H,point:P$.clone().applyMatrix4(J.matrixWorld),index:W,face:null,faceIndex:null,barycoord:null,object:J}}var A$=new I,I$=new I;class dZ extends MW{constructor(J,Z){super(J,Z);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Z=J.attributes.position,Q=[];for(let $=0,W=Z.count;$<W;$+=2)A$.fromBufferAttribute(Z,$),I$.fromBufferAttribute(Z,$+1),Q[$]=$===0?0:Q[$-1],Q[$+1]=Q[$]+A$.distanceTo(I$);J.setAttribute("lineDistance",new r0(Q,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class wJ extends t5{static get type(){return"PointsMaterial"}constructor(J){super();this.isPointsMaterial=!0,this.color=new K0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var k$=new D8,wZ=new q7,XJ=new D6,KJ=new I;class V7 extends k8{constructor(J=new E8,Z=new wJ){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){return super.copy(J,Z),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}raycast(J,Z){let Q=this.geometry,$=this.matrixWorld,W=J.params.Points.threshold,Y=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(XJ.copy(Q.boundingSphere),XJ.applyMatrix4($),XJ.radius+=W,J.ray.intersectsSphere(XJ)===!1)return;k$.copy($).invert(),wZ.copy(J.ray).applyMatrix4(k$);let X=W/((this.scale.x+this.scale.y+this.scale.z)/3),K=X*X,H=Q.index,q=Q.attributes.position;if(H!==null){let G=Math.max(0,Y.start),V=Math.min(H.count,Y.start+Y.count);for(let D=G,O=V;D<O;D++){let R=H.getX(D);KJ.fromBufferAttribute(q,R),w$(KJ,R,K,$,J,Z,this)}}else{let G=Math.max(0,Y.start),V=Math.min(q.count,Y.start+Y.count);for(let D=G,O=V;D<O;D++)KJ.fromBufferAttribute(q,D),w$(KJ,D,K,$,J,Z,this)}}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let X=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=W}}}}}function w$(J,Z,Q,$,W,Y,X){let K=wZ.distanceSqToPoint(J);if(K<Q){let H=new I;wZ.closestPointToPoint(J,H),H.applyMatrix4($);let U=W.ray.origin.distanceTo(H);if(U<W.near||U>W.far)return;Y.push({distance:U,distanceToRay:Math.sqrt(K),point:H,index:Z,face:null,faceIndex:null,barycoord:null,object:X})}}class G7 extends e8{constructor(J,Z,Q,$,W,Y,X,K,H){super(J,Z,Q,$,W,Y,X,K,H);this.isCanvasTexture=!0,this.needsUpdate=!0}}class v5{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Z){let Q=this.getUtoTmapping(J);return this.getPoint(Q,Z)}getPoints(J=5){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPoint(Q/J));return Z}getSpacedPoints(J=5){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPointAt(Q/J));return Z}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Z=[],Q,$=this.getPoint(0),W=0;Z.push(0);for(let Y=1;Y<=J;Y++)Q=this.getPoint(Y/J),W+=Q.distanceTo($),Z.push(W),$=Q;return this.cacheArcLengths=Z,Z}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Z){let Q=this.getLengths(),$=0,W=Q.length,Y;if(Z)Y=Z;else Y=J*Q[W-1];let X=0,K=W-1,H;while(X<=K)if($=Math.floor(X+(K-X)/2),H=Q[$]-Y,H<0)X=$+1;else if(H>0)K=$-1;else{K=$;break}if($=K,Q[$]===Y)return $/(W-1);let U=Q[$],G=Q[$+1]-U,V=(Y-U)/G;return($+V)/(W-1)}getTangent(J,Z){let $=J-0.0001,W=J+0.0001;if($<0)$=0;if(W>1)W=1;let Y=this.getPoint($),X=this.getPoint(W),K=Z||(Y.isVector2?new $0:new I);return K.copy(X).sub(Y).normalize(),K}getTangentAt(J,Z){let Q=this.getUtoTmapping(J);return this.getTangent(Q,Z)}computeFrenetFrames(J,Z){let Q=new I,$=[],W=[],Y=[],X=new I,K=new D8;for(let V=0;V<=J;V++){let D=V/J;$[V]=this.getTangentAt(D,new I)}W[0]=new I,Y[0]=new I;let H=Number.MAX_VALUE,U=Math.abs($[0].x),q=Math.abs($[0].y),G=Math.abs($[0].z);if(U<=H)H=U,Q.set(1,0,0);if(q<=H)H=q,Q.set(0,1,0);if(G<=H)Q.set(0,0,1);X.crossVectors($[0],Q).normalize(),W[0].crossVectors($[0],X),Y[0].crossVectors($[0],W[0]);for(let V=1;V<=J;V++){if(W[V]=W[V-1].clone(),Y[V]=Y[V-1].clone(),X.crossVectors($[V-1],$[V]),X.length()>Number.EPSILON){X.normalize();let D=Math.acos(n8($[V-1].dot($[V]),-1,1));W[V].applyMatrix4(K.makeRotationAxis(X,D))}Y[V].crossVectors($[V],W[V])}if(Z===!0){let V=Math.acos(n8(W[0].dot(W[J]),-1,1));if(V/=J,$[0].dot(X.crossVectors(W[0],W[J]))>0)V=-V;for(let D=1;D<=J;D++)W[D].applyMatrix4(K.makeRotationAxis($[D],V*D)),Y[D].crossVectors($[D],W[D])}return{tangents:$,normals:W,binormals:Y}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class TJ extends v5{constructor(J=0,Z=0,Q=1,$=1,W=0,Y=Math.PI*2,X=!1,K=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Z,this.xRadius=Q,this.yRadius=$,this.aStartAngle=W,this.aEndAngle=Y,this.aClockwise=X,this.aRotation=K}getPoint(J,Z=new $0){let Q=Z,$=Math.PI*2,W=this.aEndAngle-this.aStartAngle,Y=Math.abs(W)<Number.EPSILON;while(W<0)W+=$;while(W>$)W-=$;if(W<Number.EPSILON)if(Y)W=0;else W=$;if(this.aClockwise===!0&&!Y)if(W===$)W=-$;else W=W-$;let X=this.aStartAngle+J*W,K=this.aX+this.xRadius*Math.cos(X),H=this.aY+this.yRadius*Math.sin(X);if(this.aRotation!==0){let U=Math.cos(this.aRotation),q=Math.sin(this.aRotation),G=K-this.aX,V=H-this.aY;K=G*U-V*q+this.aX,H=G*q+V*U+this.aY}return Q.set(K,H)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class zW extends TJ{constructor(J,Z,Q,$,W,Y){super(J,Z,Q,Q,$,W,Y);this.isArcCurve=!0,this.type="ArcCurve"}}function nZ(){let J=0,Z=0,Q=0,$=0;function W(Y,X,K,H){J=Y,Z=K,Q=-3*Y+3*X-2*K-H,$=2*Y-2*X+K+H}return{initCatmullRom:function(Y,X,K,H,U){W(X,K,U*(K-Y),U*(H-X))},initNonuniformCatmullRom:function(Y,X,K,H,U,q,G){let V=(X-Y)/U-(K-Y)/(U+q)+(K-X)/q,D=(K-X)/q-(H-X)/(q+G)+(H-K)/G;V*=q,D*=q,W(X,K,V,D)},calc:function(Y){let X=Y*Y,K=X*Y;return J+Z*Y+Q*X+$*K}}}var qJ=new I,LZ=new nZ,CZ=new nZ,PZ=new nZ;class E6 extends v5{constructor(J=[],Z=!1,Q="centripetal",$=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Z,this.curveType=Q,this.tension=$}getPoint(J,Z=new I){let Q=Z,$=this.points,W=$.length,Y=(W-(this.closed?0:1))*J,X=Math.floor(Y),K=Y-X;if(this.closed)X+=X>0?0:(Math.floor(Math.abs(X)/W)+1)*W;else if(K===0&&X===W-1)X=W-2,K=1;let H,U;if(this.closed||X>0)H=$[(X-1)%W];else qJ.subVectors($[0],$[1]).add($[0]),H=qJ;let q=$[X%W],G=$[(X+1)%W];if(this.closed||X+2<W)U=$[(X+2)%W];else qJ.subVectors($[W-1],$[W-2]).add($[W-1]),U=qJ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let V=this.curveType==="chordal"?0.5:0.25,D=Math.pow(H.distanceToSquared(q),V),O=Math.pow(q.distanceToSquared(G),V),R=Math.pow(G.distanceToSquared(U),V);if(O<0.0001)O=1;if(D<0.0001)D=O;if(R<0.0001)R=O;LZ.initNonuniformCatmullRom(H.x,q.x,G.x,U.x,D,O,R),CZ.initNonuniformCatmullRom(H.y,q.y,G.y,U.y,D,O,R),PZ.initNonuniformCatmullRom(H.z,q.z,G.z,U.z,D,O,R)}else if(this.curveType==="catmullrom")LZ.initCatmullRom(H.x,q.x,G.x,U.x,this.tension),CZ.initCatmullRom(H.y,q.y,G.y,U.y,this.tension),PZ.initCatmullRom(H.z,q.z,G.z,U.z,this.tension);return Q.set(LZ.calc(K),CZ.calc(K),PZ.calc(K)),Q}copy(J){super.copy(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push($.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,Q=this.points.length;Z<Q;Z++){let $=this.points[Z];J.points.push($.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push(new I().fromArray($))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function T$(J,Z,Q,$,W){let Y=($-Z)*0.5,X=(W-Q)*0.5,K=J*J,H=J*K;return(2*Q-2*$+Y+X)*H+(-3*Q+3*$-2*Y-X)*K+Y*J+Q}function xq(J,Z){let Q=1-J;return Q*Q*Z}function yq(J,Z){return 2*(1-J)*J*Z}function fq(J,Z){return J*J*Z}function e9(J,Z,Q,$){return xq(J,Z)+yq(J,Q)+fq(J,$)}function hq(J,Z){let Q=1-J;return Q*Q*Q*Z}function bq(J,Z){let Q=1-J;return 3*Q*Q*J*Z}function pq(J,Z){return 3*(1-J)*J*J*Z}function gq(J,Z){return J*J*J*Z}function J7(J,Z,Q,$,W){return hq(J,Z)+bq(J,Q)+pq(J,$)+gq(J,W)}class sZ extends v5{constructor(J=new $0,Z=new $0,Q=new $0,$=new $0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Z,this.v2=Q,this.v3=$}getPoint(J,Z=new $0){let Q=Z,$=this.v0,W=this.v1,Y=this.v2,X=this.v3;return Q.set(J7(J,$.x,W.x,Y.x,X.x),J7(J,$.y,W.y,Y.y,X.y)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class BW extends v5{constructor(J=new I,Z=new I,Q=new I,$=new I){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Z,this.v2=Q,this.v3=$}getPoint(J,Z=new I){let Q=Z,$=this.v0,W=this.v1,Y=this.v2,X=this.v3;return Q.set(J7(J,$.x,W.x,Y.x,X.x),J7(J,$.y,W.y,Y.y,X.y),J7(J,$.z,W.z,Y.z,X.z)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class iZ extends v5{constructor(J=new $0,Z=new $0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Z}getPoint(J,Z=new $0){let Q=Z;if(J===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar(J).add(this.v1);return Q}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new $0){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class _W extends v5{constructor(J=new I,Z=new I){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Z}getPoint(J,Z=new I){let Q=Z;if(J===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar(J).add(this.v1);return Q}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new I){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class oZ extends v5{constructor(J=new $0,Z=new $0,Q=new $0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Z,this.v2=Q}getPoint(J,Z=new $0){let Q=Z,$=this.v0,W=this.v1,Y=this.v2;return Q.set(e9(J,$.x,W.x,Y.x),e9(J,$.y,W.y,Y.y)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class aZ extends v5{constructor(J=new I,Z=new I,Q=new I){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Z,this.v2=Q}getPoint(J,Z=new I){let Q=Z,$=this.v0,W=this.v1,Y=this.v2;return Q.set(e9(J,$.x,W.x,Y.x),e9(J,$.y,W.y,Y.y),e9(J,$.z,W.z,Y.z)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class rZ extends v5{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Z=new $0){let Q=Z,$=this.points,W=($.length-1)*J,Y=Math.floor(W),X=W-Y,K=$[Y===0?Y:Y-1],H=$[Y],U=$[Y>$.length-2?$.length-1:Y+1],q=$[Y>$.length-3?$.length-1:Y+2];return Q.set(T$(X,K.x,H.x,U.x,q.x),T$(X,K.y,H.y,U.y,q.y)),Q}copy(J){super.copy(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push($.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,Q=this.points.length;Z<Q;Z++){let $=this.points[Z];J.points.push($.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push(new $0().fromArray($))}return this}}var OJ=Object.freeze({__proto__:null,ArcCurve:zW,CatmullRomCurve3:E6,CubicBezierCurve:sZ,CubicBezierCurve3:BW,EllipseCurve:TJ,LineCurve:iZ,LineCurve3:_W,QuadraticBezierCurve:oZ,QuadraticBezierCurve3:aZ,SplineCurve:rZ});class LW extends v5{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Z=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Z)){let Q=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new OJ[Q](Z,J))}return this}getPoint(J,Z){let Q=J*this.getLength(),$=this.getCurveLengths(),W=0;while(W<$.length){if($[W]>=Q){let Y=$[W]-Q,X=this.curves[W],K=X.getLength(),H=K===0?0:1-Y/K;return X.getPointAt(H,Z)}W++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Z=0;for(let Q=0,$=this.curves.length;Q<$;Q++)Z+=this.curves[Q].getLength(),J.push(Z);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPoint(Q/J));if(this.autoClose)Z.push(Z[0]);return Z}getPoints(J=12){let Z=[],Q;for(let $=0,W=this.curves;$<W.length;$++){let Y=W[$],X=Y.isEllipseCurve?J*2:Y.isLineCurve||Y.isLineCurve3?1:Y.isSplineCurve?J*Y.points.length:J,K=Y.getPoints(X);for(let H=0;H<K.length;H++){let U=K[H];if(Q&&Q.equals(U))continue;Z.push(U),Q=U}}if(this.autoClose&&Z.length>1&&!Z[Z.length-1].equals(Z[0]))Z.push(Z[0]);return Z}copy(J){super.copy(J),this.curves=[];for(let Z=0,Q=J.curves.length;Z<Q;Z++){let $=J.curves[Z];this.curves.push($.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Z=0,Q=this.curves.length;Z<Q;Z++){let $=this.curves[Z];J.curves.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Z=0,Q=J.curves.length;Z<Q;Z++){let $=J.curves[Z];this.curves.push(new OJ[$.type]().fromJSON($))}return this}}class RJ extends LW{constructor(J){super();if(this.type="Path",this.currentPoint=new $0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Z=1,Q=J.length;Z<Q;Z++)this.lineTo(J[Z].x,J[Z].y);return this}moveTo(J,Z){return this.currentPoint.set(J,Z),this}lineTo(J,Z){let Q=new iZ(this.currentPoint.clone(),new $0(J,Z));return this.curves.push(Q),this.currentPoint.set(J,Z),this}quadraticCurveTo(J,Z,Q,$){let W=new oZ(this.currentPoint.clone(),new $0(J,Z),new $0(Q,$));return this.curves.push(W),this.currentPoint.set(Q,$),this}bezierCurveTo(J,Z,Q,$,W,Y){let X=new sZ(this.currentPoint.clone(),new $0(J,Z),new $0(Q,$),new $0(W,Y));return this.curves.push(X),this.currentPoint.set(W,Y),this}splineThru(J){let Z=[this.currentPoint.clone()].concat(J),Q=new rZ(Z);return this.curves.push(Q),this.currentPoint.copy(J[J.length-1]),this}arc(J,Z,Q,$,W,Y){let X=this.currentPoint.x,K=this.currentPoint.y;return this.absarc(J+X,Z+K,Q,$,W,Y),this}absarc(J,Z,Q,$,W,Y){return this.absellipse(J,Z,Q,Q,$,W,Y),this}ellipse(J,Z,Q,$,W,Y,X,K){let H=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+H,Z+U,Q,$,W,Y,X,K),this}absellipse(J,Z,Q,$,W,Y,X,K){let H=new TJ(J,Z,Q,$,W,Y,X,K);if(this.curves.length>0){let q=H.getPoint(0);if(!q.equals(this.currentPoint))this.lineTo(q.x,q.y)}this.curves.push(H);let U=H.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class O6 extends E8{constructor(J=[new $0(0,-0.5),new $0(0.5,0),new $0(0,0.5)],Z=12,Q=0,$=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Z,phiStart:Q,phiLength:$},Z=Math.floor(Z),$=n8($,0,Math.PI*2);let W=[],Y=[],X=[],K=[],H=[],U=1/Z,q=new I,G=new $0,V=new I,D=new I,O=new I,R=0,N=0;for(let F=0;F<=J.length-1;F++)switch(F){case 0:R=J[F+1].x-J[F].x,N=J[F+1].y-J[F].y,V.x=N*1,V.y=-R,V.z=N*0,O.copy(V),V.normalize(),K.push(V.x,V.y,V.z);break;case J.length-1:K.push(O.x,O.y,O.z);break;default:R=J[F+1].x-J[F].x,N=J[F+1].y-J[F].y,V.x=N*1,V.y=-R,V.z=N*0,D.copy(V),V.x+=O.x,V.y+=O.y,V.z+=O.z,V.normalize(),K.push(V.x,V.y,V.z),O.copy(D)}for(let F=0;F<=Z;F++){let C=Q+F*U*$,E=Math.sin(C),B=Math.cos(C);for(let T=0;T<=J.length-1;T++){q.x=J[T].x*E,q.y=J[T].y,q.z=J[T].x*B,Y.push(q.x,q.y,q.z),G.x=F/Z,G.y=T/(J.length-1),X.push(G.x,G.y);let _=K[3*T+0]*E,P=K[3*T+1],v=K[3*T+0]*B;H.push(_,P,v)}}for(let F=0;F<Z;F++)for(let C=0;C<J.length-1;C++){let E=C+F*J.length,B=E,T=E+J.length,_=E+J.length+1,P=E+1;W.push(B,T,P),W.push(_,P,T)}this.setIndex(W),this.setAttribute("position",new r0(Y,3)),this.setAttribute("uv",new r0(X,2)),this.setAttribute("normal",new r0(H,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new O6(J.points,J.segments,J.phiStart,J.phiLength)}}class j5 extends O6{constructor(J=1,Z=1,Q=4,$=8){let W=new RJ;W.absarc(0,-Z/2,J,Math.PI*1.5,0),W.absarc(0,Z/2,J,0,Math.PI*0.5);super(W.getPoints(Q),$);this.type="CapsuleGeometry",this.parameters={radius:J,length:Z,capSegments:Q,radialSegments:$}}static fromJSON(J){return new j5(J.radius,J.length,J.capSegments,J.radialSegments)}}class q5 extends E8{constructor(J=1,Z=32,Q=0,$=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Z,thetaStart:Q,thetaLength:$},Z=Math.max(3,Z);let W=[],Y=[],X=[],K=[],H=new I,U=new $0;Y.push(0,0,0),X.push(0,0,1),K.push(0.5,0.5);for(let q=0,G=3;q<=Z;q++,G+=3){let V=Q+q/Z*$;H.x=J*Math.cos(V),H.y=J*Math.sin(V),Y.push(H.x,H.y,H.z),X.push(0,0,1),U.x=(Y[G]/J+1)/2,U.y=(Y[G+1]/J+1)/2,K.push(U.x,U.y)}for(let q=1;q<=Z;q++)W.push(q,q+1,0);this.setIndex(W),this.setAttribute("position",new r0(Y,3)),this.setAttribute("normal",new r0(X,3)),this.setAttribute("uv",new r0(K,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new q5(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class N8 extends E8{constructor(J=1,Z=1,Q=1,$=32,W=1,Y=!1,X=0,K=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Z,height:Q,radialSegments:$,heightSegments:W,openEnded:Y,thetaStart:X,thetaLength:K};let H=this;$=Math.floor($),W=Math.floor(W);let U=[],q=[],G=[],V=[],D=0,O=[],R=Q/2,N=0;if(F(),Y===!1){if(J>0)C(!0);if(Z>0)C(!1)}this.setIndex(U),this.setAttribute("position",new r0(q,3)),this.setAttribute("normal",new r0(G,3)),this.setAttribute("uv",new r0(V,2));function F(){let E=new I,B=new I,T=0,_=(Z-J)/Q;for(let P=0;P<=W;P++){let v=[],M=P/W,z=M*(Z-J)+J;for(let w=0;w<=$;w++){let h=w/$,b=h*K+X,c=Math.sin(b),n=Math.cos(b);B.x=z*c,B.y=-M*Q+R,B.z=z*n,q.push(B.x,B.y,B.z),E.set(c,_,n).normalize(),G.push(E.x,E.y,E.z),V.push(h,1-M),v.push(D++)}O.push(v)}for(let P=0;P<$;P++)for(let v=0;v<W;v++){let M=O[v][P],z=O[v+1][P],w=O[v+1][P+1],h=O[v][P+1];if(J>0||v!==0)U.push(M,z,h),T+=3;if(Z>0||v!==W-1)U.push(z,w,h),T+=3}H.addGroup(N,T,0),N+=T}function C(E){let B=D,T=new $0,_=new I,P=0,v=E===!0?J:Z,M=E===!0?1:-1;for(let w=1;w<=$;w++)q.push(0,R*M,0),G.push(0,M,0),V.push(0.5,0.5),D++;let z=D;for(let w=0;w<=$;w++){let b=w/$*K+X,c=Math.cos(b),n=Math.sin(b);_.x=v*n,_.y=R*M,_.z=v*c,q.push(_.x,_.y,_.z),G.push(0,M,0),T.x=c*0.5+0.5,T.y=n*0.5*M+0.5,V.push(T.x,T.y),D++}for(let w=0;w<$;w++){let h=B+w,b=z+w;if(E===!0)U.push(b,b+1,h);else U.push(b+1,b,h);P+=3}H.addGroup(N,P,E===!0?1:2),N+=P}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new N8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class R8 extends N8{constructor(J=1,Z=1,Q=32,$=1,W=!1,Y=0,X=Math.PI*2){super(0,J,Z,Q,$,W,Y,X);this.type="ConeGeometry",this.parameters={radius:J,height:Z,radialSegments:Q,heightSegments:$,openEnded:W,thetaStart:Y,thetaLength:X}}static fromJSON(J){return new R8(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class F7 extends E8{constructor(J=[],Z=[],Q=1,$=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Z,radius:Q,detail:$};let W=[],Y=[];if(X($),H(Q),U(),this.setAttribute("position",new r0(W,3)),this.setAttribute("normal",new r0(W.slice(),3)),this.setAttribute("uv",new r0(Y,2)),$===0)this.computeVertexNormals();else this.normalizeNormals();function X(F){let C=new I,E=new I,B=new I;for(let T=0;T<Z.length;T+=3)V(Z[T+0],C),V(Z[T+1],E),V(Z[T+2],B),K(C,E,B,F)}function K(F,C,E,B){let T=B+1,_=[];for(let P=0;P<=T;P++){_[P]=[];let v=F.clone().lerp(E,P/T),M=C.clone().lerp(E,P/T),z=T-P;for(let w=0;w<=z;w++)if(w===0&&P===T)_[P][w]=v;else _[P][w]=v.clone().lerp(M,w/z)}for(let P=0;P<T;P++)for(let v=0;v<2*(T-P)-1;v++){let M=Math.floor(v/2);if(v%2===0)G(_[P][M+1]),G(_[P+1][M]),G(_[P][M]);else G(_[P][M+1]),G(_[P+1][M+1]),G(_[P+1][M])}}function H(F){let C=new I;for(let E=0;E<W.length;E+=3)C.x=W[E+0],C.y=W[E+1],C.z=W[E+2],C.normalize().multiplyScalar(F),W[E+0]=C.x,W[E+1]=C.y,W[E+2]=C.z}function U(){let F=new I;for(let C=0;C<W.length;C+=3){F.x=W[C+0],F.y=W[C+1],F.z=W[C+2];let E=R(F)/2/Math.PI+0.5,B=N(F)/Math.PI+0.5;Y.push(E,1-B)}D(),q()}function q(){for(let F=0;F<Y.length;F+=6){let C=Y[F+0],E=Y[F+2],B=Y[F+4],T=Math.max(C,E,B),_=Math.min(C,E,B);if(T>0.9&&_<0.1){if(C<0.2)Y[F+0]+=1;if(E<0.2)Y[F+2]+=1;if(B<0.2)Y[F+4]+=1}}}function G(F){W.push(F.x,F.y,F.z)}function V(F,C){let E=F*3;C.x=J[E+0],C.y=J[E+1],C.z=J[E+2]}function D(){let F=new I,C=new I,E=new I,B=new I,T=new $0,_=new $0,P=new $0;for(let v=0,M=0;v<W.length;v+=9,M+=6){F.set(W[v+0],W[v+1],W[v+2]),C.set(W[v+3],W[v+4],W[v+5]),E.set(W[v+6],W[v+7],W[v+8]),T.set(Y[M+0],Y[M+1]),_.set(Y[M+2],Y[M+3]),P.set(Y[M+4],Y[M+5]),B.copy(F).add(C).add(E).divideScalar(3);let z=R(B);O(T,M+0,F,z),O(_,M+2,C,z),O(P,M+4,E,z)}}function O(F,C,E,B){if(B<0&&F.x===1)Y[C]=F.x-1;if(E.x===0&&E.z===0)Y[C]=B/2/Math.PI+0.5}function R(F){return Math.atan2(F.z,-F.x)}function N(F){return Math.atan2(-F.y,Math.sqrt(F.x*F.x+F.z*F.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new F7(J.vertices,J.indices,J.radius,J.details)}}class SJ extends F7{constructor(J=1,Z=0){let Q=(1+Math.sqrt(5))/2,$=1/Q,W=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-$,-Q,0,-$,Q,0,$,-Q,0,$,Q,-$,-Q,0,-$,Q,0,$,-Q,0,$,Q,0,-Q,0,-$,Q,0,-$,-Q,0,$,Q,0,$],Y=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(W,Y,J,Z);this.type="DodecahedronGeometry",this.parameters={radius:J,detail:Z}}static fromJSON(J){return new SJ(J.radius,J.detail)}}class R6 extends RJ{constructor(J){super(J);this.uuid=p5(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Z=[];for(let Q=0,$=this.holes.length;Q<$;Q++)Z[Q]=this.holes[Q].getPoints(J);return Z}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Z=0,Q=J.holes.length;Z<Q;Z++){let $=J.holes[Z];this.holes.push($.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Z=0,Q=this.holes.length;Z<Q;Z++){let $=this.holes[Z];J.holes.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Z=0,Q=J.holes.length;Z<Q;Z++){let $=J.holes[Z];this.holes.push(new RJ().fromJSON($))}return this}}var uq={triangulate:function(J,Z,Q=2){let $=Z&&Z.length,W=$?Z[0]*Q:J.length,Y=CW(J,0,W,Q,!0),X=[];if(!Y||Y.next===Y.prev)return X;let K,H,U,q,G,V,D;if($)Y=nq(J,Z,Y,Q);if(J.length>80*Q){K=U=J[0],H=q=J[1];for(let O=Q;O<W;O+=Q){if(G=J[O],V=J[O+1],G<K)K=G;if(V<H)H=V;if(G>U)U=G;if(V>q)q=V}D=Math.max(U-K,q-H),D=D!==0?32767/D:0}return W7(Y,X,Q,K,H,D,0),X}};function CW(J,Z,Q,$,W){let Y,X;if(W===$H(J,Z,Q,$)>0)for(Y=Z;Y<Q;Y+=$)X=S$(Y,J[Y],J[Y+1],X);else for(Y=Q-$;Y>=Z;Y-=$)X=S$(Y,J[Y],J[Y+1],X);if(X&&vJ(X,X.next))X7(X),X=X.next;return X}function p6(J,Z){if(!J)return J;if(!Z)Z=J;let Q=J,$;do if($=!1,!Q.steiner&&(vJ(Q,Q.next)||v8(Q.prev,Q,Q.next)===0)){if(X7(Q),Q=Z=Q.prev,Q===Q.next)break;$=!0}else Q=Q.next;while($||Q!==Z);return Z}function W7(J,Z,Q,$,W,Y,X){if(!J)return;if(!X&&Y)rq(J,$,W,Y);let K=J,H,U;while(J.prev!==J.next){if(H=J.prev,U=J.next,Y?lq(J,$,W,Y):mq(J)){Z.push(H.i/Q|0),Z.push(J.i/Q|0),Z.push(U.i/Q|0),X7(J),J=U.next,K=U.next;continue}if(J=U,J===K){if(!X)W7(p6(J),Z,Q,$,W,Y,1);else if(X===1)J=cq(p6(J),Z,Q),W7(J,Z,Q,$,W,Y,2);else if(X===2)dq(J,Z,Q,$,W,Y);break}}}function mq(J){let Z=J.prev,Q=J,$=J.next;if(v8(Z,Q,$)>=0)return!1;let W=Z.x,Y=Q.x,X=$.x,K=Z.y,H=Q.y,U=$.y,q=W<Y?W<X?W:X:Y<X?Y:X,G=K<H?K<U?K:U:H<U?H:U,V=W>Y?W>X?W:X:Y>X?Y:X,D=K>H?K>U?K:U:H>U?H:U,O=$.next;while(O!==Z){if(O.x>=q&&O.x<=V&&O.y>=G&&O.y<=D&&M9(W,K,Y,H,X,U,O.x,O.y)&&v8(O.prev,O,O.next)>=0)return!1;O=O.next}return!0}function lq(J,Z,Q,$){let W=J.prev,Y=J,X=J.next;if(v8(W,Y,X)>=0)return!1;let K=W.x,H=Y.x,U=X.x,q=W.y,G=Y.y,V=X.y,D=K<H?K<U?K:U:H<U?H:U,O=q<G?q<V?q:V:G<V?G:V,R=K>H?K>U?K:U:H>U?H:U,N=q>G?q>V?q:V:G>V?G:V,F=TZ(D,O,Z,Q,$),C=TZ(R,N,Z,Q,$),E=J.prevZ,B=J.nextZ;while(E&&E.z>=F&&B&&B.z<=C){if(E.x>=D&&E.x<=R&&E.y>=O&&E.y<=N&&E!==W&&E!==X&&M9(K,q,H,G,U,V,E.x,E.y)&&v8(E.prev,E,E.next)>=0)return!1;if(E=E.prevZ,B.x>=D&&B.x<=R&&B.y>=O&&B.y<=N&&B!==W&&B!==X&&M9(K,q,H,G,U,V,B.x,B.y)&&v8(B.prev,B,B.next)>=0)return!1;B=B.nextZ}while(E&&E.z>=F){if(E.x>=D&&E.x<=R&&E.y>=O&&E.y<=N&&E!==W&&E!==X&&M9(K,q,H,G,U,V,E.x,E.y)&&v8(E.prev,E,E.next)>=0)return!1;E=E.prevZ}while(B&&B.z<=C){if(B.x>=D&&B.x<=R&&B.y>=O&&B.y<=N&&B!==W&&B!==X&&M9(K,q,H,G,U,V,B.x,B.y)&&v8(B.prev,B,B.next)>=0)return!1;B=B.nextZ}return!0}function cq(J,Z,Q){let $=J;do{let W=$.prev,Y=$.next.next;if(!vJ(W,Y)&&PW(W,$,$.next,Y)&&Y7(W,Y)&&Y7(Y,W))Z.push(W.i/Q|0),Z.push($.i/Q|0),Z.push(Y.i/Q|0),X7($),X7($.next),$=J=Y;$=$.next}while($!==J);return p6($)}function dq(J,Z,Q,$,W,Y){let X=J;do{let K=X.next.next;while(K!==X.prev){if(X.i!==K.i&&JH(X,K)){let H=AW(X,K);X=p6(X,X.next),H=p6(H,H.next),W7(X,Z,Q,$,W,Y,0),W7(H,Z,Q,$,W,Y,0);return}K=K.next}X=X.next}while(X!==J)}function nq(J,Z,Q,$){let W=[],Y,X,K,H,U;for(Y=0,X=Z.length;Y<X;Y++){if(K=Z[Y]*$,H=Y<X-1?Z[Y+1]*$:J.length,U=CW(J,K,H,$,!1),U===U.next)U.steiner=!0;W.push(eq(U))}W.sort(sq);for(Y=0;Y<W.length;Y++)Q=iq(W[Y],Q);return Q}function sq(J,Z){return J.x-Z.x}function iq(J,Z){let Q=oq(J,Z);if(!Q)return Z;let $=AW(Q,J);return p6($,$.next),p6(Q,Q.next)}function oq(J,Z){let Q=Z,$=-1/0,W,Y=J.x,X=J.y;do{if(X<=Q.y&&X>=Q.next.y&&Q.next.y!==Q.y){let V=Q.x+(X-Q.y)*(Q.next.x-Q.x)/(Q.next.y-Q.y);if(V<=Y&&V>$){if($=V,W=Q.x<Q.next.x?Q:Q.next,V===Y)return W}}Q=Q.next}while(Q!==Z);if(!W)return null;let K=W,H=W.x,U=W.y,q=1/0,G;Q=W;do{if(Y>=Q.x&&Q.x>=H&&Y!==Q.x&&M9(X<U?Y:$,X,H,U,X<U?$:Y,X,Q.x,Q.y)){if(G=Math.abs(X-Q.y)/(Y-Q.x),Y7(Q,J)&&(G<q||G===q&&(Q.x>W.x||Q.x===W.x&&aq(W,Q))))W=Q,q=G}Q=Q.next}while(Q!==K);return W}function aq(J,Z){return v8(J.prev,J,Z.prev)<0&&v8(Z.next,J,J.next)<0}function rq(J,Z,Q,$){let W=J;do{if(W.z===0)W.z=TZ(W.x,W.y,Z,Q,$);W.prevZ=W.prev,W.nextZ=W.next,W=W.next}while(W!==J);W.prevZ.nextZ=null,W.prevZ=null,tq(W)}function tq(J){let Z,Q,$,W,Y,X,K,H,U=1;do{Q=J,J=null,Y=null,X=0;while(Q){X++,$=Q,K=0;for(Z=0;Z<U;Z++)if(K++,$=$.nextZ,!$)break;H=U;while(K>0||H>0&&$){if(K!==0&&(H===0||!$||Q.z<=$.z))W=Q,Q=Q.nextZ,K--;else W=$,$=$.nextZ,H--;if(Y)Y.nextZ=W;else J=W;W.prevZ=Y,Y=W}Q=$}Y.nextZ=null,U*=2}while(X>1);return J}function TZ(J,Z,Q,$,W){return J=(J-Q)*W|0,Z=(Z-$)*W|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Z=(Z|Z<<8)&16711935,Z=(Z|Z<<4)&252645135,Z=(Z|Z<<2)&858993459,Z=(Z|Z<<1)&1431655765,J|Z<<1}function eq(J){let Z=J,Q=J;do{if(Z.x<Q.x||Z.x===Q.x&&Z.y<Q.y)Q=Z;Z=Z.next}while(Z!==J);return Q}function M9(J,Z,Q,$,W,Y,X,K){return(W-X)*(Z-K)>=(J-X)*(Y-K)&&(J-X)*($-K)>=(Q-X)*(Z-K)&&(Q-X)*(Y-K)>=(W-X)*($-K)}function JH(J,Z){return J.next.i!==Z.i&&J.prev.i!==Z.i&&!ZH(J,Z)&&(Y7(J,Z)&&Y7(Z,J)&&QH(J,Z)&&(v8(J.prev,J,Z.prev)||v8(J,Z.prev,Z))||vJ(J,Z)&&v8(J.prev,J,J.next)>0&&v8(Z.prev,Z,Z.next)>0)}function v8(J,Z,Q){return(Z.y-J.y)*(Q.x-Z.x)-(Z.x-J.x)*(Q.y-Z.y)}function vJ(J,Z){return J.x===Z.x&&J.y===Z.y}function PW(J,Z,Q,$){let W=UJ(v8(J,Z,Q)),Y=UJ(v8(J,Z,$)),X=UJ(v8(Q,$,J)),K=UJ(v8(Q,$,Z));if(W!==Y&&X!==K)return!0;if(W===0&&HJ(J,Q,Z))return!0;if(Y===0&&HJ(J,$,Z))return!0;if(X===0&&HJ(Q,J,$))return!0;if(K===0&&HJ(Q,Z,$))return!0;return!1}function HJ(J,Z,Q){return Z.x<=Math.max(J.x,Q.x)&&Z.x>=Math.min(J.x,Q.x)&&Z.y<=Math.max(J.y,Q.y)&&Z.y>=Math.min(J.y,Q.y)}function UJ(J){return J>0?1:J<0?-1:0}function ZH(J,Z){let Q=J;do{if(Q.i!==J.i&&Q.next.i!==J.i&&Q.i!==Z.i&&Q.next.i!==Z.i&&PW(Q,Q.next,J,Z))return!0;Q=Q.next}while(Q!==J);return!1}function Y7(J,Z){return v8(J.prev,J,J.next)<0?v8(J,Z,J.next)>=0&&v8(J,J.prev,Z)>=0:v8(J,Z,J.prev)<0||v8(J,J.next,Z)<0}function QH(J,Z){let Q=J,$=!1,W=(J.x+Z.x)/2,Y=(J.y+Z.y)/2;do{if(Q.y>Y!==Q.next.y>Y&&Q.next.y!==Q.y&&W<(Q.next.x-Q.x)*(Y-Q.y)/(Q.next.y-Q.y)+Q.x)$=!$;Q=Q.next}while(Q!==J);return $}function AW(J,Z){let Q=new SZ(J.i,J.x,J.y),$=new SZ(Z.i,Z.x,Z.y),W=J.next,Y=Z.prev;return J.next=Z,Z.prev=J,Q.next=W,W.prev=Q,$.next=Q,Q.prev=$,Y.next=$,$.prev=Y,$}function S$(J,Z,Q,$){let W=new SZ(J,Z,Q);if(!$)W.prev=W,W.next=W;else W.next=$.next,W.prev=$,$.next.prev=W,$.next=W;return W}function X7(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function SZ(J,Z,Q){this.i=J,this.x=Z,this.y=Q,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $H(J,Z,Q,$){let W=0;for(let Y=Z,X=Q-$;Y<Q;Y+=$)W+=(J[X]-J[Y])*(J[Y+1]+J[X+1]),X=Y;return W}class V6{static area(J){let Z=J.length,Q=0;for(let $=Z-1,W=0;W<Z;$=W++)Q+=J[$].x*J[W].y-J[W].x*J[$].y;return Q*0.5}static isClockWise(J){return V6.area(J)<0}static triangulateShape(J,Z){let Q=[],$=[],W=[];v$(J),j$(Q,J);let Y=J.length;Z.forEach(v$);for(let K=0;K<Z.length;K++)$.push(Y),Y+=Z[K].length,j$(Q,Z[K]);let X=uq.triangulate(Q,$);for(let K=0;K<X.length;K+=3)W.push(X.slice(K,K+3));return W}}function v$(J){let Z=J.length;if(Z>2&&J[Z-1].equals(J[0]))J.pop()}function j$(J,Z){for(let Q=0;Q<Z.length;Q++)J.push(Z[Q].x),J.push(Z[Q].y)}class D7 extends E8{constructor(J=new R6([new $0(0.5,0.5),new $0(-0.5,0.5),new $0(-0.5,-0.5),new $0(0.5,-0.5)]),Z={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Z},J=Array.isArray(J)?J:[J];let Q=this,$=[],W=[];for(let X=0,K=J.length;X<K;X++){let H=J[X];Y(H)}this.setAttribute("position",new r0($,3)),this.setAttribute("uv",new r0(W,2)),this.computeVertexNormals();function Y(X){let K=[],H=Z.curveSegments!==void 0?Z.curveSegments:12,U=Z.steps!==void 0?Z.steps:1,q=Z.depth!==void 0?Z.depth:1,G=Z.bevelEnabled!==void 0?Z.bevelEnabled:!0,V=Z.bevelThickness!==void 0?Z.bevelThickness:0.2,D=Z.bevelSize!==void 0?Z.bevelSize:V-0.1,O=Z.bevelOffset!==void 0?Z.bevelOffset:0,R=Z.bevelSegments!==void 0?Z.bevelSegments:3,N=Z.extrudePath,F=Z.UVGenerator!==void 0?Z.UVGenerator:WH,C,E=!1,B,T,_,P;if(N)C=N.getSpacedPoints(U),E=!0,G=!1,B=N.computeFrenetFrames(U,!1),T=new I,_=new I,P=new I;if(!G)R=0,V=0,D=0,O=0;let v=X.extractPoints(H),M=v.shape,z=v.holes;if(!V6.isClockWise(M)){M=M.reverse();for(let D0=0,L0=z.length;D0<L0;D0++){let y=z[D0];if(V6.isClockWise(y))z[D0]=y.reverse()}}let h=V6.triangulateShape(M,z),b=M;for(let D0=0,L0=z.length;D0<L0;D0++){let y=z[D0];M=M.concat(y)}function c(D0,L0,y){if(!L0)console.error("THREE.ExtrudeGeometry: vec does not exist");return D0.clone().addScaledVector(L0,y)}let n=M.length,t=h.length;function U0(D0,L0,y){let x0,M0,g0,O0=D0.x-L0.x,Q0=D0.y-L0.y,q0=y.x-D0.x,W0=y.y-D0.y,S=O0*O0+Q0*Q0,L=O0*W0-Q0*q0;if(Math.abs(L)>Number.EPSILON){let u=Math.sqrt(S),e=Math.sqrt(q0*q0+W0*W0),Z0=L0.x-Q0/u,J0=L0.y+O0/u,b0=y.x-W0/e,k0=y.y+q0/e,A0=((b0-Z0)*W0-(k0-J0)*q0)/(O0*W0-Q0*q0);x0=Z0+O0*A0-D0.x,M0=J0+Q0*A0-D0.y;let a0=x0*x0+M0*M0;if(a0<=2)return new $0(x0,M0);else g0=Math.sqrt(a0/2)}else{let u=!1;if(O0>Number.EPSILON){if(q0>Number.EPSILON)u=!0}else if(O0<-Number.EPSILON){if(q0<-Number.EPSILON)u=!0}else if(Math.sign(Q0)===Math.sign(W0))u=!0;if(u)x0=-Q0,M0=O0,g0=Math.sqrt(S);else x0=O0,M0=Q0,g0=Math.sqrt(S/2)}return new $0(x0/g0,M0/g0)}let o=[];for(let D0=0,L0=b.length,y=L0-1,x0=D0+1;D0<L0;D0++,y++,x0++){if(y===L0)y=0;if(x0===L0)x0=0;o[D0]=U0(b[D0],b[y],b[x0])}let X0=[],_0,l0=o.concat();for(let D0=0,L0=z.length;D0<L0;D0++){let y=z[D0];_0=[];for(let x0=0,M0=y.length,g0=M0-1,O0=x0+1;x0<M0;x0++,g0++,O0++){if(g0===M0)g0=0;if(O0===M0)O0=0;_0[x0]=U0(y[x0],y[g0],y[O0])}X0.push(_0),l0=l0.concat(_0)}for(let D0=0;D0<R;D0++){let L0=D0/R,y=V*Math.cos(L0*Math.PI/2),x0=D*Math.sin(L0*Math.PI/2)+O;for(let M0=0,g0=b.length;M0<g0;M0++){let O0=c(b[M0],o[M0],x0);y0(O0.x,O0.y,-y)}for(let M0=0,g0=z.length;M0<g0;M0++){let O0=z[M0];_0=X0[M0];for(let Q0=0,q0=O0.length;Q0<q0;Q0++){let W0=c(O0[Q0],_0[Q0],x0);y0(W0.x,W0.y,-y)}}}let s0=D+O;for(let D0=0;D0<n;D0++){let L0=G?c(M[D0],l0[D0],s0):M[D0];if(!E)y0(L0.x,L0.y,0);else _.copy(B.normals[0]).multiplyScalar(L0.x),T.copy(B.binormals[0]).multiplyScalar(L0.y),P.copy(C[0]).add(_).add(T),y0(P.x,P.y,P.z)}for(let D0=1;D0<=U;D0++)for(let L0=0;L0<n;L0++){let y=G?c(M[L0],l0[L0],s0):M[L0];if(!E)y0(y.x,y.y,q/U*D0);else _.copy(B.normals[D0]).multiplyScalar(y.x),T.copy(B.binormals[D0]).multiplyScalar(y.y),P.copy(C[D0]).add(_).add(T),y0(P.x,P.y,P.z)}for(let D0=R-1;D0>=0;D0--){let L0=D0/R,y=V*Math.cos(L0*Math.PI/2),x0=D*Math.sin(L0*Math.PI/2)+O;for(let M0=0,g0=b.length;M0<g0;M0++){let O0=c(b[M0],o[M0],x0);y0(O0.x,O0.y,q+y)}for(let M0=0,g0=z.length;M0<g0;M0++){let O0=z[M0];_0=X0[M0];for(let Q0=0,q0=O0.length;Q0<q0;Q0++){let W0=c(O0[Q0],_0[Q0],x0);if(!E)y0(W0.x,W0.y,q+y);else y0(W0.x,W0.y+C[U-1].y,C[U-1].x+y)}}}Y0(),R0();function Y0(){let D0=$.length/3;if(G){let L0=0,y=n*L0;for(let x0=0;x0<t;x0++){let M0=h[x0];P0(M0[2]+y,M0[1]+y,M0[0]+y)}L0=U+R*2,y=n*L0;for(let x0=0;x0<t;x0++){let M0=h[x0];P0(M0[0]+y,M0[1]+y,M0[2]+y)}}else{for(let L0=0;L0<t;L0++){let y=h[L0];P0(y[2],y[1],y[0])}for(let L0=0;L0<t;L0++){let y=h[L0];P0(y[0]+n*U,y[1]+n*U,y[2]+n*U)}}Q.addGroup(D0,$.length/3-D0,0)}function R0(){let D0=$.length/3,L0=0;m0(b,L0),L0+=b.length;for(let y=0,x0=z.length;y<x0;y++){let M0=z[y];m0(M0,L0),L0+=M0.length}Q.addGroup(D0,$.length/3-D0,1)}function m0(D0,L0){let y=D0.length;while(--y>=0){let x0=y,M0=y-1;if(M0<0)M0=D0.length-1;for(let g0=0,O0=U+R*2;g0<O0;g0++){let Q0=n*g0,q0=n*(g0+1),W0=L0+x0+Q0,S=L0+M0+Q0,L=L0+M0+q0,u=L0+x0+q0;n0(W0,S,L,u)}}}function y0(D0,L0,y){K.push(D0),K.push(L0),K.push(y)}function P0(D0,L0,y){J8(D0),J8(L0),J8(y);let x0=$.length/3,M0=F.generateTopUV(Q,$,x0-3,x0-2,x0-1);i0(M0[0]),i0(M0[1]),i0(M0[2])}function n0(D0,L0,y,x0){J8(D0),J8(L0),J8(x0),J8(L0),J8(y),J8(x0);let M0=$.length/3,g0=F.generateSideWallUV(Q,$,M0-6,M0-3,M0-2,M0-1);i0(g0[0]),i0(g0[1]),i0(g0[3]),i0(g0[1]),i0(g0[2]),i0(g0[3])}function J8(D0){$.push(K[D0*3+0]),$.push(K[D0*3+1]),$.push(K[D0*3+2])}function i0(D0){W.push(D0.x),W.push(D0.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Z=this.parameters.shapes,Q=this.parameters.options;return YH(Z,Q,J)}static fromJSON(J,Z){let Q=[];for(let W=0,Y=J.shapes.length;W<Y;W++){let X=Z[J.shapes[W]];Q.push(X)}let $=J.options.extrudePath;if($!==void 0)J.options.extrudePath=new OJ[$.type]().fromJSON($);return new D7(Q,J.options)}}var WH={generateTopUV:function(J,Z,Q,$,W){let Y=Z[Q*3],X=Z[Q*3+1],K=Z[$*3],H=Z[$*3+1],U=Z[W*3],q=Z[W*3+1];return[new $0(Y,X),new $0(K,H),new $0(U,q)]},generateSideWallUV:function(J,Z,Q,$,W,Y){let X=Z[Q*3],K=Z[Q*3+1],H=Z[Q*3+2],U=Z[$*3],q=Z[$*3+1],G=Z[$*3+2],V=Z[W*3],D=Z[W*3+1],O=Z[W*3+2],R=Z[Y*3],N=Z[Y*3+1],F=Z[Y*3+2];if(Math.abs(K-q)<Math.abs(X-U))return[new $0(X,1-H),new $0(U,1-G),new $0(V,1-O),new $0(R,1-F)];else return[new $0(K,1-H),new $0(q,1-G),new $0(D,1-O),new $0(N,1-F)]}};function YH(J,Z,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,W=J.length;$<W;$++){let Y=J[$];Q.shapes.push(Y.uuid)}else Q.shapes.push(J.uuid);if(Q.options=Object.assign({},Z),Z.extrudePath!==void 0)Q.options.extrudePath=Z.extrudePath.toJSON();return Q}class jJ extends F7{constructor(J=1,Z=0){let Q=(1+Math.sqrt(5))/2,$=[-1,Q,0,1,Q,0,-1,-Q,0,1,-Q,0,0,-1,Q,0,1,Q,0,-1,-Q,0,1,-Q,Q,0,-1,Q,0,1,-Q,0,-1,-Q,0,1],W=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super($,W,J,Z);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Z}}static fromJSON(J){return new jJ(J.radius,J.detail)}}class l6 extends F7{constructor(J=1,Z=0){let Q=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],$=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(Q,$,J,Z);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Z}}static fromJSON(J){return new l6(J.radius,J.detail)}}class M6 extends E8{constructor(J=0.5,Z=1,Q=32,$=1,W=0,Y=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Z,thetaSegments:Q,phiSegments:$,thetaStart:W,thetaLength:Y},Q=Math.max(3,Q),$=Math.max(1,$);let X=[],K=[],H=[],U=[],q=J,G=(Z-J)/$,V=new I,D=new $0;for(let O=0;O<=$;O++){for(let R=0;R<=Q;R++){let N=W+R/Q*Y;V.x=q*Math.cos(N),V.y=q*Math.sin(N),K.push(V.x,V.y,V.z),H.push(0,0,1),D.x=(V.x/Z+1)/2,D.y=(V.y/Z+1)/2,U.push(D.x,D.y)}q+=G}for(let O=0;O<$;O++){let R=O*(Q+1);for(let N=0;N<Q;N++){let F=N+R,C=F,E=F+Q+1,B=F+Q+2,T=F+1;X.push(C,E,T),X.push(E,B,T)}}this.setIndex(X),this.setAttribute("position",new r0(K,3)),this.setAttribute("normal",new r0(H,3)),this.setAttribute("uv",new r0(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M6(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class xJ extends E8{constructor(J=new R6([new $0(0,0.5),new $0(-0.5,-0.5),new $0(0.5,-0.5)]),Z=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Z};let Q=[],$=[],W=[],Y=[],X=0,K=0;if(Array.isArray(J)===!1)H(J);else for(let U=0;U<J.length;U++)H(J[U]),this.addGroup(X,K,U),X+=K,K=0;this.setIndex(Q),this.setAttribute("position",new r0($,3)),this.setAttribute("normal",new r0(W,3)),this.setAttribute("uv",new r0(Y,2));function H(U){let q=$.length/3,G=U.extractPoints(Z),V=G.shape,D=G.holes;if(V6.isClockWise(V)===!1)V=V.reverse();for(let R=0,N=D.length;R<N;R++){let F=D[R];if(V6.isClockWise(F)===!0)D[R]=F.reverse()}let O=V6.triangulateShape(V,D);for(let R=0,N=D.length;R<N;R++){let F=D[R];V=V.concat(F)}for(let R=0,N=V.length;R<N;R++){let F=V[R];$.push(F.x,F.y,0),W.push(0,0,1),Y.push(F.x,F.y)}for(let R=0,N=O.length;R<N;R++){let F=O[R],C=F[0]+q,E=F[1]+q,B=F[2]+q;Q.push(C,E,B),K+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Z=this.parameters.shapes;return XH(Z,J)}static fromJSON(J,Z){let Q=[];for(let $=0,W=J.shapes.length;$<W;$++){let Y=Z[J.shapes[$]];Q.push(Y)}return new xJ(Q,J.curveSegments)}}function XH(J,Z){if(Z.shapes=[],Array.isArray(J))for(let Q=0,$=J.length;Q<$;Q++){let W=J[Q];Z.shapes.push(W.uuid)}else Z.shapes.push(J.uuid);return Z}class d0 extends E8{constructor(J=1,Z=32,Q=16,$=0,W=Math.PI*2,Y=0,X=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Z,heightSegments:Q,phiStart:$,phiLength:W,thetaStart:Y,thetaLength:X},Z=Math.max(3,Math.floor(Z)),Q=Math.max(2,Math.floor(Q));let K=Math.min(Y+X,Math.PI),H=0,U=[],q=new I,G=new I,V=[],D=[],O=[],R=[];for(let N=0;N<=Q;N++){let F=[],C=N/Q,E=0;if(N===0&&Y===0)E=0.5/Z;else if(N===Q&&K===Math.PI)E=-0.5/Z;for(let B=0;B<=Z;B++){let T=B/Z;q.x=-J*Math.cos($+T*W)*Math.sin(Y+C*X),q.y=J*Math.cos(Y+C*X),q.z=J*Math.sin($+T*W)*Math.sin(Y+C*X),D.push(q.x,q.y,q.z),G.copy(q).normalize(),O.push(G.x,G.y,G.z),R.push(T+E,1-C),F.push(H++)}U.push(F)}for(let N=0;N<Q;N++)for(let F=0;F<Z;F++){let C=U[N][F+1],E=U[N][F],B=U[N+1][F],T=U[N+1][F+1];if(N!==0||Y>0)V.push(C,E,T);if(N!==Q-1||K<Math.PI)V.push(E,B,T)}this.setIndex(V),this.setAttribute("position",new r0(D,3)),this.setAttribute("normal",new r0(O,3)),this.setAttribute("uv",new r0(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new d0(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class H8 extends E8{constructor(J=1,Z=0.4,Q=12,$=48,W=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Z,radialSegments:Q,tubularSegments:$,arc:W},Q=Math.floor(Q),$=Math.floor($);let Y=[],X=[],K=[],H=[],U=new I,q=new I,G=new I;for(let V=0;V<=Q;V++)for(let D=0;D<=$;D++){let O=D/$*W,R=V/Q*Math.PI*2;q.x=(J+Z*Math.cos(R))*Math.cos(O),q.y=(J+Z*Math.cos(R))*Math.sin(O),q.z=Z*Math.sin(R),X.push(q.x,q.y,q.z),U.x=J*Math.cos(O),U.y=J*Math.sin(O),G.subVectors(q,U).normalize(),K.push(G.x,G.y,G.z),H.push(D/$),H.push(V/Q)}for(let V=1;V<=Q;V++)for(let D=1;D<=$;D++){let O=($+1)*V+D-1,R=($+1)*(V-1)+D-1,N=($+1)*(V-1)+D,F=($+1)*V+D;Y.push(O,R,F),Y.push(R,N,F)}this.setIndex(Y),this.setAttribute("position",new r0(X,3)),this.setAttribute("normal",new r0(K,3)),this.setAttribute("uv",new r0(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new H8(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class C9 extends E8{constructor(J=new aZ(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),Z=64,Q=1,$=8,W=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Z,radius:Q,radialSegments:$,closed:W};let Y=J.computeFrenetFrames(Z,W);this.tangents=Y.tangents,this.normals=Y.normals,this.binormals=Y.binormals;let X=new I,K=new I,H=new $0,U=new I,q=[],G=[],V=[],D=[];O(),this.setIndex(D),this.setAttribute("position",new r0(q,3)),this.setAttribute("normal",new r0(G,3)),this.setAttribute("uv",new r0(V,2));function O(){for(let C=0;C<Z;C++)R(C);R(W===!1?Z:0),F(),N()}function R(C){U=J.getPointAt(C/Z,U);let E=Y.normals[C],B=Y.binormals[C];for(let T=0;T<=$;T++){let _=T/$*Math.PI*2,P=Math.sin(_),v=-Math.cos(_);K.x=v*E.x+P*B.x,K.y=v*E.y+P*B.y,K.z=v*E.z+P*B.z,K.normalize(),G.push(K.x,K.y,K.z),X.x=U.x+Q*K.x,X.y=U.y+Q*K.y,X.z=U.z+Q*K.z,q.push(X.x,X.y,X.z)}}function N(){for(let C=1;C<=Z;C++)for(let E=1;E<=$;E++){let B=($+1)*(C-1)+(E-1),T=($+1)*C+(E-1),_=($+1)*C+E,P=($+1)*(C-1)+E;D.push(B,T,P),D.push(T,_,P)}}function F(){for(let C=0;C<=Z;C++)for(let E=0;E<=$;E++)H.x=C/Z,H.y=E/$,V.push(H.x,H.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new C9(new OJ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class tZ extends x8{static get type(){return"RawShaderMaterial"}constructor(J){super(J);this.isRawShaderMaterial=!0}}class I0 extends t5{static get type(){return"MeshStandardMaterial"}constructor(J){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new K0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new $0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new g5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}function VJ(J,Z,Q){if(!J||!Q&&J.constructor===Z)return J;if(typeof Z.BYTES_PER_ELEMENT==="number")return new Z(J);return Array.prototype.slice.call(J)}function KH(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class N7{constructor(J,Z,Q,$){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=$!==void 0?$:new Z.constructor(Q),this.sampleValues=Z,this.valueSize=Q,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Z=this.parameterPositions,Q=this._cachedIndex,$=Z[Q],W=Z[Q-1];Q:{J:{let Y;Z:{$:if(!(J<$)){for(let X=Q+2;;){if($===void 0){if(J<W)break $;return Q=Z.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}if(Q===X)break;if(W=$,$=Z[++Q],J<$)break J}Y=Z.length;break Z}if(!(J>=W)){let X=Z[1];if(J<X)Q=2,W=X;for(let K=Q-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Q===K)break;if($=W,W=Z[--Q-1],J>=W)break J}Y=Q,Q=0;break Z}break Q}while(Q<Y){let X=Q+Y>>>1;if(J<Z[X])Y=X;else Q=X+1}if($=Z[Q],W=Z[Q-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===void 0)return Q=Z.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}this._cachedIndex=Q,this.intervalChanged_(Q,W,$)}return this.interpolate_(Q,W,J,$)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Z=this.resultBuffer,Q=this.sampleValues,$=this.valueSize,W=J*$;for(let Y=0;Y!==$;++Y)Z[Y]=Q[W+Y];return Z}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class IW extends N7{constructor(J,Z,Q,$){super(J,Z,Q,$);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Z,Q){let $=this.parameterPositions,W=J-2,Y=J+1,X=$[W],K=$[Y];if(X===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,X=2*Z-Q;break;case 2402:W=$.length-2,X=Z+$[W]-$[W+1];break;default:W=J,X=Q}if(K===void 0)switch(this.getSettings_().endingEnd){case 2401:Y=J,K=2*Q-Z;break;case 2402:Y=1,K=Q+$[1]-$[0];break;default:Y=J-1,K=Z}let H=(Q-Z)*0.5,U=this.valueSize;this._weightPrev=H/(Z-X),this._weightNext=H/(K-Q),this._offsetPrev=W*U,this._offsetNext=Y*U}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,K=J*X,H=K-X,U=this._offsetPrev,q=this._offsetNext,G=this._weightPrev,V=this._weightNext,D=(Q-Z)/($-Z),O=D*D,R=O*D,N=-G*R+2*G*O-G*D,F=(1+G)*R+(-1.5-2*G)*O+(-0.5+G)*D+1,C=(-1-V)*R+(1.5+V)*O+0.5*D,E=V*R-V*O;for(let B=0;B!==X;++B)W[B]=N*Y[U+B]+F*Y[H+B]+C*Y[K+B]+E*Y[q+B];return W}}class kW extends N7{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,K=J*X,H=K-X,U=(Q-Z)/($-Z),q=1-U;for(let G=0;G!==X;++G)W[G]=Y[H+G]*q+Y[K+G]*U;return W}}class wW extends N7{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J){return this.copySampleValue_(J-1)}}class u5{constructor(J,Z,Q,$){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Z===void 0||Z.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=VJ(Z,this.TimeBufferType),this.values=VJ(Q,this.ValueBufferType),this.setInterpolation($||this.DefaultInterpolation)}static toJSON(J){let Z=J.constructor,Q;if(Z.toJSON!==this.toJSON)Q=Z.toJSON(J);else{Q={name:J.name,times:VJ(J.times,Array),values:VJ(J.values,Array)};let $=J.getInterpolation();if($!==J.DefaultInterpolation)Q.interpolation=$}return Q.type=J.ValueTypeName,Q}InterpolantFactoryMethodDiscrete(J){return new wW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new kW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new IW(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Z;switch(J){case 2300:Z=this.InterpolantFactoryMethodDiscrete;break;case 2301:Z=this.InterpolantFactoryMethodLinear;break;case 2302:Z=this.InterpolantFactoryMethodSmooth;break}if(Z===void 0){let Q="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Q);return console.warn("THREE.KeyframeTrack:",Q),this}return this.createInterpolant=Z,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Z=this.times;for(let Q=0,$=Z.length;Q!==$;++Q)Z[Q]+=J}return this}scale(J){if(J!==1){let Z=this.times;for(let Q=0,$=Z.length;Q!==$;++Q)Z[Q]*=J}return this}trim(J,Z){let Q=this.times,$=Q.length,W=0,Y=$-1;while(W!==$&&Q[W]<J)++W;while(Y!==-1&&Q[Y]>Z)--Y;if(++Y,W!==0||Y!==$){if(W>=Y)Y=Math.max(Y,1),W=Y-1;let X=this.getValueSize();this.times=Q.slice(W,Y),this.values=this.values.slice(W*X,Y*X)}return this}validate(){let J=!0,Z=this.getValueSize();if(Z-Math.floor(Z)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let Q=this.times,$=this.values,W=Q.length;if(W===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let Y=null;for(let X=0;X!==W;X++){let K=Q[X];if(typeof K==="number"&&isNaN(K)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,X,K),J=!1;break}if(Y!==null&&Y>K){console.error("THREE.KeyframeTrack: Out of order keys.",this,X,K,Y),J=!1;break}Y=K}if($!==void 0){if(KH($))for(let X=0,K=$.length;X!==K;++X){let H=$[X];if(isNaN(H)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,X,H),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Z=this.values.slice(),Q=this.getValueSize(),$=this.getInterpolation()===2302,W=J.length-1,Y=1;for(let X=1;X<W;++X){let K=!1,H=J[X],U=J[X+1];if(H!==U&&(X!==1||H!==J[0]))if(!$){let q=X*Q,G=q-Q,V=q+Q;for(let D=0;D!==Q;++D){let O=Z[q+D];if(O!==Z[G+D]||O!==Z[V+D]){K=!0;break}}}else K=!0;if(K){if(X!==Y){J[Y]=J[X];let q=X*Q,G=Y*Q;for(let V=0;V!==Q;++V)Z[G+V]=Z[q+V]}++Y}}if(W>0){J[Y]=J[W];for(let X=W*Q,K=Y*Q,H=0;H!==Q;++H)Z[K+H]=Z[X+H];++Y}if(Y!==J.length)this.times=J.slice(0,Y),this.values=Z.slice(0,Y*Q);else this.times=J,this.values=Z;return this}clone(){let J=this.times.slice(),Z=this.values.slice(),$=new this.constructor(this.name,J,Z);return $.createInterpolant=this.createInterpolant,$}}u5.prototype.TimeBufferType=Float32Array;u5.prototype.ValueBufferType=Float32Array;u5.prototype.DefaultInterpolation=2301;class P9 extends u5{constructor(J,Z,Q){super(J,Z,Q)}}P9.prototype.ValueTypeName="bool";P9.prototype.ValueBufferType=Array;P9.prototype.DefaultInterpolation=2300;P9.prototype.InterpolantFactoryMethodLinear=void 0;P9.prototype.InterpolantFactoryMethodSmooth=void 0;class TW extends u5{}TW.prototype.ValueTypeName="color";class SW extends u5{}SW.prototype.ValueTypeName="number";class vW extends N7{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,K=(Q-Z)/($-Z),H=J*X;for(let U=H+X;H!==U;H+=4)r5.slerpFlat(W,0,Y,H-X,Y,H,K);return W}}class eZ extends u5{InterpolantFactoryMethodLinear(J){return new vW(this.times,this.values,this.getValueSize(),J)}}eZ.prototype.ValueTypeName="quaternion";eZ.prototype.InterpolantFactoryMethodSmooth=void 0;class A9 extends u5{constructor(J,Z,Q){super(J,Z,Q)}}A9.prototype.ValueTypeName="string";A9.prototype.ValueBufferType=Array;A9.prototype.DefaultInterpolation=2300;A9.prototype.InterpolantFactoryMethodLinear=void 0;A9.prototype.InterpolantFactoryMethodSmooth=void 0;class jW extends u5{}jW.prototype.ValueTypeName="vector";class xW{constructor(J,Z,Q){let $=this,W=!1,Y=0,X=0,K=void 0,H=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Z,this.onError=Q,this.itemStart=function(U){if(X++,W===!1){if($.onStart!==void 0)$.onStart(U,Y,X)}W=!0},this.itemEnd=function(U){if(Y++,$.onProgress!==void 0)$.onProgress(U,Y,X);if(Y===X){if(W=!1,$.onLoad!==void 0)$.onLoad()}},this.itemError=function(U){if($.onError!==void 0)$.onError(U)},this.resolveURL=function(U){if(K)return K(U);return U},this.setURLModifier=function(U){return K=U,this},this.addHandler=function(U,q){return H.push(U,q),this},this.removeHandler=function(U){let q=H.indexOf(U);if(q!==-1)H.splice(q,2);return this},this.getHandler=function(U){for(let q=0,G=H.length;q<G;q+=2){let V=H[q],D=H[q+1];if(V.global)V.lastIndex=0;if(V.test(U))return D}return null}}}var qH=new xW;class yW{constructor(J){this.manager=J!==void 0?J:qH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Z){let Q=this;return new Promise(function($,W){Q.load(J,$,Z,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}yW.DEFAULT_MATERIAL_NAME="__DEFAULT";class yJ extends k8{constructor(J,Z=1){super();this.isLight=!0,this.type="Light",this.color=new K0(J),this.intensity=Z}dispose(){}copy(J,Z){return super.copy(J,Z),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Z=super.toJSON(J);if(Z.object.color=this.color.getHex(),Z.object.intensity=this.intensity,this.groundColor!==void 0)Z.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Z.object.distance=this.distance;if(this.angle!==void 0)Z.object.angle=this.angle;if(this.decay!==void 0)Z.object.decay=this.decay;if(this.penumbra!==void 0)Z.object.penumbra=this.penumbra;if(this.shadow!==void 0)Z.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Z.object.target=this.target.uuid;return Z}}class JQ extends yJ{constructor(J,Z,Q){super(J,Q);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(k8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K0(Z)}copy(J,Z){return super.copy(J,Z),this.groundColor.copy(J.groundColor),this}}var AZ=new D8,x$=new I,y$=new I;class ZQ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $0(512,512),this.map=null,this.mapPass=null,this.matrix=new D8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new PJ,this._frameExtents=new $0(1,1),this._viewportCount=1,this._viewports=[new z8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Z=this.camera,Q=this.matrix;x$.setFromMatrixPosition(J.matrixWorld),Z.position.copy(x$),y$.setFromMatrixPosition(J.target.matrixWorld),Z.lookAt(y$),Z.updateMatrixWorld(),AZ.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),this._frustum.setFromProjectionMatrix(AZ),Q.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),Q.multiply(AZ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var f$=new D8,s9=new I,IZ=new I;class fW extends ZQ{constructor(){super(new X5(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new $0(4,2),this._viewportCount=6,this._viewports=[new z8(2,1,1,1),new z8(0,1,1,1),new z8(3,1,1,1),new z8(1,1,1,1),new z8(3,0,1,1),new z8(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(J,Z=0){let Q=this.camera,$=this.matrix,W=J.distance||Q.far;if(W!==Q.far)Q.far=W,Q.updateProjectionMatrix();s9.setFromMatrixPosition(J.matrixWorld),Q.position.copy(s9),IZ.copy(Q.position),IZ.add(this._cubeDirections[Z]),Q.up.copy(this._cubeUps[Z]),Q.lookAt(IZ),Q.updateMatrixWorld(),$.makeTranslation(-s9.x,-s9.y,-s9.z),f$.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(f$)}}class x5 extends yJ{constructor(J,Z,Q=0,$=2){super(J,Z);this.isPointLight=!0,this.type="PointLight",this.distance=Q,this.decay=$,this.shadow=new fW}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Z){return super.copy(J,Z),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class hW extends ZQ{constructor(){super(new H7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class QQ extends yJ{constructor(J,Z){super(J,Z);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(k8.DEFAULT_UP),this.updateMatrix(),this.target=new k8,this.shadow=new hW}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class E7{constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=h$(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Z=h$();J=(Z-this.oldTime)/1000,this.oldTime=Z,this.elapsedTime+=J}return J}}function h$(){return performance.now()}var $Q="\\[\\]\\.:\\/",HH=new RegExp("["+$Q+"]","g"),WQ="[^"+$Q+"]",UH="[^"+$Q.replace("\\.","")+"]",VH=/((?:WC+[\/:])*)/.source.replace("WC",WQ),GH=/(WCOD+)?/.source.replace("WCOD",UH),FH=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",WQ),DH=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",WQ),NH=new RegExp("^"+VH+GH+FH+DH+"$"),EH=["material","materials","bones","map"];class bW{constructor(J,Z,Q){let $=Q||M8.parseTrackName(Z);this._targetGroup=J,this._bindings=J.subscribe_(Z,$)}getValue(J,Z){this.bind();let Q=this._targetGroup.nCachedObjects_,$=this._bindings[Q];if($!==void 0)$.getValue(J,Z)}setValue(J,Z){let Q=this._bindings;for(let $=this._targetGroup.nCachedObjects_,W=Q.length;$!==W;++$)Q[$].setValue(J,Z)}bind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,Q=J.length;Z!==Q;++Z)J[Z].bind()}unbind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,Q=J.length;Z!==Q;++Z)J[Z].unbind()}}class M8{constructor(J,Z,Q){this.path=Z,this.parsedPath=Q||M8.parseTrackName(Z),this.node=M8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Z,Q){if(!(J&&J.isAnimationObjectGroup))return new M8(J,Z,Q);else return new M8.Composite(J,Z,Q)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(HH,"")}static parseTrackName(J){let Z=NH.exec(J);if(Z===null)throw Error("PropertyBinding: Cannot parse trackName: "+J);let Q={nodeName:Z[2],objectName:Z[3],objectIndex:Z[4],propertyName:Z[5],propertyIndex:Z[6]},$=Q.nodeName&&Q.nodeName.lastIndexOf(".");if($!==void 0&&$!==-1){let W=Q.nodeName.substring($+1);if(EH.indexOf(W)!==-1)Q.nodeName=Q.nodeName.substring(0,$),Q.objectName=W}if(Q.propertyName===null||Q.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+J);return Q}static findNode(J,Z){if(Z===void 0||Z===""||Z==="."||Z===-1||Z===J.name||Z===J.uuid)return J;if(J.skeleton){let Q=J.skeleton.getBoneByName(Z);if(Q!==void 0)return Q}if(J.children){let Q=function(W){for(let Y=0;Y<W.length;Y++){let X=W[Y];if(X.name===Z||X.uuid===Z)return X;let K=Q(X.children);if(K)return K}return null},$=Q(J.children);if($)return $}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Z){J[Z]=this.targetObject[this.propertyName]}_getValue_array(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)J[Z++]=Q[$]}_getValue_arrayElement(J,Z){J[Z]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Z){this.resolvedProperty.toArray(J,Z)}_setValue_direct(J,Z){this.targetObject[this.propertyName]=J[Z]}_setValue_direct_setNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++]}_setValue_array_setNeedsUpdate(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z]}_setValue_arrayElement_setNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Z){this.resolvedProperty.fromArray(J,Z)}_setValue_fromArray_setNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Z){this.bind(),this.getValue(J,Z)}_setValue_unbound(J,Z){this.bind(),this.setValue(J,Z)}bind(){let J=this.node,Z=this.parsedPath,Q=Z.objectName,$=Z.propertyName,W=Z.propertyIndex;if(!J)J=M8.findNode(this.rootNode,Z.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Q){let H=Z.objectIndex;switch(Q){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===H){H=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Q]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Q]}if(H!==void 0){if(J[H]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[H]}}let Y=J[$];if(Y===void 0){let H=Z.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+H+"."+$+" but it wasn't found.",J);return}let X=this.Versioning.None;if(this.targetObject=J,J.needsUpdate!==void 0)X=this.Versioning.NeedsUpdate;else if(J.matrixWorldNeedsUpdate!==void 0)X=this.Versioning.MatrixWorldNeedsUpdate;let K=this.BindingType.Direct;if(W!==void 0){if($==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}K=this.BindingType.ArrayElement,this.resolvedProperty=Y,this.propertyIndex=W}else if(Y.fromArray!==void 0&&Y.toArray!==void 0)K=this.BindingType.HasFromToArray,this.resolvedProperty=Y;else if(Array.isArray(Y))K=this.BindingType.EntireArray,this.resolvedProperty=Y;else this.propertyName=$;this.getValue=this.GetterByBindingType[K],this.setValue=this.SetterByBindingTypeAndVersioning[K][X]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}M8.Composite=bW;M8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};M8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};M8.prototype.GetterByBindingType=[M8.prototype._getValue_direct,M8.prototype._getValue_array,M8.prototype._getValue_arrayElement,M8.prototype._getValue_toArray];M8.prototype.SetterByBindingTypeAndVersioning=[[M8.prototype._setValue_direct,M8.prototype._setValue_direct_setNeedsUpdate,M8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[M8.prototype._setValue_array,M8.prototype._setValue_array_setNeedsUpdate,M8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[M8.prototype._setValue_arrayElement,M8.prototype._setValue_arrayElement_setNeedsUpdate,M8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[M8.prototype._setValue_fromArray,M8.prototype._setValue_fromArray_setNeedsUpdate,M8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BU=new Float32Array(1);var b$=new D8;class YQ{constructor(J,Z,Q=0,$=1/0){this.ray=new q7(J,Z),this.near=Q,this.far=$,this.camera=null,this.layers=new CJ,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Z){this.ray.set(J,Z)}setFromCamera(J,Z){if(Z.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Z.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Z).sub(this.ray.origin).normalize(),this.camera=Z;else if(Z.isOrthographicCamera)this.ray.origin.set(J.x,J.y,(Z.near+Z.far)/(Z.near-Z.far)).unproject(Z),this.ray.direction.set(0,0,-1).transformDirection(Z.matrixWorld),this.camera=Z;else console.error("THREE.Raycaster: Unsupported camera type: "+Z.type)}setFromXRController(J){return b$.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(b$),this}intersectObject(J,Z=!0,Q=[]){return vZ(J,this,Q,Z),Q.sort(p$),Q}intersectObjects(J,Z=!0,Q=[]){for(let $=0,W=J.length;$<W;$++)vZ(J[$],this,Q,Z);return Q.sort(p$),Q}}function p$(J,Z){return J.distance-Z.distance}function vZ(J,Z,Q,$){let W=!0;if(J.layers.test(Z.layers)){if(J.raycast(Z,Q)===!1)W=!1}if(W===!0&&$===!0){let Y=J.children;for(let X=0,K=Y.length;X<K;X++)vZ(Y[X],Z,Q,!0)}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";var fJ={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class _5{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var OH=new H7(-1,1,1,-1,0,1);class pW extends E8{constructor(){super();this.setAttribute("position",new r0([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new r0([0,2,0,0,2,0],2))}}var RH=new pW;class c6{constructor(J){this._mesh=new s(RH,J)}dispose(){this._mesh.geometry.dispose()}render(J){J.render(this._mesh,OH)}get material(){return this._mesh.material}set material(J){this._mesh.material=J}}class O7 extends _5{constructor(J,Z){super();if(this.textureID=Z!==void 0?Z:"tDiffuse",J instanceof x8)this.uniforms=J.uniforms,this.material=J;else if(J)this.uniforms=N6.clone(J.uniforms),this.material=new x8({name:J.name!==void 0?J.name:"unspecified",defines:Object.assign({},J.defines),uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader});this.fsQuad=new c6(this.material)}render(J,Z,Q){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=Q.texture;if(this.fsQuad.material=this.material,this.renderToScreen)J.setRenderTarget(null),this.fsQuad.render(J);else{if(J.setRenderTarget(Z),this.clear)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);this.fsQuad.render(J)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class hJ extends _5{constructor(J,Z){super();this.scene=J,this.camera=Z,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(J,Z,Q){let $=J.getContext(),W=J.state;W.buffers.color.setMask(!1),W.buffers.depth.setMask(!1),W.buffers.color.setLocked(!0),W.buffers.depth.setLocked(!0);let Y,X;if(this.inverse)Y=0,X=1;else Y=1,X=0;if(W.buffers.stencil.setTest(!0),W.buffers.stencil.setOp($.REPLACE,$.REPLACE,$.REPLACE),W.buffers.stencil.setFunc($.ALWAYS,Y,4294967295),W.buffers.stencil.setClear(X),W.buffers.stencil.setLocked(!0),J.setRenderTarget(Q),this.clear)J.clear();if(J.render(this.scene,this.camera),J.setRenderTarget(Z),this.clear)J.clear();J.render(this.scene,this.camera),W.buffers.color.setLocked(!1),W.buffers.depth.setLocked(!1),W.buffers.color.setMask(!0),W.buffers.depth.setMask(!0),W.buffers.stencil.setLocked(!1),W.buffers.stencil.setFunc($.EQUAL,1,4294967295),W.buffers.stencil.setOp($.KEEP,$.KEEP,$.KEEP),W.buffers.stencil.setLocked(!0)}}class XQ extends _5{constructor(){super();this.needsSwap=!1}render(J){J.state.buffers.stencil.setLocked(!1),J.state.buffers.stencil.setTest(!1)}}class KQ{constructor(J,Z){if(this.renderer=J,this._pixelRatio=J.getPixelRatio(),Z===void 0){let Q=J.getSize(new $0);this._width=Q.width,this._height=Q.height,Z=new J5(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:G6}),Z.texture.name="EffectComposer.rt1"}else this._width=Z.width,this._height=Z.height;this.renderTarget1=Z,this.renderTarget2=Z.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new O7(fJ),this.copyPass.material.blending=u$,this.clock=new E7}swapBuffers(){let J=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=J}addPass(J){this.passes.push(J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(J,Z){this.passes.splice(Z,0,J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(J){let Z=this.passes.indexOf(J);if(Z!==-1)this.passes.splice(Z,1)}isLastEnabledPass(J){for(let Z=J+1;Z<this.passes.length;Z++)if(this.passes[Z].enabled)return!1;return!0}render(J){if(J===void 0)J=this.clock.getDelta();let Z=this.renderer.getRenderTarget(),Q=!1;for(let $=0,W=this.passes.length;$<W;$++){let Y=this.passes[$];if(Y.enabled===!1)continue;if(Y.renderToScreen=this.renderToScreen&&this.isLastEnabledPass($),Y.render(this.renderer,this.writeBuffer,this.readBuffer,J,Q),Y.needsSwap){if(Q){let X=this.renderer.getContext(),K=this.renderer.state.buffers.stencil;K.setFunc(X.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,J),K.setFunc(X.EQUAL,1,4294967295)}this.swapBuffers()}if(hJ!==void 0){if(Y instanceof hJ)Q=!0;else if(Y instanceof XQ)Q=!1}}this.renderer.setRenderTarget(Z)}reset(J){if(J===void 0){let Z=this.renderer.getSize(new $0);this._pixelRatio=this.renderer.getPixelRatio(),this._width=Z.width,this._height=Z.height,J=this.renderTarget1.clone(),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=J,this.renderTarget2=J.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(J,Z){this._width=J,this._height=Z;let Q=this._width*this._pixelRatio,$=this._height*this._pixelRatio;this.renderTarget1.setSize(Q,$),this.renderTarget2.setSize(Q,$);for(let W=0;W<this.passes.length;W++)this.passes[W].setSize(Q,$)}setPixelRatio(J){this._pixelRatio=J,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class qQ extends _5{constructor(J,Z,Q=null,$=null,W=null){super();this.scene=J,this.camera=Z,this.overrideMaterial=Q,this.clearColor=$,this.clearAlpha=W,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new K0}render(J,Z,Q){let $=J.autoClear;J.autoClear=!1;let W,Y;if(this.overrideMaterial!==null)Y=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)J.getClearColor(this._oldClearColor),J.setClearColor(this.clearColor,J.getClearAlpha());if(this.clearAlpha!==null)W=J.getClearAlpha(),J.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)J.clearDepth();if(J.setRenderTarget(this.renderToScreen?null:Q),this.clear===!0)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);if(J.render(this.scene,this.camera),this.clearColor!==null)J.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)J.setClearAlpha(W);if(this.overrideMaterial!==null)this.scene.overrideMaterial=Y;J.autoClear=$}}var gW={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new K0(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class d6 extends _5{constructor(J,Z,Q,$){super();this.strength=Z!==void 0?Z:1,this.radius=Q,this.threshold=$,this.resolution=J!==void 0?new $0(J.x,J.y):new $0(256,256),this.clearColor=new K0(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let W=Math.round(this.resolution.x/2),Y=Math.round(this.resolution.y/2);this.renderTargetBright=new J5(W,Y,{type:G6}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let q=0;q<this.nMips;q++){let G=new J5(W,Y,{type:G6});G.texture.name="UnrealBloomPass.h"+q,G.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(G);let V=new J5(W,Y,{type:G6});V.texture.name="UnrealBloomPass.v"+q,V.texture.generateMipmaps=!1,this.renderTargetsVertical.push(V),W=Math.round(W/2),Y=Math.round(Y/2)}let X=gW;this.highPassUniforms=N6.clone(X.uniforms),this.highPassUniforms.luminosityThreshold.value=$,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new x8({uniforms:this.highPassUniforms,vertexShader:X.vertexShader,fragmentShader:X.fragmentShader}),this.separableBlurMaterials=[];let K=[3,5,7,9,11];W=Math.round(this.resolution.x/2),Y=Math.round(this.resolution.y/2);for(let q=0;q<this.nMips;q++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(K[q])),this.separableBlurMaterials[q].uniforms.invSize.value=new $0(1/W,1/Y),W=Math.round(W/2),Y=Math.round(Y/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=Z,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let H=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=H,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let U=fJ;this.copyUniforms=N6.clone(U.uniforms),this.blendMaterial=new x8({uniforms:this.copyUniforms,vertexShader:U.vertexShader,fragmentShader:U.fragmentShader,blending:s8,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new K0,this.oldClearAlpha=1,this.basic=new K8,this.fsQuad=new c6(null)}dispose(){for(let J=0;J<this.renderTargetsHorizontal.length;J++)this.renderTargetsHorizontal[J].dispose();for(let J=0;J<this.renderTargetsVertical.length;J++)this.renderTargetsVertical[J].dispose();this.renderTargetBright.dispose();for(let J=0;J<this.separableBlurMaterials.length;J++)this.separableBlurMaterials[J].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(J,Z){let Q=Math.round(J/2),$=Math.round(Z/2);this.renderTargetBright.setSize(Q,$);for(let W=0;W<this.nMips;W++)this.renderTargetsHorizontal[W].setSize(Q,$),this.renderTargetsVertical[W].setSize(Q,$),this.separableBlurMaterials[W].uniforms.invSize.value=new $0(1/Q,1/$),Q=Math.round(Q/2),$=Math.round($/2)}render(J,Z,Q,$,W){J.getClearColor(this._oldClearColor),this.oldClearAlpha=J.getClearAlpha();let Y=J.autoClear;if(J.autoClear=!1,J.setClearColor(this.clearColor,0),W)J.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this.fsQuad.material=this.basic,this.basic.map=Q.texture,J.setRenderTarget(null),J.clear(),this.fsQuad.render(J);this.highPassUniforms.tDiffuse.value=Q.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,J.setRenderTarget(this.renderTargetBright),J.clear(),this.fsQuad.render(J);let X=this.renderTargetBright;for(let K=0;K<this.nMips;K++)this.fsQuad.material=this.separableBlurMaterials[K],this.separableBlurMaterials[K].uniforms.colorTexture.value=X.texture,this.separableBlurMaterials[K].uniforms.direction.value=d6.BlurDirectionX,J.setRenderTarget(this.renderTargetsHorizontal[K]),J.clear(),this.fsQuad.render(J),this.separableBlurMaterials[K].uniforms.colorTexture.value=this.renderTargetsHorizontal[K].texture,this.separableBlurMaterials[K].uniforms.direction.value=d6.BlurDirectionY,J.setRenderTarget(this.renderTargetsVertical[K]),J.clear(),this.fsQuad.render(J),X=this.renderTargetsVertical[K];if(this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,J.setRenderTarget(this.renderTargetsHorizontal[0]),J.clear(),this.fsQuad.render(J),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,W)J.state.buffers.stencil.setTest(!0);if(this.renderToScreen)J.setRenderTarget(null),this.fsQuad.render(J);else J.setRenderTarget(Q),this.fsQuad.render(J);J.setClearColor(this._oldClearColor,this.oldClearAlpha),J.autoClear=Y}getSeperableBlurMaterial(J){let Z=[];for(let Q=0;Q<J;Q++)Z.push(0.39894*Math.exp(-0.5*Q*Q/(J*J))/J);return new x8({defines:{KERNEL_RADIUS:J},uniforms:{colorTexture:{value:null},invSize:{value:new $0(0.5,0.5)},direction:{value:new $0(0.5,0.5)},gaussianCoefficients:{value:Z}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(J){return new x8({defines:{NUM_MIPS:J},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}d6.BlurDirectionX=new $0(1,0);d6.BlurDirectionY=new $0(0,1);var uW={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class HQ extends _5{constructor(){super();let J=uW;this.uniforms=N6.clone(J.uniforms),this.material=new tZ({name:J.name,uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader}),this.fsQuad=new c6(this.material),this._outputColorSpace=null,this._toneMapping=null}render(J,Z,Q){if(this.uniforms.tDiffuse.value=Q.texture,this.uniforms.toneMappingExposure.value=J.toneMappingExposure,this._outputColorSpace!==J.outputColorSpace||this._toneMapping!==J.toneMapping){if(this._outputColorSpace=J.outputColorSpace,this._toneMapping=J.toneMapping,this.material.defines={},G8.getTransfer(this._outputColorSpace)===s$)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===m$)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===l$)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===c$)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===zJ)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===d$)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===n$)this.material.defines.NEUTRAL_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)J.setRenderTarget(null),this.fsQuad.render(J);else{if(J.setRenderTarget(Z),this.clear)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);this.fsQuad.render(J)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class UQ extends U7{constructor(){super();let J=new B8;J.deleteAttribute("uv");let Z=new I0({side:MJ}),Q=new I0,$=new x5(16777215,900,28,2);$.position.set(0.418,16.199,0.3),this.add($);let W=new s(J,Z);W.position.set(-0.757,13.219,0.717),W.scale.set(31.713,28.305,28.591),this.add(W);let Y=new s(J,Q);Y.position.set(-10.906,2.009,1.846),Y.rotation.set(0,-0.195,0),Y.scale.set(2.328,7.905,4.651),this.add(Y);let X=new s(J,Q);X.position.set(-5.607,-0.754,-0.758),X.rotation.set(0,0.994,0),X.scale.set(1.97,1.534,3.955),this.add(X);let K=new s(J,Q);K.position.set(6.167,0.857,7.803),K.rotation.set(0,0.561,0),K.scale.set(3.927,6.285,3.687),this.add(K);let H=new s(J,Q);H.position.set(-2.017,0.018,6.124),H.rotation.set(0,0.333,0),H.scale.set(2.002,4.566,2.064),this.add(H);let U=new s(J,Q);U.position.set(2.291,-0.756,-2.621),U.rotation.set(0,-0.286,0),U.scale.set(1.546,1.552,1.496),this.add(U);let q=new s(J,Q);q.position.set(-2.193,-0.369,-5.547),q.rotation.set(0,0.516,0),q.scale.set(3.875,3.487,2.986),this.add(q);let G=new s(J,I9(50));G.position.set(-16.116,14.37,8.208),G.scale.set(0.1,2.428,2.739),this.add(G);let V=new s(J,I9(50));V.position.set(-16.109,18.021,-8.207),V.scale.set(0.1,2.425,2.751),this.add(V);let D=new s(J,I9(17));D.position.set(14.904,12.198,-1.832),D.scale.set(0.15,4.265,6.331),this.add(D);let O=new s(J,I9(43));O.position.set(-0.462,8.89,14.52),O.scale.set(4.38,5.441,0.088),this.add(O);let R=new s(J,I9(20));R.position.set(3.235,11.486,-12.541),R.scale.set(2.5,2,0.1),this.add(R);let N=new s(J,I9(100));N.position.set(0,20,0),N.scale.set(1,0.1,1),this.add(N)}dispose(){let J=new Set;this.traverse((Z)=>{if(Z.isMesh)J.add(Z.geometry),J.add(Z.material)});for(let Z of J)Z.dispose()}}function I9(J){let Z=new K8;return Z.color.setScalar(J),Z}function R7(J,Z=!1){let Q=J[0].index!==null,$=new Set(Object.keys(J[0].attributes)),W=new Set(Object.keys(J[0].morphAttributes)),Y={},X={},K=J[0].morphTargetsRelative,H=new E8,U=0;for(let q=0;q<J.length;++q){let G=J[q],V=0;if(Q!==(G.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let D in G.attributes){if(!$.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+'. All geometries must have compatible attributes; make sure "'+D+'" attribute exists among all geometries, or in none of them.'),null;if(Y[D]===void 0)Y[D]=[];Y[D].push(G.attributes[D]),V++}if(V!==$.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+". Make sure all geometries have the same number of attributes."),null;if(K!==G.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let D in G.morphAttributes){if(!W.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+".  .morphAttributes must be consistent throughout all geometries."),null;if(X[D]===void 0)X[D]=[];X[D].push(G.morphAttributes[D])}if(Z){let D;if(Q)D=G.index.count;else if(G.attributes.position!==void 0)D=G.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+". The geometry must have either an index or a position attribute"),null;H.addGroup(U,D,q),U+=D}}if(Q){let q=0,G=[];for(let V=0;V<J.length;++V){let D=J[V].index;for(let O=0;O<D.count;++O)G.push(D.getX(O)+q);q+=J[V].attributes.position.count}H.setIndex(G)}for(let q in Y){let G=mW(Y[q]);if(!G)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+q+" attribute."),null;H.setAttribute(q,G)}for(let q in X){let G=X[q][0].length;if(G===0)break;H.morphAttributes=H.morphAttributes||{},H.morphAttributes[q]=[];for(let V=0;V<G;++V){let D=[];for(let R=0;R<X[q].length;++R)D.push(X[q][R][V]);let O=mW(D);if(!O)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+q+" morphAttribute."),null;H.morphAttributes[q].push(O)}}return H}function mW(J){let Z,Q,$,W=-1,Y=0;for(let U=0;U<J.length;++U){let q=J[U];if(Z===void 0)Z=q.array.constructor;if(Z!==q.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(Q===void 0)Q=q.itemSize;if(Q!==q.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if($===void 0)$=q.normalized;if($!==q.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(W===-1)W=q.gpuType;if(W!==q.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Y+=q.count*Q}let X=new Z(Y),K=new T8(X,Q,$),H=0;for(let U=0;U<J.length;++U){let q=J[U];if(q.isInterleavedBufferAttribute){let G=H/Q;for(let V=0,D=q.count;V<D;V++)for(let O=0;O<Q;O++){let R=q.getComponent(V,O);K.setComponent(V+G,O,R)}}else X.set(q.array,H);H+=q.count*Q}if(W!==void 0)K.gpuType=W;return K}var MH=(J,Z,Q)=>{let $=Math.min(1,Math.max(0,(Q-J)/(Z-J)));return $*$*(3-2*$)};function y5(J,Z){let Q=Math.hypot(J,Z),$=MH(48,95,Q);if($===0)return 0;return(Math.sin(J*0.035)*Math.cos(Z*0.03)*4+Math.sin(J*0.012+1.3)*Math.sin(Z*0.017+0.4)*8+Math.sin((J+Z)*0.08)*0.7+6)*$}function e5(J){let Z=J>>>0;return()=>{Z=Z+1831565813>>>0;let Q=Z;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}}function H5(J,Z,Q,{repeat:$,srgb:W=!0}={}){let Y=document.createElement("canvas");Y.width=J,Y.height=Z,Q(Y.getContext("2d"),J,Z);let X=new G7(Y);if(W)X.colorSpace=_J;if(X.anisotropy=8,$)X.wrapS=X.wrapT=BJ,X.repeat.set($,$);return X}var VQ="'Jua', 'Gowun Dodum', sans-serif";function M7(J,{color:Z="#fff",bg:Q="rgba(10,14,40,0.78)",accent:$="#ffd36b",scale:W=1}={}){let X=document.createElement("canvas").getContext("2d");X.font=`64px ${VQ}`;let H=Math.ceil(X.measureText(J).width)+72,U=112,q=H5(H,U,(O)=>{O.fillStyle=Q,O.strokeStyle=$,O.lineWidth=5,O.beginPath(),O.roundRect(4,4,H-8,U-8,(U-8)/2),O.fill(),O.stroke(),O.font=`64px ${VQ}`,O.fillStyle=Z,O.textAlign="center",O.textBaseline="middle",O.fillText(J,H/2,U/2+4)}),G=new u6({map:q,color:new K0(0.78,0.78,0.78),transparent:!0,depthWrite:!1,toneMapped:!1}),V=new L9(G),D=0.0078*W;return V.scale.set(H*D,U*D,1),V.renderOrder=10,V}function lW(J,Z="#5b3a22",Q="#ffe7b0"){return H5(512,128,($,W,Y)=>{let X=$.createLinearGradient(0,0,0,Y);X.addColorStop(0,Z),X.addColorStop(1,pJ(Z,-0.35)),$.fillStyle=X,$.fillRect(0,0,W,Y),$.strokeStyle="rgba(0,0,0,0.25)";for(let K=0;K<6;K++)$.beginPath(),$.moveTo(0,20+K*18),$.bezierCurveTo(W*0.3,14+K*18,W*0.6,28+K*18,W,18+K*18),$.stroke();$.strokeStyle="#e8c27a",$.lineWidth=6,$.strokeRect(6,6,W-12,Y-12),$.font=`58px ${VQ}`,$.textAlign="center",$.textBaseline="middle",$.fillStyle=Q,$.shadowColor="rgba(255,200,100,0.8)",$.shadowBlur=14,$.fillText(J,W/2,Y/2+4,W-40)})}function pJ(J,Z){let Q=new K0(J);return Q.offsetHSL(0,0,Z*0.5),"#"+Q.getHexString()}var bJ;function n6(){if(bJ)return bJ;return bJ=H5(64,64,(J)=>{let Z=J.createRadialGradient(32,32,0,32,32,32);Z.addColorStop(0,"rgba(255,255,255,1)"),Z.addColorStop(0.35,"rgba(255,255,255,0.8)"),Z.addColorStop(1,"rgba(255,255,255,0)"),J.fillStyle=Z,J.fillRect(0,0,64,64)},{srgb:!1}),bJ}var b8=Math.PI*2,_7=Math.PI/180,B6=(J,Z)=>new I(Math.cos(J*_7)*Z,0,Math.sin(J*_7)*Z),FQ=(J,Z,Q)=>{let $=Math.sin(J*12.9898+Z*78.233+Q*37.719)*43758.5453;return $-Math.floor($)},GQ=new Map;function E0(J,Z={}){let Q=J+JSON.stringify(Z,($,W)=>W&&W.isTexture?W.uuid:W);if(!GQ.has(Q))GQ.set(Q,new I0({color:J,roughness:0.85,...Z}));return GQ.get(Q)}var _8={};function zH(){_8.plank=H5(256,256,(J,Z,Q)=>{J.fillStyle="#e8e2d8",J.fillRect(0,0,Z,Q);let $=e5(3);for(let W=0;W<8;W++){let Y=200+Math.floor($()*40);J.fillStyle=`rgb(${Y},${Y-6},${Y-14})`,J.fillRect(W*32+1,0,30,Q),J.strokeStyle="rgba(80,50,30,0.18)";for(let X=0;X<4;X++){J.beginPath();let K=W*32+5+$()*22;J.moveTo(K,0),J.bezierCurveTo(K+4,Q*0.3,K-4,Q*0.6,K+2,Q),J.stroke()}J.fillStyle="rgba(40,25,10,0.55)",J.fillRect(W*32,0,2,Q)}}),_8.brick=H5(256,256,(J,Z,Q)=>{J.fillStyle="#d8d0c8",J.fillRect(0,0,Z,Q);let $=e5(11);for(let W=0;W<8;W++)for(let Y=-1;Y<5;Y++){let X=Y*64+W%2*32,K=150+Math.floor($()*70);J.fillStyle=`rgb(${K},${K-8},${K-12})`,J.beginPath(),J.roundRect(X+3,W*32+3,58,26,6),J.fill()}}),_8.cobble=H5(512,512,(J,Z,Q)=>{J.fillStyle="#3d4152",J.fillRect(0,0,Z,Q);let $=e5(5);for(let W=0;W<12;W++){let Y=-$()*30;while(Y<Z){let X=30+$()*26,K=105+Math.floor($()*50);J.fillStyle=`rgb(${K-10},${K-4},${K+12})`,J.beginPath(),J.roundRect(Y+3,W*42.6+3,X-6,36,12),J.fill(),Y+=X}}for(let W=0;W<160;W++){let Y=$()*Z,X=$()*Q,K=10+$()*46,H=J.createRadialGradient(Y,X,0,Y,X,K);H.addColorStop(0,`rgba(235,242,255,${0.55+$()*0.4})`),H.addColorStop(1,"rgba(235,242,255,0)"),J.fillStyle=H,J.fillRect(Y-K,X-K,K*2,K*2)}},{repeat:9}),_8.snowBump=H5(256,256,(J,Z,Q)=>{let $=J.createImageData(Z,Q),W=e5(9),Y=[];for(let K=0;K<289;K++)Y.push(W());let X=(K,H)=>Y[H%16*17+K%16];for(let K=0;K<Q;K++)for(let H=0;H<Z;H++){let U=H/Z*16,q=K/Q*16,G=Math.floor(U),V=Math.floor(q),D=U-G,O=q-V,R=D*D*(3-2*D),N=O*O*(3-2*O),F=(X(G,V)*(1-R)+X(G+1,V)*R)*(1-N)+(X(G,V+1)*(1-R)+X(G+1,V+1)*R)*N,C=Math.floor((F*0.8+W()*0.2)*255),E=(K*Z+H)*4;$.data[E]=$.data[E+1]=$.data[E+2]=C,$.data[E+3]=255}J.putImageData($,0,0)},{repeat:70,srgb:!1})}class L7{constructor(J=0.09){this.size=J,this.pos=[],this.base=[],this.phase=[],this.tmp=new K0}add(J,Z){this.pos.push(J.clone()),this.base.push(new K0(Z)),this.phase.push(Math.random()*b8)}build(J,Z=5){if(!this.pos.length)return null;let Q=new d0(this.size,10,8),$=new m6(Q,new K8({color:16777215}),this.pos.length),W=new k8;return this.pos.forEach((Y,X)=>{W.position.copy(Y),W.updateMatrix(),$.setMatrixAt(X,W.matrix),$.setColorAt(X,this.base[X].clone().multiplyScalar(Z))}),$.instanceMatrix.needsUpdate=!0,$.computeBoundingSphere(),this.mesh=$,this.intensity=Z,J.add($),$}update(J){if(!this.mesh)return;for(let Z=0;Z<this.pos.length;Z++)J(Z,this.tmp,this.base[Z],this.phase[Z]),this.tmp.multiplyScalar(this.intensity),this.mesh.setColorAt(Z,this.tmp);this.mesh.instanceColor.needsUpdate=!0}}var _6=["#ffc46b","#ff5a4f","#ffd36b","#5bd38a","#6fa8ff","#ff9bd2"];function u0(J,Z,Q,$,W=0,Y=0,X=0,K){let H=new s(new B8(J,Z,Q),$);return H.position.set(W,Y,X),K?.add(H),H}function W8(J,Z,Q,$,W,Y=0,X=0,K=0,H){let U=new s(new N8(J,Z,Q,$),W);return U.position.set(Y,X,K),H?.add(U),U}function y8(J,Z,Q=0,$=0,W=0,Y,X=16){let K=new s(new d0(J,X,Math.max(8,X*0.75)),Z);return K.position.set(Q,$,W),Y?.add(K),K}function BH(){let J={uTime:{value:0},uDemon:{value:0}},Z=new x8({uniforms:J,side:MJ,depthWrite:!1,fog:!1,vertexShader:`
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
      }`}),Q=new s(new d0(900,48,24),Z);return Q.frustumCulled=!1,Q.renderOrder=-10,{mesh:Q,uniforms:J}}function _H(J){let Z=new F5(700,700,220,220);Z.rotateX(-Math.PI/2);let Q=Z.attributes.position;for(let Y=0;Y<Q.count;Y++)Q.setY(Y,y5(Q.getX(Y),Q.getZ(Y)));Z.computeVertexNormals();let $=new I0({color:"#dfe7f6",roughness:0.92,bumpMap:_8.snowBump,bumpScale:1.2});$.onBeforeCompile=(Y)=>{Y.uniforms.uTime=J,Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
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
        }`)};let W=new s(Z,$);return W.receiveShadow=!0,W}function LH(){let J=H5(256,256,($)=>{let W=$.createRadialGradient(128,128,0,128,128,128);W.addColorStop(0,"#fff"),W.addColorStop(0.82,"#fff"),W.addColorStop(1,"#000"),$.fillStyle=W,$.fillRect(0,0,256,256)},{srgb:!1}),Z=new I0({map:_8.cobble,alphaMap:J,transparent:!0,roughness:0.75,metalness:0.05,polygonOffset:!0,polygonOffsetFactor:-2}),Q=new s(new q5(31,96),Z);return Q.rotation.x=-Math.PI/2,Q.position.y=0.02,Q.receiveShadow=!0,Q}function B7(J,Z,Q,$,W=0.28,Y=["#123f24","#18532f","#1f663a","#2a7444"],X="#e4ecf8"){let K=new R8(J,Z,30,4),H=K.attributes.position;for(let R=0;R<H.count;R++){let N=H.getX(R),F=H.getY(R),C=H.getZ(R);if(Math.hypot(N,C)<0.0001)continue;let E=FQ(Math.round(N*100)/100+Q,Math.round(F*100)/100,Math.round(C*100)/100),B=1+(E-0.5)*0.2;if(F<-Z/2+0.001)B+=0.1,F-=E*Z*0.16;H.setXYZ(R,N*B,F,C*B)}let U=K.toNonIndexed(),q=U.attributes.position.count,G=new Float32Array(q*3),V=Y.map((R)=>new K0(R)),D=new K0(X),O=U.attributes.position;for(let R=0;R<q/3;R++){let F=((O.getY(R*3)+O.getY(R*3+1)+O.getY(R*3+2))/3+Z/2)/Z,C=$()<W*(0.5+F)?D:V[Math.floor($()*V.length)];for(let E=0;E<3;E++)G.set([C.r,C.g,C.b],(R*3+E)*3)}return U.setAttribute("color",new T8(G,3)),U.computeVertexNormals(),U}function CH(J,Z){let Q=J.index?J.toNonIndexed():J,$=new K0(Z),W=new Float32Array(Q.attributes.position.count*3);for(let Y=0;Y<W.length;Y+=3)W.set([$.r,$.g,$.b],Y);return Q.setAttribute("color",new T8(W,3)),Q}function PH(J){let Z=new S0,Q=e5(7),$=new I0({vertexColors:!0,flatShading:!0,roughness:0.8});W8(0.7,1,3,14,E0("#4a2f1d",{map:_8.plank}),0,1.5,0,Z),W8(2.2,2.5,1.2,24,E0("#8a1c24",{roughness:0.5}),0,0.6,0,Z);let W=new s(new H8(2.25,0.12,8,40),E0("#e8b64a",{metalness:0.9,roughness:0.3}));W.rotation.x=Math.PI/2,W.position.y=1.2,Z.add(W);let Y=[];for(let E=0;E<7;E++){let B=6.6-E*0.84,T=4.4-E*0.24,_=2.2+E*2.25,P=new s(B7(B,T,E*3.1,Q),$);P.position.y=_+T/2,Z.add(P),Y.push({R:B,H:T,yb:_})}let X=Y[6].yb+Y[6].H,K=new d0(0.3,20,14),H=new I0({metalness:0.85,roughness:0.16}),U=["#c8102e","#e8b64a","#d9dde8","#2559c9","#b3166b","#c8102e"],q=new m6(K,H,150),G=new k8;for(let E=0;E<q.count;E++){let B=Y[Math.floor(Q()*Y.length)],T=0.06+Q()*0.6,_=Q()*b8,P=B.R*(1-T)*1.05+0.12;G.position.set(Math.cos(_)*P,B.yb+T*B.H-0.15,Math.sin(_)*P),G.scale.setScalar(0.75+Q()*0.6),G.updateMatrix(),q.setMatrixAt(E,G.matrix),q.setColorAt(E,new K0(U[E%U.length]))}q.castShadow=!0,Z.add(q);let V=360;for(let E=0;E<V;E++){let B=E/V,T=2.6+B*(X-3.2),_=Y.reduce((z,w)=>T>=w.yb?w:z,Y[0]),P=Math.min(0.95,(T-_.yb)/_.H),v=_.R*(1-P)*1.06+0.2,M=B*b8*8.5;J.add(new I(Math.cos(M)*v,T,Math.sin(M)*v),_6[E%_6.length])}let D=new R6;for(let E=0;E<10;E++){let B=E%2?0.55:1.35,T=E/10*b8+Math.PI/2;E?D.lineTo(Math.cos(T)*B,Math.sin(T)*B):D.moveTo(Math.cos(T)*B,Math.sin(T)*B)}let O=new D7(D,{depth:0.3,bevelEnabled:!0,bevelThickness:0.12,bevelSize:0.08,bevelSegments:2});O.center();let R=new s(O,new I0({color:"#ffd36b",emissive:"#ffb21e",emissiveIntensity:2.2,metalness:0.4,roughness:0.3}));R.position.y=X+0.9,R.userData.dynamic=!0,Z.add(R);let N=new L9(new u6({map:n6(),color:new K0(0.9,0.65,0.3),blending:s8,depthWrite:!1,transparent:!0}));N.scale.setScalar(4.5),N.position.y=X+0.9,Z.add(N);let F=["#c8102e","#2d7d46","#2559c9","#e8b64a","#f2f2f2","#9b2fae"];for(let E=0;E<14;E++){let B=E/14*b8+Q()*0.3,T=3+Q()*1.6,_=0.55+Q()*0.55,P=new S0,v=F[E%F.length];u0(_,_*0.85,_,E0(v,{roughness:0.55}),0,_*0.425,0,P);let M=E0(v==="#e8b64a"?"#c8102e":"#ffd36b",{metalness:0.5,roughness:0.35});u0(_+0.02,_*0.86,0.1,M,0,_*0.425,0,P),u0(0.1,_*0.86,_+0.02,M,0,_*0.425,0,P);let z=new s(new H8(0.13,0.05,6,12),M);if(z.position.y=_*0.85+0.08,P.add(z),P.position.set(Math.cos(B)*T,1.2,Math.sin(B)*T),T>4)P.position.y=0;P.rotation.y=Q()*b8,Z.add(P)}let C=new x5("#ffb867",90,34,2);return C.position.set(0,7,0),Z.add(C),{group:Z,star:R,top:X,light:C}}function DQ({len:J,half:Z,pitch:Q,eaveY:$,roofMat:W,gableMat:Y,wallHalf:X,wallLen:K}){let H=new S0,U=Math.tan(Q),q=Z/Math.cos(Q),G=$;$=X?G-(Z-X)*U:G;let V=E0("#eef3fb",{roughness:1});for(let D of[1,-1]){let O=new S0;O.position.set(0,$+Z/2*U,D*Z/2),O.rotation.x=D*Q,u0(J,0.14,q+0.05,W,0,0,0,O),u0(J+0.06,0.2,q+0.1,V,0,0.16,0,O);let R=new s(new N8(0.14,0.14,J+0.06,10),V);R.rotation.z=Math.PI/2,R.position.set(0,0.1,D*q/2),O.add(R),H.add(O)}if(Y){let D=new R6;D.moveTo(-X,0),D.lineTo(X,0),D.lineTo(0,X*U),D.closePath();let O=new D7(D,{depth:0.14,bevelEnabled:!1});for(let R of[1,-1]){let N=new s(O,Y);N.rotation.y=Math.PI/2,N.position.set(R>0?K/2-0.14:-K/2,G,0),H.add(N)}}return{group:H,ridgeY:$+Z*U,eave:$}}var AH=[["눈꽃 베이커리","#b8432f"],["루돌프 핫초코","#7a3b26"],["별빛 오너먼트","#2b4a8b"],["털실 뜨개 공방","#7d2f6b"],["캔디케인 상점","#c42036"],["호두까기 장난감","#2f6b4a"],["은방울 종 가게","#8a6a1f"],["촛불 공방","#a0522d"],["진저 쿠키","#9c5a2c"],["겨울 모자점","#3b5f8a"],["리본 포장소","#b3245a"],["군밤 군고구마","#6b4423"]];function IH(J){return H5(512,96,(Z,Q,$)=>{let Y=Q/10;for(let X=0;X<10;X++)Z.fillStyle=X%2?"#f6efe2":J,Z.fillRect(X*Y,0,Y,$*0.6),Z.beginPath(),Z.arc(X*Y+Y/2,$*0.6,Y/2,0,Math.PI),Z.fill()})}function kH(J,Z,Q){let $=new S0,W=4.6,Y=3,X=2.8,K=E0("#6b4428",{map:_8.plank}),H=E0(pJ(Z,0.05),{map:_8.plank}),U=E0("#3b2616",{map:_8.plank});u0(4.6,0.2,3,U,0,0.1,0,$),u0(4.6,2.8,0.15,H,0,1.4,-1.425,$);for(let _ of[1,-1])u0(0.15,2.8,3,H,_*2.2249999999999996,1.4,0,$);u0(4.3,1.05,0.7,K,0,0.525,1.15,$),u0(4.5,0.08,0.86,U,0,1.09,1.15,$);for(let _ of[1.5,2.1])u0(3.9999999999999996,0.06,0.35,U,0,_,-1.2,$);let q=["#c8102e","#ffd36b","#2d7d46","#f2f2f2","#2559c9","#e86a92","#8b5a2b"];for(let _=0;_<18;_++){let P=E0(q[Math.floor(Q()*q.length)],{roughness:0.5,metalness:Q()<0.3?0.6:0}),v=_>=7,M=-1.6999999999999997+Q()*3.3999999999999995,z=v?_%2?1.53:2.13:1.13,w=v?-1.2:1.15+(Q()-0.5)*0.4,h=Q(),b=0.12+Q()*0.12;if(h<0.4)u0(b*1.4,b*1.4,b*1.4,P,M,z+b*0.7,w,$);else if(h<0.75)y8(b,P,M,z+b,w,$,12);else W8(b*0.7,b*0.7,b*2,10,P,M,z+b,w,$)}let G=new s(new F5(4.1,1.4),E0("#ffb26b",{emissive:"#ff9a3c",emissiveIntensity:0.9}));G.position.set(0,1.8,-1.34),$.add(G),y8(0.14,E0("#fff2c4",{emissive:"#ffcf7a",emissiveIntensity:8}),0,2.55,0.2,$,10);let V=1.95,D=28*_7,O=DQ({len:5.3,half:V,pitch:D,eaveY:2.8,roofMat:E0(pJ(Z,-0.25),{map:_8.plank}),gableMat:H,wallHalf:1.5,wallLen:4.6});$.add(O.group);let R=new s(new F5(5.199999999999999,0.55),new I0({map:IH(Z),alphaTest:0.5,side:S8,roughness:0.8})),N=O.eave;R.position.set(0,N-0.3,V-0.02),$.add(R);let F=Array(6).fill(U),C=lW(J);F[4]=new I0({map:C,emissive:"#ffffff",emissiveMap:C,emissiveIntensity:0.35,roughness:0.7});let E=new s(new B8(3.1,0.75,0.1),F);E.position.set(0,O.ridgeY+0.45,0.15),$.add(E);for(let _ of[1,-1])u0(0.08,0.5,0.08,U,_*1.2,O.ridgeY+0.05,0.15,$);let B=[],T=[];for(let _=0;_<=14;_++){let P=_/14,v=-2.5999999999999996+P*5.199999999999999;B.push({p:new I(v,N-0.08-Math.sin(P*Math.PI*3)**2*0.14,V+0.06),c:_6[_%3===0?0:_%_6.length]})}for(let _=0;_<22;_++){let P=-2.5999999999999996+Q()*5.199999999999999;T.push({p:new I(P,N+0.02,-V-0.05),s:0.15+Q()*0.4})}return{group:$,bulbs:B,icicles:T,lamp:new I(0,2.3,0.6)}}var cW=["#b8574a","#d7c19c","#6f86b0","#4f7d63","#c99a3e","#8d5a7a","#a8b8c8","#c4744c"];function z7(J,Z,Q,$,W,Y,X=0){let K=new S0,H=new s(new F5(J,Z),E0("#ffcf8a",{emissive:"#ffb04a",emissiveIntensity:2.4,roughness:0.4}));K.add(H);let U=E0("#f1ead9",{roughness:0.7});u0(J+0.16,0.08,0.1,U,0,Z/2+0.04,0.02,K),u0(J+0.3,0.1,0.22,E0("#eef3fb",{roughness:1}),0,-Z/2-0.02,0.07,K),u0(0.08,Z,0.1,U,-J/2-0.04,0,0.02,K),u0(0.08,Z,0.1,U,J/2+0.04,0,0.02,K),u0(0.05,Z,0.06,U,0,0,0.02,K),u0(J,0.05,0.06,U,0,0,0.02,K),K.position.set($,W,Y),K.rotation.y=X,Q.add(K)}function wH(J,Z){let Q=new S0,$=4.2+J()*2.4,W=4.2+J()*2,Y=3.4+J()*1.8,X=cW[Z%cW.length],K=E0(X,{map:_8.plank});if(u0($,Y,W,K,0,Y/2,0,Q),u0($+0.3,0.5,W+0.3,E0("#5d5f6e",{map:_8.brick}),0,0.25,0,Q),J()<0.5){let P=E0("#3b2616");u0($+0.04,0.16,0.06,P,0,Y*0.55,W/2+0.03,Q);for(let v of[1,-1])u0(0.16,Y,0.06,P,v*($/2-0.08),Y/2,W/2+0.03,Q)}let H=["#7a2a2a","#3b4a5e","#5b3b2b","#2f4a3a"][Math.floor(J()*4)],U=(34+J()*10)*_7,q=$/2+0.4,G=DQ({len:W+0.6,half:q,pitch:U,eaveY:Y,roofMat:E0(H,{map:_8.plank,roughness:0.7}),gableMat:K,wallHalf:$/2,wallLen:W});G.group.rotation.y=Math.PI/2,Q.add(G.group);let V=["#7a1e24","#2a4f3a","#2b3d66","#5b3418"][Math.floor(J()*4)];u0(1,1.9,0.12,E0(V,{map:_8.plank,roughness:0.6}),0,1.45,W/2+0.04,Q),y8(0.06,E0("#e8b64a",{metalness:1,roughness:0.3}),0.35,1.4,W/2+0.13,Q,8);let D=new s(new H8(0.28,0.09,8,20),E0("#1d5e33",{roughness:0.9}));D.position.set(0,2.05,W/2+0.14),Q.add(D),u0(0.16,0.12,0.06,E0("#c8102e"),0,1.8,W/2+0.2,Q),y8(0.11,E0("#fff0c0",{emissive:"#ffc670",emissiveIntensity:6}),0,2.55,W/2+0.3,Q,10);let O=Math.min(Y-1,2);if($>4.6)z7(0.85,1,Q,-$/2+0.95,O,W/2+0.01),z7(0.85,1,Q,$/2-0.95,O,W/2+0.01);else z7(0.7,0.9,Q,-$/2+0.75,O,W/2+0.01);if(Y>4.2)z7(0.7,0.8,Q,0,Y+0.5,W/2+0.01);for(let P of[1,-1])z7(0.8,1,Q,P*($/2+0.01),O,0,P*Math.PI/2);let R=(J()-0.5)*$*0.4,N=-W/4,F=G.ridgeY+0.6;u0(0.6,F-Y+0.5,0.6,E0("#7a4a3a",{map:_8.brick}),R,Y-0.5+(F-Y+0.5)/2,N,Q),u0(0.72,0.18,0.72,E0("#eef3fb",{roughness:1}),R,F+0.1,N,Q);let C=[],E=[],B=W/2+0.3+0.02,T=G.ridgeY,_=J()<0.5;for(let P=0;P<=20;P++){let v=P/20,M=-q+v*q*2,z=G.eave+(q-Math.abs(M))*Math.tan(U)+0.22;C.push({p:new I(M,z,B),c:_?"#ffc46b":_6[P%_6.length]})}for(let P of[1,-1])for(let v=0;v<16;v++)E.push({p:new I(P*(q+0.02),G.eave-0.02,-W/2-0.3+J()*(W+0.6)),s:0.15+J()*0.5});return{group:Q,bulbs:C,icicles:E,w:$,d:W,ridge:T}}function TH(){let J=new S0,Z=E0("#1e2230",{metalness:0.6,roughness:0.45});W8(0.28,0.34,0.4,12,Z,0,0.2,0,J),W8(0.07,0.11,3.6,10,Z,0,2,0,J),u0(0.42,0.06,0.42,Z,0,3.8,0,J),u0(0.36,0.55,0.36,E0("#ffe2a8",{emissive:"#ffbf5e",emissiveIntensity:4,roughness:0.3}),0,4.1,0,J);for(let[W,Y]of[[1,1],[1,-1],[-1,1],[-1,-1]])u0(0.04,0.56,0.04,Z,W*0.19,4.1,Y*0.19,J);let Q=new s(new R8(0.34,0.35,4),Z);Q.rotation.y=Math.PI/4,Q.position.y=4.55,J.add(Q),y8(0.07,Z,0,4.78,0,J,8),u0(0.3,0.18,0.06,E0("#c8102e",{roughness:0.5}),0,3,0.1,J);let $=new s(new H8(0.22,0.07,6,16),E0("#1d5e33"));return $.position.set(0,3.25,0.12),J.add($),J}function SH(J){let Z=new S0,Q=E0("#f2f6fc",{roughness:0.95});y8(0.95,Q,0,0.8,0,Z,24),y8(0.68,Q,0,2,0,Z,24),y8(0.48,Q,0,2.95,0,Z,24);let $=E0("#141414",{roughness:0.4});for(let K of[1,-1])y8(0.06,$,K*0.16,3.05,0.42,Z,8);for(let K=0;K<3;K++)y8(0.07,$,0,1.75+K*0.28,0.66-Math.abs(K-1)*0.04,Z,8);let W=new s(new R8(0.07,0.45,10),E0("#ff7a1a",{roughness:0.6}));W.rotation.x=Math.PI/2,W.position.set(0,2.95,0.65),Z.add(W);let Y=E0("#1b1b22",{roughness:0.5});W8(0.5,0.5,0.06,20,Y,0,3.36,0,Z),W8(0.32,0.34,0.55,20,Y,0,3.65,0,Z),W8(0.345,0.345,0.1,20,E0("#c8102e"),0,3.45,0,Z);let X=new s(new H8(0.5,0.12,8,24),E0(J()<0.5?"#c8102e":"#2d7d46",{roughness:0.9}));X.rotation.x=Math.PI/2,X.position.y=2.5,Z.add(X);for(let K of[1,-1]){let H=W8(0.03,0.04,1.1,6,E0("#4a2f1d"),K*0.9,2.2,0,Z);H.rotation.z=K*-1}return Z}function vH(){let J=new S0,Z=E0("#c41e2e",{roughness:0.35,metalness:0.2});W8(0.08,0.1,1,10,E0("#222630",{metalness:0.6,roughness:0.4}),0,0.5,0,J),u0(0.9,1,0.7,Z,0,1.5,0,J);let Q=new s(new N8(0.45,0.45,0.7,20,1,!1,0,Math.PI),Z);return Q.rotation.z=Math.PI/2,Q.rotation.y=Math.PI/2,Q.position.y=2,J.add(Q),u0(0.5,0.06,0.04,E0("#e8b64a",{metalness:1,roughness:0.25}),0,1.75,0.36,J),u0(0.92,0.12,0.72,E0("#eef3fb",{roughness:1}),0,2.42,0,J).scale.set(0.7,1,0.9),u0(0.42,0.28,0.03,E0("#fff6e4"),0,1.35,0.36,J),J}function jH(){let J=new S0,Z=E0("#5a361f",{map:_8.plank,roughness:0.6});u0(2.4,0.12,1.1,Z,0,1,0,J);for(let[Y,X]of[[1,1],[1,-1],[-1,1],[-1,-1]])u0(0.1,1,0.1,Z,Y*1.1,0.5,X*0.45,J);u0(2.3,0.5,0.06,Z,0,0.7,-0.5,J);for(let Y=0;Y<8;Y++){let X=u0(0.4,0.03,0.28,E0(Y%3?"#fff6e4":"#f3d9b0"),-0.7+Y%3*0.06,1.08+Y*0.03,-0.1+Y%2*0.05,J);X.rotation.y=Y*0.37%0.6-0.3}W8(0.08,0.1,0.16,10,E0("#1a2a5a",{roughness:0.2,metalness:0.3}),0.55,1.14,0.1,J);let Q=W8(0.01,0.05,0.6,6,E0("#f7f2e6"),0.55,1.4,0.1,J);Q.rotation.z=-0.35,W8(0.12,0.16,0.05,12,E0("#e8b64a",{metalness:1,roughness:0.3}),0.9,1.08,-0.25,J),W8(0.02,0.02,0.45,6,E0("#e8b64a",{metalness:1,roughness:0.3}),0.9,1.3,-0.25,J);let $=new s(new R8(0.2,0.22,16,1,!0),E0("#2d7d46",{side:S8,emissive:"#ffcf7a",emissiveIntensity:0.5}));$.position.set(0.9,1.55,-0.25),J.add($),y8(0.07,E0("#fff2c4",{emissive:"#ffcf7a",emissiveIntensity:8}),0.9,1.47,-0.25,J,8),u0(0.7,0.08,0.7,Z,0,0.6,-1,J),u0(0.7,0.9,0.08,Z,0,1.05,-1.32,J);for(let[Y,X]of[[1,1],[1,-1],[-1,1],[-1,-1]])u0(0.06,0.6,0.06,Z,Y*0.3,0.3,-1+X*0.3,J);W8(0.08,0.1,3.2,8,E0("#f2f2f2"),1.6,1.6,-0.6,J);for(let Y=0;Y<6;Y++){let X=W8(0.105,0.105,0.2,8,E0("#c8102e"),1.6,0.3+Y*0.5,-0.6,J);X.rotation.y=Y}y8(0.16,E0("#e8b64a",{metalness:1,roughness:0.25}),1.6,3.3,-0.6,J,12);let W=u0(1.3,0.32,0.06,E0("#7a2a2a",{map:_8.plank}),2.1,2.7,-0.6,J);return W.rotation.y=0.2,J}function xH(){let J=new S0,Z=E0("#8a8fa0",{map:_8.brick,roughness:0.9,side:S8}),Q=new s(new N8(1.4,1.5,1,28,1,!0),Z);Q.position.y=0.5,J.add(Q);let $=new s(new H8(1.45,0.16,8,32),E0("#eef3fb",{roughness:1}));$.rotation.x=Math.PI/2,$.position.y=1.02,J.add($);let W=new s(new q5(1.35,32),E0("#2e6fb0",{emissive:"#2a6dd8",emissiveIntensity:1.6,roughness:0.1,metalness:0.3}));W.rotation.x=-Math.PI/2,W.position.y=0.7,J.add(W);let Y=E0("#5a361f",{map:_8.plank});for(let K of[1,-1])u0(0.16,2.6,0.16,Y,K*1.3,1.3,0,J);u0(2.9,0.12,0.12,Y,0,2.3,0,J);let X=DQ({len:3.3,half:1.3,pitch:35*_7,eaveY:2.5,roofMat:E0("#7a2a2a",{map:_8.plank})});return J.add(X.group),W8(0.25,0.2,0.35,12,E0("#6b4428",{map:_8.plank}),0.4,1.6,0,J),J}function yH(){let J=new S0,Z=E0("#5a361f",{map:_8.plank});for(let Y of[1,-1])u0(0.22,3.6,0.22,Z,Y*1,1.8,0,J);u0(2.5,0.25,0.3,Z,0,3.6,0,J);let Q=[];for(let Y=0;Y<=12;Y++){let X=Y/12;Q.push(new $0(0.12+Math.pow(X,2.2)*0.62+(X>0.92?0.06:0),0.9-X*0.9))}let $=new s(new O6(Q,32),E0("#e8b64a",{metalness:1,roughness:0.22,side:S8}));$.position.y=2.45,J.add($),y8(0.12,E0("#c9952e",{metalness:1,roughness:0.3}),0,2.4,0,J,10),u0(0.6,0.2,0.08,E0("#c8102e",{roughness:0.5}),0,3.35,0.15,J);let W=C7(!1);return W.position.set(1.9,0,0.6),W.rotation.y=-0.6,W.scale.setScalar(1.25),J.add(W),{group:J,bell:$}}function C7(J){let Z=new S0,Q=E0("#8a5a36",{roughness:0.9}),$=E0("#d9bf9a",{roughness:0.9}),W=new s(new j5(0.32,0.9,6,12),Q);W.rotation.z=Math.PI/2,W.position.y=1.1,Z.add(W);for(let[H,U]of[[0.45,0.18],[0.45,-0.18],[-0.45,0.18],[-0.45,-0.18]])W8(0.06,0.05,0.85,8,Q,H,0.45,U,Z);let Y=W8(0.14,0.18,0.6,10,Q,0.68,1.45,0,Z);Y.rotation.z=-0.6,y8(0.24,Q,0.92,1.75,0,Z,14),y8(0.15,$,1.12,1.7,0,Z,12).scale.set(1.3,0.9,0.9),y8(0.07,J?E0("#ff2a2a",{emissive:"#ff1a1a",emissiveIntensity:9}):E0("#222"),1.3,1.72,0,Z,10);let K=E0("#d9c7a6",{roughness:0.7});for(let H of[1,-1]){let U=W8(0.03,0.04,0.55,6,K,0.85,2.15,H*0.14,Z);U.rotation.x=H*0.4;let q=W8(0.025,0.03,0.3,6,K,0.95,2.3,H*0.24,Z);q.rotation.z=-0.8}return y8(0.09,$,-0.75,1.25,0,Z,8),Z}function fH(){let J=new S0;u0(1.5,0.8,1.1,E0("#6b4428",{map:_8.plank}),0,0.4,0,J),u0(1.56,0.12,1.16,E0("#eef3fb",{roughness:1}),0,0.82,0,J);let Z=["#c8102e","#2559c9","#e8b64a","#2d7d46","#9b2fae"];for(let Q=0;Q<5;Q++){let $=-0.5+Q*0.25,W=W8(0.09,0.09,1,10,E0(Z[Q],{roughness:0.4}),$,1.3,Q%2*0.2-0.1,J);W.rotation.z=(Q-2)*0.08;let Y=new s(new R8(0.11,0.25,10),E0("#f2f2f2"));Y.position.set($+(Q-2)*-0.07,1.92,Q%2*0.2-0.1),J.add(Y)}return J}function hH(){let J=new S0,Z=new s(new d0(0.85,20,16),E0("#8a1c24",{roughness:0.9}));Z.scale.set(1,1.15,1),Z.position.y=0.9,J.add(Z);let Q=W8(0.25,0.45,0.4,14,E0("#8a1c24",{roughness:0.9}),0,1.95,0,J);Q.rotation.z=0.1;let $=new s(new H8(0.27,0.06,8,16),E0("#e8b64a",{metalness:0.8,roughness:0.3}));$.rotation.x=Math.PI/2,$.position.y=1.85,J.add($);let W=["#2d7d46","#2559c9","#e8b64a","#f2f2f2"];for(let Y=0;Y<4;Y++){let X=0.35+Y%2*0.15,K=u0(X,X,X,E0(W[Y],{roughness:0.5}),Math.cos(Y*1.7)*1.1,X/2,Math.sin(Y*1.7)*1.1,J);K.rotation.y=Y,u0(X+0.02,X+0.02,0.06,E0("#c8102e"),K.position.x,X/2,K.position.z,J).rotation.y=Y}return J}function bH(){let J=new S0,Z=E0("#f2f6fc",{roughness:0.95}),Q=new s(new d0(1,20,12,0,Math.PI*2,0,Math.PI/2),Z);Q.scale.set(1.2,0.45,1),J.add(Q);for(let Y=0;Y<9;Y++){let X=Y<5?0:Y<8?1:2,K=Y/(X===0?5:3)*Math.PI*2,H=X===0?0.42:X===1?0.22:0;y8(0.2,Z,Math.cos(K)*H,0.5+X*0.3,Math.sin(K)*H,J,12)}let $=W8(0.3,0.24,0.5,14,E0("#2559c9",{roughness:0.4,metalness:0.3}),1.1,0.25,0.3,J);$.rotation.z=0.15,W8(0.06,0.08,2.2,8,E0("#5a361f"),-1,1.1,0,J);let W=new s(new q5(0.45,28),new I0({map:H5(128,128,(Y)=>{["#c8102e","#f6efe2","#c8102e","#ffd36b"].forEach((X,K)=>{Y.fillStyle=X,Y.beginPath(),Y.arc(64,64,62-K*16,0,Math.PI*2),Y.fill()})}),side:S8}));return W.position.set(-1,2.2,0.08),J.add(W),J}function pH(){let J=new S0,Z=E0("#eef3fb",{roughness:0.95});for(let $=0;$<3;$++)for(let W=0;W<4-$;W++){let Y=u0(0.55,0.4,0.45,Z,(W-(3-$)/2)*0.58,0.2+$*0.4,0,J);Y.rotation.y=W%2?0.05:-0.05}W8(0.03,0.03,2.4,6,E0("#5a361f"),0.9,1.2,-0.1,J);let Q=new s(new F5(0.6,0.38),E0("#c8102e",{side:S8}));Q.position.set(1.2,2.2,-0.1),J.add(Q);for(let $=0;$<5;$++)y8(0.16,Z,-0.6+$*0.3,0.16,0.45+$%2*0.12,J,10);return J}function gH(J){let Z=new S0;Z.userData.dynamic=!0;let Q=new I0({vertexColors:!0,flatShading:!0,roughness:0.75,emissive:"#ff3010",emissiveIntensity:0}),$=new K8({color:new K0(3.2,0.5,0.08)}),W=new I0({color:"#e3d6b8",roughness:0.45}),Y=new I0({color:"#2a1a14",roughness:0.4}),X=new I0({color:"#1e130c",roughness:0.9,flatShading:!0}),K=new K8({color:new K0(7,0.6,0.1)}),H=new K8({color:new K0(4.5,1.4,0.2)});W8(1.2,1.7,3,12,X,0,1.5,0,Z);let U=[];for(let z=0;z<7;z++){let w=6.6-z*0.84,h=4.4-z*0.24,b=2.2+z*2.25,c=new s(B7(w,h,z*5.7+40,J,0.3,["#0b100c","#121a10","#1a120c","#20100a"],"#5a1206"),Q);c.position.y=b+h/2,c.castShadow=!0,Z.add(c);let n=new s(new R8(w*0.86,h*0.92,14),$);n.position.y=b+h/2-0.1,Z.add(n),U.push({R:w,H:h,yb:b})}let q=U[6].yb+U[6].H,G=(z)=>U.reduce((w,h)=>z>=h.yb&&z<=h.yb+h.H?Math.max(w,h.R*(1-(z-h.yb)/h.H)):w,0.5),V=(z,w,h=0.15)=>Math.sqrt(Math.max(0.05,G(w)**2-z*z))+h,D=new S0;Z.add(D);let O=[];for(let z of[1,-1]){let w=new s(new d0(0.42,16,12),K);w.scale.set(1.25,0.55,0.5),w.position.set(z*0.95,12.3,V(z*0.95,12.3,0.05)),w.rotation.z=z*-0.25,D.add(w),O.push(w);let h=u0(1.5,0.28,0.5,X,z*1,12.95,V(z*1,12.95,0.1),D);h.rotation.z=z*0.5}let R=new S0;R.position.set(0,9.9,V(0,9.9,0.1)),D.add(R);let N=new s(new q5(1.15,24),new K8({color:new K0(1.8,0.12,0.02)}));N.scale.y=0.55,R.add(N);for(let z=0;z<7;z++){let w=-0.9+z*0.3,h=new s(new R8(0.11,0.4,6),W);if(h.rotation.x=Math.PI,h.position.set(w,0.45-Math.abs(w)*0.15,0.05),R.add(h),z%2===0){let b=new s(new R8(0.1,0.32,6),W);b.position.set(w+0.15,-0.45+Math.abs(w)*0.15,0.05),R.add(b)}}let F=new I(0,1,0);for(let z of[1,-1]){let h=new E6([new I(z*1.1,15.2,0),new I(z*2.5,16.3,0.1),new I(z*3.6,18.1,-0.3),new I(z*3.7,20.1,-1),new I(z*2.9,21.4,-1.7),new I(z*2,21.8,-2.2)]).getPoints(18);for(let b=0;b<h.length-1;b++){let c=h[b],n=h[b+1],t=0.5*(1-b/h.length)+0.06,U0=0.5*(1-(b+1)/h.length)+0.06,o=c.distanceTo(n),X0=new s(new N8(U0,t,o*1.05,10),b>h.length-5?Y:W);X0.position.copy(c).lerp(n,0.5),X0.quaternion.setFromUnitVectors(F,n.clone().sub(c).normalize()),X0.castShadow=!0,Z.add(X0)}}let C=[];for(let z=0;z<8;z++){let w=z/8*b8,h=new s(new R8(0.22,1.1,8),H);h.position.set(Math.cos(w)*0.75,q+0.5,Math.sin(w)*0.75),h.rotation.set(Math.sin(w)*0.35,0,-Math.cos(w)*0.35),h.userData.phase=z*1.7,Z.add(h),C.push(h)}let E=new s(new H8(0.85,0.12,8,24),new I0({color:"#3a2a1a",metalness:0.9,roughness:0.35}));E.rotation.x=Math.PI/2,E.position.y=q,Z.add(E);let B=[];for(let z of[1,-1]){let w=new S0;w.position.set(z*4.1,7.6,0.3),Z.add(w);let h=W8(0.32,0.5,3.6,8,X,z*1.6,-0.6,0,w);h.rotation.z=z*1.2;let b=new S0;b.position.set(z*3.2,-1.3,0),w.add(b);let c=W8(0.22,0.32,3,8,X,0,1.2,0.6,b);c.rotation.x=0.5,y8(0.42,X,0,0,0,b,10);let n=new S0;n.position.set(0,2.5,1.4),b.add(n);for(let t=0;t<4;t++){let U0=new s(new R8(0.1,1,6),W);U0.position.set((t-1.5)*0.22,0.45,0),U0.rotation.set(-0.3,0,(t-1.5)*-0.25),n.add(U0)}w.userData.side=z,B.push({shoulder:w,elbow:b})}let T=70,_=new m6(new H8(0.2,0.06,6,12),new I0({color:"#2a2c34",metalness:0.9,roughness:0.35}),T),P=new k8;for(let z=0;z<T;z++){let w=z/T,h=3.5+w*10,b=w*b8*2.2,c=G(h)*0.98+0.2;P.position.set(Math.cos(b)*c,h,Math.sin(b)*c),P.rotation.set(z%2?Math.PI/2:0,-b,0.4),P.updateMatrix(),_.setMatrixAt(z,P.matrix)}_.castShadow=!0,Z.add(_);let v={mouth:0,attack:0,hurt:0},M=new I;return{group:Z,top:q,state:v,radiusAt:G,mouthPosition(){return R.getWorldPosition(M)},faceTo(z,w){let b=Math.atan2(z-Z.position.x,w-Z.position.z)-Z.rotation.y;b=Math.atan2(Math.sin(b),Math.cos(b)),Z.rotation.y+=b*0.08},hurt(){v.hurt=1},update(z,w){v.hurt=Math.max(0,v.hurt-w*4),v.attack=Math.max(0,v.attack-w*1.5),Q.emissiveIntensity=v.hurt*1.8;let h=1+Math.sin(z*1.8)*0.015;for(let b of Z.children)if(b.geometry?.type==="ConeGeometry"&&b.material===$)b.scale.set(h,1,h);R.scale.y=0.6+v.mouth*1.3+Math.sin(z*3)*0.08,v.mouth=Math.max(0,v.mouth-w*2);for(let b of O)b.scale.y=0.55*(Math.sin(z*0.7)>0.985?0.1:1);for(let b of C){let c=0.8+Math.sin(z*12+b.userData.phase)*0.25+Math.sin(z*7.3+b.userData.phase*2)*0.15;b.scale.set(1,c,1)}for(let b of B){let c=b.shoulder.userData.side;b.shoulder.rotation.z=c*(Math.sin(z*1.2+c)*0.08+v.attack*0.9),b.shoulder.rotation.x=-v.attack*0.6+Math.sin(z*0.9+c)*0.05,b.elbow.rotation.x=Math.sin(z*1.5+c)*0.1-v.attack*0.5}}}}function uH(){let J=new S0,Z=E0("#3a3640",{roughness:0.9,map:_8.brick});W8(0.55,0.7,0.9,8,Z,0,0.45,0,J),W8(0.7,0.7,0.12,8,Z,0,0.96,0,J);let Q=new s(new H8(0.42,0.06,6,16),E0("#2a2c34",{metalness:0.9,roughness:0.35}));Q.rotation.x=Math.PI/2,Q.position.y=1.15,J.add(Q);let $=new I0({color:"#3a0505",emissive:"#ff2a10",emissiveIntensity:2.2,roughness:0.15,metalness:0.2}),W=new s(new d0(0.45,24,18),$);W.position.y=1.55,W.userData.dynamic=!0,J.add(W);let Y=new s(new H8(0.75,0.025,6,40),new K8({color:new K0(2.5,0.3,0.1)}));return Y.userData.dynamic=!0,Y.position.y=1.55,J.add(Y),{group:J,update(X){$.emissiveIntensity=1.6+Math.sin(X*2.4)*0.8,W.position.y=1.55+Math.sin(X*1.5)*0.06,Y.rotation.set(Math.sin(X*0.7)*0.6+1.2,X*0.8,0)}}}function mH(){let J=new S0,Z=E0("#e8b64a",{metalness:1,roughness:0.25}),Q=new s(new H8(0.8,0.09,10,40),Z);Q.scale.set(0.75,1.2,1),Q.position.y=1.9,J.add(Q);let $=new s(new q5(0.8,40),new I0({color:"#cfe2ff",metalness:1,roughness:0.04}));$.scale.set(0.75,1.2,1),$.position.set(0,1.9,0.01),J.add($);for(let W of[1,-1]){let Y=u0(0.08,1,0.08,Z,W*0.45,0.5,-0.15,J);Y.rotation.x=0.2}return y8(0.12,Z,0,3,0,J,12),J}function lH(J){let Z=new S0,Q=new L7(0.08),$=E0("#e8b64a",{metalness:1,roughness:0.25});W8(5.3,5.5,0.5,40,E0("#8a8fa0",{map:_8.brick}),0,0.25,0,Z);let W=new S0;W.userData.dynamic=!0,Z.add(W),W8(5,5,0.22,40,E0("#7a1e24",{map:_8.plank,roughness:0.5}),0,0.6,0,W),W8(0.55,0.55,4,20,E0("#f1ead9",{roughness:0.4}),0,2.6,0,W);let Y=H5(512,64,(G,V,D)=>{for(let O=0;O<16;O++)G.fillStyle=O%2?"#f6efe2":"#c42036",G.fillRect(O*V/16,0,V/16,D)}),X=new s(new R8(5.8,2.4,32,1,!0),new I0({map:Y,side:S8,roughness:0.7}));X.position.y=5.75,W.add(X);let K=new s(new N8(5.8,5.8,0.6,40,1,!0),E0("#e8b64a",{metalness:0.8,roughness:0.35,side:S8}));K.position.y=4.55,W.add(K),y8(0.35,$,0,7.1,0,W,16);let H=[],U=["#f4efe6","#e9c6d8","#d8c9a8","#cfdcf0"];for(let G=0;G<10;G++){let V=G/10*b8,D=3.7;W8(0.05,0.05,4,8,$,Math.cos(V)*3.7,2.6,Math.sin(V)*3.7,W);let O=new S0,R=E0(U[G%U.length],{roughness:0.45}),N=new s(new j5(0.28,0.8,6,12),R);N.rotation.z=Math.PI/2,O.add(N);let F=W8(0.13,0.17,0.6,10,R,0.55,0.35,0,O);F.rotation.z=-0.5;let C=u0(0.5,0.25,0.24,R,0.85,0.62,0,O);C.rotation.z=-0.4,u0(0.4,0.08,0.3,E0("#c42036"),0,0.3,0,O);for(let[B,T]of[[0.35,0.12],[0.35,-0.12],[-0.35,0.12],[-0.35,-0.12]]){let _=W8(0.05,0.04,0.6,6,R,B,-0.4,T,O);_.rotation.z=B>0?0.5:-0.5}let E=W8(0.03,0.08,0.5,6,E0("#e8b64a",{metalness:0.6,roughness:0.4}),-0.6,0.1,0,O);E.rotation.z=0.9,O.position.set(Math.cos(V)*3.7,1.8,Math.sin(V)*3.7),O.rotation.y=-V-Math.PI,O.userData.phase=J()*b8,W.add(O),H.push(O)}for(let G=0;G<40;G++){let V=G/40*b8;Q.add(new I(Math.cos(V)*5.86,4.3,Math.sin(V)*5.86),G%2?"#ffd36b":"#fff1d6"),Q.add(new I(Math.cos(V)*5.86,4.8,Math.sin(V)*5.86),G%2?"#fff1d6":"#ff5a4f")}Q.build(W,5);let q=new x5("#ffcf8a",40,16,2);return q.position.y=3.5,Z.add(q),{group:Z,update(G){W.rotation.y=G*0.35;for(let V of H)V.position.y=1.8+Math.sin(G*2.2+V.userData.phase)*0.35;Q.update((V,D,O)=>D.copy(O).multiplyScalar((Math.floor(G*4)+V)%4<2?1:0.35))}}}function cH(){let J=new S0,Z=15,Q=12,$=E0("#d9dde8",{metalness:0.8,roughness:0.35});for(let V of[1.8,-1.8])for(let D of[1,-1]){let O=Math.hypot(6,15),R=u0(0.4,O,0.4,$,D*3,7.5,V,J);R.rotation.z=D*Math.atan2(6,15)}u0(8,0.4,0.4,$,0,2.5,1.8,J),u0(8,0.4,0.4,$,0,2.5,-1.8,J),u0(9,0.4,5,E0("#5d5f6e",{map:_8.brick}),0,0.2,0,J);let W=new S0;W.userData.dynamic=!0,W.position.y=15,J.add(W);let Y=W8(0.5,0.5,4,16,$,0,0,0,W);Y.rotation.x=Math.PI/2;let X=new L7(0.1),K=16;for(let V of[1,-1]){let D=new s(new H8(12,0.14,8,120),$);D.position.z=V,W.add(D);let O=new s(new H8(7.4399999999999995,0.08,6,80),$);O.position.z=V,W.add(O);for(let R=0;R<K;R++){let N=R/K*b8,F=W8(0.06,0.06,12,6,$,Math.cos(N)*12/2,Math.sin(N)*12/2,V,W);F.rotation.z=N-Math.PI/2;for(let C=1;C<=6;C++){let E=C/6.5*12;X.add(new I(Math.cos(N)*E,Math.sin(N)*E,V*1.08),"#ffffff")}}for(let R=0;R<96;R++){let N=R/96*b8;X.add(new I(Math.cos(N)*12,Math.sin(N)*12,V*1.12),"#ffffff")}}let H=[],U=["#c42036","#2559c9","#e8b64a","#2d7d46","#e86a92","#f2f2f2"];for(let V=0;V<K;V++){let D=V/K*b8,O=new S0;O.position.set(Math.cos(D)*12,Math.sin(D)*12,0);let R=new S0;R.position.y=-1,u0(1.4,1.1,1.3,E0(U[V%U.length],{roughness:0.4,metalness:0.2}),0,0,0,R),u0(1.2,0.5,1.32,E0("#ffe2a8",{emissive:"#ffbf5e",emissiveIntensity:1.6}),0,0.15,0,R);let N=new s(new N8(0.1,0.85,0.4,4),E0("#eef3fb",{roughness:1}));N.rotation.y=Math.PI/4,N.position.y=0.75,R.add(N),W8(0.04,0.04,1.6,6,$,0,0.9,0,R),O.add(R),W.add(O),H.push(O)}X.build(W,4);let q=X.pos.map((V)=>Math.atan2(V.y,V.x)/b8+0.5),G=X.pos.map((V)=>Math.hypot(V.x,V.y)/12);return{group:J,update(V){W.rotation.z=V*0.06;for(let O of H)O.rotation.z=-W.rotation.z;let D=Math.floor(V/12)%2;X.update((O,R)=>{if(D===0)R.setHSL((q[O]+V*0.08)%1,0.9,0.6);else R.setHSL((G[O]*0.6-V*0.25+10)%1,0.85,0.6)})}}}function dH(J,Z,Q){let $=[B7(2.4,3.2,1,Z,0.35).translate(0,2.6,0),B7(1.85,2.8,2,Z,0.35).translate(0,4.3,0),B7(1.25,2.4,3,Z,0.45).translate(0,5.8,0),CH(new N8(0.22,0.32,1.4,8).translate(0,0.7,0),"#3b2616")];$[3].computeVertexNormals();let W=R7($),Y=new I0({vertexColors:!0,flatShading:!0,roughness:0.85}),X=[...Q],K=0;while(X.length<J+Q.length&&K++<J*20){let q=Z()*b8,G=64+Math.pow(Z(),0.7)*190,V=Math.cos(q)*G,D=Math.sin(q)*G;if(Math.hypot(V-49.5,D+49.5)<18)continue;X.push({x:V,z:D,s:0.9+Z()*1.5})}let H=new m6(W,Y,X.length),U=new k8;return X.forEach((q,G)=>{U.position.set(q.x,y5(q.x,q.z)-0.2,q.z),U.rotation.set((Z()-0.5)*0.06,Z()*b8,(Z()-0.5)*0.06),U.scale.set(q.s*(0.9+Z()*0.2),q.s*(0.85+Z()*0.35),q.s*(0.9+Z()*0.2)),U.updateMatrix(),H.setMatrixAt(G,U.matrix)}),H.castShadow=!0,H.receiveShadow=!0,H.computeBoundingSphere(),H}function nH(J){let Z=new S0,Q=new I0({color:"#c7d3ea",flatShading:!0,roughness:1,fog:!0});for(let $=0;$<26;$++){let W=$/26*b8+J()*0.2,Y=380+J()*120,X=70+J()*110,K=new R8(60+J()*70,X,7,3),H=K.attributes.position;for(let q=0;q<H.count;q++)if(H.getY(q)<X/2-0.1)H.setXYZ(q,H.getX(q)*(0.85+FQ(H.getX(q),H.getY(q),$)*0.4),H.getY(q),H.getZ(q)*(0.85+FQ(H.getZ(q),$,H.getY(q))*0.4));K.computeVertexNormals();let U=new s(K,Q);U.position.set(Math.cos(W)*Y,X/2-12,Math.sin(W)*Y),Z.add(U)}return Z}function sH(J){J.updateMatrixWorld(!0);let Z=new Map,Q=[];J.traverse((W)=>{if(!W.isMesh||W.isInstancedMesh||Array.isArray(W.material))return;for(let H=W;H;H=H.parent)if(H.userData.dynamic)return;let Y=W.geometry.index?W.geometry.toNonIndexed():W.geometry.clone();Y.applyMatrix4(W.matrixWorld);let X=["position","normal","uv"];if(W.material.vertexColors)X.push("color");for(let H of Object.keys(Y.attributes))if(!X.includes(H))Y.deleteAttribute(H);if(!Y.attributes.uv)Y.setAttribute("uv",new r0(new Float32Array(Y.attributes.position.count*2),2));if(!Y.attributes.normal)Y.computeVertexNormals();Y.clearGroups();let K=W.material.uuid;if(!Z.has(K))Z.set(K,{mat:W.material,list:[],shadow:W.castShadow!==!1});Z.get(K).list.push(Y),Q.push(W)});let $=new S0;for(let{mat:W,list:Y}of Z.values()){let X=R7(Y,!1);if(!X)continue;let K=new s(X,W);K.castShadow=!W.emissiveIntensity||W.emissiveIntensity<1,K.receiveShadow=!0,$.add(K)}return Q.forEach((W)=>W.removeFromParent()),$}function dW(J,{lowQuality:Z}){zH();let Q=e5(2025),$={value:0},W=[],Y=[],X=[],K=[],H=BH();J.add(H.mesh),J.add(_H($)),J.add(LH()),J.add(nH(Q));let U=new I(-0.42,0.5,-0.76).normalize(),q=new s(new d0(26,32,16),new K8({color:new K0(2.4,2.35,2.1),fog:!1}));q.position.copy(U).multiplyScalar(820),J.add(q);let G=new L9(new u6({map:n6(),color:new K0(0.5,0.55,0.8),blending:s8,depthWrite:!1,fog:!1,transparent:!0}));G.position.copy(q.position),G.scale.setScalar(260),J.add(G);let V=new JQ("#5468b8","#1a1c34",1.1);J.add(V);let D=new QQ("#b4c6ff",1.4);D.position.copy(U).multiplyScalar(90),D.castShadow=!0,D.shadow.mapSize.setScalar(Z?1024:4096);let O=D.shadow.camera;O.left=O.bottom=-62,O.right=O.top=62,O.near=10,O.far=220,D.shadow.bias=-0.0004,D.shadow.normalBias=0.04,J.add(D);let R=new S0;J.add(R);let N=new L7(0.085),F=new L7(0.1),C=[],E=PH(F);E.group.userData.dynamic=!0,R.add(E.group);let B=gH(Q);B.group.visible=!1,J.add(B.group),W.push({x:0,z:0,r:5.2});let T=[],_=[];for(let Q0=0;Q0<12;Q0++){let q0=15+Q0*30,W0=B6(q0,15),S=TH();S.position.copy(W0),R.add(S),W.push({x:W0.x,z:W0.z,r:0.35}),T.push(new I(W0.x,3.75,W0.z))}for(let Q0=0;Q0<12;Q0++){let q0=T[Q0],W0=T[(Q0+1)%12],S=16,L=null;for(let Z0=0;Z0<=16;Z0++){let J0=Z0/16,b0=q0.clone().lerp(W0,J0);if(b0.y-=Math.sin(J0*Math.PI)*1.1,Z0>0&&Z0<16)N.add(b0.clone().setY(b0.y-0.1),_6[(Q0+Z0)%_6.length]);if(L)_.push(L,b0);L=b0}let u=new I(0,E.top-1.5,0),e=q0;for(let Z0=1;Z0<26;Z0++){let J0=Z0/26,b0=u.clone().lerp(e,J0);if(b0.y-=Math.sin(J0*Math.PI)*2.2,Math.hypot(b0.x,b0.z)>7.5&&Z0%2===0)N.add(b0,Q0%2?"#fff1d6":"#ffd36b")}}let P=new dZ(new E8().setFromPoints(_),new kJ({color:"#15161d"}));J.add(P);let v=[];for(let Q0=0;Q0<4;Q0++)for(let q0 of[22.5,45,67.5])v.push(Q0*90+q0);let M=Z?4:12;v.forEach((Q0,q0)=>{let[W0,S]=AH[q0],L=kH(W0,S,Q),u=B6(Q0,25);if(L.group.position.copy(u),L.group.lookAt(0,0,0),R.add(L.group),L.group.updateMatrixWorld(!0),L.bulbs.forEach((e)=>N.add(L.group.localToWorld(e.p.clone()),e.c)),L.icicles.forEach((e)=>C.push({p:L.group.localToWorld(e.p.clone()),s:e.s})),q0%(12/M)===0){let e=new x5("#ffb867",14,10,2);e.position.copy(L.group.localToWorld(L.lamp.clone())),J.add(e)}W.push({x:u.x,z:u.z,r:2.7})});let z=[];for(let Q0=0;Q0<16;Q0++){let q0=11.25+Q0*22.5,W0=(S)=>Math.abs((q0-S+540)%360-180)<13;if(W0(0)||W0(90)||W0(180)||W0(270)||W0(135))continue;z.push({a:q0,r:41})}for(let Q0=0;Q0<18;Q0++){let q0=10+Q0*20;if(((S,L)=>Math.abs((q0-S+540)%360-180)<L)(315,24))continue;z.push({a:q0,r:54+Q()*3})}z.forEach((Q0,q0)=>{let W0=wH(Q,q0),S=B6(Q0.a,Q0.r);S.y=y5(S.x,S.z),W0.group.position.copy(S),W0.group.lookAt(0,S.y,0),W0.group.rotateY((Q()-0.5)*0.3),R.add(W0.group),W0.group.updateMatrixWorld(!0),W0.bulbs.forEach((L)=>N.add(W0.group.localToWorld(L.p.clone()),L.c)),W0.icicles.forEach((L)=>C.push({p:W0.group.localToWorld(L.p.clone()),s:L.s})),W.push({x:S.x,z:S.z,r:Math.max(W0.w,W0.d)/2+0.6})});let w=lH(Q),h=B6(135,37);w.group.position.copy(h),R.add(w.group),W.push({x:h.x,z:h.z,r:5.6}),K.push(w.update);let b=cH(),c=B6(315,70);c.y=y5(c.x,c.z),b.group.position.copy(c),b.group.lookAt(0,c.y,0),R.add(b.group),W.push({x:c.x,z:c.z,r:5}),K.push(b.update);for(let[Q0,q0]of[[160,11],[300,32],[40,33],[205,47]]){let W0=SH(Q),S=B6(Q0,q0);S.y=y5(S.x,S.z),W0.position.copy(S),W0.lookAt(0,S.y,0),R.add(W0),W.push({x:S.x,z:S.z,r:1.1})}let n=[];for(let Q0=0;Q0<24;Q0++){let q0=Q0*15+7.5,W0=(L,u)=>Math.abs((q0-L+540)%360-180)<u;if(W0(0,9)||W0(90,9)||W0(180,9)||W0(270,9)||W0(135,14))continue;let S=B6(q0,32+Q()*2);n.push({x:S.x,z:S.z,s:0.55+Q()*0.3}),W.push({x:S.x,z:S.z,r:1})}J.add(dH(Z?380:900,Q,n));let t=new m6(new R8(0.045,1,6).rotateX(Math.PI).translate(0,-0.5,0),new I0({color:"#dff3ff",roughness:0.08,metalness:0.1,transparent:!0,opacity:0.85,emissive:"#7fb6ff",emissiveIntensity:0.15}),C.length),U0=new k8;C.forEach((Q0,q0)=>{U0.position.copy(Q0.p),U0.scale.set(1,Q0.s,1),U0.updateMatrix(),t.setMatrixAt(q0,U0.matrix)}),t.computeBoundingSphere(),J.add(t);let o=(Q0,q0,W0,S,L,u=3.2,e=3.2)=>{let Z0=B6(S,L);W0.position.copy(Z0),W0.lookAt(0,0,0),R.add(W0);let J0=M7(q0);return J0.position.set(Z0.x,e,Z0.z),J0.userData.baseY=e,J.add(J0),X.push(J0),Y.push({id:Q0,label:q0,pos:Z0,radius:u,sprite:J0}),Z0},X0=o("letter","✉️ 산타에게 편지",jH(),0,19.5,4,3.8);W.push({x:X0.x,z:X0.z,r:1.4}),X0=o("card","\uD83D\uDC8C 크리스마스 카드",vH(),90,19.5,3.8,3.4),W.push({x:X0.x,z:X0.z,r:0.7}),X0=o("wish","\uD83C\uDFEE 소원 등 날리기",xH(),180,19.5,4.2,4.2),W.push({x:X0.x,z:X0.z,r:1.7});let _0=yH();X0=o("sleigh","\uD83D\uDEF7 산타 썰매 부르기",_0.group,270,19.5,4,4.6),W.push({x:X0.x,z:X0.z,r:1.3}),X0=o("fireworks","\uD83C\uDF86 불꽃놀이",fH(),45,10,3.4,2.9),W.push({x:X0.x,z:X0.z,r:0.9}),X0=o("mirror","\uD83E\uDDDD 요정 꾸미기",mH(),225,10,3.2,3.7),W.push({x:X0.x,z:X0.z,r:0.6}),X0=o("gifts","\uD83C\uDF81 미니게임: 선물 받기",hH(),315,10,3.4,3.4),W.push({x:X0.x,z:X0.z,r:1.1}),X0=o("snowball","☃️ 미니게임: 눈덩이 과녁",bH(),135,10,3.4,3.4),W.push({x:X0.x,z:X0.z,r:1.2}),X0=o("duel","⚔️ 미니게임: 눈싸움 결투",pH(),270,8.6,3.2,3.4),W.push({x:X0.x,z:X0.z,r:0.9});let l0=uH();X0=o("boss","\uD83D\uDD2E 마왕의 구슬",l0.group,90,8.6,3,3.2),W.push({x:X0.x,z:X0.z,r:0.8}),K.push(l0.update);{let Q0=M7("\uD83C\uDF84 트리 불빛 바꾸기");Q0.position.set(0,4.2,7.3),Q0.userData.baseY=4.2,J.add(Q0),X.push(Q0),Y.push({id:"tree",label:"\uD83C\uDF84 트리 불빛 바꾸기",pos:new I(0,0,0),radius:9,sprite:Q0,ring:5.2})}N.build(J,5),F.build(E.group,5),R.add(sH(R));let s0=0,Y0=0,R0=0,m0=new K0(1,0.08,0.03),y0={fog:J.fog?J.fog.color.clone():null,hemiSky:V.color.clone(),hemiGround:V.groundColor.clone(),moon:D.color.clone()},P0=new K0().setRGB(0.16,0.015,0.01,LJ),n0=new K0("#8a2a30"),J8=new K0("#2a0806"),i0=new K0("#ff8a6a"),D0=new K0("#ffb867"),L0=new K0("#ff2a0a");function y(Q0,q0=0,W0=0){if(R0=Q0,H.uniforms.uDemon.value=Q0,y0.fog&&J.fog)J.fog.color.copy(y0.fog).lerp(P0,Q0);V.color.copy(y0.hemiSky).lerp(n0,Q0),V.groundColor.copy(y0.hemiGround).lerp(J8,Q0),D.color.copy(y0.moon).lerp(i0,Q0),E.light.color.copy(D0).lerp(L0,Q0),E.light.intensity=90+300*Q0;let S=Math.min(1,Q0*1.7);E.group.visible=S<0.999,E.group.scale.set(1-S*0.6,Math.max(0.001,1-S),1-S*0.6);let L=Math.sin(W0*47)*q0*0.25,u=Math.cos(W0*39)*q0*0.25;E.group.position.set(L,0,u);let e=Math.max(0,(Q0-0.25)/0.75);B.group.visible=e>0.001,B.group.scale.setScalar(0.35+0.65*e),B.group.position.set(L,-7*(1-e),u)}let x0=F.pos.map((Q0)=>Q0.y/E.top),M0=F.pos.map((Q0)=>Math.atan2(Q0.z,Q0.x)/b8+0.5),g0=[(Q0,q0,W0,S,L)=>q0.copy(W0).multiplyScalar(0.55+0.45*Math.sin(L*2.2+S)),(Q0,q0,W0,S,L)=>q0.setRGB(1,0.78,0.45).multiplyScalar(0.25+0.75*Math.max(0,Math.sin(x0[Q0]*18-L*4))**2),(Q0,q0,W0,S,L)=>q0.setHSL((x0[Q0]*0.8+L*0.15)%1,0.95,0.55),(Q0,q0,W0,S,L)=>q0.set((Q0+Math.floor(L*2))%2?"#ff2a3a":"#2aff7a").multiplyScalar(0.8),(Q0,q0,W0,S,L)=>q0.setRGB(0.75,0.85,1).multiplyScalar(Math.sin(L*5+S*3)>0.92?2:0.25+0.2*Math.sin(M0[Q0]*b8*3+L))];function O0(Q0,q0,W0){H.uniforms.uTime.value=Q0,$.value=Q0,E.star.rotation.y=Q0*0.6;let S=g0[s0];if(F.update((L,u,e,Z0)=>S(L,u,e,Z0,Q0)),N.update((L,u,e,Z0)=>u.copy(e).lerp(m0,R0).multiplyScalar(0.62+0.38*Math.sin(Q0*(1.6+R0*6)+Z0))),R0>0)B.update(Q0,q0);for(let L of K)L(Q0);for(let L of X)L.position.y=L.userData.baseY+Math.sin(Q0*2+L.position.x)*0.08;if(Y0>0)Y0=Math.max(0,Y0-q0*0.5),_0.bell.rotation.z=Math.sin(Q0*9)*0.35*Y0;if(W0){let L=D.target.position;L.set(W0.position.x*0.5,0,W0.position.z*0.5),L.x=Math.max(-40,Math.min(40,L.x)),L.z=Math.max(-40,Math.min(40,L.z)),D.position.copy(L).addScaledVector(U,90),D.target.updateMatrixWorld()}}return{update:O0,colliders:W,hotspots:Y,moonDir:U,treeTop:E.top,cycleTree(){return s0=(s0+1)%g0.length,s0},ringBell(){Y0=1},setDemon:y,demon:B,landmarks:{carousel:h.clone(),ferris:c.clone()},panic:!1,setShadowQuality(Q0){D.shadow.mapSize.setScalar(Q0?1024:4096),D.shadow.map?.dispose(),D.shadow.map=null}}}function nW(J){let $=new E8,W=new Float32Array(J*4);for(let H=0;H<J*4;H++)W[H]=Math.random();$.setAttribute("position",new T8(new Float32Array(J*3),3)),$.setAttribute("seed",new T8(W,4));let Y={uTime:{value:0},uCenter:{value:new I},uMap:{value:n6()},uScale:{value:1},uWind:{value:1}},X=new x8({uniforms:Y,transparent:!0,depthWrite:!1,blending:s8,vertexShader:`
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
      }`}),K=new V7($,X);return K.frustumCulled=!1,{points:K,update(H,U,q){Y.uTime.value=H,Y.uCenter.value.copy(U),Y.uScale.value=q}}}var C6=[{name:"숲속 초록",body:"#2d8a4e",hat:"#c8102e",legs:"#f2f2f2"},{name:"산타 빨강",body:"#c8102e",hat:"#2d8a4e",legs:"#f2f2f2"},{name:"눈꽃 파랑",body:"#2f6fd0",hat:"#f2f2f2",legs:"#1b2b55"},{name:"라벤더",body:"#8e5bd6",hat:"#ffd36b",legs:"#f2f2f2"},{name:"진저 브라운",body:"#a0612d",hat:"#c8102e",legs:"#f6e3c4"},{name:"핑크 캔디",body:"#e86a92",hat:"#f2f2f2",legs:"#c8102e"},{name:"골드",body:"#d9a433",hat:"#7a1e24",legs:"#f2f2f2"},{name:"한밤 네이비",body:"#1d2a55",hat:"#ffd36b",legs:"#c8102e"}],Z6=["#ffd9c0","#f1c19a","#d79b6e","#a56a43","#7a4a2a"],J6=(J,Z={})=>new I0({color:J,roughness:0.6,...Z});function gJ(J=C6[0],Z=Z6[0]){let Q=new S0,$=new S0;Q.add($);let W={body:J6(J.body,{roughness:0.75}),hat:J6(J.hat,{roughness:0.8}),legs:J6(J.legs,{roughness:0.7}),skin:J6(Z,{roughness:0.55}),white:J6("#f7f7f2",{roughness:0.95}),dark:J6("#1a1414",{roughness:0.4}),gold:J6("#e8b64a",{metalness:1,roughness:0.3}),cheek:J6("#ff8f9a",{roughness:0.6,transparent:!0,opacity:0.55}),shoe:J6("#5b2f1a",{roughness:0.5})},Y=(F,C,E,B,T,_=$)=>{let P=new s(F,C);return P.position.set(E,B,T),P.castShadow=!0,_.add(P),P},X=[];for(let F of[1,-1]){let C=new S0;C.position.set(F*0.13,0.62,0),$.add(C),Y(new j5(0.1,0.32,4,10),W.legs,0,-0.26,0,C);let E=Y(new j5(0.09,0.16,4,10),W.shoe,0,-0.5,0.06,C);E.rotation.x=Math.PI/2;let B=Y(new R8(0.06,0.18,8),W.shoe,0,-0.44,0.25,C);B.rotation.x=-0.6,X.push(C)}let K=Y(new O6([new $0(0,0),new $0(0.4,0),new $0(0.36,0.2),new $0(0.3,0.45),new $0(0.26,0.62),new $0(0.12,0.7),new $0(0,0.7)],20),W.body,0,0.6,0);for(let F=0;F<10;F++){let C=F/10*Math.PI*2,E=Y(new R8(0.09,0.16,4),W.body,Math.sin(C)*0.36,0.56,Math.cos(C)*0.36);E.rotation.x=Math.PI}Y(new N8(0.33,0.33,0.08,20),W.dark,0,0.83,0),Y(new B8(0.14,0.11,0.04),W.gold,0,0.83,0.33);for(let F=0;F<3;F++)Y(new d0(0.03,8,6),W.gold,0,0.98+F*0.1,0.27-F*0.03);let H=Y(new H8(0.15,0.06,8,16),W.white,0,1.28,0);H.rotation.x=Math.PI/2;let U=[];for(let F of[1,-1]){let C=new S0;C.position.set(F*0.3,1.18,0),$.add(C);let E=Y(new j5(0.075,0.3,4,10),W.body,F*0.04,-0.2,0,C);E.rotation.z=F*0.15,Y(new d0(0.08,12,10),W.skin,F*0.07,-0.44,0,C),Y(new H8(0.07,0.03,6,12),W.white,F*0.065,-0.37,0,C).rotation.x=Math.PI/2,U.push(C)}let q=new S0;q.position.y=1.62,$.add(q),Y(new d0(0.32,24,18),W.skin,0,0,0,q);for(let F of[1,-1]){Y(new d0(0.045,10,8),W.dark,F*0.11,0.03,0.28,q),Y(new d0(0.015,6,4),W.white,F*0.1+0.012,0.05,0.32,q);let C=Y(new d0(0.06,10,8),W.cheek,F*0.19,-0.07,0.24,q);C.scale.set(1,0.6,0.4),C.castShadow=!1;let E=Y(new R8(0.08,0.32,10),W.skin,F*0.34,0.06,-0.02,q);E.rotation.z=F*-1.25,E.rotation.x=-0.25}Y(new d0(0.05,10,8),W.skin,0,-0.03,0.31,q);let G=Y(new H8(0.07,0.014,6,16,Math.PI),W.dark,0,-0.1,0.285,q);G.rotation.z=Math.PI;let V=new S0;V.position.y=0.18,q.add(V);let D=Y(new H8(0.3,0.07,10,24),W.white,0,0,0,V);D.rotation.x=Math.PI/2;let O=new S0;V.add(O),Y(new R8(0.3,0.75,20,3),W.hat,0,0.37,0,O);let R=Y(new d0(0.09,12,10),W.white,0,0.76,0,O);O.rotation.x=-0.35;let N=Y(new d0(0.05,10,8),W.gold,0,0.82,0,O);return N.visible=!1,Q.userData={body:$,legs:X,arms:U,head:q,hat:V,hatTip:O,pom:R,mats:W,phase:Math.random()*10},Q}function sW(J,Z,Q){let $=J.userData.mats;if($.body.color.set(Z.body),$.hat.color.set(Z.hat),$.legs.color.set(Z.legs),Q)$.skin.color.set(Q)}function P6(J,Z,Q,$=!1,W=0){let Y=J.userData;Y.phase+=Z*(4+Q*8)*(Q>0.02?1:0.3);let X=Y.phase,K=Math.sin(X)*0.7*Q;if($)Y.legs[0].rotation.x=-0.5,Y.legs[1].rotation.x=0.3,Y.arms[0].rotation.z=2.4,Y.arms[1].rotation.z=-2.4;else Y.legs[0].rotation.x=K,Y.legs[1].rotation.x=-K,Y.arms[0].rotation.x=-K*0.8,Y.arms[1].rotation.x=K*0.8,Y.arms[0].rotation.z=0.08,Y.arms[1].rotation.z=W>0?-2.6+Math.sin(X*3)*0.35:-0.08;Y.body.position.y=$?0:Math.abs(Math.sin(X))*0.07*Q+Math.sin(X*0.5)*0.01,Y.body.rotation.z=Math.sin(X)*0.04*Q,Y.head.rotation.y=Math.sin(X*0.21)*0.15*(1-Q),Y.hatTip.rotation.z=Math.sin(X)*0.18*Q+Math.sin(X*0.3)*0.05,Y.hatTip.rotation.x=-0.35-Q*0.25,Y.extra?.(Z,X,Q)}var NQ=(J,Z)=>new I0({color:J,emissive:J,emissiveIntensity:Z,roughness:0.3});function o0(J,Z,Q,$=0,W=0,Y=0){let X=new s(J,Z);return X.position.set($,W,Y),X.castShadow=!0,Q.add(X),X}function EQ(J,Z,Q){let $=new d0(J,24,18,Math.PI/2+Z,Math.PI*2-Z*2,0,Math.PI*0.62),W=Q.clone();return W.side=S8,new s($,W)}var P7={rudolph:{outfit:{body:"#7a4a2a",hat:"#7a4a2a",legs:"#5a3520"},dress(J){let Z=J.userData,Q=new I0({color:"#7a4a2a",roughness:0.95}),$=new I0({color:"#f3e2c4",roughness:0.95}),W=new I0({color:"#d9c09a",roughness:0.7});Z.hat.visible=!1;let Y=EQ(0.37,1.05,Q);Y.position.set(0,0.03,-0.02),Y.castShadow=!0,Z.head.add(Y);for(let U of[1,-1]){let q=new S0;q.position.set(U*0.17,0.3,-0.04),q.rotation.z=U*-0.45,Z.head.add(q),o0(new N8(0.03,0.045,0.5,8),W,q,0,0.25,0);for(let[V,D,O]of[[0.18,0.22,0.9],[0.34,0.18,0.8],[0.42,0.16,-0.7]]){let R=o0(new N8(0.02,0.028,D,6),W,q,U*Math.sin(O)*D*0.5,V+Math.cos(Math.abs(O))*D*0.5,0);R.rotation.z=-U*O}let G=o0(new d0(0.08,10,8),Q,Z.head,U*0.3,0.2,-0.05);G.scale.set(0.5,1.2,0.35),G.rotation.z=U*-0.8}o0(new d0(0.075,14,12),NQ("#ff2a2a",7),Z.head,0,-0.03,0.33),o0(new d0(0.2,16,12),$,Z.body,0,1,0.24).scale.set(1,1.3,0.35),o0(new d0(0.09,10,8),$,Z.body,0,0.72,-0.36);let K=o0(new H8(0.17,0.035,8,20),new I0({color:"#c8102e",roughness:0.5}),Z.body,0,1.27,0);K.rotation.x=Math.PI/2;let H=o0(new d0(0.065,14,10),new I0({color:"#f2c14e",metalness:1,roughness:0.25}),Z.body,0,1.19,0.18);Z.extra=(U,q,G)=>{H.position.x=Math.sin(q*2)*0.02*(0.3+G)}}},snowqueen:{outfit:{body:"#bfe3ff",hat:"#ffffff",legs:"#8fc1ff"},dress(J){let Z=J.userData,Q=new I0({color:"#eef3ff",roughness:0.55}),$=NQ("#9fdcff",2.2),W=new I0({color:"#e6ecf5",metalness:1,roughness:0.18});Z.hat.visible=!1;let Y=EQ(0.345,0.85,Q);Y.position.set(0,0.03,-0.01),Z.head.add(Y),o0(new j5(0.2,0.55,6,14),Q,Z.head,0,-0.38,-0.16).scale.set(1.25,1,0.6);let K=new S0;K.position.set(0,0.24,-0.02),K.rotation.x=-0.15,Z.head.add(K);let H=o0(new H8(0.2,0.022,8,28),W,K);H.rotation.x=Math.PI/2;for(let C=0;C<7;C++){let E=C/7*Math.PI*2,B=C===0?0.32:0.14+C%2*0.08;o0(new R8(0.035,B,6),$,K,Math.sin(E)*0.2,B/2,Math.cos(E)*0.2).rotation.set(Math.cos(E)*0.25,0,-Math.sin(E)*0.25)}let U=new O6([new $0(0.27,0),new $0(0.33,-0.15),new $0(0.45,-0.45),new $0(0.58,-0.75),new $0(0.62,-0.8),new $0(0,-0.8)],28),q=new I0({color:"#cbe9ff",roughness:0.35,metalness:0.15,emissive:"#5fb6ff",emissiveIntensity:0.18});o0(U,q,Z.body,0,0.85,0);let G=new I0({color:"#a8d8ff",transparent:!0,opacity:0.55,side:S8,roughness:0.2,emissive:"#5fb6ff",emissiveIntensity:0.3}),V=new s(new N8(0.3,0.7,1.25,20,1,!0,Math.PI*0.62,Math.PI*0.76),G);V.position.set(0,0.68,-0.04),Z.body.add(V);let D=new S0;D.position.set(0.07,-0.44,0.02),D.rotation.x=-1.1,Z.arms[0].add(D),o0(new N8(0.015,0.02,0.6,8),W,D,0,0.25,0);let O=o0(new l6(0.08),NQ("#e8f6ff",6),D,0,0.58,0),R=new S0;R.position.y=1.2,J.add(R);let N=[];for(let C=0;C<6;C++){let E=o0(new l6(0.045),$,R);E.userData.a=C/6*Math.PI*2,N.push(E)}let F=0;Z.extra=(C)=>{F+=C,O.rotation.y+=C*3,O.scale.setScalar(1+Math.sin(F*6)*0.2);for(let E of N){let B=E.userData.a+F*1.2;E.position.set(Math.cos(B)*0.75,Math.sin(F*2+E.userData.a*2)*0.35,Math.sin(B)*0.75),E.rotation.y+=C*4}}}}};P7.poop={outfit:{body:"#7a4a24",hat:"#7a4a24",legs:"#5a3418"},dress(J){let Z=J.userData,Q=new I0({color:"#7a4a24",roughness:0.3,metalness:0.05}),$=new I0({color:"#111111",roughness:0.5});Z.hat.visible=!1;let W=new S0;W.position.y=0.2,Z.head.add(W),[[0.3,0.13,0],[0.22,0.11,0.17],[0.13,0.09,0.31]].forEach(([O,R,N])=>{let F=o0(new H8(O,R,12,28),Q,W,0,N,0);F.rotation.x=Math.PI/2});let Y=o0(new R8(0.09,0.22,12),Q,W,0.03,0.47,0);Y.rotation.z=-0.5;let X=o0(new H8(0.34,0.13,12,28),Q,Z.body,0,0.72,0);X.rotation.x=Math.PI/2;let K=new S0;K.position.set(0.07,-0.5,0.06),Z.arms[0].add(K),o0(new N8(0.09,0.09,0.16,16),new I0({color:"#fafafa",roughness:0.9}),K);let H=o0(new F5(0.14,0.35),new I0({color:"#fafafa",roughness:0.9,side:S8}),K,0.09,-0.17,0);H.rotation.y=Math.PI/2;let U=new I0({color:"#9be36a",emissive:"#7bd04a",emissiveIntensity:0.9,transparent:!0,opacity:0.6}),q=[];for(let O=0;O<3;O++){let R=[];for(let F=0;F<=12;F++)R.push(new I(Math.sin(F*0.9)*0.08,F*0.05,0));let N=new s(new C9(new E6(R),24,0.018,6),U);N.position.set((O-1)*0.22,2.55,-0.05),N.userData.phase=O*2.1,J.add(N),q.push(N)}let G=[],V=new K8({color:"#dfe8ff",transparent:!0,opacity:0.7,side:S8});for(let O=0;O<4;O++){let R=new S0;o0(new d0(0.035,8,6),$,R);for(let N of[1,-1]){let F=new s(new F5(0.06,0.035),V);F.position.set(N*0.04,0.02,0),F.userData.side=N,R.add(F)}R.userData={a:O/4*Math.PI*2,r:0.45+O*0.08,h:1.9+O*0.15,sp:2+O*0.7},J.add(R),G.push(R)}let D=0;Z.extra=(O)=>{D+=O;for(let R of q){let N=(D*0.5+R.userData.phase)%1;R.position.y=2.45+N*0.5,R.material.opacity=0.6*Math.sin(N*Math.PI),R.rotation.y=Math.sin(D+R.userData.phase)*0.6}for(let R of G){let N=R.userData,F=N.a+D*N.sp;R.position.set(Math.cos(F)*N.r+Math.sin(D*7+N.a)*0.05,N.h+Math.sin(D*5+N.a)*0.12,Math.sin(F)*N.r),R.rotation.y=-F;for(let C of R.children)if(C.userData.side)C.rotation.y=C.userData.side*Math.sin(D*60)*0.8}}}};P7.santa={outfit:{body:"#c8102e",hat:"#c8102e",legs:"#c8102e"},dress(J){let Z=J.userData,Q=new I0({color:"#c8102e",roughness:0.7}),$=new I0({color:"#f7f7f2",roughness:1}),W=new I0({color:"#141414",roughness:0.35}),Y=new I0({color:"#f2c14e",metalness:1,roughness:0.25});o0(new d0(0.27,18,14),$,Z.head,0,-0.2,0.15).scale.set(1.1,1.05,0.7);for(let D of[1,-1]){let O=o0(new j5(0.045,0.12,4,8),$,Z.head,D*0.08,-0.08,0.3);O.rotation.z=D*1.2}for(let D of[1,-1])o0(new H8(0.065,0.012,6,18),Y,Z.head,D*0.11,0.03,0.31);o0(new N8(0.008,0.008,0.08,6),Y,Z.head,0,0.04,0.32).rotation.z=Math.PI/2,o0(new d0(0.36,20,16),Q,Z.body,0,0.98,0.08);let K=o0(new H8(0.36,0.06,8,28),W,Z.body,0,0.86,0.05);K.rotation.x=Math.PI/2;let H=o0(new B8(0.2,0.15,0.04),Y,Z.body,0,0.86,0.42);o0(new B8(0.12,0.08,0.05),W,H,0,0,0.005);let U=o0(new H8(0.4,0.07,8,28),$,Z.body,0,0.6,0);U.rotation.x=Math.PI/2;for(let D=0;D<2;D++)o0(new d0(0.04,8,6),$,Z.body,0,1.12+D*0.13,0.4-D*0.05);let q=o0(new d0(0.38,16,12),new I0({color:"#8b5a2b",roughness:1}),Z.body,0,1.05,-0.48);q.scale.set(1,1.15,0.8),["#2d7d46","#2559c9","#f2c14e"].forEach((D,O)=>{o0(new B8(0.16,0.16,0.16),new I0({color:D,roughness:0.5}),Z.body,(O-1)*0.14,1.5,-0.5).rotation.set(0.3*O,O,0.2)});let V=0;Z.extra=(D,O,R)=>{V+=D,q.rotation.z=Math.sin(O)*0.08*R}}};P7.ginger={outfit:{body:"#b5713a",hat:"#b5713a",legs:"#b5713a"},dress(J){let Z=J.userData;Z.hat.visible=!1,Z.mats.skin.color.set("#c47f45"),Z.mats.cheek.color.set("#ff5a6e");let Q=new I0({color:"#ffffff",roughness:0.4}),$=(H,U,q,G,V,D)=>{let O=[];for(let R=0;R<=q;R++)O.push(new I(-H/2+R/q*H,R%2?U:-U,0));return o0(new C9(new E6(O),q*8,0.018,6),Q,D,0,G,V)};$(0.32,0.025,8,0.2,0.25,Z.head).rotation.x=-0.6;let W=o0(new H8(0.06,0.02,6,16,Math.PI*1.6),Q,Z.head,0,0.33,0);W.rotation.x=Math.PI/2,$(0.5,0.03,10,0.68,0.33,Z.body),$(0.34,0.025,8,1.2,0.2,Z.body),["#e8203a","#2fbf5a","#e8203a"].forEach((H,U)=>{let q=o0(new d0(0.055,12,8,0,Math.PI*2,0,Math.PI/2),new I0({color:H,roughness:0.15,metalness:0.1}),Z.body,0,0.95+U*0.12,0.31-U*0.03);q.rotation.x=Math.PI/2});for(let H of[1,-1]){let U=o0(new R8(0.06,0.12,4),new I0({color:"#e8203a",roughness:0.5}),Z.body,H*0.06,1.28,0.16);U.rotation.z=H*Math.PI/2}for(let H of Z.arms)$(0.16,0.015,6,-0.32,0.08,H);for(let H of Z.legs)$(0.18,0.015,6,-0.38,0.11,H);let Y=iH(),X=new E6([new I(0,-0.25,0),new I(0,0.25,0),new I(0,0.42,0),new I(0.06,0.52,0),new I(0.15,0.52,0),new I(0.2,0.42,0)]),K=new S0;K.position.set(0.07,-0.44,0.04),K.rotation.x=-0.4,Z.arms[0].add(K),o0(new C9(X,40,0.035,10),new I0({map:Y,roughness:0.25}),K)}};P7.berry={outfit:{body:"#e8323f",hat:"#e8323f",legs:"#fff4f4"},dress(J){let Z=J.userData,Q=new I0({color:"#e8323f",roughness:0.45}),$=new I0({color:"#ffe066",roughness:0.4}),W=new I0({color:"#3cb55a",roughness:0.6,side:S8}),Y=new d0(0.018,6,4);Z.hat.visible=!1;let X=EQ(0.37,1,Q);X.position.set(0,0.03,-0.02),X.castShadow=!0,Z.head.add(X);for(let N=0;N<26;N++){let F=0.25+N%5*0.2,C=N*2.4,E=Math.sin(F)*Math.sin(C),B=Math.sin(F)*Math.cos(C),T=Math.cos(F);if(B>0.35&&T<0.75)continue;let _=o0(Y,$,Z.head,E*0.375,T*0.375+0.03,B*0.375-0.02);_.scale.set(1,1.6,1),_.lookAt(E*2,T*2,B*2)}let K=new S0;K.position.set(0,0.38,-0.03),Z.head.add(K);for(let N=0;N<6;N++){let F=N/6*Math.PI*2,C=o0(new d0(0.11,10,6),W,K,Math.sin(F)*0.1,0,Math.cos(F)*0.1);C.scale.set(0.45,0.12,1),C.rotation.y=F,C.rotation.x=0.35}let H=o0(new N8(0.018,0.025,0.14,6),W,K,0,0.07,0);H.rotation.z=0.3;for(let N=0;N<22;N++){let F=0.08+N%6*0.085,C=0.4-F*0.27+0.01,E=N*2.2;o0(Y,$,Z.body,Math.sin(E)*C,0.6+F,Math.cos(E)*C).scale.set(1,1.6,1)}for(let N=0;N<8;N++){let F=N/8*Math.PI*2,C=o0(new d0(0.09,10,6),W,Z.body,Math.sin(F)*0.17,1.27,Math.cos(F)*0.17);C.scale.set(0.5,0.15,1),C.rotation.y=F,C.rotation.x=-0.5}let U=new S0;U.position.set(0.08,-0.56,0.05),Z.arms[0].add(U);let q=new I0({color:"#c9915a",roughness:0.9,side:S8});o0(new N8(0.13,0.1,0.12,16,1,!0),q,U),o0(new q5(0.1,16),q,U,0,-0.06,0).rotation.x=-Math.PI/2;let G=o0(new H8(0.11,0.012,6,16,Math.PI),q,U,0,0.06,0);G.rotation.y=Math.PI/2;for(let N=0;N<4;N++){let F=o0(new R8(0.045,0.08,10),Q,U,Math.cos(N*1.6)*0.06,0.06,Math.sin(N*1.6)*0.06);F.rotation.x=Math.PI}let V=new R6;V.moveTo(0,-0.05),V.bezierCurveTo(-0.1,0.02,-0.06,0.09,0,0.04),V.bezierCurveTo(0.06,0.09,0.1,0.02,0,-0.05);let D=new xJ(V),O=[];for(let N=0;N<3;N++){let F=new s(D,new K8({color:new K0(2.2,0.7,1.1),transparent:!0,side:S8,depthWrite:!1}));F.userData.phase=N/3,J.add(F),O.push(F)}let R=0;Z.extra=(N)=>{R+=N,K.rotation.y=Math.sin(R*1.5)*0.15;for(let F of O){let C=(R*0.35+F.userData.phase)%1;F.position.set(Math.sin(C*8+F.userData.phase*6)*0.25,2.3+C*0.9,0.1),F.scale.setScalar(0.6+C*0.8),F.material.opacity=Math.sin(C*Math.PI),F.rotation.z=Math.sin(R*3+F.userData.phase*5)*0.3}}}};var L6;function iH(){if(L6)return L6;let J=document.createElement("canvas");J.width=128,J.height=32;let Z=J.getContext("2d");Z.fillStyle="#ffffff",Z.fillRect(0,0,128,32),Z.fillStyle="#e8203a";for(let Q=-32;Q<160;Q+=32)Z.beginPath(),Z.moveTo(Q,32),Z.lineTo(Q+14,32),Z.lineTo(Q+30,0),Z.lineTo(Q+16,0),Z.fill();return L6=new G7(J),L6.colorSpace=_J,L6.wrapS=L6.wrapT=BJ,L6.repeat.set(6,1),L6}function iW(J,Z){let Q=P7[J],$=gJ(Q.outfit,Z);return Q.dress($),$}var A6=Math.PI*2;class oW{constructor(J=6000){this.max=J,this.pos=new Float32Array(J*3),this.col=new Float32Array(J*3),this.vel=new Float32Array(J*3),this.base=new Float32Array(J*3),this.life=new Float32Array(J),this.maxLife=new Float32Array(J),this.drag=new Float32Array(J),this.grav=new Float32Array(J),this.next=0;let Z=new E8;Z.setAttribute("position",new T8(this.pos,3).setUsage(jZ)),Z.setAttribute("color",new T8(this.col,3).setUsage(jZ)),this.points=new V7(Z,new wJ({size:0.42,map:n6(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:s8,sizeAttenuation:!0})),this.points.frustumCulled=!1}emit(J,Z,Q,$,{drag:W=0,grav:Y=0}={}){let X=this.next;this.next=(this.next+1)%this.max,this.pos.set([J.x,J.y,J.z],X*3),this.vel.set([Z.x,Z.y,Z.z],X*3),this.base.set([Q.r,Q.g,Q.b],X*3),this.life[X]=$,this.maxLife[X]=$,this.drag[X]=W,this.grav[X]=Y}update(J,Z){for(let Q=0;Q<this.max;Q++){if(this.life[Q]<=0){if(this.col[Q*3]!==0)this.col[Q*3]=this.col[Q*3+1]=this.col[Q*3+2]=0;continue}this.life[Q]-=J;let $=Q*3,W=Math.exp(-this.drag[Q]*J);this.vel[$]*=W,this.vel[$+1]=this.vel[$+1]*W-this.grav[Q]*J,this.vel[$+2]*=W,this.pos[$]+=this.vel[$]*J,this.pos[$+1]+=this.vel[$+1]*J,this.pos[$+2]+=this.vel[$+2]*J;let Y=Math.max(0,this.life[Q]/this.maxLife[Q]),X=Y<0.35?Math.sin(Z*40+Q)>0?1:0.2:1,K=Y*Y*X;this.col[$]=this.base[$]*K,this.col[$+1]=this.base[$+1]*K,this.col[$+2]=this.base[$+2]*K}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0}}var uJ=[[2,0.35,0.35],[2,1.5,0.4],[0.4,1.9,0.8],[0.5,1,2.2],[1.8,0.6,1.9],[1.8,1.8,1.8]];function aW(J,Z){let Q=new oW(16000);J.add(Q.points);let $=[],W=new x5("#ffffff",0,140,1.6);W.userData.t=9,J.add(W);let Y=new I,X=new K0;function K(_,P=0){$.push({p:_.clone(),v:new I((Math.random()-0.5)*4,24+Math.random()*8,(Math.random()-0.5)*4),fuse:1.3+Math.random()*0.6,delay:P,col:uJ[Math.floor(Math.random()*uJ.length)],col2:uJ[Math.floor(Math.random()*uJ.length)],type:Math.floor(Math.random()*4),launched:!1})}function H(_){let[v,M,z]=_.col;W.color.setRGB(v,M,z).multiplyScalar(0.3),W.position.copy(_.p),W.userData.t=0;for(let w=0;w<260;w++){let h;if(_.type===1){let n=w/260*A6;h=Y.set(Math.cos(n),Math.sin(n)*0.3+(Math.random()-0.5)*0.08,Math.sin(n)).normalize()}else if(_.type===2){let n=w/260*A6,t=16*Math.sin(n)**3,U0=13*Math.cos(n)-5*Math.cos(2*n)-2*Math.cos(3*n)-Math.cos(4*n);h=Y.set(t/17,U0/17,(Math.random()-0.5)*0.1)}else{let n=Math.random()*2-1,t=Math.random()*A6,U0=Math.sqrt(1-n*n);h=Y.set(U0*Math.cos(t),n,U0*Math.sin(t))}let b=_.type===2?11:12+Math.random()*3,c=w%3===0?_.col2:_.col;Q.emit(_.p,h.clone().multiplyScalar(b),X.setRGB(c[0],c[1],c[2]),1.8+Math.random()*0.9,{drag:1.6,grav:3.2})}if(_.type===3)for(let w=0;w<140;w++){let h=Math.random()*2-1,b=Math.random()*A6,c=Math.sqrt(1-h*h);Q.emit(_.p,Y.set(c*Math.cos(b),h,c*Math.sin(b)).multiplyScalar(6),X.setRGB(1.8,1.3,0.5),3.2,{drag:1,grav:2.2})}Z?.boom(_.p)}let U=new N8(0.42,0.3,0.85,14,1,!0),q=new I0({color:"#ffb35c",emissive:"#ff8a2a",emissiveIntensity:3.2,side:S8,roughness:0.6}),G=new K8({color:new K0(6,4,1.5)}),V=[];function D(_,P){let v=new S0;v.add(new s(U,q));let M=new s(new d0(0.1,8,6),G);if(M.position.y=-0.38,v.add(M),v.position.copy(_),J.add(v),V.push({g:v,rising:P,seed:Math.random()*100,drift:new I((Math.random()-0.5)*0.6,0,(Math.random()-0.5)*0.6),target:38+Math.random()*34}),V.length>80){let z=V.shift();J.remove(z.g)}}let O=new S0;{let _=new I0({color:"#c41e2e",roughness:0.35,metalness:0.25}),P=new I0({color:"#e8b64a",metalness:1,roughness:0.25}),v=new s(new B8(2.4,1,1.5),_);v.position.y=0.9,O.add(v);let M=new s(new B8(0.4,1,1.5),_);M.position.set(-1.1,1.6,0),O.add(M);let z=new s(new N8(0.5,0.5,1.5,16,1,!1,0,Math.PI),_);z.rotation.x=Math.PI/2,z.position.set(1.2,0.9,0),O.add(z);for(let X0 of[0.6,-0.6]){let _0=new s(new H8(1.5,0.06,6,30,Math.PI*0.7),P);_0.rotation.z=Math.PI*1.15,_0.position.set(0.2,1.2,X0),O.add(_0)}let w=new S0,h=new s(new d0(0.6,16,12),_);h.scale.set(1,1.15,1),w.add(h);let b=new s(new d0(0.32,16,12),new I0({color:"#f1c19a"}));b.position.y=0.85,w.add(b);let c=new s(new d0(0.32,16,12),new I0({color:"#f7f7f2",roughness:1}));c.scale.set(1,1.2,0.8),c.position.set(0.12,0.62,0),w.add(c);let n=new s(new R8(0.3,0.6,16),_);n.position.y=1.25,n.rotation.z=0.4,w.add(n);let t=new s(new d0(0.1,8,6),c.material);t.position.set(-0.22,1.5,0),w.add(t),w.position.set(-0.4,1.9,0),O.add(w);let U0=new s(new d0(0.6,14,10),new I0({color:"#7a5a3a",roughness:1}));U0.position.set(-0.9,1.9,0.2),O.add(U0),[[8.4,0],[5.9,0.75],[5.9,-0.75],[3.4,0.75],[3.4,-0.75]].forEach(([X0,_0],l0)=>{let s0=C7(l0===0);s0.scale.setScalar(0.9),s0.position.set(X0,0.2,_0),s0.userData.phase=l0,O.add(s0)}),O.visible=!1,O.scale.setScalar(1.3),J.add(O)}let R=-1,N=26,F=[],C=[],E=new B8(0.6,0.4,0.04),B=new I0({color:"#fff6e4",emissive:"#ffe2a8",emissiveIntensity:0.6});function T(_,P){let v=new s(E,B),M=new s(new q5(0.07,12),new K8({color:new K0(2.5,0.2,0.2)}));M.position.z=0.025,v.add(M),v.position.copy(_),J.add(v),C.push({m:v,from:_.clone(),to:P.clone(),t:0})}return{fireworksShow(_){for(let v=0;v<9;v++){let M=_.clone().add(new I((Math.random()-0.5)*30,0,(Math.random()-0.5)*30));K(M,v*0.55+Math.random()*0.3)}},launchLantern(_){D(_.clone().add(new I(0,2.2,0)),!0)},restoreLanterns(_){for(let P=0;P<_;P++){let v=Math.random()*A6,M=10+Math.random()*45;D(new I(Math.cos(v)*M,36+Math.random()*34,Math.sin(v)*M),!1)}},callSleigh(){if(R>=0)return!1;return R=0,O.visible=!0,Z?.sleighBells(N),!0},sendLetter:T,portal(_){let P=new s(new M6(0.9,1.15,48).rotateX(-Math.PI/2),new K8({color:new K0(1.6,0.9,3.2),transparent:!0,depthWrite:!1,side:S8,blending:s8}));P.position.copy(_).setY(_.y+0.06),J.add(P),F.push({ring:P,t:0,pos:_.clone()});for(let v=0;v<120;v++){let M=v/120*A6*3,z=1.1,w=_.clone().add(new I(Math.cos(M)*1.1,0.1+v/120*0.4,Math.sin(M)*1.1)),h=new I(-Math.sin(M)*2.5,3+Math.random()*3,Math.cos(M)*2.5),b=v%3?X.setRGB(1.2,0.7,2.8):X.setRGB(0.6,2,2.8);Q.emit(w,h,b,1+Math.random()*0.6,{drag:1.5,grav:-0.5})}},burst(_,P,v,M,z=2,w=0,h=1){for(let b=0;b<h;b++){let c=h>1?Y.copy(P).add(new I((Math.random()-0.5)*6,(Math.random()-0.5)*6,(Math.random()-0.5)*6)):P;Q.emit(_,c,v,M,{drag:z,grav:w})}},sparkle(_,P,v=40){for(let M=0;M<v;M++){let z=Math.random()*2-1,w=Math.random()*A6,h=Math.sqrt(1-z*z),b=2.5+Math.random()*3.5;Q.emit(_,Y.set(h*Math.cos(w)*b,Math.abs(z)*b+1.5,h*Math.sin(w)*b),P,0.7+Math.random()*0.5,{drag:2.2,grav:5})}},update(_,P){for(let v=$.length-1;v>=0;v--){let M=$[v];if(M.delay>0){M.delay-=_;continue}if(!M.launched)M.launched=!0,Z?.whoosh();if(M.v.y-=9*_,M.p.addScaledVector(M.v,_),M.fuse-=_,Q.emit(M.p,Y.set((Math.random()-0.5)*1.5,-2,(Math.random()-0.5)*1.5),X.setRGB(2.5,1.6,0.7),0.6,{drag:2}),M.fuse<=0)H(M),$.splice(v,1)}W.userData.t+=_,W.intensity=Math.max(0,1-W.userData.t/0.9)*700;for(let v of V){let M=v.g.position.y;if(v.rising&&M<v.target)v.g.position.y+=_*(1+Math.min(1.5,(M-2)*0.05));else v.rising=!1,v.g.position.y+=Math.sin(P*0.3+v.seed)*0.004;v.g.position.x+=(v.drift.x+Math.sin(P*0.4+v.seed)*0.25)*_,v.g.position.z+=(v.drift.z+Math.cos(P*0.35+v.seed)*0.25)*_,v.g.rotation.y+=_*0.2,v.g.children[1].scale.setScalar(0.85+Math.sin(P*12+v.seed)*0.15)}if(R>=0){R+=_;let v=R/N,M=v*A6*1.25-Math.PI/2,z=46-v*10,w=16+Math.sin(v*Math.PI)*14+v*30,h=new I(Math.cos(M)*z,w,Math.sin(M)*z),b=new I(Math.cos(M+0.05)*z,w+0.2,Math.sin(M+0.05)*z);O.position.copy(h),O.lookAt(b),O.rotateY(-Math.PI/2),O.rotation.z+=Math.sin(P*2)*0.03;for(let n of O.children)if(n.userData.phase!==void 0)n.position.y=0.2+Math.sin(P*6+n.userData.phase)*0.25;let c=h.clone().addScaledVector(b.sub(h).normalize(),-2);for(let n=0;n<10;n++)Q.emit(c,Y.set((Math.random()-0.5)*1.5,(Math.random()-0.5)*1.5-1,(Math.random()-0.5)*1.5),X.setRGB(3,2.3,0.9),2.4,{drag:0.6,grav:0.4});if(v>=1)R=-1,O.visible=!1}for(let v=C.length-1;v>=0;v--){let M=C[v];M.t+=_/4;let z=Math.min(1,M.t),w=z*z*(3-2*z);if(M.m.position.lerpVectors(M.from,M.to,w),M.m.position.y+=Math.sin(z*Math.PI)*8,M.m.rotation.set(Math.sin(P*3)*0.3,P*2,Math.cos(P*2)*0.2),Math.random()<0.6)Q.emit(M.m.position,Y.set(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5),X.setRGB(2.4,2.2,1.5),1.2,{drag:1});if(z>=1)J.remove(M.m),C.splice(v,1)}for(let v=F.length-1;v>=0;v--){let M=F[v];if(M.t+=_,M.ring.scale.setScalar(1+Math.sin(Math.min(1,M.t/0.9)*Math.PI)*0.6),M.ring.rotation.y+=_*4,M.ring.material.opacity=Math.max(0,1-M.t/1.1),M.t>1.1)J.remove(M.ring),F.splice(v,1)}Q.update(_,P)}}}var oH={C:0,D:2,E:4,F:5,G:7,A:9,B:11},aH=(J)=>12*(Number(J.at(-1))+1)+oH[J[0]]+(J[1]==="#"?1:J[1]==="b"?-1:0),OQ=(J)=>440*Math.pow(2,(J-69)/12),rH={C:{v:[55,60,64],b:36},F:{v:[57,60,65],b:41},G:{v:[55,59,62],b:43},G7:{v:[53,59,62],b:43},D7:{v:[54,57,60],b:38},Am:{v:[57,60,64],b:45}};function rW(J){return J.trim().split(/\s+/).map((Z)=>{let[Q,$]=Z.split(":");return[Q==="R"?null:aH(Q),Number($)]})}var tW=[{bpm:132,bar:4,oct:12,melody:rW(`
      E4:1 E4:1 E4:2  E4:1 E4:1 E4:2  E4:1 G4:1 C4:1.5 D4:0.5  E4:4
      F4:1 F4:1 F4:1.5 F4:0.5  F4:1 E4:1 E4:1 E4:0.5 E4:0.5  E4:1 D4:1 D4:1 E4:1  D4:2 G4:2
      E4:1 E4:1 E4:2  E4:1 E4:1 E4:2  E4:1 G4:1 C4:1.5 D4:0.5  E4:4
      F4:1 F4:1 F4:1.5 F4:0.5  F4:1 E4:1 E4:1 E4:0.5 E4:0.5  G4:1 G4:1 F4:1 D4:1  C4:4`),chords:"C C C C F C D7 G C C C C F C G7 C".split(" "),jingle:!0},{bpm:84,bar:3,oct:12,melody:rW(`
      G4:1.5 A4:0.5 G4:1 E4:3  G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 B4:3  C5:2 C5:1 G4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1 E4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 F5:1.5 D5:0.5 B4:1  C5:3 E5:3
      C5:1 G4:1 E4:1 G4:1.5 F4:0.5 D4:1  C4:6`),chords:"C C C C G7 G7 C C F F C C F F C C G7 G7 C C C G7 C C".split(" "),jingle:!1}];function eW(){let J=null,Z,Q,$,W,Y,X=!0,K=!1,H=null,U={song:0,bar:0,time:0,events:null};function q(){if(J)return;let E=window.AudioContext||window.webkitAudioContext;if(!E)return;J=new E,Z=J.createDynamicsCompressor(),Z.threshold.value=-14,Z.ratio.value=4;let B=J.createGain();B.gain.value=0.85,Z.connect(B).connect(J.destination),W=J.createConvolver();let T=J.sampleRate*3,_=J.createBuffer(2,T,J.sampleRate);for(let M=0;M<2;M++){let z=_.getChannelData(M);for(let w=0;w<T;w++)z[w]=(Math.random()*2-1)*Math.pow(1-w/T,3.2)}W.buffer=_;let P=J.createGain();P.gain.value=0.32,W.connect(P).connect(Z),Q=J.createGain(),Q.gain.value=X?0.42:0,Q.connect(Z),Q.connect(W),$=J.createGain(),$.gain.value=0.7,$.connect(Z),$.connect(W),Y=J.createBuffer(1,J.sampleRate*2,J.sampleRate);let v=Y.getChannelData(0);for(let M=0;M<v.length;M++)v[M]=Math.random()*2-1}function G(E,B,T=0.25,_=1.8,P=Q){let v=OQ(B),M=J.createOscillator();M.frequency.value=v;let z=J.createOscillator();z.frequency.value=v*3.5;let w=J.createGain();w.gain.setValueAtTime(v*2.2,E),w.gain.exponentialRampToValueAtTime(v*0.05,E+_*0.7),z.connect(w).connect(M.frequency);let h=J.createGain();h.gain.setValueAtTime(0,E),h.gain.linearRampToValueAtTime(T,E+0.004),h.gain.exponentialRampToValueAtTime(0.0005,E+_),M.connect(h).connect(P);let b=J.createOscillator();b.frequency.value=v*2;let c=J.createGain();c.gain.setValueAtTime(T*0.25,E),c.gain.exponentialRampToValueAtTime(0.0005,E+_*0.4),b.connect(c).connect(P);for(let n of[M,z,b])n.start(E),n.stop(E+_+0.05)}function V(E,B,T){let _=J.createBiquadFilter();_.type="lowpass",_.frequency.value=1100,_.Q.value=0.4;let P=J.createGain();P.gain.setValueAtTime(0,E),P.gain.linearRampToValueAtTime(0.05,E+0.35),P.gain.setValueAtTime(0.05,E+T-0.2),P.gain.linearRampToValueAtTime(0,E+T+0.25),_.connect(P).connect(Q);for(let v of B)for(let M of[-7,7]){let z=J.createOscillator();z.type="sawtooth",z.frequency.value=OQ(v),z.detune.value=M,z.connect(_),z.start(E),z.stop(E+T+0.3)}}function D(E,B,T){let _=J.createOscillator();_.type="triangle",_.frequency.value=OQ(B);let P=J.createGain();P.gain.setValueAtTime(0,E),P.gain.linearRampToValueAtTime(0.22,E+0.01),P.gain.exponentialRampToValueAtTime(0.01,E+T),_.connect(P).connect(Q),_.start(E),_.stop(E+T+0.05)}function O(E,B,{type:T="highpass",freq:_=6000,q:P=0.7,vel:v=0.08,dest:M=Q,sweep:z}={}){let w=J.createBufferSource();w.buffer=Y;let h=J.createBiquadFilter();if(h.type=T,h.frequency.setValueAtTime(_,E),z)h.frequency.exponentialRampToValueAtTime(z,E+B);h.Q.value=P;let b=J.createGain();b.gain.setValueAtTime(v,E),b.gain.exponentialRampToValueAtTime(0.0005,E+B),w.connect(h).connect(b).connect(M),w.start(E,Math.random()*1.5),w.stop(E+B+0.02)}function R(E){let B=[],T=0;for(let[_,P]of E.melody){let v=Math.floor(T/E.bar+0.000001);(B[v]||=[]).push({m:_,at:T-v*E.bar,d:P}),T+=P}return B}function N(){let E=tW[U.song];if(!U.events)U.events=R(E);let B=60/E.bpm,T=U.time,_=rH[E.chords[U.bar]],P=E.bar*B;if(V(T,_.v,P),E.bar===4)D(T,_.b,B*1.8),D(T+B*2,_.b+7,B*1.8);else D(T,_.b,P*0.9);for(let v of U.events[U.bar]||[]){if(v.m===null)continue;G(T+v.at*B,v.m+E.oct,0.2,Math.max(1.2,v.d*B*2))}if(E.jingle)for(let v=0;v<E.bar;v++)O(T+(v+0.5)*B,0.12,{vel:0.05});if(U.time+=P,U.bar++,U.bar>=E.chords.length)U.song=(U.song+1)%tW.length,U.bar=0,U.events=null,U.time+=B*2}function F(){if(!J)return;while(U.time<J.currentTime+0.6)N()}function C(){if(!J||H)return;U.time=J.currentTime+0.2,H=setInterval(F,120),F()}return{init(){if(q(),J?.state==="suspended")J.resume();C()},get musicOn(){return X},toggleMusic(){if(X=!X,J)Q.gain.setTargetAtTime(X&&!K?0.42:0,J.currentTime,0.3);return X},duck(E){if(K=E,J)Q.gain.setTargetAtTime(X&&!E?0.42:X?0.04:0,J.currentTime,0.5)},rumble(E=4){if(!J)return;let B=J.currentTime;O(B,E,{type:"lowpass",freq:160,sweep:60,q:1.2,vel:0.7,dest:$});let T=J.createOscillator();T.frequency.setValueAtTime(42,B),T.frequency.linearRampToValueAtTime(30,B+E);let _=J.createGain();_.gain.setValueAtTime(0.0001,B),_.gain.exponentialRampToValueAtTime(0.35,B+E*0.3),_.gain.exponentialRampToValueAtTime(0.001,B+E),T.connect(_).connect($),T.start(B),T.stop(B+E+0.05)},roar(){if(!J)return;let E=J.currentTime,B=J.createOscillator();B.type="sawtooth",B.frequency.setValueAtTime(95,E),B.frequency.exponentialRampToValueAtTime(48,E+1.5);let T=J.createBiquadFilter();T.type="lowpass",T.frequency.setValueAtTime(900,E),T.frequency.exponentialRampToValueAtTime(250,E+1.5);let _=J.createGain();_.gain.setValueAtTime(0.0001,E),_.gain.exponentialRampToValueAtTime(0.28,E+0.15),_.gain.exponentialRampToValueAtTime(0.001,E+1.6),B.connect(T).connect(_).connect($),B.start(E),B.stop(E+1.7),O(E,1.3,{type:"bandpass",freq:400,sweep:150,q:0.8,vel:0.25,dest:$})},chime(){if(!J)return;let E=J.currentTime;[84,88,91,96].forEach((B,T)=>G(E+T*0.07,B,0.18,1.4,$))},magic(){if(!J)return;let E=J.currentTime;[79,83,86,91,95,98].forEach((B,T)=>G(E+T*0.09,B,0.12,1.6,$)),O(E,1.2,{type:"bandpass",freq:3000,sweep:9000,vel:0.05,dest:$})},whoosh(){if(!J)return;O(J.currentTime,1.1,{type:"bandpass",freq:500,sweep:3500,q:1.2,vel:0.12,dest:$})},boom(){if(!J)return;let E=J.currentTime;O(E,1.6,{type:"lowpass",freq:500,sweep:80,q:0.8,vel:0.5,dest:$});let B=J.createOscillator();B.frequency.setValueAtTime(110,E),B.frequency.exponentialRampToValueAtTime(35,E+0.5);let T=J.createGain();T.gain.setValueAtTime(0.4,E),T.gain.exponentialRampToValueAtTime(0.001,E+0.6),B.connect(T).connect($),B.start(E),B.stop(E+0.65);for(let _=0;_<14;_++)O(E+0.35+Math.random()*1.1,0.03,{freq:4000,vel:0.08,dest:$})},sleighBells(E){if(!J)return;let B=J.currentTime;for(let T=0;T<E*4;T++){let _=B+T*0.25+Math.random()*0.04,P=Math.sin(T/(E*4)*Math.PI);if(O(_,0.14,{freq:6500,vel:0.09*P,dest:$}),T%2===0)G(_,96+(T%4?4:0),0.05*P,0.4,$)}},step(){if(!J)return;O(J.currentTime,0.09,{type:"bandpass",freq:1400+Math.random()*900,q:0.9,vel:0.06,dest:$})},blip(E){if(!J)return;let B=J.currentTime;if(E==="good")G(B,88,0.12,0.6,$);else if(E==="great")[88,92,95,100].forEach((T,_)=>G(B+_*0.06,T,0.12,0.9,$));else if(E==="tick")G(B,81,0.1,0.4,$);else if(E==="miss")O(B,0.18,{type:"lowpass",freq:900,vel:0.12,dest:$});else{let T=J.createOscillator();T.type="square",T.frequency.setValueAtTime(180,B),T.frequency.exponentialRampToValueAtTime(70,B+0.25);let _=J.createGain();_.gain.setValueAtTime(0.08,B),_.gain.exponentialRampToValueAtTime(0.001,B+0.3),T.connect(_).connect($),T.start(B),T.stop(B+0.32)}},fireCast(){if(!J)return;let E=J.currentTime;O(E,0.7,{type:"bandpass",freq:300,sweep:1800,q:0.8,vel:0.3,dest:$}),O(E,0.9,{type:"lowpass",freq:400,sweep:120,vel:0.25,dest:$})},thunder(){if(!J)return;let E=J.currentTime;O(E,0.25,{type:"highpass",freq:2500,vel:0.5,dest:$}),O(E+0.05,2.6,{type:"lowpass",freq:700,sweep:60,q:0.7,vel:0.8,dest:$});for(let B=0;B<6;B++)O(E+0.1+Math.random()*0.4,0.06,{freq:3000,vel:0.2,dest:$})},jump(){if(!J)return;G(J.currentTime,91,0.06,0.4,$)}}}var U5=(J)=>document.getElementById(J);function N0(J,Z={},...Q){let $=document.createElement(J);for(let[W,Y]of Object.entries(Z))if(W==="class")$.className=Y;else if(W==="text")$.textContent=Y;else if(W.startsWith("on"))$.addEventListener(W.slice(2),Y);else if(W==="style")$.style.cssText=Y;else $.setAttribute(W,Y);for(let W of Q)if(W!=null)$.append(W);return $}var tH=null;function K5(...J){let Z=U5("modalBody");Z.replaceChildren(...J),U5("modal").hidden=!1,document.exitPointerLock?.();let Q=Z.querySelector("input, textarea");if(Q&&matchMedia("(pointer: fine)").matches)setTimeout(()=>Q.focus(),50)}function u8(){U5("modal").hidden=!0,tH?.()}function I6(){return!U5("modal").hidden}U5("modalClose").addEventListener("click",u8);U5("modal").addEventListener("pointerdown",(J)=>{if(J.target.id==="modal")u8()});var J4;function m8(J,Z=2600){let Q=U5("toast");Q.textContent=J,Q.hidden=!1,clearTimeout(J4),J4=setTimeout(()=>Q.hidden=!0,Z)}var A7=[{id:"night",name:"눈 내리는 밤",css:"design-night"},{id:"red",name:"산타 레드",css:"design-red"},{id:"forest",name:"눈 덮인 숲",css:"design-forest"}],mJ={to:20,from:20,msg:300};function eH(J){let Z=new TextEncoder().encode(JSON.stringify(J)),Q="";return Z.forEach(($)=>Q+=String.fromCharCode($)),btoa(Q).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function RQ(J){try{let Z=J.replace(/-/g,"+").replace(/_/g,"/"),Q=atob(Z+"=".repeat((4-Z.length%4)%4)),$=Uint8Array.from(Q,(K)=>K.charCodeAt(0)),W=JSON.parse(new TextDecoder().decode($)),Y=(K,H)=>typeof K==="string"?K.slice(0,H):"",X={to:Y(W.to,mJ.to),from:Y(W.from,mJ.from),msg:Y(W.msg,mJ.msg),d:Y(W.d,10)};if(!A7.some((K)=>K.id===X.d))X.d="night";return X.msg?X:null}catch{return null}}function Z4(J){return`${location.href.split("#")[0]}#card=${eH(J)}`}function lJ(J,Z){let Q=U5("cardView"),$=U5("card3d");$.classList.remove("open");let W=A7.find((Y)=>Y.id===J.d)||A7[0];U5("ccFront").className=`cc-front ${W.css}`,U5("ciTo").textContent=J.to?`${J.to}에게`:"",U5("ciMsg").textContent=J.msg,U5("ciFrom").textContent=J.from?`— ${J.from}`:"",Q.hidden=!1,$.onclick=()=>$.classList.toggle("open"),setTimeout(()=>$.classList.add("open"),900),U5("cardEnter").onclick=()=>{Q.hidden=!0,Z?.()}}var cJ=mJ,P8={get(J,Z){try{let Q=localStorage.getItem("snowglow."+J);return Q==null?Z:JSON.parse(Q)}catch{return Z}},set(J,Z){try{localStorage.setItem("snowglow."+J,JSON.stringify(Z))}catch{}}};var s6=Math.PI*2,L5=(J)=>document.getElementById(J),k9={gifts:{title:"\uD83C\uDF81 선물 받기",rule:"하늘에서 떨어지는 선물 아래로 달려가 받으세요. 바닥의 동그라미가 떨어질 자리예요. 금 선물 +5, 선물 +1, 석탄 −3. 제한 시간 40초!"},boss:{title:"\uD83D\uDC79 트리 마왕",rule:"구슬을 깨우면 트리가 마왕으로 변해요! 클릭·탭·F 로 눈덩이를 던지고, 1·2·3 마법(얼음 창·별빛 폭발·눈꽃 방패)으로 싸우세요. 날아오는 불덩이와 바닥의 붉은 원(불씨 비)을 피하세요. 하트 5개, 제한 시간 2분."},duel:{title:"⚔️ 눈싸움 결투",rule:"요정과 1:1 눈싸움! 클릭·탭 또는 F 키로 눈덩이를 던지고, WASD로 옆으로 피하거나 Space로 점프해서 피하세요. 가로등 뒤에 숨을 수도 있어요. 하트 5개를 먼저 다 잃으면 져요. 제한 시간 90초."},snowball:{title:"☃️ 눈덩이 과녁",rule:"화면을 클릭(탭)한 곳으로 눈덩이가 날아가요. 과녁 가운데일수록 점수가 높아요 (3·2·1점). 눈덩이 20개, 제한 시간 45초!"}};function Q4({scene:J,camera:Z,world:Q,player:$,cam:W,effects:Y,audio:X,setFacing:K,npcs:H,fx:U}){let q=null,G=L5("mgHud");function V(){if(!q){G.hidden=!0;return}G.hidden=!1,L5("mgTitle").textContent=k9[q.kind].title;let A=(x)=>"❤".repeat(Math.max(0,x))+"♡".repeat(Math.max(0,5-x));if(q.kind==="boss"){let x=Math.ceil(q.bossHp/Q6*10);L5("mgScore").textContent=`나 ${A(q.hp)}  ·  마왕 ${"■".repeat(Math.max(0,x))}${"□".repeat(10-Math.max(0,x))}`,L5("mgTime").textContent=q.phase==="fight"?`${Math.ceil(q.fightTime)}초`:"",L5("mgCount").textContent=q.phase==="count"?q.phaseT<2?String(3-Math.floor(q.phaseT*1.5)):"싸워라!":q.phase==="rise"&&q.phaseT>2.5?"마왕이 깨어났다!":"",L5("mgCount").hidden=!L5("mgCount").textContent;return}L5("mgScore").textContent=q.kind==="duel"?`나 ${A(q.hp)}  vs  ${A(q.foeHp)} ${q.foe.name}`:`${q.score}점`;let j=q.kind==="snowball"?` · 눈덩이 ${q.balls}`:"";L5("mgTime").textContent=q.count>0?"":`${Math.ceil(q.time)}초${j}`,L5("mgCount").textContent=q.count>0?q.count>1?String(Math.floor(q.count)):"시작!":"",L5("mgCount").hidden=q.count<=0}L5("mgQuit").addEventListener("click",()=>N(!0));function D(A,j,x){if(Math.hypot(A,j)>29)return!0;return Q.colliders.some((f)=>Math.hypot(A-f.x,j-f.z)<f.r+x)}function O(A){if(A==="duel")return M();if(A==="boss")return j7();let j=P8.get(`best.${A}`,0),x=N0("button",{class:"btn-primary",type:"button",text:"시작하기"});x.addEventListener("click",()=>{u8(),R(A)}),K5(N0("h2",{text:k9[A].title}),N0("p",{class:"lead",text:k9[A].rule}),N0("p",{class:"lead",text:j?`\uD83C\uDFC6 내 최고 기록: ${j}점`:"\uD83C\uDFC6 아직 기록이 없어요"}),N0("div",{class:"row end"},x))}function R(A,j){if(q={kind:A,score:0,time:A==="gifts"?40:A==="duel"?90:45,count:3.99,items:[],spawn:0,balls:20},A==="gifts")y0();else if(A==="duel")z(j);else if(A==="boss")iJ();else g0();V()}function N(A=!1){if(!q)return;let j=q;if(F(j),q=null,V(),A)return;if(j.kind==="duel")return n(j);if(j.kind==="boss")return l(j);let x=`best.${j.kind}`,f=P8.get(x,0),g=j.score>f;if(g)P8.set(x,j.score);X.chime();let d=N0("button",{class:"btn-primary",type:"button",text:"다시 하기"});d.addEventListener("click",()=>{u8(),R(j.kind)});let i=N0("button",{class:"btn-ghost",type:"button",text:"닫기"});if(i.addEventListener("click",u8),K5(N0("h2",{text:g?"\uD83C\uDFC6 최고 기록 달성!":"게임 끝!"}),N0("p",{class:"mg-score",text:`${j.score}점`}),N0("p",{class:"lead",style:"text-align:center",text:g?`이전 최고 기록 ${f}점을 넘었어요!`:`최고 기록 ${Math.max(f,j.score)}점`}),N0("div",{class:"row end"},i,d)),g)Y.fireworksShow(new I($.pos.x,0,$.pos.z))}function F(A){for(let j of A.items)if(J.remove(j.mesh),j.marker)J.remove(j.marker);for(let j of A.targets||[])J.remove(j.g);for(let j of A.snowballs||[])J.remove(j.mesh);for(let j of A.shots||[])J.remove(j.mesh);for(let j of A.fireballs||[])J.remove(j.mesh);for(let j of A.markers||[])J.remove(j.mesh);if(A.kind==="boss")Q.setDemon(0),Q.panic=!1,W.lookUp=0,W.pitch=0.3,X.duck(!1);if(A.foe)A.foe.npc.dueling=!1,A.foe.npc.wait=1.5}let C={라온:{speed:3,cd:1.6,err:1.1,dodge:0.15,stars:1},열매:{speed:3.4,cd:1.5,err:1,dodge:0.25,stars:1},마중배:{speed:3.6,cd:1.35,err:0.85,dodge:0.3,stars:2},시쟁이:{speed:3.8,cd:1.25,err:0.8,dodge:0.35,stars:2},봉구리:{speed:4.4,cd:1.15,err:0.65,dodge:0.45,stars:3},라비나:{speed:4.6,cd:0.95,err:0.45,dodge:0.55,stars:3}},E={speed:3.5,cd:1.3,err:0.8,dodge:0.3,stars:2},B=new I(0,0,-11.5),T=6.3,_=9.8,P=new d0(0.17,14,10),v=new I0({color:"#f4f8ff",roughness:0.9,emissive:"#bcd6ff",emissiveIntensity:0.25});function M(){let A=N0("div",{class:"duel-list"});H.forEach((j,x)=>{let f=C[j.name]||E,g=P8.get(`duelWins.${j.name}`,0),d=N0("button",{type:"button",class:"duel-foe"},N0("b",{text:j.name}),N0("span",{class:"stars",text:"★".repeat(f.stars)+"☆".repeat(3-f.stars)}),N0("small",{text:g?`${g}승`:""}));d.addEventListener("click",()=>{u8(),R("duel",x)}),A.append(d)}),K5(N0("h2",{text:k9.duel.title}),N0("p",{class:"lead",text:k9.duel.rule}),N0("p",{class:"lead",style:"margin-bottom:8px",text:"누구와 겨룰까요?"}),A)}function z(A){let j=H[A];j.dueling=!0,q.foe={npc:j,name:j.name,elf:j.elf,stat:C[j.name]||E,vel:new I,strafe:1,strafeT:1},q.hp=5,q.foeHp=5,q.cd=0,q.foeCd=1.5,q.shots=[],$.pos.set(B.x-4,0,B.z),j.elf.position.set(B.x+4,0,B.z),W.pitch=0.22,W.dist=7.5,q.update=c}function w(A,j,x){let f=Math.max(0.4,A.distanceTo(j)/14),g=j.clone().sub(A).divideScalar(f);g.y+=0.5*_*f;let d=new s(P,v);d.castShadow=!0,d.position.copy(A),J.add(d),q.shots.push({mesh:d,v:g,owner:x,dodgeChecked:!1}),X.whoosh()}function h(A,j=T){let x=A.x-B.x,f=A.z-B.z,g=Math.hypot(x,f);if(g>j)A.x=B.x+x/g*j,A.z=B.z+f/g*j;for(let d of Q.colliders){let i=A.x-d.x,V0=A.z-d.z,C0=d.r+0.4,p0=Math.hypot(i,V0);if(p0<C0&&p0>0.000001)A.x=d.x+i/p0*C0,A.z=d.z+V0/p0*C0}}function b(){if(!q||q.kind!=="duel"||q.count>0||q.cd>0)return;let A=q.foe.elf.position;w($.pos.clone().setY($.pos.y+1.6),new I(A.x,1.1,A.z),"me"),q.cd=0.55}function c(A){let j=q.foe,x=j.elf.position,f=j.stat,g=x.x-$.pos.x,d=x.z-$.pos.z,i=Math.atan2(-g,-d)-W.yaw;if(i=Math.atan2(Math.sin(i),Math.cos(i)),W.yaw+=i*(1-Math.exp(-A*5)),Math.hypot($.vel.x,$.vel.z)<0.5)K(Math.atan2(g,d));h($.pos),q.cd-=A;let V0=$.pos.clone().sub(x).setY(0),C0=V0.length();V0.normalize();let p0=new I(-V0.z,0,V0.x).multiplyScalar(j.strafe),A8=C0<5?-1:C0>9?1:0;if(j.strafeT-=A,j.strafeT<=0)j.strafe=Math.random()<0.5?-1:1,j.strafeT=0.6+Math.random()*1.4;let V8=p0.multiplyScalar(f.speed).addScaledVector(V0,A8*f.speed*0.6);if(j.vel.lerp(V8,1-Math.exp(-A*6)),x.addScaledVector(j.vel,A),h(x),j.elf.rotation.y=Math.atan2($.pos.x-x.x,$.pos.z-x.z),P6(j.elf,A,Math.min(1,j.vel.length()/5)),j.npc.wait=1,q.foeCd-=A,q.foeCd<=0){let h0=x.clone().setY(1.6),I8=Math.max(0.4,h0.distanceTo($.pos)/14),e0=$.pos.clone().addScaledVector($.vel,I8*0.7);e0.x+=(Math.random()-0.5)*2*f.err,e0.z+=(Math.random()-0.5)*2*f.err,e0.y=1.1,w(h0,e0,"foe"),q.foeCd=f.cd*(0.8+Math.random()*0.5)}for(let h0=q.shots.length-1;h0>=0;h0--){let I8=q.shots[h0];I8.v.y-=_*A,I8.mesh.position.addScaledVector(I8.v,A);let e0=I8.mesh.position,o8=I8.owner==="me"?x:$.pos,l5=e0.x-o8.x,a8=e0.z-o8.z;if(I8.owner==="me"&&!I8.dodgeChecked&&Math.hypot(l5,a8)<4){if(I8.dodgeChecked=!0,Math.random()<f.dodge)j.strafe*=-1,j.strafeT=0.8,j.vel.multiplyScalar(-1)}let c5=!1;if(Math.hypot(l5,a8)<0.55&&e0.y>o8.y+0.1&&e0.y<o8.y+2.1){if(I8.owner==="me")q.foeHp--;else if(!t6(e0)){J.remove(I8.mesh),q.shots.splice(h0,1);continue}Y.sparkle(e0,I8.owner==="me"?new K0(2.4,1.8,0.6):new K0(2.2,0.5,0.5),40),X.blip(I8.owner==="me"?"great":"bad");let C8=I8.v.clone().setY(0).normalize().multiplyScalar(0.6);o8.add(C8),c5=!0}else if(e0.y<0.05)Y.sparkle(e0.setY(0.1),new K0(0.9,0.95,1.1),12),c5=!0;if(c5)J.remove(I8.mesh),q.shots.splice(h0,1)}if(q.hp<=0||q.foeHp<=0)q.time=0}function n(A){let j=A.foeHp<A.hp,x=A.foeHp===A.hp,f=A.foe.name;if(j)P8.set(`duelWins.${f}`,P8.get(`duelWins.${f}`,0)+1);X.chime();let g=H.indexOf(A.foe.npc),d=N0("button",{class:"btn-primary",type:"button",text:"다시 겨루기"});d.addEventListener("click",()=>{u8(),R("duel",g)});let i=N0("button",{class:"btn-ghost",type:"button",text:"다른 상대"});if(i.addEventListener("click",M),K5(N0("h2",{text:j?`\uD83C\uDFC6 ${f}에게 이겼어요!`:x?"\uD83E\uDD1D 무승부!":`\uD83D\uDE35 ${f}에게 졌어요`}),N0("p",{class:"mg-score",text:`${A.hp} : ${A.foeHp}`}),N0("p",{class:"lead",style:"text-align:center",text:`${f} 상대 ${P8.get(`duelWins.${f}`,0)}승`}),N0("div",{class:"row end"},i,d)),j)Y.fireworksShow(new I($.pos.x,0,$.pos.z))}let t=["#c8102e","#2d7d46","#2559c9","#9b2fae","#f2f2f2"],U0=new B8(0.7,0.6,0.7),o=new B8(0.72,0.62,0.14),X0=new I0({color:"#ffd36b",metalness:0.5,roughness:0.35}),_0=t.map((A)=>new I0({color:A,roughness:0.5})),l0=new I0({color:"#ffd36b",emissive:"#ffb21e",emissiveIntensity:1.6,metalness:0.8,roughness:0.25}),s0=new I0({color:"#1c1c22",roughness:0.9}),Y0=new SJ(0.4,0),R0=new M6(0.75,1,32).rotateX(-Math.PI/2);function m0(A){let j;if(A==="coal")j=new s(Y0,s0);else{j=new S0,j.add(new s(U0,A==="gold"?l0:_0[Math.floor(Math.random()*_0.length)]));let g=new s(o,A==="gold"?_0[0]:X0),d=g.clone();d.rotation.y=Math.PI/2,j.add(g,d)}j.traverse((g)=>g.castShadow=!0);let f=new s(R0,new K8({color:A==="coal"?"#ff4a4a":A==="gold"?"#ffd36b":"#ffffff",transparent:!0,opacity:0.2,depthWrite:!1}));return{mesh:j,marker:f}}function y0(){q.update=n0}function P0(){let A,j,x=0;do{let C0=Math.random()*s6,p0=1.5+Math.random()*5.5;A=$.pos.x+Math.cos(C0)*p0,j=$.pos.z+Math.sin(C0)*p0}while(D(A,j,0.9)&&++x<12);if(x>=12)return;let f=Math.random(),g=f<0.1?"gold":f<0.32?"coal":"gift",{mesh:d,marker:i}=m0(g),V0=13;d.position.set(A,V0,j),i.position.set(A,0.05,j),J.add(d,i),q.items.push({type:g,mesh:d,marker:i,x:A,z:j,y:V0,vy:-(4.2+Math.random()*1.2+(40-q.time)*0.06),spin:(Math.random()-0.5)*4})}function n0(A){if(q.spawn-=A,q.spawn<=0)P0(),q.spawn=0.95-(40-q.time)*0.012;for(let j=q.items.length-1;j>=0;j--){let x=q.items[j];x.y+=x.vy*A,x.mesh.position.y=x.y,x.mesh.rotation.y+=x.spin*A,x.marker.material.opacity=0.2+0.7*(1-x.y/13);let f=Math.hypot($.pos.x-x.x,$.pos.z-x.z),g=!1;if(x.y<2.3&&x.y>0.3&&f<1.25){let d=x.type==="gold"?5:x.type==="coal"?-3:1;q.score=Math.max(0,q.score+d);let i=x.type==="coal"?new K0(0.6,0.6,0.6):x.type==="gold"?new K0(2.4,1.8,0.6):new K0(1.8,1.8,2);Y.sparkle(x.mesh.position,i,x.type==="gold"?80:36),X.blip(d>0?d>1?"great":"good":"bad"),g=!0}else if(x.y<=0.3)Y.sparkle(new I(x.x,0.3,x.z),new K0(0.9,0.95,1.1),14),g=!0;if(g)J.remove(x.mesh,x.marker),q.items.splice(j,1)}}let J8=H5(256,256,(A)=>{["#c8102e","#f6efe2","#c8102e","#f6efe2","#ffd36b"].forEach((x,f)=>{A.fillStyle=x,A.beginPath(),A.arc(128,128,126-f*25,0,s6),A.fill()})}),i0=new I0({map:J8,roughness:0.6}),D0=new I0({color:"#5a361f",roughness:0.8}),L0=new I0({color:"#f4f8ff",roughness:0.9}),y=new d0(0.16,14,10),x0=0.8,M0=new YQ;function g0(){let A=Q.hotspots.find((x)=>x.id==="snowball").pos,j=A.clone().setY(0).normalize();q.station=A.clone().addScaledVector(j,1.6),q.out=j,q.side=new I(-j.z,0,j.x),$.pos.copy(q.station),W.yaw=Math.atan2(-j.x,-j.z),W.pitch=0.18,W.dist=6,K(Math.atan2(j.x,j.z)),q.targets=[],q.snowballs=[];for(let x=0;x<5;x++)q.targets.push(Q0(x));q.update=W0}function O0(A){let j,x=0;do j=q.station.clone().addScaledVector(q.out,6+Math.random()*9).addScaledVector(q.side,(Math.random()-0.5)*12);while(D(j.x,j.z,1.2)&&++x<20);A.base.copy(j),A.height=1.2+Math.random()*1.4,A.moving=Math.random()<0.45,A.amp=1+Math.random()*2,A.speed=0.8+Math.random()*1.2,A.phase=Math.random()*s6,A.alive=!0,A.respawn=0,A.g.visible=!0,A.g.scale.setScalar(0.01)}function Q0(){let A=new S0,j=new s(new q5(x0,40),i0);j.position.z=0.06;let x=new s(new N8(x0+0.05,x0+0.05,0.1,40),D0);x.rotation.x=Math.PI/2;let f=new s(new N8(0.06,0.08,1,8),D0);f.name="post",A.add(j,x,f),A.traverse((d)=>d.castShadow=!0),J.add(A);let g={g:A,board:j,post:f,base:new I};return O0(g),g}function q0(A,j){let x=A.base.clone();if(A.moving)x.addScaledVector(q.side,Math.sin(j*A.speed+A.phase)*A.amp);return x.y=A.height,x}function W0(A,j){for(let x of q.targets){if(!x.alive){if(x.respawn-=A,x.respawn<=0)O0(x);continue}let f=q0(x,j);x.g.position.copy(f),x.g.lookAt(q.station.x,f.y,q.station.z);let g=x.post;g.scale.y=f.y,g.position.set(0,-f.y/2,0),x.g.scale.setScalar(Math.min(1,x.g.scale.x+A*4))}for(let x=q.snowballs.length-1;x>=0;x--){let f=q.snowballs[x];f.t+=A/f.dur;let g=Math.min(1,f.t);if(f.mesh.position.lerpVectors(f.from,f.to,g),f.mesh.position.y+=Math.sin(g*Math.PI)*f.arc,g>=1)J.remove(f.mesh),q.snowballs.splice(x,1),S(f,j)}if(q.balls<=0&&q.snowballs.length===0)q.time=0}function S(A,j){Y.sparkle(A.to,new K0(1.6,1.7,1.9),22);for(let x of q.targets){if(!x.alive)continue;let f=q0(x,j),g=q.station.clone().setY(f.y).sub(f).normalize(),d=A.to.clone().sub(f),i=Math.abs(d.dot(g)),V0=d.addScaledVector(g,-d.dot(g)).length();if(i<0.6&&V0<x0){let C0=V0<x0*0.25?3:V0<x0*0.6?2:1;q.score+=C0,x.alive=!1,x.respawn=1,x.g.visible=!1,Y.sparkle(f,C0===3?new K0(2.4,1.8,0.6):new K0(2.2,0.6,0.6),30+C0*20),X.blip(C0===3?"great":"good");return}}X.blip("miss")}function L(A,j){if(q.count>0||q.balls<=0)return;let x=new $0(A/innerWidth*2-1,-(j/innerHeight)*2+1);M0.setFromCamera(x,Z);let f=q.targets.filter((p0)=>p0.alive).map((p0)=>p0.board),g=M0.intersectObjects(f,!1)[0],d;if(g)d=g.point.clone();else{let p0=new h5(new I(0,1,0),0);if(d=M0.ray.intersectPlane(p0,new I),!d||d.distanceTo($.pos)>30)d=M0.ray.at(20,new I)}let i=$.pos.clone().add(new I(0,1.6,0)),V0=i.distanceTo(d),C0=new s(y,L0);C0.castShadow=!0,C0.position.copy(i),J.add(C0),q.snowballs.push({mesh:C0,from:i,to:d,t:0,dur:Math.max(0.25,V0/20),arc:Math.min(2.5,V0*0.12)}),q.balls--,K(Math.atan2(d.x-$.pos.x,d.z-$.pos.z)),X.whoosh()}let u=[{id:"ice",name:"얼음 창",icon:"❄️",cd:3},{id:"star",name:"별빛 폭발",icon:"⭐",cd:10},{id:"shield",name:"눈꽃 방패",icon:"\uD83D\uDEE1️",cd:12},{id:"fire",name:"화염구",icon:"\uD83D\uDD25",cd:6},{id:"bolt",name:"천둥 번개",icon:"⚡",cd:9},{id:"meteor",name:"별똥별 비",icon:"☄️",cd:15}],e=[0,0,0,0,0,0],Z0=[],J0=0,b0=new R8(0.14,1.1,8).rotateX(Math.PI/2),k0=new K8({color:new K0(1.2,2.6,4)}),A0=new s(new jJ(1.35,2),new K8({color:new K0(0.35,0.8,1.4),transparent:!0,opacity:0.28,wireframe:!1,depthWrite:!1,blending:s8})),a0=new s(A0.geometry,new K8({color:new K0(0.8,1.8,3),wireframe:!0,transparent:!0,opacity:0.5,depthWrite:!1}));A0.add(a0),A0.visible=!1,J.add(A0);let B0=new M6(0.85,1,48).rotateX(-Math.PI/2);function f0(){if(q?.kind==="duel"&&q.count<=0){let A=q.foe.elf.position;return{pos:new I(A.x,1.1,A.z),kind:"duel"}}if(q?.kind==="boss"&&q.phase==="fight")return{pos:new I(0,10,0),kind:"boss"};return null}function Y8(A){if(e[A]>0)return!1;let j=u[A];e[A]=j.cd;let x=f0(),f=$.pos.clone().setY($.pos.y+1.5);if(j.id==="ice"){let g;if(x)g=x.pos.clone().sub(f).normalize();else g=new I(Math.sin($.facing),0.05,Math.cos($.facing)).normalize();K(Math.atan2(g.x,g.z));let d=new s(b0,k0);d.position.copy(f),d.lookAt(f.clone().add(g)),J.add(d),Z0.push({mesh:d,v:g.multiplyScalar(30),life:1.6}),X.blip("great"),X.whoosh()}else if(j.id==="star"){let g=new s(B0,new K8({color:new K0(3,2.3,0.8),transparent:!0,depthWrite:!1,side:S8}));g.position.copy($.pos).setY($.pos.y+0.2),J.add(g),Z0.push({ring:g,t:0});for(let d=0;d<6;d++)Y.sparkle(f.clone().add(new I((Math.random()-0.5)*3,Math.random()*2,(Math.random()-0.5)*3)),new K0(3,2.4,0.9),40);if(X.magic(),x?.kind==="boss"&&Math.hypot($.pos.x,$.pos.z)<12)e6(5,f.clone().lerp(x.pos,0.6));if(x?.kind==="duel"&&x.pos.distanceTo(f)<7.5)q.foeHp--,q.foe.elf.position.add(x.pos.clone().sub(f).setY(0).normalize().multiplyScalar(2.5)),Y.sparkle(x.pos,new K0(3,2.4,0.9),80)}else if(j.id==="shield")J0=4,X.chime();else if(j.id==="fire")Q8(f,x);else if(j.id==="bolt")I5(x);else if(j.id==="meteor")R5(x);return!0}let c0=[],w0=new x5("#ffaa55",0,70,1.6);w0.userData.t=9,w0.userData.peak=0,J.add(w0);let t0=new d0(1,24,16),Z8=new d0(0.38,16,12),L8=new d0(0.7,16,12),p=(A,j,x)=>new K0(A,j,x),z0=[p(3.5,1.4,0.3),p(3.2,0.7,0.1),p(3.5,2.6,0.8),p(2.4,0.3,0.05)];function H0(A,j,x){w0.position.copy(A).setY(Math.max(A.y,1.5)),w0.color.set(j),w0.userData.t=0,w0.userData.peak=x}function G0(A,j,x=14){if(A?.kind==="boss")return new I($.pos.x,0,$.pos.z).normalize().multiplyScalar(Q.demon.radiusAt(10)+0.3).setY(10);if(A)return A.pos.clone();let f=new I(Math.sin($.facing),0,Math.cos($.facing));return j.clone().addScaledVector(f,x).setY(0)}function v0(A,j,x,f){if(q?.kind==="boss"&&q.phase==="fight"){let g=Math.min(Math.max(A.y,2),Q.demon.top);if(Math.hypot(A.x,A.z)-Q.demon.radiusAt(g)<j)e6(x,A)}else if(q?.kind==="duel"&&q.count<=0){let g=q.foe.elf.position;if(Math.hypot(A.x-g.x,A.z-g.z)<j&&A.y<g.y+2.5+j){q.foeHp=Math.max(0,q.foeHp-f);let i=new I(g.x-A.x,0,g.z-A.z);if(i.lengthSq()<0.0001)i.set(1,0,0);g.add(i.normalize().multiplyScalar(2.2)),X.blip("great")}}}function j0(A,j=1,x=z0){let f=A.clone();for(let i=0;i<220*j;i++){let V0=Math.random()*2-1,C0=Math.random()*s6,p0=Math.sqrt(1-V0*V0),A8=(6+Math.random()*12)*j;Y.burst(f,new I(p0*Math.cos(C0)*A8,Math.abs(V0)*A8*0.9+2,p0*Math.sin(C0)*A8),x[i%x.length],0.6+Math.random()*0.8,2.4,6)}for(let i=0;i<60*j;i++)Y.burst(f,new I((Math.random()-0.5)*3,6+Math.random()*10,(Math.random()-0.5)*3).multiplyScalar(j),x[2],1.2+Math.random(),1.2,-1);let g=new s(t0,new K8({color:x[0].clone().multiplyScalar(0.8),transparent:!0,depthWrite:!1,blending:s8}));g.position.copy(f),J.add(g),c0.push({type:"blast",mesh:g,t:0,dur:0.5,size:4.5*j});let d=new s(B0,new K8({color:x[2].clone(),transparent:!0,depthWrite:!1,side:S8,blending:s8}));d.position.copy(f).setY(Math.max(0.15,f.y-0.5)),J.add(d),c0.push({type:"ring",mesh:d,t:0,dur:0.7,size:14*j}),H0(f,x===z0?"#ff8a3a":"#b98cff",4000*j),U.shake(0.7*j),U.flash("rgba(255,170,80,1)",0.25*j),X.boom()}function Q8(A,j){let f=G0(j,A,18).clone().sub(A).normalize();K(Math.atan2(f.x,f.z));let g=new S0;g.add(new s(Z8,new K8({color:p(7,3.2,0.8)}))),g.add(new s(L8,new K8({color:p(2.4,0.6,0.1),transparent:!0,opacity:0.55,depthWrite:!1,blending:s8}))),g.position.copy(A).addScaledVector(f,0.8),J.add(g),c0.push({type:"fire",mesh:g,v:f.multiplyScalar(22),life:1.8}),X.fireCast(),U.shake(0.15)}function w8(A,j,x,f){let g=[A.clone(),j.clone()];for(let d=0;d<x;d++){let i=[];for(let V0=0;V0<g.length-1;V0++){let C0=g[V0].clone().lerp(g[V0+1],0.5),p0=g[V0].distanceTo(g[V0+1]);C0.add(new I((Math.random()-0.5)*p0*f,(Math.random()-0.5)*p0*f*0.3,(Math.random()-0.5)*p0*f)),i.push(g[V0],C0)}i.push(g[g.length-1]),g=i}return g}function f8(A,j,x,f=1){let g=[],d=new I(0,1,0);for(let V0=0;V0<A.length-1;V0++){let C0=A[V0],p0=A[V0+1],A8=C0.distanceTo(p0),V8=new N8(j,j,A8,4,1,!0),h0=new r5().setFromUnitVectors(d,p0.clone().sub(C0).normalize());V8.applyMatrix4(new D8().compose(C0.clone().lerp(p0,0.5),h0,new I(1,1,1))),g.push(V8)}let i=R7(g);return new s(i,new K8({color:x,transparent:f<1,opacity:f,depthWrite:!1,blending:s8}))}function F8(A,j){let x=new S0,f=w8(A,j,6,0.32);x.add(f8(f,0.08,p(2.6,3,4.2))),x.add(f8(f,0.3,p(0.35,0.5,1.5),0.45));for(let g=0;g<4;g++){let d=f[Math.floor(f.length*(0.15+Math.random()*0.5))],i=d.clone().add(new I((Math.random()-0.5)*12,-4-Math.random()*8,(Math.random()-0.5)*12)),V0=w8(d,i,4,0.4);x.add(f8(V0,0.045,p(1.8,2.2,3.6)))}return x}function I5(A){let j=$.pos.clone().setY($.pos.y+1.5),x=G0(A,j,12);if(!A)x.y=0;let f=x.clone().add(new I((Math.random()-0.5)*6,38,(Math.random()-0.5)*6)),g=F8(f,x);J.add(g),c0.push({type:"bolt",mesh:g,t:0,dur:0.55,from:f,to:x,flick:0}),Y.burst(j,new I(0,2,0),p(1.5,2.2,4),0.4,3,0,40);for(let i=0;i<260;i++){let V0=Math.random(),C0=Math.random()*s6,p0=4+Math.random()*14;Y.burst(x,new I(Math.cos(C0)*p0,V0*p0,Math.sin(C0)*p0),i%3?p(1.6,2.4,5):p(4,4.5,6),0.4+Math.random()*0.6,3,4)}let d=new s(B0,new K8({color:p(1.5,2.2,5),transparent:!0,depthWrite:!1,side:S8,blending:s8}));d.position.copy(x).setY(0.15),J.add(d),c0.push({type:"ring",mesh:d,t:0,dur:0.6,size:10}),H0(x,"#9fc8ff",3200),U.flash("rgba(200,220,255,1)",0.35),U.shake(1),X.thunder(),v0(x,3.5,7,2)}function R5(A){let j=$.pos.clone().setY($.pos.y+1.5),x=G0(A,j,12);if(x.y=0,A?.kind==="boss")x.copy(new I($.pos.x,0,$.pos.z).normalize().multiplyScalar(Q.demon.radiusAt(4)+1));for(let f=0;f<9;f++){let g=Math.random()*s6,d=Math.random()*5,i=x.clone().add(new I(Math.cos(g)*d,0,Math.sin(g)*d));if(A?.kind==="boss")i.y=2+Math.random()*10;let V0=i.clone().add(new I(-14+Math.random()*4,42,-10+Math.random()*4)),C0=new S0;C0.add(new s(Z8,new K8({color:p(5,3.5,7)}))),C0.add(new s(L8,new K8({color:p(1.6,0.6,2.6),transparent:!0,opacity:0.6,depthWrite:!1,blending:s8}))),C0.position.copy(V0),C0.visible=!1,J.add(C0),c0.push({type:"meteor",mesh:C0,from:V0,to:i,t:-f*0.24,dur:0.9})}X.magic(),U.flash("rgba(190,140,255,1)",0.2)}let v9=[p(2.6,1.2,3.6),p(3.5,2.6,0.9),p(1.6,0.8,3.2),p(3.6,3.2,3.6)];function m5(A){let j=w0.userData;j.t+=A,w0.intensity=j.peak*Math.max(0,1-j.t/0.6)**2;for(let x=c0.length-1;x>=0;x--){let f=c0[x],g=!1;if(f.type==="fire"){f.life-=A,f.mesh.position.addScaledVector(f.v,A),f.mesh.children[1].scale.setScalar(1+Math.sin(performance.now()/40)*0.15);let d=f.mesh.position;for(let p0=0;p0<10;p0++)Y.burst(d,f.v.clone().multiplyScalar(-0.15).add(new I((Math.random()-0.5)*3,Math.random()*2,(Math.random()-0.5)*3)),z0[p0%4],0.35+Math.random()*0.3,2,-2);let i=q?.kind==="boss"&&q.phase==="fight"&&y9(d),V0=q?.kind==="duel"&&q.count<=0?q.foe.elf.position:null,C0=V0&&Math.hypot(d.x-V0.x,d.z-V0.z)<0.9&&d.y<V0.y+2.4;if(i||C0||d.y<0.2||f.life<=0)j0(d.clone().setY(Math.max(d.y,0.4)),1),v0(d,4,6,1),g=!0}else if(f.type==="meteor"){if(f.t+=A,f.t<0)continue;f.mesh.visible=!0;let d=Math.min(1,f.t/f.dur);f.mesh.position.lerpVectors(f.from,f.to,d*d);let i=f.mesh.position;for(let V0=0;V0<6;V0++)Y.burst(i,new I((Math.random()-0.5)*2,4+Math.random()*3,(Math.random()-0.5)*2),v9[V0%4],0.5+Math.random()*0.4,1.5,0);if(d>=1)j0(i.clone().setY(Math.max(i.y,0.4)),0.55,v9),v0(i,3,2,1),g=!0}else if(f.type==="bolt"){if(f.t+=A,f.flick+=A,f.flick>0.09&&f.t<f.dur-0.1)f.flick=0,J.remove(f.mesh),f.mesh.traverse((d)=>d.geometry?.dispose()),f.mesh=F8(f.from,f.to),J.add(f.mesh),w0.userData.t=Math.min(w0.userData.t,0.1);if(f.mesh.visible=Math.random()<0.85,f.t>=f.dur)g=!0}else{f.t+=A;let d=Math.min(1,f.t/f.dur);if(f.mesh.scale.setScalar(0.4+(f.size-0.4)*(1-(1-d)**3)),f.mesh.material.opacity=(1-d)**1.5,d>=1)g=!0}if(g)J.remove(f.mesh),f.mesh.traverse((d)=>{d.geometry&&d.geometry!==t0&&d.geometry!==Z8&&d.geometry!==L8&&d.geometry!==B0&&d.geometry.dispose(),d.material?.dispose?.()}),c0.splice(x,1)}}function t6(A){if(J0>0)return Y.sparkle(A,new K0(0.8,1.8,3),30),X.blip("good"),!1;return q.hp--,!0}function S7(A){for(let j=0;j<e.length;j++)e[j]=Math.max(0,e[j]-A);if(m5(A),J0=Math.max(0,J0-A),A0.visible=J0>0,A0.visible)A0.position.copy($.pos).setY($.pos.y+1.1),A0.rotation.y+=A*1.5,A0.material.opacity=0.22+Math.sin(performance.now()/120)*0.05*(J0<1?3:1);for(let j=Z0.length-1;j>=0;j--){let x=Z0[j];if(x.ring){if(x.t+=A,x.ring.scale.setScalar(1+x.t*18),x.ring.material.opacity=Math.max(0,1-x.t/0.6),x.t>0.6)J.remove(x.ring),Z0.splice(j,1);continue}x.life-=A,x.mesh.position.addScaledVector(x.v,A),Y.sparkle(x.mesh.position,new K0(0.8,1.8,3),2);let f=x.mesh.position,g=!1;if(q?.kind==="boss"&&q.phase==="fight"&&y9(f))e6(2,f),g=!0;else if(q?.kind==="duel"&&q.count<=0){let d=q.foe.elf.position;if(Math.hypot(f.x-d.x,f.z-d.z)<0.7&&f.y>d.y&&f.y<d.y+2.2)q.foeHp--,Y.sparkle(f,new K0(0.8,1.8,3),60),X.blip("great"),g=!0}if(g||x.life<=0||f.y<0){if(!g)Y.sparkle(f,new K0(0.8,1.8,3),20);J.remove(x.mesh),Z0.splice(j,1)}}u.forEach((j,x)=>{let f=j9[x];if(!f)return;f.style.setProperty("--cd",e[x]>0?`${e[x]/j.cd*100}%`:"0%"),f.classList.toggle("ready",e[x]<=0)})}let j9=[...document.querySelectorAll("#magicBar button")];j9.forEach((A,j)=>A.addEventListener("pointerdown",(x)=>{x.preventDefault(),x.stopPropagation(),Y8(j)}));let Q6=30,x9=new d0(0.45,14,10),T6=new K8({color:new K0(4.5,1.3,0.2)}),v7=new M6(0.9,1.3,32).rotateX(-Math.PI/2);function j7(){let A=P8.get("bossWins",0),j=N0("button",{class:"btn-primary",type:"button",text:"구슬 깨우기"});j.addEventListener("click",()=>{u8(),R("boss")});let x=N0("button",{class:"btn-ghost",type:"button",text:"그만두기"});x.addEventListener("click",u8),K5(N0("h2",{text:"\uD83D\uDD2E 마왕의 구슬"}),N0("p",{class:"lead",text:"구슬 안에서 무언가 꿈틀거려요… 깨우면 크리스마스 트리가 어둠의 트리 마왕으로 변해요!"}),N0("p",{class:"lead",text:k9.boss.rule}),N0("p",{class:"lead",text:A?`\uD83C\uDFC6 마왕을 ${A}번 물리쳤어요`:"\uD83C\uDFC6 아직 마왕을 물리친 적이 없어요"}),N0("div",{class:"row end"},x,j))}function iJ(){Object.assign(q,{time:1/0,count:0,phase:"rise",phaseT:0,hp:5,bossHp:Q6,shots:[],fireballs:[],markers:[],cd:0,atk:3,rainT:9,fightTime:120,roared:!1}),Q.panic=!0;for(let A of H){let j=Math.atan2(A.elf.position.z,A.elf.position.x);A.target.set(Math.cos(j)*25,0,Math.sin(j)*25),A.wait=0}W.lookUp=4,W.pitch=0.1,W.dist=10,X.duck(!0),X.rumble(4.5),q.update=a}function y9(A){if(A.y<1.5||A.y>Q.demon.top+1)return!1;return Math.hypot(A.x,A.z)<Q.demon.radiusAt(A.y)+0.4}function e6(A,j){q.bossHp=Math.max(0,q.bossHp-A),Q.demon.hurt(),Y.sparkle(j,new K0(3,2.2,0.8),30+A*15),X.blip("great")}function k(A,j,x=15){let f=Math.max(0.5,A.distanceTo(j)/x),g=j.clone().sub(A).divideScalar(f);g.y+=0.5*_*0.6*f;let d=new s(x9,T6);d.position.copy(A),J.add(d),q.fireballs.push({mesh:d,v:g,g:_*0.6})}function m(A){let j=Math.hypot(A.x,A.z),x=6.6,f=14.4;if(j<6.6&&j>0.0001)A.multiplyScalar(6.6/j);else if(j>14.4)A.multiplyScalar(14.4/j);A.y=Math.max(A.y,0)}function a(A,j){q.phaseT+=A;let x=Q.demon,f=(g)=>{return g=Math.min(1,Math.max(0,g)),g*g*(3-2*g)};if(q.phase==="rise"){let g=f(q.phaseT/4.5);if(Q.setDemon(g,q.phaseT<4.5?1-g*0.6:0,j),!q.roared&&q.phaseT>2.6)q.roared=!0,X.roar(),x.state.mouth=1,x.state.attack=1;if(q.phaseT>5)q.phase="count",q.phaseT=0}else if(q.phase==="count"){if(Q.setDemon(1,0,j),q.phaseT>2.6)q.phase="fight",q.phaseT=0}else if(q.phase==="fight"){q.fightTime-=A,q.cd-=A;let g=Math.atan2($.pos.x,$.pos.z)-W.yaw;if(g=Math.atan2(Math.sin(g),Math.cos(g)),W.yaw+=g*(1-Math.exp(-A*4)),Math.hypot($.vel.x,$.vel.z)<0.5)K(Math.atan2(-$.pos.x,-$.pos.z));x.faceTo($.pos.x,$.pos.z);let d=1-q.bossHp/Q6;if(q.atk-=A,q.atk<=0){let i=x.mouthPosition().clone(),V0=$.vel.clone().multiplyScalar(0.5),C0=$.pos.clone().add(V0).add(new I((Math.random()-0.5)*1.6,1,(Math.random()-0.5)*1.6));if(k(i,C0),d>0.5)k(i,C0.clone().add(new I((Math.random()-0.5)*4,0,(Math.random()-0.5)*4)));x.state.mouth=1,x.state.attack=0.6,X.whoosh(),q.atk=2-d*0.9+Math.random()*0.4}if(q.rainT-=A,q.rainT<=0){for(let i=0;i<5+Math.floor(d*4);i++){let V0=Math.random()*s6,C0=Math.random()*4.5,p0=new I($.pos.x+Math.cos(V0)*C0,0.06,$.pos.z+Math.sin(V0)*C0);m(p0),p0.y=0.06;let A8=new s(v7,new K8({color:new K0(2.5,0.25,0.05),transparent:!0,opacity:0.3,depthWrite:!1}));A8.position.copy(p0),J.add(A8),q.markers.push({mesh:A8,pos:p0,t:0,delay:1.3+i*0.12})}x.state.attack=1,X.roar(),q.rainT=9-d*3}for(let i=q.markers.length-1;i>=0;i--){let V0=q.markers[i];if(V0.t+=A,V0.mesh.material.opacity=0.3+0.6*Math.abs(Math.sin(V0.t*10)),V0.mesh.scale.setScalar(1+Math.min(1,V0.t/V0.delay)*0.3),V0.t>=V0.delay){let C0=new s(x9,T6);C0.position.set(V0.pos.x,22,V0.pos.z),J.add(C0),q.fireballs.push({mesh:C0,v:new I(0,-26,0),g:0,splash:V0.mesh}),q.markers.splice(i,1)}}for(let i=q.shots.length-1;i>=0;i--){let V0=q.shots[i];V0.v.y-=_*A,V0.mesh.position.addScaledVector(V0.v,A);let C0=V0.mesh.position;if(y9(C0))e6(1,C0),J.remove(V0.mesh),q.shots.splice(i,1);else if(C0.y<0.05)Y.sparkle(C0.setY(0.1),new K0(0.9,0.95,1.1),10),J.remove(V0.mesh),q.shots.splice(i,1)}if(q.hp<=0||q.fightTime<=0)q.phase="lose",q.phaseT=0,X.roar();else if(q.bossHp<=0)q.phase="win",q.phaseT=0,X.rumble(3)}else{let g=1-f((q.phaseT-0.8)/2.4);if(Q.setDemon(g,q.phase==="win"?0.8*g:0,j),q.phase==="win"&&Math.random()<0.5)Y.sparkle(new I((Math.random()-0.5)*8,2+Math.random()*16,(Math.random()-0.5)*8),new K0(3,2.4,0.9),40);if(q.phase==="lose")x.state.mouth=1;if(q.phaseT>3.6)q.result=q.phase,q.time=0}for(let g=q.fireballs.length-1;g>=0;g--){let d=q.fireballs[g];d.v.y-=d.g*A,d.mesh.position.addScaledVector(d.v,A);let i=d.mesh.position;if(Math.random()<0.7)Y.sparkle(i,new K0(3,0.9,0.15),2);let V0=!1;if(q.phase==="fight"&&Math.hypot(i.x-$.pos.x,i.z-$.pos.z)<0.85&&i.y>$.pos.y&&i.y<$.pos.y+2.2){if(t6(i))Y.sparkle(i,new K0(3,0.6,0.1),50),X.blip("bad"),$.pos.add(d.v.clone().setY(0).normalize().multiplyScalar(0.8));V0=!0}else if(i.y<0.1)Y.sparkle(i.setY(0.2),new K0(3,0.8,0.1),26),V0=!0;if(V0){if(J.remove(d.mesh),d.splash)J.remove(d.splash);q.fireballs.splice(g,1)}}if(q.phase==="fight"||q.phase==="count")m($.pos)}function r(){if(!q||q.kind!=="boss"||q.phase!=="fight"||q.cd>0)return;let A=new I((Math.random()-0.5)*2,9+Math.random()*3,(Math.random()-0.5)*2),j=$.pos.clone().setY($.pos.y+1.6),x=Math.max(0.4,j.distanceTo(A)/16),f=A.clone().sub(j).divideScalar(x);f.y+=0.5*_*x;let g=new s(P,v);g.position.copy(j),J.add(g),q.shots.push({mesh:g,v:f}),q.cd=0.4,X.whoosh()}function l(A){let j=A.result==="win";if(j){P8.set("bossWins",P8.get("bossWins",0)+1);let g=Math.round(120-A.fightTime),d=P8.get("bossBest",0);if(!d||g<d)P8.set("bossBest",g);Y.fireworksShow(new I(0,0,0))}let x=N0("button",{class:"btn-primary",type:"button",text:"다시 도전"});x.addEventListener("click",()=>{u8(),R("boss")});let f=N0("button",{class:"btn-ghost",type:"button",text:"닫기"});f.addEventListener("click",u8),K5(N0("h2",{text:j?"\uD83C\uDF89 마왕을 물리쳤어요!":"\uD83D\uDE35 마왕에게 졌어요…"}),N0("p",{class:"lead",style:"text-align:center",text:j?`크리스마스 트리가 돌아왔어요! (${Math.round(120-A.fightTime)}초 만에 승리)`:"마왕은 다시 잠들었어요. 마법을 잘 써서 다시 도전해 보세요!"}),N0("p",{class:"lead",style:"text-align:center",text:`\uD83C\uDFC6 지금까지 ${P8.get("bossWins",0)}번 승리${P8.get("bossBest",0)?` · 최단 ${P8.get("bossBest",0)}초`:""}`}),N0("div",{class:"row end"},f,x))}return{get active(){return!!q},debugTargets(){return(q?.targets||[]).filter((A)=>A.alive).map((A)=>{let j=A.g.position.clone().project(Z);return[(j.x+1)/2*innerWidth,(1-j.y)/2*innerHeight]})},get locksMovement(){return q?.kind==="snowball"||q?.kind==="boss"&&q.phase==="rise"},cast:Y8,intro:O,quit:()=>N(!0),tap(A,j){if(q?.kind==="snowball")L(A,j);else if(q?.kind==="duel")b();else if(q?.kind==="boss")r()},update(A,j){if(S7(A),!q)return;if(q.count>0){let x=Math.ceil(q.count);if(q.count-=A,Math.ceil(q.count)!==x&&q.count>0)X.blip("tick");if(q.kind==="snowball")W0(A,j);V();return}if(q.time-=A,q.update(A,j),V(),q.time<=0)N()}}}var MQ={deer:{name:"순록",icon:"\uD83E\uDD8C",speed:10,run:14,accel:8,jump:9.5,seat:1.25,desc:"빠르게 달리고 높이 뛰어요"},sled:{name:"눈썰매",icon:"\uD83D\uDEF7",speed:13,run:17,accel:1.8,jump:5,seat:-0.2,desc:"제일 빠르지만 미끄러워요"},cloud:{name:"구름",icon:"☁️",speed:9,run:13,accel:4,jump:0,seat:0.15,fly:!0,desc:"Space(점프)를 누르고 있으면 날아올라요"}};function w9(J,Z={}){return new I0({color:J,roughness:0.6,...Z})}function JU(){let J=new S0,Z=C7(!1);Z.scale.setScalar(1.3),Z.rotation.y=-Math.PI/2,J.add(Z);let Q=new s(new B8(0.75,0.14,0.62),w9("#c8102e",{roughness:0.5}));Q.position.set(0,1.86,-0.1),J.add(Q);let $=new s(new B8(0.95,0.04,0.8),w9("#2d7d46",{roughness:0.8}));$.position.set(0,1.8,-0.1),J.add($);let W=new s(new d0(0.09,10,8),w9("#f2c14e",{metalness:1,roughness:0.25}));W.position.set(0,1.75,0.95),J.add(W);let Y=Z.children.filter((X)=>X.geometry?.type==="CylinderGeometry"&&X.position.y<0.6);return J.traverse((X)=>X.castShadow=!0),{group:J,animate(X,K){let H=Math.min(1,K/10);Y.forEach((U,q)=>U.rotation.z=Math.sin(X*14+(q%2?Math.PI:0)+(q>1?0.6:0))*0.6*H),Z.position.y=Math.abs(Math.sin(X*7))*0.15*H,Z.rotation.x=Math.sin(X*7)*0.05*H,W.rotation.z=Math.sin(X*14)*0.6*H}}}function ZU(){let J=new S0,Z=w9("#b8432f",{roughness:0.45}),Q=w9("#f2c14e",{metalness:1,roughness:0.25}),$=new s(new B8(0.95,0.1,1.9),Z);$.position.y=0.38,J.add($);for(let Y of[1,-1]){for(let U of[0.6,-0.6]){let q=new s(new N8(0.03,0.03,0.28,6),Q);q.position.set(Y*0.38,0.22,U),J.add(q)}let X=new s(new B8(0.06,0.05,2.1),Q);X.position.set(Y*0.38,0.06,-0.05),J.add(X);let K=new s(new H8(0.22,0.03,6,16,Math.PI*1.2),Q);K.rotation.y=Math.PI/2,K.position.set(Y*0.38,0.28,1),J.add(K);let H=new s(new B8(0.05,0.05,1.5),Z);H.position.set(Y*0.45,0.55,-0.1),J.add(H)}let W=new s(new H8(0.3,0.02,6,20,Math.PI),w9("#e8d9b0",{roughness:0.9}));return W.position.set(0,0.45,1.05),W.rotation.x=-0.4,J.add(W),J.traverse((Y)=>Y.castShadow=!0),{group:J,animate(Y,X){J.children[0].rotation.z=Math.sin(Y*9)*0.015*Math.min(1,X/8)}}}function QU(){let J=new S0,Z=new I0({color:"#f4f8ff",roughness:0.95,emissive:"#9fc4ff",emissiveIntensity:0.25}),Q=[[0,0.3,0,0.6],[0.5,0.2,0.15,0.45],[-0.5,0.22,0.1,0.47],[0.2,0.18,-0.45,0.42],[-0.25,0.2,-0.4,0.44],[0.1,0.5,0.1,0.4],[0,0.15,0.5,0.38]];for(let[Y,X,K,H]of Q){let U=new s(new d0(H,18,14),Z);U.position.set(Y,X,K),U.scale.y=0.7,J.add(U)}let $=[],W=new K8({color:new K0(3,2.6,1.2)});for(let Y=0;Y<5;Y++){let X=new s(new l6(0.06),W);X.userData.a=Y/5*Math.PI*2,J.add(X),$.push(X)}return J.children.forEach((Y)=>Y.castShadow=Y.material===Z),{group:J,animate(Y){J.children[0].position.y=0.3+Math.sin(Y*2)*0.03;for(let X of $){let K=X.userData.a+Y*1.5;X.position.set(Math.cos(K)*0.95,0.25+Math.sin(Y*3+X.userData.a)*0.15,Math.sin(K)*0.95),X.rotation.y+=0.05}}}}var $U={deer:JU,sled:ZU,cloud:QU};function $4(J){let Z=$U[J]();return{id:J,...MQ[J],...Z}}var j8=(J)=>document.getElementById(J),zQ=()=>new Promise((J)=>requestAnimationFrame(()=>J())),I7=(J)=>j8("loadBar").style.width=`${Math.round(J*100)}%`,W4=location.hash.startsWith("#card=")?RQ(location.hash.slice(6)):null;if(W4)lJ(W4);addEventListener("hashchange",()=>{let J=location.hash.startsWith("#card=")?RQ(location.hash.slice(6)):null;if(J)u8(),lJ(J)});var r6=matchMedia("(pointer: coarse)").matches,D5=P8.get("lowQuality",r6),o6=j8("scene"),O5=new lZ({canvas:o6,antialias:!1,powerPreference:"high-performance"});O5.setPixelRatio(Math.min(devicePixelRatio,D5?1.25:2));O5.setSize(innerWidth,innerHeight);O5.toneMapping=zJ;O5.toneMappingExposure=1.05;O5.shadowMap.enabled=!0;O5.shadowMap.type=g$;var N5=new U7;N5.fog=new IJ(new K0().setRGB(0.1,0.09,0.21,LJ),0.0042);var WU=new Q7(O5);N5.environment=WU.fromScene(new UQ,0.04).texture;N5.environmentIntensity=0.18;var l8=new X5(55,innerWidth/innerHeight,0.1,3000);l8.position.set(0,30,70);var YU=new J5(1,1,{type:G6,samples:D5?0:4}),a6=new KQ(O5,YU);a6.addPass(new qQ(N5,l8));var q4=new d6(new $0(innerWidth,innerHeight),0.85,0.55,0.95);a6.addPass(q4);var H4=new O7({uniforms:{tDiffuse:{value:null},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = vUv - 0.5;
      c.rgb *= mix(1.0, 0.55, smoothstep(0.25, 0.85, dot(d, d) * 2.2));
      c.rgb = mix(c.rgb, c.rgb * vec3(1.02, 1.0, 1.06), 0.5);
      c.rgb += (h(vUv * 1000.0 + uTime) - 0.5) * 0.012;
      gl_FragColor = c;
    }`});a6.addPass(H4);a6.addPass(new HQ);function PQ(){let J=Math.min(devicePixelRatio,D5?1.25:2);O5.setPixelRatio(J),O5.setSize(innerWidth,innerHeight),a6.setPixelRatio(J),a6.setSize(innerWidth,innerHeight),l8.aspect=innerWidth/innerHeight,l8.fov=innerWidth<innerHeight?68:55,l8.updateProjectionMatrix()}addEventListener("resize",PQ);PQ();var $5=eW(),c8,BQ,i8,Q5,F0={pos:new I(2,0,12),vel:new I,vy:0,grounded:!0,facing:Math.PI,stepDist:0,airJumps:0,flip:0},q8={yaw:0.15,pitch:0.3,dist:r6?11:9.5,target:new I},C5,T7=[],XU={라온:"santa",봉구리:"rudolph",라비나:"snowqueen",시쟁이:"ginger",마중배:"poop",열매:"berry"},dJ=["라온","봉구리","라비나","시쟁이","마중배","열매"];async function KU(){I7(0.05);try{await Promise.race([Promise.all([document.fonts.load("64px Jua"),document.fonts.load('16px "Gowun Dodum"')]),new Promise((W)=>setTimeout(W,2500))])}catch{}I7(0.15),await zQ(),c8=dW(N5,{lowQuality:D5}),I7(0.55),await zQ(),BQ=nW(D5?4000:12000),N5.add(BQ.points),i8=aW(N5,$5),Q5=Q4({scene:N5,camera:l8,world:c8,player:F0,cam:q8,effects:i8,audio:$5,setFacing:(W)=>{F0.facing=W},npcs:T7,fx:{shake:(W)=>{q8.shake=Math.max(q8.shake||0,W)},flash(W,Y){let X=j8("flash");X.style.transition="none",X.style.background=W,X.style.opacity=String(Y),requestAnimationFrame(()=>requestAnimationFrame(()=>{X.style.transition="opacity 0.45s ease-out",X.style.opacity="0"}))}}});let J=P8.get("wishes",[]);i8.restoreLanterns(Math.min(40,14+J.length));let Z=P8.get("look",{outfit:0,skin:0});C5=gJ(C6[Z.outfit]||C6[0],Z6[Z.skin]||Z6[0]),N5.add(C5);let Q=e5(77);for(let W=0;W<dJ.length;W++){let Y=XU[dJ[W]],X=Y?iW(Y,Z6[0]):gJ(C6[W%C6.length],Z6[W%Z6.length]),K=Q()*Math.PI*2,H=9+Q()*12;X.position.set(Math.cos(K)*H,0,Math.sin(K)*H);let U=M7(`${Y?"✨ ":""}요정 ${dJ[W]}`,{scale:0.6,accent:Y?"#ffd36b":"rgba(255,255,255,0.35)"});U.position.y=2.75,X.add(U),N5.add(X),T7.push({name:dJ[W],elf:X,tag:U,target:X.position.clone(),wait:Q()*4,speed:1.3+Q()*0.8})}I7(0.7),await zQ();try{await O5.compileAsync(N5,l8)}catch{}I7(1);let $=j8("enterBtn");$.disabled=!1,$.textContent="마을 입장하기",O5.setAnimationLoop(zU)}var Z5=new Set,A5={x:0,y:0,id:null},w6=!1,i6=0,qU=(J)=>/^(INPUT|TEXTAREA)$/.test(J.target.tagName);addEventListener("keydown",(J)=>{if(qU(J)||!w6)return;if(I6()){if(J.code==="Escape")u8();return}if(J.code==="Escape"&&Q5.active){Q5.quit();return}if(Z5.add(J.code),J.code==="Space")J.preventDefault(),D4();if(J.code==="KeyE"||J.code==="Enter")N4();if(J.code==="KeyM")M4();if(J.code==="KeyT")R4();if(J.code==="KeyR")O4();if(J.code==="KeyF")Q5.tap();if(/^Digit[1-6]$/.test(J.code))Q5.cast(Number(J.code.slice(-1))-1)});addEventListener("keyup",(J)=>Z5.delete(J.code));addEventListener("blur",()=>Z5.clear());var E5=null;o6.addEventListener("pointerdown",(J)=>{if(E5)return;E5={id:J.pointerId,x:J.clientX,y:J.clientY,sx:J.clientX,sy:J.clientY,t:performance.now()},o6.setPointerCapture(J.pointerId)});o6.addEventListener("pointermove",(J)=>{if(!E5||E5.id!==J.pointerId)return;let Z=r6?0.008:0.005;q8.yaw-=(J.clientX-E5.x)*Z,q8.pitch=K7.clamp(q8.pitch+(J.clientY-E5.y)*Z,0.05,1.25),E5.x=J.clientX,E5.y=J.clientY});var U4=(J)=>{if(E5?.id!==J.pointerId)return;if(J.type==="pointerup"&&Math.hypot(J.clientX-E5.sx,J.clientY-E5.sy)<8&&performance.now()-E5.t<450)Q5?.tap(J.clientX,J.clientY);E5=null};o6.addEventListener("pointerup",U4);o6.addEventListener("pointercancel",U4);o6.addEventListener("wheel",(J)=>{q8.dist=K7.clamp(q8.dist+J.deltaY*0.01,4,24)},{passive:!0});var S9=j8("joystick"),V4=j8("joyKnob");function G4(J){let Z=S9.getBoundingClientRect(),Q=J.clientX-(Z.left+Z.width/2),$=J.clientY-(Z.top+Z.height/2),W=Z.width*0.38,Y=Math.hypot(Q,$);if(Y>W)Q*=W/Y,$*=W/Y;V4.style.transform=`translate(${Q}px, ${$}px)`,A5.x=Q/W,A5.y=$/W}S9.addEventListener("pointerdown",(J)=>{A5.id=J.pointerId,S9.setPointerCapture(J.pointerId),G4(J)});S9.addEventListener("pointermove",(J)=>{if(A5.id===J.pointerId)G4(J)});var F4=(J)=>{if(A5.id!==J.pointerId)return;A5.id=null,A5.x=A5.y=0,V4.style.transform=""};S9.addEventListener("pointerup",F4);S9.addEventListener("pointercancel",F4);var AQ=!1;j8("jumpBtn").addEventListener("pointerdown",(J)=>{J.preventDefault(),AQ=!0,D4()});for(let J of["pointerup","pointercancel","pointerleave"])j8("jumpBtn").addEventListener(J,()=>AQ=!1);function D4(){if(U8?.fly)return;let J=U8?U8.jump:7.2;if(F0.grounded){F0.vy=J,F0.grounded=!1,F0.airJumps=1,$5.jump();return}if(F0.airJumps>0)F0.airJumps--,F0.vy=J*0.95,F0.flip=1,i8.sparkle(F0.pos.clone().setY(F0.pos.y+0.6),new K0(1.8,2.2,3.2),50),i8.portal(F0.pos.clone().setY(F0.pos.y+0.3)),$5.blip("great")}var k7=null,nJ=j8("actionBtn");nJ.addEventListener("click",N4);function HU(J){if(J===k7)return;if(k7=J,!J){nJ.hidden=!0;return}nJ.replaceChildren(...r6?[]:[N0("kbd",{text:"E"})],J.label),nJ.hidden=!1}var sJ=0,UU=["반짝반짝 컬러","따뜻한 물결","무지개","빨강·초록 깜빡이","눈꽃 반짝임"];function N4(){if(!k7||I6())return;switch($5.chime(),k7.id){case"card":return VU();case"letter":return GU();case"wish":return FU();case"mirror":return E4();case"tree":{let J=c8.cycleTree();return m8(`\uD83C\uDF84 트리 불빛: ${UU[J]}`)}case"fireworks":{if(sJ>0)return m8("불꽃을 준비하고 있어요. 잠시 후 다시 눌러 주세요!");return sJ=8,i8.fireworksShow(new I(0,0,0)),m8("\uD83C\uDF86 하늘을 올려다보세요!")}case"gifts":case"snowball":case"duel":case"boss":return Q5.intro(k7.id);case"sleigh":{if(c8.ringBell(),i8.callSleigh())m8("\uD83D\uDEF7 딸랑딸랑~ 산타 썰매가 마을 위를 날아요!",3500);else m8("산타가 이미 하늘을 날고 있어요!");return}}}function T9(J,Z){return N0("label",{class:"field"},N0("span",{text:J}),Z)}function VU(){let J="night",Z=N0("input",{maxlength:cJ.to,placeholder:"예) 엄마, 지민이"}),Q=N0("input",{maxlength:cJ.from,placeholder:"보내는 사람"}),$=N0("textarea",{rows:5,maxlength:cJ.msg,placeholder:"메리 크리스마스! 올해도 고마웠어요."}),W=N0("div",{class:"designs"});A7.forEach((U)=>{let q=N0("button",{type:"button",class:`${U.css}${U.id===J?" sel":""}`,text:U.name,style:"position:relative;overflow:hidden"});q.addEventListener("click",()=>{J=U.id,W.querySelectorAll("button").forEach((G)=>G.classList.toggle("sel",G===q))}),W.append(q)});let Y=N0("div"),X=()=>({to:Z.value.trim(),from:Q.value.trim(),msg:$.value.trim(),d:J}),K=N0("button",{class:"btn-ghost",type:"button",text:"미리보기"});K.addEventListener("click",()=>{let U=X();if(!U.msg)return m8("카드에 쓸 말을 적어 주세요");u8(),lJ(U)});let H=N0("button",{class:"btn-primary",type:"button",text:"카드 링크 만들기"});H.addEventListener("click",async()=>{let U=X();if(!U.msg)return m8("카드에 쓸 말을 적어 주세요");let q=Z4(U),G=N0("button",{class:"btn-primary",type:"button",text:"링크 복사"});G.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(q),m8("링크를 복사했어요. 친구에게 보내 보세요!")}catch{m8("복사가 막혀 있어요. 아래 링크를 직접 복사해 주세요")}});let V=navigator.share?N0("button",{class:"btn-ghost",type:"button",text:"공유하기"}):null;V?.addEventListener("click",()=>navigator.share({title:"크리스마스 카드가 도착했어요",url:q}).catch(()=>{})),Y.replaceChildren(N0("div",{class:"share-box",text:q}),N0("div",{class:"row end"},V,G));let D=c8.hotspots.find((O)=>O.id==="card").pos;i8.sendLetter(D.clone().setY(2),D.clone().setY(40).multiplyScalar(1.2)),$5.magic()}),K5(N0("h2",{text:"\uD83D\uDC8C 크리스마스 카드"}),N0("p",{class:"lead",text:"카드를 쓰면 링크가 만들어져요. 받은 사람이 링크를 열면 카드가 입체로 펼쳐져요. 내용은 링크 안에만 담기고 서버에 저장되지 않아요."}),N0("div",{class:"row"},T9("받는 사람",Z),T9("보내는 사람",Q)),T9("메시지",$),N0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"카드 디자인"}),W,N0("div",{class:"row end"},K,H),Y),Z.parentElement.style.flex=Q.parentElement.style.flex="1"}var Y4=[(J)=>`${J}, 편지 정말 잘 받았단다! 올해 착하게 지낸 거 산타는 다 알고 있지. 크리스마스 밤에 루돌프와 함께 꼭 들를게. 호호호!`,(J)=>`사랑하는 ${J}에게. 네 편지를 읽고 요정들이 모두 박수를 쳤단다. 따뜻한 코코아 마시면서 기다려 주렴. 메리 크리스마스!`,(J)=>`${J}의 소원을 선물 목록 맨 위에 적어 두었어. 루돌프 코가 반짝이는 밤, 하늘을 한번 올려다보렴!`,(J)=>`고마워요 ${J}! 북극은 오늘도 눈이 펑펑 온단다. 네가 보낸 따뜻한 마음 덕분에 썰매가 더 빨리 날 것 같구나.`];function GU(){let J=N0("input",{maxlength:20,placeholder:"이름"}),Z=N0("textarea",{rows:6,maxlength:400,placeholder:"산타 할아버지, 저는 올해…"}),Q=N0("div"),$=N0("button",{class:"btn-primary",type:"button",text:"북극으로 보내기"});$.addEventListener("click",()=>{if(!Z.value.trim())return m8("편지 내용을 적어 주세요");$.disabled=!0;let W=c8.hotspots.find((Y)=>Y.id==="letter").pos;i8.sendLetter(W.clone().setY(1.6),c8.moonDir.clone().multiplyScalar(160).setY(70)),$5.magic(),P8.set("letters",P8.get("letters",0)+1),Q.replaceChildren(N0("p",{class:"lead",text:"✉️ 편지가 북극으로 날아가는 중…"})),setTimeout(()=>{let Y=J.value.trim()||"친구",X=Y4[Math.floor(Math.random()*Y4.length)](Y);Q.replaceChildren(N0("div",{class:"reply"},N0("b",{text:"\uD83C\uDF85 산타의 답장"}),N0("br"),X)),$5.chime()},3800)}),K5(N0("h2",{text:"✉️ 산타에게 편지"}),N0("p",{class:"lead",text:"갖고 싶은 선물이나 올해 있었던 일을 적어 보세요. 산타가 답장을 보내 줄 거예요."}),T9("이름",J),T9("편지",Z),N0("div",{class:"row end"},$),Q)}function FU(){let J=P8.get("wishes",[]),Z=N0("input",{maxlength:60,placeholder:"예) 가족 모두 건강하게"}),Q=N0("ul",{class:"wish-list"}),$=()=>Q.replaceChildren(...J.slice(-6).reverse().map((X)=>N0("li",{text:`\uD83C\uDFEE ${X}`})));$();let W=N0("button",{class:"btn-primary",type:"button",text:"소원 등 날리기"}),Y=()=>{let X=Z.value.trim();if(!X)return m8("소원을 적어 주세요");J.push(X),P8.set("wishes",J.slice(-30)),Z.value="",$();let K=c8.hotspots.find((H)=>H.id==="wish").pos;i8.launchLantern(K),$5.magic(),m8("\uD83C\uDFEE 소원 등이 하늘로 올라가요")};W.addEventListener("click",Y),Z.addEventListener("keydown",(X)=>{if(X.key==="Enter")Y()}),K5(N0("h2",{text:"\uD83C\uDFEE 소원 빌기"}),N0("p",{class:"lead",text:"소원을 적으면 등불이 되어 밤하늘로 올라가요. 내가 날린 등은 다음에 와도 하늘에 떠 있어요."}),T9("나의 소원",Z),N0("div",{class:"row end"},W),J.length?N0("p",{class:"lead",style:"margin:16px 0 0",text:"내가 빈 소원"}):null,Q)}function E4(){let J=P8.get("look",{outfit:0,skin:0}),Z=()=>{sW(C5,C6[J.outfit],Z6[J.skin]),P8.set("look",J)},Q=N0("div",{class:"swatches"});C6.forEach((W,Y)=>{let X=N0("button",{type:"button",title:W.name,style:`background:linear-gradient(135deg, ${W.hat} 0 45%, ${W.body} 45%)`});if(Y===J.outfit)X.classList.add("sel");X.addEventListener("click",()=>{J.outfit=Y,Q.querySelectorAll("button").forEach((K)=>K.classList.toggle("sel",K===X)),Z()}),Q.append(X)});let $=N0("div",{class:"swatches"});Z6.forEach((W,Y)=>{let X=N0("button",{type:"button",style:`background:${W}`});if(Y===J.skin)X.classList.add("sel");X.addEventListener("click",()=>{J.skin=Y,$.querySelectorAll("button").forEach((K)=>K.classList.toggle("sel",K===X)),Z()}),$.append(X)}),K5(N0("h2",{text:"\uD83E\uDDDD 요정 꾸미기"}),N0("p",{class:"lead",text:"옷과 피부색을 고르면 바로 바뀌어요."}),N0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"옷"}),Q,N0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"피부"}),$)}var U8=null;function _Q(J){if(U8)N5.remove(U8.group),i8.sparkle(F0.pos.clone().setY(F0.pos.y+1),new K0(2,2,2.4),40),U8=null;if(!J)return;U8=$4(J),N5.add(U8.group),i8.portal(F0.pos.clone()),$5.chime(),q8.dist=Math.max(q8.dist,11)}function O4(){if(!w6||I6())return;if(Q5.active)return m8("미니게임 중에는 탈것을 탈 수 없어요");let J=N0("div",{class:"tp-grid"});for(let[Q,$]of Object.entries(MQ)){let W=N0("button",{type:"button",class:`tp-dest${U8?.id===Q?" sel":""}`},N0("span",{text:$.icon}),N0("div",{},N0("b",{text:$.name}),N0("small",{style:"display:block;color:var(--muted);font-size:12px",text:$.desc})));W.addEventListener("click",()=>{u8(),_Q(Q),m8(`${$.icon} ${$.name}에 탔어요! (R 로 내리기)`,2200)}),J.append(W)}let Z=N0("button",{class:"btn-ghost",type:"button",text:"내리기"});Z.addEventListener("click",()=>{u8(),_Q(null)}),K5(N0("h2",{text:"\uD83E\uDD8C 탈것"}),N0("p",{class:"lead",text:r6?"탈것을 고르세요. 구름은 점프 버튼을 누르고 있으면 날아올라요.":"탈것을 고르세요. Shift 로 더 빨리, 구름은 Space 를 누르고 있으면 날아오르고 Shift 로 내려가요."}),J,U8?N0("div",{class:"row end",style:"margin-top:12px"},Z):null)}var LQ=!1;function DU(){let J=(W,Y)=>{let X=new I(W.x,0,W.z),K=X.length();return K>0.001?X.multiplyScalar(Math.max(0,K-Y)/K):X.set(0,0,8)},Z=(W)=>c8.hotspots.find((Y)=>Y.id===W)?.pos,Q=(W,Y,X,K)=>[W,Y,J(X,K),X.clone()],$=[["\uD83C\uDF84","크리스마스 트리",new I(0,0,9),new I(0,0,0)],Q("\uD83D\uDC8C","카드 우체통",Z("card"),2.6),Q("✉️","산타의 책상",Z("letter"),2.8),Q("\uD83C\uDFEE","소원 우물",Z("wish"),3),Q("\uD83D\uDEF7","썰매 종",Z("sleigh"),2.6),Q("\uD83C\uDF86","불꽃놀이",Z("fireworks"),-2),Q("\uD83E\uDDDD","요정 꾸미기 거울",Z("mirror"),-2),Q("\uD83C\uDF81","선물 받기",Z("gifts"),-2.2),Q("☃️","눈덩이 과녁",Z("snowball"),-2.2),Q("⚔️","눈싸움 결투",Z("duel"),-2.2),Q("\uD83D\uDD2E","마왕의 구슬",Z("boss"),-2.4),Q("\uD83C\uDFA0","회전목마",c8.landmarks.carousel,8),Q("\uD83C\uDFA1","대관람차",c8.landmarks.ferris,16)];for(let W of T7){let Y=W.elf.position;$.push(["✨",`요정 ${W.name}`,new I(Y.x+1.4,0,Y.z+1.4),Y.clone()])}return $}function NU(J,Z){u8(),i8.portal(F0.pos.clone()),$5.magic(),setTimeout(()=>{F0.pos.copy(J),F0.vel.set(0,0,0),F0.vy=0,IQ(F0.pos,0.45),F0.pos.y=y5(F0.pos.x,F0.pos.z);let Q=Z.x-F0.pos.x,$=Z.z-F0.pos.z;q8.yaw=Math.hypot(Q,$)>0.1?Math.atan2(-Q,-$):Math.atan2(F0.pos.x,F0.pos.z),F0.facing=Math.atan2(-Math.sin(q8.yaw),-Math.cos(q8.yaw)),q8.target.set(F0.pos.x,F0.pos.y+1.5,F0.pos.z),LQ=!0,i8.portal(F0.pos.clone()),$5.chime()},450)}function R4(){if(!w6||I6())return;if(Q5.active)return m8("미니게임 중에는 텔레포트할 수 없어요");let J=N0("div",{class:"tp-grid"});for(let[Z,Q,$,W]of DU()){let Y=N0("button",{type:"button",class:"tp-dest"},N0("span",{text:Z}),Q);Y.addEventListener("click",()=>NU($,W)),J.append(Y)}K5(N0("h2",{text:"\uD83C\uDF00 텔레포트"}),N0("p",{class:"lead",text:"가고 싶은 곳을 고르면 포털을 타고 바로 이동해요. (단축키 T)"}),J)}function EU(){let J=r6?[["이동","왼쪽 조이스틱"],["시점","화면 드래그"],["점프","점프 버튼"],["상호작용","노란 버튼"]]:[["이동","WASD / 방향키 (Shift 달리기)"],["시점","마우스 드래그 · 휠 확대"],["점프","Space"],["상호작용","E / Enter"],["음악","M"]];K5(N0("h2",{text:"❓ 마을 안내"}),N0("div",{class:"help-grid"},...J.flatMap(([Z,Q])=>[N0("b",{text:Z}),N0("span",{text:Q})])),N0("p",{class:"lead",style:"margin-top:16px",text:"광장 곳곳의 빛나는 표지판으로 가면 카드 쓰기, 산타에게 편지, 소원 등, 불꽃놀이, 산타 썰매, 트리 불빛 바꾸기를 할 수 있어요."}))}function M4(){let J=$5.toggleMusic();j8("btnMusic").classList.toggle("off",!J),m8(J?"\uD83C\uDFB5 음악 켜짐":"\uD83D\uDD07 음악 꺼짐",1200)}j8("btnMusic").addEventListener("click",M4);j8("btnElf").addEventListener("click",E4);j8("btnHelp").addEventListener("click",EU);j8("btnTeleport").addEventListener("click",R4);j8("btnMount").addEventListener("click",O4);j8("btnQuality").addEventListener("click",()=>{D5=!D5,P8.set("lowQuality",D5),c8.setShadowQuality(D5),PQ(),q4.strength=D5?0.7:0.85,j8("btnQuality").classList.toggle("off",D5),m8(D5?"그래픽: 가볍게 (빠름)":"그래픽: 최고 품질",1500)});j8("btnQuality").classList.toggle("off",D5);j8("enterBtn").addEventListener("click",()=>{$5.init(),w6=!0,i6=1,j8("splash").classList.add("fade"),j8("hud").hidden=!1,setTimeout(()=>j8("splash").hidden=!0,1000),setTimeout(()=>m8(r6?"조이스틱으로 걸어서 빛나는 표지판을 찾아가 보세요":"WASD로 걸어서 빛나는 표지판을 찾아가 보세요",4200),2600)});var P5=new I,X4=new I,K4=new I,w7=new E7;function IQ(J,Z){for(let $ of c8.colliders){let W=J.x-$.x,Y=J.z-$.z,X=$.r+Z,K=W*W+Y*Y;if(K<X*X&&K>0.00000001){let H=Math.sqrt(K);J.x=$.x+W/H*X,J.z=$.z+Y/H*X}}let Q=Math.hypot(J.x,J.z);if(Q>140)J.multiplyScalar(140/Q)}function CQ(J,Z,Q){let $=(Z-J+Math.PI)%(Math.PI*2)-Math.PI;if($<-Math.PI)$+=Math.PI*2;return J+$*Q}function OU(J){let Z=0,Q=0;if(w6&&!I6()&&!Q5.locksMovement){if(Z5.has("KeyW")||Z5.has("ArrowUp"))Q+=1;if(Z5.has("KeyS")||Z5.has("ArrowDown"))Q-=1;if(Z5.has("KeyA")||Z5.has("ArrowLeft"))Z-=1;if(Z5.has("KeyD")||Z5.has("ArrowRight"))Z+=1;Z+=A5.x,Q-=A5.y}let $=Math.hypot(Z,Q);if($>1)Z/=$,Q/=$;if(X4.set(-Math.sin(q8.yaw),0,-Math.cos(q8.yaw)),K4.set(Math.cos(q8.yaw),0,-Math.sin(q8.yaw)),U8&&Q5.active)_Q(null);let W=Z5.has("ShiftLeft")||Z5.has("ShiftRight")||Math.hypot(A5.x,A5.y)>0.95,Y=U8?W&&!U8.fly?U8.run:U8.speed:W?9:5.2;P5.copy(X4).multiplyScalar(Q).addScaledVector(K4,Z).multiplyScalar(Y);let X=1-Math.exp(-J*(U8?U8.accel:F0.grounded||U8?.fly?12:3));F0.vel.x+=(P5.x-F0.vel.x)*X,F0.vel.z+=(P5.z-F0.vel.z)*X;let K=F0.pos.clone();F0.pos.x+=F0.vel.x*J,F0.pos.z+=F0.vel.z*J;let H=y5(F0.pos.x,F0.pos.z);if(!(U8?.fly&&F0.pos.y-H>5))IQ(F0.pos,U8?0.8:0.45);let U=y5(F0.pos.x,F0.pos.z);if(U8?.fly){let D=(Z5.has("Space")||AQ)&&w6&&!I6(),O=Z5.has("ShiftLeft")||Z5.has("ShiftRight"),R=D?6.5:O?-7:-1.8;F0.vy+=(R-F0.vy)*(1-Math.exp(-J*4)),F0.pos.y=Math.min(45,F0.pos.y+F0.vy*J),F0.grounded=F0.pos.y<=U+0.01}else F0.vy-=22*J,F0.pos.y+=F0.vy*J;if(F0.pos.y<=U){if(!F0.grounded&&F0.vy<-4)$5.step();F0.pos.y=U,F0.vy=0,F0.grounded=!0,F0.airJumps=0}let q=Math.hypot(F0.vel.x,F0.vel.z);if(q>0.3)F0.facing=CQ(F0.facing,Math.atan2(F0.vel.x,F0.vel.z),1-Math.exp(-J*12));if(C5.position.copy(F0.pos),C5.rotation.y=F0.facing,F0.flip>0&&!U8)F0.flip=Math.max(0,F0.flip-J*2.4),C5.rotation.x=(1-F0.flip)*Math.PI*2,C5.position.y+=Math.sin((1-F0.flip)*Math.PI)*0.5;else if(C5.rotation.x=0,F0.grounded)F0.flip=0;if(U8){C5.position.y+=U8.seat+(U8.fly?Math.sin(w7.elapsedTime*2)*0.05:0),P6(C5,J,0,!1);let D=C5.userData;if(D.legs[0].rotation.x=D.legs[1].rotation.x=-1.35,D.arms[0].rotation.x=D.arms[1].rotation.x=-0.7,D.body.position.y=0,U8.group.position.copy(F0.pos),U8.fly)U8.group.position.y+=Math.sin(w7.elapsedTime*2)*0.05;if(U8.group.rotation.y=F0.facing,U8.group.rotation.z=U8.id==="sled"?K7.clamp((F0.vel.x*Math.cos(F0.facing)-F0.vel.z*Math.sin(F0.facing))*-0.03,-0.25,0.25):0,U8.animate(w7.elapsedTime,q),U8.id==="sled"&&q>4&&F0.grounded&&Math.random()<0.6)i8.sparkle(F0.pos.clone().addScaledVector(new I(Math.sin(F0.facing),0,Math.cos(F0.facing)),-1).setY(F0.pos.y+0.2),new K0(1.1,1.15,1.3),3);if(U8.fly&&q>1&&Math.random()<0.5)i8.sparkle(F0.pos.clone().setY(F0.pos.y+0.2),new K0(2.4,2.1,1.2),1)}else P6(C5,J,Math.min(1,q/5.2),!F0.grounded);if(F0.grounded&&U8?.id!=="sled"){if(F0.stepDist+=K.distanceTo(F0.pos),F0.stepDist>(U8?2.2:W?1.6:1.1))F0.stepDist=0,$5.step()}let G=null,V=1/0;for(let D of c8.hotspots){let O=Math.hypot(F0.pos.x-D.pos.x,F0.pos.z-D.pos.z),R=D.ring?O-D.ring+2:O;if(O<D.radius&&R<V)G=D,V=R}HU(w6&&!Q5.active?G:null)}function RU(J,Z){for(let Q of T7){let $=Q.elf,W=$.position.distanceTo(l8.position);if(Q.tag.material.opacity=K7.clamp(Math.min((16-W)/5,(W-3)/2),0,1),Q.tag.visible=Q.tag.material.opacity>0,Q.dueling)continue;if($.position.distanceTo(F0.pos)<3.5){$.rotation.y=CQ($.rotation.y,Math.atan2(F0.pos.x-$.position.x,F0.pos.z-$.position.z),1-Math.exp(-J*6)),P6($,J,0,!1,1);continue}if(Q.wait>0){if(Q.wait-=J,P6($,J,0),Q.wait<=0){let K=Math.random()*Math.PI*2,H=c8.panic?23+Math.random()*4:8+Math.random()*14;Q.target.set(Math.cos(K)*H,0,Math.sin(K)*H)}continue}P5.subVectors(Q.target,$.position).setY(0);let X=P5.length();if(X<0.4){Q.wait=2+Math.random()*5;continue}P5.multiplyScalar((c8.panic?4.2:Q.speed)/X),$.position.addScaledVector(P5,J),IQ($.position,0.4),$.rotation.y=CQ($.rotation.y,Math.atan2(P5.x,P5.z),1-Math.exp(-J*8)),P6($,J,Q.speed/5.2)}}var z4=new I(26,34,62),k6=new I;function MU(J){q8.target.lerp(P5.set(F0.pos.x,F0.pos.y+1.5+(q8.lookUp||0),F0.pos.z),1-Math.exp(-J*6));let Z=Math.cos(q8.pitch);k6.set(q8.target.x+Math.sin(q8.yaw)*Z*q8.dist,q8.target.y+Math.sin(q8.pitch)*q8.dist,q8.target.z+Math.cos(q8.yaw)*Z*q8.dist);let Q=y5(k6.x,k6.z)+0.6;if(k6.y<Q)k6.y=Q;if(i6>0){i6=Math.max(0,i6-J/3.2);let $=i6*i6*(3-2*i6);l8.position.lerpVectors(k6,z4,$),l8.lookAt(P5.lerpVectors(q8.target,new I(0,8,0),$));return}if(LQ)l8.position.copy(k6),LQ=!1;if(l8.position.lerp(k6,1-Math.exp(-J*10)),q8.shake>0)l8.position.add(P5.set(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5).multiplyScalar(q8.shake*0.6)),q8.shake=Math.max(0,q8.shake-J*2.2);l8.lookAt(q8.target)}function zU(){let J=Math.min(0.05,w7.getDelta()),Z=w7.elapsedTime;if(sJ>0)sJ-=J;if(OU(J),RU(J,Z),w6)MU(J);else{let Q=Z*0.05;l8.position.set(Math.sin(Q)*62,30,Math.cos(Q)*62),l8.lookAt(0,7,0),z4.copy(l8.position)}if(c8.update(Z,J,l8),!I6())Q5.update(J,Z);for(let Q of c8.hotspots)Q.sprite.visible=!Q5.active;i8.update(J,Z),BQ.update(Z,l8.position,O5.getPixelRatio()),H4.uniforms.uTime.value=Z%100,a6.render(J)}if(new URLSearchParams(location.search).has("debug"))window.__game={player:F0,cam:q8,npcs:T7,get minigames(){return Q5},debugTargets:()=>Q5.debugTargets(),get effects(){return i8},get world(){return c8}};KU().catch((J)=>{console.error(J),j8("enterBtn").textContent="3D를 불러오지 못했어요 (WebGL 확인)"});})();
